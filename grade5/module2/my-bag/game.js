const sentences = [{"emoji": "🎒", "words": ["blue", "got", "have", "I", "bag.", "a"], "answer": "I have got a blue bag."}, {"emoji": "📷", "words": ["got", "a", "camera.", "She", "has"], "answer": "She has got a camera."}, {"emoji": "⌚", "words": ["got", "has", "a", "watch.", "He"], "answer": "He has got a watch."}, {"emoji": "🚲", "words": ["We", "got", "two", "bicycles.", "have"], "answer": "We have got two bicycles."}, {"emoji": "🧢", "words": ["got", "caps.", "They", "not", "have"], "answer": "They have not got caps."}, {"emoji": "📚", "words": ["Has", "she", "a", "got", "book?"], "answer": "Has she got a book?"}, {"emoji": "🎸", "words": ["a", "got", "you", "Have", "guitar?"], "answer": "Have you got a guitar?"}, {"emoji": "🧸", "words": ["teddy", "bear.", "a", "He", "got", "has", "not"], "answer": "He has not got a teddy bear."}, {"emoji": "⚽", "words": ["a", "Tom", "football.", "got", "has"], "answer": "Tom has got a football."}, {"emoji": "✏️", "words": ["have", "bag?", "What", "your", "you", "in", "got"], "answer": "What have you got in your bag?"}];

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
    window.playSound?.("correct");

    scoreDisplay.textContent = score;
    topScore.textContent = score;

    sentenceArea.classList.add("correct");

    feedback.textContent = "Perfect! Great sentence! ⭐";
    feedback.className = "feedback good";

    checkButton.classList.add("hidden");
    clearButton.classList.add("hidden");
    nextButton.classList.remove("hidden");

  } else {
    window.playSound?.("wrong");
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
      "grade5_module2_myBag",
      "completed"
    );
  }
}

startButton.addEventListener("click", startGame);
clearButton.addEventListener("click", clearSentence);
checkButton.addEventListener("click", checkSentence);
nextButton.addEventListener("click", nextSentence);
playAgainButton.addEventListener("click", startGame);