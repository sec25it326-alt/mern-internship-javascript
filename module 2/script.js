// Task 1: Store name, age, and student status and print with types
const studentName = "KarthiKeyan S";
let currentAge = 19;
const enrolledStatus = true;

console.log("Name:", studentName, "| Type:", typeof studentName);
console.log("Age:", currentAge, "| Type:", typeof currentAge);
console.log("Enrolled:", enrolledStatus, "| Type:", typeof enrolledStatus);

// Task 2: Swap the values of two variables
let alpha = 28;
let beta = 75;
console.log("Before Swap:", { alpha, beta });

[alpha, beta] = [beta, alpha];
console.log("After Swap:", { alpha, beta });

// Task 3: Convert string "99.5" to a number and add 0.5
const rawAmount = "99.5";
const finalAmount = Number(rawAmount) + 0.5;
console.log("Converted & Added Result:", finalAmount);