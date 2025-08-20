const boxes = document.querySelectorAll(".box");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

// All possible winning combinations
const winConditions = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]
];

// Handle box click
function handleBoxClick(index) {
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    boxes[index].textContent = currentPlayer;

    checkWinner();
}

// Check winner or draw
function checkWinner() {
    let roundWon = false;

    for (let condition of winConditions) {
        let [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            boxes[a].style.background = "lightgreen";
            boxes[b].style.background = "lightgreen";
            boxes[c].style.background = "lightgreen";
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw! 🤝";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// Reset game
function resetGame() {
    currentPlayer = "X";
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.textContent = "Player X's Turn";

    boxes.forEach(box => {
        box.textContent = "";
        box.style.background = "white";
    });
}

// Event listeners
boxes.forEach((box, index) => {
    box.addEventListener("click", () => handleBoxClick(index));
});
resetBtn.addEventListener("click", resetGame);
