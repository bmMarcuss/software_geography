import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { concepts, conceptsByIso } from "../data/concepts";
import { SECTIONS, SECTION_COLORS, type Section } from "../types";
import { WorldMap } from "./WorldMap";

type GamePhase = "setup" | "playing" | "finished";

interface GameSettings {
  sections: Set<Section>;
  durationSec: number;
  punishWrong: boolean;
}

interface RoundResult {
  iso: string;
  concept: string;
  country: string;
  correct: boolean;
  guessIso: string | null;
}

const DURATIONS: Array<{ label: string; seconds: number }> = [
  { label: "60 s", seconds: 60 },
  { label: "2 min", seconds: 120 },
  { label: "5 min", seconds: 300 },
  { label: "All", seconds: 0 },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface ClassicGameProps {
  onExit?: () => void;
}

export function ClassicGame({ onExit }: ClassicGameProps = {}) {
  const [phase, setPhase] = useState<GamePhase>("setup");
  const [settings, setSettings] = useState<GameSettings>({
    sections: new Set(SECTIONS),
    durationSec: 120,
    punishWrong: false,
  });

  const [deck, setDeck] = useState<typeof concepts>([]);
  const [deckIdx, setDeckIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [flash, setFlash] = useState<{
    iso: string;
    kind: "correct" | "wrong";
  } | null>(null);
  const [highlightedIso, setHighlightedIso] = useState<string | null>(null);

  const [now, setNow] = useState(0);
  const startTimeRef = useRef<number>(0);
  const lockRef = useRef(false);

  useEffect(() => {
    if (phase !== "playing") return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [phase]);

  const elapsedMs = phase === "playing" ? now - startTimeRef.current : 0;
  const remainingSec =
    settings.durationSec > 0
      ? Math.max(0, settings.durationSec - Math.floor(elapsedMs / 1000))
      : null;

  useEffect(() => {
    if (phase !== "playing") return;
    if (remainingSec === 0) {
      setPhase("finished");
    }
  }, [phase, remainingSec]);

  useEffect(() => {
    if (phase !== "playing") return;
    if (deckIdx >= deck.length) {
      setPhase("finished");
    }
  }, [phase, deckIdx, deck.length]);

  const startGame = useCallback(() => {
    const filtered = concepts.filter((c) => settings.sections.has(c.section));
    setDeck(shuffle(filtered));
    setDeckIdx(0);
    setScore(0);
    setResults([]);
    setFlash(null);
    setHighlightedIso(null);
    lockRef.current = false;
    startTimeRef.current = Date.now();
    setNow(Date.now());
    setPhase("playing");
  }, [settings.sections]);

  const currentConcept = phase === "playing" ? deck[deckIdx] : null;

  const handleGuess = useCallback(
    (guessIso: string | null) => {
      if (phase !== "playing" || !currentConcept) return;
      if (guessIso === null) return;
      if (lockRef.current) return;
      lockRef.current = true;

      const correct = guessIso === currentConcept.iso;
      setFlash({
        iso: correct ? guessIso : currentConcept.iso,
        kind: correct ? "correct" : "wrong",
      });
      if (correct) setScore((s) => s + 1);
      else if (settings.punishWrong) setScore((s) => s - 1);
      setResults((r) => [
        ...r,
        {
          iso: currentConcept.iso,
          concept: currentConcept.concept,
          country: currentConcept.country,
          correct,
          guessIso,
        },
      ]);

      setTimeout(() => {
        setFlash(null);
        setDeckIdx((i) => i + 1);
        lockRef.current = false;
      }, correct ? 600 : 1400);
    },
    [phase, currentConcept, settings.punishWrong]
  );

  const skip = useCallback(() => {
    if (phase !== "playing" || !currentConcept || lockRef.current) return;
    lockRef.current = true;
    setFlash({ iso: currentConcept.iso, kind: "wrong" });
    setResults((r) => [
      ...r,
      {
        iso: currentConcept.iso,
        concept: currentConcept.concept,
        country: currentConcept.country,
        correct: false,
        guessIso: null,
      },
    ]);
    setTimeout(() => {
      setFlash(null);
      setDeckIdx((i) => i + 1);
      lockRef.current = false;
    }, 1200);
  }, [phase, currentConcept]);

  const toggleSection = (s: Section) => {
    const next = new Set(settings.sections);
    if (next.has(s)) next.delete(s);
    else next.add(s);
    setSettings((cur) => ({ ...cur, sections: next }));
  };

  const totalConcepts = useMemo(
    () => concepts.filter((c) => settings.sections.has(c.section)).length,
    [settings.sections]
  );

  if (phase === "setup") {
    return (
      <div className="game-setup">
        <div className="setup-card">
          <h1>Software Geography — Race the clock</h1>
          <p className="setup-subtitle">
            A concept is shown; click the country on the map. Faster you go,
            more points you score.
          </p>

          <section className="setup-section">
            <h2>Categories</h2>
            <div className="chips">
              {SECTIONS.map((s) => {
                const active = settings.sections.has(s);
                return (
                  <button
                    key={s}
                    onClick={() => toggleSection(s)}
                    className={`chip ${active ? "chip-active" : ""}`}
                    style={{
                      borderColor: SECTION_COLORS[s],
                      background: active ? SECTION_COLORS[s] : "transparent",
                      color: active ? "#0b1020" : SECTION_COLORS[s],
                    }}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            <p className="setup-hint">
              {settings.sections.size === 0
                ? "Pick at least one category."
                : `${totalConcepts} concept${totalConcepts === 1 ? "" : "s"} in play.`}
            </p>
          </section>

          <section className="setup-section">
            <h2>Duration</h2>
            <div className="chips">
              {DURATIONS.map((d) => {
                const active = settings.durationSec === d.seconds;
                return (
                  <button
                    key={d.seconds}
                    onClick={() =>
                      setSettings((cur) => ({ ...cur, durationSec: d.seconds }))
                    }
                    className={`chip ${active ? "chip-active" : ""}`}
                    style={{
                      borderColor: "#60a5fa",
                      background: active ? "#60a5fa" : "transparent",
                      color: active ? "#0b1020" : "#60a5fa",
                    }}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
            <p className="setup-hint">
              {settings.durationSec === 0
                ? "No timer — play through every concept."
                : "Score as many as you can before the clock runs out."}
            </p>
          </section>

          <section className="setup-section">
            <label className="checkbox">
              <input
                type="checkbox"
                checked={settings.punishWrong}
                onChange={(e) =>
                  setSettings((cur) => ({
                    ...cur,
                    punishWrong: e.target.checked,
                  }))
                }
              />
              <span>Wrong answer subtracts a point</span>
            </label>
          </section>

          <div className="setup-actions">
            {onExit && (
              <button className="ghost-btn" onClick={onExit}>
                ← Back
              </button>
            )}
            <button
              className="primary-btn"
              disabled={settings.sections.size === 0}
              onClick={startGame}
            >
              Start
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "playing" && currentConcept) {
    return (
      <div className="game-playing">
        <header className="game-hud">
          <div className="hud-slot hud-score">
            <span className="hud-label">Score</span>
            <span className="hud-value">{score}</span>
          </div>
          <div className="hud-slot hud-prompt">
            <span className="hud-label">Find on the map</span>
            <span className="hud-concept">{currentConcept.concept}</span>
            <span
              className="hud-section"
              style={{ color: SECTION_COLORS[currentConcept.section] }}
            >
              {currentConcept.section}
            </span>
          </div>
          <div className="hud-slot hud-time">
            <span className="hud-label">
              {remainingSec === null ? "Remaining" : "Time"}
            </span>
            <span className="hud-value">
              {remainingSec === null
                ? `${deck.length - deckIdx}`
                : `${Math.floor(remainingSec / 60)}:${(remainingSec % 60)
                    .toString()
                    .padStart(2, "0")}`}
            </span>
          </div>
          <div className="hud-actions">
            <button className="ghost-btn" onClick={skip}>Skip</button>
            <button
              className="ghost-btn"
              onClick={() => setPhase("finished")}
            >
              End
            </button>
          </div>
        </header>
        <div className="game-map">
          <WorldMap
            mode="game"
            visibleSections={settings.sections}
            flashIso={flash}
            highlightedIso={highlightedIso}
            onCountryClick={handleGuess}
            onCountryHover={setHighlightedIso}
          />
        </div>
      </div>
    );
  }

  // finished
  const correctCount = results.filter((r) => r.correct).length;
  const totalAnswered = results.length;
  const accuracy = totalAnswered === 0 ? 0 : Math.round((correctCount / totalAnswered) * 100);
  const missed = results.filter((r) => !r.correct);

  return (
    <div className="game-results">
      <div className="results-card">
        <h1>Round over</h1>
        <div className="results-stats">
          <div className="stat">
            <span className="stat-value">{score}</span>
            <span className="stat-label">Score</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {correctCount}/{totalAnswered}
            </span>
            <span className="stat-label">Correct</span>
          </div>
          <div className="stat">
            <span className="stat-value">{accuracy}%</span>
            <span className="stat-label">Accuracy</span>
          </div>
        </div>

        {missed.length > 0 && (
          <section className="missed">
            <h2>You missed</h2>
            <ul>
              {missed.map((m, i) => {
                const guessName = m.guessIso
                  ? conceptsByIso.get(m.guessIso)?.country ?? "—"
                  : "—";
                return (
                  <li key={i}>
                    <span className="missed-concept">{m.concept}</span>
                    <span className="missed-answer">
                      <strong>{m.country}</strong>{" "}
                      <span className="missed-guess">
                        (your guess: {guessName})
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <div className="results-actions">
          <button className="primary-btn" onClick={() => setPhase("setup")}>
            Play again
          </button>
        </div>
      </div>
    </div>
  );
}
