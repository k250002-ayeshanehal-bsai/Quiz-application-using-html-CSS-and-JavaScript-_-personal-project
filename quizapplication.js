const questions = [

    {
        question:"Which country has the longest coastline in the world?",
        answers:[
            { text: "Australia", correct:false },
            { text: "Russia", correct:false },
            { text: "Canada", correct:true },
            { text: "Indonesia", correct:false }
        ]
    },

    {
        question:"The Treaty of Versailles was signed in which year?",
        answers:[
            { text: "1917", correct:false },
            { text: "1919", correct:true },
            { text: "1921", correct:false },
            { text: "1925", correct:false }
        ]
    },

    {
        question:"What is the SI unit of electric capacitance?",
        answers:[
            { text: "Ohm", correct:false },
            { text: "Tesla", correct:false },
            { text: "Farad", correct:true },
            { text: "Henry", correct:false }
        ]
    },

    {
        question:"Which element has the highest melting point?",
        answers:[
            { text: "Iron", correct:false },
            { text: "Carbon", correct:false },
            { text: "Tungsten", correct:true },
            { text: "Mercury", correct:false }
        ]
    },

    {
        question:"Who wrote the book “The Prince”?",
        answers:[
            { text: "Plato", correct:false },
            { text: "Aristotle", correct:false },
            { text: "Niccolò Machiavelli", correct:true },
            { text: "Thomas Hobbes", correct:false }
        ]
    },

    {
        question:"The term “Quorum” is derived from which language?",
        answers:[
            { text: "Greek", correct:false },
            { text: "French", correct:false },
            { text: "Latin", correct:true },
            { text: "German", correct:false }
        ]
    },

    {
        question:"Which desert is the largest hot desert in the world?",
        answers:[
            { text: "Gobi", correct:false },
            { text: "Kalahari", correct:false },
            { text: "Sahara", correct:true },
            { text: "Thar", correct:false }
        ]
    },

    {
        question:"Which blood group is known as the universal donor?",
        answers:[
            { text: "AB+", correct:false },
            { text: "AB-", correct:false },
            { text: "O-", correct:true },
            { text: "O+", correct:false }
        ]
    },

    {
        question:"What is the hardest naturally occurring substance on Earth?",
        answers:[
            { text: "Quartz", correct:false },
            { text: "Corundum", correct:false },
            { text: "Diamond", correct:true },
            { text: "Graphite", correct:false }
        ]
    },

    {
        question:"Which organ in the human body produces insulin?",
        answers:[
            { text: "Kidney", correct:false },
            { text: "Liver", correct:false },
            { text: "Pancreas", correct:true },
            { text: "Spleen", correct:false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const prevButton = document.getElementById("prev-btn");

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    resetState();
    startTimer();

    const currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML =
        (currentQuestionIndex + 1) + ". " + currentQuestion.question +
        `<br><small>Time left: <span id="time">${timeLeft}</span>s</small>`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function startTimer() {
    timeLeft = 15;
    clearInterval(timer);

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").innerText = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            autoNext();
        }
    }, 1000);
}

function autoNext() {
    Array.from(answerButtons.children).forEach(btn => btn.disabled = true);
    nextQuestion();
}

function resetState() {
    clearInterval(timer);
    nextButton.style.display = "none";
    prevButton.style.display = "none";

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    clearInterval(timer);

    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
    prevButton.style.display =
        currentQuestionIndex > 0 ? "block" : "none";
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    resetState();
    questionElement.innerHTML =
        `🎉 Quiz Finished!<br>Your Score: <b>${score}</b> / ${questions.length}`;
}

nextButton.addEventListener("click", nextQuestion);

prevButton.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
});

startQuiz();
