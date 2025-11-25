let firstNumber = ""
let operator = null
let secondNumber = ""

const display = document.querySelector("#display")
const buttons = document.querySelectorAll("button")


function add(a, b) {
    return a + b
}

function subtract(a, b) {
    return a - b
}

function multiply(a, b) {
    return a * b
}

function divide(a, b) {
    if (b === 0) return "Error: Cannot divide by 0"
    return a / b
}


function operate(operator, a, b) {
    const numA = Number(a)
    const numB = Number(b)

    switch (operator) {
        case "+":
            return add(numA, numB)
        case "-":
            return subtract(numA, numB)
        case "x":
            return multiply(numA, numB)
        case "÷":
            return divide(numA, numB)
        default:
            return "Error: Invalid operator"
    }
}

// Add event listener to every button
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent
        
        if (value.toUpperCase() === "AC") return clearCalculator();
        if (value === "=") return calculate();

        if (value === "del") {
            if (secondNumber) {
                secondNumber = secondNumber.slice(0, -1);
            } else if (operator) {
                operator = null;
                display.textContent = display.textContent.slice(0, -3); // Remove " operator "
                return;
            } else {
                firstNumber = firstNumber.slice(0, -1);
            }
            display.textContent = display.textContent.slice(0, -1);
            return;
        }

        if (button.classList.contains("operator")) {
            operator = value
            display.textContent += " " + operator + " ";
            return;
        }

        // it is a number or dot
        if (!operator) {
            firstNumber += value
        } else {
            secondNumber += value
        }
        display.textContent += value


    });
});


function calculate() {
    if ((!firstNumber) || (!secondNumber) || (!operator)) return;

    const result = operate(operator, firstNumber, secondNumber)
    display.textContent = result

    // Prepare for next input
    firstNumber = String(result)
    secondNumber = ""
    operator = null
}

function clearCalculator() {
    firstNumber = "";
    operator = null;
    secondNumber = "";
    display.textContent = "";
}

