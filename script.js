let firstNumber = ""
let operator = null
let secondNumber = ""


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
        case "*":
            return multiply(numA, numB)
        case "/":
            return divide(numA, numB)
        default:
            return "Error: Invalid operator"
    }
}

console.log(operate("/", 2, 4))
