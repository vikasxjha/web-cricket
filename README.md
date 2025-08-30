# 🏏 Cricks - Web Cricket Game

A browser-based cricket game built with HTML5, CSS3, JavaScript ES6, and Phaser.js framework.

## Features

### 🎮 Game Modes

- **Single Player vs AI** - Play against computer opponents with different difficulty levels
- **Local Multiplayer** - Turn-based cricket for two players on the same device
- **Quick Match** - Jump straight into a game with default settings

### 🏆 Gameplay Features

- **Batting Mechanics**: Use arrow keys to choose shot direction, spacebar to swing
- **Bowling Controls**: Aim with arrow keys, release with spacebar
- **Fielding**: Mostly automated with quick-time events for catches and run-outs
- **Power-ups**: Super shots and swing boosts for enhanced gameplay
- **Special Moves**: Yorkers, cover drives, pull shots, and more

### ⚙️ Customization Options

- **Difficulty Levels**: Easy, Medium, Hard
- **Match Length**: 3, 5, 10, or 20 overs per innings
- **Team Names**: Customize your team identity
- **Realistic Scoring**: Runs, wickets, overs, extras tracking

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (for local development server)

### Installation

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   cd cricks-cricket-game
   ```

2. **Start the development server**

   ```bash
   # Option 1: Using Python 3
   python3 -m http.server 8000

   # Option 2: Using npm script
   npm start
   ```

3. **Open your browser**
   Navigate to `http://localhost:8000`

### 🎯 How to Play

#### Batting

- **Arrow Keys (← →)**: Choose shot direction (left, right, straight)
- **Spacebar**: Swing the bat (timing is crucial!)
- **P Key**: Activate power-up for stronger shots

#### Bowling

- **Arrow Keys (↑ ↓)**: Choose length (short ball/full ball)
- **Arrow Keys (← →)**: Choose line (wide/straight)
- **Spacebar**: Release the ball

#### Special Features

- **Boundaries**: Hit the ball to the edge for 4 runs, over the boundary for 6 runs
- **Power-ups**: Temporary boosts for better performance
- **Wickets**: Get bowled, caught, or run out to lose a wicket
- **Overs**: Each over consists of 6 balls

## 🛠️ Technical Details

### Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript ES6
- **Game Engine**: Phaser.js 3.70.0
- **Graphics**: HTML5 Canvas
- **Physics**: Arcade Physics (via Phaser)

### Project Structure

```
cricks-game/
├── index.html              # Main HTML file
├── package.json            # Project configuration
├── src/
│   ├── main.js            # Game initialization and configuration
│   └── scenes/
│       ├── MainMenu.js    # Title screen and navigation
│       ├── HowToPlay.js   # Game instructions
│       ├── MatchSetup.js  # Match configuration
│       ├── GameScene.js   # Main gameplay scene
│       └── GameOver.js    # Results and replay options
└── README.md              # This file
```

### Game Architecture

- **Scene Management**: Modular scene system for different game states
- **Physics Engine**: Real-time ball physics and collision detection
- **State Management**: Global game state tracking scores, settings
- **AI System**: Intelligent computer opponents with difficulty scaling
- **Animation System**: Smooth visual feedback and transitions

## 🎮 Controls Reference

| Action    | Key     | Description                         |
| --------- | ------- | ----------------------------------- |
| Move Bat  | ← →     | Choose shot direction while batting |
| Swing Bat | Space   | Time your shot perfectly            |
| Bowl Ball | Space   | Release the ball while bowling      |
| Aim Bowl  | ↑ ↓ ← → | Choose line and length              |
| Power-up  | P       | Activate temporary boost            |
| Pause     | ESC     | Pause game (return to menu)         |

## 🏅 Game Rules

### Cricket Basics

- Each team gets to bat for a set number of overs
- Score runs by hitting the ball and running between wickets
- Lose wickets by getting bowled, caught, LBW, or run out
- Team with the most runs after both innings wins

### Scoring

- **Single (1 run)**: Hit and run once
- **Boundary (4 runs)**: Ball reaches the edge after bouncing
- **Six (6 runs)**: Ball goes over the boundary without bouncing
- **Extras**: Wide balls and no-balls give bonus runs

### Winning Conditions

- Highest score after both teams complete their innings
- All wickets taken before overs are completed
- Target score achieved in second innings

## 🔧 Development

### Running Locally

```bash
# Install dependencies (optional - game uses CDN)
npm install

# Start development server
npm run dev

# Alternative using Python
python3 -m http.server 8080
```

### Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🎨 Customization

The game is designed to be easily customizable:

- **Graphics**: Replace placeholder graphics in the `createAssets()` method
- **Sounds**: Add audio files and update the preload sections
- **Difficulty**: Modify AI behavior in `GameScene.js`
- **Rules**: Adjust scoring and game mechanics as needed

## 🐛 Troubleshooting

### Common Issues

1. **Game doesn't load**

   - Ensure you're running a local server (not opening HTML directly)
   - Check browser console for JavaScript errors

2. **Controls not working**

   - Click on the game area to focus
   - Ensure browser supports ES6 modules

3. **Graphics missing**
   - Game uses procedurally generated graphics as placeholders
   - All assets are created dynamically in code

## 📝 License

This project is licensed under the MIT License - see the package.json file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🎉 Acknowledgments

- Built with [Phaser.js](https://phaser.io/) - Amazing HTML5 game framework
- Inspired by classic cricket games and modern web technologies
- Thanks to the open-source gaming community

---

**Enjoy playing Cricks! 🏏**

For questions or support, please open an issue in the repository.
