export default class HowToPlay extends Phaser.Scene {
  constructor() {
    super("HowToPlay");
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0x1e3c72);

    // Title
    this.add
      .text(400, 50, "🏏 HOW TO PLAY", {
        fontSize: "42px",
        fill: "#ffaa00",
        fontWeight: "bold",
      })
      .setOrigin(0.5);

    // Rules text
    const rulesText = `
CRICKET BASICS:
• Score runs by hitting the ball and running between wickets
• Get out if bowled, caught, run out, or LBW
• Each team bats for a set number of overs
• Team with most runs wins!

BATTING CONTROLS:
• ← → Arrow Keys: Choose shot direction
• Spacebar: Swing bat (timing is key!)
• Hit the ball in different directions for runs

BOWLING CONTROLS:
• ↑ ↓ Arrow Keys: Choose length (short/full)
• ← → Arrow Keys: Choose line (wide/straight)
• Spacebar: Release the ball

FIELDING:
• Mostly automated
• Quick Spacebar presses for catches/run-outs

SPECIAL FEATURES:
• Power-ups: Super shots and swing boosts
• Special moves: Yorkers, cover drives, pull shots
• Difficulty levels: Easy, Medium, Hard
• Local multiplayer support
    `;

    this.add.text(50, 120, rulesText, {
      fontSize: "18px",
      fill: "#ffffff",
      lineSpacing: 5,
      wordWrap: { width: 700 },
    });

    // Back button
    const backButton = this.add
      .text(400, 530, "← BACK TO MENU", {
        fontSize: "24px",
        fill: "#ffffff",
        backgroundColor: "#ff6600",
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive()
      .on("pointerdown", () => this.scene.start("MainMenu"))
      .on("pointerover", () => backButton.setScale(1.1))
      .on("pointerout", () => backButton.setScale(1));

    // Keyboard control
    this.input.keyboard.on("keydown-ESC", () => {
      this.scene.start("MainMenu");
    });
  }
}
