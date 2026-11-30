// Task 1: Shape class with Circle and Rectangle subclasses
class Shape {
  constructor(label) {
    this.label = label;
  }
  area() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("Circle");
    this.radius = radius;
  }
  area() {
    return +(Math.PI * this.radius ** 2).toFixed(2);
  }
}

class Rectangle extends Shape {
  constructor(length, breadth) {
    super("Rectangle");
    this.length = length;
    this.breadth = breadth;
  }
  area() {
    return this.length * this.breadth;
  }
}

const circleObj = new Circle(7);
const rectObj = new Rectangle(12, 5);
console.log(`${circleObj.label} Area:`, circleObj.area());
console.log(`${rectObj.label} Area:`, rectObj.area());

// Task 2: Library class that can add, remove, and list books
class Library {
  constructor() {
    this.collection = [];
  }
  addBook(bookTitle) {
    this.collection.push(bookTitle);
  }
  removeBook(bookTitle) {
    this.collection = this.collection.filter((item) => item !== bookTitle);
  }
  listBooks() {
    return this.collection;
  }
}

const deptLibrary = new Library();
deptLibrary.addBook("Clean Architecture");
deptLibrary.addBook("JavaScript: The Good Parts");
deptLibrary.addBook("System Design Interview");
deptLibrary.removeBook("JavaScript: The Good Parts");
console.log("Library Books:", deptLibrary.listBooks());

// Task 3: Bank account class with a private PIN field
class BankAccount {
  #pin;
  #balance;

  constructor(holderName, pinCode, openingBalance) {
    this.holderName = holderName;
    this.#pin = pinCode;
    this.#balance = openingBalance;
  }

  getBalance(inputPin) {
    if (inputPin !== this.#pin) return "Error: Incorrect PIN";
    return `${this.holderName}'s Balance: ₹${this.#balance}`;
  }
}

const myBank = new BankAccount("KarthiKeyan S", 9876, 8500);
console.log(myBank.getBalance(1234));
console.log(myBank.getBalance(9876));