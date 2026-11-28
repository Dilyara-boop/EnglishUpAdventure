const completedGames = ["grade5_module3_game1", "grade5_module3_game2", "grade5_module3_game3"].filter(key => localStorage.getItem(key) === "completed");
const treasureMessage = document.getElementById('grade3TreasureMessage');
const treasureProgress = document.getElementById('grade3TreasureProgress');
const treasureButton = document.getElementById('grade3TreasureButton');
const treasureChest = document.getElementById('grade3TreasureChest');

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
