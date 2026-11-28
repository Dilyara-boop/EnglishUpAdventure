const questions = [
  {
    emoji: "👩",
    question: "This is my mother. She is my ...",
    answers: ["mummy", "daddy", "brother", "grandpa"],
    correct: "mummy"
  },
  {
    emoji: "👨",
    question: "This is my father. He is my ...",
    answers: ["uncle", "daddy", "cousin", "brother"],
    correct: "daddy"
  },
  {
    emoji: "👧",
    question: "She is a girl in my family. She is my ...",
    answers: ["sister", "grandpa", "uncle", "daddy"],
    correct: "sister"
  },
  {
    emoji: "👦",
    question: "He is a boy in my family. He is my ...",
    answers: ["grandma", "aunt", "brother", "mummy"],
    correct: "brother"
  },
  {
    emoji: "👵",
    question: "My mother's mother is my ...",
    answers: ["sister", "grandma", "aunt", "cousin"],
    correct: "grandma"
  },
  {
    emoji: "👴",
    question: "My father's father is my ...",
    answers: ["grandpa", "brother", "uncle", "daddy"],
    correct: "grandpa"
  },
  {
    emoji: "👩‍🦰",
    question: "My mother's sister is my ...",
    answers: ["aunt", "mummy", "sister", "grandma"],
    correct: "aunt"
  },
  {
    emoji: "👨‍🦱",
    question: "My father's brother is my ...",
    answers: ["cousin", "uncle", "grandpa", "brother"],
    correct: "uncle"
  },
  {
    emoji: "🧒",
    question: "My aunt's child is my ...",
    answers: ["daddy", "grandpa", "cousin", "uncle"],
    correct: "cousin"
  },
  {
    emoji: "👨‍👩‍👧‍👦",
    question: "Mummy, daddy, brother and sister are my ...",
    answers: ["school", "family", "friends", "class"],
    correct: "family"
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
      "Amazing! You know Foxy's family perfectly!";

    rewardMessage.textContent =
      "🏆 Perfect Family Explorer!";
  } else if (score >= 7) {
    resultMessage.textContent =
      "Great work! Foxy is very happy!";

    rewardMessage.textContent =
      "⭐ Family Quest completed!";
  } else {
    resultMessage.textContent =
      "Good try! Let's practise the family words once more.";

    rewardMessage.textContent =
      "🦊 Try again and get 7 or more stars!";
  }

  if (score >= 7) {
    localStorage.setItem(
      "grade3_module2_familyQuest",
      "completed"
    );
  }
}

startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", nextQuestion);
playAgainButton.addEventListener("click", startGame);