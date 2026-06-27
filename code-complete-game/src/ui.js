import { toggleMute, initMuteState, playSound } from "./sound";

let currentCharacter = 'fox';
export const setCharacterUI = (char) => currentCharacter = char;

export const modFox = function modFox(state) {
  const el = document.querySelector(".fox");
  if (el) el.className = `fox ${currentCharacter}-${state}`;
};

export const modScene = function modScene(state) {
  document.querySelector(".game").className = `game ${state}`;
};

export const togglePoopBag = function togglePoopBag(show) {
  const el = document.querySelector(".poop-bag");
  el.classList.toggle("hidden", !show);
  el.classList.toggle("is-panda", currentCharacter === 'panda');
};

export const writeModal = function writeModal(text = "") {
  const el = document.querySelector(".modal");
  const inner = document.querySelector(".modal-inner");
  if (!el || !inner) return;
  if (text) {
    el.classList.remove("hidden");
    inner.innerHTML = text;
  } else {
    el.classList.add("hidden");
    inner.innerHTML = `
      <h2>Select your Pet!</h2>
      <div class="char-select-btns">
        <button class="char-btn" data-char="fox">🦊 Fox</button>
        <button class="char-btn" data-char="panda">🐼 Panda</button>
      </div>`;
    if (window.bindCharSelect) window.bindCharSelect();
  }
};

export const initCharSelect = function initCharSelect(onSelect) {
  window.bindCharSelect = () => {
    document.querySelectorAll(".char-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        playSound("click");
        onSelect(e.currentTarget.dataset.char);
      });
    });
  };
  window.bindCharSelect();
};

export const toggleMeters = function toggleMeters(show) {
  const el = document.querySelector(".meters");
  if (el) el.classList.toggle("hidden", !show);
};

export const updateMeters = function updateMeters(health, happiness) {
  const healthEl = document.querySelector("#health");
  const happyEl = document.querySelector("#happiness");
  if (healthEl) healthEl.value = health;
  if (happyEl) happyEl.value = happiness;
};

export const setFoxStage = function setFoxStage(stage) {
  const el = document.querySelector(".fox");
  if (el) el.setAttribute("data-stage", stage);
};

export const updateCoins = function updateCoins(amount) {
  const el = document.querySelector("#coin-amount");
  if (el) el.innerText = amount;
};

export const updateAccessoriesUI = function updateAccessoriesUI(hasHat, hasSunglasses) {
  const el = document.querySelector(".fox");
  if (el) {
    el.setAttribute("data-hat", hasHat ? "true" : "false");
    el.setAttribute("data-sunglasses", hasSunglasses ? "true" : "false");
  }
};

export const toggleShop = function toggleShop(show, gameStateInstance) {
  const el = document.querySelector(".shop-modal");
  if (!el) return;
  
  if (show && gameStateInstance) {
    const char = gameStateInstance.character;
    const foodName = char === "panda" ? "Tasty Bamboo 🎋" : "Premium Sushi 🍣";
    const shopTitle = char === "panda" ? "Panda Shop 🐼" : "Fox Shop 🦊";
    
    const titleEl = document.querySelector(".shop-modal-inner h2");
    if (titleEl) titleEl.innerText = shopTitle;
    
    const itemsContainer = document.querySelector(".shop-items");
    if (itemsContainer) {
      const hasHat = gameStateInstance.purchasedAccessories?.hat;
      const equipHat = gameStateInstance.equippedAccessories?.hat;
      const hatText = !hasHat 
        ? "Cowboy Hat" 
        : (equipHat ? "Unequip" : "Equip");
        
      const hasGlasses = gameStateInstance.purchasedAccessories?.sunglasses;
      const equipGlasses = gameStateInstance.equippedAccessories?.sunglasses;
      const glassesText = !hasGlasses 
        ? "Cool Sunglasses" 
        : (equipGlasses ? "Unequip" : "Equip");

      itemsContainer.innerHTML = `
        <button class="shop-btn" data-item="food">
          <div style="font-size: 28px; margin-bottom: 5px;">${char === "panda" ? "🎋" : "🍣"}</div>
          <span>${foodName}</span>
          <span style="color: #d35400;">10 🪙</span>
        </button>
        <button class="shop-btn" data-item="toy">
          <div style="font-size: 28px; margin-bottom: 5px;">⚽</div>
          <span>Bouncy Ball</span>
          <span style="color: #d35400;">5 🪙</span>
        </button>
        <button class="shop-btn ${hasHat && equipHat ? 'equipped' : ''}" data-item="hat">
          <div style="font-size: 28px; margin-bottom: 5px;">🤠</div>
          <span>${hatText}</span>
          <span style="color: #d35400;">${!hasHat ? "15 🪙" : (equipHat ? "Equipped" : "Owned")}</span>
        </button>
        <button class="shop-btn ${hasGlasses && equipGlasses ? 'equipped' : ''}" data-item="sunglasses">
          <div style="font-size: 28px; margin-bottom: 5px;">🕶️</div>
          <span>${glassesText}</span>
          <span style="color: #d35400;">${!hasGlasses ? "20 🪙" : (equipGlasses ? "Equipped" : "Owned")}</span>
        </button>
      `;
      
      // Bind click listeners dynamically
      itemsContainer.querySelectorAll(".shop-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const item = e.currentTarget.dataset.item;
          gameStateInstance.buyItem(item);
        });
      });
    }
  }
  
  el.classList.toggle("hidden", !show);
};

export const initShopUI = function initShopUI(gameStateInstance) {
  const closeBtn = document.querySelector(".shop-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      playSound("click");
      toggleShop(false);
    });
  }
};

export const initSoundUI = function initSoundUI() {
  const btn = document.querySelector("#sound-btn");
  if (!btn) return;
  
  const isMuted = initMuteState();
  btn.innerText = isMuted ? "🔇" : "🔊";
  
  btn.addEventListener("click", () => {
    const nowMuted = toggleMute();
    btn.innerText = nowMuted ? "🔇" : "🔊";
    if (!nowMuted) {
      playSound("click");
    }
  });
};

export const toggleMinigame = function toggleMinigame(show) {
  const el = document.querySelector(".minigame-modal");
  if (el) el.classList.toggle("hidden", !show);
};

export const updateMinigameScore = function updateMinigameScore(score) {
  const el = document.querySelector(".minigame-score");
  if (el) el.innerText = `Score: ${score}`;
};

export const updateMinigameTime = function updateMinigameTime(time) {
  const el = document.querySelector(".minigame-time");
  if (el) el.innerText = `Time: ${time}s`;
};
