let player = {
    name: "Osama",
    chips: 155
}
let FirstCard = RandomCard()
let SecondCard = RandomCard()
let Sum = FirstCard + SecondCard
let cardss = [FirstCard,SecondCard]
let HasBlackJac = false
let IsAlive = true
let message = ""
let MessageEL = document.getElementById("message-el")
let SumL = document.getElementById("Sum-l")
console.log(SumL)
let Cards = document.getElementById("Cards")


let player2 = document.getElementById("player1")
player2.textContent = player.name + ": $"+ player.chips

function RandomCard(){
    let randomCC = Math.floor(Math.random() * 13) + 1
    if (randomCC > 10){
        return 10
    } else if (randomCC === 1){
        return 11
    } else {
        return randomCC
    }
}

function RenderButtone(){

if (Sum <= 20) {
    message = "Do you want to draw a new card? 👍"
}else if (Sum === 21) {
    message = "Wohoo! You've get Blackjack 🥳"
    HasBlackJac = true
}else{
    message = "You are out of the game! 😢"
    IsAlive = false
}
    MessageEL.textContent = message
    SumL.textContent = "Sum:" + " " + Sum
    Cards.textContent = "Your Cards are: " 
    for (i = 0; i < cardss.length; i++){
        Cards.textContent += cardss[i] + " "
    }
}

function newCard(){
    if (HasBlackJac === false && IsAlive === true && Sum != 0){
    let newCardd = RandomCard()
    console.log("Drawing a new card from the deck!")
    Sum = Sum + newCardd
    SumL.textContent = Sum
    cardss.push(newCardd)
    RenderButtone()
}}