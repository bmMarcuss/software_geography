import { useMemo, useState } from "react";
import { problems } from "../data/problems";
import {
  CATEGORIES,
  CATEGORY_COLORS,
  DIFFICULTY_GLYPH,
  type Category,
} from "../types";

interface BrowseSidebarProps {
  visibleCategories: Set<Category>;
  setVisibleCategories: (s: Set<Category>) => void;
  selectedLc: number | null;
  onSelect: (lc: number | null) => void;
  hoveredLc: number | null;
}

export function BrowseSidebar({
  visibleCategories,
  setVisibleCategories,
  selectedLc,
  onSelect,
  hoveredLc,
}: BrowseSidebarProps) {
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Set<Category>>(new Set());

  const selectedProblem = useMemo(
    () => problems.find((p) => p.lc === selectedLc) ?? null,
    [selectedLc]
  );
  const hoveredProblem = useMemo(
    () => problems.find((p) => p.lc === hoveredLc) ?? null,
    [hoveredLc]
  );

  const lowerQuery = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    return problems.filter(
      (p) =>
        !lowerQuery ||
        p.name.toLowerCase().includes(lowerQuery) ||
        p.location.toLowerCase().includes(lowerQuery) ||
        p.prompt.toLowerCase().includes(lowerQuery) ||
        String(p.lc).includes(lowerQuery)
    );
  }, [lowerQuery]);

  const grouped = useMemo(() => {
    const map = new Map<Category, typeof problems>();
    for (const c of CATEGORIES) map.set(c, []);
    for (const p of filtered) {
      if (!visibleCategories.has(p.category)) continue;
      map.get(p.category)!.push(p);
    }
    return map;
  }, [filtered, visibleCategories]);

  const toggleCategory = (c: Category) => {
    const next = new Set(visibleCategories);
    if (next.has(c)) next.delete(c);
    else next.add(c);
    setVisibleCategories(next);
  };

  const toggleCollapse = (c: Category) => {
    const next = new Set(collapsed);
    if (next.has(c)) next.delete(c);
    else next.add(c);
    setCollapsed(next);
  };

  const showAll = () => setVisibleCategories(new Set(CATEGORIES));
  const showNone = () => setVisibleCategories(new Set());

  const detail = selectedProblem ?? hoveredProblem;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Uppland · Grind 169</h1>
        <p className="subtitle">169 LeetCode problems sown across Uppsala</p>
      </div>

      <div className="filter-bar">
        <div className="filter-actions">
          <button className="link-btn" onClick={showAll}>All</button>
          <button className="link-btn" onClick={showNone}>None</button>
        </div>
        <div className="chips">
          {CATEGORIES.map((c) => {
            const active = visibleCategories.has(c);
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
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search problems, locations, LC# …"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {detail && (
        <div className="detail">
          <div className="detail-tags">
            <span
              className="detail-category-tag"
              style={{ background: CATEGORY_COLORS[detail.category] }}
            >
              {detail.category}
            </span>
            <span className={`detail-difficulty diff-${detail.difficulty}`}>
              {detail.difficulty}
            </span>
            <span className="detail-lc">LC #{detail.lc}</span>
          </div>
          <div className="detail-concept">{detail.name}</div>
          <div className="detail-location">📍 {detail.location}</div>
          <p className="detail-prompt">{detail.prompt}</p>
          <p className="detail-approach"><strong>Approach.</strong> {detail.approach}</p>
        </div>
      )}

      <div className="list">
        {CATEGORIES.map((c) => {
          if (!visibleCategories.has(c)) return null;
          const items = grouped.get(c) ?? [];
          if (items.length === 0 && lowerQuery) return null;
          const isCollapsed = collapsed.has(c);
          return (
            <div key={c} className="group">
              <button
                className="group-header"
                onClick={() => toggleCollapse(c)}
                style={{ borderLeft: `4px solid ${CATEGORY_COLORS[c]}` }}
              >
                <span className="group-caret">{isCollapsed ? "▸" : "▾"}</span>
                <span className="group-title">{c}</span>
                <span className="group-count">{items.length}</span>
              </button>
              {!isCollapsed && (
                <ul className="group-items">
                  {items.map((p) => (
                    <li
                      key={p.lc}
                      className={`item ${
                        selectedLc === p.lc ? "item-selected" : ""
                      }`}
                      onClick={() =>
                        onSelect(selectedLc === p.lc ? null : p.lc)
                      }
                    >
                      <span className="item-main">
                        <span className="item-name">{p.name}</span>
                        <span className={`item-diff diff-${p.difficulty}`}>
                          {DIFFICULTY_GLYPH[p.difficulty]}
                        </span>
                      </span>
                      <span className="item-location">{p.location}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
