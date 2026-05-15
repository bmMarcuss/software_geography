import { useEffect, useMemo, useRef, useState } from "react";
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
  attackerAiAnswers: boolean[]; // 5 booleans; ignored if humanRole === "attacker"
  defenderAiAnswers: boolean[]; // 5 booleans; ignored if humanRole === "defender"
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

type Phase = "asking" | "rolling" | "resolved";

const TICK_AI_QUESTION_MS = 700;
const HUMAN_AI_REVEAL_DELAY_MS = 400;
const DICE_REVEAL_INTERVAL_MS = 480;
const AUTO_RESOLVE_DELAY_MS = 1700;

function rollD6(): number {
  return 1 + Math.floor(Math.random() * 6);
}

function scoreOf(correctCount: number, dice: number[]): number {
  return correctCount * 2 + dice.reduce((s, d) => s + d, 0);
}

export function BattleModal({
  attacker,
  defender,
  defendingConcept,
  questions,
  humanRole,
  attackerAiAnswers,
  defenderAiAnswers,
  onResolve,
}: BattleModalProps) {
  const [phase, setPhase] = useState<Phase>("asking");
  const [qIdx, setQIdx] = useState(0);
  const [humanPick, setHumanPick] = useState<number | null>(null);
  const [humanAnswers, setHumanAnswers] = useState<boolean[]>([]);
  const [revealedQ, setRevealedQ] = useState(0); // number of question results currently visible per side
  const [diceA, setDiceA] = useState<number[]>([]);
  const [diceD, setDiceD] = useState<number[]>([]);
  const [diceDone, setDiceDone] = useState(false);
  const [autoAdvanceTick, setAutoAdvanceTick] = useState(0);

  const planned = useMemo(() => {
    const att = Array.from({ length: 5 }, (_, i) =>
      humanRole === "attacker" ? null : attackerAiAnswers[i] ?? false
    );
    const def = Array.from({ length: 5 }, (_, i) =>
      humanRole === "defender" ? null : defenderAiAnswers[i] ?? false
    );
    return { att, def };
  }, [humanRole, attackerAiAnswers, defenderAiAnswers]);

  const attackerAnswered = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => {
      if (humanRole === "attacker") return humanAnswers[i];
      return planned.att[i] ?? false;
    });
  }, [humanRole, humanAnswers, planned.att]);

  const defenderAnswered = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => {
      if (humanRole === "defender") return humanAnswers[i];
      return planned.def[i] ?? false;
    });
  }, [humanRole, humanAnswers, planned.def]);

  // AI vs AI: auto-tick through questions
  useEffect(() => {
    if (phase !== "asking" || humanRole !== null) return;
    if (qIdx >= questions.length) return;
    const t = setTimeout(() => {
      setRevealedQ(qIdx + 1);
      setAutoAdvanceTick((n) => n + 1);
    }, TICK_AI_QUESTION_MS / 2);
    return () => clearTimeout(t);
  }, [phase, humanRole, qIdx, questions.length]);

  useEffect(() => {
    if (phase !== "asking" || humanRole !== null) return;
    if (revealedQ <= qIdx) return;
    const t = setTimeout(() => {
      if (qIdx + 1 >= questions.length) {
        setPhase("rolling");
      } else {
        setQIdx((i) => i + 1);
      }
    }, TICK_AI_QUESTION_MS / 2);
    return () => clearTimeout(t);
  }, [autoAdvanceTick, phase, humanRole, revealedQ, qIdx, questions.length]);

  // Human's reveal: when human picks an option, also reveal AI's matching question result after a short delay
  const aiRevealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (aiRevealTimerRef.current) clearTimeout(aiRevealTimerRef.current);
    };
  }, []);

  const handlePick = (optionIdx: number) => {
    if (phase !== "asking") return;
    if (humanRole === null) return;
    if (humanPick !== null) return;
    setHumanPick(optionIdx);
    const correct = optionIdx === questions[qIdx].correct;
    setHumanAnswers((prev) => {
      const next = prev.slice();
      next[qIdx] = correct;
      return next;
    });
    if (aiRevealTimerRef.current) clearTimeout(aiRevealTimerRef.current);
    aiRevealTimerRef.current = setTimeout(() => {
      setRevealedQ(qIdx + 1);
    }, HUMAN_AI_REVEAL_DELAY_MS);
  };

  const handleNext = () => {
    if (phase !== "asking") return;
    if (humanPick === null) return;
    setHumanPick(null);
    if (qIdx + 1 >= questions.length) {
      // Don't auto-roll; show "Roll dice" CTA
      setQIdx(qIdx + 1);
    } else {
      setQIdx(qIdx + 1);
    }
  };

  // Rolling phase: reveal dice one at a time, alternating sides
  const rollPlanRef = useRef<{ a: number[]; d: number[] } | null>(null);
  useEffect(() => {
    if (phase !== "rolling") return;
    if (rollPlanRef.current) return; // already planned

    const aCount = Math.max(1, attackerAnswered.filter(Boolean).length);
    const dCount = Math.max(1, defenderAnswered.filter(Boolean).length);
    const plan = {
      a: Array.from({ length: aCount }, rollD6),
      d: Array.from({ length: dCount }, rollD6),
    };
    rollPlanRef.current = plan;
    setDiceA([]);
    setDiceD([]);
    setDiceDone(false);

    const sequence: Array<"a" | "d"> = [];
    const longest = Math.max(aCount, dCount);
    // Interleave: a, d, a, d, ... until one side runs out, then the rest
    for (let i = 0; i < longest; i++) {
      if (i < aCount) sequence.push("a");
      if (i < dCount) sequence.push("d");
    }

    const timers: Array<ReturnType<typeof setTimeout>> = [];
    sequence.forEach((side, i) => {
      timers.push(
        setTimeout(() => {
          if (side === "a") {
            setDiceA((prev) => [...prev, plan.a[prev.length]]);
          } else {
            setDiceD((prev) => [...prev, plan.d[prev.length]]);
          }
          if (i === sequence.length - 1) {
            setTimeout(() => setDiceDone(true), 400);
          }
        }, DICE_REVEAL_INTERVAL_MS * (i + 1))
      );
    });

    return () => {
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const resolution = useMemo(() => {
    if (!diceDone) return null;
    const aCorrect = attackerAnswered.filter(Boolean).length;
    const dCorrect = defenderAnswered.filter(Boolean).length;
    const aScore = scoreOf(aCorrect, diceA);
    const dScore = scoreOf(dCorrect, diceD);
    const winner: "attacker" | "defender" =
      aScore > dScore ? "attacker" : "defender";
    return {
      attackerCorrect: aCorrect,
      defenderCorrect: dCorrect,
      attackerDice: diceA,
      defenderDice: diceD,
      attackerScore: aScore,
      defenderScore: dScore,
      winner,
    };
  }, [diceDone, attackerAnswered, defenderAnswered, diceA, diceD]);

  useEffect(() => {
    if (phase === "rolling" && resolution) {
      setPhase("resolved");
    }
  }, [phase, resolution]);

  // Auto-resolve for AI vs AI battles
  useEffect(() => {
    if (phase !== "resolved" || !resolution) return;
    if (humanRole !== null) return;
    const t = setTimeout(() => onResolve(resolution), AUTO_RESOLVE_DELAY_MS);
    return () => clearTimeout(t);
  }, [phase, resolution, humanRole, onResolve]);

  const currentQ =
    phase === "asking" && qIdx < questions.length ? questions[qIdx] : null;
  const showQuestionOptions = currentQ && humanRole !== null;
  const showRollButton =
    phase === "asking" && qIdx >= questions.length && humanRole !== null;
  const rolling = phase === "rolling" || (phase === "resolved" && !!resolution);

  const aCorrectShown = attackerAnswered.slice(0, revealedQ).filter(Boolean).length;
  const dCorrectShown = defenderAnswered.slice(0, revealedQ).filter(Boolean).length;

  const aRunningScore = scoreOf(aCorrectShown, diceA);
  const dRunningScore = scoreOf(dCorrectShown, diceD);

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
          {humanRole === "attacker"
            ? "Attacking "
            : humanRole === "defender"
              ? "Defending "
              : "Contesting "}
          <strong>{defendingConcept.country}</strong> —{" "}
          <em>{defendingConcept.concept}</em>
        </div>

        <div className="battle-scoreboard">
          <ProgressRow
            label={attacker.name}
            color={attacker.color}
            slots={attackerAnswered}
            revealedThrough={revealedQ}
            currentIdx={phase === "asking" ? qIdx : -1}
            correctSoFar={aCorrectShown}
            isHuman={humanRole === "attacker"}
          />
          <ProgressRow
            label={defender.name}
            color={defender.color}
            slots={defenderAnswered}
            revealedThrough={revealedQ}
            currentIdx={phase === "asking" ? qIdx : -1}
            correctSoFar={dCorrectShown}
            isHuman={humanRole === "defender"}
          />
        </div>

        {phase === "asking" && currentQ && (
          <>
            <div className="battle-progress-line">
              Question {qIdx + 1} / {questions.length}
            </div>
            <div className="battle-question">{currentQ.q}</div>
            {showQuestionOptions ? (
              <div className="battle-options">
                {currentQ.a.map((opt, i) => {
                  const isCorrect = i === currentQ.correct;
                  const isChosen = humanPick === i;
                  const revealed = humanPick !== null;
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
            ) : (
              <div className="battle-watching">
                <em>
                  {attacker.name} and {defender.name} answer…
                </em>
              </div>
            )}
            {humanPick !== null && (
              <div className="battle-next">
                <button className="primary-btn" onClick={handleNext}>
                  {qIdx + 1 < questions.length ? "Next question" : "To dice"}
                </button>
              </div>
            )}
          </>
        )}

        {showRollButton && (
          <div className="battle-roll-cta">
            <p className="battle-roll-blurb">
              5 questions answered. Click below to roll{" "}
              {attackerAnswered.filter(Boolean).length || 1} attacker /{" "}
              {defenderAnswered.filter(Boolean).length || 1} defender dice.
            </p>
            <button
              className="primary-btn"
              onClick={() => setPhase("rolling")}
            >
              Roll dice
            </button>
          </div>
        )}

        {rolling && (
          <div className="battle-dice-stage">
            <div className="battle-dice-row">
              <div className="battle-dice-side">
                <div className="battle-dice-label">
                  {attacker.name} ·{" "}
                  {attackerAnswered.filter(Boolean).length} correct
                </div>
                <div className="battle-dice">
                  {diceA.map((d, i) => (
                    <span key={i} className="die die-rolled">{d}</span>
                  ))}
                  {Array.from({
                    length:
                      Math.max(1, attackerAnswered.filter(Boolean).length) -
                      diceA.length,
                  }).map((_, i) => (
                    <span key={`p-${i}`} className="die die-pending">⋯</span>
                  ))}
                </div>
                <div className="battle-running-score">Score: {aRunningScore}</div>
              </div>
              <div className="battle-dice-side battle-dice-side-right">
                <div className="battle-dice-label">
                  {defender.name} ·{" "}
                  {defenderAnswered.filter(Boolean).length} correct
                </div>
                <div className="battle-dice battle-dice-right">
                  {diceD.map((d, i) => (
                    <span key={i} className="die die-rolled">{d}</span>
                  ))}
                  {Array.from({
                    length:
                      Math.max(1, defenderAnswered.filter(Boolean).length) -
                      diceD.length,
                  }).map((_, i) => (
                    <span key={`p-${i}`} className="die die-pending">⋯</span>
                  ))}
                </div>
                <div className="battle-running-score">Score: {dRunningScore}</div>
              </div>
            </div>

            {resolution && (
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
                {" · "}
                {resolution.attackerScore} – {resolution.defenderScore}
              </div>
            )}

            {resolution && humanRole !== null && (
              <div className="battle-actions">
                <button
                  className="primary-btn"
                  onClick={() => onResolve(resolution)}
                >
                  Continue
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface ProgressRowProps {
  label: string;
  color: string;
  slots: boolean[];
  revealedThrough: number;
  currentIdx: number;
  correctSoFar: number;
  isHuman: boolean;
}

function ProgressRow({
  label,
  color,
  slots,
  revealedThrough,
  currentIdx,
  correctSoFar,
  isHuman,
}: ProgressRowProps) {
  return (
    <div className="battle-progress-row">
      <span
        className="battle-progress-color"
        style={{ background: color }}
        aria-hidden
      />
      <span className="battle-progress-name">
        {label}
        {isHuman && " (you)"}
      </span>
      <span className="battle-progress-cells">
        {slots.map((ok, i) => {
          let cls = "battle-slot";
          let glyph: string = "·";
          if (i < revealedThrough) {
            cls += ok ? " battle-slot-ok" : " battle-slot-bad";
            glyph = ok ? "✓" : "✗";
          } else if (i === currentIdx) {
            cls += " battle-slot-active";
            glyph = "·";
          }
          return (
            <span key={i} className={cls}>
              {glyph}
            </span>
          );
        })}
      </span>
      <span className="battle-progress-count">{correctSoFar}/5</span>
    </div>
  );
}
