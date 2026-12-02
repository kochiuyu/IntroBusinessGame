import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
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

interface TooltipPosition {
  top: number;
  left: number;
}

const TOOLTIP_GAP = 8;
const VIEWPORT_MARGIN = 12;

export const GlossaryTerm: React.FC<GlossaryTermProps> = ({
  termId,
  children,
  onNavigateToWeek,
}) => {
  const glossary = useGlossaryDictionary();
  const entry = GLOSSARY_BY_ID[termId];
  const [isOpen, setIsOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [coords, setCoords] = useState<TooltipPosition | null>(null);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const tooltipId = useId();

  const updatePosition = useCallback(() => {
    const triggerEl = buttonRef.current ?? wrapperRef.current;
    if (!triggerEl || typeof window === "undefined") return;

    const rect = triggerEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const measured = tooltipRef.current?.getBoundingClientRect();
    const tooltipWidth = measured?.width || Math.min(320, vw - VIEWPORT_MARGIN * 2);
    const tooltipHeight = measured?.height || 240;

    // Prefer opening below the term; flip above only when bottom space is insufficient
    // and there is meaningfully more room above. Always clamp strictly inside the viewport
    // so the term header at the top of the tooltip is never clipped off-screen.
    const spaceBelow = vh - rect.bottom - TOOLTIP_GAP - VIEWPORT_MARGIN;
    const spaceAbove = rect.top - TOOLTIP_GAP - VIEWPORT_MARGIN;

    let top: number;
    if (spaceBelow >= tooltipHeight || spaceBelow >= spaceAbove) {
      top = rect.bottom + TOOLTIP_GAP;
    } else {
      top = rect.top - tooltipHeight - TOOLTIP_GAP;
    }

    const maxTop = Math.max(VIEWPORT_MARGIN, vh - tooltipHeight - VIEWPORT_MARGIN);
    top = Math.max(VIEWPORT_MARGIN, Math.min(top, maxTop));

    let left = rect.left;
    if (left + tooltipWidth > vw - VIEWPORT_MARGIN) {
      left = Math.min(rect.right - tooltipWidth, vw - tooltipWidth - VIEWPORT_MARGIN);
    }
    const maxLeft = Math.max(VIEWPORT_MARGIN, vw - tooltipWidth - VIEWPORT_MARGIN);
    left = Math.max(VIEWPORT_MARGIN, Math.min(left, maxLeft));

    setCoords((prev) =>
      prev && Math.abs(prev.top - top) < 0.5 && Math.abs(prev.left - left) < 0.5
        ? prev
        : { top, left }
    );
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;
    updatePosition();
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (
        target &&
        !wrapperRef.current?.contains(target) &&
        !tooltipRef.current?.contains(target)
      ) {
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
    const handleViewportChange = () => {
      const triggerEl = buttonRef.current ?? wrapperRef.current;
      if (triggerEl && !pinned) {
        const rect = triggerEl.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          setIsOpen(false);
          return;
        }
      }
      updatePosition();
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    window.addEventListener("scroll", handleViewportChange, { capture: true, passive: true });
    window.addEventListener("resize", handleViewportChange, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && tooltipRef.current) {
      ro = new ResizeObserver(() => updatePosition());
      ro.observe(tooltipRef.current);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("scroll", handleViewportChange, true);
      window.removeEventListener("resize", handleViewportChange);
      ro?.disconnect();
    };
  }, [isOpen, pinned, updatePosition]);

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

  const openPopover = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    updatePosition();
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
    updatePosition();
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

  const tooltipPortal =
    isOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            onMouseEnter={openPopover}
            onMouseLeave={scheduleClose}
            onClick={(e) => e.stopPropagation()}
            style={
              coords
                ? { top: coords.top, left: coords.left }
                : { top: VIEWPORT_MARGIN, left: VIEWPORT_MARGIN, visibility: "hidden" }
            }
            className="print-hide fixed z-[130] w-[min(20rem,calc(100vw-1.5rem))] max-h-[calc(100vh-1.5rem)] overflow-y-auto p-4 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 shadow-xl text-left text-xs not-italic font-sans font-normal leading-relaxed text-slate-700 dark:text-slate-300 space-y-2.5 animate-fadeIn"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-stone-200/80 dark:border-slate-800 pb-2">
              <span className="font-serif font-semibold text-sm text-slate-950 dark:text-slate-100 leading-snug min-w-0">
                {entry.term}
              </span>
              <span className="text-[11px] font-mono font-medium text-blue-800 dark:text-blue-400 whitespace-nowrap shrink-0 tabular-nums">
                {formatClassLabel(entry.relatedWeekId)}
              </span>
            </div>

            <div className="text-slate-700 dark:text-slate-300">
              {entry.shortDefinition}
            </div>

            {entry.formulaLatex && (
              <div className="py-2 px-2.5 rounded-lg bg-[#F7F5F0] dark:bg-slate-800/80 border border-stone-200/80 dark:border-slate-700/80 overflow-x-auto text-slate-950 dark:text-slate-100">
                <MathTex math={entry.formulaLatex} />
              </div>
            )}

            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              <strong className="text-slate-900 dark:text-slate-100 font-semibold">
                Strategic takeaway:{" "}
              </strong>
              {entry.strategicTakeaway}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-200/80 dark:border-slate-800">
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
                  className="text-[11.5px] font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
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
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <span
      ref={wrapperRef}
      className="relative inline"
      onMouseEnter={openPopover}
      onMouseLeave={scheduleClose}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-describedby={isOpen ? tooltipId : undefined}
        aria-haspopup={glossary ? "dialog" : undefined}
        aria-expanded={isOpen}
        onFocus={openPopover}
        onBlur={() => {
          if (!pinned) scheduleClose();
        }}
        onClick={handleOpenDeepOverlay}
        className="print-inline-term inline font-medium text-inherit underline decoration-dotted decoration-blue-700/65 dark:decoration-blue-400/70 underline-offset-[3px] hover:decoration-solid hover:bg-blue-50/80 dark:hover:bg-blue-950/50 hover:text-blue-900 dark:hover:text-blue-200 px-0.5 -mx-0.5 rounded-xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-400"
      >
        {children ?? entry.term}
      </button>

      {tooltipPortal}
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
