import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PresentationSlide, WeekPresentationSource } from "../utils/presentationDeckBuilder";
import {
  exportWeekDeckToPptx,
  type PptxExportScope,
  type PptxFormatMode,
} from "../utils/slideDeckPptxExporter";
import { BeamerSlideRenderer } from "./BeamerSlideRenderer";
import { formatClassLabel } from "../utils/classLabeling";

interface ExportPptxModalProps {
  open: boolean;
  week: Pick<WeekPresentationSource, "id" | "title" | "chineseTitle"> | null;
  mainSlides: PresentationSlide[];
  appendixSlides: PresentationSlide[];
  onClose: () => void;
}

export const ExportPptxModal: React.FC<ExportPptxModalProps> = ({
  open,
  week,
  mainSlides,
  appendixSlides,
  onClose,
}) => {
  const hasAppendix = appendixSlides.length > 0;
  const [scope, setScope] = useState<PptxExportScope>(hasAppendix ? "complete" : "main");
  const [formatMode, setFormatMode] = useState<PptxFormatMode>("editable");
  const [includeSpeakerNotes, setIncludeSpeakerNotes] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState<{ current: number; total: number; label: string } | null>(
    null
  );
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [mountVisualStage, setMountVisualStage] = useState(false);
  const visualStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setScope(appendixSlides.length > 0 ? "complete" : "main");
    setStatusMessage(null);
    setProgress(null);
    setIsExporting(false);
    setMountVisualStage(false);
  }, [open, week?.id, appendixSlides.length]);

  // Escape closes the modal (stop propagation so parent Presenter Mode stays open)
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (!isExporting) {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, isExporting, onClose]);

  const selectedSlides = useMemo(() => {
    const list: Array<{
      key: string;
      slide: PresentationSlide;
      footerLeft: string;
      badge: string;
    }> = [];
    if (!week) return list;
    if (scope === "complete" || scope === "main") {
      mainSlides.forEach((s, idx) => {
        list.push({
          key: `vis-main-${s.id}`,
          slide: s,
          footerLeft: `Strategic Game Theory · ${formatClassLabel(week.id)}: ${week.title}`,
          badge: `Slide ${String(idx + 1).padStart(2, "0")} / ${String(mainSlides.length).padStart(2, "0")}`,
        });
      });
    }
    if (scope === "complete" || scope === "appendix") {
      appendixSlides.forEach((s, idx) => {
        list.push({
          key: `vis-app-${s.id}`,
          slide: s,
          footerLeft: `Strategic Game Theory · ${formatClassLabel(week.id)}: ${week.title} · Supplementary Appendix`,
          badge: `Appendix S${idx + 1} / ${appendixSlides.length}`,
        });
      });
    }
    return list;
  }, [week, scope, mainSlides, appendixSlides]);

  if (!open || !week || typeof document === "undefined") return null;

  const totalCount = selectedSlides.length;

  const handleExport = async () => {
    if (isExporting || totalCount === 0) return;
    setIsExporting(true);
    setStatusMessage(null);
    setProgress({ current: 0, total: totalCount, label: "Preparing PowerPoint presentation..." });

    const hadDarkClass = document.documentElement.classList.contains("dark");
    try {
      let visualSlideElements: HTMLElement[] | undefined;

      if (formatMode === "visual") {
        // Temporarily force light ink-on-white rendering while capturing 16:9 slides
        if (hadDarkClass) {
          document.documentElement.classList.remove("dark");
        }
        setMountVisualStage(true);
        await new Promise<void>((resolve) =>
          window.requestAnimationFrame(() =>
            window.requestAnimationFrame(() => window.setTimeout(resolve, 60))
          )
        );
        if (visualStageRef.current) {
          visualSlideElements = Array.from(
            visualStageRef.current.querySelectorAll(".pptx-visual-slide-frame")
          ) as HTMLElement[];
        }
      }

      const result = await exportWeekDeckToPptx({
        week,
        mainSlides,
        appendixSlides,
        scope,
        includeSpeakerNotes,
        formatMode,
        visualSlideElements,
        onProgress: (p) => setProgress(p),
      });

      setStatusMessage({
        type: "success",
        text: `Downloaded ${result.fileName} (${result.slideCount} widescreen slides · .pptx)`,
      });
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : "Unable to build PowerPoint file in this browser session.";
      setStatusMessage({
        type: "error",
        text: msg,
      });
    } finally {
      if (hadDarkClass && !document.documentElement.classList.contains("dark")) {
        document.documentElement.classList.add("dark");
      }
      setMountVisualStage(false);
      setIsExporting(false);
    }
  };

  const progressPct =
    progress && progress.total > 0
      ? Math.min(100, Math.round((progress.current / progress.total) * 100))
      : 0;

  return createPortal(
    <>
      <div
        className="fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
        onClick={() => {
          if (!isExporting) onClose();
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Export ${formatClassLabel(week.id)} to PowerPoint (.pptx)`}
          className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 shadow-xl p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-amber-800 dark:text-amber-400">
                {formatClassLabel(week.id)} · 16:9 Widescreen PowerPoint (.pptx)
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-950 dark:text-slate-50 leading-snug mt-0.5">
                Export Module Slides to PowerPoint
              </h3>
            </div>
            <button
              type="button"
              disabled={isExporting}
              onClick={onClose}
              aria-label="Close PowerPoint export dialog"
              className="w-8 h-8 rounded-lg border border-stone-200/90 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-40 flex items-center justify-center cursor-pointer"
            >
              ×
            </button>
          </div>

          {/* Summary Strip */}
          <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-950/55 px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs">
            <div className="text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                16:9 Widescreen (.pptx)
              </span>
              <span className="mx-1.5 text-stone-300 dark:text-slate-600">·</span>
              <span>KaTeX LaTeX &amp; SVG diagrams</span>
            </div>
            <span className="font-mono tabular-nums font-semibold text-amber-800 dark:text-amber-400 shrink-0">
              {totalCount} slides
            </span>
          </div>

          {/* Slide Scope Selection */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Slides to Export
            </div>
            <div className="space-y-2">
              {hasAppendix && (
                <label
                  className={`flex items-start justify-between gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                    scope === "complete"
                      ? "border-blue-700 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-950/35"
                      : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="pptx-export-scope"
                      disabled={isExporting}
                      checked={scope === "complete"}
                      onChange={() => setScope("complete")}
                      className="mt-0.5 accent-blue-800"
                    />
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        Full {formatClassLabel(week.id)} Slide Deck
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                        All {mainSlides.length} core lecture slides + {appendixSlides.length} supplementary appendix slides
                      </div>
                    </div>
                  </div>
                  <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400 shrink-0">
                    {mainSlides.length + appendixSlides.length}s
                  </span>
                </label>
              )}

              <label
                className={`flex items-start justify-between gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                  scope === "main"
                    ? "border-blue-700 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-950/35"
                    : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <input
                    type="radio"
                    name="pptx-export-scope"
                    disabled={isExporting}
                    checked={scope === "main"}
                    onChange={() => setScope("main")}
                    className="mt-0.5 accent-blue-800"
                  />
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      Main Lecture Slides Only
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                      Core classroom deck with all matrices, game trees &amp; equations revealed
                    </div>
                  </div>
                </div>
                <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                  {mainSlides.length}s
                </span>
              </label>

              {hasAppendix && (
                <label
                  className={`flex items-start justify-between gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                    scope === "appendix"
                      ? "border-blue-700 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-950/35"
                      : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="pptx-export-scope"
                      disabled={isExporting}
                      checked={scope === "appendix"}
                      onChange={() => setScope("appendix")}
                      className="mt-0.5 accent-blue-800"
                    />
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        Optional Supplementary Appendix Only
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                        Formal proofs, derivations, reference tables &amp; key terms glossary
                      </div>
                    </div>
                  </div>
                  <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                    {appendixSlides.length}s
                  </span>
                </label>
              )}
            </div>
          </div>

          {/* Formatting Mode Selection */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              PowerPoint Formatting Mode
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label
                className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                  formatMode === "editable"
                    ? "border-blue-700 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-950/35"
                    : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                }`}
              >
                <input
                  type="radio"
                  name="pptx-format-mode"
                  disabled={isExporting}
                  checked={formatMode === "editable"}
                  onChange={() => setFormatMode("editable")}
                  className="mt-0.5 accent-blue-800"
                />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    Editable Native Slides
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                    Editable PowerPoint text, cards &amp; payoff tables with 3× KaTeX equations &amp; SVG diagrams
                  </div>
                </div>
              </label>

              <label
                className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                  formatMode === "visual"
                    ? "border-blue-700 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-950/35"
                    : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                }`}
              >
                <input
                  type="radio"
                  name="pptx-format-mode"
                  disabled={isExporting}
                  checked={formatMode === "visual"}
                  onChange={() => setFormatMode("visual")}
                  className="mt-0.5 accent-blue-800"
                />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    Exact Visual Layout
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                    Pixel-exact high-res 16:9 web slide renders preserving exact typography &amp; spacing
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Native PowerPoint Speaker Notes Toggle */}
          <label className="flex items-start gap-2.5 p-3 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/75 dark:bg-slate-950/45 text-xs cursor-pointer">
            <input
              type="checkbox"
              disabled={isExporting}
              checked={includeSpeakerNotes}
              onChange={(e) => setIncludeSpeakerNotes(e.target.checked)}
              className="mt-0.5 accent-blue-800"
            />
            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Embed Native PowerPoint Speaker Notes
              </div>
              <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                Adds talking points, suggested pacing, bilingual cues &amp; alerts directly to PowerPoint Presenter View
              </div>
            </div>
          </label>

          {/* Live Progress Bar */}
          {isExporting && progress && (
            <div className="space-y-1.5 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-950/55 p-3">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-slate-700 dark:text-slate-300 truncate">{progress.label}</span>
                <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400 shrink-0">
                  {progressPct}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-blue-800 dark:bg-blue-400 transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          {/* Inline Success / Error Feedback */}
          {statusMessage && (
            <div
              role="status"
              className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                statusMessage.type === "success"
                  ? "border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200"
                  : "border-rose-200 dark:border-rose-800/80 bg-rose-50/80 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200"
              }`}
            >
              {statusMessage.text}
            </div>
          )}

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              disabled={isExporting}
              onClick={onClose}
              className="min-h-[40px] px-4 py-1.5 rounded-lg border border-stone-200/90 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer whitespace-nowrap"
            >
              {statusMessage?.type === "success" ? "Done" : "Cancel"}
            </button>
            <button
              type="button"
              disabled={isExporting || totalCount === 0}
              onClick={() => void handleExport()}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-semibold disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isExporting ? "Generating .pptx..." : `Download ${formatClassLabel(week.id)} (.pptx) →`}
            </button>
          </div>
        </div>
      </div>

      {/* Off-screen 16:9 1280×720 light-mode stage used ONLY when Exact Visual Layout mode is exporting */}
      {mountVisualStage && (
        <div
          ref={visualStageRef}
          aria-hidden="true"
          style={{
            position: "fixed",
            left: "-99999px",
            top: 0,
            width: "1280px",
            pointerEvents: "none",
            zIndex: -1,
            backgroundColor: "#FFFFFF",
            color: "#0F172A",
          }}
        >
          {selectedSlides.map((entry, idx) => (
            <div
              key={entry.key}
              className="pptx-visual-slide-frame bg-white text-slate-900 flex flex-col justify-between border-t-4 border-blue-900"
              style={{
                width: "1280px",
                height: "720px",
                padding: "36px 52px 24px 52px",
                boxSizing: "border-box",
                overflow: "hidden",
              }}
            >
              <div className="flex-1 min-h-0 overflow-hidden">
                {entry.slide.kind === "beamer-frame" ? (
                  <BeamerSlideRenderer
                    slide={entry.slide}
                    revealStep={
                      entry.slide.revealStages ? entry.slide.revealStages.length - 1 : 0
                    }
                    isPrintMode
                    hideRevealBar
                  />
                ) : (
                  <div className="space-y-4">
                    <div className="text-xs font-semibold text-blue-700">
                      {entry.slide.sectionTag}
                    </div>
                    <h2 className="font-serif text-3xl font-semibold text-slate-900">
                      {entry.slide.title}
                    </h2>
                  </div>
                )}
              </div>
              <div className="pt-3 mt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-mono shrink-0">
                <span className="truncate">{entry.footerLeft}</span>
                <span className="shrink-0">
                  {entry.badge} · {idx + 1}/{totalCount}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </>,
    document.body
  );
};
