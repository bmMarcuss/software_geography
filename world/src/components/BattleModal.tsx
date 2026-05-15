import { useEffect, useState } from "react";
import type { MCQuestion } from "../data/questions";
import type { Concept } from "../types";

export interface BattlePlayer {
  id: number;
  name: string;
  color: string;
  isHuman: boolean;
}

interface BattleModalProps {
  attacker: BattlePlayer;
  defender: BattlePlayer;
  defendingConcept: Concept;
  questions: MCQuestion[];
  humanRole: "attacker" | "defender" | null;
  // Random correct counts for non-human sides
  attackerRandomCorrect: number;
  defenderRandomCorrect: number;
  onResolve: (result: {
    attackerCorrect: number;
    defenderCorrect: number;
    attackerDice: number[];
    defenderDice: number[];
    attackerScore: number;
    defenderScore: number;
    winner: "attacker" | "defender";
  }) => void;
}

function rollDice(n: number): number[] {
  return Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 6));
}

export function BattleModal({
  attacker,
  defender,
  defendingConcept,
  questions,
  humanRole,
  attackerRandomCorrect,
  defenderRandomCorrect,
  onResolve,
}: BattleModalProps) {
  const [qIdx, setQIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [humanCorrect, setHumanCorrect] = useState(0);

  const finishedAnswering = humanRole === null || qIdx >= questions.length;
  const [resolution, setResolution] = useState<{
    attackerCorrect: number;
    defenderCorrect: number;
    attackerDice: number[];
    defenderDice: number[];
    attackerScore: number;
    defenderScore: number;
    winner: "attacker" | "defender";
  } | null>(null);

  useEffect(() => {
    if (!finishedAnswering || resolution) return;
    const attackerCorrect =
      humanRole === "attacker" ? humanCorrect : attackerRandomCorrect;
    const defenderCorrect =
      humanRole === "defender" ? humanCorrect : defenderRandomCorrect;
    const attackerDice = rollDice(Math.max(1, attackerCorrect));
    const defenderDice = rollDice(Math.max(1, defenderCorrect));
    const attackerScore =
      attackerCorrect * 2 + attackerDice.reduce((s, d) => s + d, 0);
    const defenderScore =
      defenderCorrect * 2 + defenderDice.reduce((s, d) => s + d, 0);
    const winner: "attacker" | "defender" =
      attackerScore > defenderScore ? "attacker" : "defender";
    setResolution({
      attackerCorrect,
      defenderCorrect,
      attackerDice,
      defenderDice,
      attackerScore,
      defenderScore,
      winner,
    });
  }, [
    finishedAnswering,
    resolution,
    humanRole,
    humanCorrect,
    attackerRandomCorrect,
    defenderRandomCorrect,
  ]);

  const handlePick = (idx: number) => {
    if (revealed || finishedAnswering) return;
    setChosen(idx);
    setRevealed(true);
    const q = questions[qIdx];
    if (idx === q.correct) setHumanCorrect((c) => c + 1);
  };

  const handleNext = () => {
    setQIdx((i) => i + 1);
    setChosen(null);
    setRevealed(false);
  };

  useEffect(() => {
    if (humanRole === null && resolution) {
      const t = setTimeout(() => onResolve(resolution), 1600);
      return () => clearTimeout(t);
    }
  }, [humanRole, resolution, onResolve]);

  if (resolution) {
    return (
      <div className="battle-overlay">
        <div className="battle-card battle-resolution">
          <header className="battle-header">
            <div className="battle-side">
              <span className="battle-color" style={{ background: attacker.color }} />
              <span className="battle-name">{attacker.name}</span>
              <span className="battle-role">attacker</span>
            </div>
            <div className="battle-vs">vs</div>
            <div className="battle-side">
              <span className="battle-color" style={{ background: defender.color }} />
              <span className="battle-name">{defender.name}</span>
              <span className="battle-role">defender</span>
            </div>
          </header>

          <div className="battle-resolution-body">
            <div className="battle-row">
              <span className="battle-label">Correct answers</span>
              <span className="battle-correct">
                {resolution.attackerCorrect} <span className="muted">vs</span>{" "}
                {resolution.defenderCorrect}
              </span>
            </div>
            <div className="battle-dice-row">
              <div className="battle-dice">
                {resolution.attackerDice.map((d, i) => (
                  <span key={i} className="die">{d}</span>
                ))}
              </div>
              <div className="battle-dice">
                {resolution.defenderDice.map((d, i) => (
                  <span key={i} className="die">{d}</span>
                ))}
              </div>
            </div>
            <div className="battle-row">
              <span className="battle-label">Score</span>
              <span className="battle-score">
                {resolution.attackerScore} <span className="muted">vs</span>{" "}
                {resolution.defenderScore}
              </span>
            </div>

            <div
              className={`battle-outcome battle-outcome-${resolution.winner}`}
            >
              <strong>
                {resolution.winner === "attacker"
                  ? attacker.name
                  : defender.name}
              </strong>{" "}
              {resolution.winner === "attacker"
                ? attacker.isHuman
                  ? "take the territory"
                  : "takes the territory"
                : defender.isHuman
                  ? "hold the territory"
                  : "holds the territory"}
            </div>
          </div>

          <div className="battle-actions">
            <button
              className="primary-btn"
              onClick={() => onResolve(resolution)}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!humanRole || finishedAnswering) {
    return (
      <div className="battle-overlay">
        <div className="battle-card battle-auto">
          <p>Resolving battle…</p>
        </div>
      </div>
    );
  }

  const q = questions[qIdx];

  return (
    <div className="battle-overlay">
      <div className="battle-card">
        <header className="battle-header">
          <div className="battle-side">
            <span className="battle-color" style={{ background: attacker.color }} />
            <span className="battle-name">{attacker.name}</span>
            <span className="battle-role">attacker</span>
          </div>
          <div className="battle-vs">vs</div>
          <div className="battle-side">
            <span className="battle-color" style={{ background: defender.color }} />
            <span className="battle-name">{defender.name}</span>
            <span className="battle-role">defender</span>
          </div>
        </header>

        <div className="battle-subtitle">
          {humanRole === "attacker" ? "Attacking" : "Defending"}{" "}
          <strong>{defendingConcept.country}</strong> —{" "}
          <em>{defendingConcept.concept}</em>
        </div>

        <div className="battle-progress">
          <span>
            Question {qIdx + 1} / {questions.length}
          </span>
          <span className="battle-correct-count">
            {humanCorrect} correct
          </span>
        </div>

        <div className="battle-question">{q.q}</div>

        <div className="battle-options">
          {q.a.map((opt, i) => {
            const isCorrect = i === q.correct;
            const isChosen = chosen === i;
            const classes = ["battle-option"];
            if (revealed && isCorrect) classes.push("battle-option-correct");
            if (revealed && isChosen && !isCorrect)
              classes.push("battle-option-wrong");
            if (revealed) classes.push("battle-option-revealed");
            return (
              <button
                key={i}
                className={classes.join(" ")}
                onClick={() => handlePick(i)}
                disabled={revealed}
              >
                <span className="battle-option-letter">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="battle-option-text">{opt}</span>
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="battle-next">
            <button className="primary-btn" onClick={handleNext}>
              {qIdx + 1 < questions.length ? "Next question" : "Roll dice"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
