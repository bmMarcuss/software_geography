import { useEffect, useMemo, useState } from "react";
import { feature, neighbors } from "topojson-client";
import { geoEqualEarth, geoPath, geoCentroid } from "d3-geo";
import type {
  Feature,
  FeatureCollection,
  Geometry,
  GeoJsonProperties,
} from "geojson";
import type { GeometryObject, Topology } from "topojson-specification";
import { fallbackCentroids } from "../data/centroids";
import { concepts } from "../data/concepts";
import worldDataUrl from "world-atlas/countries-50m.json?url";

const WIDTH = 1000;
const HEIGHT = 520;

const normalizeIso = (id: string | number | undefined): string => {
  if (id === undefined || id === null) return "";
  const s = String(id);
  if (s === "-99") return "XKX";
  const n = parseInt(s, 10);
  if (Number.isNaN(n)) return s;
  return n.toString().padStart(3, "0");
};

export interface CountryFeature
  extends Feature<Geometry, GeoJsonProperties> {
  isoNumeric: string;
  countryName: string;
  pathD: string;
  centroid: [number, number] | null;
}

export interface ConceptMarker {
  iso: string;
  x: number;
  y: number;
}

export interface WorldGeo {
  width: number;
  height: number;
  countries: CountryFeature[];
  markers: ConceptMarker[];
  countryByIso: Map<string, CountryFeature>;
  adjacency: Map<string, string[]>;
}

export function useWorldGeo(): WorldGeo | null {
  const [topology, setTopology] = useState<Topology | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(worldDataUrl)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setTopology(data as Topology);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return useMemo(() => {
    if (!topology) return null;

    const fc = feature(
      topology,
      topology.objects.countries
    ) as unknown as FeatureCollection;

    const projection = geoEqualEarth().fitSize(
      [WIDTH, HEIGHT],
      fc as unknown as Parameters<ReturnType<typeof geoEqualEarth>["fitSize"]>[1]
    );
    const path = geoPath(projection);

    const countries: CountryFeature[] = fc.features.map((f) => {
      const iso = normalizeIso(f.id as string | number | undefined);
      const name = (f.properties as { name?: string } | null)?.name ?? "";
      const c = geoCentroid(f);
      const projected = projection(c);
      return {
        ...f,
        isoNumeric: iso,
        countryName: name,
        pathD: path(f) ?? "",
        centroid: projected ? [projected[0], projected[1]] : null,
      };
    });

    const countryByIso = new Map(countries.map((c) => [c.isoNumeric, c]));

    const conceptIsos = new Set(concepts.map((c) => c.iso));
    const conceptCountriesWithCentroid = concepts
      .map((c) => {
        const cf = countryByIso.get(c.iso);
        if (cf?.centroid) return { iso: c.iso, x: cf.centroid[0], y: cf.centroid[1] };
        const fb = fallbackCentroids[c.iso];
        if (fb) {
          const p = projection(fb);
          if (p) return { iso: c.iso, x: p[0], y: p[1] };
        }
        return null;
      })
      .filter((m): m is { iso: string; x: number; y: number } => m !== null);

    const geometries = topology.objects.countries as unknown as {
      geometries: GeometryObject[];
    };
    const topoNeighbors = neighbors(geometries.geometries);
    const indexToIso = geometries.geometries.map((g) =>
      normalizeIso((g as { id?: string | number }).id)
    );
    const adjacency = new Map<string, string[]>();
    for (let i = 0; i < geometries.geometries.length; i++) {
      const iso = indexToIso[i];
      if (!conceptIsos.has(iso)) continue;
      const neighborIsos = topoNeighbors[i]
        .map((j) => indexToIso[j])
        .filter((n) => conceptIsos.has(n) && n !== iso);
      adjacency.set(iso, neighborIsos);
    }
    // Distance fallback for isolated concept countries (islands, etc.)
    const NEAREST_FALLBACK = 4;
    for (const iso of conceptIsos) {
      const current = adjacency.get(iso) ?? [];
      if (current.length >= 2) {
        adjacency.set(iso, current);
        continue;
      }
      const me = conceptCountriesWithCentroid.find((m) => m.iso === iso);
      if (!me) {
        adjacency.set(iso, current);
        continue;
      }
      const distances = conceptCountriesWithCentroid
        .filter((m) => m.iso !== iso && !current.includes(m.iso))
        .map((m) => ({
          iso: m.iso,
          d: Math.hypot(m.x - me.x, m.y - me.y),
        }))
        .sort((a, b) => a.d - b.d)
        .slice(0, NEAREST_FALLBACK - current.length)
        .map((m) => m.iso);
      adjacency.set(iso, [...current, ...distances]);
    }

    const markers: ConceptMarker[] = concepts.map((c) => {
      const country = countryByIso.get(c.iso);
      if (country?.centroid) {
        return { iso: c.iso, x: country.centroid[0], y: country.centroid[1] };
      }
      const fallback = fallbackCentroids[c.iso];
      if (fallback) {
        const p = projection(fallback);
        if (p) return { iso: c.iso, x: p[0], y: p[1] };
      }
      return { iso: c.iso, x: -100, y: -100 };
    });

    return { width: WIDTH, height: HEIGHT, countries, markers, countryByIso, adjacency };
  }, [topology]);
}
