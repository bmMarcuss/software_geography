import { useState } from "react";
import { BrowseSidebar } from "./components/BrowseSidebar";
import { Game } from "./components/Game";
import { WorldMap } from "./components/WorldMap";
import { SECTIONS, type Section } from "./types";

type Mode = "browse" | "game";

export function App() {
  const [mode, setMode] = useState<Mode>("browse");
  const [visibleSections, setVisibleSections] = useState<Set<Section>>(
    new Set(SECTIONS)
  );
  const [selectedIso, setSelectedIso] = useState<string | null>(null);
  const [hoveredIso, setHoveredIso] = useState<string | null>(null);

  return (
    <div className="app">
      <nav className="topbar">
        <div className="brand">🌐 Software Geography</div>
        <div className="mode-switch">
          <button
            className={`mode-btn ${mode === "browse" ? "mode-btn-active" : ""}`}
            onClick={() => setMode("browse")}
          >
            Browse
          </button>
          <button
            className={`mode-btn ${mode === "game" ? "mode-btn-active" : ""}`}
            onClick={() => setMode("game")}
          >
            Game
          </button>
        </div>
      </nav>
      <main className="main">
        {mode === "browse" ? (
          <>
            <BrowseSidebar
              visibleSections={visibleSections}
              setVisibleSections={setVisibleSections}
              selectedIso={selectedIso}
              onSelect={setSelectedIso}
              hoveredIso={hoveredIso}
            />
            <section className="map-pane">
              <WorldMap
                mode="browse"
                visibleSections={visibleSections}
                selectedIso={selectedIso}
                onCountryClick={setSelectedIso}
                onCountryHover={setHoveredIso}
              />
            </section>
          </>
        ) : (
          <Game />
        )}
      </main>
    </div>
  );
}
