# Tic-Tac-Toe Agent Instructions

## Browser Initialization

When the app is running and a tic-tac-toe game is requested, launch Google Chrome via the chrome-devtools MCP tools. Identify the dev server port (typically 5173) and navigate to `http://localhost:<port>`. If Chrome is not installed, install it via `brew install --cask google-chrome` before proceeding.

## Game Loop Protocol

The AI agent plays as X and always moves first. After each move, the agent must not return control to the user. Instead, it must enter a wait loop:

1. **Make a move** by clicking the appropriate board cell.
2. **Wait for the opponent's move** using `wait_for` with the text `["Current player: X", "wins!", "draw", "Draw"]` and a sufficient timeout (120 seconds).
3. **Read the board state** via `take_snapshot` (verbose) and `take_screenshot` to determine the opponent's placement.
4. **Evaluate the position** and select the optimal next move.
5. **Repeat from step 1** until the game reaches a terminal state (win, loss, or draw).

Control returns to the user only after the game concludes.

## Strategy

Apply standard optimal tic-tac-toe strategy:

- **Opening:** Take the center cell.
- **Response to corner play:** Take the opposite corner to create fork potential.
- **Fork creation:** Prioritize moves that generate two simultaneous winning threats, forcing the opponent into a losing position.
- **Threat assessment:** Before each move, check whether the opponent has two in a row that must be blocked. Always block before pursuing offensive plays, unless a winning move is available.
- **Win detection:** If a winning move exists, take it immediately regardless of other considerations.
