const completedGames = ["grade4_module4_game1", "grade4_module4_game2", "grade4_module4_game3"].filter(key => localStorage.getItem(key) === "completed");
const treasureMessage = document.getElementById('grade4TreasureMessage');
const treasureProgress = document.getElementById('grade4TreasureProgress');
const treasureButton = document.getElementById('grade4TreasureButton');
const treasureChest = document.getElementById('grade4TreasureChest');

treasureProgress.textContent =
  `${completedGames.length} / 3 games completed`;

if (completedGames.length === 3) {
  treasureMessage.textContent =
    'Amazing! You unlocked Foxy’s secret treasure!';

  treasureButton.textContent = '✨ OPEN TREASURE';
  treasureButton.classList.remove('is-locked');
  treasureButton.removeAttribute('aria-disabled');
  treasureChest.classList.add('is-unlocked');
}

treasureButton.addEventListener("click", event => { if (completedGames.length !== 3) event.preventDefault(); });
