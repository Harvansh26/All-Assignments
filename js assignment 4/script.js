/* =============================
   1️⃣ Dark Theme Toggle
============================= */

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});


/* =============================
   2️⃣ Dynamic Div Creation
============================= */

const createDivBtn = document.getElementById("createDivBtn");
const divContainer = document.getElementById("divContainer");

createDivBtn.addEventListener("click", function() {
    const newDiv = document.createElement("div");
    newDiv.textContent = "New Div Created!";
    newDiv.style.padding = "10px";
    newDiv.style.marginTop = "10px";
    newDiv.style.background = "lightgreen";
    divContainer.appendChild(newDiv);
});


/* =============================
   3️⃣ Hide Show Paragraph
============================= */

const para = document.getElementById("para");
const toggleParaBtn = document.getElementById("toggleParaBtn");

toggleParaBtn.addEventListener("click", function() {
    if (para.style.display === "none") {
        para.style.display = "block";
    } else {
        para.style.display = "none";
    }
});


/* =============================
   4️⃣ Dynamic CSS
============================= */

const box = document.getElementById("box");
const styleBtn = document.getElementById("styleBtn");

styleBtn.addEventListener("click", function() {
    box.style.background = "purple";
    box.style.color = "white";
    box.style.borderRadius = "20px";
});
