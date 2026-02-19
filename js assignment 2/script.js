// ===============================
// QUESTION 1
// Display even numbers from 1 to 100
// ===============================

console.log("Even Numbers from 1 to 100:");

for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// ===============================
// QUESTION 2
// Calculator using switch
// ===============================

function calculate(num1, num2, operator) {

    switch (operator) {

        case "+":
            return num1 + num2;

        case "-":
            return num1 - num2;

        case "*":
            return num1 * num2;

        case "/":
            if (num2 !== 0) {
                return num1 / num2;
            } else {
                return "Cannot divide by zero";
            }

        default:
            return "Invalid operator";
    }
}

// Example Outputs
console.log("Addition:", calculate(10, 5, "+"));
console.log("Subtraction:", calculate(10, 5, "-"));
console.log("Multiplication:", calculate(10, 5, "*"));
console.log("Division:", calculate(10, 5, "/"));


// ===============================
// QUESTION 3
// findTax() using switch
// ===============================

function findTax(salary) {

    let tax = 0;

    switch (true) {

        case (salary > 0 && salary <= 500000):
            tax = salary * 0;
            break;

        case (salary > 500000 && salary <= 1000000):
            tax = salary * 0.10;
            break;

        case (salary > 1000000 && salary <= 1500000):
            tax = salary * 0.20;
            break;

        case (salary > 1500000):
            tax = salary * 0.30;
            break;

        default:
            tax = "Invalid Salary";
    }

    return tax;
}

// Example
console.log("Tax on 1200000:", findTax(1200000));


// ===============================
// QUESTION 4
// Sum of product of corresponding digits
// ===============================

function sumOfProducts(n1, n2) {

    let str1 = n1.toString();
    let str2 = n2.toString();

    let maxLength = Math.max(str1.length, str2.length);

    // Add leading zeros
    str1 = str1.padStart(maxLength, "0");
    str2 = str2.padStart(maxLength, "0");

    let sum = 0;

    for (let i = 0; i < maxLength; i++) {
        sum += Number(str1[i]) * Number(str2[i]);
    }

    return sum;
}

// Example
console.log("Sum of Products (6, 34):", sumOfProducts(6, 34));
