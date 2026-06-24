function getComputerChoice(min, max) {
    const minCeiling = Math.ceil(min);
    const maxFloor = Math.floor(max);

    let computerChoice = Math.floor(Math.random() * (maxFloor - minCeiling + 1) + minCeiling);

    if (computerChoice == 1) {
        return computerChoice = "ROCK";
    } else if (computerChoice == 2) {
        return computerChoice = "PAPER";
    } else {
        return computerChoice = "SCISSORS";
    }
}

let humanScoreCounter = 0;
let computerScoreCounter = 0;

const humanScore = document.createElement("div");
document.body.appendChild(humanScore);
humanScore.textContent = `Your Score: ${humanScoreCounter}`;

const computerScore = document.createElement("div");
document.body.appendChild(computerScore);
computerScore.textContent = `Computer Score: ${computerScoreCounter}`;

const rockBtn = document.createElement("button");
rockBtn.textContent = "Rock";
document.body.appendChild(rockBtn);
rockBtn.addEventListener('click', () => {
    playRound("ROCK", getComputerChoice(1, 3));
});

const paperBtn = document.createElement("button");
paperBtn.textContent = "Paper";
document.body.appendChild(paperBtn);
paperBtn.addEventListener('click', () => {
    playRound("PAPER", getComputerChoice(1, 3));
});

const scissorsBtn = document.createElement("button");
scissorsBtn.textContent = "Scissors";
document.body.appendChild(scissorsBtn);
scissorsBtn.addEventListener('click', () => {
    playRound("SCISSORS", getComputerChoice(1, 3));
});
    

const results = document.createElement("div");
document.body.appendChild(results);

function playRound(humanChoice, computerChoice) {
    switch (true) {   
        case (humanChoice == "ROCK" && computerChoice == "SCISSORS"):
            results.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
            humanScoreCounter++;
            break;
        case (humanChoice == "ROCK" && computerChoice == "PAPER"):
            results.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
            computerScoreCounter++;
            break;
        case (humanChoice == "PAPER" && computerChoice == "ROCK"):
            results.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
            humanScoreCounter++;
            break;
        case (humanChoice == "PAPER" && computerChoice == "SCISSORS"):
            results.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
            computerScoreCounter++;
            break;
        case (humanChoice == "SCISSORS" && computerChoice == "PAPER"):
            results.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
            humanScoreCounter++;
            break;
        case (humanChoice == "SCISSORS" && computerChoice == "ROCK"):
            results.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
            computerScoreCounter++;
            break;
        default:
            results.textContent = "It's a tie!";
    }

    humanScore.textContent = `Your Score: ${humanScoreCounter}`;
    computerScore.textContent = `Computer Score: ${computerScoreCounter}`;

    if (humanScoreCounter == 5) {
        results.textContent = "Congratulations! You win!";
        humanScoreCounter = 0;
        computerScoreCounter = 0;
    } else if (computerScoreCounter == 5) {
        results.textContent = "Sorry, you lose";
        humanScoreCounter = 0;
        computerScoreCounter = 0;
    }
}
