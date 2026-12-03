// DOM Manipulation


// Selecting with ID
// document.getElementById("heading");
// console.log(heading.textContent);

// Selecting with className
// let paragraph =  document.getElementsByClassName("paragraph");
// console.log(paragraph);

// Selecting with tagName
// let paras = document.getElementsByTagName("p"); 
// console.log(paras);

// Query Selector

// let div = document.querySelector("div");
// console.log(div);

// Practice Questions

// Task 1
let heading = document.querySelector("h1");
console.log(heading.innerText);

heading.innerText = heading.innerText + " from Abdullah Hussain";
console.dir(heading.innerText);