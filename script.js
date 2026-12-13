// OBJECT: tracks the current game state
const game = {
  secretNumber: 0,
  attempts: 0,
  gameOver: false,
  best: null
};

// ARRAY: stores every guess the player makes
let guesses = [];

// Grab elements from the page
const input = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const newGameBtn = document.getElementById("new-game-btn");
const message = document.getElementById("message");
const attemptsEl = document.getElementById("attempts");
const bestEl = document.getElementById("best");
const historyList = document.getElementById("history-list");
const meterFill = document.getElementById("meter-fill");

function randomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function startGame() {
  game.secretNumber = randomNumber();
  game.attempts = 0;
  game.gameOver = false;
  guesses = [];

  message.textContent = "Type a number and press Guess.";
  message.className = "message";
  input.value = "";
  input.disabled = false;
  guessBtn.disabled = false;
  input.focus();
  updateMeter(0, "#3a86ff");
  render();
}

function updateMeter(percent, color) {
  meterFill.style.width = percent + "%";
  meterFill.style.background = color;
}

function render() {
  attemptsEl.textContent = game.attempts;
  bestEl.textContent = game.best === null ? "-" : game.best;

  historyList.innerHTML = "";
  if (guesses.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No guesses yet.";
    historyList.appendChild(empty);
    return;
  }

  // Loop through the array and show each guess
  guesses.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item.value;
    li.className = item.result;
    historyList.appendChild(li);
  });
}

function makeGuess() {
  if (game.gameOver) {
    return;
  }

  const value = Number(input.value);

  // Check the input is valid
  if (input.value === "" || !Number.isInteger(value) || value < 1 || value > 100) {
    message.textContent = "Please enter a whole number from 1 to 100.";
    message.className = "message";
    return;
  }

  game.attempts++;
  const difference = Math.abs(value - game.secretNumber);
  const closeness = 100 - difference; // closer guess = fuller meter
  let result = "";

  // IF/ELSE: decide what the guess means
  if (value === game.secretNumber) {
    result = "correct";
    game.gameOver = true;
    message.textContent = "Correct! You got it in " + game.attempts + " attempts.";
    message.className = "message win";
    updateMeter(100, "#1b8a5a");

    if (game.best === null || game.attempts < game.best) {
      game.best = game.attempts;
    }

    input.disabled = true;
    guessBtn.disabled = true;
  } else if (value > game.secretNumber) {
    result = "high";
    message.textContent = "Too high! Try a lower number.";
    message.className = "message";
    updateMeter(closeness, difference <= 10 ? "#f26b21" : "#3a86ff");
  } else {
    result = "low";
    message.textContent = "Too low! Try a higher number.";
    message.className = "message";
    updateMeter(closeness, difference <= 10 ? "#f26b21" : "#3a86ff");
  }

  // Add the guess to the array
  guesses.push({ value: value, result: result });

  input.value = "";
  if (!game.gameOver) {
    input.focus();
  }
  render();
}

// Events
guessBtn.addEventListener("click", makeGuess);
newGameBtn.addEventListener("click", startGame);
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    makeGuess();
  }
});

// Start the first game when the page loads
startGame();
