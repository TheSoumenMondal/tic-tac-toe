import { useMemo, useState } from "react";

type Player = "X" | "O";
type Square = Player | null;

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

const App = () => {
  const [board, setBoard] = useState<Square[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");

  const winner = useMemo(() => {
    for (const [a, b, c] of winningLines) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }

    return null;
  }, [board]);

  const isDraw = !winner && board.every((square) => square !== null);
  const isGameOver = Boolean(winner || isDraw);

  const status = winner
    ? `Player ${winner} wins!`
    : isDraw
      ? "Game ends in a draw."
      : `Player ${currentPlayer}'s turn`;

  const handleSquareClick = (index: number) => {
    if (board[index] || isGameOver) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;
    setBoard(nextBoard);
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
  };

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div className="status-row" aria-live="polite">
          <div
            className={`status-pill ${winner ? "winner" : isDraw ? "draw" : ""}`}
          >
            {status}
          </div>
          <button className="reset-button" type="button" onClick={resetGame}>
            Reset game
          </button>
        </div>

        <div className="game-layout">
          <div className="board" role="grid" aria-label="Tic Tac Toe board">
            {board.map((square, index) => (
              <button
                key={index}
                type="button"
                className={`cell ${square ? square.toLowerCase() : ""} ${
                  winner && square === winner ? "winning-cell" : ""
                }`}
                onClick={() => handleSquareClick(index)}
                aria-label={`Square ${index + 1}${square ? `, ${square}` : ""}`}
                disabled={Boolean(square) || isGameOver}
              >
                {square}
              </button>
            ))}
          </div>

          <aside className="rules-card">
            <h2>How to play</h2>
            <ul>
              <li>Players take turns placing X and O on the grid.</li>
              <li>First player to complete a row, column, or diagonal wins.</li>
              <li>
                If all nine squares fill without a winner, the game ends in a
                draw.
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default App;
