"use strict";

function promptForInteger(message) {
  const input = prompt(message);
  if (input === null) return null;

  const num = Number.parseInt(input, 10);
  if (Number.isNaN(num)) {
    alert("Please enter a valid number.");
    return promptForInteger(message);
  }
  return num;
}

const start = promptForInteger("Enter a number to count down from:");
if (start !== null) {
  for (let i = start; i >= 0; i--) {
    document.write(i + "<br>");
  }
}
