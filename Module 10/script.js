
let currentPlayer = "X";

for (let i = 0; i < 9; i++) {
    let cell = document.getElementById("cell-" + i);
    cell.addEventListener("click", handleClick);
}

function handleClick(event) {
    let cell = event.target;
    if (cell.innerText == "") {
        cell.innerText = currentPlayer;
        if (checkWinner())
            document.getElementById("status").textContent = currentPlayer + " won!";
        if (currentPlayer == "X")
            cell.style.backgroundColor = "red";
        else
            cell.style.backgroundColor = "blue";
        if (currentPlayer == "X")
            currentPlayer = "O";
        else
            currentPlayer = "X";
    }
}

function checkWinner() {
    let board = [];
    for (let i = 0; i < 9; i++) {
        board.push(document.getElementById("cell-" + i).textContent);
    }
    let winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    for (let j = 0; j < winningCombinations.length; j++) {
        let [a, b, c] = winningCombinations[j];
        if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
            return true;
        }
    }
    return false;

}

let resetButton = document.getElementById("reset");
resetButton.addEventListener("click", resetGame);

function resetGame() {
    for (let i = 0; i < 9; i++) {
        document.getElementById("cell-" + i).textContent = "";
        document.getElementById("cell-" + i).style.backgroundColor = "";
    }
    currentPlayer = "X";
    document.getElementById("status").textContent = "";
}

document.addEventListener("keydown", keyPressed)

function keyPressed(event) {
    if (event.key.toLowerCase() == "r") {
        resetGame();
    }
}