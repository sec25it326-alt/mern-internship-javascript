// Task 1: Print multiplication table of 7
console.log("Multiplication Table of 7:");
for (let k = 1; k <= 10; k++) {
  console.log(`7 x ${k} = ${7 * k}`);
}

// Task 2: Find the sum of numbers from 1 to 100
let seriesSum = 0;
for (let m = 1; m <= 100; m++) {
  seriesSum += m;
}
console.log("Sum from 1 to 100:", seriesSum);

// Task 3: Print a centred pyramid pattern of 5 rows
console.log("Centred Pyramid (5 rows):");
const rowsCount = 5;
for (let r = 1; r <= rowsCount; r++) {
  const pad = " ".repeat(rowsCount - r);
  const pattern = "*".repeat(2 * r - 1);
  console.log(pad + pattern);
}