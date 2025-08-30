export default class MatchSetup extends Phaser.Scene {
  constructor() {
    super("MatchSetup");
    this.selectedDifficulty = "medium";
    this.selectedOvers = 5;
    this.selectedMode = "single";
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0x1e3c72);

    // Title
    this.add
      .text(400, 50, "⚙️ MATCH SETUP", {
        fontSize: "42px",
        fill: "#ffaa00",
        fontWeight: "bold",
      })
      .setOrigin(0.5);

    // Game Mode Selection
    this.add.text(150, 130, "Game Mode:", {
      fontSize: "24px",
      fill: "#ffffff",
      fontWeight: "bold",
    });

    this.modeButtons = {};
    const modes = [
      { key: "single", label: "vs AI", x: 150 },
      { key: "multiplayer", label: "Local 2P", x: 280 },
    ];

    modes.forEach((mode) => {
      this.modeButtons[mode.key] = this.add
        .text(mode.x, 170, mode.label, {
          fontSize: "20px",
          fill: "#ffffff",
          backgroundColor:
            mode.key === this.selectedMode ? "#ff6600" : "#555555",
          padding: { x: 15, y: 8 },
        })
        .setInteractive()
        .on("pointerdown", () => this.selectMode(mode.key));
    });

    // Difficulty Selection
    this.add.text(150, 230, "Difficulty:", {
      fontSize: "24px",
      fill: "#ffffff",
      fontWeight: "bold",
    });

    this.difficultyButtons = {};
    const difficulties = [
      { key: "easy", label: "Easy", x: 150 },
      { key: "medium", label: "Medium", x: 240 },
      { key: "hard", label: "Hard", x: 350 },
    ];

    difficulties.forEach((diff) => {
      this.difficultyButtons[diff.key] = this.add
        .text(diff.x, 270, diff.label, {
          fontSize: "20px",
          fill: "#ffffff",
          backgroundColor:
            diff.key === this.selectedDifficulty ? "#ff6600" : "#555555",
          padding: { x: 15, y: 8 },
        })
        .setInteractive()
        .on("pointerdown", () => this.selectDifficulty(diff.key));
    });

    // Overs Selection
    this.add.text(150, 330, "Overs per Innings:", {
      fontSize: "24px",
      fill: "#ffffff",
      fontWeight: "bold",
    });

    this.oversButtons = {};
    const oversOptions = [3, 5, 10, 20];

    oversOptions.forEach((overs, index) => {
      this.oversButtons[overs] = this.add
        .text(150 + index * 80, 370, overs.toString(), {
          fontSize: "20px",
          fill: "#ffffff",
          backgroundColor: overs === this.selectedOvers ? "#ff6600" : "#555555",
          padding: { x: 15, y: 8 },
        })
        .setInteractive()
        .on("pointerdown", () => this.selectOvers(overs));
    });

    // Team Name Inputs (visual only - using default names)
    this.add.text(150, 430, "Teams: Your Team vs AI Team", {
      fontSize: "20px",
      fill: "#cccccc",
    });

    // Start Game Button
    const startButton = this.add
      .text(400, 500, "🏏 START MATCH", {
        fontSize: "28px",
        fill: "#ffffff",
        backgroundColor: "#00aa00",
        padding: { x: 25, y: 12 },
        fontWeight: "bold",
      })
      .setOrigin(0.5)
      .setInteractive()
      .on("pointerdown", () => this.startGame())
      .on("pointerover", () => startButton.setScale(1.1))
      .on("pointerout", () => startButton.setScale(1));

    // Back Button
    const backButton = this.add
      .text(100, 550, "← BACK", {
        fontSize: "20px",
        fill: "#ffffff",
        backgroundColor: "#777777",
        padding: { x: 15, y: 8 },
      })
      .setInteractive()
      .on("pointerdown", () => this.scene.start("MainMenu"));

    // Keyboard controls
    this.input.keyboard.on("keydown-ENTER", () => this.startGame());
    this.input.keyboard.on("keydown-ESC", () => this.scene.start("MainMenu"));
  }

  selectMode(mode) {
    this.selectedMode = mode;
    Object.keys(this.modeButtons).forEach((key) => {
      this.modeButtons[key].setStyle({
        backgroundColor: key === mode ? "#ff6600" : "#555555",
      });
    });
  }

  selectDifficulty(difficulty) {
    this.selectedDifficulty = difficulty;
    Object.keys(this.difficultyButtons).forEach((key) => {
      this.difficultyButtons[key].setStyle({
        backgroundColor: key === difficulty ? "#ff6600" : "#555555",
      });
    });
  }

  selectOvers(overs) {
    this.selectedOvers = overs;
    Object.keys(this.oversButtons).forEach((key) => {
      this.oversButtons[key].setStyle({
        backgroundColor: parseInt(key) === overs ? "#ff6600" : "#555555",
      });
    });
  }

  startGame() {
    // Update global game state
    window.GameState.difficulty = this.selectedDifficulty;
    window.GameState.overs = this.selectedOvers;
    window.GameState.gameMode = this.selectedMode;
    window.GameState.currentInnings = 1;
    window.GameState.isPlayerBatting = true;
    window.GameState.playerScore = { runs: 0, wickets: 0, overs: 0, balls: 0 };
    window.GameState.opponentScore = {
      runs: 0,
      wickets: 0,
      overs: 0,
      balls: 0,
    };

    this.scene.start("GameScene");
  }
}
