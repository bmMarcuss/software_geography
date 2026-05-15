export interface MCQuestion {
  q: string;
  a: [string, string, string, string];
  correct: 0 | 1 | 2 | 3;
}

export type QuestionPool = Record<string, MCQuestion[]>;
