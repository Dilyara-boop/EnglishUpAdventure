const completedGames = ["grade5_module8_game1", "grade5_module8_game2", "grade5_module8_game3"].filter(key => localStorage.getItem(key) === "completed");
const treasureMessage = document.getElementById('grade5TreasureMessage');
const treasureProgress = document.getElementById('grade5TreasureProgress');
const treasureButton = document.getElementById('grade5TreasureButton');
const treasureChest = document.getElementById('grade5TreasureChest');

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
