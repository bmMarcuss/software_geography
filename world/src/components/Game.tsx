import { useState } from "react";
import { ClassicGame } from "./Classic";
import { Conquest } from "./Conquest";

type GameType = "classic" | "conquest";

export function Game() {
  const [gameType, setGameType] = useState<GameType | null>(null);

  if (gameType === "classic") {
    return <ClassicGame onExit={() => setGameType(null)} />;
  }
  if (gameType === "conquest") {
    return <Conquest onExit={() => setGameType(null)} />;
  }

  return (
    <div className="game-setup">
      <div className="setup-card game-picker-card">
        <h1>Choose your game</h1>
        <p className="setup-subtitle">
          Two ways to play with the same 190 software-concept map.
        </p>

        <div className="game-picker-grid">
          <button
            className="game-picker-tile"
            onClick={() => setGameType("classic")}
          >
            <span className="game-picker-badge">Classic</span>
            <span className="game-picker-title">Race the clock</span>
            <span className="game-picker-desc">
              A concept is shown — click the country on the map. Solo, timed,
              score-based. Best for quick recall drills.
            </span>
          </button>

          <button
            className="game-picker-tile"
            onClick={() => setGameType("conquest")}
          >
            <span className="game-picker-badge game-picker-badge-alt">
              Conquest
            </span>
            <span className="game-picker-title">Risk-style territory war</span>
            <span className="game-picker-desc">
              Turn-based world domination against AI opponents. Each battle is
              decided by multiple-choice questions about the defending country's
              concept — more correct answers, more dice, better odds.
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
