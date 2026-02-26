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
      return { winner: board[a], cells: [a, b, c] };
    }
  }
  return board.every(Boolean) ? { winner: "draw", cells: [] } : null;
}

function render() {
  const result = gameOver ? checkWinner() : null;
  const winCells = result ? result.cells : [];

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
      if (winCells.includes(idx)) {
        td.classList.add("win-cell");
      }
      td.addEventListener("click", () => handleClick(idx));
      tr.appendChild(td);
    }
    boardEl.appendChild(tr);
  }

  statusEl.className = "";
  if (gameOver && result) {
    if (result.winner === "draw") {
      statusEl.textContent = "Draw";
      statusEl.classList.add("draw-text");
    } else {
      statusEl.textContent = `${result.winner} wins!`;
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
    if (result.winner === "draw") {
      score.draw++;
    } else {
      score[result.winner]++;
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
  const els = { X: scoreXEl, O: scoreOEl, draw: scoreDrawEl };
  for (const [key, el] of Object.entries(els)) {
    const oldVal = el.textContent;
    el.textContent = score[key];
    if (el.textContent !== oldVal) {
      el.classList.remove("score-bump");
      void el.offsetWidth;
      el.classList.add("score-bump");
    }
  }
}

render();
renderScore();
