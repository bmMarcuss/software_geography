import { useEffect, useMemo, useState } from "react";
import { feature } from "topojson-client";
import { geoEqualEarth, geoPath, geoCentroid } from "d3-geo";
import type {
  Feature,
  FeatureCollection,
  Geometry,
  GeoJsonProperties,
} from "geojson";
import type { Topology } from "topojson-specification";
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

    return { width: WIDTH, height: HEIGHT, countries, markers, countryByIso };
  }, [topology]);
}
