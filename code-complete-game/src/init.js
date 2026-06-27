import game, { handleUserAction } from "./gameState";
import initButtons from "./buttons";
import { initShopUI, initCharSelect, initSoundUI } from "./ui";
import { TICK_RATE } from "./constants";
import { extractPandaSprites, extractAccessories } from "./imageProcessor";

async function init() {
  function resize() {
    const inner = document.querySelector(".inner");
    const scale = Math.min(window.innerWidth / 762, window.innerHeight / 762, 1);
    if (inner) inner.style.transform = `scale(${scale})`;
  }
  window.addEventListener("resize", resize);
  resize();

  await extractPandaSprites();
  await extractAccessories();

  console.log("starting game");
  initButtons(handleUserAction);
  initShopUI(game);
  initCharSelect(game.startGame.bind(game));
  initSoundUI();
  game.load();

  let nextTimeToTick = Date.now();
  function nextAnimationFrame() {
    const now = Date.now();
    if (nextTimeToTick <= now) {
      game.tick();
      nextTimeToTick = now + TICK_RATE;
    }
    requestAnimationFrame(nextAnimationFrame);
  }

  nextAnimationFrame();
}

init();
