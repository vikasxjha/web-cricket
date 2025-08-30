export default class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");
    this.ballSpeed = 200;
    this.batTiming = false;
    this.powerUpActive = false;
    this.powerUpTimer = 0;
    this.ballInPlay = false;
    this.currentBall = null;
    this.gamePhase = "batting"; // batting, bowling, fielding
  }

  preload() {
    // Create simple colored shapes as placeholders for game assets
    this.createAssets();
  }

  createAssets() {
    // Create simple graphics for game elements
    const graphics = this.add.graphics();

    // Ball
    graphics.fillStyle(0xff0000);
    graphics.fillCircle(10, 10, 10);
    graphics.generateTexture("ball", 20, 20);

    // Bat
    graphics.clear();
    graphics.fillStyle(0x8b4513);
    graphics.fillRect(0, 0, 15, 80);
    graphics.generateTexture("bat", 15, 80);

    // Wickets
    graphics.clear();
    graphics.fillStyle(0xffffff);
    graphics.fillRect(0, 0, 5, 60);
    graphics.fillRect(10, 0, 5, 60);
    graphics.fillRect(20, 0, 5, 60);
    graphics.fillRect(0, 0, 25, 5);
    graphics.fillRect(0, 5, 25, 5);
    graphics.generateTexture("wickets", 25, 60);

    // Player
    graphics.clear();
    graphics.fillStyle(0x0066ff);
    graphics.fillRect(0, 0, 20, 40);
    graphics.generateTexture("player", 20, 40);

    graphics.destroy();
  }

  create() {
    // Background (cricket field)
    this.add.rectangle(400, 300, 800, 600, 0x228b22); // Green field

    // Pitch
    this.add.rectangle(400, 300, 100, 400, 0xdeb887); // Sandy pitch

    // Setup game elements based on current phase
    this.setupGameElements();

    // UI Elements
    this.createUI();

    // Controls
    this.setupControls();

    // Start the game phase
    this.startCurrentPhase();
  }

  setupGameElements() {
    // Wickets
    this.wickets = this.physics.add.sprite(400, 450, "wickets");
    this.wickets.setImmovable(true);

    // Bat/Player
    this.player = this.physics.add.sprite(
      400,
      400,
      window.GameState.isPlayerBatting ? "bat" : "player"
    );
    this.player.setCollideWorldBounds(true);

    // Ball group for physics
    this.balls = this.physics.add.group();
  }

  createUI() {
    // Scoreboard
    this.scoreText = this.add.text(20, 20, this.getScoreText(), {
      fontSize: "20px",
      fill: "#ffffff",
      backgroundColor: "rgba(0,0,0,0.7)",
      padding: { x: 10, y: 5 },
    });

    // Instructions
    this.instructionText = this.add
      .text(400, 550, this.getInstructionText(), {
        fontSize: "18px",
        fill: "#ffffff",
        backgroundColor: "rgba(0,0,0,0.7)",
        padding: { x: 10, y: 5 },
      })
      .setOrigin(0.5);

    // Power-up indicator
    this.powerUpText = this.add.text(600, 20, "", {
      fontSize: "18px",
      fill: "#ffaa00",
      backgroundColor: "rgba(0,0,0,0.7)",
      padding: { x: 10, y: 5 },
    });

    // Current phase indicator
    this.phaseText = this.add
      .text(400, 20, this.getPhaseText(), {
        fontSize: "24px",
        fill: "#ffaa00",
        fontWeight: "bold",
      })
      .setOrigin(0.5);
  }

  setupControls() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.spaceKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );
    this.escKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ESC
    );

    // ESC to pause/menu
    this.escKey.on("down", () => {
      this.scene.pause();
      this.scene.launch("GameOver"); // Reuse GameOver scene as pause menu
    });
  }

  startCurrentPhase() {
    if (window.GameState.isPlayerBatting) {
      this.gamePhase = "batting";
      this.startBattingPhase();
    } else {
      this.gamePhase = "bowling";
      this.startBowlingPhase();
    }
  }

  startBattingPhase() {
    // AI bowls to player
    this.time.delayedCall(2000, () => {
      this.bowlBall();
    });
  }

  startBowlingPhase() {
    // Player bowls to AI
    this.waitingForBowl = true;
    this.instructionText.setText("Use arrow keys to aim, SPACE to bowl!");
  }

  bowlBall() {
    if (this.ballInPlay) return;

    this.ballInPlay = true;

    // Create ball
    const ball = this.physics.add.sprite(400, 100, "ball");
    this.balls.add(ball);
    this.currentBall = ball;

    // Set ball physics based on difficulty and phase
    const difficulty = window.GameState.difficulty;
    let speed = this.ballSpeed;

    if (difficulty === "easy") speed *= 0.7;
    else if (difficulty === "hard") speed *= 1.3;

    // Random variation for AI bowling
    const variation = Phaser.Math.Between(-50, 50);
    ball.setVelocity(variation, speed);

    // Ball collision with bat
    this.physics.add.overlap(ball, this.player, () => {
      if (this.batTiming && window.GameState.isPlayerBatting) {
        this.hitBall(ball);
      }
    });

    // Ball collision with wickets
    this.physics.add.overlap(ball, this.wickets, () => {
      this.ballHitsWickets(ball);
    });

    // Ball goes off screen
    ball.setCollideWorldBounds(true);
    ball.body.onWorldBounds = true;
    ball.body.world.on("worldbounds", () => {
      this.ballOffScreen(ball);
    });
  }

  hitBall(ball) {
    if (!this.batTiming) return;

    this.batTiming = false;

    // Calculate hit direction based on input
    let hitDirection = 0; // Straight
    if (this.cursors.left.isDown) hitDirection = -1; // Left
    else if (this.cursors.right.isDown) hitDirection = 1; // Right

    // Apply hit force
    const hitForce = this.powerUpActive ? 600 : 400;
    const angle = -60 + hitDirection * 30; // Hit upward with direction

    ball.setVelocity(
      Math.sin((angle * Math.PI) / 180) * hitForce,
      Math.cos((angle * Math.PI) / 180) * -hitForce
    );

    // Calculate runs based on hit quality
    const runs = this.calculateRuns(hitDirection, this.powerUpActive);
    this.addRuns(runs);

    // Visual feedback
    this.showRunsAnimation(runs);

    // Check for boundaries
    if (runs >= 4) {
      this.showBoundaryAnimation(runs);
    }
  }

  calculateRuns(direction, isPowerHit) {
    const baseRuns = Phaser.Math.Between(1, 3);
    let multiplier = 1;

    if (isPowerHit) multiplier = 2;
    if (Math.abs(direction) === 1) multiplier += 0.5; // Bonus for directional hits

    const finalRuns = Math.floor(baseRuns * multiplier);

    // Check for boundaries
    if (finalRuns >= 6 || (isPowerHit && finalRuns >= 4)) {
      return finalRuns >= 8 ? 6 : 4; // Six or Four
    }

    return Math.min(finalRuns, 3);
  }

  addRuns(runs) {
    if (window.GameState.isPlayerBatting) {
      window.GameState.playerScore.runs += runs;
    } else {
      window.GameState.opponentScore.runs += runs;
    }

    this.updateScore();
  }

  ballHitsWickets(ball) {
    // Wicket fallen!
    this.addWicket();
    this.showWicketAnimation();
    this.ballInPlay = false;
    ball.destroy();

    // Check if innings over
    if (this.isInningsOver()) {
      this.endInnings();
    } else {
      this.nextBall();
    }
  }

  addWicket() {
    if (window.GameState.isPlayerBatting) {
      window.GameState.playerScore.wickets++;
    } else {
      window.GameState.opponentScore.wickets++;
    }

    this.updateScore();
  }

  ballOffScreen(ball) {
    this.ballInPlay = false;
    ball.destroy();
    this.nextBall();
  }

  nextBall() {
    // Increment ball count
    if (window.GameState.isPlayerBatting) {
      window.GameState.playerScore.balls++;
      if (window.GameState.playerScore.balls >= 6) {
        window.GameState.playerScore.overs++;
        window.GameState.playerScore.balls = 0;
      }
    } else {
      window.GameState.opponentScore.balls++;
      if (window.GameState.opponentScore.balls >= 6) {
        window.GameState.opponentScore.overs++;
        window.GameState.opponentScore.balls = 0;
      }
    }

    this.updateScore();

    // Check if innings over
    if (this.isInningsOver()) {
      this.endInnings();
    } else {
      // Continue with next ball
      this.time.delayedCall(2000, () => {
        if (window.GameState.isPlayerBatting) {
          this.bowlBall();
        } else {
          this.startBowlingPhase();
        }
      });
    }
  }

  isInningsOver() {
    const currentScore = window.GameState.isPlayerBatting
      ? window.GameState.playerScore
      : window.GameState.opponentScore;

    return (
      currentScore.wickets >= 10 || currentScore.overs >= window.GameState.overs
    );
  }

  endInnings() {
    if (window.GameState.currentInnings === 1) {
      // Switch innings
      window.GameState.currentInnings = 2;
      window.GameState.isPlayerBatting = !window.GameState.isPlayerBatting;

      // Show innings break
      this.showInningsBreak();
    } else {
      // Match over
      this.scene.start("GameOver");
    }
  }

  showInningsBreak() {
    const breakText = this.add
      .text(400, 300, "INNINGS BREAK", {
        fontSize: "36px",
        fill: "#ffaa00",
        fontWeight: "bold",
        backgroundColor: "rgba(0,0,0,0.8)",
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5);

    this.time.delayedCall(3000, () => {
      breakText.destroy();
      this.scene.restart();
    });
  }

  update() {
    // Handle controls
    this.handleControls();

    // Update power-up timer
    if (this.powerUpActive) {
      this.powerUpTimer -= this.game.loop.delta;
      if (this.powerUpTimer <= 0) {
        this.powerUpActive = false;
        this.powerUpText.setText("");
      } else {
        this.powerUpText.setText(
          `Power-up: ${Math.ceil(this.powerUpTimer / 1000)}s`
        );
      }
    }

    // Update UI
    this.updateUI();
  }

  handleControls() {
    // Player movement (batting)
    if (window.GameState.isPlayerBatting && this.gamePhase === "batting") {
      if (this.cursors.left.isDown) {
        this.player.x = Math.max(this.player.x - 2, 350);
      } else if (this.cursors.right.isDown) {
        this.player.x = Math.min(this.player.x + 2, 450);
      }

      // Bat timing
      if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
        this.batTiming = true;
        this.time.delayedCall(200, () => {
          this.batTiming = false;
        });
      }
    }

    // Bowling controls
    if (
      !window.GameState.isPlayerBatting &&
      this.gamePhase === "bowling" &&
      this.waitingForBowl
    ) {
      if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
        this.waitingForBowl = false;
        this.bowlBall();
      }
    }

    // Power-up activation (P key)
    const pKey = this.input.keyboard.addKey("P");
    if (Phaser.Input.Keyboard.JustDown(pKey) && !this.powerUpActive) {
      this.activatePowerUp();
    }
  }

  activatePowerUp() {
    this.powerUpActive = true;
    this.powerUpTimer = 5000; // 5 seconds
    this.powerUpText.setText("Power-up Active!");
  }

  updateUI() {
    this.scoreText.setText(this.getScoreText());
    this.instructionText.setText(this.getInstructionText());
    this.phaseText.setText(this.getPhaseText());
  }

  updateScore() {
    this.scoreText.setText(this.getScoreText());
  }

  getScoreText() {
    const playerScore = window.GameState.playerScore;
    const opponentScore = window.GameState.opponentScore;

    return (
      `Your Team: ${playerScore.runs}/${playerScore.wickets} (${playerScore.overs}.${playerScore.balls})\n` +
      `${window.GameState.opponentTeam}: ${opponentScore.runs}/${opponentScore.wickets} (${opponentScore.overs}.${opponentScore.balls})`
    );
  }

  getInstructionText() {
    if (window.GameState.isPlayerBatting) {
      return "Batting: Arrow keys to aim, SPACE to swing | P for Power-up";
    } else {
      return "Bowling: Arrow keys to aim, SPACE to bowl";
    }
  }

  getPhaseText() {
    const innings = window.GameState.currentInnings;
    const batting = window.GameState.isPlayerBatting
      ? "Your Team Batting"
      : `${window.GameState.opponentTeam} Batting`;
    return `Innings ${innings} - ${batting}`;
  }

  showRunsAnimation(runs) {
    const runsText = this.add
      .text(400, 200, `+${runs} RUNS!`, {
        fontSize: "32px",
        fill: "#00ff00",
        fontWeight: "bold",
      })
      .setOrigin(0.5);

    this.tweens.add({
      targets: runsText,
      y: 150,
      alpha: 0,
      duration: 1500,
      onComplete: () => runsText.destroy(),
    });
  }

  showBoundaryAnimation(runs) {
    const boundaryText = runs === 6 ? "SIX!" : "FOUR!";
    const text = this.add
      .text(400, 250, boundaryText, {
        fontSize: "48px",
        fill: runs === 6 ? "#ff0000" : "#ffaa00",
        fontWeight: "bold",
        stroke: "#000000",
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    this.tweens.add({
      targets: text,
      scaleX: 1.5,
      scaleY: 1.5,
      alpha: 0,
      duration: 2000,
      onComplete: () => text.destroy(),
    });
  }

  showWicketAnimation() {
    const wicketText = this.add
      .text(400, 200, "WICKET!", {
        fontSize: "48px",
        fill: "#ff0000",
        fontWeight: "bold",
        stroke: "#ffffff",
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    this.tweens.add({
      targets: wicketText,
      scaleX: 1.5,
      scaleY: 1.5,
      alpha: 0,
      duration: 2000,
      onComplete: () => wicketText.destroy(),
    });
  }
}
