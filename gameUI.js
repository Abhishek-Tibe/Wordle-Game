const board = document.getElementById("board");
let row = 0,
	col = 0,
	guess = ["", "", "", "", ""];

// ===== Create Board =====
function createBoard() {
	for (let r = 0; r < 6; r++) {
		const rowDiv = document.createElement("div");
		rowDiv.className = "row";
		for (let c = 0; c < 5; c++) {
			const tile = document.createElement("div");
			tile.className = "tile";
			rowDiv.appendChild(tile);
		}
		board.appendChild(rowDiv);
	}
}

// ===== Update Tiles =====
function updateTile() {
	const tiles = board.children[row].children;
	for (let i = 0; i < 5; i++) tiles[i].innerText = guess[i].toUpperCase();
}

// Initialize board
document.addEventListener("DOMContentLoaded", createBoard);
