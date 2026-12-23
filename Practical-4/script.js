const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("result");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");

function getNumbers() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultDisplay.textContent = "Result: Please enter valid numbers.";
        return null;
    }
    return { a, b };
}

function add() {
    const nums = getNumbers();
    if (nums) {
        resultDisplay.textContent = "Result: " + (nums.a + nums.b);
    }
}

function subtract() {
    const nums = getNumbers();
    if (nums) {
        resultDisplay.textContent = "Result: " + (nums.a - nums.b);
    }
}

function multiply() {
    const nums = getNumbers();
    if (nums) {
        resultDisplay.textContent = "Result: " + (nums.a * nums.b);
    }
}

function divide() {
    const nums = getNumbers();
    if (nums) {
        if (nums.b === 0) {
            resultDisplay.textContent = "Result: Cannot divide by zero.";
        } else {
            resultDisplay.textContent = "Result: " + (nums.a / nums.b);
        }
    }
}

addBtn.addEventListener("click", add);
subBtn.addEventListener("click", subtract);
mulBtn.addEventListener("click", multiply);
divBtn.addEventListener("click", divide);
