import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { GLOSSARY_BY_ID, GLOSSARY_LEXICON, type GlossaryEntry } from "../data/expositionData";
import { MathTex } from "./MathTex";
import { formatClassLabel } from "../utils/classLabeling";

interface GlossaryTermProps {
  termId: string;
  children?: React.ReactNode;
  onNavigateToWeek?: (weekId: number) => void;
}

export const GlossaryTerm: React.FC<GlossaryTermProps> = ({
  termId,
  children,
  onNavigateToWeek,
}) => {
  const entry = GLOSSARY_BY_ID[termId];
  const [isOpen, setIsOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const tooltipId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setPinned(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setPinned(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  if (!entry) {
    return <>{children ?? termId}</>;
  }

  const updateAlignment = () => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    setAlignRight(rect.left > window.innerWidth * 0.56);
  };

  const openPopover = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    updateAlignment();
    setIsOpen(true);
  };

  const scheduleClose = () => {
    if (pinned) return;
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 120);
  };

  return (
    <span
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={openPopover}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        aria-describedby={isOpen ? tooltipId : undefined}
        aria-expanded={isOpen}
        onFocus={openPopover}
        onBlur={() => {
          if (!pinned) scheduleClose();
        }}
        onClick={(e) => {
          e.stopPropagation();
          updateAlignment();
          setPinned((prev) => {
            const next = !prev;
            setIsOpen(next);
            return next;
          });
        }}
        className="print-inline-term inline font-medium text-inherit underline decoration-dotted decoration-blue-600/70 dark:decoration-blue-400/70 underline-offset-[3px] hover:decoration-solid hover:text-blue-800 dark:hover:text-blue-300 transition-colors cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-400 rounded-xs"
      >
        {children ?? entry.term}
      </button>

      {isOpen && (
        <span
          id={tooltipId}
          role="tooltip"
          onMouseEnter={openPopover}
          onMouseLeave={scheduleClose}
          className={`print-hide absolute z-40 top-full mt-2 w-72 sm:w-80 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg text-left text-xs not-italic font-sans font-normal leading-relaxed text-slate-700 dark:text-slate-300 space-y-2.5 animate-fadeIn ${
            alignRight ? "right-0" : "left-0"
          }`}
        >
          <span className="flex items-baseline justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <span className="font-serif font-semibold text-sm text-slate-900 dark:text-slate-100">
              {entry.term}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
              {formatClassLabel(entry.relatedWeekId)}
            </span>
          </span>

          <span className="block text-slate-700 dark:text-slate-300">
            {entry.shortDefinition}
          </span>

          {entry.formulaLatex && (
            <span className="block py-2 px-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 overflow-x-auto text-slate-900 dark:text-slate-100">
              <MathTex math={entry.formulaLatex} />
            </span>
          )}

          <span className="block text-[11px] text-slate-600 dark:text-slate-400">
            <strong className="text-slate-900 dark:text-slate-100 font-semibold">Strategic takeaway: </strong>
            {entry.strategicTakeaway}
          </span>

          {onNavigateToWeek && (
            <span className="flex items-center justify-between pt-1.5 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setPinned(false);
                  onNavigateToWeek(entry.relatedWeekId);
                }}
                className="text-[11px] font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap"
              >
                Open {formatClassLabel(entry.relatedWeekId)} Notes →
              </button>
              {pinned && (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setPinned(false);
                  }}
                  className="text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                >
                  Close
                </button>
              )}
            </span>
          )}
        </span>
      )}
    </span>
  );
};

interface AnnotatedProseProps {
  text: string;
  onNavigateToWeek?: (weekId: number) => void;
  maxTerms?: number;
}

const MATCH_CATALOG: Array<{ pattern: string; entry: GlossaryEntry }> = GLOSSARY_LEXICON.flatMap(
  (entry) => {
    const variants = [entry.term, ...(entry.aliases ?? [])].filter((v) => v.length >= 4);
    return variants.map((pattern) => ({ pattern, entry }));
  }
).sort((a, b) => b.pattern.length - a.pattern.length);

const ESCAPED_PATTERN = MATCH_CATALOG.map((item) =>
  item.pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
).join("|");

const LOOKUP_REGEX = new RegExp(`\\b(${ESCAPED_PATTERN})\\b`, "gi");

const ENTRY_BY_LOWER: Record<string, GlossaryEntry> = {};
for (const item of MATCH_CATALOG) {
  const key = item.pattern.toLowerCase();
  if (!ENTRY_BY_LOWER[key]) {
    ENTRY_BY_LOWER[key] = item.entry;
  }
}

/**
 * Automatically wraps the first occurrence of canonical game-theory concepts
 * inside plain-English text with accessible hoverable/focusable GlossaryTerm tooltips.
 */
export const AnnotatedProse: React.FC<AnnotatedProseProps> = ({
  text,
  onNavigateToWeek,
  maxTerms = 4,
}) => {
  const nodes = useMemo(() => {
    const result: React.ReactNode[] = [];
    const seenIds = new Set<string>();
    let lastIndex = 0;
    let count = 0;

    LOOKUP_REGEX.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = LOOKUP_REGEX.exec(text)) !== null) {
      const matchedText = match[0];
      const entry = ENTRY_BY_LOWER[matchedText.toLowerCase()];
      if (!entry || seenIds.has(entry.id) || count >= maxTerms) {
        continue;
      }

      if (match.index > lastIndex) {
        result.push(text.slice(lastIndex, match.index));
      }

      seenIds.add(entry.id);
      count++;
      result.push(
        <GlossaryTerm
          key={`${entry.id}-${match.index}`}
          termId={entry.id}
          onNavigateToWeek={onNavigateToWeek}
        >
          {matchedText}
        </GlossaryTerm>
      );
      lastIndex = match.index + matchedText.length;
    }

    if (lastIndex < text.length) {
      result.push(text.slice(lastIndex));
    }

    return result;
  }, [text, onNavigateToWeek, maxTerms]);

  return <>{nodes}</>;
};
