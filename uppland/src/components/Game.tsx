import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { problems, problemsByLc } from "../data/problems";
import {
  CATEGORIES,
  CATEGORY_COLORS,
  type Category,
} from "../types";
import { UpplandMap, type MapFlash } from "./UpplandMap";

type GamePhase = "setup" | "playing" | "finished";

interface GameSettings {
  categories: Set<Category>;
  durationSec: number;
  punishWrong: boolean;
}

interface RoundResult {
  lc: number;
  name: string;
  location: string;
  correct: boolean;
  guessLc: number | null;
}

const DURATIONS: Array<{ label: string; seconds: number }> = [
  { label: "90 s", seconds: 90 },
  { label: "3 min", seconds: 180 },
  { label: "8 min", seconds: 480 },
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

export function Game() {
  const [phase, setPhase] = useState<GamePhase>("setup");
  const [settings, setSettings] = useState<GameSettings>({
    categories: new Set(CATEGORIES),
    durationSec: 180,
    punishWrong: false,
  });

  const [deck, setDeck] = useState<typeof problems>([]);
  const [deckIdx, setDeckIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [flash, setFlash] = useState<MapFlash | null>(null);
  const [wrongInfo, setWrongInfo] = useState<{
    correctName: string;
    correctLocation: string;
    correctCategory: Category;
    guessedName: string | null;
    guessedLocation: string | null;
  } | null>(null);
  const [highlightedLc, setHighlightedLc] = useState<number | null>(null);

  const [now, setNow] = useState(0);
  const startTimeRef = useRef<number>(0);
  const lockRef = useRef(false);
  const wrongTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (wrongTimeoutRef.current) clearTimeout(wrongTimeoutRef.current);
    },
    []
  );

  const showWrongInfo = useCallback(
    (info: NonNullable<typeof wrongInfo>) => {
      setWrongInfo(info);
      if (wrongTimeoutRef.current) clearTimeout(wrongTimeoutRef.current);
      wrongTimeoutRef.current = setTimeout(() => {
        setWrongInfo(null);
        wrongTimeoutRef.current = null;
      }, 9000);
    },
    []
  );

  const clearWrongInfo = useCallback(() => {
    setWrongInfo(null);
    if (wrongTimeoutRef.current) {
      clearTimeout(wrongTimeoutRef.current);
      wrongTimeoutRef.current = null;
    }
  }, []);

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
    if (remainingSec === 0) setPhase("finished");
  }, [phase, remainingSec]);

  useEffect(() => {
    if (phase !== "playing") return;
    if (deckIdx >= deck.length) setPhase("finished");
  }, [phase, deckIdx, deck.length]);

  const startGame = useCallback(() => {
    const filtered = problems.filter((p) =>
      settings.categories.has(p.category)
    );
    setDeck(shuffle(filtered));
    setDeckIdx(0);
    setScore(0);
    setResults([]);
    setFlash(null);
    clearWrongInfo();
    setHighlightedLc(null);
    lockRef.current = false;
    startTimeRef.current = Date.now();
    setNow(Date.now());
    setPhase("playing");
  }, [settings.categories, clearWrongInfo]);

  const currentProblem = phase === "playing" ? deck[deckIdx] : null;

  const handleGuess = useCallback(
    (guessLc: number | null) => {
      if (phase !== "playing" || !currentProblem) return;
      if (guessLc === null) return;
      if (lockRef.current) return;
      lockRef.current = true;

      const correct = guessLc === currentProblem.lc;
      setFlash({
        correctLc: currentProblem.lc,
        guessedLc: guessLc,
        kind: correct ? "correct" : "wrong",
      });
      if (correct) {
        setScore((s) => s + 1);
        clearWrongInfo();
      } else {
        if (settings.punishWrong) setScore((s) => s - 1);
        const guessedProblem = problemsByLc.get(guessLc);
        showWrongInfo({
          correctName: currentProblem.name,
          correctLocation: currentProblem.location,
          correctCategory: currentProblem.category,
          guessedName: guessedProblem?.name ?? null,
          guessedLocation: guessedProblem?.location ?? null,
        });
      }
      setResults((r) => [
        ...r,
        {
          lc: currentProblem.lc,
          name: currentProblem.name,
          location: currentProblem.location,
          correct,
          guessLc,
        },
      ]);

      setTimeout(
        () => {
          setFlash(null);
          setDeckIdx((i) => i + 1);
          lockRef.current = false;
        },
        correct ? 700 : 1500
      );
    },
    [phase, currentProblem, settings.punishWrong, showWrongInfo, clearWrongInfo]
  );

  const skip = useCallback(() => {
    if (phase !== "playing" || !currentProblem || lockRef.current) return;
    lockRef.current = true;
    setFlash({
      correctLc: currentProblem.lc,
      guessedLc: null,
      kind: "wrong",
    });
    showWrongInfo({
      correctName: currentProblem.name,
      correctLocation: currentProblem.location,
      correctCategory: currentProblem.category,
      guessedName: null,
      guessedLocation: null,
    });
    setResults((r) => [
      ...r,
      {
        lc: currentProblem.lc,
        name: currentProblem.name,
        location: currentProblem.location,
        correct: false,
        guessLc: null,
      },
    ]);
    setTimeout(() => {
      setFlash(null);
      setDeckIdx((i) => i + 1);
      lockRef.current = false;
    }, 1500);
  }, [phase, currentProblem, showWrongInfo]);

  const toggleCategory = (c: Category) => {
    const next = new Set(settings.categories);
    if (next.has(c)) next.delete(c);
    else next.add(c);
    setSettings((cur) => ({ ...cur, categories: next }));
  };

  const totalProblems = useMemo(
    () => problems.filter((p) => settings.categories.has(p.category)).length,
    [settings.categories]
  );

  if (phase === "setup") {
    return (
      <div className="game-setup">
        <div className="setup-card">
          <h1>Uppland · Grind 169 — Race the clock</h1>
          <p className="setup-subtitle">
            A problem appears; find its location in Uppsala/Uppland on the map.
          </p>

          <section className="setup-section">
            <h2>Categories</h2>
            <div className="chips">
              {CATEGORIES.map((c) => {
                const active = settings.categories.has(c);
                return (
                  <button
                    key={c}
                    onClick={() => toggleCategory(c)}
                    className={`chip ${active ? "chip-active" : ""}`}
                    style={{
                      borderColor: CATEGORY_COLORS[c],
                      background: active ? CATEGORY_COLORS[c] : "transparent",
                      color: active ? "#fdf6e3" : CATEGORY_COLORS[c],
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
            <p className="setup-hint">
              {settings.categories.size === 0
                ? "Pick at least one category."
                : `${totalProblems} problem${totalProblems === 1 ? "" : "s"} in play.`}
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
                      borderColor: "#2d5e6e",
                      background: active ? "#2d5e6e" : "transparent",
                      color: active ? "#fdf6e3" : "#2d5e6e",
                    }}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
            <p className="setup-hint">
              {settings.durationSec === 0
                ? "No timer — play every problem."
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

          <button
            className="primary-btn"
            disabled={settings.categories.size === 0}
            onClick={startGame}
          >
            Start
          </button>
        </div>
      </div>
    );
  }

  if (phase === "playing" && currentProblem) {
    const isCorrectFlash = flash?.kind === "correct";

    return (
      <div className="game-playing">
        <header className="game-hud">
          <div className="hud-slot hud-score">
            <span className="hud-label">Score</span>
            <span className="hud-value">{score}</span>
          </div>
          <div className="hud-slot hud-center">
            <div className="hud-feedback-shell">
              {wrongInfo && (
                <div className="hud-feedback-panel feedback-wrong">
                  <span className="feedback-line">
                    ✗ {wrongInfo.guessedName ? "Last wrong" : "Skipped"}
                  </span>
                  {wrongInfo.guessedName && (
                    <span className="feedback-detail">
                      Your guess: <strong>{wrongInfo.guessedLocation}</strong>
                      <span className="feedback-muted">
                        {" "}({wrongInfo.guessedName})
                      </span>
                    </span>
                  )}
                  <span className="feedback-detail">
                    Answer: <strong>{wrongInfo.correctName}</strong> →{" "}
                    <strong>{wrongInfo.correctLocation}</strong>
                  </span>
                </div>
              )}
            </div>
            <div className={`hud-prompt ${isCorrectFlash ? "hud-prompt-correct" : ""}`}>
              <span className="hud-label">
                {isCorrectFlash ? "✓ Correct" : "Find on the map"}
              </span>
              <span className="hud-concept">{currentProblem.name}</span>
              <span className="hud-prompt-text">{currentProblem.prompt}</span>
              <span
                className="hud-section"
                style={{ color: CATEGORY_COLORS[currentProblem.category] }}
              >
                {currentProblem.category} · LC #{currentProblem.lc} ·{" "}
                {currentProblem.difficulty}
              </span>
            </div>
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
          <UpplandMap
            mode="game"
            visibleCategories={settings.categories}
            flash={flash}
            highlightedLc={highlightedLc}
            onMarkerClick={handleGuess}
            onMarkerHover={setHighlightedLc}
          />
        </div>
      </div>
    );
  }

  const correctCount = results.filter((r) => r.correct).length;
  const totalAnswered = results.length;
  const accuracy =
    totalAnswered === 0 ? 0 : Math.round((correctCount / totalAnswered) * 100);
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
                const guessLocation = m.guessLc
                  ? problemsByLc.get(m.guessLc)?.location ?? "—"
                  : "—";
                return (
                  <li key={i}>
                    <span className="missed-concept">{m.name}</span>
                    <span className="missed-answer">
                      <strong>{m.location}</strong>{" "}
                      <span className="missed-guess">
                        (your guess: {guessLocation})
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
