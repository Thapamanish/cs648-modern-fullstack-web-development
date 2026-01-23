"use strict";

function promptForInteger(message) {
  const input = prompt(message);
  if (input === null) return null;

  const num = Number.parseInt(input, 10);
  if (Number.isNaN(num)) {
    alert("Please enter a valid integer.");
    return promptForInteger(message);
  }
  return num;
}

const a = promptForInteger("Enter the first integer:");
if (a !== null) {
  const b = promptForInteger("Enter the second integer:");
  if (b !== null) {
    if (a > b) {
      document.write(`<p>Larger number is: <strong>${a}</strong></p>`);
    } else if (b > a) {
      document.write(`<p>Larger number is: <strong>${b}</strong></p>`);
    } else {
      document.write(`<p>Both numbers are equal: <strong>${a}</strong></p>`);
    }
  }
}
