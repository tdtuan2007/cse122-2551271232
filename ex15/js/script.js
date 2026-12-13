const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const keypadEl = document.getElementById('keypad');

let currentExpression = '';
let justEvaluated = false;

const OPERATORS = ['+', '−', '×', '÷'];

function tokenize(expr) {
    const normalized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    const tokens = [];
    let i = 0;

    while (i < normalized.length) {
        const ch = normalized[i];
        if (ch === ' ') {
            i += 1;
            continue;
        }
        if ((ch >= '0' && ch <= '9') || ch === '.') {
            let numStr = '';
            let dotCount = 0;
            while (i < normalized.length && ((normalized[i] >= '0' && normalized[i] <= '9') || normalized[i] === '.')) {
                if (normalized[i] === '.') {
                    dotCount += 1;
                    if (dotCount > 1) {
                        throw new Error('Số thập phân không hợp lệ');
                    }
                }
                numStr += normalized[i];
                i += 1;
            }
            tokens.push({ type: 'number', value: Number.parseFloat(numStr) });
            continue;
        }
        if ('+-*/%()'.includes(ch)) {
            tokens.push({ type: 'op', value: ch });
            i += 1;
            continue;
        }
        throw new Error('Ký tự không hợp lệ');
    }

    return tokens;
}

function evaluateExpression(expr) {
    const tokens = tokenize(expr);
    let pos = 0;

    function peek() {
        return tokens[pos];
    }

    function consume() {
        const token = tokens[pos];
        pos += 1;
        return token;
    }

    function parseAddSub() {
        let left = parseMulDiv();
        while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
            const op = consume().value;
            const right = parseMulDiv();
            left = op === '+' ? left + right : left - right;
        }
        return left;
    }

    function parseMulDiv() {
        let left = parseUnary();
        while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/')) {
            const op = consume().value;
            const right = parseUnary();
            if (op === '/') {
                if (right === 0) {
                    throw new Error('Không thể chia cho 0');
                }
                left /= right;
            } else {
                left *= right;
            }
        }
        return left;
    }

    function parseUnary() {
        if (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
            const op = consume().value;
            const val = parseUnary();
            return op === '-' ? -val : val;
        }
        return parsePostfix();
    }

    function parsePostfix() {
        let val = parsePrimary();
        while (peek() && peek().type === 'op' && peek().value === '%') {
            consume();
            val /= 100;
        }
        return val;
    }

    function parsePrimary() {
        const token = peek();
        if (!token) {
            throw new Error('Biểu thức thiếu toán hạng');
        }
        if (token.type === 'number') {
            consume();
            return token.value;
        }
        if (token.type === 'op' && token.value === '(') {
            consume();
            const val = parseAddSub();
            if (!peek() || peek().value !== ')') {
                throw new Error('Thiếu dấu ngoặc đóng');
            }
            consume();
            return val;
        }
        throw new Error('Cú pháp không hợp lệ');
    }

    const result = parseAddSub();
    if (pos < tokens.length) {
        throw new Error('Cú pháp không hợp lệ');
    }
    if (!Number.isFinite(result)) {
        throw new Error('Lỗi tính toán');
    }
    return Number.parseFloat(result.toPrecision(12));
}

function updateDisplay(resultText = null) {
    expressionEl.textContent = currentExpression;
    if (resultText !== null) {
        resultEl.textContent = resultText;
    } else if (!currentExpression) {
        resultEl.textContent = '0';
    }
}

function appendValue(val) {
    if (justEvaluated) {
        if (OPERATORS.includes(val) || val === '%') {
            currentExpression = resultEl.textContent === 'Lỗi' ? '' : resultEl.textContent;
        } else {
            currentExpression = '';
        }
        justEvaluated = false;
    }

    const lastChar = currentExpression.slice(-1);
    if (OPERATORS.includes(val) && OPERATORS.includes(lastChar)) {
        currentExpression = currentExpression.slice(0, -1) + val;
    } else {
        currentExpression += val;
    }

    updateDisplay(currentExpression || '0');
}

function appendParenthesis() {
    if (justEvaluated) {
        currentExpression = '';
        justEvaluated = false;
    }

    const openCount = (currentExpression.match(/\(/g) || []).length;
    const closeCount = (currentExpression.match(/\)/g) || []).length;
    const lastChar = currentExpression.slice(-1);

    if (openCount > closeCount && lastChar && !OPERATORS.includes(lastChar) && lastChar !== '(') {
        currentExpression += ')';
    } else {
        if (lastChar && ((lastChar >= '0' && lastChar <= '9') || lastChar === ')' || lastChar === '%')) {
            currentExpression += '×(';
        } else {
            currentExpression += '(';
        }
    }

    updateDisplay(currentExpression);
}

function clearAll() {
    currentExpression = '';
    justEvaluated = false;
    updateDisplay('0');
}

function calculate() {
    if (!currentExpression) {
        return;
    }
    try {
        const value = evaluateExpression(currentExpression);
        updateDisplay(String(value));
        justEvaluated = true;
    } catch {
        updateDisplay('Lỗi');
        justEvaluated = true;
    }
}

if (keypadEl) {
    keypadEl.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) {
            return;
        }

        const { action, value } = button.dataset;
        if (action === 'clear') {
            clearAll();
        } else if (action === 'equals') {
            calculate();
        } else if (action === 'paren') {
            appendParenthesis();
        } else if (value) {
            appendValue(value);
        }
    });
}

document.addEventListener('keydown', (event) => {
    const { key } = event;
    if ((key >= '0' && key <= '9') || key === '.' || key === '%') {
        appendValue(key);
    } else if (key === '+') {
        appendValue('+');
    } else if (key === '-') {
        appendValue('−');
    } else if (key === '*') {
        appendValue('×');
    } else if (key === '/') {
        event.preventDefault();
        appendValue('÷');
    } else if (key === '(' || key === ')') {
        appendValue(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape') {
        clearAll();
    } else if (key === 'Backspace') {
        if (!justEvaluated && currentExpression) {
            currentExpression = currentExpression.slice(0, -1);
            updateDisplay(currentExpression || '0');
        }
    }
});
