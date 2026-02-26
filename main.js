const board = Array(9).fill(null);
let currentPlayer = "X";
let gameOver = false;
const score = { X: 0, O: 0, draw: 0 };

const statusEl = document.getElementById("status");
const boardEl = document.getElementById("board");
const resetBtn = document.getElementById("reset");
const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawEl = document.getElementById("score-draw");

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function checkWinner() {
  for (const [a, b, c] of winPatterns) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return board.every(Boolean) ? "draw" : null;
}

function render() {
  boardEl.innerHTML = "";
  for (let row = 0; row < 3; row++) {
    const tr = document.createElement("tr");
    for (let col = 0; col < 3; col++) {
      const idx = row * 3 + col;
      const td = document.createElement("td");
      td.textContent = board[idx] || "";
      if (board[idx]) {
        td.classList.add("played", board[idx].toLowerCase());
      }
      if (gameOver) {
        td.classList.add("played");
      }
      td.addEventListener("click", () => handleClick(idx));
      tr.appendChild(td);
    }
    boardEl.appendChild(tr);
  }

  statusEl.className = "";
  if (gameOver) {
    const result = checkWinner();
    if (result === "draw") {
      statusEl.textContent = "It's a draw!";
      statusEl.classList.add("draw-text");
    } else {
      statusEl.textContent = `${result} wins!`;
      statusEl.classList.add("winner-text");
    }
  } else {
    statusEl.textContent = `Current player: ${currentPlayer}`;
  }
}

function handleClick(idx) {
  if (board[idx] || gameOver) return;
  board[idx] = currentPlayer;
  const result = checkWinner();
  if (result) {
    gameOver = true;
    if (result === "draw") {
      score.draw++;
    } else {
      score[result]++;
    }
    renderScore();
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }
  render();
}

resetBtn.addEventListener("click", () => {
  board.fill(null);
  currentPlayer = "X";
  gameOver = false;
  render();
});

function renderScore() {
  scoreXEl.textContent = score.X;
  scoreOEl.textContent = score.O;
  scoreDrawEl.textContent = score.draw;
}

render();
renderScore();
