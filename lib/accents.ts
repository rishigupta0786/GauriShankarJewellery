/** Accent palette shared by cards and modals so a piece keeps its colour everywhere. */
export const ACCENTS = [
  { a: "#ecd48a", b: "#c8a24c", name: "gold" },
  { a: "#c4b5fd", b: "#8b5cf6", name: "violet" },
  { a: "#f9a8d4", b: "#ec4899", name: "rose" },
  { a: "#fcd34d", b: "#d97706", name: "amber" },
  { a: "#99f6e4", b: "#14b8a6", name: "jade" },
] as const;

export const accentFor = (index: number) => ACCENTS[((index % ACCENTS.length) + ACCENTS.length) % ACCENTS.length];
