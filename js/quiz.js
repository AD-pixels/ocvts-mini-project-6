// Edit this list to change the quiz questions and answer choices.
const questions = [
    {
        question: "Which dimension do players start in?",
        answers: ["The Nether", "The Overworld", "The End", "The Aether"],
        correctAnswer: 1
    },
    {
        question: "Which material do you need to build a Nether portal?",
        answers: ["Obsidian", "Iron blocks", "Sandstone", "Bedrock"],
        correctAnswer: 0
    },
    {
        question: "What is the name of the dragon boss in the End?",
        answers: ["Red Dragon", "Wither Dragon", "Ender Dragon", "Sky Dragon"],
        correctAnswer: 2
    },
    {
        question: "How many iron ingots are needed to craft an iron pickaxe?",
        answers: ["Two", "Three", "Four", "Five"],
        correctAnswer: 1
    },
    {
        question: "How many crafting spaces does a player inventory crafting grid have?",
        answers: ["Four", "Six", "Eight", "Nine"],
        correctAnswer: 0
    }
];

const quizForm = document.querySelector("#quiz-form");
const questionContainer = document.querySelector("#quiz-questions");
const resultContainer = document.querySelector("#quiz-result");

function renderQuestions() {
    questions.forEach((item, questionIndex) => {
        const fieldset = document.createElement("fieldset");
        fieldset.className = "question";

        const legend = document.createElement("legend");
        legend.textContent = `${questionIndex + 1}. ${item.question}`;
        fieldset.append(legend);

        item.answers.forEach((answer, answerIndex) => {
            const label = document.createElement("label");
            label.className = "answer";

            const input = document.createElement("input");
            input.type = "radio";
            input.name = `question-${questionIndex}`;
            input.value = answerIndex;

            const answerText = document.createElement("span");
            answerText.textContent = answer;

            label.append(input, answerText);
            fieldset.append(label);
        });

        questionContainer.append(fieldset);
    });
}

function showResults(score) {
    const percentage = Math.round((score / questions.length) * 100);
    let message = "Nice try! Have another go and see if you can beat your score.";

    if (score === questions.length) {
        message = "Perfect score! You know your Minecraft stuff.";
    } else if (score >= Math.ceil(questions.length * 0.6)) {
        message = "Good job! You know quite a bit about Minecraft.";
    }

    resultContainer.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = `You scored ${score} out of ${questions.length}!`;

    const scoreText = document.createElement("p");
    scoreText.textContent = `Final score: ${percentage}%. ${message}`;
    resultContainer.append(heading, scoreText);

    const retryButton = document.createElement("button");
    retryButton.className = "submit-button";
    retryButton.type = "button";
    retryButton.textContent = "Try Again";
    retryButton.addEventListener("click", resetQuiz);
    resultContainer.append(retryButton);

    resultContainer.hidden = false;
    resultContainer.focus();
}

function resetQuiz() {
    quizForm.reset();
    questionContainer.querySelectorAll("input").forEach((input) => {
        input.disabled = false;
    });
    questionContainer.querySelectorAll(".question").forEach((fieldset) => {
        fieldset.classList.remove("correct", "incorrect");
        fieldset.querySelector(".feedback")?.remove();
    });
    quizForm.querySelector('button[type="submit"]').disabled = false;
    resultContainer.hidden = true;
    questionContainer.querySelector("input")?.focus();
}

quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const unansweredInput = questions.findIndex((_, questionIndex) => {
        return !quizForm.querySelector(`input[name="question-${questionIndex}"]:checked`);
    });

    if (unansweredInput !== -1) {
        resultContainer.textContent = "Please answer every question before submitting.";
        resultContainer.hidden = false;
        quizForm.querySelector(`input[name="question-${unansweredInput}"]`).focus();
        return;
    }

    let score = 0;
    questions.forEach((item, questionIndex) => {
        const selectedAnswer = Number(
            quizForm.querySelector(`input[name="question-${questionIndex}"]:checked`).value
        );
        const isCorrect = selectedAnswer === item.correctAnswer;
        const fieldset = questionContainer.querySelectorAll(".question")[questionIndex];
        const feedback = document.createElement("p");

        feedback.className = "feedback";
        feedback.textContent = isCorrect
            ? "Correct!"
            : `Not quite. The answer is: ${item.answers[item.correctAnswer]}.`;
        fieldset.classList.add(isCorrect ? "correct" : "incorrect");
        fieldset.append(feedback);

        if (isCorrect) {
            score += 1;
        }
    });

    questionContainer.querySelectorAll("input").forEach((input) => {
        input.disabled = true;
    });
    quizForm.querySelector('button[type="submit"]').disabled = true;
    showResults(score);
});

renderQuestions();