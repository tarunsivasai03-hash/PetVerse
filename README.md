# Fox & Panda Digital Pet Game

![Gameplay Preview](./image.png)

A classic virtual pet game built with modern web technologies. Take care of your digital pet by feeding it, cleaning up after it, and keeping it entertained! Originally featuring just a Fox, this game has been heavily expanded with a brand new Panda character, a custom item shop, and mini-games.

## ✨ Features

- **Multiple Characters**: Choose between the classic Fox 🦊 or the new Panda 🐼!
- **Virtual Pet Mechanics**: Monitor health and joy meters. Feed your pet, clean up poop, and let it sleep.
- **Dynamic Weather & Time**: Watch the background change through Day, Rain, Snow, and Wind scenes.
- **Interactive Shop**: Earn coins over time and spend them in the interactive shop. Buy premium food to quickly restore stats or toys to play with.
- **Minigame**: Play a fun bouncy ball mini-game to earn extra coins and boost your pet's joy!
- **Equippable Accessories**: Buy and equip items like a Cowboy Hat 🤠 or Sunglasses 🕶️.
- **Advanced Image Processing**: Real-time canvas processing to automatically remove green screen backgrounds from accessory images.

## 🚀 Technologies Used

- **Frontend core**: HTML5, Vanilla JavaScript (ES6+), and CSS3
- **Graphics & Animation**: CSS keyframe animations and sprite sheet mapping.
- **Canvas API**: Used for real-time image manipulation (dynamic chroma-keying for accessories).
- **Bundler**: [Parcel](https://parceljs.org/) (v1) for zero-configuration bundling.
- **Code Quality**: ESLint and Prettier for formatting and linting.
- **Testing**: Jest testing framework.

## 🛠️ Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone or download the repository.
2. Navigate into the game directory:
   ```bash
   cd code-complete-game
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the development server:
```bash
npm run dev
```
The game will be available at `http://localhost:1234`. The dev server will automatically reload when you make code changes.

### Building for Production

To create an optimized production build:
```bash
npm run build
```
The compiled files will be output to the `dist` folder, ready for deployment.

## 🎮 How to Play

1. **Hatching**: When you start, select a character. Your pet will start as an egg and hatch into a baby.
2. **Growing**: Over time, your pet will grow into a teen and eventually an adult.
3. **Meters**: Keep an eye on `HP` and `Joy`. If HP reaches 0, your pet will die! 
4. **Interactions**:
   - ☀️ **Weather**: Change the weather/scene manually.
   - 💩 **Poop**: Clean up after your pet quickly to maintain its happiness and health.
   - 🛒 **Shop**: Use your coins to buy Food (restores HP & Joy instantly), Toys (launches the mini-game), or cool accessories!
5. **Night Time**: Your pet needs to sleep! Don't disturb it while it's sleeping, as its HP slowly regenerates.

## 📝 License

This project is licensed under the Apache-2.0 License.
