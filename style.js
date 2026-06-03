const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyper Transfer Markup Language",
            "Hyper Tool Machine Language"
        ],
        correct: 0
    },

    {
        question: "What does CSS do?",
        answers: [
            "Adds functionality",
            "Styles a webpage",
            "Stores data",
            "Creates databases"
        ],
        correct: 1
    },

    {
        question: "Which language makes a webpage interactive?",
        answers: [
            "HTML",
            "CSS",
            "Java",
            "JavaScript"
        ],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

function showQuestion() {
    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    answersElement.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", () => {
            if (index === q.correct) {
                score++;
            }

            nextButton.style.display = "inline-block";

            document
                .querySelectorAll("#answers button")
                .forEach(btn => btn.disabled = true);
        });

        answersElement.appendChild(button);
    });

    nextButton.style.display = "none";
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.textContent = "Quiz Completed!";
    answersElement.innerHTML = "";

    scoreElement.textContent =
        `Your Score: ${score} out of ${questions.length}`;

    nextButton.style.display = "none";
}

showQuestion();