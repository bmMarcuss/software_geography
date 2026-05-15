import type { MCQuestion, QuestionPool } from "./types";
import { concepts } from "../concepts";

// Section files are authored in parallel and may not all exist yet at runtime.
// We dynamically merge whichever modules resolve.
const importedPools: QuestionPool[] = [];

async function loadPool(loader: () => Promise<{ questions: QuestionPool }>) {
  try {
    const mod = await loader();
    importedPools.push(mod.questions);
  } catch {
    /* file missing — skipped */
  }
}

const pool: QuestionPool = {};
let loaded = false;

export async function ensureQuestionsLoaded(): Promise<void> {
  if (loaded) return;
  await Promise.all([
    loadPool(() => import("./sql-server")),
    loadPool(() => import("./dotnet")),
    loadPool(() => import("./javascript")),
    loadPool(() => import("./front-end")),
    loadPool(() => import("./backend-node")),
    loadPool(() => import("./architecture")),
    loadPool(() => import("./devops-cloud")),
    loadPool(() => import("./security")),
    loadPool(() => import("./testing-qa")),
    loadPool(() => import("./observability")),
  ]);
  for (const p of importedPools) {
    for (const [iso, qs] of Object.entries(p)) {
      pool[iso] = qs;
    }
  }
  loaded = true;
}

function placeholderQuestionsFor(iso: string): MCQuestion[] {
  const c = concepts.find((x) => x.iso === iso);
  const topic = c?.concept ?? "this concept";
  return Array.from({ length: 10 }, (_, i) => ({
    q: `(placeholder #${i + 1}) Which best describes ${topic}?`,
    a: [
      c?.explanation?.slice(0, 90) ?? "(no description available)",
      "An unrelated tangential idea",
      "A common but incorrect misconception",
      "A different concept entirely",
    ] as [string, string, string, string],
    correct: 0,
  }));
}

export function getQuestionsForIso(iso: string): MCQuestion[] {
  return pool[iso] ?? placeholderQuestionsFor(iso);
}

export function hasRealQuestions(iso: string): boolean {
  return iso in pool;
}

export type { MCQuestion, QuestionPool };
