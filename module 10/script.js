// Task 1: Find the second largest number in an array
function findSecondHighest(arr) {
  const distinctSorted = [...new Set(arr)].sort((a, b) => b - a);
  return distinctSorted[1] ?? null;
}
console.log("Second Highest:", findSecondHighest([31, 84, 59, 84, 72, 19]));

// Task 2: Remove duplicate values from an array
const techStack = ["mongo", "express", "react", "node", "react", "express"];
const distinctStack = [...new Set(techStack)];
console.log("Unique Tech Stack:", distinctStack);

// Task 3: Print names of students scoring above 60
const testScores = [
  { name: "KarthiKeyan", marks: 94 },
  { name: "Naveen", marks: 58 },
  { name: "Harini", marks: 82 },
  { name: "Praveen", marks: 60 },
  { name: "Shruti", marks: 79 }
];

const highScorers = testScores
  .filter((item) => item.marks > 60)
  .map((item) => item.name);

console.log("Students scoring above 60:", highScorers);