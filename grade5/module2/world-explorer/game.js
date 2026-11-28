const questions = [{"emoji": "🇬🇧", "question": "I am from the UK. What nationality am I?", "answers": ["American", "French", "British", "Greek"], "correct": "British"}, {"emoji": "🇫🇷", "question": "I am from France. What nationality am I?", "answers": ["Italian", "Spanish", "British", "French"], "correct": "French"}, {"emoji": "🇮🇹", "question": "I am from Italy. What nationality am I?", "answers": ["Russian", "Italian", "French", "Greek"], "correct": "Italian"}, {"emoji": "🇷🇺", "question": "I am from Russia. What nationality am I?", "answers": ["Japanese", "American", "British", "Russian"], "correct": "Russian"}, {"emoji": "🇯🇵", "question": "I am from Japan. What nationality am I?", "answers": ["Italian", "Chinese", "French", "Japanese"], "correct": "Japanese"}, {"emoji": "🇨🇳", "question": "I am from China. What nationality am I?", "answers": ["Japanese", "British", "Spanish", "Chinese"], "correct": "Chinese"}, {"emoji": "🇪🇸", "question": "I am from Spain. What nationality am I?", "answers": ["Spanish", "Italian", "French", "Russian"], "correct": "Spanish"}, {"emoji": "🇬🇷", "question": "I am from Greece. What nationality am I?", "answers": ["Greek", "Spanish", "British", "Chinese"], "correct": "Greek"}, {"emoji": "🇺🇸", "question": "I am from the USA. What nationality am I?", "answers": ["British", "American", "Greek", "Japanese"], "correct": "American"}, {"emoji": "🇦🇺", "question": "I am from Australia. What nationality am I?", "answers": ["American", "Russian", "French", "Australian"], "correct": "Australian"}];

const introScreen = document.getElementById("introScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const playAgainButton = document.getElementById("playAgainButton");

const questionNumber = document.getElementById("questionNumber");
const questionEmoji = document.getElementById("questionEmoji");
const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progressBar");

const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const rewardMessage = document.getElementById("rewardMessage");

let currentQuestion = 0;
let score = 0;
let answered = false;

function startGame() {
  currentQuestion = 0;
  score = 0;
  answered = false;

  scoreElement.textContent = "0";

  introScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  window.playSound?.('card');
  answered = false;

  const item = questions[currentQuestion];

  questionNumber.textContent =
    `Question ${currentQuestion + 1} / ${questions.length}`;

  questionEmoji.textContent = item.emoji;
  EAProtect.put(questionText,item.question);

  progressBar.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  feedback.textContent = "";
  feedback.className = "feedback";

  nextButton.classList.add("hidden");

  answersBox.innerHTML = "";

  item.answers.forEach(answer => {
    const button = document.createElement("button");

    button.className = "answer-button";
    EAProtect.put(button,answer);

    button.addEventListener("click", () => {
      checkAnswer(button, answer);
    });

    answersBox.appendChild(button);
  });
}

function checkAnswer(button, selectedAnswer) {
  if (answered) return;

  answered = true;

  const item = questions[currentQuestion];
  const allButtons =
    document.querySelectorAll(".answer-button");

  allButtons.forEach(btn => {
    btn.disabled = true;

    if (EAProtect.value(btn) === item.correct) {
      btn.classList.add("correct");
    }
  });

  if (selectedAnswer === item.correct) {
    score++;
    scoreElement.textContent = score;

    feedback.textContent = "Great job! ⭐";
    window.playSound?.('correct');
    feedback.classList.add("good");
  } else {
    button.classList.add("wrong");
window.playSound?.('wrong');
    EAProtect.feedback(feedback,'Almost! The correct word is: ',item.correct);

    feedback.classList.add("bad");
  }

  nextButton.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    finishGame();
  }
}

function finishGame() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScore.textContent = score;

  if (score === 10) {
    resultMessage.textContent =
      "Amazing! You know the countries and nationalities!";

    rewardMessage.textContent =
      "🏆 Perfect World Explorer!";
  } else if (score >= 7) {
    resultMessage.textContent =
      "Great work! Foxy is very happy!";

    rewardMessage.textContent =
      "⭐ World Explorer completed!";
  } else {
    resultMessage.textContent =
      "Good try! Let's practise the country words once more.";

    rewardMessage.textContent =
      "🦊 Try again and get 7 or more stars!";
  }

  if (score >= 7) {
    localStorage.setItem(
      "grade5_module2_worldExplorer",
      "completed"
    );
  }
}

startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", nextQuestion);
playAgainButton.addEventListener("click", startGame);