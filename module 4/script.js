// Task 1: Find the largest of three numbers
const p = 56, q = 93, r = 71;
let maxNum;
if (p >= q && p >= r) {
  maxNum = p;
} else if (q >= p && q >= r) {
  maxNum = q;
} else {
  maxNum = r;
}
console.log(`Largest among ${p}, ${q}, ${r} is:`, maxNum);

// Task 2: Check whether a year is a leap year
const checkYear = 2024;
const leapResult = (checkYear % 4 === 0 && checkYear % 100 !== 0) || checkYear % 400 === 0;
console.log(`${checkYear} is a leap year:`, leapResult);

// Task 3: Simple calculator using switch
function runCalculator(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b !== 0 ? a / b : "Error: Division by zero";
    default:
      return "Error: Unsupported operator";
  }
}
console.log("Calculator (36 + 14):", runCalculator(36, 14, "+"));
console.log("Calculator (84 / 7):", runCalculator(84, 7, "/"));