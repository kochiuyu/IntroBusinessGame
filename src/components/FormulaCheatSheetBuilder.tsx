import React, { useMemo, useState } from "react";
import { MathTex } from "./MathTex";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";
import { buildCanonicalStudyDeck, type StudyCardItem } from "../utils/studyToolsStorage";

interface FormulaCheatSheetBuilderProps {
  onAnnouncement?: (msg: string) => void;
}

type SheetDensity = "compact-2col" | "spacious-1col";

export const FormulaCheatSheetBuilder: React.FC<FormulaCheatSheetBuilderProps> = ({
  onAnnouncement,
}) => {
  const allFormulaCards = useMemo(
    () => buildCanonicalStudyDeck().filter((c) => Boolean(c.formulaLatex)),
    []
  );

  const availableWeeks = useMemo(
    () => Array.from(new Set<number>(allFormulaCards.map((c) => c.weekId))).sort((a, b) => a - b),
    [allFormulaCards]
  );

  const [selectedWeeks, setSelectedWeeks] = useState<number[]>(availableWeeks);
  const [density, setDensity] = useState<SheetDensity>("compact-2col");
  const [showIntuition, setShowIntuition] = useState<boolean>(true);
  const [showTraps, setShowTraps] = useState<boolean>(true);

  const toggleWeek = (wId: number) => {
    setSelectedWeeks((prev) =>
      prev.includes(wId) ? prev.filter((id) => id !== wId) : [...prev, wId].sort((a, b) => a - b)
    );
  };

  const applyPreset = (preset: "all" | "midterm" | "final") => {
    if (preset === "all") setSelectedWeeks(availableWeeks);
    else if (preset === "midterm") setSelectedWeeks(availableWeeks.filter((w) => w <= 5));
    else setSelectedWeeks(availableWeeks.filter((w) => w >= 6));
  };

  const groupedByWeek = useMemo(() => {
    const map = new Map<number, StudyCardItem[]>();
    for (const card of allFormulaCards) {
      if (!selectedWeeks.includes(card.weekId)) continue;
      const list = map.get(card.weekId) ?? [];
      list.push(card);
      map.set(card.weekId, list);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [allFormulaCards, selectedWeeks]);

  const totalVisibleFormulas = useMemo(
    () => groupedByWeek.reduce((acc, [, list]) => acc + list.length, 0),
    [groupedByWeek]
  );

  const handlePrintFormulaSheet = () => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (totalVisibleFormulas === 0) return;

    const hadDark = document.documentElement.classList.contains("dark");
    const prevTitle = document.title;
    document.title = "Game-Theory-Formula-Cheat-Sheet";

    if (hadDark) {
      document.documentElement.classList.remove("dark");
    }
    document.body.classList.add("printing-formula-sheet");

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      window.removeEventListener("afterprint", cleanup);
      document.body.classList.remove("printing-formula-sheet");
      if (hadDark) {
        document.documentElement.classList.add("dark");
      }
      document.title = prevTitle;
    };

    window.addEventListener("afterprint", cleanup);
    onAnnouncement?.(`Preparing printable formula sheet with ${totalVisibleFormulas} formulas.`);

    window.requestAnimationFrame(() => {
      window.print();
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Builder Configuration Bar (Hidden in Print) */}
      <div className="print-hide rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/80 dark:bg-slate-950/60 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200/90 dark:border-slate-800 pb-4">
          <div className="space-y-0.5">
            <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50">
              Printable Exam Formula Cheat Sheet
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              {totalVisibleFormulas} canonical KaTeX formulas selected across {groupedByWeek.length}{" "}
              {groupedByWeek.length === 1 ? "class" : "classes"} · Vector print quality
            </p>
          </div>

          <button
            type="button"
            disabled={totalVisibleFormulas === 0}
            onClick={handlePrintFormulaSheet}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[38px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity whitespace-nowrap cursor-pointer"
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
              <path d="M6 9V2h12v7" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            <span>Print Formula Sheet</span>
          </button>
        </div>

        {/* Scope Presets & Individual Class Multi-Select */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Select Classes to Include
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => applyPreset("all")}
                className="text-blue-800 dark:text-blue-400 hover:underline font-medium cursor-pointer whitespace-nowrap"
              >
                All (C1–C12)
              </button>
              <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => applyPreset("midterm")}
                className="text-blue-800 dark:text-blue-400 hover:underline font-medium cursor-pointer whitespace-nowrap"
              >
                Midterm (C1–C6)
              </button>
              <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => applyPreset("final")}
                className="text-blue-800 dark:text-blue-400 hover:underline font-medium cursor-pointer whitespace-nowrap"
              >
                Final (C7–C12)
              </button>
            </div>
          </div>

          <div
            role="group"
            aria-label="Toggle classes in formula cheat sheet"
            className="flex items-center gap-1.5 flex-wrap text-xs"
          >
            {availableWeeks.map((wId) => {
              const selected = selectedWeeks.includes(wId);
              return (
                <button
                  key={wId}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleWeek(wId)}
                  className={`px-2.5 py-1 rounded-md font-mono tabular-nums font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? "bg-blue-800 dark:bg-blue-500 text-white font-semibold"
                      : "bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                  }`}
                >
                  {formatClassShort(wId)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Density & Layer Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200/80 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-4 flex-wrap">
            <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={showIntuition}
                onChange={(e) => setShowIntuition(e.target.checked)}
                className="rounded accent-blue-800"
              />
              <span>Include Intuition Cues</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={showTraps}
                onChange={(e) => setShowTraps(e.target.checked)}
                className="rounded accent-blue-800"
              />
              <span>Include Exam Pitfalls</span>
            </label>
          </div>

          <div
            role="group"
            aria-label="Formula sheet print density"
            className="flex items-center gap-1 p-0.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800"
          >
            <button
              type="button"
              aria-pressed={density === "compact-2col"}
              onClick={() => setDensity("compact-2col")}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                density === "compact-2col"
                  ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              Compact 2-Column
            </button>
            <button
              type="button"
              aria-pressed={density === "spacious-1col"}
              onClick={() => setDensity("spacious-1col")}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                density === "spacious-1col"
                  ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              Standard 1-Column
            </button>
          </div>
        </div>
      </div>

      {/* Printable Formula Sheet Preview & Target */}
      <div
        className={`formula-cheat-sheet-printable space-y-6 ${
          density === "compact-2col" ? "formula-sheet-2col" : "formula-sheet-1col"
        }`}
      >
        {/* Print Masthead (Clean Academic Header) */}
        <div className="pb-3 border-b border-stone-300 dark:border-slate-700 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-serif text-xl font-semibold text-slate-950 dark:text-slate-50">
              Game Theory Formula &amp; Equilibrium Reference Sheet
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Strategic Thinking: Game Theory for Business Strategy · {totalVisibleFormulas} Canonical Conditions
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {selectedWeeks.length > 0
              ? selectedWeeks.map((w) => formatClassShort(w)).join(", ")
              : "No classes selected"}
          </span>
        </div>

        {groupedByWeek.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
            Select at least one class above to populate your exam formula sheet.
          </div>
        ) : (
          <div className="space-y-6">
            {groupedByWeek.map(([weekId, cards]) => (
              <section key={weekId} className="space-y-3">
                <h3 className="font-serif text-sm font-semibold text-blue-900 dark:text-blue-300 border-b border-stone-200 dark:border-slate-800 pb-1">
                  {formatClassLabel(weekId)}
                </h3>

                <div
                  className={`formula-sheet-grid grid gap-3 ${
                    density === "compact-2col" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {cards.map((card) => (
                    <article
                      key={card.id}
                      className="formula-sheet-card rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-2"
                    >
                      <div className="font-serif text-sm font-semibold text-slate-950 dark:text-slate-100">
                        {card.title}
                      </div>

                      {card.formulaLatex && (
                        <div className="py-2 px-3 rounded-lg bg-[#F7F5F0]/85 dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 overflow-x-auto text-slate-950 dark:text-slate-50 text-xs">
                          <MathTex math={card.formulaLatex} display />
                        </div>
                      )}

                      {showIntuition && (
                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          {card.shortDefinition}
                        </p>
                      )}

                      {showTraps && card.commonTrap && (
                        <p className="text-[11.5px] text-amber-900 dark:text-amber-300 leading-relaxed">
                          <strong className="font-semibold">Trap: </strong>
                          {card.commonTrap}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
