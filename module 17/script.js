// Task 1: Countdown from 5 using setInterval and stop at zero
let seconds = 5;
const intervalId = setInterval(() => {
  console.log("Timer:", seconds);
  if (seconds === 0) {
    clearInterval(intervalId);
    console.log("Timer completed!");
  }
  seconds--;
}, 300);

// Task 2: delay(ms) function returning a Promise
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function showDelayedWelcome() {
  await delay(250);
  console.log("Delayed message after 250ms: Welcome KarthiKeyan S!");
}
showDelayedWelcome();

// Task 3: Promise.allSettled with one failing task
const loadUser = Promise.resolve("User Data Ready");
const loadMetrics = Promise.reject(new Error("Metrics Service Unavailable"));
const loadNotifications = Promise.resolve("3 New Alerts");

Promise.allSettled([loadUser, loadMetrics, loadNotifications]).then((outcomes) => {
  outcomes.forEach((item, index) => {
    console.log(`Promise ${index + 1}:`, item.status, "| Info:", item.value ?? item.reason.message);
  });
});