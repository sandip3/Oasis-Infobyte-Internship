let number1 = '';
let number2 = '';
let operator = '';
let result = '';

let btn_collection = document.querySelectorAll('.btn');

btn_collection.forEach(btn => {
  btn.addEventListener('click', e => {
    // console.group('');
    // console.log('Tag : ', e.target);
    // console.log('Text : ', e.target.textContent);
    // console.log('Data Value : ', e.target.dataset.value);
    // console.groupEnd('');

    let inputValue =
      e.target.textContent.trim() === '' ? e.target.dataset.value : e.target.textContent;

    inputValue = inputValue.trim();
    // console.log(inputValue);

    if (!isNaN(inputValue) || inputValue === '.') {
      numberHandler(inputValue);
    } else if (['/', '*', '-', '+'].includes(inputValue)) {
      oprtoerHandler(inputValue);
    } else if (inputValue === 'clear') {
      backspaceHandler(inputValue);
    } else if (inputValue === 'C') {
      clearHandler();
    } else if (inputValue === '=') {
      equalHandler();
    }
    uiUpdater();
  });
});

document.addEventListener('keydown', e => {
  let inputValue = e.key;

  if (!isNaN(inputValue) || inputValue === '.') {
    numberHandler(inputValue);
  } else if (['/', '*', '-', '+'].includes(inputValue)) {
    oprtoerHandler(inputValue);
  } else if (inputValue === 'Backspace') {
    backspaceHandler(inputValue);
  } else if (inputValue === 'Escape') {
    clearHandler();
  } else if (inputValue === '=' || inputValue === 'Enter') {
    equalHandler();
  }
  uiUpdater();
});

function calculate(num1, num2, op) {
  num1 = Number(num1);
  num2 = Number(num2);

  //   console.group('calculate Data : ');
  //   console.log(`num1 = ${num1}`);
  //   console.log(`num2 = ${num2}`);
  //   console.log(`OP = ${op}`);
  //   console.groupEnd();

  switch (op) {
    case '+':
      return num1 + num2;

    case '-':
      return num1 - num2;

    case '*':
      return num1 * num2;

    case '/':
      if (num2 === 0) {
        return 'Cannot divide by zero';
      } else {
        return num1 / num2;
      }

    default:
      return 'Error';
  }
}

function numberHandler(num) {
//   console.warn('Data added ', num);

  if (number1.includes('.') && num === '.') {
    return;
  }
  number1 += num;
}

function oprtoerHandler(op) {
  //   console.group('operator Handler Start ');
  //   console.log('Number 1 : ', number1, ' , ', typeof number1);
  //   console.log('Number 2 : ', number2, ' , ', typeof number2);
  //   console.log('operator : ', op, ' , ', typeof op);
  //   console.groupEnd();

  if (number2.trim() === '') {
    // console.warn('Num 1 Swap');

    number2 = number1;
    number1 = '';
    operator = op;
  } else {
    // console.warn('Num 2 is storing Ans');

    result = String(calculate(number1, number2, operator));

    operator = op;
    number2 = result;
    number1 = '';

    console.error('result : ', result);
  }
  //   console.group('operator Handler End ');
  //   console.log('Number 1 : ', number1, ' , ', typeof number1);
  //   console.log('Number 2 : ', number2, ' , ', typeof number2);
  //   console.log('operator : ', op, ' , ', typeof op);
  //   console.groupEnd();
}

function backspaceHandler(num) {
//   console.group();
//   console.log('Num 1 : ', number1, typeof number1);
//   console.log('Num 2 : ', number2, typeof number2);
//   console.log('OP : ', operator, typeof operator);
//   console.groupEnd();

  if (number1.length >= 1) {
    number1 = number1.slice(0, -1);
  } else if (number1 === '' && operator === '') {
    number2 = number2.slice(0, -1);
  } else if (number1.length === 0) {
    // Condition : number1 === ''
    operator = '';
  }
  uiUpdater();
}

function clearHandler() {
  number1 = '';
  number2 = '';
  operator = '';
  result = '';

  uiUpdater();
}

function equalHandler() {
  result = String(calculate(number1, number2, operator));

//   console.error('result : ', result);
}

function uiUpdater() {
  document.querySelector('.qus').textContent = number2 + ' ' + operator + ' ' + number1;
  document.querySelector('.ans').textContent = result;
}
