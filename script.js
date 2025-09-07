const cells = document.querySelectorAll(".cell");
const resetButton = document.getElementById("reset");
const playerScoreEl = document.getElementById("playerScore");
const oScoreEl = document.getElementById("oScore");
const turnEl = document.getElementById("turn");
const modeInputs = document.querySelectorAll('input[name="mode"]');

let board = ["", "", "", "", "", "", "", "", ""];
let playerScore = 0;
let oScore = 0;
let currentPlayer = "X";
let mode = "pvp"; // default: Player vs Player

const winCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// Highlight winning cells
function highlightCells(combo){
    combo.forEach(i => cells[i].classList.add("win"));
}

// Check winner
function checkWinner(){
    for(let combo of winCombos){
        const [a,b,c] = combo;
        if(board[a] && board[a] === board[b] && board[a] === board[c]){
            highlightCells(combo);
            return board[a];
        }
    }
    return null;
}

// Update turn display
function updateTurnDisplay(){
    if(mode === "pvp"){
        turnEl.textContent = currentPlayer === "X" ? "Player X" : "Player O";
    } else {
        turnEl.textContent = currentPlayer === "X" ? "Player" : "AI";
    }
}

// Handle move
function makeMove(index){
    if(board[index] === ""){
        board[index] = currentPlayer;
        cells[index].textContent = currentPlayer;

        let winner = checkWinner();
        if(winner){
            alert(`${winner === "X" ? "Player" : mode === "pvp" ? "Player O" : "AI"} wins! 🎉`);
            if(winner === "X") playerScore++;
            else oScore++;
            updateScore();
            return resetBoard();
        } else if(!board.includes("")){
            alert("It's a draw! 🤝");
            return resetBoard();
        }

        // Switch player
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        updateTurnDisplay();

        // Only make AI move if mode is pvc and currentPlayer is O
        if(mode === "pvc" && currentPlayer === "O"){
            setTimeout(aiMove, 300);
        }
    }
}

// AI move (random)
function aiMove(){
    let emptyCells = board.map((val, idx) => val === "" ? idx : null).filter(v => v !== null);
    if(emptyCells.length === 0) return;

    let move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    board[move] = "O";
    cells[move].textContent = "O";

    let winner = checkWinner();
    if(winner){
        alert("AI wins! 🤖");
        oScore++;
        updateScore();
        return resetBoard();
    } else if(!board.includes("")){
        alert("It's a draw! 🤝");
        return resetBoard();
    }

    currentPlayer = "X";
    updateTurnDisplay();
}

// Reset board
function resetBoard(){
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("win");
    });
    currentPlayer = "X";
    updateTurnDisplay();
}

// Update score display
function updateScore(){
    playerScoreEl.textContent = playerScore;
    oScoreEl.textContent = oScore;
}

// Event listeners
cells.forEach((cell, idx) => cell.addEventListener("click", () => makeMove(idx)));
resetButton.addEventListener("click", resetBoard);
modeInputs.forEach(input => input.addEventListener("change", e => {
    mode = e.target.value;
    resetBoard();
}));
updateTurnDisplay(); // initialize turn display
