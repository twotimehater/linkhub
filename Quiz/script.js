document.addEventListener('DOMContentLoaded', () => {

    // 1. БАЗА ДАНИХ (Масив об'єктів)
    const questions = [
        {
            question: "Хто є автором гри Ultrakill? ",
            answers: ["Dave Oshry", "Big Games Studio", "Hakita Patala", "New Blood Interactive"],
            correct: 2
        },
        {
        question: "Який самий легкий рівень по вважанню спідранерів?",
        answers: ["2-4", "8-3", "1-1", "1-4"],
        correct: 3
        },
            {
        question: "Який самий складний босс у грі?",
        answers: ["Sisyphus Prime", "Minos Prime", "Gabriel", "V2"],
        correct: 0
        },
                {
        question: "У якому році була запущена перша версія Ultrakill?",
        answers: ["2020", "2023", "2022", "2021"],
        correct: 0
        },
                {
        question: "Який є жанр гри Ultrakill?",
        answers: ["Strategy", "RPG", "FPS", "Simulation"],
        correct: 2
        },
    ];
const answersContainer = document.querySelector("#answers-container");

const questionText = document.querySelector("#question-text");
const answers = document.querySelector("#answers-container");

let questionIndex = 0;
let score = 0;

const startScreen = document.querySelector('#start-screen');
const quizScreen = document.querySelector('#quiz-screen');
const resultScreen = document.querySelector('#result-screen');
const startBtn = document.querySelector('#start-btn');
const restartBtn = document.querySelector('#restart-btn');

function startGame() {
startScreen.classList.add('hide');
quizScreen.classList.remove('hide');
 startTimer();

let questionIndex = 0;
let score = 0;
showQuestion(questions[0]);

}

startBtn.onclick = function() {
startGame();
};


function showQuestion() {
answersContainer.innerHTML = '';
questionText.textContent = questions[questionIndex].question;

for (let i = 0; i < questions[questionIndex].answers.length; i++) {
let ansButton = document.createElement("button");
ansButton.classList.add("answer-btn");
ansButton.textContent = questions[questionIndex].answers[i];
answersContainer.appendChild(ansButton);

 ansButton.onclick = function() {
checkAnswer(ansButton, i);
};
}}
function checkAnswer(button, answerIndex) {
    if (answerIndex === questions[questionIndex].correct) {
    console.log("Правильно!");
        score++;
        button.classList.add("correct");
        console.log(`Ваші бали: ${score}`);
        document.querySelector('#score-display').textContent = `Бали: ${score}`
        } else {
        console.log("Помилка!");
        console.log(`Ваші бали: ${score}`);
        button.classList.add("wrong");
    }
let allButtons = document.querySelectorAll('.answer-btn');
allButtons.disabled = true;

setTimeout(() => {
    showQuestion();
}, 2000);
    questionIndex++;

}
let interval;

function startTimer() {
let timeLeft = 5;
 interval = setInterval(() => {
timeLeft--;
document.getElementById("timer").textContent = `Час: ${timeLeft}`;

 if (timeLeft == 0) {
resultScreen.classList.remove('hide');
quizScreen.classList.add('hide');

}
}, 1000);}})