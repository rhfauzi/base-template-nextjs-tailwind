export const calculateWinner = (
	board: number[],
	size: number,
	winLen: number
) => {
	const directions = [
		{ dx: 1, dy: 0 },
		{ dx: 0, dy: 1 },
		{ dx: 1, dy: 1 },
		{ dx: 1, dy: -1 },
	];

	function index(x: number, y: number) {
		return y * size + x;
	}

	for (let y = 0; y < size; y++) {
		for (let x = 0; x < size; x++) {
			const start = board[index(x, y)];
			if (!start) continue;

			for (const { dx, dy } of directions) {
				const line = [index(x, y)];
				let nx = x;
				let ny = y;
				let k = 1;
				for (; k < winLen; k++) {
					nx += dx;
					ny += dy;
					if (nx < 0 || nx >= size || ny < 0 || ny >= size) break;
					if (board[index(nx, ny)] !== start) break;
					line.push(index(nx, ny));
				}
				if (k === winLen) return { player: start, line, status: "win" };
			}
		}
	}
	return null;
};
