export default class GameOver extends Phaser.Scene {
  constructor() {
    super("GameOver");
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0x1e3c72);

    // Determine winner
    const playerRuns = window.GameState.playerScore.runs;
    const opponentRuns = window.GameState.opponentScore.runs;

    let resultText, resultColor;
    if (playerRuns > opponentRuns) {
      resultText = "🏆 YOU WIN!";
      resultColor = "#00ff00";
    } else if (opponentRuns > playerRuns) {
      resultText = "😔 YOU LOSE!";
      resultColor = "#ff0000";
    } else {
      resultText = "🤝 IT'S A TIE!";
      resultColor = "#ffaa00";
    }

    // Result title
    this.add
      .text(400, 120, resultText, {
        fontSize: "48px",
        fill: resultColor,
        fontWeight: "bold",
        stroke: "#ffffff",
        strokeThickness: 2,
      })
      .setOrigin(0.5);

    // Match summary
    const summaryText = `
MATCH SUMMARY

Your Team: ${playerRuns}/${window.GameState.playerScore.wickets} 
(${window.GameState.playerScore.overs}.${
      window.GameState.playerScore.balls
    } overs)

${window.GameState.opponentTeam}: ${opponentRuns}/${
      window.GameState.opponentScore.wickets
    }
(${window.GameState.opponentScore.overs}.${
      window.GameState.opponentScore.balls
    } overs)

Margin: ${Math.abs(playerRuns - opponentRuns)} runs
Difficulty: ${window.GameState.difficulty.toUpperCase()}
Match Length: ${window.GameState.overs} overs per innings
    `;

    this.add
      .text(400, 280, summaryText, {
        fontSize: "18px",
        fill: "#ffffff",
        align: "center",
        lineSpacing: 5,
      })
      .setOrigin(0.5);

    // Buttons
    const buttonStyle = {
      fontSize: "24px",
      fill: "#ffffff",
      backgroundColor: "#ff6600",
      padding: { x: 20, y: 10 },
    };

    // Play Again button
    const playAgainButton = this.add
      .text(250, 480, "🔄 PLAY AGAIN", buttonStyle)
      .setOrigin(0.5)
      .setInteractive()
      .on("pointerdown", () => this.scene.start("MatchSetup"))
      .on("pointerover", () => playAgainButton.setScale(1.1))
      .on("pointerout", () => playAgainButton.setScale(1));

    // Main Menu button
    const mainMenuButton = this.add
      .text(550, 480, "🏠 MAIN MENU", buttonStyle)
      .setOrigin(0.5)
      .setInteractive()
      .on("pointerdown", () => this.scene.start("MainMenu"))
      .on("pointerover", () => mainMenuButton.setScale(1.1))
      .on("pointerout", () => mainMenuButton.setScale(1));

    // Performance stats
    this.showPerformanceStats();

    // Keyboard controls
    this.input.keyboard.on("keydown-SPACE", () => {
      this.scene.start("MatchSetup");
    });

    this.input.keyboard.on("keydown-ESC", () => {
      this.scene.start("MainMenu");
    });
  }

  showPerformanceStats() {
    const playerScore = window.GameState.playerScore;
    const opponentScore = window.GameState.opponentScore;

    // Calculate some basic stats
    const playerStrikeRate =
      playerScore.runs > 0
        ? (
            (playerScore.runs / (playerScore.overs * 6 + playerScore.balls)) *
            100
          ).toFixed(1)
        : "0.0";

    const opponentStrikeRate =
      opponentScore.runs > 0
        ? (
            (opponentScore.runs /
              (opponentScore.overs * 6 + opponentScore.balls)) *
            100
          ).toFixed(1)
        : "0.0";

    const statsText = `
PERFORMANCE STATS

Your Strike Rate: ${playerStrikeRate}
${window.GameState.opponentTeam} Strike Rate: ${opponentStrikeRate}

Highest Score: ${Math.max(playerScore.runs, opponentScore.runs)}
Total Wickets: ${playerScore.wickets + opponentScore.wickets}
    `;

    this.add
      .text(400, 540, statsText, {
        fontSize: "14px",
        fill: "#cccccc",
        align: "center",
      })
      .setOrigin(0.5);
  }
}
