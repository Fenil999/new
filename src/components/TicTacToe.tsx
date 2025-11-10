import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RotateCcw } from "lucide-react";

type Player = "X" | "O" | null;

interface WinningLine {
  line: number[];
}

const TicTacToe = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [winningLine, setWinningLine] = useState<number[] | null>(null);

  const calculateWinner = (squares: Player[]): WinningLine | null => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { line: lines[i] };
      }
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winningLine) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);

    const winner = calculateWinner(newBoard);
    if (winner) {
      setWinningLine(winner.line);
      setScores((prev) => ({
        ...prev,
        [newBoard[winner.line[0]]!]: prev[newBoard[winner.line[0]]!] + 1,
      }));
    } else if (newBoard.every((cell) => cell !== null)) {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
    }

    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinningLine(null);
  };

  const winner = winningLine ? board[winningLine[0]] : null;
  const isDraw = !winner && board.every((cell) => cell !== null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-accent flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-player-x to-player-o bg-clip-text text-transparent">
            Tic Tac Toe
          </h1>
          <p className="text-muted-foreground">Challenge your friend!</p>
        </div>

        <Card className="p-6 space-y-6 backdrop-blur-sm bg-card/90">
          {/* Score Board */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-player-x/10 rounded-lg p-3 text-center border-2 border-player-x/20">
              <div className="text-2xl font-bold text-player-x">X</div>
              <div className="text-sm text-muted-foreground">Wins</div>
              <div className="text-xl font-semibold">{scores.X}</div>
            </div>
            <div className="bg-muted rounded-lg p-3 text-center">
              <div className="text-2xl font-bold">—</div>
              <div className="text-sm text-muted-foreground">Draws</div>
              <div className="text-xl font-semibold">{scores.draws}</div>
            </div>
            <div className="bg-player-o/10 rounded-lg p-3 text-center border-2 border-player-o/20">
              <div className="text-2xl font-bold text-player-o">O</div>
              <div className="text-sm text-muted-foreground">Wins</div>
              <div className="text-xl font-semibold">{scores.O}</div>
            </div>
          </div>

          {/* Status */}
          <div className="text-center py-2">
            {winner ? (
              <p className="text-2xl font-bold animate-win">
                <span className={winner === "X" ? "text-player-x" : "text-player-o"}>
                  Player {winner} Wins! 🎉
                </span>
              </p>
            ) : isDraw ? (
              <p className="text-2xl font-bold text-muted-foreground">It's a Draw!</p>
            ) : (
              <p className="text-xl">
                Next player:{" "}
                <span className={isXNext ? "text-player-x font-bold" : "text-player-o font-bold"}>
                  {isXNext ? "X" : "O"}
                </span>
              </p>
            )}
          </div>

          {/* Game Board */}
          <div className="grid grid-cols-3 gap-3 aspect-square">
            {board.map((cell, index) => (
              <button
                key={index}
                onClick={() => handleClick(index)}
                disabled={!!cell || !!winner}
                className={`
                  relative aspect-square rounded-xl bg-game-board transition-all duration-200
                  hover:bg-cell-hover disabled:cursor-not-allowed
                  ${!cell && !winner ? "hover:scale-105" : ""}
                  ${winningLine?.includes(index) ? "ring-4 ring-primary animate-win" : ""}
                `}
              >
                {cell && (
                  <span
                    className={`
                      text-6xl font-bold animate-pop
                      ${cell === "X" ? "text-player-x" : "text-player-o"}
                    `}
                  >
                    {cell}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Reset Button */}
          <Button
            onClick={resetGame}
            variant="outline"
            size="lg"
            className="w-full"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            New Game
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default TicTacToe;
