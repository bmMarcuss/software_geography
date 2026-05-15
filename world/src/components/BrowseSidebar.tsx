import { useMemo, useState } from "react";
import { concepts } from "../data/concepts";
import { SECTIONS, SECTION_COLORS, type Section } from "../types";

interface BrowseSidebarProps {
  visibleSections: Set<Section>;
  setVisibleSections: (s: Set<Section>) => void;
  selectedIso: string | null;
  onSelect: (iso: string | null) => void;
  hoveredIso: string | null;
}

export function BrowseSidebar({
  visibleSections,
  setVisibleSections,
  selectedIso,
  onSelect,
  hoveredIso,
}: BrowseSidebarProps) {
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Set<Section>>(new Set());

  const selectedConcept = useMemo(
    () => concepts.find((c) => c.iso === selectedIso) ?? null,
    [selectedIso]
  );
  const hoveredConcept = useMemo(
    () => concepts.find((c) => c.iso === hoveredIso) ?? null,
    [hoveredIso]
  );

  const lowerQuery = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    return concepts.filter(
      (c) =>
        !lowerQuery ||
        c.concept.toLowerCase().includes(lowerQuery) ||
        c.country.toLowerCase().includes(lowerQuery) ||
        c.explanation.toLowerCase().includes(lowerQuery)
    );
  }, [lowerQuery]);

  const grouped = useMemo(() => {
    const map = new Map<Section, typeof concepts>();
    for (const s of SECTIONS) map.set(s, []);
    for (const c of filtered) {
      if (!visibleSections.has(c.section)) continue;
      map.get(c.section)!.push(c);
    }
    return map;
  }, [filtered, visibleSections]);

  const toggleSection = (s: Section) => {
    const next = new Set(visibleSections);
    if (next.has(s)) next.delete(s);
    else next.add(s);
    setVisibleSections(next);
  };

  const toggleCollapse = (s: Section) => {
    const next = new Set(collapsed);
    if (next.has(s)) next.delete(s);
    else next.add(s);
    setCollapsed(next);
  };

  const showAll = () => setVisibleSections(new Set(SECTIONS));
  const showNone = () => setVisibleSections(new Set());

  const detailConcept = selectedConcept ?? hoveredConcept;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Software Geography</h1>
        <p className="subtitle">Concepts mapped to countries</p>
      </div>

      <div className="filter-bar">
        <div className="filter-actions">
          <button className="link-btn" onClick={showAll}>All</button>
          <button className="link-btn" onClick={showNone}>None</button>
        </div>
        <div className="chips">
          {SECTIONS.map((s) => {
            const active = visibleSections.has(s);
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
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search concepts…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {detailConcept && (
        <div className="detail">
          <div
            className="detail-section-tag"
            style={{ background: SECTION_COLORS[detailConcept.section] }}
          >
            {detailConcept.section}
          </div>
          <div className="detail-concept">{detailConcept.concept}</div>
          <div className="detail-country">📍 {detailConcept.country}</div>
          <p className="detail-explanation">{detailConcept.explanation}</p>
        </div>
      )}

      <div className="list">
        {SECTIONS.map((s) => {
          if (!visibleSections.has(s)) return null;
          const items = grouped.get(s) ?? [];
          if (items.length === 0 && lowerQuery) return null;
          const isCollapsed = collapsed.has(s);
          return (
            <div key={s} className="group">
              <button
                className="group-header"
                onClick={() => toggleCollapse(s)}
                style={{ borderLeft: `4px solid ${SECTION_COLORS[s]}` }}
              >
                <span className="group-caret">{isCollapsed ? "▸" : "▾"}</span>
                <span className="group-title">{s}</span>
                <span className="group-count">{items.length}</span>
              </button>
              {!isCollapsed && (
                <ul className="group-items">
                  {items.map((c) => (
                    <li
                      key={c.iso}
                      className={`item ${
                        selectedIso === c.iso ? "item-selected" : ""
                      }`}
                      onClick={() =>
                        onSelect(selectedIso === c.iso ? null : c.iso)
                      }
                    >
                      <span className="item-concept">{c.concept}</span>
                      <span className="item-country">{c.country}</span>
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
