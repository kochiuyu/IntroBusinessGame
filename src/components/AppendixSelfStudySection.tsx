import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Calculator,
  AlertCircle,
} from "lucide-react";
import type { SlideSelfStudyGuide } from "../data/curatedDecks/types";
import {
  APPENDIX_CHECKS_EVENT,
  clearAppendixCheckAnswersForIds,
  readAppendixCheckAnswers,
  writeAppendixCheckAnswer,
} from "../data/appendixSelfStudyCatalog";
import { AnnotatedProse } from "./GlossaryTerm";

export type AppendixSelfStudyMode =
  | "web"
  | "present-intuition"
  | "present-worked"
  | "present-check"
  | "print";

interface AppendixSelfStudySectionProps {
  slideId: string;
  guide: SlideSelfStudyGuide;
  mode: AppendixSelfStudyMode;
  enableGlossary?: boolean;
}

const OPTION_LETTERS = ["A", "B", "C", "D"];

export const AppendixSelfStudySection: React.FC<AppendixSelfStudySectionProps> = ({
  slideId,
  guide,
  mode,
  enableGlossary = false,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(() => {
    const saved = readAppendixCheckAnswers()[slideId];
    return typeof saved === "number" ? saved : null;
  });

  useEffect(() => {
    const syncFromStore = () => {
      const saved = readAppendixCheckAnswers()[slideId];
      setSelectedIdx(typeof saved === "number" ? saved : null);
    };

    syncFromStore();
    window.addEventListener(APPENDIX_CHECKS_EVENT, syncFromStore);
    return () => {
      window.removeEventListener(APPENDIX_CHECKS_EVENT, syncFromStore);
    };
  }, [slideId]);

  const handleSelectOption = (idx: number) => {
    setSelectedIdx(idx);
    writeAppendixCheckAnswer(slideId, idx);
  };

  const handleResetCheck = () => {
    setSelectedIdx(null);
    clearAppendixCheckAnswersForIds([slideId]);
  };

  const renderProse = (text: string) =>
    enableGlossary ? <AnnotatedProse text={text} maxTerms={3} /> : text;

  // ── MODE 1: Presenter Stage — Full-Frame Plain-English Intuition Card ──
  if (mode === "present-intuition") {
    const nextStageLabel = guide.workedExample
      ? "Worked Walkthrough"
      : guide.pauseAndCheck
        ? "Pause & Check"
        : null;

    return (
      <div className="max-w-[780px] mx-auto rounded-xl border border-blue-200/85 dark:border-blue-900/75 bg-blue-50/55 dark:bg-blue-950/25 px-7 py-6 space-y-4">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-blue-200/75 dark:border-blue-900/60">
          <div className="flex items-center gap-2.5">
            <Lightbulb className="w-5 h-5 text-blue-700 dark:text-blue-400 shrink-0" />
            <h3 className="font-serif text-[21px] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
              In Plain English · Why This Matters
            </h3>
          </div>
          <span className="text-[12px] font-semibold uppercase tracking-wider text-blue-800 dark:text-blue-300 shrink-0 whitespace-nowrap">
            Self-Study Intuition
          </span>
        </div>

        <p className="text-[18.5px] leading-[1.68] text-slate-900 dark:text-slate-100">
          {guide.plainIntuition}
        </p>

        {nextStageLabel && (
          <div className="pt-2 border-t border-blue-200/60 dark:border-blue-900/50 text-[13.5px] font-medium text-blue-900/80 dark:text-blue-300/90">
            Up next on this slide: {nextStageLabel} →
          </div>
        )}
      </div>
    );
  }

  // ── MODE 2: Presenter Stage — Full-Frame Worked Numerical Walkthrough ──
  if (mode === "present-worked" && guide.workedExample) {
    const { workedExample } = guide;
    return (
      <div className="space-y-3.5">
        <div className="flex items-baseline justify-between gap-3 border-b border-stone-200/90 dark:border-slate-800 pb-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Calculator className="w-5 h-5 text-blue-700 dark:text-blue-400 shrink-0" />
            <h3 className="font-serif text-[21px] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
              {workedExample.title}
            </h3>
          </div>
          <span className="text-[12px] font-semibold uppercase tracking-wider text-blue-800 dark:text-blue-300 shrink-0 whitespace-nowrap">
            Worked Walkthrough
          </span>
        </div>

        <p className="text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Setup: </span>
          {workedExample.setup}
        </p>

        <ol className="space-y-2.5">
          {workedExample.steps.map((step, idx) => (
            <li
              key={idx}
              className="rounded-lg border border-stone-200/90 dark:border-slate-800 bg-[#FAF9F5] dark:bg-slate-900/70 px-4 py-3"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[13px] font-semibold tabular-nums text-blue-800 dark:text-blue-300 shrink-0">
                  Step {idx + 1}
                </span>
                <span className="text-[15px] font-semibold text-slate-900 dark:text-slate-100">
                  {step.label}
                </span>
              </div>
              <div className="mt-1.5 font-mono text-[14.5px] tabular-nums text-slate-950 dark:text-slate-50 bg-white dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 rounded px-3 py-2">
                {step.calculation}
              </div>
              <p className="mt-1.5 text-[14px] leading-snug text-slate-600 dark:text-slate-400">
                {step.explanation}
              </p>
            </li>
          ))}
        </ol>

        <div className="rounded-lg border border-emerald-200/90 dark:border-emerald-900/70 bg-emerald-50/60 dark:bg-emerald-950/25 px-4 py-2.5">
          <span className="text-[12px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mr-2">
            Takeaway
          </span>
          <span className="text-[15px] font-medium text-slate-900 dark:text-slate-100">
            {workedExample.resultTakeaway}
          </span>
        </div>
      </div>
    );
  }

  // ── MODE 3: Presenter Stage — Interactive Pause & Check Self-Test ──────
  if (mode === "present-check" && guide.pauseAndCheck) {
    const check = guide.pauseAndCheck;
    const isAnswered = selectedIdx !== null;
    const isCorrect = selectedIdx === check.correctIndex;

    return (
      <div className="max-w-[820px] mx-auto space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-stone-200/90 dark:border-slate-800 pb-2.5">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-700 dark:text-blue-400 shrink-0" />
            <span className="text-[13px] font-semibold uppercase tracking-wider text-blue-800 dark:text-blue-300">
              Pause &amp; Check · Quick Self-Test
            </span>
          </div>
          {isAnswered && (
            <button
              type="button"
              onClick={handleResetCheck}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Try Again
            </button>
          )}
        </div>

        <p className="font-serif text-[20px] font-semibold leading-snug text-slate-950 dark:text-slate-50">
          {check.prompt}
        </p>

        <div className="space-y-2.5">
          {check.options.map((opt, idx) => {
            const isPicked = selectedIdx === idx;
            const isRightOption = idx === check.correctIndex;
            let stateClasses =
              "border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900/70 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500";
            if (isAnswered) {
              if (isPicked && isCorrect) {
                stateClasses =
                  "border-emerald-500 dark:border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100";
              } else if (isPicked && !isCorrect) {
                stateClasses =
                  "border-amber-500 dark:border-amber-500 bg-amber-50/80 dark:bg-amber-950/35 text-amber-950 dark:text-amber-100";
              } else if (isRightOption) {
                stateClasses =
                  "border-emerald-400/80 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/20 text-slate-900 dark:text-slate-100";
              } else {
                stateClasses =
                  "border-stone-200/70 dark:border-slate-800 bg-stone-50/50 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left rounded-lg border px-4 py-3 transition-colors cursor-pointer flex items-start gap-3 ${stateClasses}`}
              >
                <span className="font-mono text-[13.5px] font-semibold tabular-nums text-blue-800 dark:text-blue-300 shrink-0 mt-0.5">
                  {OPTION_LETTERS[idx] ?? idx + 1}.
                </span>
                <span className="text-[15.5px] leading-snug">{opt}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`rounded-lg border px-4 py-3 flex items-start gap-2.5 ${
              isCorrect
                ? "border-emerald-300 dark:border-emerald-800 bg-emerald-50/75 dark:bg-emerald-950/30"
                : "border-amber-300 dark:border-amber-800 bg-amber-50/75 dark:bg-amber-950/30"
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            )}
            <div className="min-w-0 text-[15px] leading-snug text-slate-800 dark:text-slate-200">
              <span
                className={`font-semibold mr-1.5 ${
                  isCorrect
                    ? "text-emerald-800 dark:text-emerald-300"
                    : "text-amber-800 dark:text-amber-300"
                }`}
              >
                {isCorrect ? "Correct:" : "Review:"}
              </span>
              {isCorrect ? check.correctFeedback : check.incorrectFeedback}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── MODE 4 & 5: Web Reading Mode (Inline) & Print-to-PDF ───────────────
  const isPrint = mode === "print";
  const check = guide.pauseAndCheck;
  const isAnswered = selectedIdx !== null;
  const isCorrect = check ? selectedIdx === check.correctIndex : false;

  return (
    <div
      className={`mt-7 pt-6 border-t border-stone-200/90 dark:border-slate-800 space-y-6 ${
        isPrint ? "text-xs" : ""
      }`}
    >
      {/* 1. Plain-English Intuition (Always visible by default) */}
      <div className="rounded-xl border border-blue-200/80 dark:border-blue-900/70 bg-blue-50/50 dark:bg-blue-950/20 px-5 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-blue-800 dark:text-blue-300 mb-2">
          <Lightbulb className="w-4 h-4 shrink-0" />
          <span>In Plain English · Why This Matters</span>
        </div>
        <p className="text-[16px] leading-[1.72] text-slate-800 dark:text-slate-200 max-w-[70ch]">
          {renderProse(guide.plainIntuition)}
        </p>
      </div>

      {/* 2. Step-by-Step Worked Numerical Example */}
      {guide.workedExample && (
        <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FAF9F5] dark:bg-slate-900/55 px-5 py-5 sm:px-6 sm:py-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-200/80 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <Calculator className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
              <h4 className="font-serif text-[19px] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                {guide.workedExample.title}
              </h4>
            </div>
            <span className="text-[12px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 whitespace-nowrap">
              Worked Numerical Walkthrough
            </span>
          </div>

          <p className="text-[15.5px] leading-[1.68] text-slate-700 dark:text-slate-300 max-w-[70ch]">
            <span className="font-semibold text-slate-900 dark:text-slate-100">Setup: </span>
            {renderProse(guide.workedExample.setup)}
          </p>

          <ol className="space-y-3">
            {guide.workedExample.steps.map((step, idx) => (
              <li
                key={idx}
                className="rounded-lg border border-stone-200/85 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-3.5 space-y-2"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[13px] font-semibold tabular-nums text-blue-800 dark:text-blue-300 shrink-0">
                    Step {idx + 1}
                  </span>
                  <span className="text-[15.5px] font-semibold text-slate-900 dark:text-slate-100">
                    {step.label}
                  </span>
                </div>
                <div className="font-mono text-[14.5px] tabular-nums text-slate-950 dark:text-slate-50 bg-[#F7F5F0] dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 rounded px-3.5 py-2.5 overflow-x-auto">
                  {step.calculation}
                </div>
                <p className="text-[15px] leading-[1.62] text-slate-600 dark:text-slate-400 max-w-[70ch]">
                  {renderProse(step.explanation)}
                </p>
              </li>
            ))}
          </ol>

          <div className="rounded-lg border border-emerald-200/85 dark:border-emerald-900/70 bg-emerald-50/55 dark:bg-emerald-950/20 px-4 py-3 text-[15.5px] leading-relaxed text-slate-900 dark:text-slate-100">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mr-2">
              Result
            </span>
            {renderProse(guide.workedExample.resultTakeaway)}
          </div>
        </div>
      )}

      {/* 3. Pause & Check Interactive Self-Test */}
      {check && (
        <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/45 px-5 py-5 sm:px-6 sm:py-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-blue-800 dark:text-blue-300">
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>Pause &amp; Check · Verify Your Intuition</span>
            </div>
            {!isPrint && isAnswered && (
              <button
                type="button"
                onClick={handleResetCheck}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>

          <p className="font-serif text-[18px] font-semibold leading-snug text-slate-950 dark:text-slate-50 max-w-[70ch]">
            {check.prompt}
          </p>

          {isPrint ? (
            <div className="space-y-1.5 text-[13px] text-slate-700">
              {check.options.map((opt, idx) => (
                <div key={idx}>
                  <span className="font-mono font-semibold mr-1.5">
                    {OPTION_LETTERS[idx] ?? idx + 1}.
                  </span>
                  {opt}
                </div>
              ))}
              <div className="pt-2 mt-2 border-t border-stone-200 text-slate-800">
                <span className="font-semibold">
                  Answer ({OPTION_LETTERS[check.correctIndex] ?? check.correctIndex + 1}):{" "}
                </span>
                {check.correctFeedback}
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2.5">
                {check.options.map((opt, idx) => {
                  const isPicked = selectedIdx === idx;
                  const isRightOption = idx === check.correctIndex;
                  let stateClasses =
                    "border-stone-200/90 dark:border-slate-700/90 bg-[#FAF9F5] dark:bg-slate-950/50 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-white dark:hover:bg-slate-900";
                  if (isAnswered) {
                    if (isPicked && isCorrect) {
                      stateClasses =
                        "border-emerald-500 dark:border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/35 text-emerald-950 dark:text-emerald-100";
                    } else if (isPicked && !isCorrect) {
                      stateClasses =
                        "border-amber-500 dark:border-amber-500 bg-amber-50/80 dark:bg-amber-950/35 text-amber-950 dark:text-amber-100";
                    } else if (isRightOption) {
                      stateClasses =
                        "border-emerald-400/80 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/20 text-slate-900 dark:text-slate-100";
                    } else {
                      stateClasses =
                        "border-stone-200/70 dark:border-slate-800 bg-stone-50/40 dark:bg-slate-900/30 text-slate-500 dark:text-slate-400";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left rounded-lg border px-4 py-3 transition-colors cursor-pointer flex items-start gap-3 ${stateClasses}`}
                    >
                      <span className="font-mono text-[13px] font-semibold tabular-nums text-blue-800 dark:text-blue-300 shrink-0 mt-0.5">
                        {OPTION_LETTERS[idx] ?? idx + 1}.
                      </span>
                      <span className="text-[15.5px] leading-[1.55]">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-lg border px-4 py-3.5 flex items-start gap-2.5 ${
                    isCorrect
                      ? "border-emerald-300 dark:border-emerald-800 bg-emerald-50/75 dark:bg-emerald-950/30"
                      : "border-amber-300 dark:border-amber-800 bg-amber-50/75 dark:bg-amber-950/30"
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 text-[15px] leading-[1.6] text-slate-800 dark:text-slate-200">
                    <span
                      className={`font-semibold mr-1.5 ${
                        isCorrect
                          ? "text-emerald-800 dark:text-emerald-300"
                          : "text-amber-800 dark:text-amber-300"
                      }`}
                    >
                      {isCorrect ? "Correct:" : "Review:"}
                    </span>
                    {isCorrect ? check.correctFeedback : check.incorrectFeedback}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};
