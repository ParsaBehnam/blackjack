const textEl = document.querySelector('#hero-text')

const cardEl = document.querySelector('#card-el')

const sumEl = document.querySelector('#sum-el')

const startBtn = document.querySelector('#start-btn')

const newCardBtn = document.querySelector('#newCard-btn')

const playerEl = document.querySelector('#player-el')


let firstCard = 0

let secondCard = 0

let sum = 0

let cards = []

let isAlive = false

let hasBlackJack = false

let message = ""

const player = {

    name: 'Parsa',

    credit: '$145'
}

startBtn.addEventListener('click', function(){

    if (!isAlive || hasBlackJack) {

        playerEl.textContent = player.name + ": " + player.credit

        isAlive = true

        hasBlackJack = false

        firstCard = getRandomCard()

        secondCard = getRandomCard()

        sum = firstCard + secondCard

        cards = [firstCard, secondCard]

        renderGame()

    } else {

        textEl.textContent = 'You are Already in a game!'
    }
})

function getRandomCard() {

    let randomIndex = Math.floor(Math.random()*13 ) + 1

    if (randomIndex > 10) {

        return 10

    } else if (randomIndex === 1) {

        return 11
    } else {

    return randomIndex

    }
}

function renderGame() {

    cardEl.textContent = "Cards: "

    for ( let i = 0; i < cards.length; i++) {

        cardEl.textContent += cards[i] + " "
    }

    sumEl.textContent = `Sum: ${sum}` 

    if (sum < 21) {
        
        message = 'Want to draw another Card?'

    } else if(sum === 21) {

        message = 'You got BLACKJACK! care for another round?'
        hasBlackJack = true

    } else {

        message = 'You have lOST :*( another round?'
        isAlive = false
    
    }

    textEl.textContent = message
}

    newCardBtn.addEventListener('click', function(){

        if (isAlive && !hasBlackJack) {

            let card = getRandomCard()

            sum += card

            cards.push(card)

            renderGame()
 


        }

    })
        
    




