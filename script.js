const display = document.getElementById('display');
const expression = document.getElementById('expression');

function appendValue(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = '';
  expression.textContent = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function squareVal() {
  if (display.value) display.value = `(${display.value})**2`;
}

function toggleSign() {
  if (!display.value) return;
  display.value = display.value.startsWith('-')
    ? display.value.slice(1)
    : '-' + display.value;
}

function calculate() {
  try {
    let expr = display.value;
    if (!expr) return;
    // convert % to /100
    expr = expr.replace(/([0-9.]+)%/g, '($1/100)');
    // auto-close any unclosed parentheses
    const open = (expr.match(/\(/g) || []).length;
    const close = (expr.match(/\)/g) || []).length;
    expr += ')'.repeat(Math.max(0, open - close));
    const result = eval(expr);
    expression.textContent = display.value + ' =';
    display.value = parseFloat(result.toFixed(10));
  } catch {
    display.value = 'Error';
  }
}
