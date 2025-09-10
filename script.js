let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecondNumber = false;
let lastPressedEqual = false;

const display = document.querySelector(".display");

function updateDisplay(value) {
  display.textContent = value === undefined || value === null ? "" : String(value);
}

function safeGet(id) {
  return document.getElementById(id) || null;
}

//Compute Function
function compute() {
  const n1 = parseFloat(firstNumber);
  const n2 = parseFloat(secondNumber);

  if (isNaN(n1) || isNaN(n2)) return "Error";

  let res;
  switch (operator) {
    case "+": res = n1 + n2; break;
    case "-": res = n1 - n2; break;
    case "*": res = n1 * n2; break;
    case "/": res = n2 !== 0 ? n1 / n2 : "Error"; break;
    default: res = n1;
  }

  if (res === "Error") return "Error";
  return Number.parseFloat(res.toFixed(12));
}

//Numbers
const numbers = ["0","1","2","3","4","5","6","7","8","9","dot"];
numbers.forEach(id => {
  const el = safeGet(id);
  if (!el) return;
  el.addEventListener("click", () => handleNumber(id));
});

function handleNumber(id) {
  if (lastPressedEqual && !isSecondNumber) {
    firstNumber = "";
    lastPressedEqual = false;
  }

  if (!isSecondNumber) {
    if (id === "dot") {
      if (firstNumber === "") firstNumber = "0.";
      else if (!firstNumber.includes(".")) firstNumber += ".";
    } else {
      firstNumber += id;
    }
    updateDisplay(firstNumber);
  } else {
    if (id === "dot") {
      if (secondNumber === "") secondNumber = "0.";
      else if (!secondNumber.includes(".")) secondNumber += ".";
    } else {
      secondNumber += id;
    }
    updateDisplay(secondNumber);
  }
}

// Operators
const operatorMap = {
  plus: "+",
  minus: "-",
  multiply: "*",
  divide: "/"
};

Object.keys(operatorMap).forEach(key => {
  const el = safeGet(key);
  if (!el) return;
  el.addEventListener("click", () => handleOperator(operatorMap[key]));
});

function handleOperator(newOp) {
  if (operator && secondNumber !== "") {
    const result = compute();
    if (result === "Error") return reset("Error");
    firstNumber = String(result);
    secondNumber = "";
    operator = newOp;
    isSecondNumber = true;
    lastPressedEqual = false;
    updateDisplay(firstNumber);
    return;
  }

  if (operator && secondNumber === "") {
    operator = newOp;
    return;
  }

  if (!operator && firstNumber !== "") {
    operator = newOp;
    isSecondNumber = true;
    lastPressedEqual = false;
  }
}

//Equal
const equalEl = safeGet("equal");
if (equalEl) equalEl.addEventListener("click", handleEqual);

function handleEqual() {
  if (!operator || secondNumber === "") return;
  const result = compute();
  if (result === "Error") return reset("Error");

  updateDisplay(result);
  firstNumber = String(result);
  secondNumber = "";
  operator = "";
  isSecondNumber = false;
  lastPressedEqual = true;
}

//Clear
const clearEl = document.querySelector(".btn-clear");
if (clearEl) clearEl.addEventListener("click", () => reset(""));

function reset(message = "") {
  firstNumber = "";
  secondNumber = "";
  operator = "";
  isSecondNumber = false;
  lastPressedEqual = false;
  updateDisplay(message);
}

//RM(Backspace)
const rmEl = safeGet("rm");
if (rmEl) rmEl.addEventListener("click", handleBackspace);

function handleBackspace() {
  if (!isSecondNumber) {
    firstNumber = firstNumber.slice(0, -1);
    updateDisplay(firstNumber);
  } else {
    secondNumber = secondNumber.slice(0, -1);
    updateDisplay(secondNumber);
  }
}

//Keyboar Support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key)) { //digits
    handleNumber(key);
  } else if (key === ".") {
    handleNumber("dot");
  } else if (["+","-","*","/"].includes(key)) {
    handleOperator(key);
  } else if (key === "Enter" || key === "=") {
    handleEqual();
  } else if (key === "Backspace") {
    handleBackspace();
  } else if (key.toLowerCase() === "c" || key === "Escape") {
    reset("");
  }
});