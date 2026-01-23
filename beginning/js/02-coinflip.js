"use strict";

var coinFlip = Math.random();
var choice = prompt('Choose "Heads" or "Tails":');

if (choice !== null) {
  choice = choice.toLowerCase();

  if (coinFlip < 0.5) {
    if (choice === "heads") {
      alert("The flip was heads and you chose heads...you win!");
    } else if (choice === "tails") {
      alert("The flip was heads but you chose tails...you lose!");
    } else {
      alert('Invalid choice. Please type "Heads" or "Tails".');
    }
  } else {
    if (choice === "heads") {
      alert("The flip was tails but you chose heads...you lose!");
    } else if (choice === "tails") {
      alert("The flip was tails and you chose tails...you win!");
    } else {
      alert('Invalid choice. Please type "Heads" or "Tails".');
    }
  }
}
