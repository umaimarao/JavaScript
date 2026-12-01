
var quiz = [
    {
        question: "What is JavaScript?",
        options: ["Programming Language", "Database", "Operating System", "Browser"],
        answer: "Programming Language"
    },
    {
        question: "Which keyword is used to declare a variable?",
        options: ["print", "var", "style", "html"],
        answer: "var"
    },
    {
        question: "Which symbol is used for single-line comments?",
        options: ["##", "**", "//", "&&"],
        answer: "//"
    },
    {
        question: "Which function displays an alert box?",
        options: ["prompt()", "alert()", "show()", "display()"],
        answer: "alert()"
    },
    {
        question: "Which keyword is used to declare a constant?",
        options: ["var", "let", "const", "fixed"],
        answer: "const"
    },
    {
        question: "Which operator is used for addition?",
        options: ["-", "*", "+", "/"],
        answer: "+"
    },
    {
        question: "Which method selects an HTML element by ID?",
        options: ["getElementById()", "getElement()", "findId()", "queryId()"],
        answer: "getElementById()"
    },
    {
        question: "Which keyword is used to create a function?",
        options: ["create", "function", "method", "var"],
        answer: "function"
    },
    {
        question: "Which method displays output in the console?",
        options: ["alert()", "console.log()", "print()", "prompt()"],
        answer: "console.log()"
    },
    {
        question: "What does Math.random() return?",
        options: ["A random number", "A text", "A true value", "An array"],
        answer: "A random number"
    }
];

var index = 0;
var score = 0;

function renderQuiz() {

    document.getElementById("questionCount").innerText =
        "Question " + (index + 1) + " of " + quiz.length;

    document.getElementById("score").innerText = score;

    document.getElementById("progressBar").style.width =
        ((index + 1) / quiz.length) * 100 + "%";

    var html = `
        <div class="question-box">
            <h3>💻 <span>${quiz[index].question}</span></h3>
        </div>
    `;

    for (var i = 0; i < quiz[index].options.length; i++) {

        html += `
            <label class="option">
                <input type="radio" name="answer"
                value="${quiz[index].options[i]}">
                ${quiz[index].options[i]}
            </label>
        `;
    }

    document.getElementById("quiz").innerHTML = html;
}

function nextQuestion() {

    var selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (!selected) {
        alert("Please select an answer!");
        return;
    }

    if (selected.value == quiz[index].answer) {
        score++;
    }

    index++;

    document.getElementById("score").innerText = score;

    if (index < quiz.length) {
        renderQuiz();
    } else {
        showResult();
    }
}

function showResult() {

    var percentage = (score / quiz.length) * 100;

    document.getElementById("questionCount").innerText =
        "Quiz Completed!";

    document.getElementById("progressBar").style.width = "100%";

    document.getElementById("quiz").innerHTML = `
        <div class="result-box">
            <h2>🎉 Congratulations!</h2>
            <h3>Your Quiz is Completed</h3>
            <h3>Score: ${score}/${quiz.length}</h3>
            <div class="percentage">${percentage}%</div>
            <p class="mt-3">Thank you for playing!</p>
        </div>
    `;

    document.getElementById("nextBtn").innerText = "Play Again";

    document.getElementById("nextBtn").onclick = restartQuiz;
}

function restartQuiz() {

    index = 0;
    score = 0;

    document.getElementById("score").innerText = score;

    document.getElementById("nextBtn").innerText = "Next ❯";
    document.getElementById("nextBtn").onclick = nextQuestion;

    renderQuiz();
}

renderQuiz();
