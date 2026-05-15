import { useState } from "react";
import { BrowseSidebar } from "./components/BrowseSidebar";
import { Game } from "./components/Game";
import { UpplandMap } from "./components/UpplandMap";
import { CATEGORIES, type Category } from "./types";

type Mode = "browse" | "game";

export function App() {
  const [mode, setMode] = useState<Mode>("browse");
  const [visibleCategories, setVisibleCategories] = useState<Set<Category>>(
    new Set(CATEGORIES)
  );
  const [selectedLc, setSelectedLc] = useState<number | null>(null);
  const [hoveredLc, setHoveredLc] = useState<number | null>(null);

  return (
    <div className="app">
      <nav className="topbar">
        <div className="brand">🌾 Uppland · Grind 169</div>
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
              visibleCategories={visibleCategories}
              setVisibleCategories={setVisibleCategories}
              selectedLc={selectedLc}
              onSelect={setSelectedLc}
              hoveredLc={hoveredLc}
            />
            <section className="map-pane">
              <UpplandMap
                mode="browse"
                visibleCategories={visibleCategories}
                selectedLc={selectedLc}
                onMarkerClick={setSelectedLc}
                onMarkerHover={setHoveredLc}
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
