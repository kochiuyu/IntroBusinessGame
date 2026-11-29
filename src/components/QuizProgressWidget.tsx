import React from "react";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";

export interface QuizModuleBreakdownItem {
  weekId: number;
  shortLabel: string;
  answered: number;
  correct: number;
  total: number;
}

interface QuizProgressWidgetProps {
  totalAnswered: number;
  totalCorrect: number;
  totalQuestions: number;
  activeMistakeCount: number;
  moduleBreakdown: QuizModuleBreakdownItem[];
  onResumePractice: (weekFilter?: number | "all") => void;
  onOpenMistakes: () => void;
  onOpenMockExam: () => void;
}

export const QuizProgressWidget: React.FC<QuizProgressWidgetProps> = ({
  totalAnswered,
  totalCorrect,
  totalQuestions,
  activeMistakeCount,
  moduleBreakdown,
  onResumePractice,
  onOpenMistakes,
  onOpenMockExam,
}) => {
  const safeTotal = Math.max(1, totalQuestions);
  const clampedAnswered = Math.min(totalAnswered, totalQuestions);
  const remainingCount = Math.max(0, totalQuestions - clampedAnswered);
  const incorrectCount = Math.max(0, clampedAnswered - totalCorrect);

  const coveragePct = Math.round((clampedAnswered / safeTotal) * 100);
  const accuracyPct =
    clampedAnswered > 0 ? Math.round((totalCorrect / clampedAnswered) * 100) : null;

  const correctSharePct =
    clampedAnswered > 0 ? Math.round((totalCorrect / clampedAnswered) * 100) : 0;
  const incorrectSharePct = clampedAnswered > 0 ? 100 - correctSharePct : 0;

  // Determine the next recommended module with unanswered drills (or lowest accuracy if all answered)
  const nextIncompleteModule =
    moduleBreakdown.find((m) => m.answered < m.total) ?? null;

  const weakestModule =
    !nextIncompleteModule && moduleBreakdown.length > 0
      ? [...moduleBreakdown]
          .filter((m) => m.answered > 0)
          .sort((a, b) => a.correct / a.answered - b.correct / b.answered)[0] ?? null
      : null;

  const statusMeta =
    accuracyPct === null
      ? {
          label: "Not Started",
          textClass: "text-slate-600 dark:text-slate-400",
          strokeClass: "stroke-stone-300 dark:stroke-slate-700",
        }
      : accuracyPct >= 80
        ? {
            label: "Strong Mastery",
            textClass: "text-emerald-700 dark:text-emerald-400",
            strokeClass: "stroke-emerald-700 dark:stroke-emerald-400",
          }
        : accuracyPct >= 60
          ? {
              label: "Steady Progress",
              textClass: "text-blue-800 dark:text-blue-400",
              strokeClass: "stroke-blue-800 dark:stroke-blue-400",
            }
          : {
              label: "Needs Review",
              textClass: "text-amber-700 dark:text-amber-400",
              strokeClass: "stroke-amber-600 dark:stroke-amber-400",
            };

  const primaryCtaLabel =
    clampedAnswered === 0
      ? "Start Practice Mode →"
      : remainingCount > 0
        ? "Resume Practice Mode →"
        : "Review Practice Mode →";

  // SVG accuracy ring geometry
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const ringOffset =
    accuracyPct !== null
      ? circumference - (accuracyPct / 100) * circumference
      : circumference;

  return (
    <section
      aria-labelledby="overview-quiz-progress-heading"
      className="bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-5 sm:px-8 lg:px-10 py-6 sm:py-8 space-y-6"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Practice Assessment</span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums">
              {totalQuestions} Applied Case Drills
            </span>
          </div>
          <h2
            id="overview-quiz-progress-heading"
            className="font-serif text-2xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight"
          >
            Quiz Progress Summary
          </h2>
          <p className="text-xs sm:text-[13.5px] text-slate-600 dark:text-slate-400 max-w-[64ch] leading-relaxed">
            {clampedAnswered === 0
              ? "Build exam readiness across applied strategic scenarios with instant analytical explanations."
              : remainingCount > 0 && nextIncompleteModule
                ? `You have completed ${coveragePct}% of the case bank. Continue practicing or pick up at ${formatClassLabel(nextIncompleteModule.weekId)} (${nextIncompleteModule.shortLabel}).`
                : "You have attempted every practice case in the bank. Revisit missed items or benchmark your timing in a mock exam."}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onResumePractice("all")}
            className="px-4 py-2.5 min-h-[40px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {primaryCtaLabel}
          </button>
        </div>
      </div>

      {/* Core Metrics Row: SVG Accuracy Ring + 3-Column Hairline KPI Ledger */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-7 items-center pt-5 border-t border-stone-200/90 dark:border-slate-800">
        {/* Left: Accuracy Gauge + Status Readout */}
        <div className="xl:col-span-4 flex items-center gap-5">
          <div className="relative w-[108px] h-[108px] shrink-0">
            <svg
              viewBox="0 0 108 108"
              role="img"
              aria-label={
                accuracyPct !== null
                  ? `Quiz accuracy ${accuracyPct} percent, ${totalCorrect} of ${clampedAnswered} correct`
                  : "Quiz accuracy not yet available, zero questions attempted"
              }
              className="w-full h-full -rotate-90"
            >
              <circle
                cx="54"
                cy="54"
                r={radius}
                fill="none"
                strokeWidth="7"
                className="stroke-stone-200/90 dark:stroke-slate-800"
              />
              {accuracyPct !== null && (
                <circle
                  cx="54"
                  cy="54"
                  r={radius}
                  fill="none"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={ringOffset}
                  className={`${statusMeta.strokeClass} transition-all duration-300`}
                />
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono tabular-nums text-[22px] font-bold text-slate-950 dark:text-slate-50 leading-none">
                {accuracyPct !== null ? `${accuracyPct}%` : "—"}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Accuracy
              </span>
            </div>
          </div>

          <div className="space-y-1.5 min-w-0">
            <div className={`text-xs font-semibold ${statusMeta.textClass}`}>
              {statusMeta.label}
            </div>
            <div className="text-sm font-semibold text-slate-950 dark:text-slate-100 leading-snug">
              {clampedAnswered > 0
                ? `${totalCorrect} correct of ${clampedAnswered}`
                : "No drills attempted yet"}
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {clampedAnswered > 0
                ? `${incorrectCount} missed · ${remainingCount} unseen`
                : `${totalQuestions} questions ready`}
            </div>
          </div>
        </div>

        {/* Right: 3 Hairline-Separated Metrics */}
        <div className="xl:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-stone-200/90 dark:sm:divide-slate-800">
          {/* Metric 1: Total Questions Attempted */}
          <div className="space-y-2 sm:pr-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Questions Attempted
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
                {clampedAnswered}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                / {totalQuestions} ({coveragePct}%)
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Quiz bank completion percentage"
              aria-valuenow={coveragePct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-full h-1.5 bg-stone-200/90 dark:bg-slate-800 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-blue-800 dark:bg-blue-400 transition-all duration-200"
                style={{ width: `${coveragePct}%` }}
              />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              {remainingCount === 0
                ? "Full bank attempted"
                : `${remainingCount} left to practice`}
            </div>
          </div>

          {/* Metric 2: Correct vs Missed Split */}
          <div className="space-y-2 sm:px-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Outcome Breakdown
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {totalCorrect}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                correct
              </span>
              <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <span className="text-sm font-semibold font-mono tabular-nums text-rose-700 dark:text-rose-400">
                {incorrectCount}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                missed
              </span>
            </div>
            <div
              className="w-full h-1.5 bg-stone-200/90 dark:bg-slate-800 rounded-full overflow-hidden flex"
              aria-hidden="true"
            >
              {clampedAnswered > 0 && (
                <>
                  <div
                    className="h-full bg-emerald-700 dark:bg-emerald-400 transition-all duration-200"
                    style={{ width: `${correctSharePct}%` }}
                  />
                  <div
                    className="h-full bg-rose-600/80 dark:bg-rose-400/80 transition-all duration-200"
                    style={{ width: `${incorrectSharePct}%` }}
                  />
                </>
              )}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {activeMistakeCount > 0
                ? `${activeMistakeCount} active in mistake queue`
                : "No unresolved mistakes"}
            </div>
          </div>

          {/* Metric 3: Next Practice Focus */}
          <div className="space-y-2 sm:pl-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {nextIncompleteModule ? "Next Unfinished Module" : "Suggested Focus"}
            </div>
            {nextIncompleteModule ? (
              <>
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50 shrink-0">
                    {formatClassShort(nextIncompleteModule.weekId)}
                  </span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 truncate">
                    {nextIncompleteModule.shortLabel}
                  </span>
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {nextIncompleteModule.answered}/{nextIncompleteModule.total} attempted
                </div>
                <button
                  type="button"
                  onClick={() => onResumePractice(nextIncompleteModule.weekId)}
                  className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                >
                  Resume {formatClassLabel(nextIncompleteModule.weekId)} Drills →
                </button>
              </>
            ) : weakestModule ? (
              <>
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50 shrink-0">
                    {formatClassShort(weakestModule.weekId)}
                  </span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 truncate">
                    {weakestModule.shortLabel}
                  </span>
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {Math.round((weakestModule.correct / weakestModule.answered) * 100)}% accuracy
                </div>
                <button
                  type="button"
                  onClick={() => onResumePractice(weakestModule.weekId)}
                  className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                >
                  Revisit {formatClassLabel(weakestModule.weekId)} →
                </button>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Full Course Bank
                </div>
                <button
                  type="button"
                  onClick={() => onResumePractice("all")}
                  className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                >
                  Open Practice Mode →
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Per-Module Practice Coverage Strip */}
      {moduleBreakdown.length > 0 && (
        <div className="pt-5 border-t border-stone-200/90 dark:border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Practice Progress by Module
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              Select a module to resume filtered practice
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2.5">
            {moduleBreakdown.map((mod) => {
              const modCoverage =
                mod.total > 0 ? Math.round((mod.answered / mod.total) * 100) : 0;
              const modAcc =
                mod.answered > 0
                  ? Math.round((mod.correct / mod.answered) * 100)
                  : null;
              const isComplete = mod.answered >= mod.total && mod.total > 0;
              const barColorClass =
                mod.answered === 0
                  ? "bg-stone-300 dark:bg-slate-700"
                  : isComplete && (modAcc ?? 0) >= 75
                    ? "bg-emerald-700 dark:bg-emerald-400"
                    : (modAcc ?? 100) < 60
                      ? "bg-amber-600 dark:bg-amber-400"
                      : "bg-blue-800 dark:bg-blue-400";

              return (
                <button
                  key={mod.weekId}
                  type="button"
                  onClick={() => onResumePractice(mod.weekId)}
                  aria-label={`Practice ${formatClassLabel(mod.weekId)} ${mod.shortLabel}: ${mod.answered} of ${mod.total} attempted${modAcc !== null ? `, ${modAcc}% accuracy` : ""}`}
                  className="text-left px-3 py-2.5 min-h-[44px] rounded-xl bg-[#F7F5F0]/80 dark:bg-slate-950/55 border border-stone-200/85 dark:border-slate-800 hover:border-blue-700/60 dark:hover:border-blue-500/70 hover:bg-[#FAF8F4] dark:hover:bg-slate-800/60 transition-colors space-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <div className="flex items-center justify-between gap-1 text-xs">
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isComplete
                          ? "text-emerald-700 dark:text-emerald-400"
                          : mod.answered > 0
                            ? "text-blue-800 dark:text-blue-400"
                            : "text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {formatClassShort(mod.weekId)}
                    </span>
                    <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                      {mod.answered}/{mod.total}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                    {mod.shortLabel}
                  </div>
                  <div className="w-full h-1 bg-stone-200/90 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${barColorClass} transition-all duration-200`}
                      style={{ width: `${modCoverage}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quiet Footer Action Links */}
      <div className="pt-4 border-t border-stone-200/90 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-slate-500 dark:text-slate-400">
          Progress saves automatically in your browser between sessions.
        </span>
        <div className="flex flex-wrap items-center gap-4 font-medium">
          {activeMistakeCount > 0 && (
            <button
              type="button"
              onClick={onOpenMistakes}
              className="text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap cursor-pointer"
            >
              Review Mistake Queue ({activeMistakeCount}) →
            </button>
          )}
          <button
            type="button"
            onClick={onOpenMockExam}
            className="text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
          >
            Launch Timed Mock Exam →
          </button>
        </div>
      </div>
    </section>
  );
};
