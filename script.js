let targetValue = 0;
let attempts = 0;
const maxAttempts = 5;
 
const guessInput = document.getElementById("guess-value");
const guessBtn = document.getElementById("guess-btn");
const restartBtn = document.getElementById("restart-btn");
const attemptSpan = document.getElementById("attempt");
const resultArea = document.getElementById("result");
 
function isNumeric(value) {
  return !isNaN(parseFloat(value)) && isFinite(value);
}
 
function initGame() {
  guessInput.value = "";
  guessBtn.style.display = "none";
  restartBtn.style.display = "inline-block";
  attemptSpan.textContent = `0/${maxAttempts}`;
  resultArea.textContent = "";
}
 
restartBtn.addEventListener("click", () => {
  restartBtn.style.display = "none";
  guessBtn.style.display = "inline-block";
  
  targetValue = Math.floor(Math.random() * 20) + 1;
  
  attempts = 0;
  attemptSpan.textContent = `${attempts}/${maxAttempts}`;
  resultArea.textContent = "";
  
  guessInput.value = "";
  guessInput.focus();
});
 
guessBtn.addEventListener("click", () => {
  const inputValue = guessInput.value.trim();
 
  if (inputValue === "" || !isNumeric(inputValue)) {
    guessInput.value = "";
    guessInput.focus();
    return;
  }
 
  const guessedNumber = parseInt(inputValue, 10);
  attempts++;
  attemptSpan.textContent = `${attempts}/${maxAttempts}`;
 
  if (guessedNumber === targetValue) {
    resultArea.textContent = "You WIN";
    guessBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
  } else if (guessedNumber > targetValue) {
    resultArea.textContent = `${guessedNumber} is too high`;
  } else {
    resultArea.textContent = `${guessedNumber} is too low`;
  }
 
  if (attempts >= maxAttempts && guessedNumber !== targetValue) {
    resultArea.textContent = "You LOSE";
    guessBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
  }
 
  guessInput.value = "";
  guessInput.focus();
});
 
initGame();