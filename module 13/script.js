"use strict";

// Custom ValidationError class
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

// Task 1: Safe divide function throwing an error for division by zero
function safeDivide(numerator, denominator) {
  if (denominator === 0) {
    throw new Error("Cannot divide by zero");
  }
  return numerator / denominator;
}

try {
  console.log("45 / 9 =", safeDivide(45, 9));
  console.log("18 / 0 =", safeDivide(18, 0));
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}

// Task 2: Validate an email string and throw ValidationError if no @ symbol
function verifyEmail(address) {
  if (typeof address !== "string" || !address.includes("@")) {
    throw new ValidationError(`Missing '@' in email: "${address}"`);
  }
  return `Verified email: ${address}`;
}

try {
  console.log(verifyEmail("karthikeyan.s@college.edu"));
  console.log(verifyEmail("karthikeyan.college.edu"));
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}

// Task 3: Loop trace with debugging log
let accumulator = 0;
for (let idx = 1; idx <= 4; idx++) {
  accumulator += idx * 3;
  // debugger; // Uncomment in browser DevTools to inspect each iteration
  console.log(`Iteration ${idx} -> accumulator: ${accumulator}`);
}