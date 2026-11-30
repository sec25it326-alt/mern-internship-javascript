import { add, subtract, multiply, divide } from "./calculator.js";

// Task 1: Merge two arrays and remove duplicates using Set
const frontendTools = ["HTML5", "Tailwind", "JavaScript"];
const backendTools = ["JavaScript", "Express", "MongoDB"];
const combinedUnique = [...new Set([...frontendTools, ...backendTools])];
console.log("Merged Unique Tools:", combinedUnique);

// Task 2: Store student roll numbers and names in a Map
const rollDirectory = new Map();
rollDirectory.set(326, "KarthiKeyan S");
rollDirectory.set(105, "Mathivanan M A");
rollDirectory.set(33, "ANTHONIKUMAR M");

rollDirectory.forEach((student, roll) => {
  console.log(`Roll ${roll} -> ${student}`);
});

// Using imported calculator module
console.log("Add (32 + 18):", add(32, 18));
console.log("Subtract (75 - 29):", subtract(75, 29));
console.log("Multiply (9 * 8):", multiply(9, 8));
console.log("Divide (144 / 12):", divide(144, 12));