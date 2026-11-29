import React from "react";
import { WEEKLY_INTUITION_MATH_PAIRS } from "../data/expositionData";
import { MathTex } from "./MathTex";
import { AnnotatedProse } from "./GlossaryTerm";
import { formatClassLabel } from "../utils/classLabeling";

interface IntuitionMathLedgerProps {
  weekId: number;
  weekTitle: string;
  onNavigateToWeek?: (weekId: number) => void;
}

export const IntuitionMathLedger: React.FC<IntuitionMathLedgerProps> = ({
  weekId,
  weekTitle,
  onNavigateToWeek,
}) => {
  const pairs = WEEKLY_INTUITION_MATH_PAIRS[weekId] ?? [];

  if (pairs.length === 0) return null;

  return (
    <section
      id="intuition-vs-math"
      aria-labelledby="intuition-vs-math-heading"
      className="space-y-5 scroll-mt-24 animate-fadeIn"
    >
      <div className="space-y-1.5 max-w-3xl">
        <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
          {formatClassLabel(weekId)} · Synchronized Translation Ledger
        </div>
        <h3
          id="intuition-vs-math-heading"
          className="font-serif text-xl sm:text-2xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight text-balance"
        >
          Intuition Alongside Formal Mathematics — {weekTitle}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Read each row horizontally: managerial intuition on the left translates directly into the formal equilibrium expression and symbol-by-symbol reading guide on the right.
        </p>
      </div>

      {/* Column Legend (Desktop) */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 pb-2.5 border-b border-stone-300/90 dark:border-slate-700 text-xs font-semibold text-stone-600 dark:text-slate-400">
        <div className="lg:col-span-5">Managerial Intuition &amp; Strategic Trap</div>
        <div className="lg:col-span-7">Formal Model Notation &amp; Plain-English Reading</div>
      </div>

      {/* Hairline-Separated Two-Column Editorial Rows */}
      <div className="divide-y divide-stone-200/90 dark:divide-slate-800 border-b border-stone-200/90 dark:border-slate-800">
        {pairs.map((pair, idx) => (
          <article
            key={pair.id}
            id={pair.id}
            className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start scroll-mt-24"
          >
            {/* Left Column: Managerial Intuition */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold tabular-nums text-blue-800 dark:text-blue-400 shrink-0">
                  0{idx + 1}
                </span>
                <h4 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-100 leading-snug">
                  {pair.conceptTitle}
                </h4>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <AnnotatedProse text={pair.managerialIntuition} onNavigateToWeek={onNavigateToWeek} />
              </p>

              <div className="pt-2 text-xs text-amber-900 dark:text-amber-300 leading-relaxed">
                <span className="font-semibold">Common exam trap: </span>
                <AnnotatedProse text={pair.commonTrap} onNavigateToWeek={onNavigateToWeek} />
              </div>
            </div>

            {/* Right Column: Formal Math + Symbol Guide */}
            <div className="lg:col-span-7 space-y-3">
              <div className="p-4 rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 overflow-x-auto text-slate-950 dark:text-slate-50">
                <MathTex math={pair.formalLatex} display />
              </div>
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  How to read this aloud:{" "}
                </span>
                <AnnotatedProse text={pair.formalReadingGuide} onNavigateToWeek={onNavigateToWeek} />
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
