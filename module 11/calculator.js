// Task 3: Calculator functions exported as a separate ES module
export const add = (x, y) => x + y;
export const subtract = (x, y) => x - y;
export const multiply = (x, y) => x * y;
export const divide = (x, y) => (y !== 0 ? x / y : "Cannot divide by zero");