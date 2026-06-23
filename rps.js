function getComputerChoice() {
    const rand = Math.floor(Math.random() * 3)
    switch(rand) {
        case 0:
            return "Rock"
        case 1:
            return "Paper"
        case 2:
            return "Scissors"
    }
}

function getHumanChoice() {
    const choice = prompt("Make your choice!")
    return choice.at(0).toUpperCase() + choice.slice(1).toLowerCase()
}



function playGame() {
    let humanScore = 0
    let computerScore = 0

    function playRound(humanChoice, computerChoice) {
        if ((humanChoice == "Rock" && computerChoice == "Scissors") || (humanChoice == "Paper" && computerChoice == "Rock") || (humanChoice == "Scissors" && computerChoice == "Paper")) {
            console.log(`You win! ${humanChoice} beats ${computerChoice}`)
            humanScore++
            computerScore--
        } else if ((computerChoice == "Rock" && humanChoice == "Scissors") || (computerChoice == "Paper" && humanChoice == "Rock") || (computerChoice == "Scissors" && humanChoice == "Paper")) {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
            computerScore++
            humanScore++
        } else {
            console.log("It's a tie!")
        }
    }

    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice()
        playRound(humanChoice, getComputerChoice())
    }

    const winner = (humanScore >= computerScore) ? "you" : "the website"
    console.log(`The winner is: ${winner}!`)
}

playGame()