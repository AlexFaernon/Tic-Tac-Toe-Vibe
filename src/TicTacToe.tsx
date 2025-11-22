import React, { useState } from "react";
import "./TicTacToe.css";

type Player = "X" | "O";
type Cell = Player | null;

const winningCombinations: number[][] = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

function calculateWinner(cells: Cell[]): { winner: Player; line: number[] } | null {
    for (const [a, b, c] of winningCombinations) {
        if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
            return { winner: cells[a] as Player, line: [a, b, c] };
        }
    }
    return null;
}

const TicTacToe: React.FC = () => {
    const [cells, setCells] = useState<Cell[]>(Array(9).fill(null));
    const [current, setCurrent] = useState<Player>("X");
    const [isFinished, setIsFinished] = useState(false);
    const [winningLine, setWinningLine] = useState<number[] | null>(null);

    const handleCellClick = (index: number) => {
        if (isFinished || cells[index]) return;

        const nextCells = cells.slice();
        nextCells[index] = current;
        setCells(nextCells);

        const result = calculateWinner(nextCells);
        if (result) {
            setIsFinished(true);
            setWinningLine(result.line);
            return;
        }

        if (nextCells.every((c) => c !== null)) {
            setIsFinished(true);
            setWinningLine(null);
            return;
        }

        setCurrent((prev) => (prev === "X" ? "O" : "X"));
    };

    const handleRestart = () => {
        setCells(Array(9).fill(null));
        setCurrent("X");
        setIsFinished(false);
        setWinningLine(null);
    };

    const statusMessage = (() => {
        const result = calculateWinner(cells);
        if (result) {
            return `Победитель: ${result.winner}`;
        }
        if (isFinished) {
            return "Ничья";
        }
        return `Ход: ${current}`;
    })();

    const isDraw = isFinished && !calculateWinner(cells);

    return (
        <div className="ttt-root">
            <div className="ttt-card">
                <h1 className="ttt-title">Крестики — Нолики</h1>

                <div className={`ttt-status ${isDraw ? "ttt-status-draw" : ""}`}>
                    {statusMessage}
                </div>

                <div className="ttt-board" role="grid" aria-label="Игровое поле">
                    {cells.map((value, idx) => {
                        const isWinningCell = winningLine?.includes(idx);
                        return (
                            <button
                                key={idx}
                                className={[
                                    "ttt-cell",
                                    value ? "ttt-cell-filled" : "",
                                    isWinningCell ? "ttt-cell-win" : "",
                                ]
                                    .filter(Boolean)
                                    .join(" ")}
                                onClick={() => handleCellClick(idx)}
                                aria-label={`Клетка ${idx + 1}`}
                            >
                                {value}
                            </button>
                        );
                    })}
                </div>

                <div className="ttt-controls">
                    <button className="ttt-btn" onClick={handleRestart}>
                        Начать заново
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TicTacToe;
