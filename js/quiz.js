
const questions = [
    {
        question: "Which two items are combined to craft an Eye of Ender?",
        answers: ["Blaze powder and an ender pearl", "Ghast tear and an ender pearl", "Blaze rod and a chorus fruit", "Magma cream and a fire charge"],
        correct: 0
    },
    {
        question: "How many bookshelves must be correctly placed around an enchanting table to unlock level-30 enchantments?",
        answers: ["12", "14", "15", "18"],
        correct: 2
    },
    {
        question: "Which ingredient turns an Awkward Potion into a Potion of Slow Falling?",
        answers: ["Phantom membrane", "Rabbit's foot", "Glistering melon slice", "Fermented spider eye"],
        correct: 0
    },
    {
        question: "A redstone comparator in compare mode receives a side signal stronger than its rear input. What does it output?",
        answers: ["The side signal's strength", "The rear signal's strength", "No signal", "A signal one strength weaker than the rear input"],
        correct: 2
    },
    {
        question: "When traveling from the Nether to the Overworld, how do horizontal coordinates relate?",
        answers: ["Multiply both coordinates by 8", "Divide both coordinates by 8", "Add 8 to both coordinates", "The coordinates stay the same"],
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
        result.textContent = "Answer every question";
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

    let message = "Good try";
    if (score === questions.length) message = "Perfect score! You know your Minecraft stuff.";
    else if (score >= 3) message = "Good job";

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
