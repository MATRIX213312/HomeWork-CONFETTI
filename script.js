const questions = [
  { question: "Что означает HTML?", answer: "hypertext markup language" },
  { question: "Какой тег используется для изображений?", answer: "<img>" },
  { question: "Что означает CSS?", answer: "cascading style sheets" },
  { question: "Какое свойство изменяет цвет текста?", answer: "color" },
  { question: "Что делает display: flex?", answer: "создает flex контейнер" },
];

let currentIndex = 0;

const questionEl = document.getElementById("question");
const inputEl = document.getElementById("answerInput");
const buttonEl = document.getElementById("submitBtn");

function showQuestion() {
  questionEl.textContent = questions[currentIndex].question;
  inputEl.value = "";
}

buttonEl.addEventListener("click", function () {
  const userAnswer = inputEl.value.toLowerCase().trim();
  const correctAnswer = questions[currentIndex].answer;

  if (userAnswer === correctAnswer) {
    launchConfetti();
  }

  currentIndex++;

  if (currentIndex < questions.length) {
    setTimeout(showQuestion, 600);
  } else {
    questionEl.textContent = "Викторина закончена!";
    inputEl.style.display = "none";
    buttonEl.style.display = "none";
  }
});

function launchConfetti() {
  const rect = buttonEl.getBoundingClientRect();

  confetti({
    particleCount: 120,
    spread: 80,
    origin: {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    },
  });
}

showQuestion();
