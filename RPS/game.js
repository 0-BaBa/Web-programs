const choices = ["rock", "paper", "scissors"];

const player = document.getElementById("playerdisplay");
const computer = document.getElementById("computerdisplay");
const result = document.getElementById("resultdisplay");

function playgame(playerchoice) {
    const computerchoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if (playerchoice === computerchoice) {
        result = "IT's A TIE !";
    }
    else {
        switch (playerchoice) {
            case "rock":
                result = (computerchoice === 'scissors') ? "You Win" : "You Lose";
                break;
            case "paper":
                result = (computerchoice === 'rock') ? "You Win" : "You Lose";
                break;
            case "scissors":
                result = (computerchoice === 'paper') ? "You Win" : "You Lose";
                break;
        }
    }
    playerdisplay.textContent = `Player Choice: ${playerchoice}`;
    computerdisplay.textContent = `Computer Choice: ${computerchoice}`;
    resultdisplay.textContent = result;
}