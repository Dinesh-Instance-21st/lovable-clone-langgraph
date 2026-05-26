// script.js - Calculator interaction logic
// This script assumes the DOM elements defined in index.html are present.

// 1. DOM element references
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const resultValue = document.getElementById('resultValue');
const opButtons = document.querySelectorAll('.op-btn');
const clearBtn = document.getElementById('clearBtn');

// 2. Utility: parse input string to float (or NaN)
function parseInput(value) {
    // Trim to handle accidental spaces
    const trimmed = value.trim();
    // Empty string should become NaN
    if (trimmed === '') return NaN;
    const parsed = parseFloat(trimmed);
    return isNaN(parsed) ? NaN : parsed;
}

// 3. Core calculation function
function calculate(operator) {
    const a = parseInput(num1.value);
    const b = parseInput(num2.value);

    // Input validation
    if (isNaN(a) || isNaN(b)) {
        return 'Invalid input';
    }

    // Division by zero guard
    if (operator === '/' && b === 0) {
        return 'Division by zero';
    }

    let result;
    switch (operator) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            result = a / b;
            break;
        default:
            return 'Unknown operator';
    }
    return result;
}

// 4. Display helper – updates UI and error styling
function displayResult(value) {
    // Determine if value is an error (string) or a numeric result
    const isError = typeof value === 'string';
    resultValue.textContent = isError ? value : String(value);
    if (isError) {
        resultValue.classList.add('error');
    } else {
        resultValue.classList.remove('error');
    }
}

// 5. Attach listeners to operation buttons
opButtons.forEach(button => {
    button.addEventListener('click', () => {
        const op = button.dataset.operator;
        const res = calculate(op);
        displayResult(res);
    });
});

// 6. Clear button listener – reset inputs and result display
clearBtn.addEventListener('click', () => {
    num1.value = '';
    num2.value = '';
    resultValue.textContent = '0';
    resultValue.classList.remove('error');
});

// 8. Export calculate for potential external use
window.calculate = calculate;
