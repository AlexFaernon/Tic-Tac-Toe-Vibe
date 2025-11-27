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
    const [winner, setWinner] = useState<Player | null>(null);
    const [winningLine, setWinningLine] = useState<number[] | null>(null);

    const isBoardFull = cells.every((c) => c !== null);
    const isFinished = winner !== null || isBoardFull;
    const isDraw = isFinished && winner === null;

    const handleCellClick = (index: number) => {
        // Нельзя ходить, если игра закончена или клетка занята
        if (isFinished || cells[index]) return;

        const nextCells = cells.slice();
        nextCells[index] = current;
        setCells(nextCells);

        const result = calculateWinner(nextCells);
        if (result) {
            setWinner(result.winner);
            setWinningLine(result.line);
        } else {
            // Победителя нет — переключаем игрока
            setCurrent((prev) => (prev === "X" ? "O" : "X"));
        }
    };

    const handleRestart = () => {
        setCells(Array<Cell>(9).fill(null));
        setCurrent("X");
        setWinner(null);
        setWinningLine(null);
    };

    const statusMessage = (() => {
        if (winner) {
            return `Победитель: ${winner}`;
        }
        if (isDraw) {
            return "Ничья";
        }
        return `Ход: ${current}`;
    })();

    return (
        <div className="ttt-root">
            <div className="ttt-bg-orb ttt-bg-orb-1" />
            <div className="ttt-bg-orb ttt-bg-orb-2" />

            <div className="ttt-card">
                <h1 className="ttt-title">
                    <span className="ttt-title-main">Крестики&nbsp;—&nbsp;Нолики</span>
                    <span className="ttt-title-sub">mini arcade</span>
                </h1>

                <div
                    className={`ttt-status ${
                        isDraw ? "ttt-status-draw" : winner ? "ttt-status-win" : "ttt-status-turn"
                    }`}
                >
                    {statusMessage}
                </div>

                <div className="ttt-players">
                    <div className={`ttt-player ${current === "X" && !winner && !isDraw ? "is-active" : ""}`}>
                        <span className="ttt-player-mark ttt-player-x">X</span>
                        <span className="ttt-player-label">Игрок 1</span>
                    </div>
                    <div className={`ttt-player ${current === "O" && !winner && !isDraw ? "is-active" : ""}`}>
                        <span className="ttt-player-mark ttt-player-o">O</span>
                        <span className="ttt-player-label">Игрок 2</span>
                    </div>
                </div>

                <div className="ttt-board" role="grid" aria-label="Игровое поле 3 на 3">
                    {cells.map((value, idx) => {
                        const isWinningCell = winningLine?.includes(idx);
                        const isFilled = Boolean(value);

                        return (
                            <button
                                key={idx}
                                className={[
                                    "ttt-cell",
                                    isFilled ? "ttt-cell-filled" : "",
                                    isWinningCell ? "ttt-cell-win" : "",
                                    value === "X" ? "ttt-cell-x" : "",
                                    value === "O" ? "ttt-cell-o" : "",
                                ]
                                    .filter(Boolean)
                                    .join(" ")}
                                onClick={() => handleCellClick(idx)}
                                aria-label={`Клетка ${idx + 1}${value ? `: ${value}` : ""}`}
                                aria-pressed={isFilled}
                                disabled={isFinished || isFilled}
                            >
                                <span className="ttt-cell-value">{value}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="ttt-footer">
                    <button className="ttt-btn" onClick={handleRestart}>
                        ↺ Сыграть ещё
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TicTacToe;
