// ===== Create hidden input to trigger mobile keyboard =====
const hiddenInput = document.createElement("input");
hiddenInput.type = "text";
hiddenInput.autocapitalize = "none";
hiddenInput.autocomplete = "off";
hiddenInput.spellcheck = false;
hiddenInput.style.opacity = 0;
hiddenInput.style.position = "absolute";
hiddenInput.style.zIndex = -1;
document.body.appendChild(hiddenInput);

// Focus input so mobile keyboard appears
hiddenInput.focus();

// Jab bhi user screen pe tap kare, input focus ho jaye
document.body.addEventListener("click", () => hiddenInput.focus());

// ===== Handle mobile typing =====
hiddenInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const lastChar = value.slice(-1);

  if (/^[a-z]$/.test(lastChar)) {
    if (col < 5) {
      guess[col] = lastChar;
      updateTile();
      col++;
    }
  }
  e.target.value = ""; // clear after each character
});

// ===== Handle desktop keyboard =====
window.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    if (col > 0) {
      col--;
      guess[col] = "";
      updateTile();
    }
  } 
  else if (e.key === "Enter") {
    submitGuess();
  } 
  else if (/^[a-zA-Z]$/.test(e.key)) {
    if (col < 5) {
      guess[col] = e.key.toLowerCase();
      updateTile();
      col++;
    }
  }
});
