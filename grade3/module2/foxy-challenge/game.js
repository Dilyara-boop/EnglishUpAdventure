
const missions = [
  {
    name: "WORD DETECTIVE",
    emoji: "🔎",
    question: "Find the correct word: Your mother's mother is your...",
    hint: "Choose one word.",
    words: ["Grandma", "Sister", "Daddy", "Brother"],
    answer: ["Grandma"],
    type: "single"
  },
  {
    name: "SENTENCE BUILDER",
    emoji: "🧩",
    question: "Build a correct sentence!",
    hint: "Tap the words in the correct order.",
    words: ["sister.", "is", "This", "my"],
    answer: ["This", "is", "my", "sister."],
    type: "sentence"
  },
  {
    name: "SECRET CLUES",
    emoji: "🕵️",
    question: "I am your father's brother. Who am I?",
    hint: "Find the family member.",
    words: ["Uncle", "Grandpa", "Cousin", "Brother"],
    answer: ["Uncle"],
    type: "single"
  },
  {
    name: "FINAL MYSTERY",
    emoji: "🏆",
    question: "Build the final sentence!",
    hint: "Put all the words in the right order.",
    words: ["family.", "my", "is", "This"],
    answer: ["This", "is", "my", "family."],
    type: "sentence"
  }
];

// GAME ELEMENTS

const introScreen = document.getElementById("introScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");

const startButton = document.getElementById("startButton");
const checkButton = document.getElementById("checkButton");
const nextButton = document.getElementById("nextButton");
const playAgainButton = document.getElementById("playAgainButton");

const missionNumber = document.getElementById("missionNumber");
const missionBadge = document.getElementById("missionBadge");
const questionEmoji = document.getElementById("questionEmoji");
const questionText = document.getElementById("questionText");
const missionHint = document.getElementById("missionHint");

const wordBank = document.getElementById("wordBank");
const builtSentence = document.getElementById("builtSentence");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");

const topScore = document.getElementById("topScore");
const scoreDisplay = document.getElementById("score");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const rewardMessage = document.getElementById("rewardMessage");

let currentMission = 0;
let score = 0;
let selectedWords = [];
let answered = false;

// START

function startGame() {
  currentMission = 0;
  score = 0;

  topScore.textContent = "0";
  scoreDisplay.textContent = "0";

  introScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  showMission();
}

// SHOW MISSION

function showMission() {
  const mission = missions[currentMission];

  selectedWords = [];
  answered = false;

  missionNumber.textContent =
    `Mission ${currentMission + 1} / ${missions.length}`;

  missionBadge.textContent = mission.name;
  questionEmoji.textContent = mission.emoji;
  if(mission.question.startsWith("Build")) questionText.textContent=mission.question;else EAProtect.put(questionText,mission.question);
  missionHint.textContent = mission.hint;

  progressBar.style.width =
    `${((currentMission + 1) / missions.length) * 100}%`;

  feedback.textContent = "";
  feedback.className = "feedback";

  builtSentence.textContent = "Your answer will appear here...";

  checkButton.classList.remove("hidden");
  checkButton.disabled = false;
  nextButton.classList.add("hidden");

  wordBank.innerHTML = "";

  const shuffledWords = [...mission.words].sort(
    () => Math.random() - 0.5
  );

  shuffledWords.forEach((word, index) => {
    const button = document.createElement("button");

    button.className = "answer-button";
    EAProtect.put(button,word);

    button.addEventListener("click", () => {
      selectWord(word, button);
    });

    wordBank.appendChild(button);
  });
}

// SELECT WORD

function selectWord(word, button) {
  if (answered || button.disabled) return;

  const mission = missions[currentMission];

  if (mission.type === "single") {
    selectedWords = [word];
    wordBank.querySelectorAll("button").forEach(btn => {
      btn.disabled = true;
    });
    button.classList.add("selected");
  } else {
    selectedWords.push(word);
    button.disabled = true;
    button.classList.add("selected");
  }

  EAProtect.put(builtSentence,selectedWords.join(" "));
}

// CHECK

function checkAnswer() {
  if (answered || selectedWords.length === 0) return;

  const mission = missions[currentMission];

  const correct =
    selectedWords.length === mission.answer.length &&
    selectedWords.every(
      (word, index) => word === mission.answer[index]
    );

  answered = true;
  checkButton.disabled = true;

  if (correct) {
    score++;

    scoreDisplay.textContent = score;
    topScore.textContent = score;

    feedback.textContent = "⭐ Brilliant! You solved it!";
    feedback.className = "feedback good";

    if (window.GameSounds?.correct) {
      window.GameSounds.correct();
    }
  } else {
    EAProtect.feedback(feedback,'Not quite! Correct answer: ',mission.answer.join(' '));

    feedback.className = "feedback bad";

    if (window.GameSounds?.wrong) {
      window.GameSounds.wrong();
    }
  }

  nextButton.classList.remove("hidden");

  nextButton.textContent =
    currentMission === missions.length - 1
      ? "🏆 Find the treasure!"
      : "Next mission →";
}

// NEXT

function nextMission() {
  if (!answered) return;

  currentMission++;

  if (currentMission < missions.length) {
    showMission();
  } else {
    finishGame();
  }
}

// FINISH

function finishGame() {
  gameScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScore.textContent = score;

  if (score === 4) {
    resultMessage.textContent =
      "Perfect! You solved every mystery!";
    rewardMessage.textContent =
      "🏆 Golden Fox! 4 stars collected!";
  } else if (score >= 3) {
    resultMessage.textContent =
      "Fantastic! Foxy is proud of you!";
    rewardMessage.textContent =
      "🥇 Silver Fox! Mystery solved!";
  } else {
    resultMessage.textContent =
      "Good try! Keep practising with Foxy!";
    rewardMessage.textContent =
      "🦊 Try again and collect more stars!";
  }

   if (score >= 3) {
  localStorage.setItem(
    "grade3_module2_foxyChallenge",
    "completed"
  );

  if (window.FoxyProgress) {
    window.FoxyProgress.updateGameResult(
      "grade3_module2_foxyChallenge",
      score
    );
  }
}
}

// BUTTONS

startButton.addEventListener("click", startGame);
checkButton.addEventListener("click", checkAnswer);
nextButton.addEventListener("click", nextMission);
playAgainButton.addEventListener("click", startGame);
