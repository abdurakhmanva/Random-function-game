"use strict";

const againBtn = document.querySelector(".again");
const checkBtn = document.querySelector(".check");
const guessInput = document.querySelector(".guess");
const number = document.querySelector(".number");
const message = document.querySelector(".message");
const scoreText = document.querySelector(".score");
const highscoreText = document.querySelector(".highscore");

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

console.log(secretNumber);

checkBtn.addEventListener("click", function () {

    playBeep(600, 70);
    const guess = Number(guessInput.value);
    if (!guess) {
        message.textContent = "⛔ No Number!";
    }
    else if (guess === secretNumber) {

        message.textContent = "🎉 Correct Number!";
        number.textContent = secretNumber;
        document.body.style.backgroundColor = "#4CAF50";
        number.style.width = "250px";

        playBeep(700, 100);

        setTimeout(() => {
            playBeep(900, 100);
        }, 120);

        setTimeout(() => {
            playBeep(1100, 180);
        }, 240);
        confetti({
            particleCount: 180,
            spread: 100,
            origin: {
                y: 0.6
            }
        });
        if (score > highscore) {
            highscore = score;
            highscoreText.textContent = highscore;
        }
    }
    else {
        if (score > 1) {
            message.textContent =
                guess > secretNumber ? "📈 Too High!" : "📉 Too Low!";
            score--;
            scoreText.textContent = score;
            playBeep(250, 180);
        } else {
            message.textContent = "💥 You Lost!";
            scoreText.textContent = 0;
            playBeep(250, 180);
        }
    }
});

againBtn.addEventListener("click", function () {
    playSound(resetSound);
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    score = 20;
    scoreText.textContent = score;
    message.textContent = "Start guessing...";
    number.textContent = "?";
    guessInput.value = "";
    document.body.style.backgroundColor = "#d76d98";
    number.style.width = "170px";
    console.log(secretNumber);

});

const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playBeep(frequency, duration) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    gainNode.gain.value = 0.08;
    oscillator.start();
    setTimeout(() => {
        oscillator.stop();
    }, duration);

}

againBtn.addEventListener("click", function () {
    playBeep(450, 120);
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    score = 20;
    scoreText.textContent = score;
    message.textContent = "Start guessing...";
    number.textContent = "?";
    guessInput.value = "";
    document.body.style.backgroundColor = "#5900ff";
    number.style.width = "170px";
    console.log(secretNumber);

});