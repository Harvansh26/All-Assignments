const outputDiv = document.getElementById("output");

function display(title, result) {
    outputDiv.innerHTML += `
        <div class="question">
            <h3>${title}</h3>
            <p>${result}</p>
        </div>
    `;
}

/* ================= Q1 ================= */
const states = ["Andhra Pradesh", "Bihar", "Odisha", "Uttar Pradesh", "Karnataka", "Assam"];
const filteredStates = states.filter(state =>
    !["A","E","I","O","U"].includes(state[0].toUpperCase())
);
display("Q1 - States after removing vowels", filteredStates.join(", "));

/* ================= Q2 ================= */
let str = "I love my India";
let reversedSentence = str.split(" ").reverse().join(" ");
display("Q2 - Reversed Sentence", reversedSentence);

/* ================= Q3 ================= */
let string = "INDIA".split("");
string.splice(3, 0, "O","N","E","S");
display("Q3 - Modified String", string.join(""));

/* ================= Q4 ================= */
let text = "JavaScript is a powerful language";
let vowels = "aeiouAEIOU";
let vCount = 0, cCount = 0;

for (let char of text) {
    if (/[a-zA-Z]/.test(char)) {
        vowels.includes(char) ? vCount++ : cCount++;
    }
}
display("Q4 - Vowels & Consonants", `Vowels: ${vCount}, Consonants: ${cCount}`);

/* ================= Q5 ================= */
function correctfn(string, wrong, correct) {
    return string.replace(wrong, correct);
}
display("Q5 - Replace Word", correctfn("I have a blak pen", "blak", "black"));

/* ================= Q6 ================= */
let inputArr = [1,2,3,9,10,7,5,4,3];
let greaterThan5 = inputArr.filter(num => num > 5);
display("Q6 - Numbers > 5", greaterThan5.join(", "));

/* ================= Q7 ================= */
const students = [
{ name: "Ram", scores: [80,70,60] },
{ name: "Mohan", scores: [80,70,90] },
{ name: "Sai", scores: [60,70,80] },
{ name: "Hemang", scores: [90,90,80,80] },
];

const averages = students.map(s => {
    let total = s.scores.reduce((a,b) => a+b, 0);
    return `${s.name}: ${total/s.scores.length}`;
});
display("Q7 - Students Average", averages.join("<br>"));

/* ================= Q8 ================= */
function repeatedSum(num) {
    while (num >= 10) {
        num = num.toString().split("").reduce((a,b)=>a+Number(b),0);
    }
    return num;
}
display("Q8 - Repeated Sum of 456", repeatedSum(456));

/* ================= Q9 ================= */
function countWords(p) {
    return p.trim().split(/\s+/).length;
}
display("Q9 - Word Count", countWords("JavaScript is very powerful and easy to learn"));

/* ================= Q10 ================= */
function reverseString(s) {
    return s.split("").reverse().join("");
}
display("Q10 - Reverse Hello", reverseString("Hello"));

/* ================= Q11 ================= */
const data = [
{ student1:{subject1:44,subject2:56,subject3:87,subject4:97,subject5:37}},
{ student2:{subject1:44,subject2:56,subject3:87,subject4:97,subject5:37}},
{ student3:{subject1:44,subject2:56,subject3:87,subject4:97,subject5:37}}
];

const output = data.map(obj=>{
    let key = Object.keys(obj)[0];
    let values = Object.values(obj[key]);
    let total = values.reduce((a,b)=>a+b,0);
    return `${key}: ${total/values.length}`;
});
display("Q11 - Students Average Object", output.join("<br>"));
