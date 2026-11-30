import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { GLOSSARY_BY_ID } from "../data/expositionData";
import { MathTex } from "./MathTex";
import { formatClassLabel } from "../utils/classLabeling";
import { useGlossaryDictionary } from "../contexts/GlossaryDictionaryContext";
import { segmentTextWithGlossaryTerms } from "../utils/glossaryEnricher";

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
  const glossary = useGlossaryDictionary();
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

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  if (!entry || (glossary && !glossary.highlightsEnabled)) {
    return <>{children ?? entry?.term ?? termId}</>;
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
    }, 130);
  };

  const handleOpenDeepOverlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (glossary) {
      setIsOpen(false);
      setPinned(false);
      glossary.openTermOverlay(entry.id);
      return;
    }
    updateAlignment();
    setPinned((prev) => {
      const next = !prev;
      setIsOpen(next);
      return next;
    });
  };

  const handleNavigate = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    setPinned(false);
    if (onNavigateToWeek) {
      onNavigateToWeek(entry.relatedWeekId);
    } else if (glossary?.navigateToWeek) {
      glossary.navigateToWeek(entry.relatedWeekId, "notes");
    }
  };

  return (
    <span
      ref={wrapperRef}
      className="relative inline"
      onMouseEnter={openPopover}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        aria-describedby={isOpen ? tooltipId : undefined}
        aria-haspopup={glossary ? "dialog" : undefined}
        aria-expanded={isOpen}
        onFocus={openPopover}
        onBlur={() => {
          if (!pinned) scheduleClose();
        }}
        onClick={handleOpenDeepOverlay}
        title={
          glossary
            ? `${entry.term} — Click for mathematical derivation & business context`
            : entry.term
        }
        className="print-inline-term inline font-medium text-inherit underline decoration-dotted decoration-blue-700/65 dark:decoration-blue-400/70 underline-offset-[3px] hover:decoration-solid hover:bg-blue-50/80 dark:hover:bg-blue-950/50 hover:text-blue-900 dark:hover:text-blue-200 px-0.5 -mx-0.5 rounded-xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-400"
      >
        {children ?? entry.term}
      </button>

      {isOpen && (
        <span
          id={tooltipId}
          role="tooltip"
          onMouseEnter={openPopover}
          onMouseLeave={scheduleClose}
          onClick={(e) => e.stopPropagation()}
          className={`print-hide absolute z-40 top-full mt-2 w-72 sm:w-80 p-4 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 shadow-lg text-left text-xs not-italic font-sans font-normal leading-relaxed text-slate-700 dark:text-slate-300 space-y-2.5 animate-fadeIn ${
            alignRight ? "right-0" : "left-0"
          }`}
        >
          <span className="flex items-baseline justify-between gap-2 border-b border-stone-200/80 dark:border-slate-800 pb-2">
            <span className="font-serif font-semibold text-sm text-slate-950 dark:text-slate-100">
              {entry.term}
            </span>
            <span className="text-[11px] font-mono font-medium text-blue-800 dark:text-blue-400 whitespace-nowrap shrink-0 tabular-nums">
              {formatClassLabel(entry.relatedWeekId)}
            </span>
          </span>

          <span className="block text-slate-700 dark:text-slate-300">
            {entry.shortDefinition}
          </span>

          {entry.formulaLatex && (
            <span className="block py-2 px-2.5 rounded-lg bg-[#F7F5F0] dark:bg-slate-800/80 border border-stone-200/80 dark:border-slate-700/80 overflow-x-auto text-slate-950 dark:text-slate-100">
              <MathTex math={entry.formulaLatex} />
            </span>
          )}

          <span className="block text-[11px] text-slate-600 dark:text-slate-400">
            <strong className="text-slate-900 dark:text-slate-100 font-semibold">
              Strategic takeaway:{" "}
            </strong>
            {entry.strategicTakeaway}
          </span>

          <span className="flex items-center justify-between gap-2 pt-2 border-t border-stone-200/80 dark:border-slate-800">
            {glossary ? (
              <button
                type="button"
                onClick={handleOpenDeepOverlay}
                className="text-[11.5px] font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                Deep Derivation &amp; Business Context →
              </button>
            ) : onNavigateToWeek ? (
              <button
                type="button"
                onClick={handleNavigate}
                className="text-[11px] font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                Open {formatClassLabel(entry.relatedWeekId)} Notes →
              </button>
            ) : null}

            {pinned && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                  setPinned(false);
                }}
                className="text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
              >
                Close
              </button>
            )}
          </span>
        </span>
      )}
    </span>
  );
};

interface AnnotatedProseProps {
  text: string;
  onNavigateToWeek?: (weekId: number) => void;
  maxTerms?: number;
  excludeTermIds?: string[];
}

/**
 * Automatically highlights the first occurrence of canonical game-theory concepts
 * inside plain-English text with Quick Peek tooltips linked to the full
 * Mathematical Derivation & Business Context overlay.
 */
export const AnnotatedProse: React.FC<AnnotatedProseProps> = ({
  text,
  onNavigateToWeek,
  maxTerms = 4,
  excludeTermIds,
}) => {
  const glossary = useGlossaryDictionary();
  const enabled = glossary ? glossary.highlightsEnabled : true;
  const excludeKey = excludeTermIds?.join("|") ?? "";

  const nodes = useMemo(() => {
    if (!enabled || !text) {
      return text;
    }

    const segments = segmentTextWithGlossaryTerms(text, {
      maxTerms,
      excludeTermIds: excludeKey ? new Set(excludeKey.split("|")) : undefined,
    });

    if (segments.length === 1 && segments[0].type === "text") {
      return text;
    }

    return segments.map((seg, idx) =>
      seg.type === "text" || !seg.entry ? (
        <React.Fragment key={`t-${idx}`}>{seg.text}</React.Fragment>
      ) : (
        <GlossaryTerm
          key={`${seg.entry.id}-${idx}`}
          termId={seg.entry.id}
          onNavigateToWeek={onNavigateToWeek}
        >
          {seg.text}
        </GlossaryTerm>
      )
    );
  }, [enabled, text, onNavigateToWeek, maxTerms, excludeKey]);

  return <>{nodes}</>;
};
