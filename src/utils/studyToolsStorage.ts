import {
  GLOSSARY_LEXICON,
  WEEKLY_INTUITION_MATH_PAIRS,
} from "../data/expositionData";

export type FlashcardMasteryStatus = "new" | "learning" | "mastered";
export type FlashcardRating = "again" | "good" | "mastered";

export interface FlashcardProgressRecord {
  status: FlashcardMasteryStatus;
  streak: number;
  nextReviewAt: string;
  lastReviewedAt: string;
}

export type ReadingFontScale = "compact" | "standard" | "comfortable";
export type ReadingLineSpacing = "standard" | "relaxed";
export type ReadingMeasure = "focused" | "wide";

export interface ReadingPreferences {
  fontScale: ReadingFontScale;
  lineSpacing: ReadingLineSpacing;
  measure: ReadingMeasure;
}

export interface StudyCardItem {
  id: string;
  weekId: number;
  title: string;
  shortDefinition: string;
  formulaLatex?: string;
  formulaReadingGuide?: string;
  strategicTakeaway: string;
  commonTrap?: string;
  source: "glossary" | "formula-ledger";
}

export const FLASHCARD_PROGRESS_STORAGE_KEY = "stgt_flashcard_progress_v1";
export const READING_PREFS_STORAGE_KEY = "stgt_reading_prefs_v1";

export const DEFAULT_READING_PREFERENCES: ReadingPreferences = {
  fontScale: "standard",
  lineSpacing: "standard",
  measure: "focused",
};

const DAY_MS = 24 * 60 * 60 * 1000;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function sanitizeFlashcardProgress(
  value: unknown
): Record<string, FlashcardProgressRecord> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, FlashcardProgressRecord> = {};
  for (const [cardId, raw] of Object.entries(value)) {
    if (!cardId || cardId.length > 96 || !isPlainObject(raw)) continue;
    const status: FlashcardMasteryStatus =
      raw.status === "mastered" || raw.status === "learning" || raw.status === "new"
        ? raw.status
        : "learning";
    const streak =
      typeof raw.streak === "number" && Number.isFinite(raw.streak) && raw.streak >= 0
        ? Math.min(99, Math.floor(raw.streak))
        : 0;
    const nowIso = new Date().toISOString();
    const lastReviewedAt =
      typeof raw.lastReviewedAt === "string" && !Number.isNaN(Date.parse(raw.lastReviewedAt))
        ? raw.lastReviewedAt
        : nowIso;
    const nextReviewAt =
      typeof raw.nextReviewAt === "string" && !Number.isNaN(Date.parse(raw.nextReviewAt))
        ? raw.nextReviewAt
        : nowIso;

    result[cardId] = {
      status,
      streak,
      nextReviewAt,
      lastReviewedAt,
    };
  }
  return result;
}

export function sanitizeReadingPreferences(value: unknown): ReadingPreferences {
  if (!isPlainObject(value)) {
    return { ...DEFAULT_READING_PREFERENCES };
  }
  const fontScale: ReadingFontScale =
    value.fontScale === "compact" ||
    value.fontScale === "standard" ||
    value.fontScale === "comfortable"
      ? value.fontScale
      : DEFAULT_READING_PREFERENCES.fontScale;

  const lineSpacing: ReadingLineSpacing =
    value.lineSpacing === "standard" || value.lineSpacing === "relaxed"
      ? value.lineSpacing
      : DEFAULT_READING_PREFERENCES.lineSpacing;

  const measure: ReadingMeasure =
    value.measure === "focused" || value.measure === "wide"
      ? value.measure
      : DEFAULT_READING_PREFERENCES.measure;

  return { fontScale, lineSpacing, measure };
}

export function readFlashcardProgress(): Record<string, FlashcardProgressRecord> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(FLASHCARD_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    return sanitizeFlashcardProgress(JSON.parse(raw));
  } catch {
    return {};
  }
}

export function writeFlashcardProgress(
  progress: Record<string, FlashcardProgressRecord>
): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(FLASHCARD_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function readReadingPreferences(): ReadingPreferences {
  if (typeof window === "undefined") {
    return { ...DEFAULT_READING_PREFERENCES };
  }
  try {
    const raw = window.localStorage.getItem(READING_PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_READING_PREFERENCES };
    return sanitizeReadingPreferences(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_READING_PREFERENCES };
  }
}

export function writeReadingPreferences(prefs: ReadingPreferences): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(READING_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export function applyReadingPreferencesToDom(prefs: ReadingPreferences): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.readingScale = prefs.fontScale;
  root.dataset.readingLeading = prefs.lineSpacing;
  root.dataset.readingMeasure = prefs.measure;
}

/**
 * Computes the next spaced-repetition review state for a flashcard using a
 * transparent 3-tier Leitner/SM-2-inspired interval scheduler.
 */
export function scheduleFlashcardReview(
  current: FlashcardProgressRecord | undefined,
  rating: FlashcardRating,
  nowMs = Date.now()
): FlashcardProgressRecord {
  const nowIso = new Date(nowMs).toISOString();
  const prevStreak = current?.streak ?? 0;

  if (rating === "again") {
    return {
      status: "learning",
      streak: 0,
      lastReviewedAt: nowIso,
      nextReviewAt: nowIso, // Due immediately for same-session re-queue
    };
  }

  if (rating === "good") {
    const nextStreak = prevStreak + 1;
    const intervalDays = nextStreak >= 2 ? 4 : 2;
    return {
      status: nextStreak >= 2 ? "mastered" : "learning",
      streak: nextStreak,
      lastReviewedAt: nowIso,
      nextReviewAt: new Date(nowMs + intervalDays * DAY_MS).toISOString(),
    };
  }

  // rating === "mastered"
  const nextStreak = Math.max(2, prevStreak + 1);
  const intervalDays = Math.min(30, 7 * Math.max(1, nextStreak - 1));
  return {
    status: "mastered",
    streak: nextStreak,
    lastReviewedAt: nowIso,
    nextReviewAt: new Date(nowMs + intervalDays * DAY_MS).toISOString(),
  };
}

export function isFlashcardDue(
  record: FlashcardProgressRecord | undefined,
  nowMs = Date.now()
): boolean {
  if (!record || record.status === "new") return true;
  const nextMs = Date.parse(record.nextReviewAt);
  if (Number.isNaN(nextMs)) return true;
  return nextMs <= nowMs;
}

export function mergeFlashcardProgressMaps(
  current: Record<string, FlashcardProgressRecord>,
  incoming: Record<string, FlashcardProgressRecord>
): Record<string, FlashcardProgressRecord> {
  const merged: Record<string, FlashcardProgressRecord> = { ...current };
  for (const [id, inc] of Object.entries(incoming)) {
    const existing = merged[id];
    if (!existing) {
      merged[id] = inc;
      continue;
    }
    const existingTs = Date.parse(existing.lastReviewedAt) || 0;
    const incomingTs = Date.parse(inc.lastReviewedAt) || 0;
    merged[id] = incomingTs >= existingTs ? inc : existing;
  }
  return merged;
}

/**
 * Builds the canonical course study deck combining formal Intuition↔Math pairs
 * and core Glossary concepts across Classes 1–12, deduplicated cleanly so both
 * Flashcards and the Printable Formula Cheat Sheet stay 100% synchronized.
 */
export function buildCanonicalStudyDeck(): StudyCardItem[] {
  const cards: StudyCardItem[] = [];
  const seenTitles = new Set<string>();

  // 1. Formal Intuition ↔ Math formula ledger items (richer exam-trap annotations)
  const weekIds = Object.keys(WEEKLY_INTUITION_MATH_PAIRS)
    .map(Number)
    .sort((a, b) => a - b);

  for (const weekId of weekIds) {
    const pairs = WEEKLY_INTUITION_MATH_PAIRS[weekId] ?? [];
    for (const pair of pairs) {
      const normTitle = pair.conceptTitle.toLowerCase().trim();
      seenTitles.add(normTitle);
      cards.push({
        id: `ledger-${pair.id}`,
        weekId,
        title: pair.conceptTitle,
        shortDefinition: pair.managerialIntuition,
        formulaLatex: pair.formalLatex,
        formulaReadingGuide: pair.formalReadingGuide,
        strategicTakeaway: pair.formalReadingGuide,
        commonTrap: pair.commonTrap,
        source: "formula-ledger",
      });
    }
  }

  // 2. Canonical Glossary concepts (avoiding near-duplicate titles)
  for (const entry of GLOSSARY_LEXICON) {
    const normTerm = entry.term.toLowerCase().trim();
    const alreadyCovered = Array.from(seenTitles).some(
      (t) => t === normTerm || t.includes(normTerm)
    );
    if (alreadyCovered && !entry.formulaLatex) continue;
    cards.push({
      id: `glossary-${entry.id}`,
      weekId: entry.relatedWeekId,
      title: entry.term,
      shortDefinition: entry.shortDefinition,
      formulaLatex: entry.formulaLatex,
      strategicTakeaway: entry.strategicTakeaway,
      source: "glossary",
    });
  }

  return cards.sort((a, b) => a.weekId - b.weekId || a.title.localeCompare(b.title));
}
