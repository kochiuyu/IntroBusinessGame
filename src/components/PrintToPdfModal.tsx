import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { BeamerFrameSlide } from "../data/curatedDecks";
import { BeamerSlideRenderer } from "./BeamerSlideRenderer";
import {
  buildPresenterPdfFilename,
  endPresenterPrintSession,
  triggerPresenterPrintToPdf,
  type PresenterPrintScope,
  type PrintSessionSnapshot,
} from "../utils/presenterPrintPdf";
import { formatClassLabel } from "../utils/classLabeling";

interface PrintToPdfModalProps {
  open: boolean;
  weekId: number;
  weekTitle: string;
  mainSlides: BeamerFrameSlide[];
  appendixSlides: BeamerFrameSlide[];
  onClose: () => void;
}

export const PrintToPdfModal: React.FC<PrintToPdfModalProps> = ({
  open,
  weekId,
  weekTitle,
  mainSlides,
  appendixSlides,
  onClose,
}) => {
  const hasAppendix = appendixSlides.length > 0;
  const [scope, setScope] = useState<PresenterPrintScope>(
    hasAppendix ? "complete" : "main"
  );
  const [includeNotes, setIncludeNotes] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const [isPrintActive, setIsPrintActive] = useState(false);

  const printDeckRef = useRef<HTMLDivElement | null>(null);
  const activeSnapshotRef = useRef<PrintSessionSnapshot | null>(null);

  // Sync default scope when switching weeks
  useEffect(() => {
    setScope(hasAppendix ? "complete" : "main");
  }, [weekId, hasAppendix]);

  // Close modal on Escape key while open and not mid-print
  useEffect(() => {
    if (!open || isPreparing) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, isPreparing, onClose]);

  // Safety cleanup if component unmounts during an active print session
  useEffect(() => {
    return () => {
      if (activeSnapshotRef.current?.active) {
        endPresenterPrintSession(activeSnapshotRef.current, printDeckRef.current);
        activeSnapshotRef.current = null;
      }
    };
  }, []);

  const entries = useMemo(() => {
    const list: Array<{
      key: string;
      slide: BeamerFrameSlide;
      footerLeft: string;
      slideBadge: string;
    }> = [];

    if (scope === "complete" || scope === "main") {
      mainSlides.forEach((s, idx) => {
        list.push({
          key: `pdf-main-${s.id}`,
          slide: s,
          footerLeft: `Strategic Game Theory · ${formatClassLabel(weekId)}: ${weekTitle}`,
          slideBadge: `Slide ${String(idx + 1).padStart(2, "0")} / ${String(
            mainSlides.length
          ).padStart(2, "0")}`,
        });
      });
    }

    if (scope === "complete" || scope === "appendix") {
      appendixSlides.forEach((s, idx) => {
        list.push({
          key: `pdf-app-${s.id}`,
          slide: s,
          footerLeft: `Strategic Game Theory · ${formatClassLabel(weekId)}: ${weekTitle} · Supplementary Appendix`,
          slideBadge: `Appendix S${idx + 1} / ${appendixSlides.length}`,
        });
      });
    }

    return list;
  }, [scope, mainSlides, appendixSlides, weekId, weekTitle]);

  const previewFilename = useMemo(
    () =>
      `${buildPresenterPdfFilename({
        weekId,
        weekTitle,
        scope,
        includeNotes,
        hasAppendix,
      })}.pdf`,
    [weekId, weekTitle, scope, includeNotes, hasAppendix]
  );

  const handleTriggerPrint = async () => {
    if (isPreparing || entries.length === 0) return;
    setIsPreparing(true);
    setIsPrintActive(true);

    // Wait one tick so the portal deck is guaranteed to be in the DOM before measurement
    await new Promise<void>((resolve) => {
      window.requestAnimationFrame(() => resolve());
    });

    const snapshot = await triggerPresenterPrintToPdf({
      deckEl: printDeckRef.current,
      titleOptions: {
        weekId,
        weekTitle,
        scope,
        includeNotes,
        hasAppendix,
      },
      onBeforePrintDialog: () => {
        setIsPreparing(false);
        onClose();
      },
      onAfterPrintCleanup: () => {
        activeSnapshotRef.current = null;
        setIsPrintActive(false);
        setIsPreparing(false);
      },
    });

    activeSnapshotRef.current = snapshot;
  };

  const shouldMountPrintDeck = open || isPrintActive;
  if (!shouldMountPrintDeck) return null;

  return createPortal(
    <>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="print-pdf-modal-title"
          className="presenter-screen-only fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs animate-fadeIn"
          onClick={() => {
            if (!isPreparing) onClose();
          }}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-700 rounded-2xl p-6 space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-mono font-semibold text-blue-800 dark:text-blue-400">
                  {formatClassLabel(weekId)} · Landscape Slide Deck PDF
                </div>
                <h3
                  id="print-pdf-modal-title"
                  className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-100"
                >
                  Print Module Presentation to PDF
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Formats each slide into a clean 1-slide-per-page landscape handout with auto-fit scaling, crisp KaTeX math, and vector payoff diagrams.
                </p>
              </div>
              <button
                type="button"
                disabled={isPreparing}
                onClick={onClose}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 px-2 py-1 rounded-md hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                aria-label="Close Print to PDF dialog"
              >
                Close ×
              </button>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Slides to Include
              </div>

              <div className="space-y-2">
                {hasAppendix && (
                  <label
                    className={`flex items-start justify-between gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                      scope === "complete"
                        ? "border-blue-700 dark:border-blue-400 bg-blue-50/55 dark:bg-blue-950/40"
                        : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="module-pdf-scope"
                        checked={scope === "complete"}
                        onChange={() => setScope("complete")}
                        className="mt-0.5 accent-blue-800"
                      />
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          Complete Deck (Main + Supplementary Appendix)
                        </div>
                        <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                          Full classroom slide flow followed by optional technical derivations
                        </div>
                      </div>
                    </div>
                    <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                      {mainSlides.length + appendixSlides.length}p
                    </span>
                  </label>
                )}

                <label
                  className={`flex items-start justify-between gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                    scope === "main"
                      ? "border-blue-700 dark:border-blue-400 bg-blue-50/55 dark:bg-blue-950/40"
                      : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="module-pdf-scope"
                      checked={scope === "main"}
                      onChange={() => setScope("main")}
                      className="mt-0.5 accent-blue-800"
                    />
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        Core Lecture Slides Only
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                        Primary classroom presentation frames without appendix slides
                      </div>
                    </div>
                  </div>
                  <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                    {mainSlides.length}p
                  </span>
                </label>

                {hasAppendix && (
                  <label
                    className={`flex items-start justify-between gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                      scope === "appendix"
                        ? "border-blue-700 dark:border-blue-400 bg-blue-50/55 dark:bg-blue-950/40"
                        : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="module-pdf-scope"
                        checked={scope === "appendix"}
                        onChange={() => setScope("appendix")}
                        className="mt-0.5 accent-blue-800"
                      />
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          Supplementary Appendix Only
                        </div>
                        <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                          Deep-dive proofs, sensitivity tables, and revision summaries
                        </div>
                      </div>
                    </div>
                    <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                      {appendixSlides.length}p
                    </span>
                  </label>
                )}
              </div>
            </div>

            <label className="flex items-start gap-2.5 p-3 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/75 dark:bg-slate-950/45 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={includeNotes}
                onChange={(e) => setIncludeNotes(e.target.checked)}
                className="mt-0.5 accent-blue-800"
              />
              <div>
                <div className="font-semibold text-slate-900 dark:text-slate-100">
                  Include Instructor Speaker Notes
                </div>
                <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                  Appends a compact talking-points and pitfall-alert band along the bottom of each slide page
                </div>
              </div>
            </label>

            <div className="rounded-lg border border-stone-200/80 dark:border-slate-800 bg-[#F7F5F0]/60 dark:bg-slate-950/50 px-3 py-2 text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Suggested PDF filename
                </span>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {entries.length} landscape {entries.length === 1 ? "page" : "pages"}
                </span>
              </div>
              <div className="font-mono text-[11px] text-slate-900 dark:text-slate-200 truncate">
                {previewFilename}
              </div>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              In the print dialog, choose <strong>Save as PDF</strong> with <strong>Landscape</strong> layout and enable <strong>Background graphics</strong> to preserve matrix and equilibrium highlights.
            </p>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={isPreparing}
                onClick={onClose}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-stone-200/90 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isPreparing || entries.length === 0}
                onClick={() => void handleTriggerPrint()}
                className="min-h-[38px] px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-semibold disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                {isPreparing
                  ? "Preparing Landscape PDF..."
                  : `Print ${formatClassLabel(weekId)} to PDF →`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dedicated landscape print deck using existing presenter-print-deck CSS */}
      <div
        ref={printDeckRef}
        className="presenter-print-deck hidden"
        aria-hidden="true"
      >
        {entries.map((entry, pageIdx) => (
          <section key={entry.key} className="print-slide-page">
            <div className="print-slide-body">
              <div className="print-slide-scale-inner">
                <BeamerSlideRenderer
                  slide={entry.slide}
                  revealStep={
                    entry.slide.revealStages
                      ? Math.max(0, entry.slide.revealStages.length - 1)
                      : 0
                  }
                  isPrintMode
                />
              </div>
            </div>
            {includeNotes && entry.slide.speakerNotes.talkingPoints.length > 0 && (
              <div className="print-slide-notes">
                <strong className="font-semibold text-slate-900 mr-1.5">
                  Instructor Notes (~{entry.slide.speakerNotes.suggestedMinutes} min):
                </strong>
                <span>{entry.slide.speakerNotes.talkingPoints.join(" · ")}</span>
                {entry.slide.speakerNotes.pitfallAlert && (
                  <span className="ml-2 text-amber-900">
                    <strong>Alert:</strong> {entry.slide.speakerNotes.pitfallAlert}
                  </span>
                )}
              </div>
            )}
            <div className="pt-2 mt-2.5 border-t border-slate-200 flex items-center justify-between gap-4 text-[10.5px] text-slate-500 font-mono shrink-0">
              <span className="truncate">{entry.footerLeft}</span>
              <span className="shrink-0">
                {entry.slideBadge} · Page {pageIdx + 1} of {entries.length}
              </span>
            </div>
          </section>
        ))}
      </div>
    </>,
    document.body
  );
};
