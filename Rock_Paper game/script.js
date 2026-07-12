const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");

const displayChoice = document.getElementById("displayChoice");
const computerChoice = document.getElementById("computer");
const result = document.getElementById("result");

const choices = ["rock", "paper", "scissors"];


let playerScore = 0;
let computerScore = 0;

console.log("connected");

function display(playerChoice) {

    
    displayChoice.textContent = `Your Choice: ${playerChoice}`;
    
    const computer = computerPlay();

    computerChoice.textContent = `Computer Choice: ${computer}`;

    const winner = checkWinner(playerChoice, computer);

    result.textContent = winner;
}

function computerPlay() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}


function checkWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return "It's a Tie!";
    }

    if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        return "You Win!";
    }
    return "Computer Wins!";
}


function checkWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return "It's a Tie!";
    }

   
    if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        playerScore++;
        console.log("Player Score:", playerScore);
        return "You Win!";
    }

    computerScore++;
    console.log("Computer Score:", computerScore);
    return "💻 Computer Wins!";
}





