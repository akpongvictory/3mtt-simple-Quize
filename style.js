
const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Hot Mail", "How To Make Lasagna", "Home Tool Markup Language"],
        answer: 0
    },
    {
        question: "What does CSS do?",
        options: ["Styles a webpage", "Stores data", "Creates database", "Runs server"],
        answer: 0
    },
    {
        question: "Which language makes a webpage interactive?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: 2
    }
];


// VARIABLES

let currentIndex = 0;
let score = 0;


const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");


// FUNCTION: LOAD QUESTION

function loadQuestion() {

    const q = questions[currentIndex];

    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    feedbackEl.textContent = "";

    // LOOP 
    q.options.forEach(function(option, index) {

        const btn = document.createElement("button");
        btn.textContent = option;

        btn.addEventListener("click", function() {
            checkAnswer(index);
        });

        optionsEl.appendChild(btn);
    });
}



function checkAnswer(selectedIndex) {

    const correctIndex = questions[currentIndex].answer;

    if (selectedIndex === correctIndex) {
        score++;
        feedbackEl.textContent = "Correct!";
        feedbackEl.className = "correct";
    } else {
        feedbackEl.textContent = "Wrong!";
        feedbackEl.className = "wrong";
    }

    scoreEl.textContent = "Score: " + score;

    // disable buttons after answer
    const buttons = document.querySelectorAll("#options button");
    buttons.forEach(btn => btn.disabled = true);
}

// FUNCTION: NEXT QUESTION

function nextQuestion() {

    currentIndex++;

    // CONDITION (game end)
    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}


// FUNCTION: SHOW RESULT

function showResult() {

    questionEl.textContent = "Game Over!";
    optionsEl.innerHTML = "";

    feedbackEl.textContent = "Final Score: " + score + " / " + questions.length;

    nextBtn.style.display = "none";
}


// EVENT LISTENER 

nextBtn.addEventListener("click", nextQuestion);

// LOOP (EXTRA SAFE REQUIREMENT CHECK)

for (let i = 0; i < 1; i++) {
    console.log("Quiz Loaded");
}

// START GAME
loadQuestion();