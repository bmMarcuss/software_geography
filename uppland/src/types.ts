export type Category =
  | "Array"
  | "String"
  | "Matrix"
  | "Binary Search"
  | "Graph"
  | "Trees"
  | "Hash · Recursion · Linked List"
  | "Stack & Queue"
  | "Heap & Trie"
  | "Dynamic Programming"
  | "Bit & Math";

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Problem {
  lc: number;
  name: string;
  difficulty: Difficulty;
  category: Category;
  prompt: string;
  approach: string;
  location: string;
  lat: number;
  lng: number;
}

export const CATEGORIES: Category[] = [
  "Array",
  "String",
  "Matrix",
  "Binary Search",
  "Graph",
  "Trees",
  "Hash · Recursion · Linked List",
  "Stack & Queue",
  "Heap & Trie",
  "Dynamic Programming",
  "Bit & Math",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Array: "#b85c38",
  String: "#c98a47",
  Matrix: "#9c6b3f",
  "Binary Search": "#6b8e6b",
  Graph: "#4a7a7e",
  Trees: "#5c7a3e",
  "Hash · Recursion · Linked List": "#7e5c8a",
  "Stack & Queue": "#a83e58",
  "Heap & Trie": "#c47e3a",
  "Dynamic Programming": "#3e6e8a",
  "Bit & Math": "#7a5240",
};

export const DIFFICULTY_GLYPH: Record<Difficulty, string> = {
  Easy: "·",
  Medium: "··",
  Hard: "···",
};
