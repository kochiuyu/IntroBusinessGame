import React, { useEffect, useState } from "react";
import {
  WEEKLY_COMPANION_DERIVATIONS,
  WEEKLY_WORKED_DERIVATIONS,
} from "../data/expositionData";
import { MathTex } from "./MathTex";
import { AnnotatedProse } from "./GlossaryTerm";
import { WorkedDerivationDiagram } from "./WorkedDerivationDiagram";
import { formatClassLabel } from "../utils/classLabeling";

interface WorkedDerivationPlayerProps {
  weekId: number;
  onNavigateToWeek?: (weekId: number) => void;
}

export const WorkedDerivationPlayer: React.FC<WorkedDerivationPlayerProps> = ({
  weekId,
  onNavigateToWeek,
}) => {
  const primaryDerivation = WEEKLY_WORKED_DERIVATIONS[weekId];
  const companionDerivation = WEEKLY_COMPANION_DERIVATIONS[weekId];
  const [selectedVariant, setSelectedVariant] = useState<"primary" | "companion">("primary");
  const [visibleSteps, setVisibleSteps] = useState<number>(1);

  useEffect(() => {
    setSelectedVariant("primary");
    setVisibleSteps(1);
  }, [weekId]);

  const derivation =
    selectedVariant === "companion" && companionDerivation
      ? companionDerivation
      : primaryDerivation;

  if (!derivation) return null;

  const totalSteps = derivation.steps.length;
  const isComplete = visibleSteps >= totalSteps;

  return (
    <section
      id="worked-derivation"
      aria-labelledby="worked-derivation-title"
      className="py-6 border-t border-stone-200/90 dark:border-slate-800 space-y-5 scroll-mt-24"
    >
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
            {formatClassLabel(weekId)} · Step-by-Step Worked Derivation
          </div>
          <h3
            id="worked-derivation-title"
            className="font-serif text-xl sm:text-2xl font-semibold text-slate-950 dark:text-slate-50 leading-snug text-balance"
          >
            {derivation.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {derivation.subtitle}
          </p>
        </div>

        {/* Progress Counter & Controls */}
        <div className="print-hide flex items-center gap-2 shrink-0 flex-wrap">
          <span
            aria-live="polite"
            className="text-xs font-mono tabular-nums text-stone-600 dark:text-slate-400 mr-1"
          >
            Step {visibleSteps} of {totalSteps}
          </span>
          <button
            type="button"
            onClick={() => setVisibleSteps(isComplete ? 1 : totalSteps)}
            className="px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            {isComplete ? "Reset Steps" : "Reveal All"}
          </button>
        </div>
      </div>

      {/* Derivation Variant Switcher (Core vs. Applied MBA Quantitative Derivation) */}
      {companionDerivation && (
        <div
          className="print-hide flex items-center gap-2 flex-wrap"
          role="group"
          aria-label="Choose worked derivation"
        >
          <button
            type="button"
            aria-pressed={selectedVariant === "primary"}
            onClick={() => {
              setSelectedVariant("primary");
              setVisibleSteps(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              selectedVariant === "primary"
                ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950 font-semibold"
                : "bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
            }`}
          >
            Derivation 1 · Core Model
          </button>
          <button
            type="button"
            aria-pressed={selectedVariant === "companion"}
            onClick={() => {
              setSelectedVariant("companion");
              setVisibleSteps(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              selectedVariant === "companion"
                ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950 font-semibold"
                : "bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
            }`}
          >
            Derivation 2 · Applied MBA Extension
          </button>
        </div>
      )}

      {/* Problem Setup (Unboxed Hairline Callout) */}
      <div className="py-3.5 px-4 rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/55 border border-stone-200/90 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 block mb-1">
          Problem Setup
        </span>
        <AnnotatedProse text={derivation.problemPrompt} onNavigateToWeek={onNavigateToWeek} />
      </div>

      {/* Step Selector Rail */}
      <div className="print-hide flex items-center gap-1.5 flex-wrap" role="group" aria-label="Jump to derivation step">
        {derivation.steps.map((s) => {
          const isRevealed = s.stepNumber <= visibleSteps;
          const isCurrent = s.stepNumber === visibleSteps;
          return (
            <button
              key={s.stepNumber}
              type="button"
              onClick={() => setVisibleSteps(s.stepNumber)}
              aria-current={isCurrent ? "step" : undefined}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                isCurrent
                  ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                  : isRevealed
                  ? "bg-blue-50/80 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 border border-blue-200/80 dark:border-blue-900/60 hover:bg-blue-100/80 dark:hover:bg-blue-950"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              0{s.stepNumber}. {s.label.split(" ").slice(0, 3).join(" ")}
            </button>
          );
        })}
      </div>

      {/* Step-Synchronized Graphical Companion Diagram (shown for Primary Derivation) */}
      {selectedVariant === "primary" && (
        <WorkedDerivationDiagram
          weekId={weekId}
          visibleSteps={visibleSteps}
          totalSteps={totalSteps}
        />
      )}

      {/* Cumulative Revealed Steps (Clean Hairline List — Zero Nested Cards) */}
      <ol className="divide-y divide-stone-200/90 dark:divide-slate-800 border-t border-b border-stone-200/90 dark:border-slate-800">
        {derivation.steps.slice(0, visibleSteps).map((step) => {
          const isLatest = step.stepNumber === visibleSteps;
          return (
            <li
              key={step.stepNumber}
              className={`py-5 space-y-3 animate-fadeIn transition-opacity ${
                isLatest ? "opacity-100" : "opacity-90"
              }`}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold tabular-nums text-blue-800 dark:text-blue-400 shrink-0">
                  0{step.stepNumber}
                </span>
                <div className="space-y-0.5">
                  <h4 className="font-serif text-base font-semibold text-slate-950 dark:text-slate-100">
                    {step.label}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {step.goal}
                  </p>
                </div>
              </div>

              {/* Formal Math Equation */}
              <div className="pl-7">
                <div className="py-3 px-4 rounded-lg bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 overflow-x-auto text-slate-900 dark:text-slate-100">
                  <MathTex math={step.mathLatex} display />
                </div>
              </div>

              {/* Plain-English Intuition */}
              <div className="pl-7 max-w-prose space-y-2">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Why this step works:{" "}
                  </span>
                  <AnnotatedProse text={step.intuition} onNavigateToWeek={onNavigateToWeek} />
                </p>
                {step.checkpointNote && (
                  <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
                    <span className="font-semibold">Key checkpoint: </span>
                    <AnnotatedProse text={step.checkpointNote} onNavigateToWeek={onNavigateToWeek} />
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Final Result Summary (shown when last step is visible) */}
      {isComplete && (
        <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/65 dark:bg-emerald-950/35 border border-emerald-200/90 dark:border-emerald-900/60 space-y-2.5 animate-fadeIn">
          <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            Completed Derivation Result
          </div>
          <div className="overflow-x-auto text-slate-950 dark:text-slate-50">
            <MathTex math={derivation.finalResultLatex} display />
          </div>
          <p className="text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed max-w-prose">
            <AnnotatedProse text={derivation.finalTakeaway} onNavigateToWeek={onNavigateToWeek} />
          </p>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="print-hide flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => setVisibleSteps((prev) => Math.max(1, prev - 1))}
          disabled={visibleSteps <= 1}
          className="px-4 py-2 min-h-[38px] text-xs font-medium rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
        >
          ← Previous Step
        </button>

        {!isComplete ? (
          <button
            type="button"
            onClick={() => setVisibleSteps((prev) => Math.min(totalSteps, prev + 1))}
            className="px-4 py-2 min-h-[38px] text-xs font-semibold rounded-lg bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Next Step ({visibleSteps + 1}/{totalSteps}) →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setVisibleSteps(1)}
            className="px-4 py-2 min-h-[38px] text-xs font-medium rounded-lg border border-stone-300/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            Walk Through Again
          </button>
        )}
      </div>
    </section>
  );
};
