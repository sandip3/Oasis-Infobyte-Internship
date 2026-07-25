const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

const pendingCount = document.getElementById('pendingCount');
const completedCount = document.getElementById('completedCount');

const clearBtn = document.getElementById('clearBtn');
const emptyMessage = document.getElementById('emptyMessage');

const filterButtons = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Add Task

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    addTask();
  }
});

function addTask() {
  const text = taskInput.value.trim();

  if (text === '') return;

  const task = {
    id: Date.now(),

    text: text,

    completed: false,

    date: new Date().toLocaleDateString(),
  };

  tasks.push(task);

  taskInput.value = '';

  saveTasks();

  displayTasks();
}

function displayTasks() {
  taskList.innerHTML = '';

  let pending = 0;
  let completed = 0;

  let filteredTasks = tasks.filter(function (task) {
    if (currentFilter === 'pending') return !task.completed;

    if (currentFilter === 'completed') return task.completed;

    return true;
  });

  if (filteredTasks.length === 0) {
    emptyMessage.style.display = 'block';
  } else {
    emptyMessage.style.display = 'none';
  }

  filteredTasks.forEach(function (task) {
    if (task.completed) {
      completed++;
    } else {
      pending++;
    }

    const li = document.createElement('li');

    if (task.completed) {
      li.classList.add('completed');
    }

    li.innerHTML = `

            <div class="task-left">

                <input type="checkbox" ${task.completed ? 'checked' : ''}>

                <div class="task-info">

                    <span class="task-text">${task.text}</span>

                    <span class="task-date">Created : ${task.date}</span>

                </div>

            </div>

            <div class="task-buttons">

                <button class="edit-btn">Edit</button>

                <button class="delete-btn">Delete</button>

            </div>

        `;

    const checkbox = li.querySelector('input');

    checkbox.addEventListener('change', function () {
      task.completed = checkbox.checked;

      saveTasks();

      displayTasks();
    });

    const editBtn = li.querySelector('.edit-btn');

    editBtn.addEventListener('click', function () {
      const updated = prompt('Edit Task', task.text);

      if (updated && updated.trim() !== '') {
        task.text = updated.trim();

        saveTasks();

        displayTasks();
      }
    });

    const deleteBtn = li.querySelector('.delete-btn');

    deleteBtn.addEventListener('click', function () {
      tasks = tasks.filter(function (t) {
        return t.id !== task.id;
      });

      saveTasks();

      displayTasks();
    });

    taskList.appendChild(li);
  });

  pendingCount.textContent = 'Pending : ' + pending;

  completedCount.textContent = 'Completed : ' + completed;
}

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    filterButtons.forEach(function (btn) {
      btn.classList.remove('active');
    });

    button.classList.add('active');

    currentFilter = button.dataset.filter;

    displayTasks();
  });
});

clearBtn.addEventListener('click', function () {
  tasks = tasks.filter(function (task) {
    return !task.completed;
  });

  saveTasks();

  displayTasks();
});

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

displayTasks();
