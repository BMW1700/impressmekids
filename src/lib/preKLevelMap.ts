// Pure rules for the Pre-K level map (sections of up to 30 numbered levels).

export type PreKTileStatus = "passed" | "retry" | "new";

export const PREK_SECTION_SIZE = 30;
export const PREK_SECTION_NAMES = [
  "Early Learning Foundations",
  "Exploring Our World",
  "Growing Our Knowledge",
  "Getting Ready for Kindergarten",
];

export interface PreKMapLevel {
  worldNumber: number;
  levelNumber: number;
  title: string;
  goal: string;
}

/** Passed beats everything; a started-but-unfinished level asks to try again. */
export function preKTileStatus(bestStars: number | undefined, attempted: boolean): PreKTileStatus {
  if ((bestStars ?? 0) > 0) return "passed";
  if (attempted) return "retry";
  return "new";
}

/** Split levels (already in curriculum order) into sections of 30, numbered continuously. */
export function buildPreKSections<T>(levels: T[]) {
  const sections: { index: number; name: string; firstNumber: number; levels: T[] }[] = [];
  for (let i = 0; i < levels.length; i += PREK_SECTION_SIZE) {
    const idx = sections.length;
    sections.push({
      index: idx,
      name: PREK_SECTION_NAMES[idx] ?? `Section ${idx + 1}`,
      firstNumber: i + 1,
      levels: levels.slice(i, i + PREK_SECTION_SIZE),
    });
  }
  return sections;
}

/** Student-map topics, in the order they appear on the map. */
export const PREK_TOPICS = [
  "Body Parts",
  "Colors",
  "Shapes",
  "Animals",
  "Food and Drinks",
  "Clothing",
  "Around the House",
  "Community Helpers",
  "Action Words",
  "Weather and Nature",
  "Vehicles",
  "Feelings",
] as const;

export interface PreKWordRef { word: string; sort_order: number }

const titleCase = (s: string) =>
  s.trim().toLowerCase().replace(/(^|[\s-])(\S)/g, (_, gap: string, c: string) => gap + c.toUpperCase());

/** "Mouth, Teeth, Tongue" in play order. */
export function preKWordList(words: PreKWordRef[]): string {
  return [...words]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((w) => titleCase(w.word ?? ""))
    .filter(Boolean)
    .join(", ");
}

/** "Body Parts: Mouth, Teeth, Tongue". Without a topic or words, the stored title is used. */
export function preKLevelName(topic: string | null | undefined, words: PreKWordRef[], storedTitle: string): string {
  const list = preKWordList(words);
  return topic && list ? `${topic}: ${list}` : storedTitle;
}

/** Groups topics together, part 1 then part 2; levels without a topic go last. */
export function sortPreKLevels<T extends { topic?: string | null; worldNumber: number; levelNumber: number }>(levels: T[]): T[] {
  const rank = (t?: string | null) => {
    const i = (PREK_TOPICS as readonly string[]).indexOf(t ?? "");
    return i === -1 ? PREK_TOPICS.length : i;
  };
  return [...levels].sort(
    (a, b) => rank(a.topic) - rank(b.topic) || a.levelNumber - b.levelNumber || a.worldNumber - b.worldNumber,
  );
}
