import React, { useEffect, useRef, useState } from "react";
import { FULL_RECAPS_MARKDOWN, ALL_WEEKS_COMBINED_MARKDOWN } from "../data/recapsMarkdown";
import { MarkdownRecapViewer } from "./MarkdownRecapViewer";
import { GameTreeDiagram } from "./GameTreeDiagram";
import { DominanceSolvableMatrix } from "./DominanceSolvableMatrix";
import { CommitmentGameTree } from "./CommitmentGameTree";
import { MixedStrategyVisualizer } from "./MixedStrategyVisualizer";
import { ElaboratedBusinessCasesView } from "./ElaboratedBusinessCasesView";
import { RepeatedGameSimulator } from "./RepeatedGameSimulator";
import { AuctionSimulator } from "./AuctionSimulator";
import { MechanismDesignSimulator } from "./MechanismDesignSimulator";
import { BargainingSimulator } from "./BargainingSimulator";
import { AsymmetricInfoSimulator } from "./AsymmetricInfoSimulator";
import { CourseSynthesisWorkbench } from "./CourseSynthesisWorkbench";
import { EditorialSection } from "./EditorialSection";
import { MathTex } from "./MathTex";
import { WeeklyConceptDiagram } from "./WeeklyConceptDiagram";
import { WorkedDerivationPlayer } from "./WorkedDerivationPlayer";
import { IntuitionMathLedger } from "./IntuitionMathLedger";
import { ExpositionOutlineRail } from "./ExpositionOutlineRail";
import { AnnotatedProse } from "./GlossaryTerm";
import { GLOSSARY_LEXICON } from "../data/expositionData";
import { CURATED_WEEK_DECKS } from "../data/curatedDecks";
import { UnifiedSlideWebView } from "./UnifiedSlideWebView";
import {
  applyProgressiveBlurUp,
  getProgressiveLqipDataUri,
  observeAndOptimizeRasterImages,
  replaceRasterImagesWithWebp,
  resolveOptimizedWebpUrl,
} from "../utils/webpImageOptimizer";
import { EditorialArtPlate, getEditorialArtForWeek } from "../data/editorialArtwork";
import { formatClassLabel } from "../utils/classLabeling";
import { useGlossaryDictionary } from "../contexts/GlossaryDictionaryContext";

export {
  applyProgressiveBlurUp,
  getProgressiveLqipDataUri,
  replaceRasterImagesWithWebp,
  resolveOptimizedWebpUrl,
};

interface LectureNotesViewProps {
  selectedWeek: {
    id: number;
    title: string;
    chineseTitle: string;
    duration: string;
    slidePath?: string;
    pageCount?: number;
    recap?: any;
    coreConcepts: string[];
    businessCases: string[];
  };
  onSelectWeek?: (weekId: number) => void;
  onNavigateToWeek?: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  onPresentWeek?: (
    weekId: number,
    opts?: { section?: "main" | "appendix"; slideIndex?: number }
  ) => void;
}

export const LectureNotesView: React.FC<LectureNotesViewProps> = ({
  selectedWeek,
  onSelectWeek,
  onNavigateToWeek,
  onPresentWeek,
}) => {
  const glossary = useGlossaryDictionary();
  const [learningMode, setLearningMode] = useState<"beginner" | "formal" | "compare" | "cases" | "fullRecap">("beginner");
  const [showJargonBuster, setShowJargonBuster] = useState(false);
  const [glossaryQuery, setGlossaryQuery] = useState("");
  const notesContainerRef = useRef<HTMLDivElement | null>(null);

  // Class 6 Interactive Simulator State
  const [capacityK, setCapacityK] = useState<number>(1);
  const [activeStepW4, setActiveStepW4] = useState<number>(1);

  // Self-test quiz state: weekId -> questionIndex -> selectedOption
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizRevealed, setQuizRevealed] = useState<Record<string, boolean>>({});
  const [expandSignal, setExpandSignal] = useState<{ mode: "expand" | "collapse"; seq: number } | null>(null);

  const handleSelectQuiz = (qKey: string, optionIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [qKey]: optionIdx }));
    setQuizRevealed(prev => ({ ...prev, [qKey]: true }));
  };

  const fullMarkdown = FULL_RECAPS_MARKDOWN[selectedWeek.id] || ALL_WEEKS_COMBINED_MARKDOWN;
  const showOutlineRail = learningMode === "beginner" || learningMode === "formal" || learningMode === "compare";
  const toggleExpandAll = () =>
    setExpandSignal((prev) => ({
      mode: prev?.mode === "expand" ? "collapse" : "expand",
      seq: (prev?.seq || 0) + 1,
    }));

  // Dynamically upgrade any high-resolution raster images inside LectureNotesView
  // (curated slides, Markdown recaps, and editorial sections) to optimized WebP versions
  // with progressive blur-up loading, lazy loading, async decoding, and raster fallback.
  useEffect(() => {
    return observeAndOptimizeRasterImages(notesContainerRef.current, {
      progressiveBlurUp: true,
    });
  }, [selectedWeek.id, learningMode]);

  const classEditorialArt = getEditorialArtForWeek(selectedWeek.id);
  const curatedDeck = CURATED_WEEK_DECKS[selectedWeek.id];
  if (curatedDeck) {
    return (
      <div ref={notesContainerRef} className="lecture-notes-printable">
        <EditorialArtPlate
          art={classEditorialArt}
          className="h-28 sm:h-36 mb-6"
          showPlateCaption
          caption={`${formatClassLabel(selectedWeek.id)} · ${classEditorialArt.plateLabel}`}
        />
        <UnifiedSlideWebView
          deck={curatedDeck}
          onPresentAt={
            onPresentWeek
              ? ({ weekId, section, slideIndex }) =>
                  onPresentWeek(weekId, { section, slideIndex })
              : undefined
          }
        />
      </div>
    );
  }

  return (
    <div ref={notesContainerRef} className="lecture-notes-printable space-y-6">
      {/* CORE TAKEAWAY LEAD (Unboxed Editorial Framing with Inline Glossary Tooltips) */}
      {selectedWeek.recap && (
        <div className="pb-5 border-b border-stone-200/90 dark:border-slate-800 space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
            <span className="font-semibold text-blue-800 dark:text-blue-400">Core Takeaway</span>
            <span className="print-hide" aria-hidden="true">·</span>
            <span className="print-hide">Hover or click dotted terms for definitions &amp; formulas</span>
          </div>
          <blockquote className="font-serif italic font-semibold text-slate-950 dark:text-slate-100 text-lg sm:text-xl leading-snug text-balance">
            “<AnnotatedProse text={selectedWeek.recap.academicTakeaway} onNavigateToWeek={onSelectWeek} />”
          </blockquote>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {selectedWeek.recap.chineseTakeaway}
          </p>
        </div>
      )}

      {/* LEARNING MODE SELECTOR TABS & ACTION BAR */}
      <div className="print-hide flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
        {/* Mode Tabs */}
        <div
          role="tablist"
          aria-label="Lecture notes display mode"
          onKeyDown={(e) => {
            const modes: Array<"beginner" | "formal" | "compare" | "cases" | "fullRecap"> = [
              "beginner",
              "formal",
              "compare",
              "cases",
              "fullRecap",
            ];
            const idx = modes.indexOf(learningMode);
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setLearningMode(modes[(idx + 1) % modes.length]);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              setLearningMode(modes[(idx - 1 + modes.length) % modes.length]);
            }
          }}
          className="flex items-center gap-1 p-1 bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 rounded-lg w-fit max-w-full overflow-x-auto text-xs font-medium"
        >
          {(
            [
              { id: "beginner", label: "Plain English" },
              { id: "formal", label: "Math & Proofs" },
              { id: "compare", label: "Intuition ↔ Math" },
              { id: "cases", label: "Business Cases" },
              { id: "fullRecap", label: "Compendium (.md)" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={learningMode === tab.id}
              onClick={() => setLearningMode(tab.id)}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                learningMode === tab.id
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-100 border border-stone-200/90 dark:border-slate-700 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Quick Tools */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {(learningMode === "beginner" || learningMode === "formal") && (
            <button
              type="button"
              onClick={toggleExpandAll}
              className="px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              {expandSignal?.mode === "expand" ? "Collapse All" : "Expand All"}
            </button>
          )}
          <button
            type="button"
            aria-expanded={showJargonBuster}
            onClick={() => setShowJargonBuster(!showJargonBuster)}
            className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
              showJargonBuster
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
            }`}
            title="View plain-English definitions of core game theory terms"
          >
            {showJargonBuster ? "Hide Glossary" : "Key Terms Glossary"}
          </button>
          {onPresentWeek && (
            <button
              type="button"
              onClick={() => onPresentWeek(selectedWeek.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[34px] text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white transition-colors whitespace-nowrap cursor-pointer"
              title="Launch fullscreen Presenter Mode for this class"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 3h20" />
                <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
                <path d="m7 21 5-5 5 5" />
              </svg>
              Present
            </button>
          )}
        </div>
      </div>

      {/* KEY TERMS & FORMULA GLOSSARY DRAWER */}
      {showJargonBuster && (
        <section
          aria-label="Key Terms and Formula Glossary"
          className="border-t border-b border-stone-200/90 dark:border-slate-800 py-5 text-xs text-slate-700 dark:text-slate-300 space-y-4 animate-fadeIn"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h3 className="font-serif font-semibold text-lg text-slate-950 dark:text-slate-100">
                Course Glossary &amp; Canonical Formulas
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {GLOSSARY_LEXICON.length} core concepts across Classes 1–12 · Filter by keyword or jump directly to any week.
              </p>
            </div>
            <div className="print-hide flex items-center gap-2 flex-wrap">
              <label htmlFor="glossary-filter" className="sr-only">
                Filter glossary terms
              </label>
              <input
                id="glossary-filter"
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Filter terms (e.g. Nash, VCG, δ)..."
                className="px-3 py-1.5 text-xs rounded-lg border border-stone-300/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-stone-400 w-52"
              />
              {glossary && (
                <button
                  type="button"
                  onClick={() => glossary.openDictionary(glossaryQuery)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50/75 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 hover:bg-blue-100/75 dark:hover:bg-blue-900/50 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Open Full Dictionary →
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowJargonBuster(false)}
                className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 font-medium px-2.5 py-1.5 rounded-lg hover:bg-[#F7F5F0] dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                Close ×
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 max-h-96 overflow-y-auto pr-1">
            {GLOSSARY_LEXICON.filter((entry) => {
              const q = glossaryQuery.trim().toLowerCase();
              if (!q) return true;
              return (
                entry.term.toLowerCase().includes(q) ||
                entry.shortDefinition.toLowerCase().includes(q) ||
                (entry.aliases ?? []).some((a) => a.toLowerCase().includes(q))
              );
            }).map((entry) => (
              <div
                key={entry.id}
                className="pt-3 border-t border-stone-200/90 dark:border-slate-800 space-y-1.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif font-semibold text-sm text-slate-950 dark:text-slate-100">
                    {entry.term}
                  </span>
                  {onSelectWeek ? (
                    <button
                      type="button"
                      onClick={() => onSelectWeek(entry.relatedWeekId)}
                      className="text-[11px] font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {formatClassLabel(entry.relatedWeekId)}
                    </button>
                  ) : (
                    <span className="text-[11px] text-stone-500 dark:text-slate-400">
                      {formatClassLabel(entry.relatedWeekId)}
                    </span>
                  )}
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                  {entry.shortDefinition}
                </p>
                {entry.formulaLatex && (
                  <div className="py-1.5 px-2.5 rounded-md bg-[#F7F5F0]/85 dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 overflow-x-auto text-slate-900 dark:text-slate-100">
                    <MathTex math={entry.formulaLatex} />
                  </div>
                )}
                {glossary && (
                  <div className="print-hide pt-1">
                    <button
                      type="button"
                      onClick={() => glossary.openTermOverlay(entry.id)}
                      className="text-[11px] font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Derivation &amp; Business Context →
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ASYMMETRIC EDITORIAL READING WORKSPACE (Main Measure + Sticky Outline Rail) */}
      {showOutlineRail && (
        <div className="flex flex-col xl:flex-row gap-8 items-start">
          <div className="order-2 xl:order-1 flex-1 min-w-0 w-full space-y-6">
            {/* ========================================================================= */}
            {/* MODE 1: BEGINNER INTUITION (PLAIN ENGLISH & STORY MODE) */}
            {/* ========================================================================= */}
            {learningMode === "beginner" && (
              <div className="space-y-6 text-slate-800 dark:text-slate-200 text-sm leading-relaxed animate-fadeIn">
                <WeeklyConceptDiagram weekId={selectedWeek.id} />
                {/* WEEK 5 BEGINNER INTUITION */}
          {selectedWeek.id === 5 && (
            <div className="space-y-6">
              {/* Concise Takeaways First */}
              <div className="py-1 space-y-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">Class 6 Takeaways</div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                    Why Tying Your Own Hands Makes You Stronger
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    In competitive strategy, keeping an easy escape route can weaken you: if rivals know you prefer to back down, they will push forward. Irreversible commitments change your future payoffs so standing firm becomes your best move.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">1. Empty Threat Trap</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Threatening a price war fails when rivals know fighting hurts you more than accommodating once they enter.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">2. Cortés Commitment</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Removing your own retreat forces your rival to yield before confrontation begins.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">3. Sunk Cost vs. Commitment</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Past spending only deters entry if it lowers future fighting costs or penalizes backing down.
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200/90 dark:border-slate-800">
                <EditorialSection
                  title="Story & Interactive Model: The Coffee Monopolist vs. New Entrant"
                  summary="Compare verbal bluffing against pre-committing capital (K = 1) using the interactive 3-stage game tree."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <p className="text-slate-600 dark:text-slate-400 text-sm max-w-3xl leading-relaxed">
                    Imagine you own the only coffee shop in town, making <strong>$5,000/day</strong>. A new competitor is considering setting up a shop across the street.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-rose-50/40 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-semibold text-rose-900 dark:text-rose-200 text-sm">Scenario A: Verbal Threat (“Cheap Talk”)</div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        You threaten to slash prices to 50 cents if they open. Once they enter, fighting loses <strong>-$1,000</strong> while accommodating earns <strong>+$2,000</strong>.
                      </p>
                      <div className="text-rose-800 dark:text-rose-300 font-medium">
                        Result: The competitor enters, you accommodate, and earn $2,000.
                      </div>
                    </div>

                    <div className="bg-blue-50/40 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-semibold text-blue-900 dark:text-blue-200 text-sm">Scenario B: Strategic Commitment (K = 1)</div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        Before they decide, you sign a binding 1-year pre-paid equipment contract (<MathTex tex="K = 1" />). Now fighting yields <strong>$0</strong> while sitting idle yields <strong>-$1,000</strong>.
                      </p>
                      <div className="text-blue-900 dark:text-blue-200 font-medium">
                        Result: Fighting becomes credible; rival stays out and you net $4,000.
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <CommitmentGameTree initialK={1.0} />
                  </div>
                </EditorialSection>

                <EditorialSection
                  title="Common Pitfall: Confusing Sunk Costs with Credible Commitments"
                  summary="Why past spending ($20M) cancels out on both future branches unless it changes marginal fighting incentives."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="text-sm text-slate-700 dark:text-slate-300 space-y-3 max-w-3xl leading-relaxed">
                    <p>
                      Many managers claim: <em>“We already spent $20 million on this factory, so rivals know we won&apos;t back down.”</em>
                    </p>
                    <p>
                      If that spending was unrecoverable overhead, it is <strong>sunk</strong>: whether you fight or surrender tomorrow, the $20M is gone either way and cancels out of the comparison.
                    </p>
                    <p className="font-medium text-slate-900 dark:text-slate-100">
                      Rule: Past spending only deters rivals if it lowers your future marginal cost of fighting or attaches a contract penalty to backing down.
                    </p>
                  </div>
                </EditorialSection>

                <EditorialSection
                  title="The 4 Pillars of a Credible Commitment"
                  summary="Prior, Observable, Costly to Reverse, and Payoff-Relevant."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    <div className="p-3.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1">
                      <div className="font-semibold text-blue-700 dark:text-blue-400">1. Prior</div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">Executed First</div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Must occur before the competitor makes their move.</p>
                    </div>
                    <div className="p-3.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1">
                      <div className="font-semibold text-blue-700 dark:text-blue-400">2. Observable</div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">Publicly Verifiable</div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">A secret contract carries zero deterrence power.</p>
                    </div>
                    <div className="p-3.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1">
                      <div className="font-semibold text-blue-700 dark:text-blue-400">3. Irreversible</div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">Costly to Undo</div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Easy cancellation renders any commitment hollow.</p>
                    </div>
                    <div className="p-3.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1">
                      <div className="font-semibold text-blue-700 dark:text-blue-400">4. Payoff-Relevant</div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">Flips Incentives</div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Must make carrying out the threat strictly rational later.</p>
                    </div>
                  </div>
                </EditorialSection>
              </div>
            </div>
          )}

          {/* WEEK 4 BEGINNER INTUITION */}
          {selectedWeek.id === 4 && (
            <div className="space-y-6">
              <div className="py-1 space-y-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">Class 5 Takeaways</div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                    Why Being Predictable Gets You Exploited
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    In many competitive situations, there is no single &ldquo;best move.&rdquo; Like Rock-Paper-Scissors or a soccer penalty kick, any predictable habit gets targeted immediately by a smart rival.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">1. The Cycling Trap</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Move A beats B, B beats C, and C beats A. Playing any pure action 100% of the time invites a counter-punch.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">2. Strategic Randomness</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Calibrated mixing probabilities act as a protective shield that eliminates predictable patterns.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">3. The Indifference Secret</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Pick your mixing odds so your rival earns the exact same payoff across options and cannot exploit you.
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200/90 dark:border-slate-800">
                <EditorialSection
                  title="Story &amp; Interactive Model: The Coffee Chain Promotion Mystery"
                  summary="Why optimal promotions favor Wednesday (75%) over higher-traffic Monday (25%)."
                  meta="Slides 5–13"
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <p className="text-slate-600 dark:text-slate-400 text-sm max-w-3xl leading-relaxed">
                    Two rival coffee chains choose between promoting on <strong>Monday</strong> or <strong>Wednesday</strong>. Monday has twice as many office workers and baseline customers.
                  </p>

                  <div className="callout callout-warning text-xs max-w-3xl">
                    <strong>The Puzzle:</strong> If Monday has significantly more customers than Wednesday, shouldn&apos;t you promote on Monday most of the time?
                    <div className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                      Result: The optimal strategy promotes on Wednesday <strong>75%</strong> of the time and Monday only <strong>25%</strong>.
                    </div>
                  </div>

                  <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 space-y-2 text-xs text-slate-700 dark:text-slate-300 max-w-3xl">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Why this happens:</div>
                    <p>
                      Because Monday is the bigger prize, your rival defends Monday <strong>60%</strong> of the time. Knowing their guard is concentrated there, you harvest the unguarded Wednesday flank <strong>75%</strong> of the time.
                    </p>
                    <div className="text-blue-800 dark:text-blue-300 font-semibold pt-1">
                      &ldquo;When your rival puts all their shields on Monday, attack on Wednesday.&rdquo;
                    </div>
                  </div>

                  <div className="pt-2">
                    <MixedStrategyVisualizer initialPresetId="coffee_chain" />
                  </div>
                </EditorialSection>

                <EditorialSection
                  title="Common Pitfall: Doesn&apos;t Randomizing Mean Flipping a 50/50 Coin?"
                  summary="Why asymmetric business stakes require calibrated Indifference probabilities instead of equal coin flips."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="text-sm text-slate-700 dark:text-slate-300 space-y-2 max-w-3xl leading-relaxed">
                    <p>
                      <strong>No.</strong> A 50/50 coin flip only works in symmetric games like Matching Pennies or Rock-Paper-Scissors.
                    </p>
                    <p>
                      In business, payoffs are asymmetric: Monday differs from Wednesday, defending costs money, and audits take time. Your odds must be calibrated via the <em>Indifference Principle</em> so rivals cannot target either flank.
                    </p>
                  </div>
                </EditorialSection>
              </div>
            </div>
          )}

          {/* WEEK 6 BEGINNER INTUITION */}
          {selectedWeek.id === 6 && (
            <div className="space-y-6">
              <div className="py-1 space-y-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">Class 7 Takeaways</div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                    How Tomorrow&apos;s Profit Disciplines Today&apos;s Cheating
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    When you compete against the same rival repeatedly without a fixed ending date, the shadow of future retaliation convinces rational executives to protect margins today rather than trigger an endless price war.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">1. The Known-End Trap</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      If everyone knows the exact final round T, defection starts at T and unravels backward to Day 1.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">2. Shadow of the Future (&delta;)</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Cooperation holds when &delta; &ge; (T &minus; R) / (T &minus; P), e.g., &delta; &ge; 1/3 in the pricing stage game.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">3. Grim Trigger vs. Tit for Tat</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Grim Trigger maximizes deterrence but shatters under noise; Tit for Tat mirrors moves and allows recovery.
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200/90 dark:border-slate-800">
                <EditorialSection
                  title="Story &amp; Interactive Model: The Duopoly Price Competition Dilemma"
                  summary="Simulate discount factors, trigger rules, and multi-round retaliation across repeated periods."
                  meta="Slides 3, 10–13"
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <p className="text-slate-600 dark:text-slate-400 text-sm max-w-3xl leading-relaxed">
                    Two competing firms choose between <strong>Maintain Margin ($4, $4)</strong> and <strong>Secret Discount ($2, $2)</strong>. Undercutting grabs a quick +1 gain, but mutual discounting collapses margins from 4 to 2.
                  </p>

                  <div className="callout callout-warning text-xs max-w-3xl">
                    <strong>The Executive Rule:</strong> Cooperation is sustainable under Grim Trigger if and only if <strong>&delta; &ge; (T &minus; R) / (T &minus; P) = (5 &minus; 4) / (5 &minus; 2) = 1/3</strong>.
                  </div>

                  <div className="pt-2">
                    <RepeatedGameSimulator />
                  </div>
                </EditorialSection>

                <EditorialSection
                  title="Common Pitfall: Can&apos;t We Just Promise Not to Discount?"
                  summary="Why verbal pledges without credible future retaliation unravel immediately."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="text-sm text-slate-700 dark:text-slate-300 space-y-2 max-w-3xl leading-relaxed">
                    <p>
                      <strong>No.</strong> Pure verbal promises without enforceable punishment are cheap talk. Each firm still profits privately by undercutting first.
                    </p>
                    <p>
                      Tacit cooperation holds <em>only</em> when both sides know defection triggers swift, observable, and painful retaliation in future rounds.
                    </p>
                  </div>
                </EditorialSection>
              </div>
            </div>
          )}

          {/* WEEK 7 BEGINNER INTUITION */}
          {selectedWeek.id === 7 && (
            <div className="space-y-6">
              <div className="py-1 space-y-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">Class 8 Takeaways</div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                    How Auction Rules Shape Bidding and Value
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Auctions map bids into allocations and payments. Whether you should bid your exact true valuation or shade downward depends entirely on the payment rule and whether asset values are private or shared.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">1. Second-Price Dominance</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      In Vickrey auctions, your bid decides whether you win while the runner-up sets the price—making b = v weakly dominant.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">2. First-Price Bid Shading</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Paying your own bid yields zero profit if you bid full value; optimal shading balances win odds vs. margin: b*(v) = [(n&minus;1)/n]v.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">3. The Winner&apos;s Curse</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      In shared-value assets, winning signals your estimate was the most optimistic error unless you shade down beforehand.
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200/90 dark:border-slate-800">
                <EditorialSection
                  title="Dilemma &amp; Interactive Lab: A License Worth HK$100,000"
                  summary="Compare First-Price vs. Second-Price bidding strategies and run the 4-format auction simulator."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <p className="text-slate-600 dark:text-slate-400 text-sm max-w-3xl leading-relaxed">
                    Suppose your company values an exclusive operating license at <strong>HK$100,000</strong> and submits a sealed bid against a rival:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 bg-blue-50/40 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 rounded-lg space-y-1">
                      <div className="font-semibold text-blue-900 dark:text-blue-200 text-sm">Rule A: First-Price Sealed Bid</div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        Highest bid wins and pays their <strong>own bid</strong>. Bidding HK$100,000 leaves HK$0 surplus, so you must shade downward.
                      </p>
                    </div>
                    <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-lg space-y-1">
                      <div className="font-semibold text-emerald-900 dark:text-emerald-200 text-sm">Rule B: Second-Price Sealed Bid</div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        Highest bid wins and pays the <strong>second-highest bid</strong>. Bidding exactly HK$100,000 wins whenever profitable without overpaying.
                      </p>
                    </div>
                  </div>
                  <div className="pt-2">
                    <AuctionSimulator />
                  </div>
                </EditorialSection>

                <EditorialSection
                  title="Common Pitfall: Should I Always Bid My True Valuation?"
                  summary="Why truthful bidding fails in First-Price and Dutch auctions."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="text-sm text-slate-700 dark:text-slate-300 space-y-2 max-w-3xl leading-relaxed">
                    <p>
                      <strong>No.</strong> Truthful bidding (b = v) is optimal <em>only</em> in Second-Price (Vickrey) and English ascending auctions.
                    </p>
                    <p>
                      In First-Price or Dutch formats, bidding your true value guarantees zero profit if you win (v &minus; v = 0). You must shade your bid to balance win probability against margin.
                    </p>
                  </div>
                </EditorialSection>
              </div>
            </div>
          )}

          {/* WEEK 8 BEGINNER OVERVIEW & INTUITION */}
          {selectedWeek.id === 8 && (
            <div className="space-y-6">
              <div className="py-1 space-y-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">Class 9 Takeaways</div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                    How Mechanism Design Prevents Overpaying and Cartels
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Stepping into the seller or auctioneer role shifts the focus to designing rules that break bid-rigging rings, balance reserve prices against no-sale risk, and price multi-slot digital ad positions.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">1. Cartel Busting</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Open auctions let cartels police defectors live; sealed-bid auctions tempt members to cheat and break the ring.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">2. Optimal Reserve Prices</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Setting r* = (V_max + v_0) / 2 maximizes expected revenue regardless of how many bidders enter.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">3. Digital Ad Auctions (GSP)</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      In multi-slot search ads, shading down to win a cheaper lower slot can beat bidding truthfully for Slot 1.
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200/90 dark:border-slate-800">
                <EditorialSection
                  title="Interactive Lab: Cartels, Optimal Reserves &amp; Google GSP Ads"
                  summary="Test collusion incentives, reserve-price revenue curves, and multi-slot ad bidding."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <MechanismDesignSimulator />
                </EditorialSection>

                <EditorialSection
                  title="Common Pitfall: Is an Open Ascending Auction Always Superior?"
                  summary="Trade-off between mitigating the Winner's Curse and preventing bid-rigging cartels."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="text-sm text-slate-700 dark:text-slate-300 space-y-2 max-w-3xl leading-relaxed">
                    <p>
                      <strong>No. Format choice depends on which market failure you fear more:</strong>
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                      <li>
                        <strong>If you fear the Winner&apos;s Curse (common values):</strong> Open ascending (English) auctions help because observing rival dropouts reveals information dynamically and supports higher bids.
                      </li>
                      <li>
                        <strong>If you fear Bid-Rigging Cartels:</strong> Open ascending auctions help rings monitor and punish defectors immediately. Switch to First-Price Sealed-Bid (FPSB) to induce secret cheating.
                      </li>
                    </ul>
                  </div>
                </EditorialSection>
              </div>
            </div>
          )}

          {/* WEEK 9 BEGINNER OVERVIEW & INTUITION */}
          {selectedWeek.id === 9 && (
            <div className="space-y-6">
              <div className="py-1 space-y-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">Class 10 Takeaways</div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                    Bargaining Power: Surplus, Outside Options, and Patience
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    In bilateral negotiations that create cooperative surplus F, an equal 50&ndash;50 split is rarely the whole story. Disagreement floors (BATNAs), relative patience (&delta;), and multi-issue bundling govern both who captures value and how big the pie grows.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">1. Disagreement Points (BATNA)</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Parties split only the net surplus [F &minus; (d₁ + d₂)]. Improving your BATNA transfers value from your counterparty.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">2. Patience is Power (Rubinstein)</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      In alternating offers, the side that can wait longer captures the larger share—cash-burn urgency severely erodes leverage.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">3. Multi-Issue Package Trades</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Bundling exclusivity, payment milestones, and warranties expands cooperative surplus past single-price deadlocks.
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200/90 dark:border-slate-800">
                <EditorialSection
                  title="Interactive Bargaining Lab: Nash Solutions, Rubinstein &amp; Package Deals"
                  summary="Explore BATNA shifts, finite alternating-offer backward induction, discount factors, and multi-issue deal design."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <BargainingSimulator />
                </EditorialSection>

                <EditorialSection
                  title="Common Pitfall: Isn&apos;t a 50&ndash;50 Split Always Inevitable?"
                  summary="Why threat-point asymmetry and impatient cash burn break naive equal splits."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="text-sm text-slate-700 dark:text-slate-300 space-y-2 max-w-3xl leading-relaxed">
                    <p>
                      <strong>No. A naive 50&ndash;50 split of the gross pie ignores real strategic leverage:</strong>
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                      <li>
                        <strong>Threat Point Asymmetry:</strong> If Party A holds an outside offer worth $40M and Party B has $0, splitting a $50M pie 50&ndash;50 leaves Party A worse off than walking away. Nash splits only the $10M <em>net surplus</em>, giving Party A $45M.
                      </li>
                      <li>
                        <strong>Patience Asymmetry:</strong> Under alternating offers, if one party faces a ticking clock (runway burn or debt deadline), the patient side can hold out until the urgent side yields.
                      </li>
                    </ul>
                  </div>
                </EditorialSection>
              </div>
            </div>
          )}

          {/* WEEK 10 BEGINNER OVERVIEW & INTUITION */}
          {selectedWeek.id === 10 && (
            <div className="space-y-6">
              <div className="py-1 space-y-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">Class 11 Takeaways</div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                    Asymmetric Information: Lemons, Signals, Screening &amp; Moral Hazard
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    When one side knows hidden quality before signing or hidden effort after signing, naive pricing collapses markets and incentives misfire. Diagnose timing first, then deploy costly signals, screening menus, or balanced monitoring.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">1. The Lemons Spiral</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Offering average value drives high-quality sellers out of the pool, collapsing market prices to low-quality lemons.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">2. Timing Test: Type vs. Action</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Ex-ante hidden type is Adverse Selection (signals/screening); ex-post hidden action is Moral Hazard (monitoring/output pay).
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">3. Costly Signalling</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      A signal only separates quality if it is strictly cheaper for reliable providers than for low-quality imitators.
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200/90 dark:border-slate-800">
                <EditorialSection
                  title="Interactive Asymmetric Information Lab: Lemons, Signalling &amp; Moral Hazard"
                  summary="Test lemons unraveling thresholds, replacement warranty separation, collateral screening, and principal-agent pay."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <AsymmetricInfoSimulator />
                </EditorialSection>

                <EditorialSection
                  title="Common Pitfall: Can&apos;t We Price at Average Quality or Spend Big on Ads?"
                  summary="Why fixed pool averages fail once high types exit, and why cheap-to-copy ads create pooling."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="text-sm text-slate-700 dark:text-slate-300 space-y-2 max-w-3xl leading-relaxed">
                    <p>
                      <strong>No. Two classic mistakes break asymmetric-information markets:</strong>
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                      <li>
                        <strong>Treating Pool Quality as Fixed After Exit:</strong> Buyers cannot keep assuming 50% high quality once an average offer falls below high-quality sellers&apos; reservation price and triggers exit.
                      </li>
                      <li>
                        <strong>Mistaking Any Expensive Spend for a Credible Signal:</strong> Flashy ads cost the same for low- and high-defect sellers. Only differential-cost actions like warranties separate quality—and even then require guardrails against buyer carelessness.
                      </li>
                    </ul>
                  </div>
                </EditorialSection>
              </div>
            </div>
          )}

          {/* WEEK 11 BEGINNER OVERVIEW & COURSE SYNTHESIS */}
          {selectedWeek.id === 11 && (
            <div className="space-y-6">
              <div className="py-1 space-y-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">Class 12 Synthesis</div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                    Integrating the Entire 10-Class Strategic Playbook
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Executive problems combine simultaneous pricing, sequential commitments, auctions, bargaining, and hidden information at once. Classify the game structure across these three phases before choosing your mathematical tool.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">Phase I (C2–C4): Map the Game</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Define Players, Actions, Payoffs, and Timing—separating normal-form traps from sequential trees.
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">Phase II (C5–C7): Shape Behavior</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Prevent exploitation via mixing (C5), credible sunk commitments (C6), and patient cooperation &delta; &ge; &delta;* (C7).
                    </span>
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 dark:text-slate-100 block">Phase III (C8–C11): Design Deals &amp; Info</strong>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">
                      Engineer bidding and reserves (C8–C9), bargain via BATNA &amp; &delta; (C10), and separate hidden quality/effort (C11).
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200/90 dark:border-slate-800">
                <EditorialSection
                  title="Interactive Course Synthesis Workbench: Flowchart, Formula Ledger &amp; Capstone"
                  summary="Step through the diagnostic decision tree, inspect all 10 core classes of formulas, and drill cross-topic questions."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <CourseSynthesisWorkbench onNavigateToWeek={onNavigateToWeek} />
                </EditorialSection>

                <EditorialSection
                  title="Executive Synthesis Alert: Treating Every Problem Like a Hammer"
                  summary="Why diagnosing before choosing math—and checking second-order side effects—prevents costly errors."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="text-sm text-slate-700 dark:text-slate-300 space-y-2 max-w-3xl leading-relaxed">
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                      <li>
                        <strong>Diagnosing After Selecting the Math:</strong> Applying a simultaneous 2&times;2 matrix when a rival already made an irreversible move—or ignoring hidden pre-deal quality—produces confident, wrong prescriptions.
                      </li>
                      <li>
                        <strong>Stopping Before Second-Order Incentive Checks:</strong> Warranties cure lemons yet create moral hazard; collateral screening excludes asset-poor founders; Grim Trigger fails under noisy demand shocks.
                      </li>
                    </ul>
                  </div>
                </EditorialSection>
              </div>
            </div>
          )}

          {/* WEEKS 0, 1, 2, 3 BEGINNER INTUITION */}
          {selectedWeek.id < 4 && (
            <div className="space-y-6">
              <div className="py-1 space-y-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">{formatClassLabel(selectedWeek.id)} Takeaways</div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                    {selectedWeek.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {selectedWeek.id === 0 && "Traditional optimization asks what price or product is best in isolation. Game theory asks how intelligent competitors will react—and what equilibrium emerges once everyone responds."}
                    {selectedWeek.id === 1 && "When your best decision depends on what someone else decides: learn to define a strategic game, read a payoff matrix, identify best responses and dominant strategies, and test the assumptions behind the Prisoner's Dilemma."}
                    {selectedWeek.id === 2 && "Sequential games teach you to look forward and reason backward. Instead of asking what feels good today, forecast what rivals will rationally choose at the final branch."}
                    {selectedWeek.id === 3 && "In simultaneous moves, a Nash Equilibrium is the resting point where nobody regrets their choice after seeing what rivals picked—otherwise someone deviates to exploit you."}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                  {selectedWeek.id === 0 && (
                    <>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">1. Not a Solo Maze</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Rivals are intelligent agents adapting to your moves rather than fixed background numbers.</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">2. Diagnostic Discipline</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Specify players, strategies, timing, and payoffs before prescribing action.</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">3. Avoid Unforced Blunders</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Spot competitive traps like unwinnable price wars before launching them.</span>
                      </div>
                    </>
                  )}
                  {selectedWeek.id === 1 && (
                    <>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">1. Best Response &amp; Dominance</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Hold the rival&apos;s choice fixed and compare only your own payoffs; if one action wins in every case, it is strictly dominant.</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">2. The Prisoner&apos;s Dilemma</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Individually rational choices can lead both competitors to mutual price cutting (4, 4) instead of mutual maintenance (8, 8).</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">3. Solve vs. Check the Model</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Solving a matrix is easy; defending the payoff ranking and testing assumptions that could reverse it is the real work.</span>
                      </div>
                    </>
                  )}
                  {selectedWeek.id === 2 && (
                    <>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">1. Look Forward, Reason Back</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Solve final decision branches first to prune empty threats.</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">2. First-Mover Advantage</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Moving first wins when preempting scarce capacity or committing visibly.</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">3. Second-Mover Advantage</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Moving second wins when following avoids R&amp;D risk or observes demand first.</span>
                      </div>
                    </>
                  )}
                  {selectedWeek.id === 3 && (
                    <>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">1. Best-Response Analysis</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Underline best replies for each rival move; intersections locate Nash equilibria.</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">2. Pruning Dominated Moves</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Iteratively eliminate strictly inferior options that never pay off.</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-slate-900 dark:text-slate-100 block">3. Coordination Games</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed block">Multiple equilibria rely on focal points and shared expectations.</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="border-t border-stone-200/90 dark:border-slate-800">
                {selectedWeek.id === 0 && (
                  <EditorialSection
                    title="Story: The Price Cut That Broke the Market"
                    summary="Why assuming competitors stand still turns a projected revenue boost into margin collapse."
                    defaultOpen={false}
                    expandSignal={expandSignal}
                  >
                    <p className="text-slate-600 dark:text-slate-400 text-sm max-w-3xl leading-relaxed">
                      An executive notices quarterly sales dipped 5%. A junior analyst recommends cutting price from $10 to $8, forecasting a 25% volume jump and +$50,000 revenue.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="bg-rose-50/40 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-lg p-4 space-y-1.5">
                        <div className="font-semibold text-rose-900 dark:text-rose-200 text-sm">Traditional Solo-Player Blindspot</div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          Treats competitors like passive weather parameters who will sit idle while losing customers.
                        </p>
                      </div>
                      <div className="bg-emerald-50/40 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-lg p-4 space-y-1.5">
                        <div className="font-semibold text-emerald-900 dark:text-emerald-200 text-sm">Game-Theoretic Diagnosis</div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          Predicts the rival cuts to $7.90 within hours—volume stays flat while margins collapse for both firms.
                        </p>
                      </div>
                    </div>
                  </EditorialSection>
                )}

                {selectedWeek.id === 1 && (
                  <>
                    <EditorialSection
                      title="Core Walkthrough: The Simultaneous Pricing Decision"
                      summary="Diagnose the game, read blue/red payoffs, find best responses, and see why both firms end at (4, 4)."
                      meta="Slides 2–10"
                      defaultOpen={true}
                      expandSignal={expandSignal}
                    >
                      <p className="text-slate-600 dark:text-slate-400 text-sm max-w-3xl leading-relaxed">
                        Two competing firms choose prices simultaneously—meaning neither observes the other&apos;s current choice before deciding (not necessarily at the exact same clock time). Compare one player&apos;s payoffs at a time: <strong className="text-blue-700 dark:text-blue-400">blue (first number)</strong> is your payoff; <strong className="text-rose-700 dark:text-rose-400">red (second number)</strong> is your rival&apos;s payoff.
                      </p>

                      <div className="overflow-x-auto max-w-xl">
                        <table className="w-full border-collapse text-xs sm:text-sm font-mono tabular-nums">
                          <thead>
                            <tr className="border-t-2 border-b border-slate-800 dark:border-slate-300">
                              <th className="py-2.5 px-3 text-left font-sans text-slate-500 dark:text-slate-400">You \ Rival</th>
                              <th className="py-2.5 px-4 text-center font-sans font-semibold text-rose-800 dark:text-rose-300">Rival: Maintain</th>
                              <th className="py-2.5 px-4 text-center font-sans font-semibold text-rose-800 dark:text-rose-300">Rival: Cut</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-200/90 dark:divide-slate-800 border-b-2 border-slate-800 dark:border-slate-300">
                            <tr>
                              <th scope="row" className="py-3 px-3 text-left font-sans font-semibold text-blue-800 dark:text-blue-300">You: Maintain</th>
                              <td className="py-3 px-4 text-center">
                                <span className="inline-block px-2.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 ring-1 ring-blue-500/70">
                                  (<span className="text-blue-700 dark:text-blue-400 font-semibold">8</span>, <span className="text-rose-700 dark:text-rose-400 font-semibold">8</span>)
                                </span>
                              </td>
                              <td className="py-3 px-4 text-center">
                                (<span className="text-blue-700 dark:text-blue-400 font-semibold">2</span>, <span className="text-rose-700 dark:text-rose-400 font-extrabold underline">12</span>)
                              </td>
                            </tr>
                            <tr>
                              <th scope="row" className="py-3 px-3 text-left font-sans font-semibold text-blue-800 dark:text-blue-300">You: Cut</th>
                              <td className="py-3 px-4 text-center">
                                (<span className="text-blue-700 dark:text-blue-400 font-extrabold underline">12</span>, <span className="text-rose-700 dark:text-rose-400 font-semibold">2</span>)
                              </td>
                              <td className="py-3 px-4 text-center">
                                <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/45 ring-1 ring-emerald-600/80">
                                  (<span className="text-blue-700 dark:text-blue-400 font-extrabold underline">4</span>, <span className="text-rose-700 dark:text-rose-400 font-extrabold underline">4</span>)
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 space-y-1.5">
                          <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Individual Incentives (Strictly Dominant Cut)</div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            If Rival maintains, Cut gives <strong className="text-blue-700 dark:text-blue-400">12 &gt; 8</strong>. If Rival cuts, Cut gives <strong className="text-blue-700 dark:text-blue-400">4 &gt; 2</strong>. Cut is strictly dominant for both firms, so both cut and land at <strong>(4, 4)</strong> without needing to guess the rival&apos;s move.
                          </p>
                        </div>
                        <div className="bg-amber-50/50 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 rounded-lg p-4 space-y-1.5">
                          <div className="font-semibold text-amber-900 dark:text-amber-200 text-sm">Collective Performance (The Prisoner&apos;s Dilemma)</div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            Both firms would earn <strong>(8, 8)</strong> under mutual price maintenance, yet individual self-interest pulls both to <strong>(4, 4)</strong>. Individually rational choices need not produce the best collective outcome.
                          </p>
                        </div>
                      </div>
                    </EditorialSection>

                    <EditorialSection
                      title="Class Applications: Vouchers, AI Hardware &amp; Airline Baggage"
                      summary="Practice constructing payoff rankings in words first, then checking whether the Prisoner's-Dilemma label is justified."
                      meta="Slides 11–16"
                      defaultOpen={false}
                      expandSignal={expandSignal}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 space-y-1.5">
                          <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">1. Food-Delivery Vouchers</div>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            Two platforms decide whether to offer costly weekend vouchers. A unilateral voucher attracts orders, while matching vouchers shrink margins for both.
                          </p>
                        </div>
                        <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 space-y-1.5">
                          <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">2. AI-Hardware Investment</div>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            Two firms decide whether to invest heavily in AI hardware. Test which assumption makes this similar to—or different from—weekend vouchers.
                          </p>
                        </div>
                        <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 space-y-1.5">
                          <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">3. Airline Baggage Policy</div>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            Symmetric low-cost carriers may face a Prisoner&apos;s Dilemma, while a premium airline that differentiates via included bags can face asymmetric best responses.
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 pt-1">
                        <strong>Managerial Lesson:</strong> Solving a matrix is often easy. Constructing and defending the payoff ranking—and naming one assumption that could reverse it—is the demanding part.
                      </p>
                    </EditorialSection>

                    <EditorialSection
                      title="Optional Supplementary Notes: Dominance Types, Payoff Origins &amp; Sensitivity"
                      summary="Mirrors the 7 optional Appendix slides excluded from the main 18-slide count."
                      meta="Appendix S1–S7"
                      defaultOpen={false}
                      expandSignal={expandSignal}
                    >
                      <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="p-3.5 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-800/50 space-y-1">
                            <div className="font-semibold text-slate-900 dark:text-slate-100">Strict Dominance</div>
                            <p>A beats B against <em>every</em> rival choice.</p>
                          </div>
                          <div className="p-3.5 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-800/50 space-y-1">
                            <div className="font-semibold text-slate-900 dark:text-slate-100">Weak Dominance</div>
                            <p>A is never worse than B and strictly better against at least one rival choice.</p>
                          </div>
                          <div className="p-3.5 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-800/50 space-y-1">
                            <div className="font-semibold text-slate-900 dark:text-slate-100">No Dominance</div>
                            <p>A wins against one rival choice while B wins against another.</p>
                          </div>
                        </div>

                        <p className="leading-relaxed">
                          <strong>Where do 12, 8, 4, and 2 come from?</strong> They are illustrative profit indices built around the mutual-maintenance benchmark (<strong>8</strong>): unilateral cutting adds a customer-capture gain of +4 (<strong>12</strong>), mutual cutting erodes margins by −4 (<strong>4</strong>), and maintaining while a rival cuts loses demand by −6 (<strong>2</strong>). Any changed assumption—weak customer response, capacity constraints, severe brand damage, or strong customer loyalty—can alter this ordering and reverse the recommendation.
                        </p>
                      </div>
                    </EditorialSection>
                  </>
                )}

                {selectedWeek.id === 2 && (
                  <EditorialSection
                    title="Story &amp; Interactive Tree: The Acquisition Bluff"
                    summary="Use backward induction to separate hollow walk-away threats from credible subgame choices."
                    defaultOpen={false}
                    expandSignal={expandSignal}
                  >
                    <p className="text-slate-600 dark:text-slate-400 text-sm max-w-3xl leading-relaxed">
                      A tech giant offers a startup founder $5M. The founder demands $8M and threatens to walk away and compete—until you inspect the final node.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="bg-blue-50/40 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 rounded-lg p-4 space-y-1.5">
                        <div className="font-semibold text-blue-900 dark:text-blue-200 text-sm">At the Final Node</div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          With 3 months of runway, walking away pays $0 while accepting $5M pays $5M. Standing firm calls the bluff.
                        </p>
                      </div>
                      <div className="bg-emerald-50/40 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-lg p-4 space-y-1.5">
                        <div className="font-semibold text-emerald-900 dark:text-emerald-200 text-sm">Subgame Perfect Lesson</div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          Evaluate what choices remain when the final decision is on the table, not what was bluffed earlier.
                        </p>
                      </div>
                    </div>
                    <div className="pt-2">
                      <GameTreeDiagram initialPresetId="acquisition_bluff" />
                    </div>
                  </EditorialSection>
                )}

                {selectedWeek.id === 3 && (
                  <EditorialSection
                    title="Story &amp; Interactive Matrix: The Secret Fall Product Keynote"
                    summary="Find pure Nash equilibria via best-response intersections and practice IESDS pruning."
                    defaultOpen={false}
                    expandSignal={expandSignal}
                  >
                    <p className="text-slate-600 dark:text-slate-400 text-sm max-w-3xl leading-relaxed">
                      Alpha and Beta must pick September or October for their annual launch event simultaneously. Avoiding date collisions yields $80M vs. splitting $40M.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 space-y-1.5">
                        <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Best-Response Underline</div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          Both (September, October) and (October, September) align best responses so neither firm wishes to switch alone.
                        </p>
                      </div>
                      <div className="bg-purple-50/40 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900/60 rounded-lg p-4 space-y-1.5">
                        <div className="font-semibold text-purple-900 dark:text-purple-200 text-sm">Resting State of Strategy</div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          Once a Nash equilibrium is reached, nobody regrets their choice unless payoffs change.
                        </p>
                      </div>
                    </div>
                    <div className="pt-2">
                      <DominanceSolvableMatrix initialPresetId="classic_3x3" />
                    </div>
                  </EditorialSection>
                )}

                <EditorialSection
                  title={`Key Mental Models for ${formatClassLabel(selectedWeek.id)}`}
                  summary="Core concepts covered in this foundational module."
                  defaultOpen={false}
                  expandSignal={expandSignal}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {selectedWeek.coreConcepts.map((concept, idx) => (
                      <div key={idx} className="p-3.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1">
                        <div className="font-semibold text-slate-900 dark:text-slate-100">{concept}</div>
                        <p className="text-slate-600 dark:text-slate-400">
                          A foundational concept in strategic decision-making and business game theory.
                        </p>
                      </div>
                    ))}
                  </div>
                </EditorialSection>
              </div>
            </div>
          )}

          {/* BEGINNER SELF-CHECK MINI QUIZ */}
          <div className="border-t border-stone-200/90 dark:border-slate-800">
            <EditorialSection
              title="Beginner Quick Check: Test Your Intuition"
              summary="Instant self-check questions with step-by-step explanations."
              defaultOpen={false}
              expandSignal={expandSignal}
            >

            {selectedWeek.id === 7 && (
              <div className="space-y-4 text-xs">
                {/* Question 1 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: In a second-price sealed-bid (Vickrey) private-value auction, you value an asset at $100. Why does submitting a truthful bid of exactly $100 weakly dominate submitting an underbid such as $80?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "An underbid never lowers what you pay when you win (since you pay the rival's bid), but risks losing the item whenever the highest competitor bids between $80 and $100 where winning would have yielded positive surplus.",
                      "Because underbidding triggers an automatic fine from the auctioneer.",
                      "Because in a second-price auction, the winner is forced to pay their own submitted bid.",
                      "Underbidding is actually optimal whenever there are more than two bidders."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In a second-price auction, your bid determines whether you win, while the rival's bid determines what you pay. Lowering your bid from $100 to $80 does not reduce your price if you win (you still pay the rival's bid r). However, if the highest rival bid r is between $80 and $100, bidding $80 causes you to lose an asset that would have yielded positive surplus ($100 - r &gt; 0)!
                    </div>
                  )}
                </div>

                {/* Question 2 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q2: In a first-price sealed-bid auction with 4 symmetric, risk-neutral bidders whose private values are uniformly distributed over [0, $120], your private valuation is $100. What is your optimal equilibrium bid, and what trade-off does it solve?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Bid $75; it maximizes expected profit by balancing the probability of winning against the profit margin conditional on winning, following b*(v) = [(n-1)/n] · v = (3/4) · $100.",
                      "Bid $100; bidding true value is always optimal in any sealed-bid auction format.",
                      "Bid $50; with 4 bidders, you should always shade your bid by half.",
                      "Bid $120; bidding the maximum valuation guarantees winning at minimal cost."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q2"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q2"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In a first-price auction, the winner pays their own bid. Bidding your true value ($100) gives zero surplus upon winning. The optimal equilibrium bid for n symmetric risk-neutral bidders with uniform values is b*(v) = [(n-1)/n] · v = [(4-1)/4] · $100 = (3/4) · $100 = $75. This peak balances the win probability (75/120)³ with the margin ($100 - $75 = $25).
                    </div>
                  )}
                </div>

                {/* Question 3 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q3: Under what set of benchmark economic conditions do the four canonical auction formats (First-Price, Second-Price, English, Dutch) generate the exact same expected seller revenue?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Risk-neutral bidders, symmetric competitors, independent private values (IPV), and efficient allocation to the highest-valuing bidder.",
                      "Risk-averse bidders, common values, unlimited reserve prices, and secret side-deals.",
                      "Monopoly sellers, complete information about competitor values, and English auction rules only.",
                      "Revenue equivalence only holds when there are exactly two bidders and all bids are public."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q3"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q3"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! The Revenue Equivalence Theorem (Vickrey 1961, Riley & Samuelson 1981) proves that all four canonical formats generate identical expected seller revenue if bidders are risk neutral, symmetric, have independent private values (IPV), and the item is allocated efficiently to the highest-valuation bidder. If bidders are risk averse, First-Price yields strictly higher revenue!
                    </div>
                  )}
                </div>

                {/* Question 4 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q4: In an auction for an offshore commercial extraction license whose true underlying market value is identical for all bidders, each firm receives a noisy geological estimate. Why is winning this auction dangerous if bidders bid naively based on their unconditional estimates?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Winning reveals that your private estimate was the highest and most optimistic among all competitors; without downward bid shading, the winner systematically overpays relative to true asset value.",
                      "Winning forces the firm to share all proprietary geological data with the government.",
                      "The second-place bidder can legally sue the winner to confiscate the license.",
                      "Extraction licenses automatically lose 50% of their market value the moment they are sold."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q4"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q4"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! The Winner's Curse: In common-value settings, winning is informative. The fact that you won implies every competitor received a lower estimate. If you bid based on your unconditional estimate E[V|s_i], you suffer from adverse selection because E[V | s_i = max_j s_j] &lt; E[V | s_i]. Rational bidding requires conditioning your bid on the event of winning and shading down to prevent post-award losses.
                    </div>
                  )}
                </div>

                {/* Question 5 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q5: An enterprise procurement department solicits bids for critical mission software. Rather than awarding the contract solely to the lowest price bidder, the chief procurement officer uses an announced formula: Total Score = 60% · Price Score + 40% · Quality/Reliability Score. Why is this multi-attribute mechanism superior to a pure lowest-price reverse auction?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Awarding purely on lowest price invites aggressive underbidding by financially fragile suppliers who may default, delay delivery, or compromise technical quality; multi-attribute scoring aligns price competition with delivery reliability.",
                      "Two-dimensional scoring is legally mandated by the World Trade Organization for all purchases above $10,000.",
                      "It guarantees that the highest-priced supplier always wins the contract.",
                      "It completely eliminates the need to evaluate supplier technical credentials."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q5"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In enterprise reverse auctions, price is not the only dimension of contract performance. A low bid is valuable only if the supplier possesses the operational capability to deliver the stated specification. Formulaic multi-attribute scoring evaluates price alongside verifiable quality, technical competence, and financial stability to avoid contractor default.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 8 && (
              <div className="space-y-4 text-xs">
                {/* Question 1: Cartels */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: A cartel of three contractors secretly agrees to coordinate bids on a $50M infrastructure project. Why does an open ascending auction protect the cartel, while a First-Price Sealed-Bid (FPSB) auction destroys it?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "In an open auction, any defection is visible immediately, allowing instant counter-bidding that destroys the cheater's profit; in a sealed-bid auction, bids are confidential until opened, giving each member an irresistible incentive to secretly overbid and steal the contract.",
                      "Open ascending auctions are monitored by government auditors, whereas sealed-bid auctions are not subject to antitrust laws.",
                      "Because sealed-bid auctions prohibit contractors from submitting bids that end in non-zero digits.",
                      "Because open ascending auctions mathematically guarantee equal profits to all participating companies."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In an open ascending auction, monitoring is instantaneous. If a cartel partner defects, the designated winner sees it on the board and immediately bids up to valuation, wiping out the defector&apos;s gains. In FPSB, bids are submitted in confidential envelopes. A member who secretly bids slightly higher wins the contract immediately upon opening, leaving partners with no chance to retaliate retroactively.
                    </div>
                  )}
                </div>

                {/* Question 2: Reserve Price */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q2: In a private-value auction where buyer valuations are uniformly distributed between $0 and $100,000, and the seller&apos;s valuation of keeping the unsold asset is $0, what is the seller&apos;s revenue-maximizing reserve price (r*)?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "r* = $50,000; setting r* = (V_max + v_0)/2 maximizes expected revenue by balancing price extraction against unsold inventory risk, independent of bidder count.",
                      "r* = $0; setting any positive reserve price risks leaving the item unsold and is always suboptimal when seller cost is $0.",
                      "r* = $100,000; the seller should only sell if a bidder pays the maximum possible valuation.",
                      "r* = $25,000; the reserve price should always be set at one-fourth of the maximum valuation."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q2"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q2"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Under Myerson&apos;s optimal auction framework, expected revenue E[R(r)] = r · (1 - r/V_max). Differentiating with respect to r gives dE/dr = 1 - 2r/V_max = 0, which yields r* = V_max / 2 = $50,000. Even though a positive reserve creates a positive risk of no sale, the revenue gain on successful transactions outweighs that cost.
                    </div>
                  )}
                </div>

                {/* Question 3: GSP Search Ads */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q3: In a Generalized Second Price (GSP) keyword search ad auction, Slot 1 generates 200 clicks/hr and Slot 2 generates 120 clicks/hr. Firm A values clicks at $10, Firm B bids $8, and Firm C bids $4. Why is truthful bidding (b_A = $10) NOT a dominant strategy for Firm A?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Bidding $10 wins Slot 1 and yields profit (200)·($10 - $8) = $400/hr; shading bid to $7 wins Slot 2 and yields profit (120)·($10 - $4) = $720/hr, proving that conceding top position can be strictly more profitable.",
                      "Because search engines penalize advertisers who submit integer dollar bids.",
                      "Because under GSP rules, the advertiser with the highest bid is forced to pay for all impressions across the entire internet.",
                      "Truthful bidding is actually always a dominant strategy in all second-price auction variants."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q3"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q3"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In single-item Vickrey auctions, your bid only determines whether you win. In multi-slot position auctions, your bid determines WHICH slot you receive. If Slot 2 offers a sufficiently steep per-click discount relative to its click volume reduction, intentionally shading below rival B yields $720/hr vs $400/hr, breaking truthful dominance.
                    </div>
                  )}
                </div>

                {/* Question 4: Milgrom-Weber Linkage */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q4: In common-value auctions (such as oil exploration or spectrum licenses), what does the Milgrom-Weber Linkage Principle demonstrate regarding auction formats?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Open ascending auctions yield higher expected seller revenue than sealed-bid auctions because observing competitor dropouts reveals information that mitigates the Winner&apos;s Curse, allowing bidders to bid more aggressively.",
                      "First-price sealed-bid auctions always yield higher seller revenue regardless of valuation structure.",
                      "Information revelation always causes bidders to collude and pay zero to the seller.",
                      "The Winner&apos;s Curse only occurs when there is exactly one bidder in the auction."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q4"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q4"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! The Linkage Principle states that the more information revealed during the bidding process, the higher the seller&apos;s expected revenue. In open English auctions, dropouts dynamically aggregate rivals&apos; private signals, comforting remaining bidders that their high estimates are not completely baseless, allowing them to shade less defensively.
                    </div>
                  )}
                </div>

                {/* Question 5: Spectrum SMRA */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q5: Why do governments utilize Simultaneous Multi-Round Ascending (SMRA) auctions rather than sequential single-item auctions to sell radio spectrum?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because spectrum bands have geographic complementarities; sequential auctions create 'exposure risk' where a firm wins one region at a high price but loses adjacent regions, leaving it with stranded network assets.",
                      "Because SMRA auctions can be completed in less than 30 seconds via high-frequency algorithms.",
                      "Because sequential auctions are mathematically incompatible with digital telecommunications.",
                      "Because SMRA forces all bidding firms to charge identical consumer prices for mobile phone service."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q5"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Complementary goods (like adjacent spectrum licenses where Region A + Region B together are worth more than individual pieces) create exposure risk in sequential auctions. SMRA keeps all licenses open simultaneously across multiple rounds, giving carriers the visibility to assemble viable regional networks without the danger of stranded capital.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 9 && (
              <div className="space-y-4 text-xs">
                {/* Question 1: Nash Bargaining */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: Two firms negotiate a joint venture generating $100M in cooperative surplus (F = $100M). Firm A&apos;s disagreement payoff is d₁ = $20M and Firm B&apos;s is d₂ = $10M. Under the symmetric Nash Bargaining Solution (equal weights α = 0.5), what is the division of surplus, and what occurs if Firm A improves its fallback option to d₁ = $30M?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Originally Firm A receives $55M and Firm B receives $45M; when d₁ rises to $30M, Firm A receives $60M and Firm B receives $40M, transferring $5M directly from Firm B to Firm A.",
                      "Both firms always split the $100M pie 50-50 ($50M each) because outside options are irrelevant once negotiation begins.",
                      "Firm A receives $20M and Firm B receives $10M, while the remaining $70M is lost to friction.",
                      "Firm A receives $70M and Firm B receives $30M because Firm A's fallback is twice as large."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! The symmetric Nash Bargaining Solution splits the net surplus [F - (d₁ + d₂)] equally: x₁* = d₁ + [F - d₁ - d₂]/2. Initially, net surplus is $100M - $30M = $70M ($35M each), giving Firm A $20M + $35M = $55M and Firm B $10M + $35M = $45M. When d₁ rises to $30M, net surplus becomes $60M ($30M each). Firm A now gets $30M + $30M = $60M and Firm B gets $10M + $30M = $40M. Improving your BATNA transfers value dollar-for-dollar from your counterpart&apos;s baseline.
                    </div>
                  )}
                </div>

                {/* Question 2: Finite Alternating Offers */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q2: In a 2-round bargaining game over $100M with discount factor δ = 0.80, Player 1 proposes in Round 1. If rejected, Player 2 makes a take-it-or-leave-it offer in Round 2. What proposal does Player 1 make in Round 1, and what is the outcome?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Player 1 offers Player 2 $80M and keeps $20M in Round 1; Player 2 accepts immediately because $80M today matches the present value of waiting for Round 2 ($100M × 0.80).",
                      "Player 1 offers $0 and keeps $100M; Player 2 accepts because something is better than nothing.",
                      "Player 1 offers $50M, but Player 2 rejects to capture the entire pie in Round 2.",
                      "Negotiations always break down in Round 1 and proceed to Round 2 where both receive $0."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q2"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q2"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! By backward induction, in Round 2 Player 2 holds terminal proposal power and demands all $100M. In Round 1, Player 2 discounts that future $100M to δ · $100M = $80M. Player 1 must offer Player 2 at least $80M to induce acceptance. Player 1 keeps the remaining $20M, and agreement is reached in Round 1 without delay.
                    </div>
                  )}
                </div>

                {/* Question 3: Rubinstein Asymmetric Patience */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q3: A fintech startup with 3 months of cash runway (δ₁ = 0.50) negotiates a strategic $100M partnership with a commercial bank (δ₂ = 0.95) under infinite-horizon alternating offers. If the startup proposes first, what share does it capture under x₁* = (1 - δ₂) / (1 - δ₁ · δ₂)?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "The startup captures approximately 9.52% ($9.52M), while the bank extracts 90.48% ($90.48M); extreme impatience severely erodes bargaining power because delay is far more costly for the startup.",
                      "The startup captures 50% ($50M) because the first proposal always equalizes payoffs.",
                      "The startup captures 95% ($95M) because the first proposer extracts the counterparty's discount factor.",
                      "Negotiations continue forever with no deal ever being signed."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q3"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q3"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Evaluating Rubinstein&apos;s formula: x₁* = (1 - 0.95) / [1 - (0.50 × 0.95)] = 0.05 / 0.525 ≈ 9.52%. Even with the first-mover advantage, the startup&apos;s severe impatience allows the bank to credibly wait and demand over 90% of the joint value.
                    </div>
                  )}
                </div>

                {/* Question 4: Frictionless Limit */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q4: In Rubinstein alternating offers with symmetric discount factor δ, the first proposer gets x₁* = 1 / (1 + δ). What happens as the time interval between offer rounds approaches zero (δ → 1)?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "The first-mover advantage vanishes and both shares converge exactly to 50–50 (x₁* → 0.5, x₂* → 0.5), micro-founding Nash's axiomatic 50–50 split as the dynamic limit of frictionless bargaining.",
                      "The first proposer captures 100% of the pie because rapid offers eliminate the responder's reaction window.",
                      "Both parties get 0% because instantaneous counteroffers cause an infinite loop.",
                      "The responder captures 100% of the pie because later movers always hold superior information."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q4"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q4"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! When &delta; &lt; 1, 1/(1+&delta;) &gt; &delta;/(1+&delta;), giving the first mover a premium. But as delay between rounds shrinks to zero (&delta; &rarr; 1), lim(&delta; &rarr; 1) 1/(1+&delta;) = 1/2 = 50%. Rubinstein proved that Nash&apos;s static 50–50 axiomatic split is the natural equilibrium of frictionless alternating bargaining!
                    </div>
                  )}
                </div>

                {/* Question 5: Package Trades */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q5: Why does restructuring a deadlocked negotiation over a single price into a multi-attribute package deal (exclusivity, payment milestones, support warranties) resolve an impasse?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "By trading terms where parties have asymmetric valuation tradeoffs (giving high-value, low-cost concessions to each side), the total cooperative surplus expands, creating a positive ZOPA where both sides gain.",
                      "Because multi-issue contracts legally force the buyer to accept the seller's original asking price.",
                      "Because adding contract pages exhausts the counterparty's legal team into giving up.",
                      "Because package bundling guarantees that price becomes completely free for both parties."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q5"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Single-issue price bargaining is strictly zero-sum: any dollar gained by one is lost by the other. Multi-issue packages exploit differences in priorities—trading a term the seller values highly at low cost to the buyer (e.g. upfront milestone cash) for a term the buyer values highly at low cost to the seller (e.g. territory exclusivity)—expanding the total pie F and transforming a negative ZOPA into a win-win contract.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 10 && (
              <div className="space-y-4 text-xs">
                {/* Question 1: Lemons Unraveling */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: In a used smartphone market, 50% of devices are High Quality (worth HK$10,000 to buyers) and 50% are Low Quality (worth HK$2,000). High-quality sellers will not sell below HK$7,500, while low-quality sellers accept anything above HK$1,500. If buyers offer the initial pool average (HK$6,000), what equilibrium price emerges?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "HK$2,000 — high-quality sellers exit because HK$6,000 < HK$7,500, leaving only low-quality phones so buyers lower their bid to HK$2,000.",
                      "HK$6,000 — half of buyers are happy to overpay on average, keeping high-quality sellers in the market.",
                      "HK$7,500 — buyers automatically match the minimum price needed by high-quality sellers.",
                      "HK$10,000 — high-quality sellers raise prices until buyers believe every device is flawless."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! At the 50/50 pool expected value E[V] = 0.5(HK$10,000) + 0.5(HK$2,000) = HK$6,000, high-quality owners stay out since HK$6,000 &lt; HK$7,500. Once only HK$2,000 phones remain, rational buyers update their valuation and bid HK$2,000.
                    </div>
                  )}
                </div>

                {/* Question 2: Timing Diagnosis */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q2: A health insurer discovers that applicants who already know they have high medical risk disproportionately buy the most comprehensive policy, while existing policyholders later start skipping preventive checkups because insurance covers bills. Which pairing correctly classifies these two problems?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "High-risk applicants self-selecting before signing is Adverse Selection (ex-ante hidden type); insured customers skipping checkups after signing is Moral Hazard (ex-post hidden action).",
                      "Both are Moral Hazard because customers are maximizing their own utility.",
                      "High-risk applicants signing up is Moral Hazard; skipping checkups afterward is Adverse Selection.",
                      "Both are Signalling failures because policyholders refuse to publish their medical records."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q2"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q2"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Timing is the decisive diagnostic rule: hidden private information <em>before</em> the agreement (hidden type/risk) is Adverse Selection, whereas hidden behavior <em>after</em> the agreement (hidden effort/care) is Moral Hazard.
                    </div>
                  )}
                </div>

                {/* Question 3: Credible Warranty Signalling */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q3: An electronics brand has cut its defect rate to 5%, whereas low-grade imitators suffer a 40% defect rate. Each replacement costs HK$4,000. Why does offering a 2-year free replacement warranty persuade skeptical buyers even without needing complex probability updates?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because expected warranty cost is HK$200 per unit for the 5%-defect brand versus HK$1,600 per unit for the 40%-defect imitator—8× higher—making mimicking unprofitable for low-quality sellers.",
                      "Because a warranty is legally prohibited for low-quality firms unless they pay a government fee.",
                      "Because buyers assume any company that spends more on marketing always builds better hardware.",
                      "Because warranties double the retail price of phones even when defects are zero."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q3"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q3"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Under the single-crossing (differential cost) condition, expected replacement cost is c<sub>H</sub> = 0.05 &times; HK$4,000 = HK$200 versus c<sub>L</sub> = 0.40 &times; HK$4,000 = HK$1,600. A low-quality imitator cannot profitably mimic the warranty if the high-quality price premium lies between HK$200 and HK$1,600.
                    </div>
                  )}
                </div>

                {/* Question 4: Screening & Unintended Consequences */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q4: A bank cannot tell safe borrowers from risky borrowers, so it offers Contract A (low interest rate, high collateral) and Contract B (high interest rate, low collateral). Safe borrowers rarely default, while risky borrowers expect to lose pledged collateral often. What is a major unintended side effect of relying heavily on collateral screening?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Creditworthy but asset-poor borrowers who lack pledgeable wealth may be forced into the high-interest contract or excluded from financing altogether.",
                      "Safe borrowers will deliberately default so the bank takes their high collateral.",
                      "Risky borrowers will earn higher profits than safe borrowers under Contract A.",
                      "Screening guarantees zero credit losses across every macroeconomic downturn."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q4"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q4"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Collateral separates types when safe borrowers are wealthy, because safe borrowers rarely forfeit collateral. However, asset-poor safe borrowers violate the wealth feasibility constraint and cannot post high collateral, causing credit rationing or mispricing.
                    </div>
                  )}
                </div>

                {/* Question 5: Monitoring Inputs vs Rewarding Outputs */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q5: A logistics firm wants to curb driver shirking (moral hazard) after contracts are signed. Instead of auditing daily driving logs (monitoring inputs), management switches to bonuses tied strictly to parcels delivered per hour (rewarding outputs). Which unintended distortion is most likely to appear?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Drivers may game the measured metric—rushing deliveries, driving unsafely, or neglecting unmeasured vehicle maintenance and customer care.",
                      "Supervision costs immediately rise to 100% of revenue because output pay requires constant ride-alongs.",
                      "Drivers become indifferent between high and low bonuses and stop delivering parcels.",
                      "External traffic and weather noise stop affecting measured output completely."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q5"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Rewarding narrow outputs economizes on direct monitoring costs, but introduces two risks: external noise (traffic/weather luck shifts risk onto risk-averse workers) and multitask distortion—workers optimize the rewarded metric while neglecting unmeasured dimensions like safety and quality.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 11 && (
              <div className="space-y-4 text-xs">
                {/* Question 1: Commitment + Backward Induction */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1 (C3 + C6 Synthesis): A dominant regional airline publicly vows to &quot;cut fares 60% and flood flights&quot; if a discount carrier enters, yet has not leased extra aircraft, signed non-refundable gate slots, or restructured union costs. Why does the discount carrier still enter?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because without a prior, observable, costly-to-reverse commitment (K), backward induction shows accommodation remains more profitable after entry—making the verbal warning non-credible cheap talk.",
                      "Because entrant airlines only look at simultaneous 2x2 matrices rather than sequential game trees.",
                      "Because mixed-strategy randomization requires the entrant to enter 50% of cities automatically.",
                      "Because Vickrey auction rules prohibit incumbents from adjusting ticket prices."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w11-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w11-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w11-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Combining Class 3 (backward induction) and Class 6 (strategic moves): an incumbent threat only deters entry when an irreversible upfront action alters future subgame payoffs so fighting becomes strictly better than accommodating after entry occurs.
                    </div>
                  )}
                </div>

                {/* Question 2: Repeated Games + Noise */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q2 (C2 + C7 Synthesis): Two parcel-delivery rivals interact monthly over an indefinite horizon (&delta; = 0.85) with public list prices but noisy fuel-surcharge adjustments. Why is an unforgiving Grim Trigger rule risky compared to bounded punishment or calibrated forgiveness?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Under noisy monitoring, even when neither firm cheats intentionally, a random surcharge shock triggers permanent eternal retaliation under Grim Trigger—destroying future cooperative rents unnecessarily.",
                      "Grim Trigger is mathematically invalid whenever the discount factor &delta; exceeds 0.50.",
                      "Repeated games always unravel to mutual defection by backward induction even without any fixed end date.",
                      "Calibrated forgiveness guarantees a monopolistic price above marginal cost in one-shot Bertrand games."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w11-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w11-q2"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w11-q2"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In deterministic environments, Grim Trigger offers maximum deterrence; in noisy corporate markets, irreversible eternal punishment turns accidental shocks or misread rebates into permanent margin-destroying price wars.
                    </div>
                  )}
                </div>

                {/* Question 3: Common Value Winner's Curse + Open Format Linkage */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q3 (C8 + C9 Synthesis): A sovereign seller auctions offshore drilling leases whose true reserve value is uncertain and identical for all bidders (common value), and suspects bidders may try to form a bidding ring. What core tradeoff separates Open Ascending vs. Sealed First-Price formats here?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Open ascending formats reveal dropout signals that soften the Winner's Curse (Linkage Principle) but make it easy for cartels to spot and punish defectors; sealed First-Price formats destabilize cartels via secret cheating yet expose naive bidders more severely to the Winner's Curse.",
                      "Sealed First-Price auctions always raise higher expected revenue than English auctions even with symmetric risk-neutral private values.",
                      "Open English auctions force bidders to shade bids strictly below valuation to avoid paying their own bid.",
                      "Reserve prices below seller cost always maximize expected auction revenue in both formats."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w11-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w11-q3"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w11-q3"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Revenue Equivalence breaks whenever common values (information linkage favors open formats) or collusion threats (secret defection breaks rings under sealed FPA) dominate. Rule design depends on diagnosing which friction threatens revenue more.
                    </div>
                  )}
                </div>

                {/* Question 4: Bargaining Patience + Asymmetric Info Signalling */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q4 (C10 + C11 Synthesis): An engineering supplier with strong balance-sheet runway seeks a licensing deal with an impatient buyer, while the buyer suspects the supplier&apos;s hardware components hide a 25% defect risk unless proven otherwise. Which combined move preserves both value capture and quality credibility?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Maintain transparent outside alternatives (high BATNA and &delta;) while offering a verifiable defect warranty with reasonable usage exclusions—creating a costly signal weak imitators cannot afford while capturing the majority of net cooperative surplus.",
                      "Cut the asking price by 50% immediately so the buyer stops worrying about defects.",
                      "Spend millions on generic brand billboards without offering warranties, since all high spending is an equally credible signal.",
                      "Drop the BATNA floor deliberately so the buyer feels invited to split gross surplus 50-50."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w11-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w11-q4"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w11-q4"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In bilateral deals (C10), BATNA and patience govern division of surplus; in hidden-quality settings (C11), only a differential-cost signal (warranty + abuse guardrails) prevents a lemons discount without destroying value.
                    </div>
                  )}
                </div>

                {/* Question 5: Monitoring + Mixed Inspection + Unintended Effects */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q5 (C5 + C11 Synthesis): An operations VP wants warehouse compliance verified at low audit cost, yet random inspections follow a predictable every-Friday schedule, and bonuses depend solely on packages scanned per shift. What two failures emerge simultaneously?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Predictable inspections are gamed with zero compliance Monday–Thursday (Class 5 cyclic exploitation), while narrow scan-volume bonuses trigger package mishandling and neglected safety checks (Class 11 multitasking moral hazard).",
                      "Friday inspections force workers to bid above private valuation under Vickrey dominance.",
                      "Fixed scan bonuses eliminate all output noise and create a symmetric Prisoner's Dilemma among auditors.",
                      "Both problems convert simultaneously into an ex-ante lemons unraveling pool."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w11-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w11-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w11-q5"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Combine mixed-strategy unpredictability (Class 5 Indifference inspection probabilities) with multi-dimensional quality audits or balanced scorecards (Class 11 Principal-Agent safeguards) so workers neither schedule compliance solely on Fridays nor sabotage unmeasured quality.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 6 && (
              <div className="space-y-4 text-xs">
                {/* Question 1 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: Why does a known, publicly agreed contract termination date (Period T) cause cooperation to unravel through backward induction?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because firms run out of capital after T periods of discounting.",
                      "Because in the final period T there is no future tomorrow to punish cheating, so both defect; anticipating this, both defect at T-1, cascading all the way to Round 1.",
                      "Because antitrust agencies only enforce collusion laws during the final period.",
                      "Because the discount factor becomes mathematically negative at Period T."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! In period T, no future punishment is possible, so discounting is dominant. At T-1, maintaining today cannot protect tomorrow, so both discount. Backward induction cascades all the way to period 1. Sustainable cooperation requires an indefinite horizon without a known final period!
                    </div>
                  )}
                </div>

                {/* Question 2 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q2: In a repeated duopoly pricing game (Cooperation Reward R = 4, Temptation T = 5, Price War Punishment P = 2), what is the minimum discount factor δ* needed to sustain cooperation under Grim Trigger?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "δ ≥ 0.75 (high patience required)",
                      "δ ≥ 1/3 ≈ 0.333 (patience must exceed 33.3%)",
                      "δ ≥ 0.50 (exact 50/50 balance)",
                      "δ ≥ 0.10 (very minimal patience needed)"
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q2"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q2"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! Using the general formula δ* = (T - R) / (T - P) = (5 - 4) / (5 - 2) = 1/3. As long as δ ≥ 1/3, the ongoing future loss from price wars (4 - 2 = 2 per period forever) heavily outweighs the one-period windfall gain from cheating (5 - 4 = 1).
                    </div>
                  )}
                </div>

                {/* Question 3 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q3: In a repeated Prisoner's Dilemma with exact Tit-for-Tat enforcement, what happens after Player 1 unilaterally defects in round 1 against a Tit-for-Tat rival?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "The rival immediately surrenders, giving Player 1 maximum payoff T forever.",
                      "Play alternates between (Discount, Maintain) and (Maintain, Discount), giving Player 1 payoff stream 5, 1, 5, 1... with V_D^(TFT) = (5 + δ)/(1 - δ²).",
                      "Both players permanently receive the mutual punishment payoff P = 2.",
                      "The game immediately ends because Tit-for-Tat cannot handle deviations."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q3"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q3"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! Because Tit-for-Tat mirrors the rival's previous action, a unilateral defection creates an alternating cycle: in odd periods Player 1 gets T = 5 (D, M), in even periods Player 1 gets S = 1 (M, D). The present value is V_D^(TFT) = (T + δS)/(1 - δ²), yielding cooperation condition δ ≥ (T - R)/(R - S) = 1/3.
                    </div>
                  )}
                </div>

                {/* Question 4 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q4: In an asymmetric repeated partnership where Player 1 has discount threshold δ₁* = 0.35 and Player 2 has δ₂* = 0.55, what is the binding requirement for mutual cooperation?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "δ ≥ min(0.35, 0.55) = 0.35 because the more eager player leads.",
                      "δ ≥ average(0.35, 0.55) = 0.45.",
                      "δ ≥ max(δ₁*, δ₂*) = 0.55; both players' conditions must hold, so Player 2 is the 'weakest link'.",
                      "Cooperation is impossible whenever thresholds are unequal."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q4"] === oIdx
                            ? oIdx === 2
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q4"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>C</strong>! Because either partner can unilaterally cheat, tacit cooperation requires that neither firm finds cheating profitable. Hence δ ≥ max(δ₁*, δ₂*) = 0.55. The player with higher temptation or lower punishment is the 'weakest link' requiring greater market patience.
                    </div>
                  )}
                </div>

                {/* Question 5 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q5: Why is the Grim Trigger strategy dangerously fragile in real business markets with monitoring noise and demand volatility?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because Grim Trigger has zero tolerance: an innocent macroeconomic demand slump can be mistaken for cheating, triggering permanent price wars that can never be recovered.",
                      "Because Grim Trigger is too lenient and never punishes competitors.",
                      "Because Grim Trigger requires solving complex differential equations during each transaction.",
                      "Because competitors are legally forbidden from retaliating more than once."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q5"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In real markets, firms observe outcomes (e.g. drop in orders) with noise. Under Grim Trigger, a single false alarm or recession causes irreversible permanent collapse of cooperation. Real-world alliances use forgiveness conventions, limited-period punishments (Green & Porter), or verified audit mechanisms.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 5 && (
              <div className="space-y-4 text-xs">
                {/* Question 1 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: In the baseline entry game, why does the incumbent accommodate entry even after telling the entrant "we will fight to the death"?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because the incumbent is kind-hearted and prefers sharing.",
                      "Because once entry happens, fighting gives -1 while accommodating gives +2. A rational player picks +2.",
                      "Because the entrant had a legally binding contract.",
                      "Because fighting costs too much in advertising fees only."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w5-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w5-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w5-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! The threat to fight is &ldquo;cheap talk.&rdquo; When the entrant actually enters, the incumbent compares their payoffs at that exact node: <MathTex tex="2 > -1" />. Since <MathTex tex="2" /> is strictly better than <MathTex tex="-1" />, accommodating is self-enforcing, making the prior threat a bluff.
                    </div>
                  )}
                </div>

                {/* Question 2 */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q2: A firm spent $50 million building corporate headquarters last year. Does this historical expenditure act as a credible commitment device to deter market entry?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Yes, because spending $50M proves the firm has deep pockets.",
                      "No, because the $50M is sunk and cancels out of future marginal decisions unless it lowers marginal fighting costs.",
                      "Yes, because competitors will be intimidated by the beautiful building.",
                      "Only if the building has a high resale value on the commercial market."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w5-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w5-q2"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w5-q2"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! The sunk-cost fallacy confuses past money with future credibility. A past expense cancels out of future choices (<MathTex tex="u - 50" /> vs <MathTex tex="v - 50" />). To deter entry, CapEx must lower <em>future marginal costs</em> of production or introduce penalties for quitting.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 4 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: In the coffee promotion duel, why does the coffee chain promote on Wednesday 75% of the time even though Monday has much higher foot traffic?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because Wednesday coffee beans are cheaper to buy from distributors.",
                      "Because the rival heavily defends Monday (60%), leaving Wednesday largely unguarded and easier to harvest.",
                      "Because the chain wants to confuse its own loyal customers.",
                      "Because mixed strategy equilibria always require an exact 50/50 balance."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w4-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w4-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w4-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! This is the great counter-intuition of mixed strategies: because Monday is lucrative, the rival puts their defensive guard there (<MathTex tex="q^* = 60\%" />). Anticipating this heavy guard, you promote more on Wednesday (<MathTex tex="p^* = 75\%" />) to harvest undefended sales!
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 0 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: What is the fundamental difference between an individual decision problem and a strategic game?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Individual decisions always involve numbers, while strategic games never do.",
                      "In a strategic game, the outcome depends on the interacting choices of other intelligent decision-makers who are also strategizing.",
                      "Strategic games can only be played by Fortune 500 CEOs.",
                      "There is no difference; game theory is just normal financial accounting."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w0-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w0-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w0-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! In individual decision analysis (e.g., choosing an umbrella based on rain probability), nature does not care what you do. In game theory, competitors observe, anticipate, and counter your actions.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 1 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: In the classic Prisoner's Dilemma applied to business price competition, why do both firms end up offering heavy discounts?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because discounting is a strictly dominant strategy for each individual firm: regardless of what the competitor does, offering a discount yields a higher personal market share.",
                      "Because neither firm understands basic arithmetic.",
                      "Because consumers legally compel firms to lower prices.",
                      "Because cooperation has the lowest possible total industry profit."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w1-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w1-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w1-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Discounting is dominant: if rival stays high, you steal their customers by discounting; if rival discounts, you must discount to survive. Both firms discount, destroying industry profit.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 2 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: How does Backward Induction help solve sequential games?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "By flipping a coin at the starting node.",
                      "By evaluating the final decision nodes first to determine what players will actually choose at the end, then rolling backward to choose the optimal opening move.",
                      "By assuming all players will always cooperate at every stage.",
                      "By ignoring the rules of the game."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w2-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w2-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w2-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! "Look forward and reason backward." By forecasting the final stage's optimal choices, you can prune non-credible branches and find the Subgame Perfect Equilibrium.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 3 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Q1: What is the formal definition of a Nash Equilibrium?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "A strategy profile where no player has an incentive to unilaterally deviate from their chosen action, given what all other players are doing.",
                      "An outcome where both players receive the maximum possible payoff.",
                      "A situation where everyone flips a coin.",
                      "A state that only exists when players sign a legal contract."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w3-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w3-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200"
                            : "bg-[#F7F5F0]/85 dark:bg-slate-800/60 hover:bg-stone-200/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w3-q1"] && (
                    <div role="status" aria-live="polite" className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs leading-relaxed">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In a Nash Equilibrium, each player's action is a best response to the other players' actions. No player has individual regrets or incentives to change their move alone.
                    </div>
                  )}
                </div>
              </div>
            )}
            </EditorialSection>
          </div>

          <WorkedDerivationPlayer weekId={selectedWeek.id} onNavigateToWeek={onSelectWeek} />
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 2: STEP-BY-STEP MATH & FORMAL GAME PROOFS */}
      {/* ========================================================================= */}
      {learningMode === "formal" && (
        <div className="space-y-6 text-slate-800 dark:text-slate-200 text-sm leading-relaxed animate-fadeIn">
          <WorkedDerivationPlayer weekId={selectedWeek.id} onNavigateToWeek={onSelectWeek} />
          <WeeklyConceptDiagram weekId={selectedWeek.id} />
          {/* WEEK 11 FORMAL DERIVATIONS & COURSE-WIDE MATHEMATICAL MAP */}
          {selectedWeek.id === 11 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Phase I Synthesis (C2–C4): Simultaneous Nash vs. Sequential Subgame Perfection"
                summary="Unifying best-response fixed points, IESDS survival invariance, and backward induction across market matrices and trees."
                meta="Foundations"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-3">
                  <div className="font-semibold text-blue-900 dark:text-blue-200">Equilibrium Criteria Comparison</div>
                  <div className="space-y-2.5 text-slate-800 dark:text-slate-200 leading-relaxed">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">1. Simultaneous Nash:</span>
                      <MathTex tex="u_i(s_i^*, s_{-i}^*) \ge u_i(s_i, s_{-i}^*) \quad \forall i,\; \forall s_i \in S_i" />
                    </div>
                    <div>
                      <span className="font-semibold">2. Subgame Perfect Nash (SPNE):</span>{" "}
                      Restricted strategy profile induces a Nash Equilibrium in every proper subgame, eliminating non-credible threats.
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">3. Oligopoly Ordering:</span>
                      <MathTex tex="P_{\text{Monopoly}} > P_{\text{Cournot}} > P_{\text{Bertrand}} = MC" />
                    </div>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. Phase II Synthesis (C5–C7): Indifference Probabilities, Commitment K &amp; Repeated Patience"
                summary="Comparing one-shot randomization, sequential sunk incentives, and infinite-horizon sustainability thresholds."
                meta="Behavioral Design"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-2.5 text-slate-800 dark:text-slate-200 leading-relaxed">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">1. Mixed Equilibrium (C5):</span>
                    <MathTex tex="\mathbb{E}[u_{\text{rival}}(A \mid p^*)] = \mathbb{E}[u_{\text{rival}}(B \mid p^*)]" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">2. Credible Commitment (C6):</span>
                    <MathTex tex="u_{\text{Fight}}(K) > u_{\text{Accom}}(K) \;\text{ and }\; \pi_{\text{Deter}} - K > \pi_{\text{Accom}}" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">3. Grim Trigger (C7):</span>
                    <MathTex tex="\delta \ge \frac{T - R}{T - P}, \quad \text{asymmetric alliance bounded by } \max(\delta_1^*, \delta_2^*)" />
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="3. Phase III Synthesis (C8–C11): Unified Equations for Auctions, Deals &amp; Hidden Information"
                summary="Connecting Bayesian bidding, Myerson reserves, Rubinstein discount power, and separating IC conditions."
                meta="Mechanism &amp; Contracts"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-2.5 text-slate-800 dark:text-slate-200 leading-relaxed">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">1. IPV Auctions (C8):</span>
                    <MathTex tex="b^*_{\text{SPA}}(v) = v, \quad b^*_{\text{FPA}}(v) = \frac{n-1}{n}v, \quad \mathbb{E}[\text{Rev}] = \frac{n-1}{n+1}V_{\max}" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">2. Reserve &amp; Ad Slots (C9):</span>
                    <MathTex tex="r^* = \frac{V_{\max} + v_0}{2}" />
                    <span>; GSP search ads allow profitable downward shading.</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">3. Bargaining (C10):</span>
                    <MathTex tex="x_1^* = d_1 + \alpha(F - d_1 - d_2), \quad x_1^* = \frac{1-\delta_2}{1-\delta_1\delta_2} \xrightarrow{\delta\to 1} \frac{1}{2}" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">4. Information Separation (C11):</span>
                    <MathTex tex="c_H \le p_H - p_L \le c_L" />
                    <span>conditional on auditing moral-hazard or wealth-exclusion side effects.</span>
                  </div>
                </div>
              </EditorialSection>
            </div>
          )}

          {/* WEEK 10 FORMAL DERIVATIONS */}
          {selectedWeek.id === 10 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Formal Derivation: Adverse Selection &amp; Market Unraveling (Discrete &amp; Continuous)"
                summary="Proves why endogenous seller exit destroys pooling equilibria in both two-type and continuous Uniform[0, 100] markets."
                meta="Akerlof (1970)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2">
                    <div className="font-semibold text-blue-900 dark:text-blue-200">A. Discrete Two-Type Smartphone Market</div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Let fraction <MathTex tex="\lambda = 0.5" /> be High Quality (<MathTex tex="V_H = 10{,}000,\; c_H = 7{,}500" />) and <MathTex tex="1 - \lambda = 0.5" /> be Low Quality (<MathTex tex="V_L = 2{,}000,\; c_L = 1{,}500" />).
                    </p>
                    <div className="p-3 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded text-slate-900 dark:text-slate-100 space-y-1.5">
                      <MathTex display tex="\mathbb{E}[V] = 0.5(10{,}000) + 0.5(2{,}000) = \text{HK\$}6{,}000" />
                      <MathTex display tex="p = 6{,}000 < c_H = 7{,}500 \implies H \text{ exits} \implies p^* = V_L = \text{HK\$}2{,}000" />
                    </div>
                  </div>

                  <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2">
                    <div className="font-semibold text-blue-900 dark:text-blue-200">B. Continuous Quality <MathTex tex="q \sim U[0, 100]" /></div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Buyers value quality at <MathTex tex="V(q) = q" /> while sellers value retaining their unit at <MathTex tex="c(q) = \alpha q" /> (e.g., <MathTex tex="\alpha = 0.8 < 1" />).
                    </p>
                    <div className="p-3 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded text-slate-900 dark:text-slate-100 space-y-1.5">
                      <MathTex display tex="\alpha q \le p \iff q \le \frac{p}{\alpha}, \quad \mathbb{E}[q \mid q \le \bar{q}] = \frac{\bar{q}}{2}" />
                      <MathTex display tex="p = \frac{p}{2\alpha} \;\; (\alpha > 0.5) \implies p^* = 0" />
                    </div>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. Formal Derivation: Separating Signal Constraints &amp; HK Phone Warranty Math"
                summary="Establishes the Incentive Compatibility (IC) inequalities required for a separating equilibrium without Bayes' rule overhead."
                meta="Spence (1973)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-2.5">
                  <div className="font-semibold text-blue-900 dark:text-blue-200">Separating Incentive Compatibility (IC) System</div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    Let <MathTex tex="p_H" /> be the market price for signalled high-quality units, <MathTex tex="p_L" /> for unsignalled units, and <MathTex tex="c_H, c_L" /> the unit signal costs:
                  </p>
                  <div className="p-3 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded text-slate-900 dark:text-slate-100 space-y-2">
                    <MathTex display tex="\text{High Type: } U_H(s) = p_H - c_H \ge p_L \iff p_H - p_L \ge c_H" />
                    <MathTex display tex="\text{Low Type: } U_L(n) = p_L \ge p_H - c_L \iff p_H - p_L \le c_L" />
                    <div className="pt-2 border-t border-stone-200/90 dark:border-slate-800 text-emerald-900 dark:text-emerald-200 font-semibold">
                      <MathTex display tex="c_H \le p_H - p_L \le c_L" />
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2 text-xs">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">Application: HK Phone 2-Year Free Replacement Warranty (<MathTex tex="W = \text{HK\$}4{,}000" />)</div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    Suppose HK Phone reduces failure rate to <strong><MathTex tex="f_H = 5\%" /></strong> while imitators remain at <strong><MathTex tex="f_L = 40\%" /></strong>:
                  </p>
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded text-emerald-950 dark:text-emerald-100 font-semibold">
                    <MathTex display tex="c_H = 0.05 \times 4{,}000 = \text{HK\$}200 \quad \text{vs.} \quad c_L = 0.40 \times 4{,}000 = \text{HK\$}1{,}600" />
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    Any brand premium <MathTex tex="\Delta p \in [\text{HK\$}200,\; \text{HK\$}1{,}600]" /> satisfies both IC constraints. Mitigate post-purchase moral hazard (buyer carelessness raising <MathTex tex="f_H" />) using abuse exclusions or modest deductibles.
                  </p>
                </div>
              </EditorialSection>

              <EditorialSection
                title="3. Formal Derivation: Screening Contract Menu &amp; Collateral Wealth Exclusion"
                summary="How an uninformed principal (bank/insurer) designs a self-selecting menu and when wealth constraints break first-best screening."
                meta="Rothschild-Stiglitz"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2.5 text-xs">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">Loan Menu <MathTex tex="(r, K)" /> = (Interest Rate, Collateral Requirement)</div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    Let success probabilities satisfy <MathTex tex="p_S > p_R" /> (safe borrowers repay more often than risky borrowers). Expected cost for a unit loan is:
                  </p>
                  <div className="p-3 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded text-blue-950 dark:text-blue-100">
                    <MathTex display tex="\mathbb{E}[\text{Cost}_i(r, K)] = p_i(1 + r) + (1 - p_i)K" />
                  </div>
                  <p className="text-slate-700 dark:text-slate-300">
                    Menu pairs Contract A (low <MathTex tex="r_A" />, high <MathTex tex="K_A" />) with Contract B (high <MathTex tex="r_B" />, low <MathTex tex="K_B" />):
                  </p>
                  <div className="p-3 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded text-slate-900 dark:text-slate-100 space-y-1.5">
                    <MathTex display tex="\text{Safe IC: } p_S(1 + r_A) + (1 - p_S)K_A \le p_S(1 + r_B) + (1 - p_S)K_B" />
                    <MathTex display tex="\text{Risky IC: } p_R(1 + r_B) + (1 - p_R)K_B \le p_R(1 + r_A) + (1 - p_R)K_A" />
                    <MathTex display tex="\text{Wealth Feasibility Bound: } K_A \le W_i" />
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    If a safe borrower has liquid wealth <MathTex tex="W_S < K_A" />, she cannot select Contract A and is pushed into high-rate Contract B or credit exclusion.
                  </p>
                </div>
              </EditorialSection>

              <EditorialSection
                title="4. Moral Hazard Incentives &amp; The 6-Step Information-Problem Canvas"
                summary="Comparing Monitoring Inputs vs. Rewarding Outputs alongside the executive decision checklist."
                meta="Principal-Agent"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Monitoring Inputs vs. Rewarding Outputs</div>
                    <ul className="list-disc pl-4 space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                      <li><strong>Monitor Inputs:</strong> Incurs supervision cost <MathTex tex="M" />, keeps agent risk premium low, and excels when output variance <MathTex tex="\sigma^2" /> is large across multi-dimensional tasks.</li>
                      <li><strong>Reward Outputs (<MathTex tex="w = \alpha + \beta Y" />):</strong> Saves audit cost <MathTex tex="M" />, but imposes variance <MathTex tex="\beta^2 \sigma^2" /> on risk-averse agents and creates multitasking metric gaming.</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-blue-50/50 dark:bg-blue-950/35 border border-blue-200 dark:border-blue-900/60 rounded-lg space-y-2">
                    <div className="font-semibold text-blue-950 dark:text-blue-100">6-Step Information-Problem Canvas</div>
                    <ol className="list-decimal pl-4 space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
                      <li><strong>Hidden Fact:</strong> Identify precisely what one side knows that the other does not.</li>
                      <li><strong>Timing:</strong> Ex-ante hidden type (Adverse Selection) vs. Ex-post hidden action (Moral Hazard).</li>
                      <li><strong>Who Moves First:</strong> Informed party signals first vs. uninformed party screens first.</li>
                      <li><strong>Incentive Test:</strong> Does the mechanism separate types via differential cost?</li>
                      <li><strong>Side Effects:</strong> Check moral hazard, asset-poor exclusion, or metric gaming.</li>
                      <li><strong>Decision &amp; Safeguard:</strong> Specify final terms plus deductibles, audits, and covenants.</li>
                    </ol>
                  </div>
                </div>
              </EditorialSection>
            </div>
          )}

          {/* WEEK 9 FORMAL DERIVATIONS */}
          {selectedWeek.id === 9 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Formal Derivation: Nash Bargaining Solution Maximization"
                summary="Proves why maximizing the Nash Product uniquely divides net surplus proportionally to bargaining power α."
                meta="Nash (1950)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-2">
                  <div className="font-semibold text-blue-900 dark:text-blue-200">Optimization Problem</div>
                  <MathTex display tex="\max_{x_1, x_2}\; (x_1 - d_1)^\alpha (x_2 - d_2)^{1-\alpha} \quad \text{s.t.}\; x_1 + x_2 = F,\; x_1 \ge d_1,\; x_2 \ge d_2" />
                  <p className="text-slate-700 dark:text-slate-300">
                    Where <MathTex tex="F" /> is total cooperative surplus, <MathTex tex="d = (d_1, d_2)" /> are threat points, and <MathTex tex="\alpha \in (0, 1)" />.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Step 1: Logarithmic Transformation &amp; Substitution</div>
                    <p className="text-slate-700 dark:text-slate-300">
                      Substitute <MathTex tex="x_2 = F - x_1" /> and take the monotonic logarithm <MathTex tex="\Omega(x_1) = \ln \Pi(x_1)" />:
                    </p>
                    <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 rounded text-blue-950 dark:text-blue-100">
                      <MathTex display tex="\Omega(x_1) = \alpha \ln(x_1 - d_1) + (1 - \alpha)\ln(F - x_1 - d_2)" />
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Step 2: First-Order Condition (FOC)</div>
                    <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 rounded text-blue-950 dark:text-blue-100">
                      <MathTex display tex="\frac{d\Omega}{dx_1} = \frac{\alpha}{x_1 - d_1} - \frac{1 - \alpha}{F - x_1 - d_2} = 0" />
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Step 3: Algebraic Solution &amp; Net Surplus Division</div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded text-emerald-950 dark:text-emerald-100 space-y-1">
                      <MathTex display tex="\alpha(F - x_1 - d_2) = (1 - \alpha)(x_1 - d_1)" />
                      <MathTex display tex="x_1^* = d_1 + \alpha\,[F - (d_1 + d_2)], \qquad x_2^* = d_2 + (1 - \alpha)\,[F - (d_1 + d_2)]" />
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                      When <MathTex tex="\alpha = 0.5" /> (symmetric weights), both parties split the net surplus <MathTex tex="(F - d_1 - d_2)" /> equally.
                    </p>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. Formal Derivation: Finite Alternating Offers via Backward Induction (T = 1, 2, 3)"
                summary="Proves why the party holding final offer power extracts terminal surplus, and how discount factor δ disciplines Round 1 proposals."
                meta="Ståhl (1972)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="space-y-3 text-xs">
                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Case <MathTex tex="T = 1" /> (Ultimatum Game)</div>
                    <p className="text-slate-700 dark:text-slate-300">
                      Player 1 offers <MathTex tex="x_2 \ge 0" />. Because rejection yields 0, subgame perfection yields <MathTex tex="x_1^* = F,\; x_2^* = 0" />.
                    </p>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Case <MathTex tex="T = 2" /> Rounds (P1 proposes R1, P2 proposes R2)</div>
                    <p className="text-slate-700 dark:text-slate-300">
                      In Round 2, Player 2 captures <MathTex tex="F" />, worth <MathTex tex="\delta_2 F" /> in Round 1. Player 1 offers <MathTex tex="x_2 = \delta_2 F" /> for immediate acceptance:
                    </p>
                    <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 rounded text-blue-950 dark:text-blue-100">
                      <MathTex display tex="x_1^* = F(1 - \delta_2), \qquad x_2^* = \delta_2 F" />
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Case <MathTex tex="T = 3" /> Rounds</div>
                    <p className="text-slate-700 dark:text-slate-300">
                      Round 3 yields <MathTex tex="F" /> to P1; in R2, P2 offers <MathTex tex="\delta_1 F" /> and keeps <MathTex tex="F(1 - \delta_1)" />; in R1, P1 offers <MathTex tex="\delta_2 F(1 - \delta_1)" />:
                    </p>
                    <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded text-emerald-950 dark:text-emerald-100 space-y-1">
                      <MathTex display tex="x_1^* = F\,[1 - \delta_2(1 - \delta_1)] = F(1 - \delta_2 + \delta_1\delta_2)" />
                      <MathTex display tex="\text{If } \delta_1 = \delta_2 = \delta:\quad x_1^* = F(1 - \delta + \delta^2)" />
                    </div>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="3. Formal Derivation: Rubinstein Infinite-Horizon Equilibrium"
                summary="Proves the unique stationary subgame perfect equilibrium under infinite alternating offers with asymmetric discount factors."
                meta="Rubinstein (1982)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="space-y-3 text-xs">
                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Step 1: Stationarity &amp; Indifference Equations</div>
                    <p className="text-slate-700 dark:text-slate-300">
                      Let <MathTex tex="x_1^*" /> be Player 1&apos;s share when P1 proposes, and <MathTex tex="y_2^*" /> be Player 2&apos;s share when P2 proposes:
                    </p>
                    <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 rounded text-blue-950 dark:text-blue-100 space-y-1">
                      <MathTex display tex="x_1^* = 1 - \delta_2 y_2^*, \qquad y_2^* = 1 - \delta_1 x_1^*" />
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Step 2: Solving the Simultaneous System</div>
                    <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 rounded text-blue-950 dark:text-blue-100 space-y-1">
                      <MathTex display tex="x_1^* = 1 - \delta_2(1 - \delta_1 x_1^*) \implies x_1^*(1 - \delta_1\delta_2) = 1 - \delta_2" />
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Step 3: Unique Equilibrium Shares</div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded text-emerald-950 dark:text-emerald-100 space-y-1">
                      <MathTex display tex="x_1^* = \frac{1 - \delta_2}{1 - \delta_1\delta_2}, \qquad x_2^* = 1 - x_1^* = \frac{\delta_2(1 - \delta_1)}{1 - \delta_1\delta_2}" />
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                      When <MathTex tex="\delta_1 = \delta_2 = \delta" />, this simplifies to <MathTex tex="x_1^* = \frac{1}{1+\delta}" /> and <MathTex tex="x_2^* = \frac{\delta}{1+\delta}" />.
                    </p>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="4. Formal Derivation: Frictionless Limit (δ → 1) &amp; Micro-founding Nash 50–50"
                summary="Shows how instantaneous non-cooperative bargaining proves Nash's axiomatic equal split."
                meta="Binmore-Rubinstein-Wolinsky (1986)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2 text-xs">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">Continuous Time Formulation</div>
                  <p className="text-slate-700 dark:text-slate-300">
                    Let the interval between offers be <MathTex tex="\Delta t" />, with discount factor <MathTex tex="\delta_i = e^{-r_i \Delta t} \approx 1 - r_i \Delta t" /> as <MathTex tex="\Delta t \to 0" />:
                  </p>
                  <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 rounded text-blue-950 dark:text-blue-100">
                    <MathTex display tex="x_1^* = \frac{1 - (1 - r_2\Delta t)}{1 - (1 - r_1\Delta t)(1 - r_2\Delta t)} \xrightarrow{\Delta t \to 0} \frac{r_2}{r_1 + r_2}" />
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 pt-1">
                    When discount rates are symmetric (<MathTex tex="r_1 = r_2" />), <MathTex tex="\lim x_1^* = 50\%" /> and the first-mover advantage <MathTex tex="\frac{1-\delta}{1+\delta}" /> vanishes completely.
                  </p>
                </div>
              </EditorialSection>
            </div>
          )}

          {/* WEEK 8 FORMAL DERIVATIONS */}
          {selectedWeek.id === 8 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Formal Derivation: Myerson&apos;s Revenue-Maximizing Reserve Price"
                summary="Proves why sellers must set a reserve price strictly above cost, balancing sale probability against surplus extraction."
                meta="Myerson (1981)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-1.5">
                  <div className="font-semibold text-blue-900 dark:text-blue-200">Model Setup</div>
                  <p className="text-slate-700 dark:text-slate-300">
                    Buyer private valuations follow <MathTex tex="v \sim U[0, V_{\max}]" /> (<MathTex tex="F(v) = v / V_{\max}" />), and seller retention value is <MathTex tex="v_0 \ge 0" />.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Step 1: Sale Probability &amp; Expected Revenue</div>
                    <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 rounded text-blue-950 dark:text-blue-100 space-y-1">
                      <MathTex display tex="\Pr(\text{Sale}) = 1 - F(r) = \frac{V_{\max} - r}{V_{\max}}" />
                      <MathTex display tex="\mathbb{E}[R(r)] = r\left(1 - \frac{r}{V_{\max}}\right) + v_0\left(\frac{r}{V_{\max}}\right)" />
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Step 2: First-Order Condition &amp; Optimal Reserve</div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded text-emerald-950 dark:text-emerald-100">
                      <MathTex display tex="\frac{d\mathbb{E}[R]}{dr} = 1 - \frac{2r}{V_{\max}} + \frac{v_0}{V_{\max}} = 0 \implies r^* = \frac{V_{\max} + v_0}{2}" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs pt-1">
                      <strong>Executive Insight:</strong> Even when seller cost is <MathTex tex="v_0 = 0" />, <MathTex tex="r^* = V_{\max}/2" />, completely independent of the number of bidders <MathTex tex="n" />.
                    </p>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. Formal Game-Theoretic Proof: Cartel Stability in Open vs. Sealed Auctions"
                summary="Shows why perfect real-time monitoring stabilizes bidding rings in English auctions, while sealed bids trigger dominant defection."
                meta="Antitrust Mechanism"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-rose-50/40 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-lg space-y-2">
                    <div className="font-semibold text-rose-950 dark:text-rose-100 flex items-center justify-between gap-2">
                      <span>Open English Format (Cartel Survives)</span>
                      <span className="text-xs text-rose-900 dark:text-rose-200 font-mono">δ ≥ 0</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Cartel designates Firm A to win at low price <MathTex tex="b_{\text{cartel}}" />. Any rival cheat <MathTex tex="b_{\text{cartel}} + \varepsilon" /> is observed instantaneously.
                    </p>
                    <div className="p-2.5 bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/60 rounded text-rose-950 dark:text-rose-100">
                      <MathTex display tex="\text{Payoff}(\text{Defect}) = 0" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      Immediate counter-bidding up to <MathTex tex="V" /> wipes out cheating gains, stabilizing the bidding ring.
                    </p>
                  </div>

                  <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-lg space-y-2">
                    <div className="font-semibold text-emerald-950 dark:text-emerald-100 flex items-center justify-between gap-2">
                      <span>First-Price Sealed-Bid (Cartel Collapses)</span>
                      <span className="text-xs text-emerald-900 dark:text-emerald-200 font-mono">Dominant Defection</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      All bids are sealed. If Firm B secretly submits <MathTex tex="b_{\text{cartel}} + \varepsilon" />, it wins outright before rivals can respond.
                    </p>
                    <div className="p-2.5 bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 rounded text-emerald-950 dark:text-emerald-100">
                      <MathTex display tex="\text{Payoff}(\text{Defect}) = V - (b_{\text{cartel}} + \varepsilon) \gg \frac{V - b_{\text{cartel}}}{K}" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      Every member anticipates this temptation, unraveling the cartel into competitive bidding.
                    </p>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="3. Generalized Second Price (GSP) Position Auctions: Proof of Non-Truthful Dominance"
                summary="Mathematical counterexample and Locally Envy-Free Nash Equilibrium conditions for multi-slot search advertising."
                meta="Edelman, Ostrovsky &amp; Schwarz (2007)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-2">
                  <div className="font-semibold text-blue-900 dark:text-blue-200">GSP Mechanism Mechanics</div>
                  <p className="text-slate-700 dark:text-slate-300">
                    With decaying slot click-through rates <MathTex tex="\alpha_1 > \alpha_2 > \dots > \alpha_K" /> and ordered bids <MathTex tex="b_1 > b_2 > \dots > b_K" />, Slot <MathTex tex="k" /> pays the bid below it: <MathTex tex="p_k = b_{k+1}" />.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Proof by Counterexample: Truthful Bidding Is Not Dominant</div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Let <MathTex tex="\alpha_1 = 200,\; \alpha_2 = 120" />, <MathTex tex="v_A = \$10,\; b_B = \$8,\; b_C = \$4" />. Bidding <MathTex tex="b_A = 10" /> earns <MathTex tex="200(10-8) = \$400/\text{hr}" />; shading to <MathTex tex="b_A' = 7" /> wins Slot 2 and earns <MathTex tex="120(10-4) = \$720/\text{hr}" />.
                    </p>
                  </div>

                  <div className="p-3.5 bg-emerald-50/50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/60 rounded-lg space-y-1.5">
                    <div className="font-semibold text-emerald-950 dark:text-emerald-100">Locally Envy-Free Equilibrium Conditions</div>
                    <div className="p-2.5 bg-white dark:bg-slate-900 rounded text-emerald-950 dark:text-emerald-100">
                      <MathTex display tex="\alpha_k(v_k - p_k) \ge \alpha_{k-1}(v_k - p_{k-1}) \quad \text{and} \quad \alpha_k(v_k - p_k) \ge \alpha_{k+1}(v_k - p_{k+1})" />
                    </div>
                  </div>
                </div>
              </EditorialSection>
            </div>
          )}

          {/* WEEK 7 FORMAL DERIVATIONS */}
          {selectedWeek.id === 7 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Formal Algebraic Proof: Weak Dominance of Truthful Bidding in Vickrey (Second-Price) Auctions"
                summary="Rigorous proof showing that bidding b = v dominates underbidding and overbidding for any rival bid profile."
                meta="Vickrey Separation Theorem"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-1.5">
                  <div className="font-semibold text-blue-900 dark:text-blue-200">Payoff Function under Second-Price Sealed Bid</div>
                  <p className="text-slate-700 dark:text-slate-300">
                    Let <MathTex tex="r = \max_{j \ne i} b_j" /> be the highest competing bid. Bidder <MathTex tex="i" /> earns <MathTex tex="\pi_i(b_i, r) = v_i - r" /> if <MathTex tex="b_i > r" />, and <MathTex tex="0" /> if <MathTex tex="b_i < r" />.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-amber-50/40 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-lg space-y-2">
                    <div className="font-semibold text-amber-950 dark:text-amber-100 flex items-center justify-between">
                      <span>Case A: Underbidding <MathTex tex="b_i' < v_i" /></span>
                      <span className="text-xs text-amber-900 dark:text-amber-200 font-mono">b &lt; v</span>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-3 rounded border border-amber-200 dark:border-amber-900/60 space-y-1 text-slate-800 dark:text-slate-200 text-xs">
                      <div>1. If <MathTex tex="r < b_i' < v_i" />: both win and pay <MathTex tex="r" />.</div>
                      <div>2. If <MathTex tex="b_i' < r < v_i" />: truthful bid wins <MathTex tex="v_i - r > 0" />; underbid loses (<MathTex tex="0" />).</div>
                      <div>3. If <MathTex tex="b_i' < v_i < r" />: both lose (<MathTex tex="0" />).</div>
                      <div className="text-amber-950 dark:text-amber-100 font-semibold pt-1 border-t border-amber-200 dark:border-amber-900/60">
                        <MathTex tex="\pi_i(v_i, r) \ge \pi_i(b_i', r) \;\;\forall r" />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-rose-50/40 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-lg space-y-2">
                    <div className="font-semibold text-rose-950 dark:text-rose-100 flex items-center justify-between">
                      <span>Case B: Overbidding <MathTex tex="b_i'' > v_i" /></span>
                      <span className="text-xs text-rose-900 dark:text-rose-200 font-mono">b &gt; v</span>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-3 rounded border border-rose-200 dark:border-rose-900/60 space-y-1 text-slate-800 dark:text-slate-200 text-xs">
                      <div>1. If <MathTex tex="r < v_i < b_i''" />: both win and pay <MathTex tex="r" />.</div>
                      <div>2. If <MathTex tex="v_i < r < b_i''" />: truthful bid loses (<MathTex tex="0" />); overbid wins at a loss <MathTex tex="v_i - r < 0" />.</div>
                      <div>3. If <MathTex tex="v_i < b_i'' < r" />: both lose (<MathTex tex="0" />).</div>
                      <div className="text-rose-950 dark:text-rose-100 font-semibold pt-1 border-t border-rose-200 dark:border-rose-900/60">
                        <MathTex tex="\pi_i(v_i, r) \ge \pi_i(b_i'', r) \;\;\forall r" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50/60 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/60 rounded-lg p-3.5 text-xs text-emerald-950 dark:text-emerald-100">
                  <strong>Dominance Conclusion:</strong> Bidding <MathTex tex="b_i = v_i" /> weakly dominates every alternative bid regardless of rival valuations, number of competitors, or risk attitude.
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. Bayesian Nash Equilibrium: First-Price Bid Shading Derivation"
                summary="Calculus optimization of winning probability vs. margin under uniform distribution [0, V_max]."
                meta="b*(v) = [(n-1)/n] · v"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 space-y-2.5 text-xs">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">Step-by-Step Optimization Derivation</div>
                  <div className="bg-white dark:bg-slate-900 p-3.5 rounded border border-stone-200/90 dark:border-slate-800 space-y-2 text-slate-900 dark:text-slate-100">
                    <p className="text-slate-700 dark:text-slate-300">
                      Assume <MathTex tex="v_i \stackrel{\text{i.i.d.}}{\sim} U[0, V_{\max}]" /> with <MathTex tex="n" /> risk-neutral bidders and strictly increasing symmetric bid function <MathTex tex="b(v)" />:
                    </p>
                    <MathTex display tex="\max_b\; \mathbb{E}[\Pi(b)] = (v - b)\left(\frac{b^{-1}(b)}{V_{\max}}\right)^{n-1}" />
                    <MathTex display tex="v\,b'(v) + (n - 1)b(v) = (n - 1)v \quad\xrightarrow{b(0)=0}\quad b^*(v) = \frac{n - 1}{n}\,v" />
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="3. Revenue Equivalence Theorem &amp; Winner's Curse Conditioning"
                summary="Expected revenue equivalence across canonical private-value auctions vs. common-value adverse selection."
                meta="Vickrey (1961)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 bg-white dark:bg-slate-900 space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Revenue Equivalence Theorem</div>
                    <p className="text-slate-600 dark:text-slate-400 text-xs">
                      For <MathTex tex="n" /> symmetric bidders with <MathTex tex="v_i \sim U[0, V_{\max}]" />:
                    </p>
                    <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 p-3 rounded border border-stone-200/90 dark:border-slate-800 text-indigo-950 dark:text-indigo-100 space-y-1">
                      <MathTex display tex="\mathbb{E}[\text{Rev}_{\text{SPSB}}] = \mathbb{E}[\text{Rev}_{\text{FPSB}}] = \frac{n - 1}{n + 1}\,V_{\max}" />
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-xs">
                      When bidders are risk averse, First-Price Sealed-Bid yields strictly higher expected revenue.
                    </p>
                  </div>

                  <div className="border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 bg-white dark:bg-slate-900 space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Winner&apos;s Curse Conditioning</div>
                    <p className="text-slate-600 dark:text-slate-400 text-xs">
                      With common asset value <MathTex tex="V" /> and noisy private signals <MathTex tex="s_i = V + \varepsilon_i" />:
                    </p>
                    <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 p-3 rounded border border-stone-200/90 dark:border-slate-800 text-rose-950 dark:text-rose-100 space-y-1">
                      <MathTex display tex="b^*(s_i) = \mathbb{E}[V \mid s_i = \max_j s_j] < \mathbb{E}[V \mid s_i]" />
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-xs">
                      Rational bidders shade bids downward by conditioning on the informative event of winning.
                    </p>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="Interactive Mechanism Design &amp; Bidding Calculator"
                summary="Test reserve prices, bid shading, and winner's curse adjustments live."
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <AuctionSimulator />
              </EditorialSection>
            </div>
          )}

          {/* WEEK 6 FORMAL DERIVATIONS */}
          {selectedWeek.id === 6 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Infinitely Repeated Game &amp; Geometric-Series Continuation Values"
                summary="Rigorous algebraic solution of infinite discounted payoffs and the critical threshold δ*."
                meta="Slides 10–12, 22–24 · Folk Theorem"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-lg space-y-2">
                    <div className="font-semibold text-emerald-950 dark:text-emerald-100 flex items-center justify-between">
                      <span>Value of Cooperating Forever (<MathTex tex="V_C" />)</span>
                      <span className="text-xs text-emerald-900 dark:text-emerald-200 font-mono">Mutual Margin</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      Under mutual cooperation, each firm earns <MathTex tex="R = 4" /> per period:
                    </p>
                    <div className="bg-white dark:bg-slate-900 p-3 rounded border border-emerald-200 dark:border-emerald-900/60 space-y-1 text-slate-900 dark:text-slate-100">
                      <MathTex display tex="V_C = 4 + 4\delta + 4\delta^2 + \dots = \frac{4}{1 - \delta}" />
                    </div>
                  </div>

                  <div className="p-4 bg-amber-50/40 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-lg space-y-2">
                    <div className="font-semibold text-amber-950 dark:text-amber-100 flex items-center justify-between">
                      <span>Value of Deviating Once (<MathTex tex="V_D" />)</span>
                      <span className="text-xs text-amber-900 dark:text-amber-200 font-mono">Cheat &amp; Punish</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      Unilateral cheating yields <MathTex tex="T = 5" /> today, then <MathTex tex="P = 2" /> forever:
                    </p>
                    <div className="bg-white dark:bg-slate-900 p-3 rounded border border-amber-200 dark:border-amber-900/60 space-y-1 text-slate-900 dark:text-slate-100">
                      <MathTex display tex="V_D = 5 + 2\delta + 2\delta^2 + \dots = 5 + \frac{2\delta}{1 - \delta}" />
                    </div>
                  </div>
                </div>

                <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 space-y-2 text-xs">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">Step-by-Step Inequality Solution for δ* (Slide 24)</div>
                  <div className="bg-white dark:bg-slate-900 p-3 rounded border border-stone-200/90 dark:border-slate-800 space-y-1.5 text-slate-900 dark:text-slate-100">
                    <MathTex display tex="V_C \ge V_D \iff \frac{4}{1 - \delta} \ge 5 + \frac{2\delta}{1 - \delta} \iff 4 \ge 5(1-\delta) + 2\delta \iff 3\delta \ge 1 \iff \delta \ge \frac{1}{3}" />
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
                    <strong>Economic Proof:</strong> The continuation value of protecting the duopoly margin offsets the one-period gain of <MathTex tex="5 - 4 = 1" /> if and only if firms satisfy <MathTex tex="\delta \ge 1/3" />.
                  </p>
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. General Grim-Trigger Formula &amp; Tit-for-Tat Alternating Check"
                summary="Compare general threshold δ* = (T - R)/(T - P) against one-period alternating punishment."
                meta="Slides 25, 28"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 bg-white dark:bg-slate-900 space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">General Grim-Trigger Formula (Slide 25)</div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      For any symmetric stage game with Reward <MathTex tex="R" />, Temptation <MathTex tex="T" />, and Punishment <MathTex tex="P" />:
                    </p>
                    <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 p-3 rounded border border-stone-200/90 dark:border-slate-800 text-indigo-950 dark:text-indigo-100">
                      <MathTex display tex="\delta^* = \frac{T - R}{T - P}" />
                    </div>
                    <ul className="text-slate-700 dark:text-slate-300 text-xs space-y-1 list-disc list-inside pt-1">
                      <li>Cooperation is <strong>easier</strong> when <MathTex tex="R" /> is larger.</li>
                      <li>Cooperation is <strong>harder</strong> when temptation <MathTex tex="T - R" /> grows.</li>
                      <li>Lower punishment <MathTex tex="P" /> <strong>strengthens deterrence</strong>.</li>
                    </ul>
                  </div>

                  <div className="border border-stone-200/90 dark:border-slate-800 rounded-lg p-4 bg-white dark:bg-slate-900 space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Tit-for-Tat Exact Alternating Check (Slide 28)</div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      Alternating payoff stream <MathTex tex="5, 1, 5, 1, \dots" /> yields:
                    </p>
                    <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 p-3 rounded border border-stone-200/90 dark:border-slate-800 text-blue-950 dark:text-blue-100">
                      <MathTex display tex="V_{\text{TFT}} = \frac{5 + \delta}{1 - \delta^2}, \qquad V_C \ge V_{\text{TFT}} \iff \delta \ge \frac{1}{3}" />
                    </div>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="Interactive Discount Factor &amp; Repeated Game Simulator"
                summary="Test Grim Trigger vs. Tit for Tat thresholds across infinite and finite rounds."
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <RepeatedGameSimulator />
              </EditorialSection>
            </div>
          )}

          {/* WEEK 5 FORMAL DERIVATIONS */}
          {selectedWeek.id === 5 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. The Strategic Move Game Tree: Commitment (K) vs. No Commitment"
                summary="Payoffs (Entrant u_E, Incumbent u_I) with the Incumbent moving first at Stage 0."
                meta="Slides 3, 11–13 · 3-Stage Tree"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <p className="text-slate-700 dark:text-slate-300 text-xs">
                  Payoffs are specified as <MathTex tex="(u_E,\; u_I)" />. The Incumbent moves first at Stage 0.
                </p>

                <div>
                  <CommitmentGameTree initialK={capacityK} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2">
                    <strong className="text-blue-950 dark:text-blue-100 block font-semibold">Step 1: Solve Incumbent Subgame</strong>
                    <div className="bg-white dark:bg-slate-900 p-2.5 rounded border border-stone-200/90 dark:border-slate-800 space-y-1 text-slate-900 dark:text-slate-100">
                      <MathTex display tex="u_I(\text{Accommodate}) = 2 > -1 = u_I(\text{Fight})" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      Without commitment, the threat to fight is dynamically inconsistent.
                    </p>
                  </div>

                  <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2">
                    <strong className="text-emerald-950 dark:text-emerald-100 block font-semibold">Step 2: Entrant Backward Induces</strong>
                    <div className="bg-white dark:bg-slate-900 p-2.5 rounded border border-stone-200/90 dark:border-slate-800 space-y-1 text-slate-900 dark:text-slate-100">
                      <MathTex display tex="u_E(\text{Enter}) = 2 > 0 = u_E(\text{Stay Out})" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      Entry occurs and the Incumbent earns <strong>2</strong> instead of monopoly payoff <strong>5</strong>.
                    </p>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. Transforming Payoffs Through Dedicated Capacity Investment"
                summary="Adjust upfront capacity cost K interactively to observe when fighting becomes credible vs. when over-investment destroys value."
                meta="Slides 12–13 · Interactive Proof"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-stone-200/90 dark:border-slate-800 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <label htmlFor="w5-capacity-k" className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      Dedicated Capacity Investment Cost (K):
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-0.5 rounded border border-blue-200 dark:border-blue-900/60 tabular-nums">
                        K = {capacityK.toFixed(1)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCapacityK(1)}
                        className="print-hide text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 px-2.5 py-1 bg-[#F7F5F0] dark:bg-slate-800 rounded border border-stone-200/90 dark:border-slate-800"
                      >
                        Reset (K = 1.0)
                      </button>
                    </div>
                  </div>

                  <input
                    id="w5-capacity-k"
                    type="range"
                    min="0"
                    max="3.5"
                    step="0.5"
                    value={capacityK}
                    aria-label="Dedicated Capacity Investment Cost K"
                    onChange={(e) => setCapacityK(parseFloat(e.target.value))}
                    className="print-hide w-full accent-blue-700"
                  />

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs font-mono text-center tabular-nums">
                    <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded">
                      <div className="text-xs font-sans text-slate-600 dark:text-slate-400">Monopoly Net Payoff</div>
                      <div className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">{5 - capacityK >= 0 ? `5 - ${capacityK} = ${(5 - capacityK).toFixed(1)}` : "0"}</div>
                    </div>
                    <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded">
                      <div className="text-xs font-sans text-slate-600 dark:text-slate-400">Post-Entry Fight</div>
                      <div className="font-bold text-emerald-800 dark:text-emerald-300 mt-0.5">{(1 - capacityK).toFixed(1)}</div>
                    </div>
                    <div className="p-2.5 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded">
                      <div className="text-xs font-sans text-slate-600 dark:text-slate-400">Post-Entry Accommodate</div>
                      <div className="font-bold text-rose-800 dark:text-rose-300 mt-0.5">{(0 - capacityK).toFixed(1)}</div>
                    </div>
                    <div className="p-2.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 rounded">
                      <div className="text-xs font-sans text-blue-900 dark:text-blue-200 font-semibold">Net Strategic Profit</div>
                      <div className="font-bold text-blue-950 dark:text-blue-100 text-sm mt-0.5">
                        {capacityK <= 3.0 ? (5 - capacityK).toFixed(1) : "2.0 (Accommodated)"}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg border text-xs leading-relaxed bg-[#F7F5F0]/85 dark:bg-slate-800/60 border-stone-200/90 dark:border-slate-800" aria-live="polite">
                    {capacityK > 0 && capacityK <= 3.0 ? (
                      <div className="text-emerald-950 dark:text-emerald-100 space-y-1">
                        <div className="font-semibold">Strategic Commitment Succeeds (Slides 12–13)</div>
                        <div>
                          Post-entry Fight yields <strong>{(1 - capacityK).toFixed(1)}</strong> vs. Accommodate <strong>{(0 - capacityK).toFixed(1)}</strong>, making Fighting credible. The entrant stays out, leaving Net Incumbent Profit = <strong>{(5 - capacityK).toFixed(1)}</strong>.
                        </div>
                      </div>
                    ) : capacityK > 3.0 ? (
                      <div className="text-amber-950 dark:text-amber-100 space-y-1">
                        <div className="font-semibold">Over-investment Hazard</div>
                        <div>
                          Cost <MathTex tex={`K = ${capacityK.toFixed(1)}`} /> reduces net profit (<MathTex tex={(5 - capacityK).toFixed(1)} />) below accommodating without commitment (2.0).
                        </div>
                      </div>
                    ) : (
                      <div className="text-slate-800 dark:text-slate-200">
                        <strong>Baseline Game (<MathTex tex="K = 0" />):</strong> Threat is non-credible. Entrant enters and incumbent accommodates for payoff 2.0.
                      </div>
                    )}
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="3. Mathematical Proof: Sunk Costs Cancel Out"
                summary="Why past expenditure K fails to create credibility unless it alters marginal production costs."
                meta="Slides 8, 24"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="bg-[#F7F5F0]/85 dark:bg-slate-800/60 p-4 rounded-lg border border-stone-200/90 dark:border-slate-800 text-xs space-y-2 text-slate-900 dark:text-slate-100">
                  <p className="text-slate-700 dark:text-slate-300">Let <MathTex tex="K" /> be past unrecoverable expenditure incurred before node <MathTex tex="t" />:</p>
                  <MathTex display tex="(u_{\text{Fight}} - K) > (u_{\text{Accommodate}} - K) \iff u_{\text{Fight}} > u_{\text{Accommodate}}" />
                  <p className="text-emerald-900 dark:text-emerald-200 pt-1">
                    <strong>Q.E.D.:</strong> Because <MathTex tex="K" /> cancels from both sides, sunk spend only commits if it alters future marginal cost <MathTex tex="\partial C / \partial q" />.
                  </p>
                </div>
              </EditorialSection>
            </div>
          )}

          {/* WEEK 4 FORMAL DERIVATIONS */}
          {selectedWeek.id === 4 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. The Normal-Form Payoff Matrix &amp; Best-Response Cycling"
                summary="Verify why the Coffee Chain promotion duel has zero pure-strategy Nash equilibria."
                meta="Slide 5 · (Coffee Chain, Rival)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="overflow-x-auto">
                  <table className="w-full max-w-lg border-collapse text-center text-xs tabular-nums">
                    <thead>
                      <tr className="bg-[#F7F5F0] dark:bg-slate-800 border border-stone-200/90 dark:border-slate-800 font-semibold text-slate-700 dark:text-slate-300">
                        <th className="p-2 border border-stone-200/90 dark:border-slate-800">Coffee Chain \ Rival</th>
                        <th className="p-2 border border-stone-200/90 dark:border-slate-800">Rival: Defend Mon (q)</th>
                        <th className="p-2 border border-stone-200/90 dark:border-slate-800">Rival: Defend Wed (1-q)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-2 border border-stone-200/90 dark:border-slate-800 font-semibold bg-[#F7F5F0]/85 dark:bg-slate-800/60">Promote Monday (p)</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono font-bold text-slate-800 dark:text-slate-200">(3, 3)</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono font-bold text-slate-800 dark:text-slate-200">(6, 0)</td>
                      </tr>
                      <tr>
                        <td className="p-2 border border-stone-200/90 dark:border-slate-800 font-semibold bg-[#F7F5F0]/85 dark:bg-slate-800/60">Promote Wednesday (1-p)</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono font-bold text-slate-800 dark:text-slate-200">(5, 1)</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono font-bold text-slate-800 dark:text-slate-200">(3, 2)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="callout callout-warning text-xs">
                  <strong>Best Response Cycling:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-0.5">
                    <li>[Mon, Mon] (3, 3) → Chain switches to Wed (5 &gt; 3)</li>
                    <li>[Wed, Mon] (5, 1) → Rival switches to Wed (2 &gt; 1)</li>
                    <li>[Wed, Wed] (3, 2) → Chain switches to Mon (6 &gt; 3)</li>
                    <li>[Mon, Wed] (6, 0) → Rival switches to Mon (3 &gt; 0)</li>
                  </ul>
                  <div className="mt-1 font-semibold">Conclusion: No pure strategy Nash equilibrium exists.</div>
                </div>

                <div>
                  <MixedStrategyVisualizer initialPresetId="coffee_chain" />
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. The Indifference Principle Derivation (p*, q*, Payoffs)"
                summary="Step through solving p* = 0.25, q* = 0.60, and expected equilibrium payoffs."
                meta="Slides 10–13"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div role="tablist" aria-label="Indifference derivation steps" className="flex flex-wrap gap-1.5 pb-2">
                  {[
                    { step: 1, label: "Step 1 (p*)" },
                    { step: 2, label: "Step 2 (q*)" },
                    { step: 3, label: "Step 3 (Payoffs)" },
                  ].map((item) => (
                    <button
                      key={item.step}
                      type="button"
                      role="tab"
                      aria-selected={activeStepW4 === item.step}
                      onClick={() => setActiveStepW4(item.step)}
                      className={`px-3 py-1.5 text-xs rounded-md font-medium transition-colors ${
                        activeStepW4 === item.step ? "bg-slate-900 text-white" : "bg-[#F7F5F0] dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {activeStepW4 === 1 && (
                  <div className="space-y-3 text-xs bg-[#F7F5F0]/85 dark:bg-slate-800/60 p-4 rounded-lg border border-stone-200/90 dark:border-slate-800">
                    <div className="font-semibold text-blue-900 dark:text-blue-200 text-sm">Step 1: Solve Chain&apos;s Probability Mix (<MathTex tex="p^*" />)</div>
                    <p className="text-slate-700 dark:text-slate-300">
                      Set Rival&apos;s expected payoff from Defending Monday equal to Defending Wednesday:
                    </p>
                    <div className="bg-white dark:bg-slate-900 p-3 rounded border border-stone-200/90 dark:border-slate-800 space-y-1">
                      <MathTex display tex="1 + 2p = 2 - 2p \implies 4p = 1 \implies p^* = 0.25" />
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      Result: Chain promotes Monday 25%, Wednesday 75%.
                    </div>
                  </div>
                )}

                {activeStepW4 === 2 && (
                  <div className="space-y-3 text-xs bg-[#F7F5F0]/85 dark:bg-slate-800/60 p-4 rounded-lg border border-stone-200/90 dark:border-slate-800">
                    <div className="font-semibold text-emerald-900 dark:text-emerald-200 text-sm">Step 2: Solve Rival&apos;s Probability Mix (<MathTex tex="q^*" />)</div>
                    <p className="text-slate-700 dark:text-slate-300">
                      Set Chain&apos;s expected payoff from Promoting Monday equal to Promoting Wednesday:
                    </p>
                    <div className="bg-white dark:bg-slate-900 p-3 rounded border border-stone-200/90 dark:border-slate-800 space-y-1">
                      <MathTex display tex="6 - 3q = 3 + 2q \implies 5q = 3 \implies q^* = 0.60" />
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      Result: Rival defends Monday 60%, Wednesday 40%.
                    </div>
                  </div>
                )}

                {activeStepW4 === 3 && (
                  <div className="space-y-3 text-xs bg-[#F7F5F0]/85 dark:bg-slate-800/60 p-4 rounded-lg border border-stone-200/90 dark:border-slate-800">
                    <div className="font-semibold text-purple-900 dark:text-purple-200 text-sm">Step 3: Calculate Equilibrium Expected Payoffs</div>
                    <div className="bg-white dark:bg-slate-900 p-3 rounded border border-stone-200/90 dark:border-slate-800 space-y-1">
                      <MathTex display tex="\mathbb{E}[\text{Chain}] = 6 - 3(0.60) = 4.2, \qquad \mathbb{E}[\text{Rival}] = 1 + 2(0.25) = 1.5" />
                    </div>
                    <div className="callout callout-note text-xs">
                      <strong>Executive Interpretation:</strong> Chain&apos;s expected profit is <strong>4.2</strong>, higher than the worst outcome (3) and lower than the uncountered peak (6).
                    </div>
                  </div>
                )}
              </EditorialSection>
            </div>
          )}

          {/* WEEKS 0-3 FORMAL DERIVATIONS */}
          {selectedWeek.id === 0 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Formal Definition of a Strategic Game &amp; Single-Agent Contrast"
                summary="Mathematical distinction between single-agent optimization and interactive strategic games."
                meta="Foundations"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-2.5">
                  <div className="text-blue-950 dark:text-blue-100 font-semibold">Normal-Form Tuple</div>
                  <MathTex display tex="\Gamma = \langle N,\; (S_i)_{i \in N},\; (u_i)_{i \in N} \rangle" />
                  <div className="text-slate-700 dark:text-slate-300 text-xs space-y-1">
                    <div><MathTex tex="N = \{1, 2, \dots, n\}" /> : Finite set of rational decision-makers</div>
                    <div><MathTex tex="S_i" /> : Action space for player <MathTex tex="i" />, profile <MathTex tex="s \in \prod_i S_i" /></div>
                    <div><MathTex tex="u_i : S \to \mathbb{R}" /> : Payoff function mapping outcomes to business rewards</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Single-Agent Decision Problem</div>
                    <div className="bg-white dark:bg-slate-900 p-2.5 rounded border border-stone-200/90 dark:border-slate-800">
                      <MathTex display tex="\max_x\; \pi(x) \implies \frac{d\pi}{dx} = 0" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      Nature is passive. Competitor choices are treated as fixed constants.
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50/50 dark:bg-blue-950/35 border border-blue-200 dark:border-blue-900/60 rounded-lg space-y-2">
                    <div className="font-semibold text-blue-950 dark:text-blue-100">Strategic Interdependence (Game Theory)</div>
                    <div className="bg-white dark:bg-slate-900 p-2.5 rounded border border-blue-200 dark:border-blue-900/60">
                      <MathTex display tex="\max_{x_i}\; \pi_i(x_i, x_{-i}) \quad\text{s.t.}\quad x_{-i} = BR_{-i}(x_i)" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-xs">
                      Rivals are intelligent agents whose best response <MathTex tex="x_{-i}" /> reacts directly to <MathTex tex="x_i" />.
                    </p>
                  </div>
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. 5-Step Strategic Diagnostic Protocol"
                summary="Structured workflow from Decision Boundary to Equilibrium Recommendation."
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-slate-900 text-slate-100 rounded-lg space-y-2 text-xs">
                  <div className="text-amber-200 font-semibold">5-Step Strategic Diagnostic Protocol</div>
                  <div className="text-slate-200 space-y-1.5 text-xs leading-relaxed">
                    <div>1. <strong>Decision Boundary:</strong> Who are the stakeholders who must choose?</div>
                    <div>2. <strong>Game Space:</strong> Define players <MathTex tex="N" />, feasible actions <MathTex tex="A_i" />, and payoffs <MathTex tex="u_i" /></div>
                    <div>3. <strong>Timing Structure:</strong> Simultaneous (Payoff Matrix) vs. Sequential (Extensive Game Tree)</div>
                    <div>4. <strong>Formal Analysis:</strong> Compute Dominant Strategies, Best Responses, Nash Equilibrium, SPNE</div>
                    <div>5. <strong>Recommendation:</strong> Actionable strategy plus boundary condition where prediction flips</div>
                  </div>
                </div>
              </EditorialSection>
            </div>
          )}

          {selectedWeek.id === 1 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Dominance &amp; Prisoner&apos;s-Dilemma Verification (Pricing Game)"
                summary="Verify 12 > 8, 4 > 2, 8 > 4, and the complete ordering T = 12 > R = 8 > P = 4 > S = 2."
                meta="Class 2 · Appendix S4–S6"
                defaultOpen={true}
                expandSignal={expandSignal}
              >
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-xs border border-stone-200/90 dark:border-slate-800 tabular-nums">
                    <thead>
                      <tr className="bg-[#F7F5F0] dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold">
                        <th className="p-2.5 border border-stone-200/90 dark:border-slate-800 text-left">Outcome for one firm</th>
                        <th className="p-2.5 border border-stone-200/90 dark:border-slate-800 text-left">Illustrative business interpretation</th>
                        <th className="p-2.5 border border-stone-200/90 dark:border-slate-800 text-right">Payoff</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 font-semibold">Cut while rival maintains</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800">Mutual-maintenance benchmark 8 plus a customer-capture gain of 4.</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 text-right font-mono font-bold text-blue-700 dark:text-blue-400">12</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 font-semibold">Both maintain</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800">Both preserve price and margin; benchmark outcome.</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 text-right font-mono font-bold text-blue-700 dark:text-blue-400">8</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 font-semibold">Both cut</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800">Competitive discounting reduces the benchmark by 4 through lower margins.</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 text-right font-mono font-bold text-blue-700 dark:text-blue-400">4</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 font-semibold">Maintain while rival cuts</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800">Margin preserved partly, but lost demand reduces the benchmark by 6.</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 text-right font-mono font-bold text-blue-700 dark:text-blue-400">2</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-2 text-slate-900 dark:text-slate-100">
                  <div className="text-blue-900 dark:text-blue-200 font-semibold">Best-Response &amp; Dilemma Verification</div>
                  <MathTex display tex="\text{Rival maintains: } 12 > 8, \qquad \text{Rival cuts: } 4 > 2 \implies \text{Cut is strictly dominant}" />
                  <MathTex display tex="T = 12 > R = 8 > P = 4 > S = 2 \quad (\text{Mutual maintain } 8 > \text{Mutual cut } 4)" />
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. Model Sensitivity Check: What Could Reverse the Pricing Result?"
                summary="Test customer response, capacity limits, brand damage, and loyalty before giving managerial advice."
                meta="Appendix S7"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-xs border border-stone-200/90 dark:border-slate-800">
                    <thead>
                      <tr className="bg-[#F7F5F0] dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold">
                        <th className="p-2.5 border border-stone-200/90 dark:border-slate-800 text-left">Changed assumption</th>
                        <th className="p-2.5 border border-stone-200/90 dark:border-slate-800 text-left">Possible effect on the payoff ranking</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 font-semibold">Weak customer response to a unilateral price cut</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800">Payoff 12 may fall, so cutting may no longer beat maintaining when the rival maintains.</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 font-semibold">Capacity limits prevent serving captured demand</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800">The gain from unilateral cutting becomes smaller.</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 font-semibold">Discounting causes severe margin or brand damage</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800">Mutual cutting becomes still less attractive, and unilateral cutting also loses appeal.</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800 font-semibold">Strong differentiation or customer loyalty</td>
                        <td className="p-2.5 border border-stone-200/90 dark:border-slate-800">Maintaining against a cutting rival is less damaging than payoff 2.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </EditorialSection>
            </div>
          )}

          {selectedWeek.id === 2 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Extensive Form, Backward Induction &amp; Subgame Perfect Nash Equilibrium"
                summary="Kuhn's Theorem, step-by-step subgame pruning, and the interactive entry deterrence tree."
                meta="Formal Analysis · Class 3"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div>
                  <GameTreeDiagram initialPresetId="entry_deterrence" />
                </div>

                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-2 text-slate-800 dark:text-slate-200">
                  <div className="text-blue-900 dark:text-blue-200 font-semibold">Backward Induction Derivation</div>
                  <div><strong>Step 1 (Subgame at Node 2):</strong> <MathTex tex="u_I(\text{Accommodate}) = 2 > -1 = u_I(\text{Fight}) \implies a_I^*(\text{Enter}) = \text{Accommodate}" />.</div>
                  <div><strong>Step 2 (Pruning Node 2):</strong> Replace Node 2 with continuation payoff vector <MathTex tex="(2, 2)" />.</div>
                  <div><strong>Step 3 (Entrant at Node 1):</strong> <MathTex tex="u_E(\text{Enter}) = 2 > 0 = u_E(\text{Stay Out}) \implies \text{SPNE} = (\text{Enter}, \text{Accommodate})" />.</div>
                </div>
              </EditorialSection>
            </div>
          )}

          {selectedWeek.id === 3 && (
            <div className="border-t border-stone-200/90 dark:border-slate-800">
              <EditorialSection
                title="1. Nash Equilibrium Formal Definition &amp; Interactive IESDS Matrix"
                summary="Best-response fixed-point definition and step-by-step iterated elimination of dominated strategies."
                meta="Nash (1950)"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs space-y-2 text-slate-900 dark:text-slate-100">
                  <div className="text-blue-900 dark:text-blue-200 font-semibold">Nash Equilibrium Definition (Nash, 1950)</div>
                  <MathTex display tex="s_i^* \in BR_i(s_{-i}^*) \iff u_i(s_i^*, s_{-i}^*) \ge u_i(s_i, s_{-i}^*) \quad \forall s_i \in S_i,\; \forall i \in N" />
                </div>

                <div>
                  <DominanceSolvableMatrix initialPresetId="classic_3x3" />
                </div>
              </EditorialSection>

              <EditorialSection
                title="2. Oligopoly Models: Cournot Quantity vs. Bertrand Price Competition"
                summary="Contrast positive Cournot margins against zero-profit Bertrand undercutting."
                meta="Class 4"
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between">
                      <span>Cournot Duopoly (Quantity)</span>
                      <span className="text-xs text-blue-800 dark:text-blue-300 font-medium">Strategic Substitutes</span>
                    </div>
                    <div className="text-slate-900 dark:text-slate-100 space-y-1 bg-white dark:bg-slate-900 p-3 rounded border border-stone-200/90 dark:border-slate-800">
                      <MathTex display tex="q_1^* = q_2^* = \frac{a - c}{3b}, \qquad P^* = \frac{a + 2c}{3} > MC" />
                    </div>
                  </div>

                  <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-800/60 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between">
                      <span>Bertrand Duopoly (Price)</span>
                      <span className="text-xs text-rose-800 dark:text-rose-300 font-medium">The Bertrand Trap</span>
                    </div>
                    <div className="text-slate-900 dark:text-slate-100 space-y-1 bg-white dark:bg-slate-900 p-3 rounded border border-stone-200/90 dark:border-slate-800">
                      <MathTex display tex="p_1^* = p_2^* = c = MC, \qquad \Pi_1^* = \Pi_2^* = 0" />
                    </div>
                  </div>
                </div>
              </EditorialSection>
            </div>
          )}
        </div>
      )}

            {/* ========================================================================= */}
            {/* MODE 2B: SIDE-BY-SIDE INTUITION ↔ FORMAL MATH LEDGER */}
            {/* ========================================================================= */}
            {learningMode === "compare" && (
              <div className="space-y-8 animate-fadeIn">
                <IntuitionMathLedger
                  weekId={selectedWeek.id}
                  weekTitle={selectedWeek.title}
                  onNavigateToWeek={onSelectWeek}
                />
                <WeeklyConceptDiagram weekId={selectedWeek.id} />
                <WorkedDerivationPlayer
                  weekId={selectedWeek.id}
                  onNavigateToWeek={onSelectWeek}
                />
              </div>
            )}
          </div>

          <ExpositionOutlineRail
            containerRef={notesContainerRef}
            scanKey={`${selectedWeek.id}-${learningMode}`}
            showExpandControl={learningMode === "beginner" || learningMode === "formal"}
            isAllExpanded={expandSignal?.mode === "expand"}
            onToggleExpandAll={toggleExpandAll}
            showGlossary={showJargonBuster}
            onToggleGlossary={() => setShowJargonBuster((prev) => !prev)}
            onJumpToLab={
              onNavigateToWeek
                ? () => onNavigateToWeek(selectedWeek.id, "simulator")
                : undefined
            }
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 3: BUSINESS CASES & EXECUTIVE PLAYBOOK */}
      {/* ========================================================================= */}
      {learningMode === "cases" && (
        <ElaboratedBusinessCasesView
          currentWeekId={selectedWeek.id}
          onSelectWeek={onSelectWeek}
        />
      )}

      {/* ========================================================================= */}
      {/* MODE 4: FULL OFFICIAL MARKDOWN RECAP */}
      {/* ========================================================================= */}
      {learningMode === "fullRecap" && (
        <MarkdownRecapViewer
          currentWeekId={selectedWeek.id}
          onSelectWeek={onSelectWeek}
        />
      )}

      {/* FOOTER CORE CONCEPTS & CASES */}
      <div className="pt-6 border-t border-stone-200/90 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="space-y-2">
          <h4 className="font-serif text-sm font-semibold text-slate-900 dark:text-slate-100">
            Curriculum Core Concepts
          </h4>
          <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
            {selectedWeek.coreConcepts.map((c, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-slate-600 dark:text-slate-400" aria-hidden="true">•</span>
                <span>
                  <AnnotatedProse text={c} onNavigateToWeek={onSelectWeek} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 flex flex-col justify-between">
          <div>
            <h4 className="font-serif text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
              Real-World Strategic Applications
            </h4>
            <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
              {selectedWeek.businessCases.map((c, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-slate-600 dark:text-slate-400" aria-hidden="true">•</span>
                  <span>
                    <AnnotatedProse text={c} onNavigateToWeek={onSelectWeek} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => setLearningMode("cases")}
            className="mt-3 text-xs font-medium text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-200 self-start transition-colors"
          >
            Open 4-Pillar Case Dossiers &amp; Sources →
          </button>
        </div>
      </div>
    </div>
  );
};
