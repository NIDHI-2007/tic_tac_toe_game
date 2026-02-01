const boxes = document.querySelectorAll('.box');
const gameInfo = document.querySelector('.game-info');
const resetBtn = document.querySelector('.btn');

let currentPlayer;
let board;
let gameOver;

const winningPositions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function initGame() {
    currentPlayer = "X";
    board = ["","","","","","","","",""];
    gameOver = false;

    gameInfo.innerText = `Current Player - ${currentPlayer}`;

    boxes.forEach((box,index) => {
        box.innerText = "";   
        box.classList.remove("win");
        box.addEventListener("click", () => handleBoxClick(index), { once:true });
    });
}

function handleBoxClick(index) {
    if (board[index] === "" && !gameOver) {
        board[index] = currentPlayer;
        boxes[index].innerText = currentPlayer;

        if (checkWinner()) {
            gameInfo.innerText = `Winner - ${currentPlayer}`;
            gameOver = true;
            return;
        }

        if (board.every(cell => cell !== "")) {
            gameInfo.innerText = "Draw!";
            gameOver = true;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        gameInfo.innerText = `Current Player - ${currentPlayer}`;
    }
}

function checkWinner() {
    let win = false;

    winningPositions.forEach(pos => {
        if (board[pos[0]] !== "" &&
            board[pos[0]] === board[pos[1]] &&
            board[pos[1]] === board[pos[2]]) {

            pos.forEach(i => boxes[i].classList.add("win"));
            win = true;
        }
    });
    return win;
}

resetBtn.addEventListener("click", initGame);
initGame();