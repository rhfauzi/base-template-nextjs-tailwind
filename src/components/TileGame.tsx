"use client";
import React, { useEffect, useState } from "react";
import { calculateWinner } from "@/lib/tictacLogicWin";

const SIZE = 5;
const WIN_LEN = 5;
const emptyBoard = Array(SIZE * SIZE).fill(null);

const TileGame = () => {
	const [board, setBoard] = useState(emptyBoard);
	const [xIsNext, setXIsNext] = useState(true);
	const [winnerInfo, setWinnerInfo] = useState<any>();

	const currentPlayer = xIsNext ? "X" : "O";

	function handleClick(i: number) {
		if (board[i] || winnerInfo) return;
		const newBoard = board.slice();
		newBoard[i] = currentPlayer;
		setBoard(newBoard);

		const win = calculateWinner(newBoard, SIZE, WIN_LEN);
		console.log("win", win);

		if (win) {
			setWinnerInfo(win);
		} else {
			setXIsNext(!xIsNext);
		}
	}

	function reset() {
		setBoard(emptyBoard.slice());
		setXIsNext(true);
		setWinnerInfo(null);
	}

	useEffect(() => {
		if (board.every(Boolean)) {
			setWinnerInfo({ ...winnerInfo, status: "draw" });
		}
	}, [winnerInfo, board]);

	return (
		<div className="min-h-screen flex items-center justify-center bg-black p-6">
			<div className="w-full max-w-md bg-red-900  p-4 rounded-2xl shadow-md">
				<div className="mb-4 flex items-center justify-between">
					<h1 className="text-xl font-semibold text-white">Tic-Tac-Toe 5x5</h1>
					<div className="text-sm text-white">
						Current Player:{" "}
						<span className={`${xIsNext ? "text-white" : "text-green-600"}`}>
							{currentPlayer}
						</span>
					</div>
				</div>

				<div className="grid grid-cols-5 bg-gray-600">
					{board.map((cell, i) => {
						const isWinningCell = winnerInfo && winnerInfo.line.includes(i);
						return (
							<button
								key={i}
								onClick={() => handleClick(i)}
								className={`h-14 sm:h-16 flex items-center justify-center text-2xl font-bold border border-black rounded-lg transition-shadow ${
									isWinningCell
										? "ring-4 ring-offset-2 ring-yellow-300"
										: "hover:shadow-md"
								} ${cell === "X" ? "text-white" : ""} ${
									cell === "O" ? "text-green-600" : ""
								}`}
							>
								{cell}
							</button>
						);
					})}
				</div>

				<div className="mt-3 text-xs text-white">
					Win condition: 5 in a row (horizontal, vertical, diagonal).
				</div>
			</div>

			{(winnerInfo?.status === "win" || winnerInfo?.status === "draw") && (
				<div className="fixed inset-0 bg-[#0000008c] flex items-center justify-center z-50 p-4 w-full">
					<div className="bg-white p-8 text-center max-w-[345px] w-full">
						<p className="text-black-700 text-[20px] font-bold">
							{winnerInfo.status === "win"
								? `Winner: ${winnerInfo.player}`
								: `Draw`}
						</p>

						<div className="flex justify-center items-center mt-4">
							<button
								onClick={reset}
								className=" bg-red-500 text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-red-600 transition-colors px-[50px]"
							>
								<span>Retry</span>
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default TileGame;
