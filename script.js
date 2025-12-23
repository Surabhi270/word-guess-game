const wordBank = ["flower", "ohio", "rock", "dough", "high","lemon","sunrise"];
let word;
let guessedWord;
let attempts;

function startGame() {
  word = wordBank[Math.floor(Math.random() * wordBank.length)];
  guessedWord = Array(word.length).fill("_");
  attempts = 3;

  updateDisplay();
  document.getElementById("message").textContent = "Guess a letter!";
}

function updateDisplay() {
  document.getElementById("word").textContent = guessedWord.join(" ");
  document.getElementById("attempts").textContent =
    "Attempts left: " + attempts;
}

function makeGuess() {
  const input = document.getElementById("guessInput");
  const guess = input.value.toLowerCase();
  input.value = "";

  if (!guess) return;

  if (word.includes(guess)) {
    for (let i = 0; i < word.length; i++) {
      if (word[i] === guess) {
        guessedWord[i] = guess;
      }
    }
    document.getElementById("message").textContent = "✨ Great guess!";
  } else {
    attempts--;
    document.getElementById("message").textContent = "❌ Wrong guess!";
  }

  updateDisplay();

  if (!guessedWord.includes("_")) {
    document.getElementById("message").textContent =
      "🎉 You guessed it! The word was: " + word;
  }

  if (attempts === 0) {
    document.getElementById("message").textContent =
      "💀 Game over! The word was: " + word;
  }
}

function resetGame() {
  startGame();
}

startGame();
