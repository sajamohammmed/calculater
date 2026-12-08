
const display = document.getElementById('display');

// إضافة إدخال للشاشة
function appendCharacter(char) {
    if (display.innerText === '0' && char !== '.') {
        display.innerText = char;
    } else {
        display.innerText += char;
    }
}

function clearDisplay() {
    display.innerText = '0';
}

function deleteLast() {
    if (display.innerText.length === 1 || display.innerText === 'Error') {
        display.innerText = '0';
    } else {
        display.innerText = display.innerText.slice(0, -1);
    }
}

function calculateResult() {
    try {
        let expression = display.innerText;
        expression = expression.replace(/%/g, '/100');
        
        let result = eval(expression);
        
        if (result === Infinity || isNaN(result)) {
            display.innerText = 'Error';
        } else {
            display.innerText = Number.isInteger(result) ? result : parseFloat(result.toFixed(8));
        }
    } catch (error) {
        display.innerText = 'Error';
    }
}

document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        appendCharacter(key);
    } else if (key === '.') {
        appendCharacter('.');
    } else if (key === '+') {
        appendCharacter('+');
    } else if (key === '-') {
        appendCharacter('-');
    } else if (key === '*') {
        appendCharacter('*');
    } else if (key === '/') {
        event.preventDefault();
        appendCharacter('/');
    } else if (key === '%') {
        appendCharacter('%');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculateResult();
    } else if (key === 'Escape') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});
