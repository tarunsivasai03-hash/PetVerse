export const ICONS = ["fish", "poop", "weather", "shop"];
export const SCENES = ["day", "rain", "snow", "wind"];
export const TICK_RATE = 3000;
export const RAIN_CHANCE = 0.2;
export const DAY_LENGTH = 60;
export const NIGHT_LENGTH = 5;
export const getNextHungerTime = (clock) =>
  Math.floor(Math.random() * 3) + 8 + clock;

export const getNextPoopTime = (clock) =>
  Math.floor(Math.random() * 3) + 8 + clock;
