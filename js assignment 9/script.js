// ==========================================
// JavaScript Assignment 9
// ==========================================


// ==========================================
// Q1. Block Scope (let, var, const)
// ==========================================
console.log("\nQ1. Block Scope Example");

let x = 100;
var y = 20;
const z = 30;

{
    let x = 100;
    var y = 200;
    const z = 300;

    console.log("Inside block:", x, y, z);
}

console.log("Outside block:", x, y, z);


// ==========================================
// Q2. Access Element from Array
// ==========================================
console.log("\nQ2. Access Array Element");

let fruits = ["Apple", "Banana", "Mango"];
console.log("Second fruit:", fruits[1]);


// ==========================================
// Q3. Modify Array using push()
// ==========================================
console.log("\nQ3. Modify Array");

let arr = [1, 2];
arr.push(3);
console.log("Modified array:", arr);


// ==========================================
// Q4. Using map() Function
// ==========================================
console.log("\nQ4. map() Function");

let numbers = [1, 2, 3, 4, 5];
let squared = numbers.map(num => num * num);
console.log("Squared numbers:", squared);


// ==========================================
// Q5. Using filter() Function
// ==========================================
console.log("\nQ5. filter() Function");

let nums = [1, 2, 3, 4, 5];
let oddNumbers = nums.filter(num => num % 2 !== 0);
console.log("Odd numbers:", oddNumbers);


// ==========================================
// Q6. Template Literals
// ==========================================
console.log("\nQ6. Template Literals");

let name = "Harvansh";
let age = 21;
let profession = "Student";

console.log(`Hello, my name is ${name}. I am ${age} years old and I work as a ${profession}.`);


// ==========================================
// Q7. Function to Calculate Area
// ==========================================
console.log("\nQ7. Area Function");

function calculateArea(length, width) {
    return length * width;
}

console.log("Area:", calculateArea(10, 5));


// ==========================================
// Q8. Object Keys
// ==========================================
console.log("\nQ8. Object Keys");

let person = {
    name: "Harvansh",
    age: 21,
    city: "Delhi"
};

console.log("Object keys:", Object.keys(person));


// ==========================================
// Q9. Merge Objects using Spread Operator
// ==========================================
console.log("\nQ9. Merge Objects");

let obj1 = { a: 1 };
let obj2 = { b: 2 };

let merged = { ...obj1, ...obj2 };
console.log("Merged object:", merged);


// ==========================================
// Q10. Sum Function
// ==========================================
console.log("\nQ10. Sum Function");

function sum(a, b) {
    return a + b;
}

console.log("Sum:", sum(40, 60));
