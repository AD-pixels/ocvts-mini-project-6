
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
        question: "How far do you travel in the Overworld for every 1 block traveled in the Nether?",
        answers: ["2 blocks", "4 blocks", "8 blocks", "16 blocks"],
        correct: 2
    },
    {
        question: "What is the max height for a nether portal?",
        answers: ["23 blocks", "21 blocks", "15 blocks", "5 blocks"],
        correct: 0
    }
];

const quiz = document.querySelector("#quiz-form");
const questionList = document.querySelector("#quiz-questions");
const result = document.querySelector("#quiz-result");

let questionHTML = "";

for (let i = 0; i < questions.length; i++) {
    questionHTML += `<fieldset class="question">
        <legend>${i + 1}. ${questions[i].question}</legend>`;

    for (let j = 0; j < questions[i].answers.length; j++) {
        questionHTML += `<label class="answer">
            <input type="radio" name="question-${i}" value="${j}">
            <span>${questions[i].answers[j]}</span>
        </label>`;
    }

    questionHTML += "</fieldset>";
}

questionList.innerHTML = questionHTML;

quiz.addEventListener("submit", function(event) {
    event.preventDefault();

    for (let i = 0; i < questions.length; i++) {
        let selectedAnswer = quiz.querySelector(`input[name="question-${i}"]:checked`);

        if (selectedAnswer === null) {
            result.textContent = "Answer every question";
            result.hidden = false;
            quiz.querySelector(`input[name="question-${i}"]`).focus();
            return;
        }
    }

    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        let selectedAnswer = quiz.querySelector(`input[name="question-${i}"]:checked`);
        let question = questions[i];
        let fieldset = selectedAnswer.closest("fieldset");
        const feedback = document.createElement("p");

        feedback.className = "feedback";

        if (Number(selectedAnswer.value) === question.correct) {
            score++;
            fieldset.classList.add("correct");
            feedback.textContent = "Correct!";
        } else {
            fieldset.classList.add("incorrect");
            feedback.textContent = `The answer is: ${question.answers[question.correct]}.`;
        }

        fieldset.append(feedback);
    }

    let inputs = quiz.querySelectorAll("input");
    for (let i = 0; i < inputs.length; i++) {
        inputs[i].disabled = true;
    }
    quiz.querySelector('button[type="submit"]').disabled = true;

    let message = "Good try";
    if (score === questions.length) {
        message = "Perfect score";
    } else if (score >= 3) {
        message = "Good job";
    }

    result.innerHTML = `
        <h2>You scored ${score} out of ${questions.length}!</h2>
        <p>Final score: ${Math.round(score / questions.length * 100)}%. ${message}</p>
        <button class="submit-button" type="button" id="try-again">Try Again</button>
    `;
    result.hidden = false;
    result.focus();
});

result.addEventListener("click", function(event) {
    if (event.target.id !== "try-again") {
        return;
    }

    quiz.reset();
    let inputs = quiz.querySelectorAll("input");
    for (let i = 0; i < inputs.length; i++) {
        inputs[i].disabled = false;
    }
    quiz.querySelector('button[type="submit"]').disabled = false;

    let questionFields = questionList.querySelectorAll(".question");
    for (let i = 0; i < questionFields.length; i++) {
        questionFields[i].classList.remove("correct", "incorrect");
        questionFields[i].querySelector(".feedback").remove();
    }

    result.hidden = true;
});
