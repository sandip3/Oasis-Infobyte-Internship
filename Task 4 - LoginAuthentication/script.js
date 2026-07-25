const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');

async function hashPassword(password) {
  const encoder = new TextEncoder();

  const data = encoder.encode(password);

  const hashBuffer = await crypto.subtle.digest('SHA-256', data);

  const hashArray = Array.from(new Uint8Array(hashBuffer));

  return hashArray.map(byte => byte.toString(16).padStart(2, '0')).join('');
}

if (registerForm) {
  registerForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();

    const email = document.getElementById('email').value.trim();

    const password = document.getElementById('password').value;

    const confirmPassword = document.getElementById('confirmPassword').value;

    const message = document.getElementById('registerMessage');

    message.textContent = '';

    if (password.length < 8) {
      message.textContent = 'Password must be at least 8 characters.';

      return;
    }

    if (!/\d/.test(password)) {
      message.textContent = 'Password must contain at least one number.';

      return;
    }

    if (password !== confirmPassword) {
      message.textContent = 'Passwords do not match.';

      return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    const userExists = users.some(user => user.username === username || user.email === email);

    if (userExists) {
      message.textContent = 'Username or Email already exists.';

      return;
    }

    const hashedPassword = await hashPassword(password);

    users.push({
      username,

      email,

      password: hashedPassword,
    });

    localStorage.setItem('users', JSON.stringify(users));

    alert('Account created successfully. Please login.');

    window.location.href = 'index.html';
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const userInput = document.getElementById('loginUser').value.trim();

    const password = document.getElementById('loginPassword').value;

    const message = document.getElementById('loginMessage');

    message.textContent = '';

    let users = JSON.parse(localStorage.getItem('users')) || [];

    const hashedPassword = await hashPassword(password);

    const user = users.find(function (u) {
      return (u.username === userInput || u.email === userInput) && u.password === hashedPassword;
    });

    if (!user) {
      message.textContent = 'Invalid Username/Email or Password.';

      return;
    }

    sessionStorage.setItem('currentUser', JSON.stringify(user));

    window.location.href = 'dashboard.html';
  });
}

if (window.location.pathname.includes('dashboard.html')) {
  const user = JSON.parse(sessionStorage.getItem('currentUser'));

  if (!user) {
    window.location.href = 'index.html';
  } else {
    document.getElementById('showUsername').textContent = user.username;

    document.getElementById('showEmail').textContent = user.email;
  }
}

const logoutBtn = document.getElementById('logoutBtn');

if (logoutBtn) {
  logoutBtn.addEventListener('click', function () {
    sessionStorage.removeItem('currentUser');

    window.location.href = 'index.html';
  });
}
