function playRockPaperScissors() {
  const userInput = prompt("Choose rock, paper, or scissors:");
  if (userInput === null) {
    alert("Game cancelled.");
    return;
  }

  const userChoice = userInput.trim().toLowerCase();
  const validChoices = ["rock", "paper", "scissors"];

  if (!validChoices.includes(userChoice)) {
    alert("Invalid choice. Please enter rock, paper, or scissors.");
    return;
  }

  // 0, 1, or 2
  const randomNum = Math.floor(Math.random() * 3);

  let computerChoice = "";
  if (randomNum === 0) computerChoice = "rock";
  else if (randomNum === 1) computerChoice = "paper";
  else computerChoice = "scissors";

  // Determine winner
  let message = `You chose ${userChoice}. Computer chose ${computerChoice}. `;

  if (userChoice === computerChoice) {
    message += "It's a tie.";
    alert(message);
    return;
  }

  const userWins =
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "scissors" && computerChoice === "paper") ||
    (userChoice === "paper" && computerChoice === "rock");

  if (userWins) message += "You win.";
  else message += "Computer wins.";

  alert(message);
}

// Run the game
playRockPaperScissors();
