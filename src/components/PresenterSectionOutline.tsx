import React, { useEffect, useRef } from "react";
import type { PresentationSlide } from "../utils/presentationDeckBuilder";

export interface OutlineSectionItem {
  id: string;
  label: string;
  keyHint: string;
  startIndex: number;
  endIndex: number;
  slideCount: number;
}

/**
 * Groups consecutive slides into clean thematic Beamer-style sections
 * for the sticky Presenter Mode outline bar.
 */
export function buildDeckOutlineSections(
  slides: PresentationSlide[],
  activeDeckSection: "main" | "appendix"
): OutlineSectionItem[] {
  if (slides.length === 0) return [];

  const normalizeTag = (rawTag: string, idx: number): { key: string; label: string } => {
    const trimmed = rawTag.trim();

    if (activeDeckSection === "appendix") {
      if (trimmed === "Optional Supplementary Slides") {
        return { key: "app-overview", label: "Overview" };
      }
      if (
        trimmed === "Supplementary · Payoff Construction" ||
        trimmed === "Supplementary · Payoff Decomposition"
      ) {
        return { key: "app-payoffs", label: "Payoff Model" };
      }
      if (trimmed === "Supplementary · Subgame & SPE") {
        return { key: "app-spe", label: "Subgames & SPE" };
      }
      if (trimmed === "Supplementary · Timing & Players") {
        return { key: "app-timing", label: "Timing & Players" };
      }
      if (trimmed === "Supplementary · Common Errors") {
        return { key: "app-errors", label: "Common Errors" };
      }
      if (trimmed === "Supplementary · Payoff Meaning") {
        return { key: "app-payoff-meaning", label: "Payoff Meaning" };
      }
      if (trimmed === "Supplementary · Equilibrium Verification") {
        return { key: "app-eq-verify", label: "Verification" };
      }
      if (trimmed === "Supplementary · Expected Payoff") {
        return { key: "app-expected-payoff", label: "Expected Payoff" };
      }
      if (trimmed === "Supplementary · General 2×2 Formula") {
        return { key: "app-general-2x2", label: "General 2×2" };
      }
      if (trimmed === "Supplementary · Credibility & Sunk Costs") {
        return { key: "app-credibility", label: "Credibility & Sunk Costs" };
      }
      if (trimmed === "Supplementary · Profit & Value") {
        return { key: "app-profit-value", label: "Profit & Value" };
      }
      if (trimmed === "Supplementary · Signalling vs. Commitment") {
        return { key: "app-signalling", label: "Signalling vs. Commitment" };
      }
      if (trimmed === "Supplementary · Discounting & Thresholds") {
        return { key: "app-discounting", label: "Discounting & Thresholds" };
      }
      if (trimmed === "Supplementary · Tit for Tat") {
        return { key: "app-tft", label: "Tit for Tat" };
      }
      if (trimmed === "Supplementary · Dominance Proof") {
        return { key: "app-dominance-proof", label: "Dominance Proof" };
      }
      if (trimmed === "Supplementary · Design Checklist") {
        return { key: "app-design-checklist", label: "Design Checklist" };
      }
      if (trimmed === "Supplementary · Privacy & Market Boundary") {
        return { key: "app-privacy-packaging", label: "Privacy & Packaging" };
      }
      if (trimmed === "Supplementary · Reserves & Scoring") {
        return { key: "app-reserves-scoring", label: "Reserves & Scoring" };
      }
      if (trimmed === "Supplementary · Integrity & Errors") {
        return { key: "app-integrity-errors", label: "Integrity & Errors" };
      }
      if (trimmed === "Supplementary · Outside Options & ZOPA") {
        return { key: "app-outside-options", label: "Outside Options & ZOPA" };
      }
      if (trimmed === "Supplementary · Nash Geometry & Weights") {
        return { key: "app-nash-geometry", label: "Nash Geometry" };
      }
      if (trimmed === "Supplementary · Rubinstein & Theory") {
        return { key: "app-rubinstein-theory", label: "Rubinstein & Theory" };
      }
      if (trimmed === "Supplementary · Practice & Errors") {
        return { key: "app-practice-errors", label: "Practice & Errors" };
      }
      if (trimmed === "Supplementary · Unraveling & Incentives") {
        return { key: "app-unraveling-incentives", label: "Unraveling & Incentives" };
      }
      if (trimmed === "Supplementary · Bayes & Contract Menus") {
        return { key: "app-bayes-menus", label: "Bayes & Menus" };
      }
      if (trimmed === "Supplementary · Applications & Errors") {
        return { key: "app-applications-errors", label: "Applications & Errors" };
      }
      if (trimmed === "Supplementary · Master Formula Ledger") {
        return { key: "app-formula-ledger", label: "Formula Ledger" };
      }
      if (trimmed === "Supplementary · Cross-Model Comparisons") {
        return { key: "app-cross-model", label: "Cross-Model Bridges" };
      }
      if (trimmed === "Supplementary · Diagnostic Errors") {
        return { key: "app-diagnostic-errors", label: "Recurring Errors" };
      }
      if (trimmed === "Supplementary · Syllabus & Roadmap") {
        return { key: "app-syllabus-roadmap", label: "Syllabus Map" };
      }
      if (trimmed === "Supplementary · Representation Guide") {
        return { key: "app-representation-guide", label: "Timing Test" };
      }
      if (trimmed === "Supplementary · Study & Assessment Guide") {
        return { key: "app-study-assessment", label: "Study & Memos" };
      }
      const cleaned = trimmed.replace(/^Supplementary\s*·\s*/i, "");
      if (cleaned === "Dominance Taxonomy") return { key: "app-dom", label: "Dominance" };
      if (cleaned === "Modelling Judgment") return { key: "app-assump", label: "Assumptions" };
      if (cleaned === "Formal Verification") return { key: "app-verify", label: "Verification" };
      if (cleaned === "Sensitivity Analysis") return { key: "app-sens", label: "Sensitivity" };
      if (cleaned === "Key Terms Quick Reference") return { key: "app-terms", label: "Key Terms" };
      return { key: `app-${cleaned.toLowerCase()}`, label: cleaned };
    }

    // Group opening front-matter slides (Title, Transition, Debrief, Opening Problem, Learning Outcomes)
    if (
      /^(?:Class|Week)\s+\d+/i.test(trimmed) ||
      trimmed === "Transition" ||
      trimmed === "Debrief" ||
      trimmed === "Opening Problem" ||
      trimmed === "Learning Outcomes"
    ) {
      return { key: "main-opening", label: "Opening" };
    }

    // Extract Beamer "\section{...}" labels formatted as "Section N · Title"
    const sectionMatch = trimmed.match(/^Section\s+\d+\s*·\s*(.+)$/i);
    if (sectionMatch) {
      const label = sectionMatch[1].trim();
      return { key: `main-${label.toLowerCase()}`, label };
    }

    // Fallback for any other tag
    return { key: `sec-${trimmed.toLowerCase()}-${idx}`, label: trimmed };
  };

  const grouped: Array<{ key: string; label: string; startIndex: number; endIndex: number }> = [];

  slides.forEach((slide, idx) => {
    const { key, label } = normalizeTag(slide.sectionTag, idx);
    const last = grouped[grouped.length - 1];
    if (last && last.key === key) {
      last.endIndex = idx;
    } else {
      grouped.push({ key, label, startIndex: idx, endIndex: idx });
    }
  });

  return grouped.map((sec, idx) => ({
    id: `${activeDeckSection}-${sec.key}-${idx}`,
    label: sec.label,
    keyHint: String(idx + 1),
    startIndex: sec.startIndex,
    endIndex: sec.endIndex,
    slideCount: sec.endIndex - sec.startIndex + 1,
  }));
}

interface PresenterSectionOutlineProps {
  sections: OutlineSectionItem[];
  currentIndex: number;
  activeDeckSection: "main" | "appendix";
  hasAppendix: boolean;
  appendixCount: number;
  onJumpToSlide: (index: number) => void;
  onSwitchDeckSection: (section: "main" | "appendix") => void;
}

export const PresenterSectionOutline: React.FC<PresenterSectionOutlineProps> = ({
  sections,
  currentIndex,
  activeDeckSection,
  hasAppendix,
  appendixCount,
  onJumpToSlide,
  onSwitchDeckSection,
}) => {
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    activeBtnRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "nearest",
      block: "nearest",
    });
  }, [currentIndex, activeDeckSection]);

  if (sections.length < 2) return null;

  return (
    <nav
      aria-label="Thematic slide section outline"
      className="sticky top-0 z-20 shrink-0 border-b border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/95 dark:bg-slate-900/95 backdrop-blur-xs"
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-6 flex items-stretch justify-between gap-3">
        <div className="flex items-stretch gap-1 overflow-x-auto min-w-0 py-0.5">
          {sections.map((section) => {
            const isActive =
              currentIndex >= section.startIndex && currentIndex <= section.endIndex;
            const isCompleted = currentIndex > section.endIndex;
            const withinPos = isActive ? currentIndex - section.startIndex + 1 : 0;
            const withinPct = isActive
              ? Math.round((withinPos / section.slideCount) * 100)
              : isCompleted
                ? 100
                : 0;

            const rangeLabel =
              activeDeckSection === "appendix"
                ? section.slideCount === 1
                  ? `S${section.startIndex + 1}`
                  : `S${section.startIndex + 1}–S${section.endIndex + 1}`
                : section.slideCount === 1
                  ? String(section.startIndex + 1).padStart(2, "0")
                  : `${String(section.startIndex + 1).padStart(2, "0")}–${String(section.endIndex + 1).padStart(2, "0")}`;

            return (
              <button
                key={section.id}
                ref={isActive ? activeBtnRef : undefined}
                type="button"
                onClick={() => onJumpToSlide(section.startIndex)}
                aria-current={isActive ? "step" : undefined}
                title={`Jump to ${section.label} (Slides ${rangeLabel} · Shortcut: ${section.keyHint})`}
                className={`group relative px-2.5 sm:px-3 py-2 text-xs flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  isActive
                    ? "text-slate-950 dark:text-slate-50 font-semibold"
                    : isCompleted
                      ? "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-50 font-medium"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                }`}
              >
                <span
                  className={`font-mono tabular-nums text-[10.5px] ${
                    isActive
                      ? "text-blue-800 dark:text-blue-400 font-bold"
                      : "text-stone-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                  }`}
                >
                  {section.keyHint}.
                </span>
                <span>{section.label}</span>
                <span
                  className={`font-mono tabular-nums text-[10px] ${
                    isActive
                      ? "text-blue-800/90 dark:text-blue-400/90"
                      : "text-stone-400 dark:text-slate-500"
                  }`}
                >
                  {isActive && section.slideCount > 1
                    ? `${withinPos}/${section.slideCount}`
                    : rangeLabel}
                </span>

                {/* Subtle Beamer-style bottom section progress hairline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-1.5 bottom-0 h-[2px] bg-transparent overflow-hidden rounded-full"
                >
                  <span
                    className={`block h-full transition-all duration-200 ${
                      isActive
                        ? "bg-blue-800 dark:bg-blue-400"
                        : isCompleted
                          ? "bg-stone-300 dark:bg-slate-700"
                          : "bg-transparent"
                    }`}
                    style={{ width: `${withinPct}%` }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {hasAppendix && (
          <div className="hidden sm:flex items-center pl-2.5 border-l border-stone-200 dark:border-slate-800 shrink-0">
            {activeDeckSection === "main" ? (
              <button
                type="button"
                onClick={() => onSwitchDeckSection("appendix")}
                className="text-[11px] font-medium text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
              >
                Appendix ({appendixCount}) →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSwitchDeckSection("main")}
                className="text-[11px] font-medium text-blue-800 dark:text-blue-400 hover:underline transition-colors cursor-pointer whitespace-nowrap"
              >
                ← Main Deck
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
