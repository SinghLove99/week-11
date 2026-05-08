// Ask for the user's name
let userName = prompt("What is your name?");

// Get the current hour
let currentHour = new Date().getHours();

// Time-based greeting
if (currentHour < 12) {
    console.log("Good morning, " + userName + "!");
} else if (currentHour < 18) {
    console.log("Good afternoon, " + userName + "!");
} else {
    console.log("Good evening, " + userName + "!");
}

// Ask for birth year
let birthYear = prompt("What year were you born?");

// Calculate age
let age = 2026 - birthYear;

// Calculate approximate days lived
let daysLived = age * 365;

// Print days lived
console.log("You have lived for approximately " + daysLived + " days!");

// Age verification
if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}
const darkModeButton = document.querySelector("#dark-mode-toggle");

darkModeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});
querySelector("#dark-mode-toggle")