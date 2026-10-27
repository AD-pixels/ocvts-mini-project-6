// Edit these questions and answer choices to change the quiz.
const questions = [
    {
        question: "Which dimension do players start in?",
        answers: ["The Nether", "The Overworld", "The End", "The Aether"],
        correct: 1
    },
    {
        question: "Which material do you need to build a Nether portal?",
        answers: ["Obsidian", "Iron blocks", "Sandstone", "Bedrock"],
        correct: 0
    },
    {
        question: "What is the name of the dragon boss in the End?",
        answers: ["Red Dragon", "Wither Dragon", "Ender Dragon", "Sky Dragon"],
        correct: 2
    },
    {
        question: "How many iron ingots are needed to craft an iron pickaxe?",
        answers: ["Two", "Three", "Four", "Five"],
        correct: 1
    },
    {
        question: "How many crafting spaces does a player inventory crafting grid have?",
        answers: ["Four", "Six", "Eight", "Nine"],
        correct: 0
    }
];

const quiz = document.querySelector("#quiz-form");
const questionList = document.querySelector("#quiz-questions");
const result = document.querySelector("#quiz-result");

questionList.innerHTML = questions.map((item, i) => `
    <fieldset class="question">
        <legend>${i + 1}. ${item.question}</legend>
        ${item.answers.map((answer, j) => `
            <label class="answer">
                <input type="radio" name="question-${i}" value="${j}">
                <span>${answer}</span>
            </label>
        `).join("")}
    </fieldset>
`).join("");

quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    const unanswered = questions.findIndex((_, i) =>
        !quiz.querySelector(`input[name="question-${i}"]:checked`)
    );

    if (unanswered !== -1) {
        result.textContent = "Please answer every question before submitting.";
        result.hidden = false;
        quiz.querySelector(`input[name="question-${unanswered}"]`).focus();
        return;
    }

    let score = 0;
    questions.forEach((item, i) => {
        const selected = quiz.querySelector(`input[name="question-${i}"]:checked`);
        const correct = Number(selected.value) === item.correct;
        const fieldset = selected.closest("fieldset");
        const feedback = document.createElement("p");

        fieldset.classList.add(correct ? "correct" : "incorrect");
        feedback.className = "feedback";
        feedback.textContent = correct ? "Correct!" : `The answer is: ${item.answers[item.correct]}.`;
        fieldset.append(feedback);
        if (correct) score++;
    });

    quiz.querySelectorAll("input").forEach((input) => input.disabled = true);
    quiz.querySelector('button[type="submit"]').disabled = true;

    let message = "Nice try! Have another go.";
    if (score === questions.length) message = "Perfect score! You know your Minecraft stuff.";
    else if (score >= 3) message = "Good job! You know quite a bit about Minecraft.";

    result.innerHTML = `
        <h2>You scored ${score} out of ${questions.length}!</h2>
        <p>Final score: ${Math.round(score / questions.length * 100)}%. ${message}</p>
        <button class="submit-button" type="button" id="try-again">Try Again</button>
    `;
    result.hidden = false;
    result.focus();
});

result.addEventListener("click", (event) => {
    if (event.target.id !== "try-again") return;
    quiz.reset();
    quiz.querySelectorAll("input").forEach((input) => input.disabled = false);
    quiz.querySelector('button[type="submit"]').disabled = false;
    questionList.querySelectorAll(".question").forEach((item) => {
        item.classList.remove("correct", "incorrect");
        item.querySelector(".feedback").remove();
    });
    result.hidden = true;
});
