// app.js

const expressionDisplay = document.querySelector(".expression");
const currentInputDisplay = document.querySelector(".current-input");
const buttons = document.querySelectorAll("button");

let currentInput = "0";
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

const performCalculation = {
  "/": (first, second) => first / second,
  "*": (first, second) => first * second,
  "+": (first, second) => first + second,
  "-": (first, second) => first - second,
};

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const buttonText = event.target.textContent;

    if (event.target.classList.contains("number")) {
      if (waitingForSecondOperand) {
        currentInput = buttonText;
        waitingForSecondOperand = false;
      } else {
        currentInput =
          currentInput === "0" ? buttonText : currentInput + buttonText;
      }
      currentInputDisplay.textContent = currentInput;
    } else if (event.target.classList.contains("operator")) {
      const inputValue = parseFloat(currentInput);

      if (firstOperand === null) {
        firstOperand = inputValue;
      } else if (operator && !waitingForSecondOperand) {
        const result = performCalculation[operator](firstOperand, inputValue);
        firstOperand = result;
        currentInput = String(result);
        currentInputDisplay.textContent = currentInput;
      }

      waitingForSecondOperand = true;
      operator = buttonText;

      expressionDisplay.textContent = firstOperand + " " + operator;
    } else if (event.target.classList.contains("btn-equal")) {
      const inputValue = parseFloat(currentInput);
      if (firstOperand === null || operator === null) return;

      expressionDisplay.textContent =
        firstOperand + " " + operator + " " + inputValue + " =";

      const result = performCalculation[operator](firstOperand, inputValue);

      currentInput = String(result);
      firstOperand = null;
      operator = null;
      waitingForSecondOperand = false;

      setTimeout(() => {
        currentInputDisplay.textContent = currentInput;
        expressionDisplay.textContent = "";
      }, 500);
    } else if (buttonText === "C") {
      currentInput = "0";
      firstOperand = null;
      operator = null;
      waitingForSecondOperand = false;
      expressionDisplay.textContent = "";
      currentInputDisplay.textContent = currentInput;
    } else if (buttonText === "DEL") {
      currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
      currentInputDisplay.textContent = currentInput;
    }
  });
});
