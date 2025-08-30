export default class MainMenu extends Phaser.Scene {
  constructor() {
    super("MainMenu");
  }

  preload() {
    // Create simple colored rectangles as placeholders
    this.load.image(
      "logo",
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
    );
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0x1e3c72);

    // Title
    this.add
      .text(400, 150, "🏏 CRICKS", {
        fontSize: "64px",
        fill: "#ffaa00",
        fontWeight: "bold",
        stroke: "#ffffff",
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    // Tagline
    this.add
      .text(400, 220, "The Ultimate Web Cricket Experience", {
        fontSize: "24px",
        fill: "#ffffff",
        fontStyle: "italic",
      })
      .setOrigin(0.5);

    // Menu buttons
    const buttonStyle = {
      fontSize: "28px",
      fill: "#ffffff",
      backgroundColor: "#ff6600",
      padding: { x: 20, y: 10 },
      borderRadius: 10,
    };

    // Play button
    const playButton = this.add
      .text(400, 320, "▶ PLAY", buttonStyle)
      .setOrigin(0.5)
      .setInteractive()
      .on("pointerdown", () => this.scene.start("MatchSetup"))
      .on("pointerover", () => playButton.setScale(1.1))
      .on("pointerout", () => playButton.setScale(1));

    // How to Play button
    const howToPlayButton = this.add
      .text(400, 390, "📖 HOW TO PLAY", buttonStyle)
      .setOrigin(0.5)
      .setInteractive()
      .on("pointerdown", () => this.scene.start("HowToPlay"))
      .on("pointerover", () => howToPlayButton.setScale(1.1))
      .on("pointerout", () => howToPlayButton.setScale(1));

    // Quick Match button
    const quickMatchButton = this.add
      .text(400, 460, "⚡ QUICK MATCH", buttonStyle)
      .setOrigin(0.5)
      .setInteractive()
      .on("pointerdown", () => {
        // Set default quick match settings
        window.GameState.difficulty = "medium";
        window.GameState.overs = 3;
        window.GameState.gameMode = "single";
        this.scene.start("GameScene");
      })
      .on("pointerover", () => quickMatchButton.setScale(1.1))
      .on("pointerout", () => quickMatchButton.setScale(1));

    // Credits
    this.add
      .text(400, 550, "Use Arrow Keys & Spacebar | Made with Phaser.js", {
        fontSize: "16px",
        fill: "#cccccc",
      })
      .setOrigin(0.5);

    // Keyboard controls
    this.input.keyboard.on("keydown-SPACE", () => {
      this.scene.start("MatchSetup");
    });
  }
}
