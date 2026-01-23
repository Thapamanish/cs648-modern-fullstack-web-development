"use strict";

const coinFlip = Math.floor(Math.random() * 2); // 0 or 1
const isHeads = coinFlip === 0;

const choiceRaw = prompt('Choose "Heads" or "Tails":');
if (choiceRaw !== null) {
  const choice = choiceRaw.trim().toLowerCase();
  const userChoseHeads = choice === "heads";
  const userChoseTails = choice === "tails";

  if (!userChoseHeads && !userChoseTails) {
    alert('Invalid choice. Please type "Heads" or "Tails".');
  } else if (isHeads && userChoseHeads) {
    alert("The flip was heads and you chose heads...you win!");
  } else if (isHeads && userChoseTails) {
    alert("The flip was heads but you chose tails...you lose!");
  } else if (!isHeads && userChoseHeads) {
    alert("The flip was tails but you chose heads...you lose!");
  } else {
    alert("The flip was tails and you chose tails...you win!");
  }
}
