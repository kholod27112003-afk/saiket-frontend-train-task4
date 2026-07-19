const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Hyper Text Markup Leveler"
    ],
    answer: 1
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: 1
  },
  {
    question: "Which HTML tag is used to link a CSS file?",
    options: ["<style>", "<css>", "<link>", "<script>"],
    answer: 2
  },
  {
    question: "Which method adds an event listener to an element in JS?",
    options: [
      "element.addEventListener()",
      "element.addEvent()",
      "element.attachEvent()",
      "element.eventAdd()"
    ],
    answer: 0
  }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionNumber = document.getElementById("question-number");
const scoreTracker = document.getElementById("score-tracker");
const errorMessage = document.getElementById("error-message");
const nextBtn = document.getElementById("next-btn");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  selectedOption = null;
  errorMessage.textContent = "";

  const q = questions[currentQuestion];
  questionText.textContent = q.question;
  questionNumber.textContent = `Question ${currentQuestion + 1}/${questions.length}`;
  scoreTracker.textContent = `Score: ${score}`;

  optionsContainer.innerHTML = "";
  q.options.forEach((optionText, index) => {
    const optionDiv = document.createElement("div");
    optionDiv.classList.add("option");
    optionDiv.textContent = optionText;
    optionDiv.addEventListener("click", () => selectOption(optionDiv, index));
    optionsContainer.appendChild(optionDiv);
  });

  nextBtn.textContent =
    currentQuestion === questions.length - 1 ? "Finish" : "Next";
}

function selectOption(optionDiv, index) {
  document
    .querySelectorAll(".option")
    .forEach((opt) => opt.classList.remove("selected"));
  optionDiv.classList.add("selected");
  selectedOption = index;
  errorMessage.textContent = "";
}

nextBtn.addEventListener("click", () => {
  if (selectedOption === null) {
    errorMessage.textContent = "Please select an answer before continuing.";
    return;
  }

  if (selectedOption === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  finalScore.textContent = `You scored ${score} out of ${questions.length}`;
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  selectedOption = null;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();