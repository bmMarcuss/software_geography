export type Section =
  | "SQL Server"
  | ".NET"
  | "JavaScript/TypeScript"
  | "Front-end"
  | "Backend Node.js"
  | "Architecture"
  | "DevOps & Cloud"
  | "Security"
  | "Testing & QA"
  | "Observability";

export interface Concept {
  concept: string;
  country: string;
  iso: string;
  section: Section;
  explanation: string;
}

export const SECTIONS: Section[] = [
  "SQL Server",
  ".NET",
  "JavaScript/TypeScript",
  "Front-end",
  "Backend Node.js",
  "Architecture",
  "DevOps & Cloud",
  "Security",
  "Testing & QA",
  "Observability",
];

export const SECTION_COLORS: Record<Section, string> = {
  "SQL Server": "#ef4444",
  ".NET": "#8b5cf6",
  "JavaScript/TypeScript": "#f59e0b",
  "Front-end": "#10b981",
  "Backend Node.js": "#06b6d4",
  Architecture: "#a855f7",
  "DevOps & Cloud": "#3b82f6",
  Security: "#ec4899",
  "Testing & QA": "#22c55e",
  Observability: "#f97316",
};
