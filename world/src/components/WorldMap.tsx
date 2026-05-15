import { useMemo, useRef, useState } from "react";
import { useWorldGeo } from "../hooks/useWorldGeo";
import type { ConceptMarker } from "../hooks/useWorldGeo";
import { concepts, conceptsByIso } from "../data/concepts";
import { SECTION_COLORS, type Section } from "../types";

function shade(hex: string, factor: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 0xff) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 0xff) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((n & 0xff) * factor)));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

export type MapMode = "browse" | "game" | "conquest";

interface WorldMapProps {
  mode: MapMode;
  visibleSections: Set<Section>;
  selectedIso?: string | null;
  highlightedIso?: string | null;
  flashIso?: { iso: string; kind: "correct" | "wrong" } | null;
  onCountryClick?: (iso: string | null) => void;
  onCountryHover?: (iso: string | null) => void;

  // Conquest mode props
  ownership?: Map<string, string>;
  attackableIsos?: Set<string>;
  selectedFromIso?: string | null;
}

interface ViewTransform {
  k: number;
  tx: number;
  ty: number;
}

const MIN_SCALE = 1;
const MAX_SCALE = 12;

export function WorldMap({
  mode,
  visibleSections,
  selectedIso,
  highlightedIso,
  flashIso,
  onCountryClick,
  onCountryHover,
  ownership,
  attackableIsos,
  selectedFromIso,
}: WorldMapProps) {
  const geo = useWorldGeo();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [view, setView] = useState<ViewTransform>({ k: 1, tx: 0, ty: 0 });
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origTx: number;
    origTy: number;
    moved: boolean;
  } | null>(null);

  const conceptIsoToSection = useMemo(() => {
    const m = new Map<string, Section>();
    for (const c of concepts) m.set(c.iso, c.section);
    return m;
  }, []);

  const visibleIsos = useMemo(() => {
    const s = new Set<string>();
    for (const c of concepts) {
      if (visibleSections.has(c.section)) s.add(c.iso);
    }
    return s;
  }, [visibleSections]);

  if (!geo) {
    return <div className="map-loading">Loading map…</div>;
  }

  const { width, height, countries, markers } = geo;

  const svgPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const inv = pt.matrixTransform(ctm.inverse());
    return { x: inv.x, y: inv.y };
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const { x, y } = svgPoint(e.clientX, e.clientY);
    const factor = Math.exp(-e.deltaY * 0.0015);
    setView((v) => {
      const nk = Math.max(MIN_SCALE, Math.min(MAX_SCALE, v.k * factor));
      const realFactor = nk / v.k;
      const ntx = x - realFactor * (x - v.tx);
      const nty = y - realFactor * (y - v.ty);
      return { k: nk, tx: ntx, ty: nty };
    });
  };

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origTx: view.tx,
      origTy: view.ty,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (!dragRef.current.moved && Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }
    if (dragRef.current.moved) {
      const ctm = svgRef.current!.getScreenCTM();
      const scaleX = ctm ? 1 / ctm.a : 1;
      const scaleY = ctm ? 1 / ctm.d : 1;
      setView({
        k: view.k,
        tx: dragRef.current.origTx + dx * scaleX,
        ty: dragRef.current.origTy + dy * scaleY,
      });
    }
  };

  const handleMouseUp = () => {
    dragRef.current = null;
  };

  const handleBackgroundClick = () => {
    if (dragRef.current?.moved) return;
    onCountryClick?.(null);
  };

  const handleCountryClick = (iso: string) => {
    if (dragRef.current?.moved) return;
    onCountryClick?.(iso);
  };

  const resetView = () => setView({ k: 1, tx: 0, ty: 0 });
  const zoomIn = () =>
    setView((v) => {
      const nk = Math.min(MAX_SCALE, v.k * 1.5);
      const f = nk / v.k;
      return {
        k: nk,
        tx: width / 2 - f * (width / 2 - v.tx),
        ty: height / 2 - f * (height / 2 - v.ty),
      };
    });
  const zoomOut = () =>
    setView((v) => {
      const nk = Math.max(MIN_SCALE, v.k / 1.5);
      const f = nk / v.k;
      return {
        k: nk,
        tx: width / 2 - f * (width / 2 - v.tx),
        ty: height / 2 - f * (height / 2 - v.ty),
      };
    });

  const flashCountryIso = flashIso?.iso ?? null;

  const renderCountryFill = (iso: string, hasConcept: boolean): string => {
    if (mode === "browse") {
      if (!hasConcept) return "#1a1f2e";
      if (!visibleIsos.has(iso)) return "#1a1f2e";
      const section = conceptIsoToSection.get(iso);
      const color = section ? SECTION_COLORS[section] : "#1a1f2e";
      return iso === selectedIso ? color : `${color}55`;
    }
    if (mode === "conquest") {
      if (!hasConcept) return "#0f1424";
      if (!visibleIsos.has(iso)) return "#0f1424";
      if (iso === flashCountryIso) {
        return flashIso!.kind === "correct" ? "#22c55e" : "#ef4444";
      }
      const owner = ownership?.get(iso);
      if (!owner) return "#1f2937";
      if (iso === selectedFromIso) return shade(owner, 1.25);
      if (attackableIsos?.has(iso)) return shade(owner, 0.85);
      return owner;
    }
    if (iso === flashCountryIso) {
      return flashIso!.kind === "correct" ? "#22c55e" : "#ef4444";
    }
    if (iso === highlightedIso) return "#facc15";
    return "#1f2937";
  };

  const renderCountryStroke = (iso: string): string => {
    if (mode === "browse") {
      if (iso === selectedIso) return "#ffffff";
      return "#0b1020";
    }
    if (mode === "conquest") {
      if (iso === selectedFromIso) return "#ffffff";
      if (attackableIsos?.has(iso)) return "#fef9c3";
      if (iso === flashCountryIso) return "#ffffff";
      if (iso === highlightedIso) return "#cbd5e1";
      return "#0b1020";
    }
    if (iso === flashCountryIso) return "#ffffff";
    if (iso === highlightedIso) return "#fef9c3";
    return "#0b1020";
  };

  const renderCountryStrokeWidth = (iso: string): number => {
    if (mode === "conquest") {
      if (iso === selectedFromIso) return 1.5 / Math.sqrt(view.k);
      if (attackableIsos?.has(iso)) return 1.0 / Math.sqrt(view.k);
    }
    return 0.4 / Math.sqrt(view.k);
  };

  const renderMarker = (m: ConceptMarker) => {
    if (mode === "conquest") return null;
    const concept = conceptsByIso.get(m.iso);
    if (!concept) return null;
    if (!visibleSections.has(concept.section)) return null;
    const selected = m.iso === selectedIso;
    const flashed = m.iso === flashCountryIso;
    const highlighted = m.iso === highlightedIso;

    let fill = "#94a3b8";
    let stroke = "#0b1020";
    let r = mode === "browse" ? 4.2 : 3.4;

    if (mode === "browse") {
      fill = SECTION_COLORS[concept.section];
      stroke = "#0b1020";
      if (selected) {
        r = 6;
        stroke = "#ffffff";
      }
    } else {
      fill = "#cbd5e1";
      stroke = "#0b1020";
      if (flashed) {
        fill = flashIso!.kind === "correct" ? "#22c55e" : "#ef4444";
        stroke = "#ffffff";
        r = 7;
      } else if (highlighted) {
        fill = "#facc15";
        r = 6;
      }
    }

    return (
      <circle
        key={m.iso}
        cx={m.x}
        cy={m.y}
        r={r / Math.sqrt(view.k)}
        fill={fill}
        stroke={stroke}
        strokeWidth={0.8 / Math.sqrt(view.k)}
        className="map-marker"
        onClick={(e) => {
          e.stopPropagation();
          handleCountryClick(m.iso);
        }}
        onMouseEnter={() => onCountryHover?.(m.iso)}
        onMouseLeave={() => onCountryHover?.(null)}
      />
    );
  };

  return (
    <div className="map-wrap">
      <svg
        ref={svgRef}
        className="map-svg"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleBackgroundClick}
      >
        <rect width={width} height={height} fill="#0b1020" />
        <g transform={`translate(${view.tx} ${view.ty}) scale(${view.k})`}>
          {countries.map((c) => {
            const hasConcept = conceptsByIso.has(c.isoNumeric);
            return (
              <path
                key={c.isoNumeric + "-" + c.countryName}
                d={c.pathD}
                fill={renderCountryFill(c.isoNumeric, hasConcept)}
                stroke={renderCountryStroke(c.isoNumeric)}
                strokeWidth={renderCountryStrokeWidth(c.isoNumeric)}
                className={hasConcept ? "country country-active" : "country"}
                onClick={(e) => {
                  if (!hasConcept) return;
                  e.stopPropagation();
                  handleCountryClick(c.isoNumeric);
                }}
                onMouseEnter={() =>
                  hasConcept ? onCountryHover?.(c.isoNumeric) : undefined
                }
                onMouseLeave={() => onCountryHover?.(null)}
              />
            );
          })}
          {markers.map(renderMarker)}
        </g>
      </svg>
      <div className="map-controls">
        <button onClick={zoomIn} aria-label="Zoom in">＋</button>
        <button onClick={zoomOut} aria-label="Zoom out">－</button>
        <button onClick={resetView} aria-label="Reset view">⟲</button>
      </div>
    </div>
  );
}
