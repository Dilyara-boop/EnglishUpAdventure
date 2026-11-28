const sentences = [
  {
    "emoji": "⏰",
    "words": [
      "at",
      "o’clock.",
      "seven",
      "I",
      "up",
      "get"
    ],
    "answer": "I get up at seven o’clock."
  },
  {
    "emoji": "🚶",
    "words": [
      "at",
      "to",
      "eight.",
      "She",
      "goes",
      "work"
    ],
    "answer": "She goes to work at eight."
  },
  {
    "emoji": "🏥",
    "words": [
      "works",
      "hospital.",
      "He",
      "in",
      "a"
    ],
    "answer": "He works in a hospital."
  },
  {
    "emoji": "🍞",
    "words": [
      "bread.",
      "A",
      "baker",
      "makes"
    ],
    "answer": "A baker makes bread."
  },
  {
    "emoji": "🍽️",
    "words": [
      "have",
      "at",
      "twelve.",
      "lunch",
      "We"
    ],
    "answer": "We have lunch at twelve."
  },
  {
    "emoji": "🏫",
    "words": [
      "she",
      "in",
      "Does",
      "a",
      "work",
      "school?"
    ],
    "answer": "Does she work in a school?"
  },
  {
    "emoji": "📅",
    "words": [
      "work",
      "does",
      "He",
      "on",
      "Sundays.",
      "not"
    ],
    "answer": "He does not work on Sundays."
  },
  {
    "emoji": "❓",
    "words": [
      "get",
      "do",
      "What",
      "time",
      "you",
      "up?"
    ],
    "answer": "What time do you get up?"
  },
  {
    "emoji": "🏠",
    "words": [
      "five.",
      "go",
      "They",
      "home",
      "at"
    ],
    "answer": "They go home at five."
  },
  {
    "emoji": "🌙",
    "words": [
      "goes",
      "nine.",
      "bed",
      "at",
      "to",
      "She"
    ],
    "answer": "She goes to bed at nine."
  }
];

const introScreen = document.getElementById("introScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");

const startButton = document.getElementById("startButton");
const clearButton = document.getElementById("clearButton");
const checkButton = document.getElementById("checkButton");
const nextButton = document.getElementById("nextButton");
const playAgainButton = document.getElementById("playAgainButton");

const questionNumber = document.getElementById("questionNumber");
const sentenceEmoji = document.getElementById("sentenceEmoji");
const sentenceArea = document.getElementById("sentenceArea");
const wordBank = document.getElementById("wordBank");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");

const scoreDisplay = document.getElementById("score");
const topScore = document.getElementById("topScore");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const rewardMessage = document.getElementById("rewardMessage");

let current = 0;
let score = 0;
let selectedWords = [];
let locked = false;

function startGame() {
  current = 0;
  score = 0;

  scoreDisplay.textContent = "0";
  topScore.textContent = "0";

  introScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  showSentence();
}

function showSentence() {
  locked = false;
  selectedWords = [];

  const item = sentences[current];

  questionNumber.textContent =
    `Sentence ${current + 1} / ${sentences.length}`;

  sentenceEmoji.textContent = item.emoji;

  progressBar.style.width =
    `${((current + 1) / sentences.length) * 100}%`;

  feedback.textContent = "";
  feedback.className = "feedback";

  sentenceArea.className = "sentence-area";

  nextButton.classList.add("hidden");
  checkButton.classList.remove("hidden");
  clearButton.classList.remove("hidden");

  renderSentence();
  renderWords();
}

function renderWords() {
  wordBank.innerHTML = "";

  sentences[current].words.forEach((word, index) => {
    const button = document.createElement("button");

    button.className = "word-button";
    EAProtect.put(button,word);
    button.dataset.index = index;

    button.addEventListener("click", () => {
      if (locked || button.classList.contains("used")) return;

      selectedWords.push({
        word: word,
        index: index
      });

      button.classList.add("used");
      renderSentence();
    });

    wordBank.appendChild(button);
  });
}

function renderSentence() {
  sentenceArea.innerHTML = "";

  if (selectedWords.length === 0) {
    const placeholder = document.createElement("span");
    placeholder.className = "placeholder";
    placeholder.textContent = "Your sentence will appear here...";
    sentenceArea.appendChild(placeholder);
    return;
  }

  selectedWords.forEach((item, selectedIndex) => {
    const word = document.createElement("button");

    word.className = "selected-word";
    EAProtect.put(word,item.word);

    word.addEventListener("click", () => {
      if (locked) return;

      selectedWords.splice(selectedIndex, 1);

      const originalButton =
        document.querySelector(
          `.word-button[data-index="${item.index}"]`
        );

      if (originalButton) {
        originalButton.classList.remove("used");
      }

      renderSentence();
    });

    sentenceArea.appendChild(word);
  });
}

function clearSentence() {
  if (locked) return;

  selectedWords = [];

  document.querySelectorAll(".word-button").forEach(button => {
    button.classList.remove("used");
  });

  renderSentence();
}

function checkSentence() {
  if (locked || selectedWords.length === 0) return;

  const builtSentence =
    selectedWords.map(item => item.word).join(" ");

  const correctSentence = sentences[current].answer;

  if (builtSentence === correctSentence) {
    locked = true;
    score++;
    playSound("correct");

    scoreDisplay.textContent = score;
    topScore.textContent = score;

    sentenceArea.classList.add("correct");

    feedback.textContent = "Perfect! Great sentence! ⭐";
    feedback.className = "feedback good";

    checkButton.classList.add("hidden");
    clearButton.classList.add("hidden");
    nextButton.classList.remove("hidden");

  } else {
    playSound("wrong");
    sentenceArea.classList.add("wrong");

    feedback.textContent =
      "Not quite. Try changing the word order! 🦊";

    feedback.className = "feedback bad";

    setTimeout(() => {
      sentenceArea.classList.remove("wrong");
    }, 700);
  }
}

function nextSentence() {
  current++;

  if (current < sentences.length) {
    showSentence();
  } else {
    finishGame();
  }
}

function finishGame() {
  gameScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScore.textContent = score;

  if (score === 10) {
    resultMessage.textContent =
      "Amazing! You are a Sentence Master!";

    rewardMessage.textContent =
      "🏆 Perfect Sentence Builder!";
  } else if (score >= 7) {
    resultMessage.textContent =
      "Great job! Foxy can build sentences again!";

    rewardMessage.textContent =
      "⭐ Sentence Builder completed!";
  } else {
    resultMessage.textContent =
      "Good work! Let's build a few more sentences.";

    rewardMessage.textContent =
      "🦊 Try again and collect 7 stars!";
  }

  if (score >= 7) {
    localStorage.setItem(
      "grade4_module2_busyDay",
      "completed"
    );
  }
}

startButton.addEventListener("click", startGame);
clearButton.addEventListener("click", clearSentence);
checkButton.addEventListener("click", checkSentence);
nextButton.addEventListener("click", nextSentence);
playAgainButton.addEventListener("click", startGame);