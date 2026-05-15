#!/usr/bin/env node
// Sync lat/lng for problems.ts using OSM Nominatim.
// Usage: node scripts/sync-coords.mjs [--dry-run] [--only=<location>] [--force] [--dedupe]

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROBLEMS_PATH = resolve(__dirname, "../src/data/problems.ts");
const CACHE_PATH = resolve(__dirname, ".coord-cache.json");
const UA = "software-geography-uppland-sync/1.0 (https://github.com/local)";
const SLEEP_MS = 1100;
const NOMINATIM = "https://nominatim.openstreetmap.org/search";

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const FORCE = args.includes("--force");
const DEDUPE = args.includes("--dedupe");
const ONLY = (args.find(a => a.startsWith("--only=")) || "").slice("--only=".length) || null;

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const round5 = (n) => Math.round(Number(n) * 1e5) / 1e5;

async function loadCache() {
  if (!existsSync(CACHE_PATH)) return {};
  try { return JSON.parse(await readFile(CACHE_PATH, "utf8")); }
  catch { return {}; }
}
async function saveCache(cache) {
  await mkdir(dirname(CACHE_PATH), { recursive: true });
  await writeFile(CACHE_PATH, JSON.stringify(cache, null, 2), "utf8");
}

// Extract { location, lat, lng } from each problem line.
// Lines look like: { lc: 1, ..., location: "Foo", lat: 59.85, lng: 17.68 },
function extractEntries(src) {
  const re = /location:\s*"([^"]+)"\s*,\s*lat:\s*(-?\d+(?:\.\d+)?)\s*,\s*lng:\s*(-?\d+(?:\.\d+)?)/g;
  const out = [];
  let m;
  while ((m = re.exec(src)) !== null) {
    out.push({ location: m[1], lat: Number(m[2]), lng: Number(m[3]) });
  }
  return out;
}

// Compound Swedish suffixes that often glue onto a neighbourhood name:
// "Rosendalsskolan" = Rosendal + s + skolan. We strip these greedily.
const COMPOUND_SUFFIXES = [
  "skolan", "skola", "gymnasiet", "hallen", "badet", "vallen",
  "parken", "stugan", "torget", "höghus", "vattentorn", "vattentornet",
  "brandstation", "bibliotek", "biblioteket", "kyrka", "kyrkan",
  "kyrkogård", "kyrkogården", "ishall", "ishallen", "rondellen",
  "ängen", "centrum", "station", "stationen", "gatan", "vägen",
  "torg", "park", "hage"
];
// Map a stripped stem to its likely canonical neighbourhood name.
const STEM_FIXUPS = {
  "tunabackar": "Tuna Backar", "tunabackars": "Tuna Backar",
  "stenhag": "Stenhagen", "stenhags": "Stenhagen",
  "flogsta": "Flogsta", "rosendals": "Rosendal", "rosendal": "Rosendal",
  "gränby": "Gränby", "luthag": "Luthagen", "luthags": "Luthagen",
  "sunnersta": "Sunnersta", "sävja": "Sävja", "bergsbrunna": "Bergsbrunna",
  "eklundshov": "Eklundshov", "eklundshovs": "Eklundshov",
  "tuna backars": "Tuna Backar"
};

function stripCompoundSuffix(word) {
  const lower = word.toLowerCase();
  for (const suf of COMPOUND_SUFFIXES) {
    if (lower.endsWith(suf) && lower.length > suf.length + 2) {
      let stem = word.slice(0, -suf.length);
      // Trim trailing connecting 's' if present: "Rosendals" -> "Rosendal"
      const stemLower = stem.toLowerCase();
      const fixed = STEM_FIXUPS[stemLower] || STEM_FIXUPS[stemLower.replace(/s$/, "")];
      if (fixed) return fixed;
      if (stem.toLowerCase().endsWith("s") && stem.length > 3) stem = stem.slice(0, -1);
      return stem;
    }
  }
  return null;
}

// Manual overrides for generic Swedish names that OSM doesn't link to Uppsala
// (e.g. "Domkyrkan" is generic; "Uppsala domkyrka" finds the cathedral).
// Each entry maps a location to a query that resolves correctly.
const MANUAL_QUERIES = {
  "Domkyrkan": "Uppsala domkyrka, Sweden",
  "Knivsta": "Knivsta, Knivsta kommun, Sweden",
  "Knivsta kyrka": "Knivsta kyrka, Knivsta kommun, Sweden",
  "Vassunda kyrka": "Vassunda kyrka, Knivsta kommun, Sweden",
  "Stadshuset": "Uppsala stadshus, Sweden",
  "Resecentrum": "Uppsala Centralstation, Sweden",
  "SLU Universitetshus": "Ulls hus, SLU, Uppsala, Sweden",
  "Stadsskogens reservat": "Stadsskogen naturreservat, Uppsala, Sweden",
  "Fyrisån vid Nybron": "Nybron, Uppsala, Sweden",
  "Tuna backars kyrka": "Tunabergskyrkan, Uppsala, Sweden",
  "Tunabackars bibliotek": "Tunabackars bibliotek, Tuna Backar, Uppsala, Sweden",
  "Vattentornet Gränby": "Gränby vattentorn, Uppsala, Sweden",
};

function buildQueries(loc) {
  const variants = new Set();
  const push = (q) => variants.add(q);

  if (MANUAL_QUERIES[loc]) push(MANUAL_QUERIES[loc]);

  push(`${loc}, Uppsala, Sweden`);

  // Strip parenthetical: "Triangeln (Luthagen)" -> "Triangeln, Luthagen, Uppsala, Sweden"
  const parenMatch = loc.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    const base = parenMatch[1].trim();
    const inner = parenMatch[2].trim();
    push(`${base}, ${inner}, Uppsala, Sweden`);
    push(`${base}, Uppsala, Sweden`);
    push(`${inner}, Uppsala, Sweden`);
  }

  // Strip trailing space-separated suffixes one at a time
  const spaceSuffixes = [" torget", " torg", " kyrka", " kyrkan", " skolan", " skola",
                         " IP", " centrum", " bibliotek", " gatan", " station",
                         " hage", " hallen", " hall", " badet", " park", " brygga",
                         " villastad", " vattentorn", " höghus"];
  for (const suf of spaceSuffixes) {
    if (loc.toLowerCase().endsWith(suf.toLowerCase())) {
      const stripped = loc.slice(0, -suf.length).trim();
      if (stripped) {
        push(`${stripped}, Uppsala, Sweden`);
        push(`${stripped}, Uppsala kommun, Sweden`);
      }
    }
  }

  // Compound-word splitting on the LAST word
  // e.g. "Rosendalsskolan" -> "Rosendal", "Gränbybadet" -> "Gränby"
  const words = loc.split(/\s+/);
  const last = words[words.length - 1];
  const stem = stripCompoundSuffix(last);
  if (stem) {
    const rest = words.slice(0, -1).join(" ");
    const q = rest ? `${rest} ${stem}`.trim() : stem;
    push(`${q}, Uppsala, Sweden`);
    push(`${q}, Uppsala kommun, Sweden`);
  }
  // Also try splitting the whole loc if it's a single compound word
  const wholeStem = stripCompoundSuffix(loc);
  if (wholeStem && wholeStem !== loc) {
    push(`${wholeStem}, Uppsala, Sweden`);
  }

  // Reverse word order: "Tuna backars kyrka" -> "Tunabackarskyrka" / "Tunabackars kyrka"
  if (words.length >= 2) {
    const lastTwoConcat = words.slice(-2).join("");
    push(`${lastTwoConcat}, Uppsala, Sweden`);
    // Also try "X kyrka" reformatted to "Y kyrka" where Y is concatenated stem
    const allButLast = words.slice(0, -1).join("");
    push(`${allButLast} ${last}, Uppsala, Sweden`);
  }
  // Possessive stem: "Stadsskogens reservat" -> "Stadsskogen"
  if (loc.toLowerCase().endsWith("s reservat") || loc.toLowerCase().endsWith("s reservatet")) {
    const stem = words[0].replace(/s$/i, "");
    push(`${stem}, Uppsala, Sweden`);
  }
  // Generic Swedish "Foo-huset" -> "Uppsala foo" e.g. "Stadshuset" -> "Uppsala stadshus"
  if (/huset$/i.test(loc)) {
    const stripped = loc.slice(0, -3); // drop "et"
    push(`Uppsala ${stripped}, Sweden`);
    push(`${stripped}, Uppsala, Sweden`);
  }

  // Strip leading brand/POI tokens for chain businesses
  const brands = ["Coop Forum ", "Coop ", "ICA Maxi ", "ICA ", "Hertz ",
                  "OK Q8 ", "Q8 ", "OKQ8 ", "Volvo Truck ", "Volvo ",
                  "Mio ", "Stadium Outlet ", "Stadium ", "Circle K "];
  for (const b of brands) {
    if (loc.toLowerCase().startsWith(b.toLowerCase())) {
      const rest = loc.slice(b.length).trim();
      if (rest) {
        push(`${rest}, Uppsala, Sweden`);
        push(`${b.trim()}, ${rest}, Uppsala, Sweden`);
      }
    }
  }

  // Uppsala kommun fallback
  push(`${loc}, Uppsala kommun, Sweden`);

  // If location contains a comma or parentheses, also try just the first token
  const firstToken = loc.split(/[(,]/)[0].trim();
  if (firstToken && firstToken !== loc) {
    push(`${firstToken}, Uppsala, Sweden`);
  }

  return [...variants];
}

// Score a result so we prefer named places over coincidentally-named streets.
// Higher = better. We deliberately reward place/admin/amenity classes.
function scoreResult(r, query) {
  let s = 0;
  const cls = r.class || "";
  const typ = r.type || "";
  if (cls === "place") {
    // village/town/suburb/neighbourhood/hamlet rank above isolated_dwelling
    if (["city", "town", "village", "suburb", "neighbourhood"].includes(typ)) s += 60;
    else if (["hamlet", "isolated_dwelling", "locality"].includes(typ)) s += 40;
    else s += 30;
  } else if (cls === "boundary" && typ === "administrative") s += 50;
  else if (cls === "amenity" || cls === "leisure" || cls === "tourism" || cls === "shop" || cls === "building") s += 35;
  else if (cls === "highway") s += 10;
  else s += 15;
  // Penalize highway results when query is a single word (e.g. "Alsike" → "Alsikegatan")
  const qFirst = query.split(/[,(]/)[0].trim().toLowerCase();
  const name = (r.name || "").toLowerCase();
  if (cls === "highway" && name !== qFirst && name.startsWith(qFirst)) s -= 25;
  // Add importance as tiebreaker
  s += Number(r.importance || 0) * 5;
  return s;
}

async function nominatimSearch(q) {
  const url = new URL(NOMINATIM);
  url.searchParams.set("q", q);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "5");
  url.searchParams.set("viewbox", "17.0,60.3,18.2,59.5");
  url.searchParams.set("bounded", "1");
  url.searchParams.set("countrycodes", "se");
  const res = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "sv,en" } });
  if (!res.ok) {
    console.warn(`  HTTP ${res.status} for "${q}"`);
    return null;
  }
  const data = await res.json();
  if (!Array.isArray(data) || data.length === 0) return null;
  // Pick highest-scoring result, not just the first.
  const ranked = data.map(r => ({ r, s: scoreResult(r, q) })).sort((a, b) => b.s - a.s);
  const best = ranked[0].r;
  return { lat: round5(best.lat), lng: round5(best.lon), display: best.display_name, kind: `${best.class}:${best.type}` };
}

async function lookup(loc) {
  const queries = buildQueries(loc);
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    process.stdout.write(`  try: "${q}" ... `);
    const hit = await nominatimSearch(q);
    await sleep(SLEEP_MS);
    if (hit) {
      console.log(`OK (${hit.lat}, ${hit.lng})`);
      return { ...hit, source: i === 0 ? "primary" : "fallback", query: q };
    }
    console.log("miss");
  }
  return null;
}

function applyUpdates(src, updates) {
  let out = src;
  let changed = 0;
  for (const u of updates) {
    // Escape regex special chars in location string
    const locEsc = u.location.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(
      `(location:\\s*"${locEsc}"\\s*,\\s*lat:\\s*)(-?\\d+(?:\\.\\d+)?)(\\s*,\\s*lng:\\s*)(-?\\d+(?:\\.\\d+)?)`,
      "g"
    );
    let replacedHere = 0;
    out = out.replace(re, (_m, p1, _oldLat, p3, _oldLng) => {
      replacedHere++;
      return `${p1}${u.lat}${p3}${u.lng}`;
    });
    if (replacedHere === 0) console.warn(`  WARN: no line matched for "${u.location}"`);
    else changed += replacedHere;
  }
  return { out, changed };
}

// Simple deterministic string hash (sum of char codes).
function hashName(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h += name.charCodeAt(i);
  return h;
}

// Group entries by their (lat, lng) rounded to 5 decimals. For each group of
// size > 1, keep the first (sorted by location name) at the original coord and
// offset the rest by a deterministic vector based on the location name.
// Returns { updates: [{ location, lat, lng }], groups, offset }.
function computeDedupeUpdates(entries) {
  const groups = new Map();
  for (const e of entries) {
    const key = `${round5(e.lat)},${round5(e.lng)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(e);
  }
  const updates = [];
  let dupGroups = 0;
  let offset = 0;
  for (const [, group] of groups) {
    if (group.length <= 1) continue;
    dupGroups++;
    group.sort((a, b) => a.location.localeCompare(b.location, "sv"));
    for (let i = 1; i < group.length; i++) {
      const e = group[i];
      const angle = (hashName(e.location) % 360) * Math.PI / 180;
      const mag = 0.0003 * (1 + (i % 3));
      const lat = round5(e.lat + Math.sin(angle) * mag);
      const lng = round5(e.lng + Math.cos(angle) * mag);
      updates.push({ location: e.location, lat, lng });
      offset++;
    }
  }
  return { updates, dupGroups, offset };
}

async function runDedupe() {
  const src = await readFile(PROBLEMS_PATH, "utf8");
  const entries = extractEntries(src);
  console.log(`Dedupe: scanning ${entries.length} problem lines`);
  const { updates, dupGroups, offset } = computeDedupeUpdates(entries);
  console.log(`Found ${dupGroups} duplicate groups; ${offset} entries to offset`);
  if (updates.length === 0) {
    console.log("No changes needed.");
    return;
  }
  const { out, changed } = applyUpdates(src, updates);
  if (DRY) {
    console.log(`--dry-run: would update ${changed} lines, not writing`);
  } else {
    await writeFile(PROBLEMS_PATH, out, "utf8");
    console.log(`Wrote ${PROBLEMS_PATH} (${changed} lines updated)`);
  }
  // Verify uniqueness after offset
  const after = extractEntries(out);
  const seen = new Set();
  let dupsAfter = 0;
  for (const e of after) {
    const k = `${round5(e.lat)},${round5(e.lng)}`;
    if (seen.has(k)) dupsAfter++;
    seen.add(k);
  }
  console.log(`Post-dedupe: ${seen.size} unique coords, ${dupsAfter} duplicate lines remain`);
}

async function main() {
  if (DEDUPE) {
    await runDedupe();
    return;
  }
  const src = await readFile(PROBLEMS_PATH, "utf8");
  const entries = extractEntries(src);
  const uniqueLocs = [...new Set(entries.map(e => e.location))];
  console.log(`Found ${entries.length} problem lines, ${uniqueLocs.length} unique locations`);

  const cache = FORCE ? {} : await loadCache();
  const stats = { cached: 0, primary: 0, fallback: 0, failed: [] };
  const updates = [];
  const failedOrig = new Map(entries.map(e => [e.location, { lat: e.lat, lng: e.lng }]));

  const targets = ONLY ? uniqueLocs.filter(l => l === ONLY) : uniqueLocs;
  if (ONLY && targets.length === 0) {
    console.error(`No location matches --only="${ONLY}"`);
    process.exit(1);
  }

  for (const loc of targets) {
    if (!FORCE && cache[loc]) {
      const c = cache[loc];
      console.log(`[cache] ${loc} -> (${c.lat}, ${c.lng})`);
      stats.cached++;
      updates.push({ location: loc, lat: c.lat, lng: c.lng });
      continue;
    }
    console.log(`[query] ${loc}`);
    const hit = await lookup(loc);
    if (!hit) {
      const orig = failedOrig.get(loc);
      console.warn(`  FAILED: "${loc}" — keeping original (${orig.lat}, ${orig.lng})`);
      stats.failed.push({ location: loc, lastTried: buildQueries(loc).slice(-1)[0] });
      continue;
    }
    cache[loc] = { lat: hit.lat, lng: hit.lng, source: hit.source, query: hit.query, queried_at: new Date().toISOString() };
    if (hit.source === "primary") stats.primary++; else stats.fallback++;
    updates.push({ location: loc, lat: hit.lat, lng: hit.lng });
    await saveCache(cache);
  }

  await saveCache(cache);

  const { out, changed } = applyUpdates(src, updates);
  console.log(`\n${changed} problem lines would be updated`);

  if (DRY) {
    console.log("--dry-run: not writing problems.ts");
  } else if (ONLY) {
    // Still allow single-loc write
    await writeFile(PROBLEMS_PATH, out, "utf8");
    console.log(`Wrote ${PROBLEMS_PATH}`);
  } else {
    await writeFile(PROBLEMS_PATH, out, "utf8");
    console.log(`Wrote ${PROBLEMS_PATH}`);
  }

  console.log("\n=== Summary ===");
  console.log(`Primary matches : ${stats.primary}`);
  console.log(`Fallback matches: ${stats.fallback}`);
  console.log(`Served from cache: ${stats.cached}`);
  console.log(`Failed (kept original): ${stats.failed.length}`);
  if (stats.failed.length) {
    console.log("\nFailed locations:");
    for (const f of stats.failed) console.log(`  - "${f.location}" (last tried: "${f.lastTried}")`);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
