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

function getHumanChoice() {
    let humanChoice = prompt("Please type Rock, Paper, or Scissors");
    return humanChoice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toUpperCase();

    switch (true) {
        case (humanChoice == "ROCK" && computerChoice == "SCISSORS"):
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
            humanScore++;
            break;
        case (humanChoice == "ROCK" && computerChoice == "PAPER"):
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
            computerScore++;
            break;
        case (humanChoice == "PAPER" && computerChoice == "ROCK"):
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
            humanScore++;
            break;
        case (humanChoice == "PAPER" && computerChoice == "SCISSORS"):
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
            computerScore++;
            break;
        case (humanChoice == "SCISSORS" && computerChoice == "PAPER"):
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
            humanScore++;
            break;
        case (humanChoice == "SCISSORS" && computerChoice == "ROCK"):
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
            computerScore++;
            break;
        default:
            console.log("It's a tie!");
    }
}

function playGame() {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice(1,3);
    playRound(humanSelection,computerSelection);
    console.log(`Score: ${humanScore} (You) - ${computerScore} (Computer)`);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice(1,3);
    playRound(humanSelection,computerSelection);
    console.log(`Score: ${humanScore} (You) - ${computerScore} (Computer)`);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice(1,3);
    playRound(humanSelection,computerSelection);
    console.log(`Score: ${humanScore} (You) - ${computerScore} (Computer)`);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice(1,3);
    playRound(humanSelection,computerSelection);
    console.log(`Score: ${humanScore} (You) - ${computerScore} (Computer)`);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice(1,3);
    playRound(humanSelection,computerSelection);
    console.log(`Score: ${humanScore} (You) - ${computerScore} (Computer)`);

    if (humanScore > computerScore) {
        console.log(`Congratulations, you win ${humanScore} - ${computerScore}!`);
    } else if (computerScore > humanScore) {
        console.log(`Sorry, you lose ${humanScore} - ${computerScore}.`);
    } else {
        console.log(`It is a tie ${humanScore} - ${computerScore}!`);
    }
}

playGame();