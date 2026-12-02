import type {
  BeamerContentBlock,
  BeamerFrameSlide,
  BeamerRevealStage,
  SlideSelfStudyGuide,
} from "./curatedDecks/types";
import { APPENDIX_SELF_STUDY_PART_1 } from "./appendixSelfStudyPart1";
import { APPENDIX_SELF_STUDY_PART_2 } from "./appendixSelfStudyPart2";
import { APPENDIX_SELF_STUDY_PART_3 } from "./appendixSelfStudyPart3";

export const APPENDIX_SELF_STUDY_BY_ID: Record<string, SlideSelfStudyGuide> = {
  ...APPENDIX_SELF_STUDY_PART_1,
  ...APPENDIX_SELF_STUDY_PART_2,
  ...APPENDIX_SELF_STUDY_PART_3,
};

export const APPENDIX_CHECKS_STORAGE_KEY = "stgt-appendix-self-study-checks-v1";
export const APPENDIX_CHECKS_EVENT = "stgt-appendix-checks-updated";

export type AppendixCheckAnswerMap = Record<string, number>;

export function readAppendixCheckAnswers(): AppendixCheckAnswerMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(APPENDIX_CHECKS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: AppendixCheckAnswerMap = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === "number" && Number.isInteger(val) && val >= 0) {
        clean[key] = val;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function writeAppendixCheckAnswer(slideId: string, optionIndex: number): AppendixCheckAnswerMap {
  const current = readAppendixCheckAnswers();
  const next: AppendixCheckAnswerMap = { ...current, [slideId]: optionIndex };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(APPENDIX_CHECKS_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(APPENDIX_CHECKS_EVENT, { detail: next }));
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
  }
  return next;
}

export function clearAppendixCheckAnswersForIds(slideIds: string[]): AppendixCheckAnswerMap {
  const current = readAppendixCheckAnswers();
  const next: AppendixCheckAnswerMap = { ...current };
  for (const id of slideIds) {
    delete next[id];
  }
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(APPENDIX_CHECKS_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(APPENDIX_CHECKS_EVENT, { detail: next }));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

/**
 * Enriches a single appendix slide with its self-study guide and appends
 * Presenter Mode progressive reveal stages ("Worked Walkthrough" and "Pause & Check")
 * so locked 16:9 presentation frames stay legible without cramming.
 */
export function enrichAppendixSlideWithSelfStudy(slide: BeamerFrameSlide): BeamerFrameSlide {
  // Update separator cover note (wX-app-0) to preview self-study walkthroughs and checks
  if (
    slide.blocks.length === 1 &&
    slide.blocks[0].kind === "separator" &&
    slide.id.endsWith("-app-0")
  ) {
    const sep = slide.blocks[0];
    const updatedSeparator: BeamerContentBlock = {
      ...sep,
      note:
        "Self-study edition · Includes plain-English intuition, step-by-step worked numerical walkthroughs, and interactive Pause & Check self-tests.",
    };
    return {
      ...slide,
      blocks: [updatedSeparator],
    };
  }

  const guide = APPENDIX_SELF_STUDY_BY_ID[slide.id];
  if (!guide) {
    return slide;
  }

  const hasWorked = Boolean(guide.workedExample);
  const hasCheck = Boolean(guide.pauseAndCheck);

  const existingBaseStages: BeamerRevealStage[] =
    slide.revealStages && slide.revealStages.length > 0
      ? slide.revealStages
      : [
          {
            label: "Core Extension",
            hint: "Read the core appendix table, model, equation, or figure at full scale",
          },
        ];

  const extraStages: BeamerRevealStage[] = [
    {
      label: "In Plain English",
      hint: "Plain-English intuition and why this extension matters",
    },
  ];
  if (hasWorked) {
    extraStages.push({
      label: "Worked Walkthrough",
      hint: "Step-by-step numerical calculation plugging real figures into the model",
    });
  }
  if (hasCheck) {
    extraStages.push({
      label: "Pause & Check",
      hint: "Verify your understanding with a quick self-test question",
    });
  }

  return {
    ...slide,
    selfStudy: guide,
    baseRevealStepCount: existingBaseStages.length,
    revealStages: [...existingBaseStages, ...extraStages],
  };
}

export function enrichCuratedWeekDeck<
  T extends {
    weekId: number;
    mainSlides: BeamerFrameSlide[];
    appendixSlides: BeamerFrameSlide[];
  },
>(deck: T): T {
  return {
    ...deck,
    appendixSlides: deck.appendixSlides.map(enrichAppendixSlideWithSelfStudy),
  };
}
