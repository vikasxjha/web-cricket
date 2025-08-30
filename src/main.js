import MainMenu from "./scenes/MainMenu.js";
import HowToPlay from "./scenes/HowToPlay.js";
import MatchSetup from "./scenes/MatchSetup.js";
import GameScene from "./scenes/GameScene.js";
import GameOver from "./scenes/GameOver.js";

// Check if Phaser is available
if (typeof Phaser === "undefined") {
  console.error(
    "Phaser.js is not loaded. Please check your internet connection."
  );
  document.body.innerHTML =
    '<div style="color: white; text-align: center; margin-top: 200px; font-family: Arial;"><h1>🏏 CRICKS</h1><p>Loading game engine...</p><p>Please check your internet connection and refresh the page.</p></div>';
  throw new Error("Phaser.js not loaded");
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: "game-container",
  backgroundColor: "#2a5298",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 0 },
      debug: false,
    },
  },
  scene: [MainMenu, HowToPlay, MatchSetup, GameScene, GameOver],
};

// Global game state
window.GameState = {
  playerTeam: "Your Team",
  opponentTeam: "AI Team",
  difficulty: "medium",
  overs: 5,
  currentInnings: 1,
  playerScore: { runs: 0, wickets: 0, overs: 0, balls: 0 },
  opponentScore: { runs: 0, wickets: 0, overs: 0, balls: 0 },
  gameMode: "single", // single or multiplayer
  isPlayerBatting: true,
};

const game = new Phaser.Game(config);
