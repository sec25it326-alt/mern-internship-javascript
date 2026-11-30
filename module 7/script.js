// Task 1: Create a bankAccount() closure with deposit, withdraw, and balance methods
function bankAccount(startingAmount = 0) {
  let funds = startingAmount;
  return {
    deposit(amt) {
      if (amt > 0) funds += amt;
      return funds;
    },
    withdraw(amt) {
      if (amt > 0 && amt <= funds) {
        funds -= amt;
        return funds;
      }
      return "Withdrawal declined: Insufficient balance";
    },
    balance() {
      return funds;
    }
  };
}

const karthiWallet = bankAccount(2500);
karthiWallet.deposit(750);
karthiWallet.withdraw(450);
console.log("Wallet Balance:", karthiWallet.balance());

// Task 2: Function that can be called only once
function executeOnce(callback) {
  let called = false;
  return function (...args) {
    if (!called) {
      called = true;
      return callback(...args);
    }
    return "Function already triggered";
  };
}

const setupSystem = executeOnce(() => "System setup complete!");
console.log(setupSystem());
console.log(setupSystem());

// Task 3: Compare setTimeout loop with var vs let
for (var a = 1; a <= 3; a++) {
  setTimeout(() => console.log("var loop a:", a), 50);
}

for (let b = 1; b <= 3; b++) {
  setTimeout(() => console.log("let loop b:", b), 100);
}