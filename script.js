const resultInput = document.getElementById('result');
const themeSelect = document.getElementById('theme-select');
const body = document.body;

function appendNumber(number) {
    resultInput.value += number;
}

function appendOperator(operator) {
    if (resultInput.value === '' && operator !== '-') return;
    const lastChar = resultInput.value.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        resultInput.value = resultInput.value.slice(0, -1) + operator;
    } else {
        resultInput.value += operator;
    }
}

function clearDisplay() {
    resultInput.value = '';
}

function deleteLast() {
    resultInput.value = resultInput.value.slice(0, -1);
}

function calculateResult() {
    try {
        resultInput.value = eval(resultInput.value);
    } catch (error) {
        resultInput.value = 'Error';
    }
}

function setTheme(theme) {
    body.className = theme;
    localStorage.setItem('calculator-theme', theme);
}

themeSelect.addEventListener('change', () => {
    setTheme(themeSelect.value);
});

// Load saved theme
const savedTheme = localStorage.getItem('calculator-theme');
if (savedTheme) {
    themeSelect.value = savedTheme;
    setTheme(savedTheme);
} else {
    setTheme('light');
}
