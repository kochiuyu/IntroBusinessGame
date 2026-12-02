import {
  GLOSSARY_BY_ID,
  GLOSSARY_LEXICON,
  WEEKLY_COMPANION_DERIVATIONS,
  WEEKLY_INTUITION_MATH_PAIRS,
  WEEKLY_WORKED_DERIVATIONS,
  type GlossaryEntry,
  type IntuitionMathPair,
  type WorkedDerivation,
} from "../data/expositionData";
import { BUSINESS_CASES_DATA, type CaseDossier } from "../data/businessCasesData";
import { formatClassLabel, formatClassShort } from "./classLabeling";

export interface EnrichedGlossaryTerm {
  entry: GlossaryEntry;
  classLabel: string;
  classShort: string;
  classDomain: string;
  matchedFormulaPairs: IntuitionMathPair[];
  primaryDerivation: WorkedDerivation | null;
  companionDerivation: WorkedDerivation | null;
  preferredDerivationSlot: "primary" | "companion";
  linkedCases: CaseDossier[];
  relatedTerms: GlossaryEntry[];
}

export const CLASS_DOMAIN_TITLES: Record<number, string> = {
  0: "Strategic Diagnosis & Foundations",
  1: "Dominance & Prisoner's Dilemma",
  2: "Sequential Games & Backward Induction",
  3: "Simultaneous Nash & Oligopoly",
  4: "Mixed Strategies & Indifference",
  5: "Strategic Commitment & Credibility",
  6: "Repeated Games & Patience",
  7: "Auctions I · Formats & Bidding",
  8: "Auctions II · Mechanism Design",
  9: "Bargaining & Deal Structuring",
  10: "Asymmetric Information & Incentives",
  11: "Executive Synthesis & Audits",
};

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "that",
  "this",
  "when",
  "where",
  "into",
  "over",
  "under",
  "game",
  "games",
  "strategy",
  "strategic",
  "model",
  "theory",
  "value",
  "values",
  "price",
  "market",
  "firm",
  "firms",
  "player",
  "players",
  "payoff",
  "payoffs",
]);

function extractKeywords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

function scoreOverlap(needles: string[], haystack: string): number {
  const lower = haystack.toLowerCase();
  let score = 0;
  for (const kw of needles) {
    if (lower.includes(kw)) {
      score += kw.length >= 6 ? 3 : 2;
    }
  }
  return score;
}

const ENRICHED_CACHE = new Map<string, EnrichedGlossaryTerm>();

/**
 * Resolves a canonical GlossaryEntry into its full mathematical derivations,
 * paired intuition-math cards, ranked business case dossiers, and cross-linked terms.
 */
export function getEnrichedGlossaryTerm(termId: string): EnrichedGlossaryTerm | null {
  const cached = ENRICHED_CACHE.get(termId);
  if (cached) return cached;

  const entry = GLOSSARY_BY_ID[termId];
  if (!entry) return null;

  const termKeywords = Array.from(
    new Set([
      ...extractKeywords(entry.term),
      ...(entry.aliases ?? []).flatMap((a) => extractKeywords(a)),
      ...extractKeywords(entry.shortDefinition),
    ])
  );

  // 1. Rank Intuition-Math pairs in the same class by keyword relevance
  const classPairs = WEEKLY_INTUITION_MATH_PAIRS[entry.relatedWeekId] ?? [];
  const matchedFormulaPairs = [...classPairs].sort((a, b) => {
    const scoreA =
      scoreOverlap(termKeywords, `${a.conceptTitle} ${a.managerialIntuition} ${a.formalReadingGuide}`) +
      (a.conceptTitle.toLowerCase().includes(entry.term.toLowerCase()) ? 12 : 0);
    const scoreB =
      scoreOverlap(termKeywords, `${b.conceptTitle} ${b.managerialIntuition} ${b.formalReadingGuide}`) +
      (b.conceptTitle.toLowerCase().includes(entry.term.toLowerCase()) ? 12 : 0);
    return scoreB - scoreA;
  });

  // 2. Fetch both Primary and Companion Worked Derivations and choose best default tab
  const primaryDerivation = WEEKLY_WORKED_DERIVATIONS[entry.relatedWeekId] ?? null;
  const companionDerivation = WEEKLY_COMPANION_DERIVATIONS[entry.relatedWeekId] ?? null;

  let preferredDerivationSlot: "primary" | "companion" = "primary";
  if (primaryDerivation && companionDerivation) {
    const pText = `${primaryDerivation.title} ${primaryDerivation.subtitle} ${primaryDerivation.problemPrompt} ${primaryDerivation.finalTakeaway}`;
    const cText = `${companionDerivation.title} ${companionDerivation.subtitle} ${companionDerivation.problemPrompt} ${companionDerivation.finalTakeaway}`;
    const pScore = scoreOverlap(termKeywords, pText);
    const cScore = scoreOverlap(termKeywords, cText);
    if (cScore > pScore + 2) {
      preferredDerivationSlot = "companion";
    }
  } else if (!primaryDerivation && companionDerivation) {
    preferredDerivationSlot = "companion";
  }

  // 3. Rank Business Case Dossiers: same-class cases prioritized + keyword relevance
  const scoredCases = BUSINESS_CASES_DATA.map((dossier) => {
    const sameClassBonus = dossier.weekId === entry.relatedWeekId ? 20 : 0;
    const caseBlob = [
      dossier.title,
      dossier.subtitle,
      dossier.industry,
      dossier.strategicDilemma,
      dossier.gameModelMapping.modelType,
      dossier.gameModelMapping.equilibriumConcept,
      dossier.gameModelMapping.strategicLogic,
      dossier.executiveTakeaway,
    ].join(" ");
    const overlap = scoreOverlap(termKeywords, caseBlob);
    return { dossier, score: sameClassBonus + overlap };
  })
    .filter((item) => item.score >= 12)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.dossier);

  const linkedCases =
    scoredCases.length > 0
      ? scoredCases
      : BUSINESS_CASES_DATA.filter((c) => c.weekId === entry.relatedWeekId).slice(0, 3);

  // 4. Cross-linked Related Terms (same class + mentioned in definition/takeaway)
  const definitionBlob = `${entry.shortDefinition} ${entry.strategicTakeaway}`.toLowerCase();
  const relatedTerms = GLOSSARY_LEXICON.filter((other) => other.id !== entry.id)
    .map((other) => {
      let score = other.relatedWeekId === entry.relatedWeekId ? 6 : 0;
      const otherVariants = [other.term, ...(other.aliases ?? [])];
      if (otherVariants.some((v) => v.length >= 4 && definitionBlob.includes(v.toLowerCase()))) {
        score += 10;
      }
      if (Math.abs(other.relatedWeekId - entry.relatedWeekId) === 1) {
        score += 1;
      }
      return { other, score };
    })
    .filter((x) => x.score >= 6)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((x) => x.other);

  const enriched: EnrichedGlossaryTerm = {
    entry,
    classLabel: formatClassLabel(entry.relatedWeekId),
    classShort: formatClassShort(entry.relatedWeekId),
    classDomain: CLASS_DOMAIN_TITLES[entry.relatedWeekId] ?? "Applied Game Theory",
    matchedFormulaPairs,
    primaryDerivation,
    companionDerivation,
    preferredDerivationSlot,
    linkedCases,
    relatedTerms,
  };

  ENRICHED_CACHE.set(termId, enriched);
  return enriched;
}

/**
 * Finds the best-matching canonical GlossaryEntry for a flashcard title or concept heading.
 */
export function findBestGlossaryEntryForText(
  text: string,
  preferredWeekId?: number
): GlossaryEntry | null {
  const lower = text.toLowerCase().trim();
  if (!lower) return null;

  // Direct exact or substring match on term / alias
  for (const entry of GLOSSARY_LEXICON) {
    if (entry.term.toLowerCase() === lower) return entry;
    if ((entry.aliases ?? []).some((a) => a.toLowerCase() === lower)) return entry;
  }

  const keywords = extractKeywords(text);
  let best: { entry: GlossaryEntry; score: number } | null = null;
  for (const entry of GLOSSARY_LEXICON) {
    let score = preferredWeekId !== undefined && entry.relatedWeekId === preferredWeekId ? 8 : 0;
    if (lower.includes(entry.term.toLowerCase())) score += 16;
    if ((entry.aliases ?? []).some((a) => a.length >= 4 && lower.includes(a.toLowerCase()))) {
      score += 12;
    }
    score += scoreOverlap(
      keywords,
      `${entry.term} ${(entry.aliases ?? []).join(" ")} ${entry.shortDefinition}`
    );
    if (!best || score > best.score) {
      best = { entry, score };
    }
  }

  return best && best.score >= 8 ? best.entry : null;
}

// ---------------------------------------------------------------------------
// Shared Auto-Highlight Matching Engine (React Prose + HTML Markdown Recaps)
// ---------------------------------------------------------------------------

const UPPERCASE_ACRONYMS = new Set([
  "NE",
  "SPE",
  "SPNE",
  "MSNE",
  "BNE",
  "IESDS",
  "CKR",
  "TFT",
  "VCG",
  "GSP",
  "SMRA",
  "BATNA",
  "ZOPA",
  "FPA",
  "SPA",
  "IPV",
  "NBS",
  "RET",
  "DSIC",
  "BIC",
  "MFN",
  "PARTS",
  "SLA",
]);

interface MatchRule {
  pattern: string;
  entry: GlossaryEntry;
  caseSensitive: boolean;
}

const MATCH_RULES: MatchRule[] = GLOSSARY_LEXICON.flatMap((entry) => {
  const rawVariants = [entry.term, ...(entry.aliases ?? [])];
  const rules: MatchRule[] = [];
  for (const raw of rawVariants) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    // Allow short uppercase acronyms (e.g. NE, VCG, GSP, FPA, SPA) only with exact uppercase match
    if (UPPERCASE_ACRONYMS.has(trimmed)) {
      rules.push({ pattern: trimmed, entry, caseSensitive: true });
    } else if (trimmed.length >= 4) {
      rules.push({ pattern: trimmed, entry, caseSensitive: false });
    }
  }
  return rules;
}).sort((a, b) => b.pattern.length - a.pattern.length);

const ESCAPED_PATTERNS = MATCH_RULES.map((r) =>
  r.pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
).join("|");

const COMBINED_REGEX = new RegExp(`\\b(${ESCAPED_PATTERNS})\\b`, "gi");

const CASE_SENSITIVE_MAP = new Map<string, GlossaryEntry>();
const CASE_INSENSITIVE_MAP = new Map<string, GlossaryEntry>();
for (const rule of MATCH_RULES) {
  if (rule.caseSensitive) {
    if (!CASE_SENSITIVE_MAP.has(rule.pattern)) {
      CASE_SENSITIVE_MAP.set(rule.pattern, rule.entry);
    }
  } else {
    const key = rule.pattern.toLowerCase();
    if (!CASE_INSENSITIVE_MAP.has(key)) {
      CASE_INSENSITIVE_MAP.set(key, rule.entry);
    }
  }
}

export function resolveMatchedGlossaryEntry(matchedText: string): GlossaryEntry | null {
  const exact = CASE_SENSITIVE_MAP.get(matchedText);
  if (exact) return exact;
  return CASE_INSENSITIVE_MAP.get(matchedText.toLowerCase()) ?? null;
}

export interface TextHighlightSegment {
  type: "text" | "term";
  text: string;
  entry?: GlossaryEntry;
}

/**
 * Splits plain prose into text and matched canonical glossary term segments,
 * highlighting at most once per unique term (and up to `maxTerms`).
 */
export function segmentTextWithGlossaryTerms(
  text: string,
  options?: { maxTerms?: number; excludeTermIds?: Set<string> }
): TextHighlightSegment[] {
  const maxTerms = options?.maxTerms ?? 5;
  const excludeIds = options?.excludeTermIds;

  const segments: TextHighlightSegment[] = [];
  const seenIds = new Set<string>();
  let lastIndex = 0;
  let count = 0;

  COMBINED_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = COMBINED_REGEX.exec(text)) !== null) {
    const matchedText = match[0];
    const entry = resolveMatchedGlossaryEntry(matchedText);
    if (!entry || seenIds.has(entry.id) || excludeIds?.has(entry.id) || count >= maxTerms) {
      continue;
    }

    if (match.index > lastIndex) {
      segments.push({ type: "text", text: text.slice(lastIndex, match.index) });
    }

    seenIds.add(entry.id);
    count++;
    segments.push({ type: "term", text: matchedText, entry });
    lastIndex = match.index + matchedText.length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: "text", text: text.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ type: "text", text }];
}

const SKIP_HTML_TAGS = new Set([
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "code",
  "pre",
  "a",
  "button",
  "mark",
  "script",
  "style",
  "svg",
  "math",
]);

/**
 * Safely annotates rendered Markdown HTML with interactive glossary term buttons,
 * skipping headings, code blocks, links, search <mark> spans, and KaTeX subtrees.
 */
export function highlightGlossaryTermsInHtml(html: string, maxUniqueTerms = 24): string {
  if (!html) return html;

  const tokenRegex = /(<\/?[^>]+>)/g;
  const parts = html.split(tokenRegex);
  const seenIds = new Set<string>();
  let highlightedCount = 0;

  // Track skipped tag nesting depth and KaTeX span nesting depth
  let skipDepth = 0;
  let katexDepth = 0;

  const out: string[] = [];

  for (const part of parts) {
    if (!part) continue;

    if (part.startsWith("<")) {
      const isClosing = /^<\//.test(part);
      const isSelfClosing = /\/>$/.test(part);
      const tagMatch = part.match(/^<\/?([a-zA-Z0-9-]+)/);
      const tagName = tagMatch ? tagMatch[1].toLowerCase() : "";

      if (!isSelfClosing) {
        if (isClosing) {
          if (SKIP_HTML_TAGS.has(tagName) && skipDepth > 0) skipDepth--;
          if (tagName === "span" && katexDepth > 0) katexDepth--;
        } else {
          if (SKIP_HTML_TAGS.has(tagName)) {
            skipDepth++;
          }
          if (tagName === "span") {
            if (katexDepth > 0 || /class=["'][^"']*\bkatex\b/.test(part)) {
              katexDepth++;
            }
          }
        }
      }
      out.push(part);
      continue;
    }

    if (skipDepth > 0 || katexDepth > 0 || highlightedCount >= maxUniqueTerms) {
      out.push(part);
      continue;
    }

    // Highlight first occurrence of canonical terms in this text node
    COMBINED_REGEX.lastIndex = 0;
    let lastIdx = 0;
    let rebuilt = "";
    let match: RegExpExecArray | null;
    while ((match = COMBINED_REGEX.exec(part)) !== null) {
      const matchedText = match[0];
      const entry = resolveMatchedGlossaryEntry(matchedText);
      if (!entry || seenIds.has(entry.id) || highlightedCount >= maxUniqueTerms) {
        continue;
      }
      rebuilt += part.slice(lastIdx, match.index);
      seenIds.add(entry.id);
      highlightedCount++;
      rebuilt += `<button type="button" class="glossary-md-term print-inline-term" data-glossary-term-id="${entry.id}" title="Inspect ${entry.term} — derivation & business context">${matchedText}</button>`;
      lastIdx = match.index + matchedText.length;
    }

    if (lastIdx === 0) {
      out.push(part);
    } else {
      rebuilt += part.slice(lastIdx);
      out.push(rebuilt);
    }
  }

  return out.join("");
}
