const questions = [
  {
    "emoji": "👨‍🍳",
    "question": "Who cooks meals in a restaurant?",
    "answers": [
      "cook",
      "pilot",
      "doctor",
      "teacher"
    ],
    "correct": "cook"
  },
  {
    "emoji": "🏥",
    "question": "Where does a doctor work?",
    "answers": [
      "hospital",
      "school",
      "garage",
      "bakery"
    ],
    "correct": "hospital"
  },
  {
    "emoji": "👩‍🏫",
    "question": "Who teaches children?",
    "answers": [
      "teacher",
      "baker",
      "waiter",
      "mechanic"
    ],
    "correct": "teacher"
  },
  {
    "emoji": "🚗",
    "question": "Who fixes cars?",
    "answers": [
      "mechanic",
      "nurse",
      "pilot",
      "cook"
    ],
    "correct": "mechanic"
  },
  {
    "emoji": "🍞",
    "question": "Who makes bread?",
    "answers": [
      "baker",
      "doctor",
      "teacher",
      "waiter"
    ],
    "correct": "baker"
  },
  {
    "emoji": "✈️",
    "question": "Who flies a plane?",
    "answers": [
      "pilot",
      "cook",
      "nurse",
      "baker"
    ],
    "correct": "pilot"
  },
  {
    "emoji": "🍽️",
    "question": "Who serves food in a restaurant?",
    "answers": [
      "waiter",
      "pilot",
      "mechanic",
      "teacher"
    ],
    "correct": "waiter"
  },
  {
    "emoji": "🏫",
    "question": "Where does a teacher work?",
    "answers": [
      "school",
      "hospital",
      "garage",
      "airport"
    ],
    "correct": "school"
  },
  {
    "emoji": "👩‍⚕️",
    "question": "Who helps doctors look after patients?",
    "answers": [
      "nurse",
      "baker",
      "pilot",
      "mechanic"
    ],
    "correct": "nurse"
  },
  {
    "emoji": "🔧",
    "question": "Where does a mechanic fix cars?",
    "answers": [
      "garage",
      "school",
      "hospital",
      "restaurant"
    ],
    "correct": "garage"
  }
];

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
  playSound('card');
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
    playSound('correct');
    feedback.classList.add("good");
  } else {
    button.classList.add("wrong");
playSound('wrong');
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
      "Amazing! You know all the jobs perfectly!";

    rewardMessage.textContent =
      "🏆 Perfect Job Explorer!";
  } else if (score >= 7) {
    resultMessage.textContent =
      "Great work! Foxy is very happy!";

    rewardMessage.textContent =
      "⭐ Job Quest completed!";
  } else {
    resultMessage.textContent =
      "Good try! Let's practise the job words once more.";

    rewardMessage.textContent =
      "🦊 Try again and get 7 or more stars!";
  }

  if (score >= 7) {
    localStorage.setItem(
      "grade4_module2_jobQuest",
      "completed"
    );
  }
}

startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", nextQuestion);
playAgainButton.addEventListener("click", startGame);