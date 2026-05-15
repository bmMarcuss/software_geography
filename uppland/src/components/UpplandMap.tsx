import { memo, useCallback, useMemo } from "react";
import { MapContainer, TileLayer, CircleMarker, useMapEvents } from "react-leaflet";
import type { LatLngBoundsLiteral, LatLngTuple, LeafletMouseEvent } from "leaflet";
import { problems, problemsByLc } from "../data/problems";
import { CATEGORY_COLORS, type Category } from "../types";

export type MapMode = "browse" | "game";

export interface MapFlash {
  correctLc: number;
  guessedLc: number | null;
  kind: "correct" | "wrong";
}

interface UpplandMapProps {
  mode: MapMode;
  visibleCategories: Set<Category>;
  selectedLc?: number | null;
  highlightedLc?: number | null;
  flash?: MapFlash | null;
  onMarkerClick?: (lc: number | null) => void;
  onMarkerHover?: (lc: number | null) => void;
}

interface MarkerStyle {
  fillColor: string;
  color: string;
  radius: number;
  weight: number;
}

interface ProblemMarkerProps {
  lc: number;
  lat: number;
  lng: number;
  fillColor: string;
  color: string;
  radius: number;
  weight: number;
  onClick: (lc: number) => void;
  onHover: (lc: number | null) => void;
}

const UPPSALA_CENTER: LatLngTuple = [59.8586, 17.6389];
const UPPSALA_BOUNDS: LatLngBoundsLiteral = [
  [59.55, 17.10],
  [60.25, 18.20],
];

const BASE_GAME_STYLE: MarkerStyle = {
  fillColor: "#6b6358",
  color: "#fdf6e3",
  radius: 6,
  weight: 1.5,
};

function BackgroundClickHandler({
  onBackground,
}: {
  onBackground: () => void;
}) {
  useMapEvents({
    click(_e: LeafletMouseEvent) {
      onBackground();
    },
  });
  return null;
}

const ProblemMarker = memo(function ProblemMarker({
  lc,
  lat,
  lng,
  fillColor,
  color,
  radius,
  weight,
  onClick,
  onHover,
}: ProblemMarkerProps) {
  return (
    <CircleMarker
      center={[lat, lng]}
      radius={radius}
      bubblingMouseEvents={false}
      pathOptions={{
        fillColor,
        color,
        weight,
        fillOpacity: 0.92,
        opacity: 1,
      }}
      eventHandlers={{
        click: () => onClick(lc),
        mouseover: () => onHover(lc),
        mouseout: () => onHover(null),
      }}
    />
  );
});

function styleFor(
  lc: number,
  mode: MapMode,
  selectedLc: number | null | undefined,
  highlightedLc: number | null | undefined,
  flash: MapFlash | null | undefined
): MarkerStyle {
  const problem = problemsByLc.get(lc);
  if (!problem) return BASE_GAME_STYLE;
  const flashCorrect = flash?.correctLc === lc;
  const flashGuessWrong =
    flash?.kind === "wrong" &&
    flash.guessedLc === lc &&
    flash.guessedLc !== flash.correctLc;
  const selected = selectedLc === lc;
  const highlighted = highlightedLc === lc;

  if (mode === "browse") {
    return {
      fillColor: CATEGORY_COLORS[problem.category],
      color: selected ? "#3a2a1a" : "#fdf6e3",
      radius: selected ? 10 : highlighted ? 9 : 7,
      weight: selected ? 3 : 1.5,
    };
  }
  if (flashGuessWrong) {
    return { fillColor: "#a83838", color: "#fdf6e3", radius: 11, weight: 3 };
  }
  if (flashCorrect) {
    return { fillColor: "#3f8a4f", color: "#fdf6e3", radius: 12, weight: 3 };
  }
  if (highlighted) {
    return { fillColor: "#c9a23f", color: "#fdf6e3", radius: 9, weight: 2 };
  }
  return BASE_GAME_STYLE;
}

function UpplandMapImpl({
  mode,
  visibleCategories,
  selectedLc,
  highlightedLc,
  flash,
  onMarkerClick,
  onMarkerHover,
}: UpplandMapProps) {
  const visibleMarkers = useMemo(
    () => problems.filter((p) => visibleCategories.has(p.category)),
    [visibleCategories]
  );

  const handleBackgroundClick = useCallback(() => {
    onMarkerClick?.(null);
  }, [onMarkerClick]);

  const handleMarkerClick = useCallback(
    (lc: number) => {
      onMarkerClick?.(lc);
    },
    [onMarkerClick]
  );

  const handleMarkerHover = useCallback(
    (lc: number | null) => {
      onMarkerHover?.(lc);
    },
    [onMarkerHover]
  );

  return (
    <div className="map-wrap">
      <MapContainer
        center={UPPSALA_CENTER}
        zoom={11}
        minZoom={9}
        maxZoom={18}
        maxBounds={UPPSALA_BOUNDS}
        maxBoundsViscosity={1.0}
        className="leaflet-map"
        scrollWheelZoom
        preferCanvas
        zoomAnimation
        markerZoomAnimation
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <BackgroundClickHandler onBackground={handleBackgroundClick} />
        {visibleMarkers.map((p) => {
          const style = styleFor(p.lc, mode, selectedLc, highlightedLc, flash);
          return (
            <ProblemMarker
              key={p.lc}
              lc={p.lc}
              lat={p.lat}
              lng={p.lng}
              fillColor={style.fillColor}
              color={style.color}
              radius={style.radius}
              weight={style.weight}
              onClick={handleMarkerClick}
              onHover={handleMarkerHover}
            />
          );
        })}
      </MapContainer>
    </div>
  );
}

export const UpplandMap = memo(UpplandMapImpl);
