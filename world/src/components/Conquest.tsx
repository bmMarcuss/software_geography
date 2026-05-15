import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { concepts, conceptsByIso } from "../data/concepts";
import {
  ensureQuestionsLoaded,
  getQuestionsForIso,
  type MCQuestion,
} from "../data/questions";
import { SECTIONS, SECTION_COLORS, type Section } from "../types";
import { useWorldGeo } from "../hooks/useWorldGeo";
import { WorldMap } from "./WorldMap";
import { BattleModal, type BattlePlayer } from "./BattleModal";

interface ConquestProps {
  onExit?: () => void;
}

type Phase = "setup" | "playing" | "finished" | "loading";

interface Player {
  id: number;
  name: string;
  color: string;
  isHuman: boolean;
  ownedIsos: Set<string>;
  eliminated: boolean;
}

interface PendingBattle {
  attackerId: number;
  defenderId: number;
  fromIso: string;
  toIso: string;
  questions: MCQuestion[];
  attackerRandomCorrect: number;
  defenderRandomCorrect: number;
  humanRole: "attacker" | "defender" | null;
}

const PLAYER_COLORS = ["#3b82f6", "#ef4444", "#22c55e", "#a855f7", "#f59e0b"];
const QUESTIONS_PER_BATTLE = 5;

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickBattleQuestions(iso: string): MCQuestion[] {
  const pool = getQuestionsForIso(iso);
  return shuffle(pool).slice(0, QUESTIONS_PER_BATTLE);
}

export function Conquest({ onExit }: ConquestProps) {
  const geo = useWorldGeo();
  const [phase, setPhase] = useState<Phase>("setup");
  const [aiCount, setAiCount] = useState(2);
  const [selectedSections, setSelectedSections] = useState<Set<Section>>(
    () => new Set(["SQL Server"])
  );

  const [players, setPlayers] = useState<Player[]>([]);
  const [turnIdx, setTurnIdx] = useState(0);
  const [selectedFromIso, setSelectedFromIso] = useState<string | null>(null);
  const [highlightedIso, setHighlightedIso] = useState<string | null>(null);
  const [battle, setBattle] = useState<PendingBattle | null>(null);
  const [winnerId, setWinnerId] = useState<number | null>(null);
  const [flashIso, setFlashIso] = useState<{
    iso: string;
    kind: "correct" | "wrong";
  } | null>(null);
  const [eventLog, setEventLog] = useState<string[]>([]);
  const turnCountRef = useRef(0);

  // playable ISOs in the current game
  const playableIsos = useMemo(() => {
    return new Set(
      concepts
        .filter((c) => selectedSections.has(c.section))
        .map((c) => c.iso)
    );
  }, [selectedSections]);

  const ownership = useMemo(() => {
    const m = new Map<string, string>();
    for (const p of players) {
      for (const iso of p.ownedIsos) m.set(iso, p.color);
    }
    return m;
  }, [players]);

  const ownerByIso = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of players) {
      for (const iso of p.ownedIsos) m.set(iso, p.id);
    }
    return m;
  }, [players]);

  const currentPlayer = phase === "playing" ? players[turnIdx] : null;

  const attackableIsos = useMemo(() => {
    if (!geo || phase !== "playing" || !currentPlayer || !currentPlayer.isHuman) {
      return new Set<string>();
    }
    if (!selectedFromIso) return new Set<string>();
    const adj = geo.adjacency.get(selectedFromIso) ?? [];
    return new Set(
      adj.filter(
        (iso) =>
          playableIsos.has(iso) && ownerByIso.get(iso) !== currentPlayer.id
      )
    );
  }, [geo, phase, currentPlayer, selectedFromIso, ownerByIso, playableIsos]);

  const logEvent = useCallback((msg: string) => {
    setEventLog((log) => [msg, ...log].slice(0, 8));
  }, []);

  const toggleSection = (s: Section) => {
    const next = new Set(selectedSections);
    if (next.has(s)) next.delete(s);
    else next.add(s);
    setSelectedSections(next);
  };

  const totalPlayable = useMemo(() => {
    return concepts.filter((c) => selectedSections.has(c.section)).length;
  }, [selectedSections]);

  const startGame = useCallback(async () => {
    setPhase("loading");
    await ensureQuestionsLoaded();
    const playable = concepts
      .filter((c) => selectedSections.has(c.section))
      .map((c) => c.iso);
    const shuffled = shuffle(playable);
    const totalPlayers = 1 + aiCount;
    const ps: Player[] = Array.from({ length: totalPlayers }, (_, i) => ({
      id: i,
      name: i === 0 ? "You" : `AI ${i}`,
      color: PLAYER_COLORS[i],
      isHuman: i === 0,
      ownedIsos: new Set<string>(),
      eliminated: false,
    }));
    shuffled.forEach((iso, idx) => {
      ps[idx % totalPlayers].ownedIsos.add(iso);
    });
    setPlayers(ps);
    setTurnIdx(0);
    setSelectedFromIso(null);
    setHighlightedIso(null);
    setBattle(null);
    setWinnerId(null);
    setFlashIso(null);
    setEventLog([`Game started — ${totalPlayers} players, ${shuffled.length} territories.`]);
    turnCountRef.current = 0;
    setPhase("playing");
  }, [selectedSections, aiCount]);

  // Win/advance check after every turn
  const checkWinAndAdvance = useCallback(
    (currentPlayers: Player[]) => {
      // Win condition: only one player has territories
      const alive = currentPlayers.filter((p) => p.ownedIsos.size > 0);
      if (alive.length === 1) {
        setWinnerId(alive[0].id);
        setPhase("finished");
        return;
      }
      // Mark eliminated
      const updated = currentPlayers.map((p) => ({
        ...p,
        eliminated: p.ownedIsos.size === 0,
      }));
      setPlayers(updated);
      // Advance to next non-eliminated player
      let next = (turnIdx + 1) % updated.length;
      let safety = 0;
      while (updated[next].eliminated && safety < updated.length) {
        next = (next + 1) % updated.length;
        safety++;
      }
      setTurnIdx(next);
      setSelectedFromIso(null);
      turnCountRef.current += 1;
    },
    [turnIdx]
  );

  // Apply battle outcome
  const applyBattleResult = useCallback(
    (
      attackerId: number,
      defenderId: number,
      toIso: string,
      result: { winner: "attacker" | "defender" }
    ) => {
      setPlayers((prev) => {
        const next = prev.map((p) => ({
          ...p,
          ownedIsos: new Set(p.ownedIsos),
        }));
        if (result.winner === "attacker") {
          next[defenderId].ownedIsos.delete(toIso);
          next[attackerId].ownedIsos.add(toIso);
        }
        setTimeout(() => checkWinAndAdvance(next), 0);
        return next;
      });
    },
    [checkWinAndAdvance]
  );

  const startBattle = useCallback(
    (attackerId: number, fromIso: string, toIso: string) => {
      const defenderId = ownerByIso.get(toIso);
      if (defenderId === undefined) return;
      const attacker = players[attackerId];
      const defender = players[defenderId];
      const humanRole: PendingBattle["humanRole"] = attacker.isHuman
        ? "attacker"
        : defender.isHuman
          ? "defender"
          : null;
      const questions = pickBattleQuestions(toIso);
      const attackerRandomCorrect = Math.floor(Math.random() * 6); // 0..5
      const defenderRandomCorrect = Math.floor(Math.random() * 6);
      setBattle({
        attackerId,
        defenderId,
        fromIso,
        toIso,
        questions,
        attackerRandomCorrect,
        defenderRandomCorrect,
        humanRole,
      });
    },
    [players, ownerByIso]
  );

  // Human handles a click on the map in conquest mode
  const handleCountryClick = useCallback(
    (iso: string | null) => {
      if (phase !== "playing" || !currentPlayer || !currentPlayer.isHuman) return;
      if (iso === null) {
        setSelectedFromIso(null);
        return;
      }
      if (!playableIsos.has(iso)) return;
      const ownerId = ownerByIso.get(iso);
      if (ownerId === currentPlayer.id) {
        // Pick this country as the source
        setSelectedFromIso(iso);
        return;
      }
      // Attempting to attack
      if (!selectedFromIso) return;
      if (!attackableIsos.has(iso)) return;
      startBattle(currentPlayer.id, selectedFromIso, iso);
    },
    [
      phase,
      currentPlayer,
      ownerByIso,
      selectedFromIso,
      attackableIsos,
      playableIsos,
      startBattle,
    ]
  );

  // AI takes its turn automatically
  useEffect(() => {
    if (phase !== "playing") return;
    if (!geo) return;
    if (!currentPlayer || currentPlayer.isHuman) return;
    if (battle) return;
    const myCountries = Array.from(currentPlayer.ownedIsos);
    if (myCountries.length === 0) {
      // Eliminated mid-game — just advance
      const t = setTimeout(() => checkWinAndAdvance(players), 250);
      return () => clearTimeout(t);
    }
    // Find a (from, to) pair with valid adjacency
    const candidates: Array<{ from: string; to: string }> = [];
    for (const from of myCountries) {
      const adj = geo.adjacency.get(from) ?? [];
      for (const to of adj) {
        if (!playableIsos.has(to)) continue;
        const owner = ownerByIso.get(to);
        if (owner !== undefined && owner !== currentPlayer.id) {
          candidates.push({ from, to });
        }
      }
    }
    if (candidates.length === 0) {
      logEvent(`${currentPlayer.name} has no available attacks — skipped.`);
      const t = setTimeout(() => checkWinAndAdvance(players), 700);
      return () => clearTimeout(t);
    }
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    const t = setTimeout(() => {
      startBattle(currentPlayer.id, pick.from, pick.to);
    }, 900);
    return () => clearTimeout(t);
  }, [
    phase,
    geo,
    currentPlayer,
    battle,
    players,
    ownerByIso,
    playableIsos,
    startBattle,
    checkWinAndAdvance,
    logEvent,
  ]);

  // Wrap-up when battle completes
  const handleBattleResolve = useCallback(
    (result: {
      attackerCorrect: number;
      defenderCorrect: number;
      attackerScore: number;
      defenderScore: number;
      winner: "attacker" | "defender";
    }) => {
      if (!battle) return;
      const concept = conceptsByIso.get(battle.toIso);
      const attacker = players[battle.attackerId];
      const defender = players[battle.defenderId];
      const target = concept?.country ?? battle.toIso;
      const verb = result.winner === "attacker" ? "took" : "failed to take";
      logEvent(
        `${attacker.name} ${verb} ${target} from ${defender.name} (${result.attackerScore}–${result.defenderScore})`
      );
      setFlashIso({
        iso: battle.toIso,
        kind: result.winner === "attacker" ? "correct" : "wrong",
      });
      const { attackerId, defenderId, toIso } = battle;
      setBattle(null);
      setTimeout(() => setFlashIso(null), 900);
      applyBattleResult(attackerId, defenderId, toIso, result);
    },
    [battle, players, applyBattleResult, logEvent]
  );

  if (phase === "setup" || phase === "loading") {
    return (
      <div className="game-setup">
        <div className="setup-card">
          <h1>Software Geography — Conquest</h1>
          <p className="setup-subtitle">
            Risk-style: capture every territory. Each battle is decided by the
            5 multiple-choice questions you can answer correctly about the
            defending country's concept, plus a roll of the dice.
          </p>

          <section className="setup-section">
            <h2>AI opponents</h2>
            <div className="chips">
              {[1, 2, 3, 4].map((n) => {
                const active = aiCount === n;
                return (
                  <button
                    key={n}
                    className={`chip ${active ? "chip-active" : ""}`}
                    onClick={() => setAiCount(n)}
                    style={{
                      borderColor: "#60a5fa",
                      background: active ? "#60a5fa" : "transparent",
                      color: active ? "#0b1020" : "#60a5fa",
                    }}
                  >
                    {n} AI
                  </button>
                );
              })}
            </div>
          </section>

          <section className="setup-section">
            <h2>Categories in play</h2>
            <div className="chips">
              {SECTIONS.map((s) => {
                const active = selectedSections.has(s);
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
              {totalPlayable} territor{totalPlayable === 1 ? "y" : "ies"}{" "}
              ⇒ ≈ {Math.floor(totalPlayable / (1 + aiCount))} per player.
              Fewer territories = shorter game.
            </p>
          </section>

          <div className="setup-actions">
            {onExit && (
              <button className="ghost-btn" onClick={onExit}>
                ← Back
              </button>
            )}
            <button
              className="primary-btn"
              disabled={
                selectedSections.size === 0 ||
                totalPlayable < 1 + aiCount ||
                phase === "loading"
              }
              onClick={startGame}
            >
              {phase === "loading" ? "Loading…" : "Start"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "finished") {
    const winner = winnerId !== null ? players[winnerId] : null;
    return (
      <div className="game-results">
        <div className="results-card">
          <h1>Game over</h1>
          {winner ? (
            <div className="conquest-winner">
              <span
                className="conquest-winner-swatch"
                style={{ background: winner.color }}
              />
              <span>
                <strong>{winner.name}</strong> conquered the map.
              </span>
            </div>
          ) : (
            <p>No winner.</p>
          )}
          <div className="results-actions">
            <button className="primary-btn" onClick={() => setPhase("setup")}>
              Play again
            </button>
            {onExit && (
              <button className="ghost-btn" onClick={onExit}>
                ← Game menu
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // playing
  return (
    <div className="game-playing conquest-playing">
      <header className="conquest-hud">
        <div className="conquest-players">
          {players.map((p, i) => (
            <div
              key={p.id}
              className={`conquest-player ${i === turnIdx ? "conquest-player-turn" : ""} ${
                p.eliminated ? "conquest-player-out" : ""
              }`}
            >
              <span
                className="conquest-player-swatch"
                style={{ background: p.color }}
              />
              <span className="conquest-player-name">{p.name}</span>
              <span className="conquest-player-count">{p.ownedIsos.size}</span>
            </div>
          ))}
        </div>
        <div className="conquest-turn-info">
          <span className="hud-label">Turn</span>
          <span className="hud-value">
            {currentPlayer?.isHuman
              ? selectedFromIso
                ? "Pick target →"
                : "Pick a territory to attack from"
              : `${currentPlayer?.name} is moving…`}
          </span>
        </div>
        <div className="conquest-actions">
          {onExit && (
            <button className="ghost-btn" onClick={onExit}>
              Resign
            </button>
          )}
        </div>
      </header>

      <div className="conquest-event-log">
        {eventLog.map((line, i) => (
          <div key={i} className="conquest-event">{line}</div>
        ))}
      </div>

      <div className="game-map">
        <WorldMap
          mode="conquest"
          visibleSections={selectedSections}
          ownership={ownership}
          attackableIsos={attackableIsos}
          selectedFromIso={selectedFromIso}
          highlightedIso={highlightedIso}
          flashIso={flashIso}
          onCountryClick={handleCountryClick}
          onCountryHover={setHighlightedIso}
        />
      </div>

      {battle && (
        <BattleModal
          attacker={playerToBattlePlayer(players[battle.attackerId])}
          defender={playerToBattlePlayer(players[battle.defenderId])}
          defendingConcept={conceptsByIso.get(battle.toIso)!}
          questions={battle.questions}
          humanRole={battle.humanRole}
          attackerRandomCorrect={battle.attackerRandomCorrect}
          defenderRandomCorrect={battle.defenderRandomCorrect}
          onResolve={handleBattleResolve}
        />
      )}
    </div>
  );
}

function playerToBattlePlayer(p: Player): BattlePlayer {
  return { id: p.id, name: p.name, color: p.color, isHuman: p.isHuman };
}
