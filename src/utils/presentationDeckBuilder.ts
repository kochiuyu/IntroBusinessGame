import { marked } from "marked";
import katex from "katex";
import { FULL_RECAPS_MARKDOWN } from "../data/recapsMarkdown";
import {
  WEEKLY_INTUITION_MATH_PAIRS,
  WEEKLY_WORKED_DERIVATIONS,
  type IntuitionMathPair,
} from "../data/expositionData";
import {
  CURATED_WEEK_DECKS,
  type BeamerFrameSlide,
  type SpeakerNotesPayload,
} from "../data/curatedDecks";
import { formatClassLabel, getClassNumber } from "./classLabeling";

export interface WeekCaseAnalysis {
  title: string;
  subtitle: string;
  scenario: string;
  matrix?: {
    player1: string;
    player2: string;
    actions: string[];
    payoffs: string[][][];
  };
  prompt: string;
  solution: {
    equilibrium: string;
    breakdown: string;
    managerialTakeaway: string;
  };
}

export interface WeekPresentationSource {
  id: number;
  title: string;
  chineseTitle: string;
  duration: string;
  coreConcepts: string[];
  businessCases: string[];
  executiveSummary?: string[];
  recap?: {
    academicTakeaway?: string;
    chineseTakeaway?: string;
  };
  caseAnalysis?: WeekCaseAnalysis;
}

export type { SpeakerNotesPayload };

export type PresentationSlide =
  | BeamerFrameSlide
  | {
      id: string;
      kind: "title";
      sectionTag: string;
      title: string;
      subtitle: string;
      duration: string;
      coreConcepts: string[];
      weekId: number;
      speakerNotes: SpeakerNotesPayload;
    }
  | {
      id: string;
      kind: "takeaway";
      sectionTag: string;
      title: string;
      academicTakeaway: string;
      chineseTakeaway?: string;
      executiveSummary: string[];
      speakerNotes: SpeakerNotesPayload;
    }
  | {
      id: string;
      kind: "diagram";
      sectionTag: string;
      title: string;
      subtitle: string;
      weekId: number;
      speakerNotes: SpeakerNotesPayload;
    }
  | {
      id: string;
      kind: "markdown-section";
      sectionTag: string;
      title: string;
      partBadge?: string;
      renderedHtml: string;
      speakerNotes: SpeakerNotesPayload;
    }
  | {
      id: string;
      kind: "intuition-math";
      sectionTag: string;
      title: string;
      pairs: IntuitionMathPair[];
      speakerNotes: SpeakerNotesPayload;
    }
  | {
      id: string;
      kind: "derivation";
      sectionTag: string;
      title: string;
      subtitle: string;
      weekId: number;
      speakerNotes: SpeakerNotesPayload;
    }
  | {
      id: string;
      kind: "case-study";
      sectionTag: string;
      title: string;
      caseAnalysis: WeekCaseAnalysis;
      speakerNotes: SpeakerNotesPayload;
    }
  | {
      id: string;
      kind: "closing";
      sectionTag: string;
      title: string;
      academicTakeaway?: string;
      businessCases: string[];
      weekId: number;
      speakerNotes: SpeakerNotesPayload;
    };

export interface PresentationDeck {
  mainSlides: PresentationSlide[];
  appendixSlides: PresentationSlide[];
  isCurated: boolean;
}

/** Renders static curriculum markdown with KaTeX display & inline math into clean HTML for slides */
export function renderSlideMarkdownHtml(markdown: string): string {
  if (!markdown.trim()) return "";
  try {
    let preprocessed = markdown;

    // 1. Display Math $$...$$
    preprocessed = preprocessed.replace(/\$\$([\s\S]+?)\$\$/g, (match, formula) => {
      try {
        return katex.renderToString(formula.trim(), { displayMode: true, throwOnError: false });
      } catch {
        return match;
      }
    });

    // 2. Inline Math $...$ (ignoring currency values like $50M or $10)
    preprocessed = preprocessed.replace(
      /(?<!\\)(?<!\$)\$(?!\d|\s)([^\$\n]+?)(?<!\s)\$(?!\$)/g,
      (match, formula) => {
        try {
          return katex.renderToString(formula.trim(), { displayMode: false, throwOnError: false });
        } catch {
          return match;
        }
      }
    );

    return marked.parse(preprocessed, { gfm: true, breaks: true }) as string;
  } catch {
    return `<p>${markdown}</p>`;
  }
}

function cleanHeadingTitle(raw: string): string {
  return raw
    .replace(/^#{1,4}\s+/, "")
    .replace(/\*\*/g, "")
    .replace(/\s*\(Slides?\s+[\d–\-,\s]+\)\s*$/i, "")
    .trim();
}

function extractSpeakerBullets(markdown: string): string[] {
  const bullets: string[] = [];
  const boldMatches = markdown.match(/\*\*([^*\n]{4,90})\*\*/g) || [];
  for (const m of boldMatches) {
    const clean = m.replace(/\*\*/g, "").replace(/:$/, "").trim();
    if (clean.length >= 6 && !bullets.includes(clean)) {
      bullets.push(`Emphasize: ${clean}`);
    }
    if (bullets.length >= 3) break;
  }
  const quoteMatch = markdown.match(/^>\s+(.+)$/m);
  if (quoteMatch && bullets.length < 4) {
    bullets.unshift(quoteMatch[1].replace(/\*\*/g, "").replace(/\*/g, "").trim());
  }
  if (bullets.length === 0) {
    bullets.push("Walk through the core logic step by step and pause to verify student intuition.");
  }
  return bullets;
}

interface ParsedMarkdownChunk {
  title: string;
  body: string;
  partBadge?: string;
}

/**
 * Splits a week's unified markdown lecture material into balanced, projection-ready slide chunks.
 * Automatically adapts to weeks structured with H2 (`## `) or H3 (`### `) headings, and sub-chunks
 * dense sections cleanly so every slide fits comfortably on a classroom screen.
 */
function parseMarkdownIntoSlideChunks(rawMarkdown: string): ParsedMarkdownChunk[] {
  if (!rawMarkdown) return [];

  // Normalize line endings and remove leading H1 metadata header block before the first H2/H3
  const normalized = rawMarkdown.replace(/\r\n/g, "\n").trim();
  const h2Matches = normalized.match(/^## .+$/gm) || [];
  const splitOnH2 = h2Matches.length >= 4;
  const headingRegex = splitOnH2 ? /^(?=## )/m : /^(?=### )/m;

  const rawParts = normalized.split(headingRegex).filter((part) => {
    const trimmed = part.trim();
    if (!trimmed) return false;
    return splitOnH2 ? trimmed.startsWith("## ") : trimmed.startsWith("### ");
  });

  const chunks: ParsedMarkdownChunk[] = [];

  for (const part of rawParts) {
    const lines = part.split("\n");
    const headingLine = lines[0] ?? "";
    const title = cleanHeadingTitle(headingLine);
    const body = lines
      .slice(1)
      .join("\n")
      .replace(/\n---\s*$/g, "")
      .replace(/^---\s*\n/g, "")
      .trim();

    if (!title || !body) continue;

    // Skip meta-only boilerplate or pure recap header blocks if very short
    if (/^(table of contents|course metadata)$/i.test(title)) continue;

    // If a section is compact enough for one clean slide, keep it whole
    if (body.length <= 1350) {
      chunks.push({ title, body });
      continue;
    }

    // Sub-chunk large H2 sections cleanly at H3 boundaries when present
    const subParts = splitOnH2 ? body.split(/^(?=### )/m).filter((s) => s.trim()) : [];
    if (subParts.length >= 2) {
      // Group small adjacent sub-sections so we don't create tiny 2-line slides
      const grouped: string[] = [];
      let buffer = "";
      for (const sub of subParts) {
        if (buffer && buffer.length + sub.length > 1200) {
          grouped.push(buffer.trim());
          buffer = sub;
        } else {
          buffer = buffer ? `${buffer}\n\n${sub}` : sub;
        }
      }
      if (buffer.trim()) grouped.push(buffer.trim());

      grouped.forEach((g, idx) => {
        chunks.push({
          title,
          body: g,
          partBadge: grouped.length > 1 ? `Part ${idx + 1}/${grouped.length}` : undefined,
        });
      });
      continue;
    }

    // Otherwise split cleanly at paragraph boundaries around ~1100 chars
    const paragraphs = body.split(/\n\n+/);
    const grouped: string[] = [];
    let buffer = "";
    for (const para of paragraphs) {
      if (buffer && buffer.length + para.length > 1150) {
        grouped.push(buffer.trim());
        buffer = para;
      } else {
        buffer = buffer ? `${buffer}\n\n${para}` : para;
      }
    }
    if (buffer.trim()) grouped.push(buffer.trim());

    grouped.forEach((g, idx) => {
      chunks.push({
        title,
        body: g,
        partBadge: grouped.length > 1 ? `Part ${idx + 1}/${grouped.length}` : undefined,
      });
    });
  }

  return chunks;
}

export function buildWeekPresentationDeck(week: WeekPresentationSource): PresentationSlide[] {
  const slides: PresentationSlide[] = [];
  const markdown = FULL_RECAPS_MARKDOWN[week.id] ?? "";
  const intuitionPairs = WEEKLY_INTUITION_MATH_PAIRS[week.id] ?? [];
  const workedDerivation = WEEKLY_WORKED_DERIVATIONS[week.id];

  // 1. Title & Framing Slide
  slides.push({
    id: `w${week.id}-title`,
    kind: "title",
    sectionTag: `${formatClassLabel(week.id)} · Strategic Game Theory`,
    title: week.title,
    subtitle: week.chineseTitle,
    duration: week.duration,
    coreConcepts: week.coreConcepts,
    weekId: week.id,
    speakerNotes: {
      talkingPoints: [
        `Open ${formatClassLabel(week.id)} by framing the central managerial tension behind "${week.title}".`,
        `Preview the ${week.coreConcepts.length} core concepts on screen so students see the roadmap.`,
      ],
      bilingualCue: week.chineseTitle,
      suggestedMinutes: 3,
    },
  });

  // 2. Core Takeaway & Executive Thesis Slide
  if (week.recap?.academicTakeaway || (week.executiveSummary && week.executiveSummary.length > 0)) {
    slides.push({
      id: `w${week.id}-takeaway`,
      kind: "takeaway",
      sectionTag: "Executive Thesis",
      title: "Core Takeaway & Strategic Pillars",
      academicTakeaway:
        week.recap?.academicTakeaway ??
        week.executiveSummary?.[0] ??
        `Mastering ${week.title} in competitive business markets.`,
      chineseTakeaway: week.recap?.chineseTakeaway,
      executiveSummary: week.executiveSummary ?? [],
      speakerNotes: {
        talkingPoints: [
          "Anchor the entire lecture on this single core takeaway before introducing formal notation.",
          "Ask students for a real industry example where ignoring this principle destroyed margin.",
        ],
        bilingualCue: week.recap?.chineseTakeaway,
        suggestedMinutes: 4,
      },
    });
  }

  // 3. Live Visual Concept Diagram Slide (Fig. 1–12 SVG)
  slides.push({
    id: `w${week.id}-diagram`,
    kind: "diagram",
    sectionTag: `Visual Framework · Fig. ${getClassNumber(week.id)}`,
    title: `Canonical Concept Diagram`,
    subtitle: `Interactive architectural view for ${formatClassLabel(week.id)}: ${week.title}`,
    weekId: week.id,
    speakerNotes: {
      talkingPoints: [
        `Toggle the Laser Pointer (press L) to trace key equilibrium thresholds on Figure ${getClassNumber(week.id)}.`,
        "Connect the visual geometry here directly to the formal proofs coming next.",
      ],
      bilingualCue: week.chineseTitle,
      suggestedMinutes: 5,
    },
  });

  // 4. Unified Lecture Content Slides (auto-chunked from week's unified markdown notes)
  const markdownChunks = parseMarkdownIntoSlideChunks(markdown);
  markdownChunks.forEach((chunk, idx) => {
    slides.push({
      id: `w${week.id}-sec-${idx + 1}`,
      kind: "markdown-section",
      sectionTag: `Lecture Section ${idx + 1}`,
      title: chunk.title,
      partBadge: chunk.partBadge,
      renderedHtml: renderSlideMarkdownHtml(chunk.body),
      speakerNotes: {
        talkingPoints: extractSpeakerBullets(chunk.body),
        bilingualCue: week.recap?.chineseTakeaway,
        suggestedMinutes: 6,
      },
    });
  });

  // 5. Intuition <-> Formal Math Comparison Slide(s) (2 pairs per slide for projection clarity)
  if (intuitionPairs.length > 0) {
    for (let i = 0; i < intuitionPairs.length; i += 2) {
      const slice = intuitionPairs.slice(i, i + 2);
      const slideNum = Math.floor(i / 2) + 1;
      const totalMathSlides = Math.ceil(intuitionPairs.length / 2);
      slides.push({
        id: `w${week.id}-intuition-${slideNum}`,
        kind: "intuition-math",
        sectionTag:
          totalMathSlides > 1
            ? `Intuition ↔ Formal Math (${slideNum}/${totalMathSlides})`
            : "Intuition ↔ Formal Math",
        title: slice.length === 1 ? slice[0].conceptTitle : "Managerial Intuition vs. Formal Math",
        pairs: slice,
        speakerNotes: {
          talkingPoints: slice.map(
            (p) => `${p.conceptTitle}: ${p.formalReadingGuide}`
          ),
          pitfallAlert: slice.map((p) => `${p.conceptTitle}: ${p.commonTrap}`).join(" | "),
          suggestedMinutes: 6,
        },
      });
    }
  }

  // 6. Live Step-by-Step Interactive Worked Derivation Slide
  if (workedDerivation) {
    slides.push({
      id: `w${week.id}-derivation`,
      kind: "derivation",
      sectionTag: "Interactive Proof Walkthrough",
      title: workedDerivation.title,
      subtitle: workedDerivation.subtitle,
      weekId: week.id,
      speakerNotes: {
        talkingPoints: [
          `Step through all ${workedDerivation.steps.length} derivation stages live using Next Step on stage.`,
          `Final synthesis: ${workedDerivation.finalTakeaway}`,
        ],
        pitfallAlert: "Pause before clicking each next step so students predict the algebraic move first.",
        suggestedMinutes: 8,
      },
    });
  }

  // 7. Executive Business Case & Payoff Matrix Debrief Slide
  if (week.caseAnalysis) {
    slides.push({
      id: `w${week.id}-case`,
      kind: "case-study",
      sectionTag: "Executive Case Debrief",
      title: week.caseAnalysis.title,
      caseAnalysis: week.caseAnalysis,
      speakerNotes: {
        talkingPoints: [
          `Equilibrium answer (hidden on stage until revealed): ${week.caseAnalysis.solution.equilibrium}`,
          `Managerial debrief: ${week.caseAnalysis.solution.managerialTakeaway}`,
        ],
        pitfallAlert: "Give the class 3–5 minutes to debate the prompt before clicking Reveal Equilibrium Solution.",
        suggestedMinutes: 10,
      },
    });
  }

  // 8. Closing Synthesis & Interactive Transition Slide
  slides.push({
    id: `w${week.id}-closing`,
    kind: "closing",
    sectionTag: `${formatClassLabel(week.id)} Synthesis`,
    title: "Key Takeaways & Next Actions",
    academicTakeaway: week.recap?.academicTakeaway,
    businessCases: week.businessCases,
    weekId: week.id,
    speakerNotes: {
      talkingPoints: [
        "Recap the headline takeaway and connect directly to the Interactive Lab or Practice Quiz.",
        week.id < 11
          ? `Preview ${formatClassLabel(week.id + 1)} so students see how this module builds into the next strategic lens.`
          : "Congratulate the cohort on completing all 12 classes and launch the Timed Mock Exam.",
      ],
      bilingualCue: week.recap?.chineseTakeaway,
      suggestedMinutes: 3,
    },
  });

  return slides;
}

export function buildWeekPresentationDeckPayload(
  week: WeekPresentationSource
): PresentationDeck {
  const curated = CURATED_WEEK_DECKS[week.id];
  if (curated) {
    return {
      mainSlides: curated.mainSlides,
      appendixSlides: curated.appendixSlides,
      isCurated: true,
    };
  }
  return {
    mainSlides: buildWeekPresentationDeck(week),
    appendixSlides: [],
    isCurated: false,
  };
}
