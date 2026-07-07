let humanScore = 0
let computerScore = 0
const results = document.querySelector(".results")
const buttons = document.querySelector(".buttons")
const resultText = document.createElement("p")
const score = document.createElement("p")
score.textContent = "Your score is 0. My score is 0."
results.appendChild(resultText)
results.appendChild(score)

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

function win() {
    buttons.remove()
    const winner = (humanScore >= computerScore) ? "you" : "me, the website"
    resultText.textContent =  `The winner is: ${winner}!`
}

function playRound(humanChoice, computerChoice) {
    if ((humanChoice == "Rock" && computerChoice == "Scissors") || (humanChoice == "Paper" && computerChoice == "Rock") || (humanChoice == "Scissors" && computerChoice == "Paper")) {
        resultText.textContent = `You win! ${humanChoice} beats ${computerChoice}.`
        humanScore++
    } else if ((computerChoice == "Rock" && humanChoice == "Scissors") || (computerChoice == "Paper" && humanChoice == "Rock") || (computerChoice == "Scissors" && humanChoice == "Paper")) {
        resultText.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`
        computerScore++
    } else {
        resultText.textContent = "It's a tie!"
    }
    score.textContent = `Your score is  ${humanScore}. My score is ${computerScore}.`
}

buttons.addEventListener("click", (e) => {
    playRound(e.target.textContent, getComputerChoice())
    if (humanScore >= 5 || computerScore >= 5) {
        win()
    }
})