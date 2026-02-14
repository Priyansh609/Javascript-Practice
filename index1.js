const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
function playGame(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let result = "";
    if (playerChoice === computerChoice) {
        result = "draw";
    }
    switch (playerChoice) {
        case "rock":
            if (computerChoice === "scissors") {
                result = "you win";
            }
            else {
                result = "computer wins";
            }
            break;
        case "paper":
            if (computerChoice === "rock") {
                result = "you win";
            }
            else {
                result = "computer wins";
            }
            break;
        case "scissors":
            if (computerChoice === "paper") {
                result = "you win";
            }
            else {
                result = "computer wins";
            }
            break;
    }
    playerDisplay.textContent = playerChoice;
    computerDisplay.textContent = computerChoice;
    resultDisplay.textContent = result;
}
function dogwalks() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const dogwalked = true;
            if (dogwalked) {
                resolve("dogwalked");
            }
            else {
                reject("dog not walked");
            }
        }, 2000);
    })
}
dogwalks().then(value => { console.log(value) })
.catch (error => console.error(error))

fetchData();
async function fetchData(){
    try {
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
        if (!response.ok){
            throw new Error("could not fetch resource")
        }
        const data = await response.json()
        const pokemonSprite = data.sprites.front_default;
        const img = document.getElementById("pokemonSprite");
        img.src = pokemonSprite;
        img.style.display = "block";
    }
    catch (error){
        console.error(error)
    }
}

