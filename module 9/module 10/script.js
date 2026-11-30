// Task 1: Create a book object with a method that returns a summary
const novel = {
  title: "Eloquent JavaScript",
  author: "Marijn Haverbeke",
  pages: 472,
  getSummary() {
    return `"${this.title}" written by ${this.author} (${this.pages} pages)`;
  }
};
console.log("Book Summary:", novel.getSummary());

// Task 2: Count how often each character appears in a word using an object
function letterFrequency(str) {
  const freqMap = {};
  for (const letter of str.toLowerCase()) {
    freqMap[letter] = (freqMap[letter] || 0) + 1;
  }
  return freqMap;
}
console.log("Character Frequency ('developer'):", letterFrequency("developer"));

// Task 3: Group an array of employees by department
const staffList = [
  { name: "KarthiKeyan", dept: "Backend" },
  { name: "Kavya", dept: "UI/UX" },
  { name: "Deepak", dept: "Backend" },
  { name: "Nithya", dept: "QA" },
  { name: "Sanjay", dept: "UI/UX" }
];

const byDepartment = staffList.reduce((groups, member) => {
  if (!groups[member.dept]) groups[member.dept] = [];
  groups[member.dept].push(member.name);
  return groups;
}, {});

console.log("Grouped Employees:", byDepartment);