// Task 1: Function returning true if a number is prime
function checkPrime(val) {
  if (val <= 1) return false;
  for (let d = 2; d <= Math.sqrt(val); d++) {
    if (val % d === 0) return false;
  }
  return true;
}
console.log("Is 37 prime?:", checkPrime(37));
console.log("Is 35 prime?:", checkPrime(35));

// Task 2: Arrow function returning the largest of any number of arguments
const maxOfAll = (...values) => Math.max(...values);
console.log("Largest argument:", maxOfAll(22, 65, 118, 49, 87));

// Task 3: Print the nth Fibonacci number using recursion
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}
console.log("9th Fibonacci number:", fib(9));