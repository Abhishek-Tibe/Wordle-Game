// ===== Keyboard Input =====
window.addEventListener("keydown", (e) => {
	if (e.key === "Backspace") {
		if (col > 0) {
			col--;
			guess[col] = "";
			updateTile();
		}
	} else if (e.key === "Enter") {
		submitGuess();
	} else if (/^[a-zA-Z]$/.test(e.key)) {
		if (col < 5) {
			guess[col] = e.key.toLowerCase();
			updateTile();
			col++;
		}
	}
});
