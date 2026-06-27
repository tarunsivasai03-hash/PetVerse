import {
  SCENES,
  RAIN_CHANCE,
  DAY_LENGTH,
  NIGHT_LENGTH,
  getNextHungerTime,
  getNextPoopTime,
  TICK_RATE,
} from "./constants";
import { modFox, modScene, togglePoopBag, writeModal, updateMeters, toggleMeters, setFoxStage, updateCoins, toggleShop, setCharacterUI, updateAccessoriesUI } from "./ui";
import { startMinigame } from "./minigame";
import { playSound } from "./sound";

const gameState = {
  current: "INIT",
  clock: 1,
  health: 100,
  happiness: 100,
  coins: 0,
  character: "fox",
  purchasedAccessories: { hat: false, sunglasses: false },
  equippedAccessories: { hat: false, sunglasses: false },
  wakeTime: -1,
  sleepTime: -1,
  hungryTime: -1,
  poopTime: -1,
  timeToStartCelebrating: -1,
  timeToEndCelebrating: -1,
  scene: 0,
  isMinigameActive: false,
  getStage() {
    if (this.clock < 50) return "baby";
    if (this.clock < 100) return "teen";
    return "adult";
  },
  tick(isFastForward = false) {
    if (this.isMinigameActive) return this.clock;
    
    this.clock++;

    if (this.current === "HUNGRY" || this.current === "POOPING") {
      this.health = Math.max(0, this.health - 5);
    } else if (this.current === "SLEEP") {
      this.health = Math.min(100, this.health + 2);
    }
    
    if (this.current !== "SLEEP" && this.current !== "DEAD" && this.current !== "HATCHING" && this.current !== "INIT") {
      this.happiness = Math.max(0, this.happiness - 1);
      this.coins++;
    }

    if (this.health === 0 && this.current !== "DEAD") {
      this.die();
    }

    if (this.clock === this.wakeTime) {
      this.wake();
    } else if (this.clock === this.sleepTime) {
      this.sleep();
    } else if (this.clock === this.hungryTime) {
      this.getHungry();
    } else if (this.clock === this.timeToStartCelebrating) {
      this.startCelebrating();
    } else if (this.clock === this.timeToEndCelebrating) {
      this.endCelebrating();
    } else if (this.clock === this.poopTime) {
      this.poop();
    }

    if (!isFastForward) {
      this.save();
      if (this.current !== "INIT") {
        updateMeters(this.health, this.happiness);
        setFoxStage(this.getStage());
        updateCoins(this.coins);
      }
    }
    return this.clock;
  },
  startGame(selectedChar) {
    if (this.deathModalTimeout) {
      clearTimeout(this.deathModalTimeout);
      this.deathModalTimeout = null;
    }
    
    this.character = selectedChar || "fox";
    setCharacterUI(this.character);
    this.current = "HATCHING";
    this.wakeTime = this.clock + 3;
    this.health = 100;
    this.happiness = 100;
    this.purchasedAccessories = { hat: false, sunglasses: false };
    this.equippedAccessories = { hat: false, sunglasses: false };
    modFox("egg");
    modScene("day");
    writeModal();
    toggleMeters(true);
    updateMeters(this.health, this.happiness);
    setFoxStage(this.getStage());
    updateCoins(this.coins);
    updateAccessoriesUI(false, false);
    playSound("hatch");
    this.save();
  },
  wake() {
    this.current = "IDLING";
    this.wakeTime = -1;
    modFox("idling");
    this.scene = Math.random() > RAIN_CHANCE ? 0 : 1;
    modScene(SCENES[this.scene]);
    this.determineFoxState();
    this.sleepTime = this.clock + DAY_LENGTH;
    this.hungryTime = getNextHungerTime(this.clock);
  },
  handleUserAction(icon) {
    // can't do actions while in these states
    if (
      ["SLEEP", "FEEDING", "CELEBRATING", "HATCHING"].includes(this.current)
    ) {
      // do nothing
      return;
    }

    if (this.current === "INIT" || this.current === "DEAD") {
      this.startGame(this.character);
      return;
    }

    playSound("click");

    // execute the currently selected action
    switch (icon) {
      case "weather":
        this.changeWeather();
        break;
      case "poop":
        this.cleanUpPoop();
        break;
      case "fish":
        this.feed();
        break;
      case "shop":
        toggleShop(true, this);
        break;
    }
    updateMeters(this.health, this.happiness);
    this.save();
  },
  changeWeather() {
    this.scene = (1 + this.scene) % SCENES.length;
    modScene(SCENES[this.scene]);
    this.determineFoxState();
    this.happiness = Math.min(100, this.happiness + 5);
  },
  cleanUpPoop() {
    if (this.current === "POOPING") {
      togglePoopBag(true);
      this.startCelebrating();
      this.hungryTime = getNextHungerTime(this.clock);
      this.happiness = Math.min(100, this.happiness + 15);
    }
  },
  buyItem(item) {
    if (this.current === "DEAD" || this.current === "INIT") return;
    
    if (item === "food") {
      if (this.coins >= 10) {
        this.coins -= 10;
        this.health = Math.min(100, this.health + 50);
        this.happiness = Math.min(100, this.happiness + 50);
        this.current = "FEEDING";
        this.poopTime = getNextPoopTime(this.clock);
        modFox("eating");
        this.timeToStartCelebrating = this.clock + 2;
        playSound("feed");
        toggleShop(false);
      } else {
        playSound("bomb");
        writeModal("Not enough coins!");
        setTimeout(() => writeModal(""), 2000);
        toggleShop(false);
      }
    } else if (item === "toy") {
      if (this.coins >= 5) {
        this.coins -= 5;
        this.isMinigameActive = true;
        toggleShop(false);
        updateCoins(this.coins);
        playSound("click");
        
        startMinigame(this.character, (score, coinsCollected) => {
          this.isMinigameActive = false;
          this.happiness = Math.min(100, this.happiness + (score * 10));
          this.coins += coinsCollected;
          this.startCelebrating();
          updateCoins(this.coins);
          updateMeters(this.health, this.happiness);
          this.save();
        });
        return;
      } else {
        playSound("bomb");
        writeModal("Not enough coins!");
        setTimeout(() => writeModal(""), 2000);
        toggleShop(false);
      }
    } else if (item === "hat") {
      if (!this.purchasedAccessories.hat) {
        if (this.coins >= 15) {
          this.coins -= 15;
          this.purchasedAccessories.hat = true;
          this.equippedAccessories.hat = true;
          playSound("coin");
        } else {
          playSound("bomb");
          writeModal("Not enough coins for Hat!");
          setTimeout(() => writeModal(""), 2000);
          toggleShop(false);
          return;
        }
      } else {
        this.equippedAccessories.hat = !this.equippedAccessories.hat;
        playSound("click");
      }
      updateAccessoriesUI(this.equippedAccessories.hat, this.equippedAccessories.sunglasses);
      toggleShop(true, this);
    } else if (item === "sunglasses") {
      if (!this.purchasedAccessories.sunglasses) {
        if (this.coins >= 20) {
          this.coins -= 20;
          this.purchasedAccessories.sunglasses = true;
          this.equippedAccessories.sunglasses = true;
          playSound("coin");
        } else {
          playSound("bomb");
          writeModal("Not enough coins for Sunglasses!");
          setTimeout(() => writeModal(""), 2000);
          toggleShop(false);
          return;
        }
      } else {
        this.equippedAccessories.sunglasses = !this.equippedAccessories.sunglasses;
        playSound("click");
      }
      updateAccessoriesUI(this.equippedAccessories.hat, this.equippedAccessories.sunglasses);
      toggleShop(true, this);
    }
    updateCoins(this.coins);
    updateMeters(this.health, this.happiness);
    this.save();
  },
  poop() {
    this.current = "POOPING";
    this.poopTime = -1;
    modFox("pooping");
    playSound("poop");
  },
  feed() {
    // can only feed when hungry
    if (this.current !== "HUNGRY") {
      return;
    }

    this.current = "FEEDING";
    this.poopTime = getNextPoopTime(this.clock);
    modFox("eating");
    this.timeToStartCelebrating = this.clock + 2;
    this.happiness = Math.min(100, this.happiness + 20);
  },
  startCelebrating() {
    this.current = "CELEBRATING";
    modFox("celebrate");
    this.timeToStartCelebrating = -1;
    this.timeToEndCelebrating = this.clock + 2;
    playSound("celebrate");
  },
  endCelebrating() {
    this.timeToEndCelebrating = -1;
    this.current = "IDLING";
    this.determineFoxState();
    togglePoopBag(false);
  },
  determineFoxState() {
    if (this.current === "IDLING") {
      if (SCENES[this.scene] === "rain") {
        modFox("rain");
      } else if (SCENES[this.scene] === "snow") {
        modFox("shivering");
      } else if (SCENES[this.scene] === "wind") {
        modFox("wind");
      } else {
        modFox("idling");
      }
    }
  },
  clearTimes() {
    this.wakeTime = -1;
    this.sleepTime = -1;
    this.hungryTime = -1;
    this.poopTime = -1;
    this.timeToStartCelebrating = -1;
    this.timeToEndCelebrating = -1;
  },
  sleep() {
    this.current = "SLEEP";
    modFox("sleep");
    modScene("night");
    this.clearTimes();
    this.wakeTime = this.clock + NIGHT_LENGTH;
  },
  getHungry() {
    this.current = "HUNGRY";
    this.hungryTime = -1;
    modFox("hungry");
  },
  die() {
    this.current = "DEAD";
    modScene("dead");
    modFox("dead");
    this.clearTimes();
    toggleMeters(false);
    playSound("gameover");
    
    // Delay the modal so the user can admire the tombstone animation
    this.deathModalTimeout = setTimeout(() => {
      writeModal(`
        Your pet died :( <br/> Select your next pet:
        <div class="char-select-btns" style="margin-top: 20px;">
          <button class="char-btn" data-char="fox">🦊 Fox</button>
          <button class="char-btn" data-char="panda">🐼 Panda</button>
        </div>
      `);
      if (window.bindCharSelect) window.bindCharSelect();
    }, 3000);
  },
  save() {
    if (this.current === "INIT") return;
    const stateToSave = {
      current: this.current,
      clock: this.clock,
      wakeTime: this.wakeTime,
      sleepTime: this.sleepTime,
      hungryTime: this.hungryTime,
      poopTime: this.poopTime,
      timeToStartCelebrating: this.timeToStartCelebrating,
      timeToEndCelebrating: this.timeToEndCelebrating,
      scene: this.scene,
      health: this.health,
      happiness: this.happiness,
      coins: this.coins,
      character: this.character,
      purchasedAccessories: this.purchasedAccessories,
      equippedAccessories: this.equippedAccessories,
      lastSaved: Date.now()
    };
    localStorage.setItem("foxGameState", JSON.stringify(stateToSave));
  },
  load() {
    const saved = localStorage.getItem("foxGameState");
    if (!saved) return false;
    
    const parsed = JSON.parse(saved);
    if (parsed.current === "INIT") return false;

    this.current = parsed.current;
    this.clock = parsed.clock;
    this.wakeTime = parsed.wakeTime;
    this.sleepTime = parsed.sleepTime;
    this.hungryTime = parsed.hungryTime;
    this.poopTime = parsed.poopTime;
    this.timeToStartCelebrating = parsed.timeToStartCelebrating;
    this.timeToEndCelebrating = parsed.timeToEndCelebrating;
    this.scene = parsed.scene;
    this.health = parsed.health !== undefined ? parsed.health : 100;
    this.happiness = parsed.happiness !== undefined ? parsed.happiness : 100;
    this.coins = parsed.coins !== undefined ? parsed.coins : 0;
    this.character = parsed.character || "fox";
    this.purchasedAccessories = parsed.purchasedAccessories || { hat: false, sunglasses: false };
    this.equippedAccessories = parsed.equippedAccessories || { hat: false, sunglasses: false };
    
    setCharacterUI(this.character);

    const now = Date.now();
    const missedMs = now - parsed.lastSaved;
    const missedTicks = Math.floor(missedMs / TICK_RATE);

    for (let i = 0; i < missedTicks; i++) {
      this.tick(true);
    }

    this.updateUI();
    return true;
  },
  updateUI() {
    if (this.current === "INIT") return;
    
    writeModal("");
    if (this.current === "DEAD") {
      modScene("dead");
      modFox("dead");
      writeModal(`
        The pet died :( <br/> Select your next pet:
        <div class="char-select-btns" style="margin-top: 20px;">
          <button class="char-btn" data-char="fox">🦊 Fox</button>
          <button class="char-btn" data-char="panda">🐼 Panda</button>
        </div>
      `);
      if (window.bindCharSelect) window.bindCharSelect();
    } else if (this.current === "HATCHING") {
      modScene("day");
      modFox("egg");
    } else if (this.current === "SLEEP") {
      modScene("night");
      modFox("sleep");
    } else {
      modScene(SCENES[this.scene]);
      if (this.current === "POOPING") {
        modFox("pooping");
      } else if (this.current === "FEEDING") {
        modFox("eating");
      } else if (this.current === "CELEBRATING") {
        modFox("celebrate");
        togglePoopBag(true);
      } else if (this.current === "HUNGRY") {
        modFox("hungry");
      } else {
        this.determineFoxState();
      }
    }
    
    if (this.current !== "DEAD" && this.current !== "INIT") {
      toggleMeters(true);
      updateMeters(this.health, this.happiness);
      setFoxStage(this.getStage());
      updateCoins(this.coins);
      updateAccessoriesUI(this.equippedAccessories?.hat, this.equippedAccessories?.sunglasses);
    } else {
      toggleMeters(false);
    }
  },
};

export const handleUserAction = gameState.handleUserAction.bind(gameState);
export default gameState;
