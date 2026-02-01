// Part A: Console Hello World
console.log("Hello, World!");

// Part B: Webpage Hello World
document.getElementById("output").textContent = "Hello, World!";

// Part C: Variable Declarations
let studentName = "Jasmine";
const age = 28;
let isStudent = true;
let emptyValue = null;
let notAssigned;

// Part D: Console Output
console.log("Student Name:", studentName);
console.log("Type of studentName:", typeof studentName);

console.log("Age:", age);
console.log("Type of age:", typeof age);

console.log("Is Student:", isStudent);
console.log("Type of isStudent:", typeof isStudent);

console.log("Empty Value:", emptyValue);
console.log("Type of emptyValue:", typeof emptyValue);

console.log("Not Assigned:", notAssigned);
console.log("Type of notAssigned:", typeof notAssigned);

// Part E: Variable Reassignment
studentName = "Alex";
console.log("Updated Student Name:", studentName);

// This will cause an error because age is a const
// age = 25;
