const fs = require('fs');

const src1 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_spritesheet_1782486344643.png';
const dest1 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_spritesheet.png';

const src2 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_spritesheet_2_1782487032381.png';
const dest2 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_spritesheet_2.png';

const src3 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_egg_spritesheet_1782488119602.png';
const dest3 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_egg_spritesheet.png';

const src4 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_eating_spritesheet_1782490451695.png';
const dest4 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_eating_spritesheet.png';

const src5 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_hungry_spritesheet_1782490192506.png';
const dest5 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_hungry_spritesheet.png';

const src6 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_pooping_spritesheet_1782491834868.png';
const dest6 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_pooping_spritesheet.png';



const src8 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_celebrate_spritesheet_1782491965637.png';
const dest8 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_celebrate_spritesheet.png';

const src9 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_sleep_noshadow_1782494813302.png';
const dest9 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_sleep_spritesheet.png';

const src10 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_dead_tombstone_1782497485437.png';
const dest10 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_dead_spritesheet.png';

const src11 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_umbrella_spritesheet_1782499756126.png';
const dest11 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_umbrella_spritesheet.png';

const src12 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\panda_snow_spritesheet_1782500412963.png';
const dest12 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\panda_snow_spritesheet.png';

const src13 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\a1cc2f88-7336-4009-9051-0aefb6b856d9\\shopping_icon_1782551508550.png';
const dest13 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\bg\\ICONS\\shop-icon.png';

const src14 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\cowboy_hat_accessory_1782551915100.png';
const dest14 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\cowboy_hat.png';

const src15 = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\05b36a36-6ae6-4549-811a-60f9c14b07cc\\sunglasses_accessory_1782551935152.png';
const dest15 = 'C:\\Users\\ASUS\\Desktop\\project-files-for-fox-game-master\\code-complete-game\\src\\pet\\sunglasses.png';

try {
  fs.copyFileSync(src1, dest1);
  console.log('Successfully copied the Panda spritesheet 1!');
  fs.copyFileSync(src2, dest2);
  console.log('Successfully copied the Panda spritesheet 2!');
  fs.copyFileSync(src3, dest3);
  console.log('Successfully copied the Panda Egg spritesheet!');
  fs.copyFileSync(src4, dest4);
  console.log('Successfully copied the Panda Eating spritesheet!');
  fs.copyFileSync(src5, dest5);
  console.log('Successfully copied the Panda Hungry spritesheet!');
  fs.copyFileSync(src6, dest6);
  console.log('Successfully copied the Panda Pooping spritesheet!');
  fs.copyFileSync(src8, dest8);
  console.log('Successfully copied the Panda Celebrate spritesheet!');
  fs.copyFileSync(src9, dest9);
  console.log('Successfully copied the Panda Sleep spritesheet!');
  fs.copyFileSync(src10, dest10);
  console.log('Successfully copied the Panda Dead spritesheet!');
  fs.copyFileSync(src11, dest11);
  console.log('Successfully copied the Panda Umbrella spritesheet!');
  fs.copyFileSync(src12, dest12);
  console.log('Successfully copied the Panda Snow spritesheet!');
  fs.copyFileSync(src13, dest13);
  console.log('Successfully copied the Shop Icon!');
  fs.copyFileSync(src14, dest14);
  console.log('Successfully copied the Cowboy Hat!');
  fs.copyFileSync(src15, dest15);
  console.log('Successfully copied the Sunglasses!');
} catch (e) {
  console.error('Error copying files:', e);
}
