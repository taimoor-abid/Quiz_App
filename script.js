const questions = [
    {
        question: "Which is best car by Toyota?",
        answers: [
            { text: "Supra", correct: true },
            { text: "Corolla", correct: false },
            { text: "Revo", correct: false },
            { text: "Hiace", correct: false }
        ]
    },
    {
        question: "Which is best 4x4 car?",
        answers: [
            { text: "Revo", correct: false },
            { text: "Legender", correct: false },
            { text: "Range Rover", correct: false },
            { text: "AMG G63", correct: true }
        ]
    },
    {
        question: "Which is best vintage car?",
        answers: [
            { text: "911 gt", correct: true },
            { text: "AMG W240", correct: false },
            { text: "Honda NSX", correct: false },
            { text: "Corolla", correct: false }
        ]
    },
    {
        question: "Which is best Honda car?",
        answers: [
            { text: "Civic", correct: false },
            { text: "NSX", correct: true },
            { text: "Nbox", correct: false },
            { text: "City", correct: false }
        ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
let currentquestionindex = 0;
let score = 0;

function startquiz() {
    currentquestionindex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showquestion();
}
function showquestion() {
    resetState();
    let currentquestion = questions[currentquestionindex];
    let questionNo = currentquestionindex + 1;
    questionElement.innerHTML = questionNo + ". " + currentquestion.question;

    currentquestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none"; // Hide next button initially
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild); // Correctly remove all child elements
    }
}
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    }
    else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}
function showscore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out pf ${questions.length}!`;
    nextButton.innerHTML = "Play Again!"
    nextButton.style.display = "block";
}
function handleNextButton() {
    currentquestionindex++;
    if (currentquestionindex < questions.length) {
        showquestion();
    }
    else {
        showscore();
    }
}
nextButton.addEventListener("click", () => {
    if (currentquestionindex < questions.length) {
        handleNextButton();
    }
    else {
        startquiz();
    }
})
startquiz();
