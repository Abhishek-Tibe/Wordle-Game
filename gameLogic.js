// ===== Random Word Setup =====
const WORDS = [
	"apple",
	"grape",
	"mango",
	"peach",
	"berry",
	"lemon",
	"plum",
	"melon",
	"guava",
	"kiwi",
	"papaya",
	"apric",
	"olive",
	"cherry",
	"tiger",
	"zebra",
	"koala",
	"panda",
	"horse",
	"camel",
	"sheep",
	"otter",
	"mouse",
	"eagle",
	"sloth",
	"rhino",
	"whale",
	"crow",
	"baton",
	"black",
	"white",
	"green",
	"brown",
	"beige",
	"olive",
	"ivory",
	"coral",
	"pearl",
	"amber",
	"stone",
	"chair",
	"light",
	"river",
	"music",
	"plant",
	"dream",
	"house",
	"cloud",
	"flame",
	"table",
	"glass",
	"brush",
	"knife",
	"spoon",
	"shirt",
	"phone",
	"clock",
	"paint",
	"floor",
	"brick",
	"board",
	"sound",
	"juice",
	"train",
	"plane",
	"torch",
	"piano",
	"plant",
];
let WORD = "";

// ===== Pick Random Word =====
function pickRandomWord() {
	WORD = WORDS[Math.floor(Math.random() * WORDS.length)];
}

// ===== Color Tiles =====
function colorTile() {
	const tiles = board.children[row].children;
	let temp = WORD.split("");
	for (let i = 0; i < 5; i++) {
		if (guess[i] === WORD[i]) {
			tiles[i].className = "tile correct";
			temp[i] = null;
		}
	}
	for (let i = 0; i < 5; i++) {
		if (tiles[i].className.includes("correct")) continue;
		if (temp.includes(guess[i])) {
			tiles[i].className = "tile present";
			temp[temp.indexOf(guess[i])] = null;
		} else tiles[i].className = "tile absent";
	}
}

// ===== Restart Game =====
function restartGame() {
	for (let r = 0; r < 6; r++) {
		const tiles = board.children[r].children;
		for (let c = 0; c < 5; c++) {
			tiles[c].innerText = "";
			tiles[c].className = "tile";
		}
	}
	row = 0;
	col = 0;
	guess = ["", "", "", "", ""];
	pickRandomWord();
}

// ===== Submit Guess =====
function submitGuess() {
	if (col < 5) return;
	colorTile();
	if (guess.join("") === WORD) {
		setTimeout(() => {
			alert("🎉 You won!");
			restartGame();
		}, 100);
		return;
	}
	if (row === 5) {
		setTimeout(() => {
			alert(`❌ Word was: ${WORD}`);
			restartGame();
		}, 100);
		return;
	}
	row++;
	col = 0;
	guess = ["", "", "", "", ""];
}

// ===== Initialize Word =====
pickRandomWord();
