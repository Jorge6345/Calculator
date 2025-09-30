// Prevent default double-click behavior (can trigger zoom on some iOS versions)
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });

function divide (firstNumber, secondNumber) {
    return firstNumber / secondNumber;
}
function multiply (firstNumber, secondNumber) {
    return firstNumber * secondNumber;
}
function subtract (firstNumber, secondNumber) {
    return firstNumber - secondNumber;
}
function add (firstNumber, secondNumber) {
    return firstNumber + secondNumber;
}

function operation (operator, firstNumber, secondNumber) {
    if (operator === "÷") {
        return divide(firstNumber, secondNumber);
    }
    else if (operator === "x") {
        return multiply(firstNumber, secondNumber);
    }
    else if (operator === "-") {
        return subtract(firstNumber, secondNumber);
    }
    else if (operator === "+") {
        return add(firstNumber, secondNumber);
    }
}

let numberArr = [];
let previousNumber = 0;
let currentNumber = 0;
let decimalCounter = 0;
let operatorRoundCounter = 0;
let previousOperator = "";
let currentOperator = "";
let isOperatorPressed = false;

const allNumbersButtons = document.querySelectorAll(".number");
const calculatorDisplay = document.getElementById("screen-display");
const allClearButton = document.getElementById("ac");
const clearButton = document.getElementById("c");
const allOperatorsButtons = document.querySelectorAll(".operator");
const equalButton = document.getElementById("equal");



allNumbersButtons.forEach(number => {
    number.addEventListener("pointerup", () => {
        allOperatorsButtons.forEach(operator => {
            operator.style.backgroundColor = "rgb(74, 194, 198)";
        });

        if (isOperatorPressed) {
            previousNumber = parseFloat(calculatorDisplay.textContent);
            operatorRoundCounter += 1;
            decimalCounter = 0;

            numberArr.length = 0;
            calculatorDisplay.textContent = "";

            if (numberArr.length === 0 && number.textContent === "." && decimalCounter < 1) {
                numberArr.push("0");
                calculatorDisplay.textContent += numberArr[numberArr.length - 1];

                numberArr.push(number.textContent);
                calculatorDisplay.textContent += numberArr[numberArr.length - 1];

                decimalCounter += 1;
            }
            else if (number.textContent === "." && decimalCounter < 1) {
                numberArr.push(number.textContent);
                calculatorDisplay.textContent += numberArr[numberArr.length - 1];

                decimalCounter += 1;
            }
            else if (number.textContent != ".") {
                numberArr.push(number.textContent);
                calculatorDisplay.textContent += numberArr[numberArr.length - 1];
            }

            isOperatorPressed = false;
        }
        else if (!(numberArr.length === 0 && number.textContent === "0")) {
            
            if (numberArr.length === 0) {
            calculatorDisplay.textContent = "";
            }

            if (numberArr.length === 0 && number.textContent === "." && decimalCounter < 1) {
                numberArr.push("0");
                calculatorDisplay.textContent += numberArr[numberArr.length - 1];

                numberArr.push(number.textContent);
                calculatorDisplay.textContent += numberArr[numberArr.length - 1];

                decimalCounter += 1;
            }
            else if (number.textContent === "." && decimalCounter < 1) {
                numberArr.push(number.textContent);
                calculatorDisplay.textContent += numberArr[numberArr.length - 1];

                decimalCounter += 1;
            }
            else if (number.textContent != ".") {
                numberArr.push(number.textContent);
                calculatorDisplay.textContent += numberArr[numberArr.length - 1];
            }
        }

        calculatorDisplay.scrollLeft = calculatorDisplay.scrollWidth;
    });
});

allClearButton.addEventListener("pointerup", () => {
    allOperatorsButtons.forEach(operator => {
            operator.style.backgroundColor = "rgb(74, 194, 198)";
    });

    numberArr.length = 0;
    calculatorDisplay.textContent = "0";
    decimalCounter = 0;
    operatorRoundCounter = 0;
    previousNumber = 0;
    currentNumber = 0;
    previousOperator = "";
    currentOperator = "";
    isOperatorPressed = false;
});

clearButton.addEventListener("pointerup", () => {
    if (isOperatorPressed) {
        allOperatorsButtons.forEach(operator => {
                operator.style.backgroundColor = "rgb(74, 194, 198)";
        });

        isOperatorPressed = false;
    }
    else {
        let lastNumber = numberArr.pop();
        calculatorDisplay.textContent = calculatorDisplay.textContent.slice(0, -1);

        if (numberArr.length === 0) {
            calculatorDisplay.textContent = "0";
        }

        if (lastNumber === ".") {
            decimalCounter = 0;
        }
        calculatorDisplay.scrollLeft = calculatorDisplay.scrollWidth;
    }
});

allOperatorsButtons.forEach(operator => {
    operator.addEventListener("pointerup", () => {
         allOperatorsButtons.forEach(operator => {
            operator.style.backgroundColor = "rgb(74, 194, 198)";
        });

        currentNumber = parseFloat(calculatorDisplay.textContent);

        if (operatorRoundCounter > 0) {
            if (previousOperator === "÷") {
                calculatorDisplay.textContent = divide(previousNumber, currentNumber);
            }
            else if (previousOperator === "x") {
                calculatorDisplay.textContent = multiply(previousNumber, currentNumber);
            }
            else if (previousOperator === "-") {
                calculatorDisplay.textContent = subtract(previousNumber, currentNumber);
            }
            else if (previousOperator === "+") {
                calculatorDisplay.textContent = add(previousNumber, currentNumber);
            }

            calculatorDisplay.scrollLeft = calculatorDisplay.scrollWidth;
            operatorRoundCounter = 0;
        }

        operator.style.backgroundColor = "rgba(74, 194, 198, 0.671)";

        currentOperator = operator.textContent;
        previousOperator = operator.textContent;
        isOperatorPressed = true;
    });
});

equalButton.addEventListener("pointerup", () => {
    currentNumber = parseFloat(calculatorDisplay.textContent);

    if (previousOperator === "÷") {
        calculatorDisplay.textContent = divide(previousNumber, currentNumber);
    }
    else if (previousOperator === "x") {
        calculatorDisplay.textContent = multiply(previousNumber, currentNumber);
    }
    else if (previousOperator === "-") {
        calculatorDisplay.textContent = subtract(previousNumber, currentNumber);
    }
    else if (previousOperator === "+") {
        calculatorDisplay.textContent = add(previousNumber, currentNumber);
    }

    calculatorDisplay.scrollLeft = calculatorDisplay.scrollWidth;
    operatorRoundCounter = 0;
});