import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  buildWeekPresentationDeckPayload,
  type PresentationSlide,
  type WeekPresentationSource,
} from "../utils/presentationDeckBuilder";
import { WeeklyConceptDiagram } from "./WeeklyConceptDiagram";
import { WorkedDerivationPlayer } from "./WorkedDerivationPlayer";
import { MathTex } from "./MathTex";
import { BeamerSlideRenderer } from "./BeamerSlideRenderer";
import {
  PresenterSectionOutline,
  buildDeckOutlineSections,
} from "./PresenterSectionOutline";
import { ExportPptxModal } from "./ExportPptxModal";
import {
  applyAutoFitPrintScales as applyDeckAutoFitPrintScales,
  beginPresenterPrintSession,
  endPresenterPrintSession,
  waitForPrintAssetsReady,
  type PrintSessionSnapshot,
} from "../utils/presenterPrintPdf";
import {
  DEFAULT_PRESENTER_TEXT_SCALE_INDEX,
  PRESENTER_SLIDE_HEIGHT,
  PRESENTER_SLIDE_WIDTH,
  PRESENTER_TEXT_SCALES,
  PRESENTER_TEXT_SCALE_STORAGE_KEY,
} from "../utils/presenterSlideLayout";
import { PresenterAutoFitBody } from "./PresenterAutoFitBody";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";

interface PresenterModeModalProps {
  week: WeekPresentationSource | null;
  theme: "light" | "dark";
  initialSection?: "main" | "appendix";
  initialSlideIndex?: number;
  launchNonce?: number;
  onToggleTheme: () => void;
  onClose: () => void;
  onJumpToWeekLab: (weekId: number) => void;
  onJumpToWeekQuiz: (weekId: number) => void;
  onPresentAnotherWeek?: (weekId: number) => void;
}

function formatTimer(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/** Renders the body of a single PresentationSlide (reused by both the live stage and print-to-PDF deck) */
const SlideCanvasContent: React.FC<{
  slide: PresentationSlide;
  isPrintMode?: boolean;
  presentationMode?: boolean;
  fitResetKey?: string;
  revealStep?: number;
  onChangeRevealStep?: (step: number) => void;
  appendixCta?: { count: number; onOpenAppendix: () => void };
  returnToMainCta?: { onReturnToMain: () => void };
  caseSolutionRevealed?: boolean;
  onToggleCaseSolution?: () => void;
  onJumpToLab?: () => void;
  onJumpToQuiz?: () => void;
  onPresentNextWeek?: () => void;
}> = ({
  slide,
  isPrintMode = false,
  presentationMode = false,
  fitResetKey,
  revealStep = 0,
  onChangeRevealStep,
  appendixCta,
  returnToMainCta,
  caseSolutionRevealed = false,
  onToggleCaseSolution,
  onJumpToLab,
  onJumpToQuiz,
  onPresentNextWeek,
}) => {
  switch (slide.kind) {
    case "beamer-frame":
      return (
        <BeamerSlideRenderer
          slide={slide}
          revealStep={revealStep}
          onChangeRevealStep={onChangeRevealStep}
          isPrintMode={isPrintMode}
          presentationMode={presentationMode && !isPrintMode}
          fitResetKey={fitResetKey}
          appendixCta={appendixCta}
          returnToMainCta={returnToMainCta}
        />
      );

    case "title":
      return (
        <div className="flex flex-col justify-center h-full space-y-6 py-4">
          <div className="space-y-3">
            <div className="text-xs sm:text-sm font-medium text-blue-800 dark:text-blue-400">
              {slide.sectionTag}
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-[1.12] text-balance max-w-4xl">
              {slide.title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 font-medium">
              {slide.subtitle}
            </p>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-mono pt-1">
              {slide.duration}
            </div>
          </div>

          <div className="pt-5 border-t border-stone-200/90 dark:border-slate-800 space-y-3">
            <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
              Session Roadmap · Core Analytical Concepts
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
              {slide.coreConcepts.map((concept, idx) => (
                <div
                  key={idx}
                  className="flex items-baseline gap-2.5 text-sm sm:text-[15px] text-slate-800 dark:text-slate-200"
                >
                  <span className="font-mono tabular-nums text-xs font-semibold text-blue-800 dark:text-blue-400 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{concept}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "takeaway":
      return (
        <div className="flex flex-col justify-center h-full space-y-7 py-2">
          <div className="space-y-2">
            <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
              {slide.sectionTag}
            </div>
            <blockquote className="font-serif italic text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-slate-50 leading-snug text-balance">
              “{slide.academicTakeaway}”
            </blockquote>
          </div>

          {slide.executiveSummary.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-stone-200/90 dark:border-slate-800">
              {slide.executiveSummary.map((point, idx) => {
                const colonIdx = point.indexOf(":");
                const lead = colonIdx > 0 && colonIdx < 48 ? point.slice(0, colonIdx) : `Pillar ${idx + 1}`;
                const rest = colonIdx > 0 && colonIdx < 48 ? point.slice(colonIdx + 1).trim() : point;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-800/40 p-4 space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono tabular-nums text-xs font-bold text-blue-800 dark:text-blue-400">
                        0{idx + 1}
                      </span>
                      <h3 className="font-serif text-sm sm:text-base font-semibold text-slate-950 dark:text-slate-100 leading-snug">
                        {lead}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {rest}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );

    case "diagram":
      return (
        <div className="flex flex-col h-full space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
              {slide.sectionTag}
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight">
              {slide.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {slide.subtitle}
            </p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full max-w-4xl">
              <WeeklyConceptDiagram weekId={slide.weekId} />
            </div>
          </div>
        </div>
      );

    case "markdown-section":
      return (
        <div className="flex flex-col h-full space-y-4">
          <div className="pb-3 border-b border-stone-200/90 dark:border-slate-800 flex items-baseline justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                {slide.sectionTag}
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-snug">
                {slide.title}
              </h2>
            </div>
            {slide.partBadge && (
              <span className="font-mono tabular-nums text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                {slide.partBadge}
              </span>
            )}
          </div>
          <div
            className="prose-slide max-w-none overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: slide.renderedHtml }}
          />
        </div>
      );

    case "intuition-math":
      return (
        <div className="flex flex-col h-full space-y-5">
          <div className="pb-3 border-b border-stone-200/90 dark:border-slate-800 space-y-1">
            <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
              {slide.sectionTag}
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight">
              {slide.title}
            </h2>
          </div>

          <div className="space-y-5 flex-1 flex flex-col justify-center">
            {slide.pairs.map((pair) => (
              <div
                key={pair.id}
                className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-800/40 p-4 sm:p-5 space-y-3"
              >
                <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-100">
                  {pair.conceptTitle}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
                      Managerial Intuition
                    </div>
                    <p className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed">
                      {pair.managerialIntuition}
                    </p>
                  </div>
                  <div className="space-y-2 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-700/80 p-3.5">
                    <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                      Formal Representation
                    </div>
                    <div className="overflow-x-auto py-1 text-slate-900 dark:text-slate-100">
                      <MathTex math={pair.formalLatex} block />
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                      {pair.formalReadingGuide}
                    </p>
                  </div>
                </div>
                <div className="pt-2 border-t border-stone-200/80 dark:border-slate-700/70 text-xs text-amber-800 dark:text-amber-300">
                  <span className="font-semibold">Common Executive Trap: </span>
                  {pair.commonTrap}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "derivation":
      return (
        <div className="flex flex-col h-full space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
              {slide.sectionTag}
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight">
              {slide.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {slide.subtitle}
            </p>
          </div>
          <div className="flex-1">
            <WorkedDerivationPlayer weekId={slide.weekId} />
          </div>
        </div>
      );

    case "case-study": {
      const ca = slide.caseAnalysis;
      const showAnswer = isPrintMode || caseSolutionRevealed;
      return (
        <div className="flex flex-col h-full space-y-4">
          <div className="pb-3 border-b border-stone-200/90 dark:border-slate-800 space-y-1">
            <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
              {slide.sectionTag}
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight">
              {ca.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {ca.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className={`${ca.matrix ? "lg:col-span-7" : "lg:col-span-12"} space-y-3`}>
              <p className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed">
                {ca.scenario}
              </p>
              <div className="rounded-xl border border-blue-200/90 dark:border-blue-800/80 bg-blue-50/55 dark:bg-blue-950/35 p-3.5 space-y-1">
                <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                  Boardroom Discussion Prompt
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                  {ca.prompt}
                </p>
              </div>
            </div>

            {ca.matrix && (
              <div className="lg:col-span-5 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-800/40 p-3.5 space-y-2">
                <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Payoff Matrix ({ca.matrix.player1} vs. {ca.matrix.player2})
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse font-mono tabular-nums">
                    <thead>
                      <tr>
                        <th className="p-2 border border-stone-200/90 dark:border-slate-700 bg-[#FBF9F5] dark:bg-slate-800 text-left text-slate-600 dark:text-slate-300">
                          {ca.matrix.player1} \ {ca.matrix.player2}
                        </th>
                        {ca.matrix.actions.map((act, j) => (
                          <th
                            key={j}
                            className="p-2 border border-stone-200/90 dark:border-slate-700 bg-[#FBF9F5] dark:bg-slate-800 text-center text-slate-800 dark:text-slate-100"
                          >
                            {act}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {ca.matrix.actions.map((rowAct, i) => (
                        <tr key={i}>
                          <td className="p-2 border border-stone-200/90 dark:border-slate-700 bg-[#FBF9F5]/80 dark:bg-slate-900 font-semibold text-slate-800 dark:text-slate-100">
                            {rowAct}
                          </td>
                          {ca.matrix!.payoffs[i].map((cell, j) => (
                            <td
                              key={j}
                              className="p-2 border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 text-center text-slate-900 dark:text-slate-100"
                            >
                              ({cell[0]}, {cell[1]})
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Equilibrium Reveal */}
          <div className="pt-2">
            {!isPrintMode && (
              <button
                type="button"
                onClick={onToggleCaseSolution}
                className={`min-h-[38px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  showAnswer
                    ? "border border-stone-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                    : "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:opacity-90"
                }`}
              >
                {showAnswer ? "Hide Equilibrium Debrief" : "Reveal Equilibrium Debrief →"}
              </button>
            )}

            {showAnswer && (
              <div className="mt-3 rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/70 dark:bg-emerald-950/35 p-4 space-y-2 animate-fadeIn">
                <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  {ca.solution.equilibrium}
                </div>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {ca.solution.breakdown}
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300 pt-1 border-t border-emerald-200/70 dark:border-emerald-800/60">
                  <strong className="text-slate-900 dark:text-slate-100">Managerial Takeaway: </strong>
                  {ca.solution.managerialTakeaway}
                </p>
              </div>
            )}
          </div>
        </div>
      );
    }

    case "closing":
      return (
        <div className="flex flex-col justify-center h-full space-y-6 py-4">
          <div className="space-y-2">
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {slide.sectionTag}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight">
              {slide.title}
            </h2>
            {slide.academicTakeaway && (
              <blockquote className="font-serif italic text-xl sm:text-2xl text-slate-800 dark:text-slate-200 leading-snug pt-2 max-w-4xl">
                “{slide.academicTakeaway}”
              </blockquote>
            )}
          </div>

          {slide.businessCases.length > 0 && (
            <div className="pt-4 border-t border-stone-200/90 dark:border-slate-800 space-y-2.5">
              <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Real-World Applications Covered
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {slide.businessCases.map((bc, idx) => (
                  <div key={idx} className="flex items-baseline gap-2">
                    <span className="text-blue-800 dark:text-blue-400 font-bold">·</span>
                    <span>{bc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!isPrintMode && (
            <div className="pt-4 flex flex-wrap items-center gap-3">
              {onJumpToLab && (
                <button
                  type="button"
                  onClick={onJumpToLab}
                  className="min-h-[38px] px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Open Interactive Lab →
                </button>
              )}
              {onJumpToQuiz && (
                <button
                  type="button"
                  onClick={onJumpToQuiz}
                  className="min-h-[38px] px-4 py-2 rounded-lg border border-stone-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Practice Quizzes →
                </button>
              )}
              {onPresentNextWeek && slide.weekId < 11 && (
                <button
                  type="button"
                  onClick={onPresentNextWeek}
                  className="min-h-[38px] px-4 py-2 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 text-xs font-semibold hover:bg-blue-100/70 dark:hover:bg-blue-900/50 transition-colors cursor-pointer"
                >
                  Present {formatClassLabel(slide.weekId + 1)} →
                </button>
              )}
            </div>
          )}
        </div>
      );
  }
};

/**
 * Memoized off-screen print deck rendered into document.body so high-frequency HUD
 * state changes (timer ticks, laser pointer coordinates, slide navigation) never
 * re-render the full multi-page print tree.
 */
const PrintableSlideDeck = React.memo(
  React.forwardRef<
    HTMLDivElement,
    {
      weekId: number;
      weekTitle: string;
      mainSlides: PresentationSlide[];
      appendixSlides: PresentationSlide[];
      scope: "complete" | "main" | "appendix";
      includeNotes: boolean;
    }
  >(function PrintableSlideDeckInner(
    { weekId, weekTitle, mainSlides, appendixSlides, scope, includeNotes },
    ref
  ) {
    const entries: Array<{
      key: string;
      slide: PresentationSlide;
      footerLeft: string;
      slideBadge: string;
    }> = [];

    if (scope === "complete" || scope === "main") {
      mainSlides.forEach((s, idx) => {
        entries.push({
          key: `print-main-${s.id}`,
          slide: s,
          footerLeft: `Strategic Game Theory · ${formatClassLabel(weekId)}: ${weekTitle}`,
          slideBadge: `Slide ${String(idx + 1).padStart(2, "0")} / ${String(mainSlides.length).padStart(2, "0")}`,
        });
      });
    }

    if (scope === "complete" || scope === "appendix") {
      appendixSlides.forEach((s, idx) => {
        entries.push({
          key: `print-app-${s.id}`,
          slide: s,
          footerLeft: `Strategic Game Theory · ${formatClassLabel(weekId)}: ${weekTitle} · Supplementary Appendix`,
          slideBadge: `Appendix S${idx + 1} / ${appendixSlides.length}`,
        });
      });
    }

    const totalPages = entries.length;

    return (
      <div ref={ref} className="presenter-print-deck hidden" aria-hidden="true">
        {entries.map((entry, pageIdx) => (
          <section key={entry.key} className="print-slide-page">
            <div className="print-slide-body">
              <div className="print-slide-scale-inner">
                <SlideCanvasContent slide={entry.slide} isPrintMode />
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
                {entry.slideBadge} · Page {pageIdx + 1} of {totalPages}
              </span>
            </div>
          </section>
        ))}
      </div>
    );
  })
);

export const PresenterModeModal: React.FC<PresenterModeModalProps> = ({
  week,
  theme,
  initialSection = "main",
  initialSlideIndex = 0,
  launchNonce = 0,
  onToggleTheme,
  onClose,
  onJumpToWeekLab,
  onJumpToWeekQuiz,
  onPresentAnotherWeek,
}) => {
  const deck = useMemo(
    () =>
      week
        ? buildWeekPresentationDeckPayload(week)
        : { mainSlides: [], appendixSlides: [], isCurated: false },
    [week]
  );

  const [activeDeckSection, setActiveDeckSection] = useState<"main" | "appendix">("main");
  const slides = activeDeckSection === "appendix" && deck.appendixSlides.length > 0
    ? deck.appendixSlides
    : deck.mainSlides;
  const hasAppendix = deck.appendixSlides.length > 0;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealStep, setRevealStep] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showExportPdfModal, setShowExportPdfModal] = useState(false);
  const [showExportPptxModal, setShowExportPptxModal] = useState(false);
  const [pdfExportScope, setPdfExportScope] = useState<"complete" | "main" | "appendix">("complete");
  const [pdfIncludeNotes, setPdfIncludeNotes] = useState(false);
  const [isPreparingPdf, setIsPreparingPdf] = useState(false);
  const [laserActive, setLaserActive] = useState(false);
  const [laserPos, setLaserPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });
  const [timerRunning, setTimerRunning] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [caseSolutionRevealed, setCaseSolutionRevealed] = useState(false);
  const [stageScale, setStageScale] = useState(1);
  const [textScaleIdx, setTextScaleIdx] = useState<number>(() => {
    if (typeof window === "undefined") return DEFAULT_PRESENTER_TEXT_SCALE_INDEX;
    try {
      const saved = window.localStorage.getItem(PRESENTER_TEXT_SCALE_STORAGE_KEY);
      if (saved !== null) {
        const parsed = Number.parseInt(saved, 10);
        if (
          Number.isInteger(parsed) &&
          parsed >= 0 &&
          parsed < PRESENTER_TEXT_SCALES.length
        ) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage restrictions
    }
    return DEFAULT_PRESENTER_TEXT_SCALE_INDEX;
  });

  const textScale =
    PRESENTER_TEXT_SCALES[textScaleIdx] ??
    PRESENTER_TEXT_SCALES[DEFAULT_PRESENTER_TEXT_SCALE_INDEX];
  const logicalW = Math.round(PRESENTER_SLIDE_WIDTH / textScale);
  const logicalH = Math.round(PRESENTER_SLIDE_HEIGHT / textScale);
  const textScalePercent = Math.round(textScale * 100);

  const outlineSections = useMemo(
    () => (deck.isCurated ? buildDeckOutlineSections(slides, activeDeckSection) : []),
    [deck.isCurated, slides, activeDeckSection]
  );

  const stageViewportRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const printDeckRef = useRef<HTMLDivElement | null>(null);
  const lastMainIndexRef = useRef<number>(0);
  const printSessionRef = useRef<PrintSessionSnapshot | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PRESENTER_TEXT_SCALE_STORAGE_KEY,
        String(textScaleIdx)
      );
    } catch {
      // Ignore storage restrictions
    }
  }, [textScaleIdx]);

  const handleSwitchDeckSection = useCallback(
    (targetSection: "main" | "appendix") => {
      if (targetSection === activeDeckSection) return;
      if (activeDeckSection === "main") {
        lastMainIndexRef.current = currentIndex;
        setActiveDeckSection("appendix");
        setCurrentIndex(0);
      } else {
        setActiveDeckSection("main");
        setCurrentIndex(
          Math.min(lastMainIndexRef.current, Math.max(0, deck.mainSlides.length - 1))
        );
      }
    },
    [activeDeckSection, currentIndex, deck.mainSlides.length]
  );

  // Reset slide index, deck section, and case reveal when week or deep-link launch target changes
  useEffect(() => {
    const useAppendix = initialSection === "appendix" && deck.appendixSlides.length > 0;
    const targetSlides = useAppendix ? deck.appendixSlides : deck.mainSlides;
    const clampedIndex = Math.max(
      0,
      Math.min(initialSlideIndex, Math.max(0, targetSlides.length - 1))
    );
    lastMainIndexRef.current = useAppendix ? 0 : clampedIndex;
    setActiveDeckSection(useAppendix ? "appendix" : "main");
    setCurrentIndex(clampedIndex);
    setRevealStep(0);
    setShowGrid(false);
    setShowExportPdfModal(false);
    setShowExportPptxModal(false);
    setPdfExportScope(deck.appendixSlides.length > 0 ? "complete" : "main");
    setCaseSolutionRevealed(false);
    setElapsedSeconds(0);
    setTimerRunning(true);
  }, [week?.id, initialSection, initialSlideIndex, launchNonce, deck.appendixSlides.length, deck.mainSlides.length]);

  // Reset per-slide reveal state when navigating to another slide or section
  useEffect(() => {
    setCaseSolutionRevealed(false);
    setRevealStep(0);
  }, [currentIndex, activeDeckSection]);

  // Lock page scroll while presenting and mark body for native print rules
  useEffect(() => {
    if (!week) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("presenter-mode-active");
    return () => {
      document.body.classList.remove("presenter-mode-active");
      document.body.classList.remove("preparing-print-slides");
      document.body.classList.remove("printing-slides");
      document.body.style.overflow = prevOverflow;
    };
  }, [week]);

  // Live lecture stopwatch
  useEffect(() => {
    if (!week || !timerRunning) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [week, timerRunning]);

  // Sync fullscreen indicator with browser state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const activeSlide = slides[Math.min(currentIndex, Math.max(0, slides.length - 1))];
  const maxRevealStep =
    activeSlide && activeSlide.kind === "beamer-frame" && activeSlide.revealStages
      ? Math.max(0, activeSlide.revealStages.length - 1)
      : 0;

  // Keep locked 16:9 widescreen slide canvas scaled cleanly to the live stage viewport
  useLayoutEffect(() => {
    if (!week) return;
    const viewportEl = stageViewportRef.current;
    if (!viewportEl) return;

    const updateStageScale = () => {
      const style = window.getComputedStyle(viewportEl);
      const padX =
        (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
      const padY =
        (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
      const availW = Math.max(240, viewportEl.clientWidth - padX);
      const availH = Math.max(135, viewportEl.clientHeight - padY);
      const rawScale = Math.min(availW / logicalW, availH / logicalH);
      const clamped = Math.max(0.25, Math.min(rawScale, 3.0));
      setStageScale((prev) => (Math.abs(prev - clamped) > 0.002 ? clamped : prev));
    };

    updateStageScale();
    const ro = new ResizeObserver(updateStageScale);
    ro.observe(viewportEl);
    window.addEventListener("resize", updateStageScale);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateStageScale);
    };
  }, [week, showSpeakerNotes, isFullscreen, logicalW, logicalH]);

  const goNextSlideDirect = useCallback(() => {
    setCurrentIndex((prev) => Math.min(slides.length - 1, prev + 1));
  }, [slides.length]);

  const goPrevSlideDirect = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    if (revealStep < maxRevealStep) {
      setRevealStep((prev) => Math.min(maxRevealStep, prev + 1));
    } else {
      setCurrentIndex((prev) => Math.min(slides.length - 1, prev + 1));
    }
  }, [revealStep, maxRevealStep, slides.length]);

  const goPrev = useCallback(() => {
    if (revealStep > 0) {
      setRevealStep((prev) => Math.max(0, prev - 1));
    } else {
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  }, [revealStep]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Gracefully ignore when iframe policy restricts native fullscreen
    }
  }, []);

  const applyAutoFitPrintScales = useCallback(() => {
    applyDeckAutoFitPrintScales(printDeckRef.current);
  }, []);

  const beginPrintSession = useCallback(() => {
    if (printSessionRef.current?.active || !week) return;
    printSessionRef.current = beginPresenterPrintSession({
      weekId: week.id,
      weekTitle: week.title,
      scope: pdfExportScope,
      includeNotes: pdfIncludeNotes,
      hasAppendix,
    });
  }, [week, pdfExportScope, pdfIncludeNotes, hasAppendix]);

  const endPrintSession = useCallback(() => {
    endPresenterPrintSession(printSessionRef.current, printDeckRef.current);
    setIsPreparingPdf(false);
    printSessionRef.current = null;
  }, []);

  // Synchronize both button-triggered PDF export and native Ctrl/Cmd+P printing
  useEffect(() => {
    if (!week) return;
    const handleBeforePrint = () => {
      beginPrintSession();
    };
    const handleAfterPrint = () => {
      endPrintSession();
    };
    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);

    const mediaQuery =
      typeof window.matchMedia === "function" ? window.matchMedia("print") : null;
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        endPrintSession();
      }
    };
    if (mediaQuery && typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleMediaChange);
    }

    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
      if (mediaQuery && typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", handleMediaChange);
      }
      endPrintSession();
    };
  }, [week, beginPrintSession, endPrintSession]);

  const openExportPdfDialog = useCallback(() => {
    setShowShortcuts(false);
    setShowGrid(false);
    setShowExportPptxModal(false);
    setShowExportPdfModal(true);
  }, []);

  const openExportPptxDialog = useCallback(() => {
    setShowShortcuts(false);
    setShowGrid(false);
    setShowExportPdfModal(false);
    setShowExportPptxModal(true);
  }, []);

  const executeExportPdf = useCallback(async () => {
    if (!week || isPreparingPdf) return;
    setIsPreparingPdf(true);

    // Exit native browser fullscreen first so print dialog never gets blocked
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore fullscreen exit errors
      }
    }

    setShowExportPdfModal(false);
    beginPrintSession();

    // Temporarily lay out print deck off-screen at landscape dimensions to auto-fit any tall slide
    document.body.classList.add("preparing-print-slides");
    await waitForPrintAssetsReady(printDeckRef.current);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        applyAutoFitPrintScales();
        document.body.classList.remove("preparing-print-slides");
        setIsPreparingPdf(false);
        window.print();
      });
    });
  }, [week, isPreparingPdf, beginPrintSession, applyAutoFitPrintScales]);

  // Comprehensive presenter keyboard shortcuts
  useEffect(() => {
    if (!week) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "Escape") {
        e.preventDefault();
        if (showExportPptxModal) {
          setShowExportPptxModal(false);
        } else if (showExportPdfModal) {
          setShowExportPdfModal(false);
        } else if (showShortcuts) {
          setShowShortcuts(false);
        } else if (showGrid) {
          setShowGrid(false);
        } else {
          if (document.fullscreenElement) {
            void document.exitFullscreen().catch(() => {});
          }
          onClose();
        }
        return;
      }

      if (showExportPptxModal) {
        return;
      }

      if (showExportPdfModal) {
        if (e.key === "Enter") {
          e.preventDefault();
          void executeExportPdf();
        }
        return;
      }

      if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !showGrid)) {
        e.preventDefault();
        if (e.shiftKey) {
          goNextSlideDirect();
        } else {
          goNext();
        }
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        if (e.shiftKey) {
          goPrevSlideDirect();
        } else {
          goPrev();
        }
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrentIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrentIndex(Math.max(0, slides.length - 1));
      } else if (e.key.toLowerCase() === "r" && maxRevealStep > 0) {
        e.preventDefault();
        setRevealStep(0);
      } else if (e.key.toLowerCase() === "g" || e.key.toLowerCase() === "o") {
        e.preventDefault();
        setShowGrid((prev) => !prev);
      } else if (e.key.toLowerCase() === "s" || e.key.toLowerCase() === "n") {
        e.preventDefault();
        setShowSpeakerNotes((prev) => !prev);
      } else if (e.key.toLowerCase() === "l") {
        e.preventDefault();
        setLaserActive((prev) => !prev);
      } else if (e.key.toLowerCase() === "t") {
        e.preventDefault();
        setTimerRunning((prev) => !prev);
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key.toLowerCase() === "p") {
        e.preventDefault();
        openExportPdfDialog();
      } else if (e.key.toLowerCase() === "x") {
        e.preventDefault();
        openExportPptxDialog();
      } else if (
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        /^[1-9]$/.test(e.key) &&
        outlineSections.length >= 2
      ) {
        const targetIdx = Number(e.key) - 1;
        if (targetIdx >= 0 && targetIdx < outlineSections.length) {
          e.preventDefault();
          setCurrentIndex(outlineSections[targetIdx].startIndex);
          setShowGrid(false);
        }
      } else if (
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key === "+" || e.key === "=")
      ) {
        e.preventDefault();
        setTextScaleIdx((prev) =>
          Math.min(PRESENTER_TEXT_SCALES.length - 1, prev + 1)
        );
      } else if (
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key === "-" || e.key === "_")
      ) {
        e.preventDefault();
        setTextScaleIdx((prev) => Math.max(0, prev - 1));
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key === "0") {
        e.preventDefault();
        setTextScaleIdx(DEFAULT_PRESENTER_TEXT_SCALE_INDEX);
      } else if (e.key === "?") {
        e.preventDefault();
        setShowShortcuts((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    week,
    showGrid,
    showShortcuts,
    showExportPdfModal,
    showExportPptxModal,
    slides.length,
    maxRevealStep,
    outlineSections,
    goNext,
    goPrev,
    goNextSlideDirect,
    goPrevSlideDirect,
    toggleFullscreen,
    openExportPdfDialog,
    openExportPptxDialog,
    executeExportPdf,
    onClose,
  ]);

  if (!week || slides.length === 0 || typeof document === "undefined") return null;

  const currentSlide = slides[Math.min(currentIndex, slides.length - 1)];
  const nextSlide = slides[currentIndex + 1] ?? null;
  const progressPct = Math.round(((currentIndex + 1) / slides.length) * 100);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!laserActive || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setLaserPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  return createPortal(
    <>
      {/* SCREEN PRESENTER OVERLAY */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Presenter Mode: ${formatClassLabel(week.id)} — ${week.title}`}
        className="presenter-screen-only fixed inset-0 z-50 flex flex-col bg-[#F3EFE8] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 animate-fadeIn"
      >
        {/* TOP PRESENTER HUD */}
        <header className="h-11 px-3 sm:px-5 border-b border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5]/95 dark:bg-slate-900/95 backdrop-blur-xs flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => {
                if (document.fullscreenElement) {
                  void document.exitFullscreen().catch(() => {});
                }
                onClose();
              }}
              className="px-2.5 py-1 rounded-md border border-stone-200/90 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ← Exit
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs min-w-0">
              <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 shrink-0">
                {formatClassShort(week.id)}
              </span>
              <span className="text-stone-300 dark:text-slate-700">/</span>
              <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                {week.title}
              </span>
            </div>

            {hasAppendix && (
              <div
                role="tablist"
                aria-label="Presentation deck sections"
                className="flex items-center gap-0.5 p-0.5 rounded-lg bg-[#F7F5F0] dark:bg-slate-800 border border-stone-200/90 dark:border-slate-700 text-[11px] font-medium shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDeckSection === "main"}
                  onClick={() => {
                    setActiveDeckSection("main");
                    setCurrentIndex(0);
                  }}
                  className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    activeDeckSection === "main"
                      ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 border border-stone-200/80 dark:border-slate-700 font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
                  }`}
                >
                  Main ({deck.mainSlides.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDeckSection === "appendix"}
                  onClick={() => {
                    setActiveDeckSection("appendix");
                    setCurrentIndex(0);
                  }}
                  className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    activeDeckSection === "appendix"
                      ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 border border-stone-200/80 dark:border-slate-700 font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
                  }`}
                >
                  Appendix ({deck.appendixSlides.length})
                </button>
              </div>
            )}
          </div>

          {/* Right Presenter Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Lecture Timer */}
            <div className="hidden md:flex items-center rounded-md border border-stone-200/90 dark:border-slate-700 bg-[#F7F5F0] dark:bg-slate-800/70 text-[11px] font-mono tabular-nums overflow-hidden">
              <button
                type="button"
                onClick={() => setTimerRunning((prev) => !prev)}
                title="Toggle Lecture Timer (T)"
                className="px-2 py-1 flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:bg-stone-200/60 dark:hover:bg-slate-800 cursor-pointer"
              >
                <span aria-hidden="true" className="text-[10px] text-slate-500 dark:text-slate-400">
                  {timerRunning ? "⏸" : "▶"}
                </span>
                <span>{formatTimer(elapsedSeconds)}</span>
              </button>
              <button
                type="button"
                onClick={() => setElapsedSeconds(0)}
                title="Reset Timer"
                aria-label="Reset lecture timer"
                className="px-1.5 py-1 border-l border-stone-200/90 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
              >
                ↺
              </button>
            </div>

            {/* Slide Text Size Control (A− / % / A+) */}
            <div
              role="group"
              aria-label="Slide text size"
              className="flex items-center rounded-md border border-stone-200/90 dark:border-slate-700 bg-[#F7F5F0] dark:bg-slate-800/70 text-[11px] font-medium overflow-hidden shrink-0"
            >
              <button
                type="button"
                onClick={() => setTextScaleIdx((prev) => Math.max(0, prev - 1))}
                disabled={textScaleIdx <= 0}
                title="Decrease slide text size (−)"
                aria-label="Decrease slide text size"
                className="px-2 py-1 text-slate-700 dark:text-slate-200 hover:bg-stone-200/60 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              >
                A−
              </button>
              <button
                type="button"
                onClick={() => setTextScaleIdx(DEFAULT_PRESENTER_TEXT_SCALE_INDEX)}
                title="Reset slide text size to 100% (0)"
                aria-label={`Slide text size ${textScalePercent}%. Click to reset to 100%`}
                className="px-1.5 py-1 border-x border-stone-200/90 dark:border-slate-700 font-mono tabular-nums text-[10.5px] text-slate-600 dark:text-slate-300 hover:bg-stone-200/60 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                {textScalePercent}%
              </button>
              <button
                type="button"
                onClick={() =>
                  setTextScaleIdx((prev) =>
                    Math.min(PRESENTER_TEXT_SCALES.length - 1, prev + 1)
                  )
                }
                disabled={textScaleIdx >= PRESENTER_TEXT_SCALES.length - 1}
                title="Increase slide text size (+)"
                aria-label="Increase slide text size"
                className="px-2 py-1 text-slate-700 dark:text-slate-200 hover:bg-stone-200/60 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              >
                A+
              </button>
            </div>

            {/* Laser Pointer Toggle */}
            <button
              type="button"
              onClick={() => setLaserActive((prev) => !prev)}
              aria-pressed={laserActive}
              title="Toggle Laser Pointer (L)"
              className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                laserActive
                  ? "bg-rose-600 text-white border-rose-600"
                  : "border-stone-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
              }`}
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
              </svg>
              <span className="hidden sm:inline">Laser</span>
            </button>

            {/* Speaker Notes Toggle */}
            <button
              type="button"
              onClick={() => setShowSpeakerNotes((prev) => !prev)}
              aria-pressed={showSpeakerNotes}
              title="Toggle Speaker Notes (S)"
              className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                showSpeakerNotes
                  ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                  : "border-stone-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
              }`}
            >
              Notes
            </button>

            {/* Slide Overview Grid Toggle */}
            <button
              type="button"
              onClick={() => setShowGrid((prev) => !prev)}
              aria-pressed={showGrid}
              title="Slide Overview Grid (G)"
              className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                showGrid
                  ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                  : "border-stone-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
              }`}
            >
              Grid
            </button>

            {/* Theme Switch */}
            <button
              type="button"
              onClick={onToggleTheme}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} stage`}
              aria-label="Toggle light or dark stage theme"
              className="px-2 py-1 rounded-md border border-stone-200/90 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>

            {/* Export Week to PDF */}
            <button
              type="button"
              onClick={openExportPdfDialog}
              aria-haspopup="dialog"
              aria-expanded={showExportPdfModal}
              aria-label={`Export ${formatClassLabel(week.id)} to PDF`}
              title={`Export ${formatClassLabel(week.id)} to PDF (P)`}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                showExportPdfModal
                  ? "bg-blue-800 text-white border-blue-800"
                  : "border-stone-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
              }`}
            >
              <svg
                className="w-3.5 h-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="M12 18v-6" />
                <path d="m9 15 3 3 3-3" />
              </svg>
              <span>PDF</span>
            </button>

            {/* Export Class to PowerPoint (.pptx) */}
            <button
              type="button"
              onClick={openExportPptxDialog}
              aria-haspopup="dialog"
              aria-expanded={showExportPptxModal}
              aria-label={`Export ${formatClassLabel(week.id)} to PowerPoint (.pptx)`}
              title={`Export ${formatClassLabel(week.id)} to PowerPoint .pptx (X)`}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                showExportPptxModal
                  ? "bg-amber-700 text-white border-amber-700"
                  : "border-amber-200/90 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 text-amber-900 dark:text-amber-300 hover:bg-amber-100/80 dark:hover:bg-amber-950/60"
              }`}
            >
              <svg
                className="w-3.5 h-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8" />
                <path d="M12 17v4" />
                <path d="M9.5 13V7h2.7a2 2 0 1 1 0 4H9.5" />
              </svg>
              <span className="xl:hidden">PPTX</span>
              <span className="hidden xl:inline">Export PPTX</span>
            </button>

            {/* Browser Fullscreen */}
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              title="Toggle Browser Fullscreen (F)"
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="hidden sm:inline-flex px-2 py-1 rounded-md border border-stone-200/90 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
            >
              {isFullscreen ? "⤢" : "⛶"}
            </button>

            {/* Keyboard Help */}
            <button
              type="button"
              onClick={() => setShowShortcuts((prev) => !prev)}
              title="Keyboard Shortcuts (?)"
              aria-label="Show keyboard shortcuts"
              className="px-2 py-1 rounded-md border border-stone-200/90 dark:border-slate-700 text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
            >
              ?
            </button>
          </div>
        </header>

        {/* STICKY THEMATIC SECTION OUTLINE (Curated Beamer Decks, e.g., Class 2) */}
        {deck.isCurated && outlineSections.length >= 2 && (
          <PresenterSectionOutline
            sections={outlineSections}
            currentIndex={currentIndex}
            activeDeckSection={activeDeckSection}
            hasAppendix={hasAppendix}
            appendixCount={deck.appendixSlides.length}
            onJumpToSlide={(idx) => {
              setCurrentIndex(idx);
              setShowGrid(false);
            }}
            onSwitchDeckSection={handleSwitchDeckSection}
          />
        )}

        {/* MAIN STAGE + OPTIONAL COLLAPSIBLE SPEAKER NOTES DRAWER */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden relative">
          {/* LOCKED 16:9 WIDESCREEN SLIDE STAGE CONTAINER */}
          <div
            ref={stageViewportRef}
            className="flex-1 min-h-0 flex items-center justify-center p-2.5 sm:p-4 lg:p-5 overflow-hidden"
          >
            {(() => {
              const scaledW = Math.round(logicalW * stageScale);
              const scaledH = Math.round(logicalH * stageScale);
              const slideFitKey = `${textScaleIdx}-${logicalW}`;
              const slideContentNode = (
                <SlideCanvasContent
                  key={`${activeDeckSection}-${currentSlide.id}`}
                  slide={currentSlide}
                  presentationMode
                  fitResetKey={slideFitKey}
                  revealStep={revealStep}
                  onChangeRevealStep={setRevealStep}
                  appendixCta={
                    activeDeckSection === "main" &&
                    hasAppendix &&
                    currentIndex === slides.length - 1
                      ? {
                          count: deck.appendixSlides.length,
                          onOpenAppendix: () => {
                            setActiveDeckSection("appendix");
                            setCurrentIndex(0);
                          },
                        }
                      : undefined
                  }
                  returnToMainCta={
                    activeDeckSection === "appendix" &&
                    currentIndex === slides.length - 1
                      ? {
                          onReturnToMain: () => {
                            setActiveDeckSection("main");
                            setCurrentIndex(deck.mainSlides.length - 1);
                          },
                        }
                      : undefined
                  }
                  caseSolutionRevealed={caseSolutionRevealed}
                  onToggleCaseSolution={() =>
                    setCaseSolutionRevealed((prev) => !prev)
                  }
                  onJumpToLab={() => {
                    onClose();
                    onJumpToWeekLab(week.id);
                  }}
                  onJumpToQuiz={() => {
                    onClose();
                    onJumpToWeekQuiz(week.id);
                  }}
                  onPresentNextWeek={
                    onPresentAnotherWeek && week.id < 11
                      ? () => onPresentAnotherWeek(week.id + 1)
                      : undefined
                  }
                />
              );

              return (
                <div
                  ref={stageRef}
                  onPointerMove={handleStagePointerMove}
                  onPointerLeave={() =>
                    setLaserPos((prev) => ({ ...prev, visible: false }))
                  }
                  style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
                  className={`relative shrink-0 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden ${
                    laserActive ? "cursor-none" : ""
                  }`}
                >
                  {/* Logical 16:9 Lecture-Hall Slide Canvas scaled uniformly to fit stage */}
                  <div
                    style={{
                      width: `${logicalW}px`,
                      height: `${logicalH}px`,
                      transform: `scale(${stageScale})`,
                      transformOrigin: "top left",
                    }}
                    className="flex flex-col bg-white dark:bg-slate-900 overflow-hidden"
                  >
                    {currentSlide.kind === "beamer-frame" ? (
                      <div className="flex-1 min-h-0 px-9 pt-5 pb-3 overflow-hidden">
                        {slideContentNode}
                      </div>
                    ) : (
                      <PresenterAutoFitBody
                        resetKey={`${activeDeckSection}-${currentSlide.id}-${caseSolutionRevealed}-${slideFitKey}`}
                        centerWhenFits
                        className="px-9 pt-5 pb-3"
                      >
                        {slideContentNode}
                      </PresenterAutoFitBody>
                    )}

                    {/* Subtle Slide Footer Branding */}
                    <div className="px-9 py-2 border-t border-stone-200/80 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-stone-400 dark:text-slate-500 shrink-0">
                      <span className="truncate">
                        Strategic Game Theory · {formatClassLabel(week.id)}: {week.title}
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        {activeDeckSection === "appendix"
                          ? `Appendix S${currentIndex + 1} / ${slides.length}`
                          : `${String(currentIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`}
                      </span>
                    </div>
                  </div>

                  {/* LIVE LASER POINTER LAYER (Native Screen Resolution Coordinates) */}
                  {laserActive && laserPos.visible && (
                    <div
                      aria-hidden="true"
                      style={{
                        transform: `translate3d(${laserPos.x - 10}px, ${laserPos.y - 10}px, 0)`,
                      }}
                      className="pointer-events-none absolute top-0 left-0 z-30 w-5 h-5 flex items-center justify-center"
                    >
                      <span className="absolute inset-0 rounded-full bg-rose-500/35 blur-[2px] scale-125" />
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-600 ring-2 ring-white/80 shadow-md" />
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* COLLAPSIBLE INSTRUCTOR SPEAKER NOTES DRAWER */}
          {showSpeakerNotes && (
            <aside
              aria-label="Instructor Speaker Notes"
              className="w-full lg:w-80 xl:w-96 max-h-[38vh] lg:max-h-none border-t lg:border-t-0 lg:border-l border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-900 flex flex-col shrink-0 overflow-hidden animate-fadeIn"
            >
              <div className="px-4 py-3 border-b border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                    Instructor Speaker Notes
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    Suggested pacing: ~{currentSlide.speakerNotes.suggestedMinutes} min
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSpeakerNotes(false)}
                  aria-label="Close speaker notes"
                  className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 px-2 py-1 rounded cursor-pointer"
                >
                  ×
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
                <div className="space-y-2">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                    Talking points
                  </div>
                  <ul className="space-y-2 text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-4">
                    {currentSlide.speakerNotes.talkingPoints.map((tp, i) => (
                      <li key={i}>{tp}</li>
                    ))}
                  </ul>
                </div>

                {currentSlide.speakerNotes.pitfallAlert && (
                  <div className="rounded-lg bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 p-3 space-y-1">
                    <div className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                      Classroom alert
                    </div>
                    <p className="text-amber-950 dark:text-amber-200 leading-relaxed">
                      {currentSlide.speakerNotes.pitfallAlert}
                    </p>
                  </div>
                )}

                {nextSlide && (
                  <div className="pt-3 border-t border-stone-200/90 dark:border-slate-800 space-y-1.5">
                    <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                      Up next · Slide {currentIndex + 2}
                    </div>
                    <button
                      type="button"
                      onClick={goNextSlideDirect}
                      className="w-full text-left rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 p-2.5 transition-colors cursor-pointer"
                    >
                      <div className="text-[10.5px] font-mono text-blue-800 dark:text-blue-400">
                        {nextSlide.sectionTag}
                      </div>
                      <div className="font-serif text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug mt-0.5">
                        {nextSlide.title}
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </aside>
          )}

          {/* SLIDE OVERVIEW GRID OVERLAY (G) */}
          {showGrid && (
            <div
              className="absolute inset-0 z-40 bg-[#FBF9F5]/96 dark:bg-[#0B1120]/96 backdrop-blur-xs overflow-y-auto p-5 sm:p-8 animate-fadeIn"
              role="region"
              aria-label="Slide overview grid"
            >
              <div className="max-w-5xl mx-auto space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-slate-950 dark:text-slate-50">
                      Slide Overview · {formatClassLabel(week.id)}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Main Deck ({deck.mainSlides.length} slides)
                      {hasAppendix
                        ? ` · Plus ${deck.appendixSlides.length} optional supplementary slides excluded from main count`
                        : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowGrid(false)}
                    className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Close Grid (Esc)
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {deck.mainSlides.map((s, idx) => {
                    const isCurrent = activeDeckSection === "main" && idx === currentIndex;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setActiveDeckSection("main");
                          setCurrentIndex(idx);
                          setShowGrid(false);
                        }}
                        className={`text-left rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between min-h-[116px] ${
                          isCurrent
                            ? "border-blue-800 dark:border-blue-400 bg-blue-50/70 dark:bg-blue-950/45 ring-2 ring-blue-800/20"
                            : "border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-stone-400 dark:hover:border-slate-600"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-blue-800 dark:text-blue-400 truncate">
                            {s.sectionTag}
                          </span>
                          <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="font-serif text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug mt-2">
                          {s.title}
                        </div>
                        <div className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400 mt-2">
                          ~{s.speakerNotes.suggestedMinutes} min
                        </div>
                      </button>
                    );
                  })}
                </div>

                {hasAppendix && (
                  <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="space-y-0.5">
                      <h4 className="font-serif text-base font-semibold text-slate-900 dark:text-slate-100">
                        Optional Supplementary Slides (Appendix)
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Not part of the main {deck.mainSlides.length}-slide lecture count. Use for independent revision or slower walkthroughs.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                      {deck.appendixSlides.map((s, idx) => {
                        const isCurrent = activeDeckSection === "appendix" && idx === currentIndex;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setActiveDeckSection("appendix");
                              setCurrentIndex(idx);
                              setShowGrid(false);
                            }}
                            className={`text-left rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between min-h-[112px] ${
                              isCurrent
                                ? "border-amber-600 dark:border-amber-400 bg-amber-50/70 dark:bg-amber-950/40 ring-2 ring-amber-600/20"
                                : "border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:border-slate-400 dark:hover:border-slate-600"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-medium text-amber-800 dark:text-amber-300 truncate">
                                {s.sectionTag}
                              </span>
                              <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                                S{idx + 1}
                              </span>
                            </div>
                            <div className="font-serif text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug mt-2">
                              {s.title}
                            </div>
                            <div className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400 mt-2">
                              ~{s.speakerNotes.suggestedMinutes} min
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* KEYBOARD SHORTCUTS OVERLAY (?) */}
          {showShortcuts && (
            <div
              className="absolute inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
              onClick={() => setShowShortcuts(false)}
            >
              <div
                className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 p-5 space-y-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Presenter Keyboard Shortcuts
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowShortcuts(false)}
                    className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 text-sm px-2 py-0.5 cursor-pointer"
                  >
                    ×
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                  {[
                    ["→ / Space", "Next reveal step or slide"],
                    ["← / PageUp", "Previous step or slide"],
                    ["Shift + → / ←", "Skip directly to next / prev slide"],
                    ...(outlineSections.length >= 2
                      ? [[`1 – ${outlineSections.length}`, "Jump to thematic section"]]
                      : []),
                    ["R", "Reset slide step reveals"],
                    ["Home / End", "First / Last slide"],
                    ["G or O", "Slide overview grid"],
                    ["S or N", "Speaker notes drawer"],
                    ["L", "Toggle laser pointer"],
                    ["T", "Start / pause timer"],
                    ["+ / − / 0", "Adjust or reset slide text size"],
                    ["F", "Browser fullscreen"],
                    ["P", "Export Class to PDF"],
                    ["X", "Export PowerPoint (.pptx)"],
                    ["Esc", "Close overlay / Exit"],
                  ].map(([keyLabel, desc]) => (
                    <React.Fragment key={keyLabel}>
                      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                        {keyLabel}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">{desc}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* EXPORT CLASS TO PDF DIALOG (P) */}
          {showExportPdfModal && (
            <div
              className="absolute inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
              onClick={() => setShowExportPdfModal(false)}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`Export ${formatClassLabel(week.id)} to PDF`}
                className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 shadow-xl p-5 space-y-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                      {formatClassLabel(week.id)} · Landscape PDF Export
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50 leading-snug mt-0.5">
                      Export Class to PDF
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowExportPdfModal(false)}
                    aria-label="Close export dialog"
                    className="w-8 h-8 rounded-lg border border-stone-200/90 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
                  >
                    ×
                  </button>
                </div>

                {/* Landscape PDF Output Summary Strip */}
                <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-950/55 px-3.5 py-2.5 flex items-center justify-between gap-3 text-[11px]">
                  <div className="text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      Landscape · 1 Slide / Page
                    </span>
                    <span className="mx-1.5 text-stone-300 dark:text-slate-600">·</span>
                    <span>Auto-fit scaling · Light ink</span>
                  </div>
                  <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400 shrink-0">
                    {pdfExportScope === "complete"
                      ? deck.mainSlides.length + deck.appendixSlides.length
                      : pdfExportScope === "appendix"
                        ? deck.appendixSlides.length
                        : deck.mainSlides.length}{" "}
                    pages
                  </span>
                </div>

                {/* Slide Scope Selection */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Slides to Include
                  </div>
                  <div className="space-y-2">
                    {hasAppendix && (
                      <label
                        className={`flex items-start justify-between gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                          pdfExportScope === "complete"
                            ? "border-blue-700 dark:border-blue-400 bg-blue-50/55 dark:bg-blue-950/40"
                            : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="pdf-export-scope"
                            checked={pdfExportScope === "complete"}
                            onChange={() => setPdfExportScope("complete")}
                            className="mt-0.5 accent-blue-800"
                          />
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-slate-100">
                              Full {formatClassLabel(week.id)} Slide Deck
                            </div>
                            <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                              All {deck.mainSlides.length} core lecture slides + {deck.appendixSlides.length} optional supplementary slides
                            </div>
                          </div>
                        </div>
                        <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400 shrink-0">
                          {deck.mainSlides.length + deck.appendixSlides.length}p
                        </span>
                      </label>
                    )}

                    <label
                      className={`flex items-start justify-between gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                        pdfExportScope === "main"
                          ? "border-blue-700 dark:border-blue-400 bg-blue-50/55 dark:bg-blue-950/40"
                          : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          name="pdf-export-scope"
                          checked={pdfExportScope === "main"}
                          onChange={() => setPdfExportScope("main")}
                          className="mt-0.5 accent-blue-800"
                        />
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            Main Lecture Slides Only
                          </div>
                          <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                            Classroom core deck with all progressive reveals shown in final state
                          </div>
                        </div>
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                        {deck.mainSlides.length}p
                      </span>
                    </label>

                    {hasAppendix && (
                      <label
                        className={`flex items-start justify-between gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                          pdfExportScope === "appendix"
                            ? "border-blue-700 dark:border-blue-400 bg-blue-50/55 dark:bg-blue-950/40"
                            : "border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0]/75 dark:hover:bg-slate-800/50"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="pdf-export-scope"
                            checked={pdfExportScope === "appendix"}
                            onChange={() => setPdfExportScope("appendix")}
                            className="mt-0.5 accent-blue-800"
                          />
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-slate-100">
                              Optional Supplementary Slides Only
                            </div>
                            <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                              Appendix derivations, reference tables, and key terms glossary
                            </div>
                          </div>
                        </div>
                        <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                          {deck.appendixSlides.length}p
                        </span>
                      </label>
                    )}
                  </div>
                </div>

                {/* Optional Instructor Speaker Notes Toggle */}
                <label className="flex items-start gap-2.5 p-3 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/75 dark:bg-slate-950/45 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pdfIncludeNotes}
                    onChange={(e) => setPdfIncludeNotes(e.target.checked)}
                    className="mt-0.5 accent-blue-800"
                  />
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      Include Instructor Speaker Notes
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                      Appends a compact instructor talking-points band at the bottom of each landscape slide page
                    </div>
                  </div>
                </label>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Opens your browser print dialog pre-configured for multi-page light-mode <strong>Landscape</strong> PDF output (1 slide per page with auto-fit scaling). Choose <strong>Save as PDF</strong> and enable <strong>Background graphics</strong> to preserve matrix and equilibrium highlights.
                </p>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowExportPdfModal(false)}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-stone-200/90 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isPreparingPdf}
                    onClick={() => void executeExportPdf()}
                    className="min-h-[38px] px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-semibold disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {isPreparingPdf
                      ? "Preparing Landscape PDF..."
                      : `Export ${formatClassLabel(week.id)} to PDF →`}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM NAVIGATION & HAIRLINE PROGRESS TRACK */}
        <footer className="bg-[#FBF9F5] dark:bg-slate-900 border-t border-stone-200/90 dark:border-slate-800 shrink-0">
          <div className="h-1 w-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-800 dark:bg-blue-400 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="h-11 px-4 sm:px-6 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0 && revealStep === 0}
                className="px-3 py-1.5 rounded-md border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 font-medium text-slate-700 dark:text-slate-200 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap"
              >
                {revealStep > 0 ? "← Prev Step" : "← Prev"}
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={currentIndex >= slides.length - 1 && revealStep >= maxRevealStep}
                className={`px-3 py-1.5 rounded-md font-semibold hover:opacity-90 disabled:opacity-40 disabled:pointer-events-none transition-opacity cursor-pointer whitespace-nowrap ${
                  revealStep < maxRevealStep
                    ? "bg-blue-800 dark:bg-blue-500 text-white"
                    : "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950"
                }`}
              >
                {revealStep < maxRevealStep
                  ? `Reveal (${revealStep + 2}/${maxRevealStep + 1}) →`
                  : "Next →"}
              </button>
            </div>

            <div className="hidden md:block text-[11px] text-slate-500 dark:text-slate-400">
              ← → Step / Slide · Shift+→ Skip · G Grid · S Notes · L Laser · F Fullscreen · P PDF · X PPTX
            </div>

            <div className="flex items-center gap-2 font-mono tabular-nums text-xs text-slate-700 dark:text-slate-300">
              <label htmlFor="presenter-slide-jump" className="sr-only">
                Jump to slide
              </label>
              <select
                id="presenter-slide-jump"
                value={currentIndex}
                onChange={(e) => setCurrentIndex(Number(e.target.value))}
                className="bg-white dark:bg-slate-800 border border-stone-200/90 dark:border-slate-700 rounded-md px-2 py-1 text-xs font-mono text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                {slides.map((s, idx) => (
                  <option key={s.id} value={idx}>
                    {activeDeckSection === "appendix"
                      ? `Appendix S${idx + 1} / ${slides.length} — ${s.title.slice(0, 30)}`
                      : `Slide ${idx + 1} / ${slides.length} — ${s.title.slice(0, 32)}`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </footer>
      </div>

      {/* DEDICATED LANDSCAPE PRINT-TO-PDF DECK (Memoized; 1 slide per landscape page when printing) */}
      <PrintableSlideDeck
        ref={printDeckRef}
        weekId={week.id}
        weekTitle={week.title}
        mainSlides={deck.mainSlides}
        appendixSlides={deck.appendixSlides}
        scope={pdfExportScope}
        includeNotes={pdfIncludeNotes}
      />

      {/* POWERPOINT (.PPTX) EXPORT DIALOG (X) */}
      <ExportPptxModal
        open={showExportPptxModal}
        week={week}
        mainSlides={deck.mainSlides}
        appendixSlides={deck.appendixSlides}
        onClose={() => setShowExportPptxModal(false)}
      />
    </>,
    document.body
  );
};
