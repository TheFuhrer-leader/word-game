const WORDS = ["APPLE", "GRAPE", "STONE", "PLANT"];

const game = {
  targetWord: WORDS[Math.floor(Math.random() * WORDS.length)],
  currentRow: 0,
  currentCol: 0,
  guesses: Array(6).fill(""),
  state: "playing"
};

const board = document.getElementById("board");

function createBoard() {
  board.innerHTML = "";

  for (let r = 0; r < 6; r++) {
    const row = document.createElement("div");
    row.className = "row";

    for (let c = 0; c < 5; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      row.appendChild(cell);
    }

    board.appendChild(row);
  }
}

function render() {
  const rows = document.querySelectorAll(".row");

  for (let r = 0; r < 6; r++) {
    const guess = game.guesses[r];

    for (let c = 0; c < 5; c++) {
      rows[r].children[c].textContent = guess[c] || "";
    }
  }
}

function addLetter(letter) {
  if (game.currentCol >= 5) return;

  game.guesses[game.currentRow] += letter;
  game.currentCol++;
}

function deleteLetter() {
  game.guesses[game.currentRow] =
    game.guesses[game.currentRow].slice(0, -1);

  game.currentCol = Math.max(0, game.currentCol - 1);
}

function checkGuess(guess, target) {
  const result = Array(5).fill("absent");
  const targetArr = target.split("");

  for (let i = 0; i < 5; i++) {
    if (guess[i] === target[i]) {
      result[i] = "correct";
      targetArr[i] = null;
    }
  }

  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;

    const index = targetArr.indexOf(guess[i]);
    if (index !== -1) {
      result[i] = "present";
      targetArr[index] = null;
    }
  }

  return result;
}

function applyColors(feedback) {
  const row = document.querySelectorAll(".row")[game.currentRow];

  for (let i = 0; i < 5; i++) {
    row.children[i].classList.add(feedback[i]);
  }
}

function setMessage(text) {
  document.getElementById("message").textContent = text;
}

function submitGuess() {
  const guess = game.guesses[game.currentRow];

  if (guess.length !== 5) return;

  const feedback = checkGuess(guess, game.targetWord);
  applyColors(feedback);

  if (guess === game.targetWord) {
    game.state = "win";
    setMessage("You won.");
    return;
  }

  if (game.currentRow === 5) {
    game.state = "lose";
    setMessage("You lost. Word was " + game.targetWord);
    return;
  }

  game.currentRow++;
  game.currentCol = 0;
}

document.addEventListener("keydown", (e) => {
  if (game.state !== "playing") return;

  const key = e.key.toUpperCase();

  if (key === "BACKSPACE") {
    deleteLetter();
  } else if (key === "ENTER") {
    submitGuess();
  } else if (/^[A-Z]$/.test(key)) {
    addLetter(key);
  }

  render();
});

document.getElementById("restartBtn").addEventListener("click", () => {
  game.targetWord =
    WORDS[Math.floor(Math.random() * WORDS.length)];

  game.currentRow = 0;
  game.currentCol = 0;
  game.guesses = Array(6).fill("");
  game.state = "playing";

  createBoard();
  setMessage("");
});

createBoard();