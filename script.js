let quotetext = document.querySelector(".quoteText")
let quotebtn = document.querySelector('button')

const quoteList = [
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",

    "Dream big and dare to fail.",

    "Do something today that your future self will thank you for.",

    "Believe you can and you're halfway there.",

    "Small steps every day lead to big results.",

    "Push yourself, because no one else is going to do it for you.",

    "Hard work beats talent when talent doesn't work hard.",

    "Your only limit is your mind.",

    "Stay positive, work hard, and make it happen.",

    "Don't watch the clock; do what it does. Keep going.",

    "Great things never come from comfort zones.",

    "The best way to get started is to stop talking and begin doing."
];
const quoteGenerator = () => {
    let randomQuote = Math.floor(Math.random() * quoteList.length)
    quotetext.innerHTML = quoteList[randomQuote]
}

// quotebtn.addEventListener("click", quoteGenerator)