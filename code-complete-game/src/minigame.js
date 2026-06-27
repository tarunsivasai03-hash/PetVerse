import { toggleMinigame, updateMinigameScore, updateMinigameTime } from "./ui";
import { playSound } from "./sound";

let score = 0;
let coinsCollected = 0;
let timeRemaining = 10;
let spawnInterval;
let timerInterval;
let isPlaying = false;
let onCompleteCallback = null;
let currentCharacter = "fox";

function spawnItem() {
  if (!isPlaying) return;
  const container = document.querySelector(".falling-items-container");
  if (!container) return;

  const item = document.createElement("div");
  item.classList.add("falling-item");
  
  // Decide item type based on probability weights
  const rand = Math.random();
  let type = "treat";
  let emoji = currentCharacter === "panda" ? "🎋" : "🍣";
  
  if (rand < 0.15) {
    type = "clock";
    emoji = "⏰";
  } else if (rand < 0.35) {
    type = "bomb";
    emoji = "💣";
  } else if (rand < 0.6) {
    type = "coin";
    emoji = "🪙";
  }
  
  item.innerText = emoji;
  item.dataset.type = type;
  
  // Random horizontal position (0 to 570px to stay within 628px container)
  const leftPos = Math.floor(Math.random() * 570);
  item.style.left = `${leftPos}px`;
  
  // Random fall speed between 1s and 2.5s
  const fallDuration = 1 + Math.random() * 1.5;
  item.style.animationDuration = `${fallDuration}s`;
  
  const handleCollect = (e) => {
    if (!isPlaying) return;
    
    // Get client position relative to the minigame container for popups
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if (type === "treat") {
      score++;
      playSound("bounce");
      createFloatingPopup("+1", x, y, true);
    } else if (type === "coin") {
      score++;
      coinsCollected++;
      playSound("coin");
      createFloatingPopup("+1 🪙", x, y, true);
    } else if (type === "bomb") {
      score = Math.max(0, score - 3);
      timeRemaining = Math.max(0, timeRemaining - 2);
      playSound("bomb");
      createFloatingPopup("-3 💣", x, y, false);
      updateMinigameTime(timeRemaining);
    } else if (type === "clock") {
      timeRemaining += 3;
      playSound("click");
      createFloatingPopup("+3s ⏰", x, y, true);
      updateMinigameTime(timeRemaining);
    }
    
    updateMinigameScore(score);
    item.remove();
  };
  
  item.addEventListener("mousedown", handleCollect);
  
  container.appendChild(item);
  
  // Clean up if it falls off screen
  setTimeout(() => {
    if (item.parentElement) {
      item.remove();
    }
  }, fallDuration * 1000);
}

function createFloatingPopup(text, x, y, isGood = true) {
  const popup = document.createElement("div");
  popup.className = `minigame-popup ${isGood ? "good" : "bad"}`;
  popup.innerText = text;
  popup.style.left = `${x}px`;
  popup.style.top = `${y}px`;
  
  const container = document.querySelector(".falling-items-container");
  if (container) {
    container.appendChild(popup);
    setTimeout(() => popup.remove(), 800);
  }
}

function endGame() {
  isPlaying = false;
  clearInterval(spawnInterval);
  clearInterval(timerInterval);
  
  const container = document.querySelector(".falling-items-container");
  if (container) {
    container.innerHTML = ""; // Clear all remaining items
  }
  
  toggleMinigame(false);
  
  if (onCompleteCallback) {
    onCompleteCallback(score, coinsCollected);
  }
}

export function startMinigame(character, onComplete) {
  currentCharacter = character || "fox";
  onCompleteCallback = onComplete;
  score = 0;
  coinsCollected = 0;
  timeRemaining = 10;
  isPlaying = true;
  
  updateMinigameScore(score);
  updateMinigameTime(timeRemaining);
  toggleMinigame(true);
  
  // Spawn every 500ms for more action
  spawnInterval = setInterval(spawnItem, 500);
  
  timerInterval = setInterval(() => {
    timeRemaining--;
    updateMinigameTime(timeRemaining);
    if (timeRemaining <= 0) {
      endGame();
    }
  }, 1000);
}
