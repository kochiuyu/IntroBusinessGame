import { WEEK0_CURATED_DECK } from "./week0Deck";
import { WEEK1_CURATED_DECK, type CuratedWeekDeck } from "./week1Deck";
import { WEEK2_CURATED_DECK } from "./week2Deck";
import { WEEK3_CURATED_DECK } from "./week3Deck";
import { WEEK4_CURATED_DECK } from "./week4Deck";
import { WEEK5_CURATED_DECK } from "./week5Deck";
import { WEEK6_CURATED_DECK } from "./week6Deck";
import { WEEK7_CURATED_DECK } from "./week7Deck";
import { WEEK8_CURATED_DECK } from "./week8Deck";
import { WEEK9_CURATED_DECK } from "./week9Deck";
import { WEEK10_CURATED_DECK } from "./week10Deck";
import { WEEK11_CURATED_DECK } from "./week11Deck";

import { enrichCuratedWeekDeck } from "../appendixSelfStudyCatalog";

export type {
  BeamerContentBlock,
  BeamerFrameSlide,
  BeamerGameTreeBranch,
  BeamerGameTreeDecision,
  BeamerGameTreeTerminal,
  BeamerListItem,
  BeamerMatrixCell,
  BeamerRevealStage,
  SlideSelfStudyCheck,
  SlideSelfStudyGuide,
  SlideSelfStudyWorkedExample,
  SlideSelfStudyWorkedStep,
  SpeakerNotesPayload,
} from "./types";
export type { CuratedWeekDeck } from "./week1Deck";

/**
 * Registry of week-by-week curated Beamer decks.
 * Weeks present here render their exact classroom slides + separate Appendix
 * identically across both the website Lecture Material page and Presenter Mode;
 * appendix decks are enriched with self-study intuition, worked numerical
 * walkthroughs, and interactive Pause & Check self-tests.
 */
export const CURATED_WEEK_DECKS: Record<number, CuratedWeekDeck> = {
  0: enrichCuratedWeekDeck(WEEK0_CURATED_DECK),
  1: enrichCuratedWeekDeck(WEEK1_CURATED_DECK),
  2: enrichCuratedWeekDeck(WEEK2_CURATED_DECK),
  3: enrichCuratedWeekDeck(WEEK3_CURATED_DECK),
  4: enrichCuratedWeekDeck(WEEK4_CURATED_DECK),
  5: enrichCuratedWeekDeck(WEEK5_CURATED_DECK),
  6: enrichCuratedWeekDeck(WEEK6_CURATED_DECK),
  7: enrichCuratedWeekDeck(WEEK7_CURATED_DECK),
  8: enrichCuratedWeekDeck(WEEK8_CURATED_DECK),
  9: enrichCuratedWeekDeck(WEEK9_CURATED_DECK),
  10: enrichCuratedWeekDeck(WEEK10_CURATED_DECK),
  11: enrichCuratedWeekDeck(WEEK11_CURATED_DECK),
};
