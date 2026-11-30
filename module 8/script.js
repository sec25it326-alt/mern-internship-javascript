// Task 1: Reverse a string and check whether it is a palindrome
function verifyPalindrome(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const flipped = [...cleaned].reverse().join("");
  return { input: text, reversed: flipped, isPalindrome: cleaned === flipped };
}
console.log("Palindrome Check:", verifyPalindrome("Radar"));
console.log("Palindrome Check:", verifyPalindrome("Developer"));

// Task 2: Count the vowels in a sentence
function getVowelCount(phrase) {
  const found = phrase.match(/[aeiou]/gi);
  return found ? found.length : 0;
}
console.log("Vowel Count:", getVowelCount("Building Modern Web Apps with JavaScript"));

// Task 3: Calculate a person's age from a date of birth
function getAgeFromDOB(birthDateStr) {
  const birthDate = new Date(birthDateStr);
  const now = new Date();
  let years = now.getFullYear() - birthDate.getFullYear();
  const mDiff = now.getMonth() - birthDate.getMonth();
  if (mDiff < 0 || (mDiff === 0 && now.getDate() < birthDate.getDate())) {
    years--;
  }
  return years;
}
console.log("Age for 2007-08-22:", getAgeFromDOB("2007-08-22"));