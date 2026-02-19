function calculate(operator) {

    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const resultDiv = document.getElementById("result");

    if (isNaN(num1) || isNaN(num2)) {
        resultDiv.textContent = "Result: Please enter valid numbers";
        return;
    }

    let result;

    switch(operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                resultDiv.textContent = "Result: Cannot divide by zero";
                return;
            }
            result = num1 / num2;
            break;
    }

    resultDiv.textContent = "Result: " + result;
}
