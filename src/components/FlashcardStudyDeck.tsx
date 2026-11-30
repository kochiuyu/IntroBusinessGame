import React, { useCallback, useEffect, useMemo, useState } from "react";
import { MathTex } from "./MathTex";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";
import {
  buildCanonicalStudyDeck,
  isFlashcardDue,
  scheduleFlashcardReview,
  type FlashcardProgressRecord,
  type FlashcardRating,
  type StudyCardItem,
} from "../utils/studyToolsStorage";
import { AnnotatedProse } from "./GlossaryTerm";
import { useGlossaryDictionary } from "../contexts/GlossaryDictionaryContext";
import { findBestGlossaryEntryForText } from "../utils/glossaryEnricher";

interface FlashcardStudyDeckProps {
  progress: Record<string, FlashcardProgressRecord>;
  onUpdateProgress: (next: Record<string, FlashcardProgressRecord>) => void;
  onNavigateToWeek?: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  onAnnouncement?: (msg: string) => void;
}

type MasteryFilter = "due" | "all" | "learning" | "mastered";
type PromptDirection = "concept-first" | "formula-first";

export const FlashcardStudyDeck: React.FC<FlashcardStudyDeckProps> = ({
  progress,
  onUpdateProgress,
  onNavigateToWeek,
  onAnnouncement,
}) => {
  const glossary = useGlossaryDictionary();
  const allCards = useMemo(() => buildCanonicalStudyDeck(), []);
  const availableWeeks = useMemo(
    () => Array.from(new Set<number>(allCards.map((c) => c.weekId))).sort((a, b) => a - b),
    [allCards]
  );

  const [weekFilter, setWeekFilter] = useState<number | "all">("all");
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>("due");
  const [promptDirection, setPromptDirection] = useState<PromptDirection>("concept-first");
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [sessionReviewedCount, setSessionReviewedCount] = useState<number>(0);
  const [requeuedIds, setRequeuedIds] = useState<string[]>([]);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const weekScopedCards = useMemo(() => {
    if (weekFilter === "all") return allCards;
    return allCards.filter((c) => c.weekId === weekFilter);
  }, [allCards, weekFilter]);

  const deckStats = useMemo(() => {
    const now = Date.now();
    let due = 0;
    let learning = 0;
    let mastered = 0;
    for (const card of weekScopedCards) {
      const rec = progress[card.id];
      if (rec?.status === "mastered") mastered++;
      else if (rec?.status === "learning") learning++;
      if (isFlashcardDue(rec, now)) due++;
    }
    return {
      total: weekScopedCards.length,
      due,
      learning,
      mastered,
      masteredPct:
        weekScopedCards.length > 0 ? Math.round((mastered / weekScopedCards.length) * 100) : 0,
    };
  }, [weekScopedCards, progress]);

  const activeDeck = useMemo<StudyCardItem[]>(() => {
    const now = Date.now();
    let list = weekScopedCards.filter((card) => {
      if (promptDirection === "formula-first" && !card.formulaLatex) {
        return false;
      }
      const rec = progress[card.id];
      if (masteryFilter === "due") {
        return isFlashcardDue(rec, now) || requeuedIds.includes(card.id);
      }
      if (masteryFilter === "learning") {
        return rec?.status === "learning";
      }
      if (masteryFilter === "mastered") {
        return rec?.status === "mastered";
      }
      return true;
    });

    if (shuffleSeed > 0) {
      // Deterministic Fisher-Yates shuffle seeded by shuffleSeed
      const copy = [...list];
      let s = shuffleSeed * 2654435761;
      for (let i = copy.length - 1; i > 0; i--) {
        s = (s * 1664525 + 1013904223) >>> 0;
        const j = s % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      list = copy;
    }

    return list;
  }, [weekScopedCards, masteryFilter, promptDirection, progress, requeuedIds, shuffleSeed]);

  useEffect(() => {
    setCurrentIndex((prev) => {
      if (activeDeck.length === 0) return 0;
      return Math.min(prev, activeDeck.length - 1);
    });
  }, [activeDeck.length]);

  const currentCard = activeDeck[currentIndex] ?? null;
  const currentRecord = currentCard ? progress[currentCard.id] : undefined;
  const linkedGlossaryEntry = useMemo(
    () =>
      currentCard
        ? findBestGlossaryEntryForText(currentCard.title, currentCard.weekId)
        : null,
    [currentCard]
  );
  const excludeSelfTermIds = useMemo(
    () => (linkedGlossaryEntry ? [linkedGlossaryEntry.id] : undefined),
    [linkedGlossaryEntry]
  );

  const handleRate = useCallback(
    (rating: FlashcardRating) => {
      if (!currentCard) return;
      const updatedRecord = scheduleFlashcardReview(progress[currentCard.id], rating);
      onUpdateProgress({
        ...progress,
        [currentCard.id]: updatedRecord,
      });

      setSessionReviewedCount((c) => c + 1);
      setIsFlipped(false);

      if (rating === "again") {
        setRequeuedIds((prev) =>
          prev.includes(currentCard.id) ? prev : [...prev, currentCard.id]
        );
        if (activeDeck.length > 1) {
          setCurrentIndex((idx) => (idx + 1) % activeDeck.length);
        }
        onAnnouncement?.(`Re-queued "${currentCard.title}" for another pass.`);
      } else {
        setRequeuedIds((prev) => prev.filter((id) => id !== currentCard.id));
        if (masteryFilter !== "due") {
          setCurrentIndex((idx) =>
            activeDeck.length > 0 ? (idx + 1) % activeDeck.length : 0
          );
        }
        onAnnouncement?.(
          rating === "mastered"
            ? `Marked "${currentCard.title}" as Mastered.`
            : `Scheduled "${currentCard.title}" for next review.`
        );
      }
    },
    [currentCard, progress, onUpdateProgress, activeDeck.length, masteryFilter, onAnnouncement]
  );

  const handleStep = useCallback(
    (delta: number) => {
      if (activeDeck.length === 0) return;
      setIsFlipped(false);
      setCurrentIndex((idx) => (idx + delta + activeDeck.length) % activeDeck.length);
    },
    [activeDeck.length]
  );

  // Keyboard shortcuts when studying flashcards
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (glossary?.isOpen) return;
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
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.code === "Space" && currentCard) {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleStep(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleStep(-1);
      } else if (isFlipped && e.key === "1") {
        e.preventDefault();
        handleRate("again");
      } else if (isFlipped && e.key === "2") {
        e.preventDefault();
        handleRate("good");
      } else if (isFlipped && e.key === "3") {
        e.preventDefault();
        handleRate("mastered");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentCard, isFlipped, handleRate, handleStep, glossary?.isOpen]);

  const handleResetProgress = () => {
    onUpdateProgress({});
    setRequeuedIds([]);
    setSessionReviewedCount(0);
    setCurrentIndex(0);
    setIsFlipped(false);
    setConfirmReset(false);
    onAnnouncement?.("Flashcard mastery progress reset.");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Filter & Prompt Direction Controls */}
      <div className="space-y-3 pb-4 border-b border-stone-200/90 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Mastery Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter flashcards by mastery status"
            className="flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950 border border-stone-200/90 dark:border-slate-800 text-xs overflow-x-auto max-w-full"
          >
            {(
              [
                { id: "due", label: `Due (${deckStats.due})` },
                { id: "all", label: `All (${deckStats.total})` },
                { id: "learning", label: `Learning (${deckStats.learning})` },
                { id: "mastered", label: `Mastered (${deckStats.mastered})` },
              ] as Array<{ id: MasteryFilter; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={masteryFilter === opt.id}
                onClick={() => {
                  setMasteryFilter(opt.id);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  masteryFilter === opt.id
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Direction & Shuffle */}
          <div className="flex items-center gap-2 flex-wrap">
            <div
              role="group"
              aria-label="Flashcard prompt direction"
              className="flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950 border border-stone-200/90 dark:border-slate-800 text-xs"
            >
              <button
                type="button"
                aria-pressed={promptDirection === "concept-first"}
                onClick={() => {
                  setPromptDirection("concept-first");
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  promptDirection === "concept-first"
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                Concept → Formula
              </button>
              <button
                type="button"
                aria-pressed={promptDirection === "formula-first"}
                onClick={() => {
                  setPromptDirection("formula-first");
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  promptDirection === "formula-first"
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                Formula → Concept
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="px-3 py-1.5 min-h-[34px] rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              Shuffle Deck
            </button>

            {glossary && (
              <>
                <button
                  type="button"
                  role="switch"
                  aria-checked={glossary.highlightsEnabled}
                  onClick={glossary.toggleHighlights}
                  title="Toggle automatic glossary links on revealed flashcard definitions"
                  className={`px-3 py-1.5 min-h-[34px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    glossary.highlightsEnabled
                      ? "border-blue-200 dark:border-blue-800/80 bg-blue-50/80 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200"
                      : "border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                  }`}
                >
                  Term Links: {glossary.highlightsEnabled ? "On" : "Off"}
                </button>

                <button
                  type="button"
                  onClick={() => glossary.openDictionary()}
                  aria-haspopup="dialog"
                  className="px-3 py-1.5 min-h-[34px] rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Term Dictionary
                </button>
              </>
            )}
          </div>
        </div>

        {/* Class Filter Strip */}
        <div
          role="group"
          aria-label="Filter flashcards by class"
          className="flex items-center gap-1.5 flex-wrap text-xs"
        >
          <button
            type="button"
            aria-pressed={weekFilter === "all"}
            onClick={() => {
              setWeekFilter("all");
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
              weekFilter === "all"
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                : "bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            All Classes
          </button>
          {availableWeeks.map((wId) => (
            <button
              key={wId}
              type="button"
              aria-pressed={weekFilter === wId}
              onClick={() => {
                setWeekFilter(wId);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`px-2.5 py-1 rounded-md font-mono tabular-nums font-medium transition-colors whitespace-nowrap cursor-pointer ${
                weekFilter === wId
                  ? "bg-blue-800 dark:bg-blue-500 text-white font-semibold"
                  : "bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              {formatClassShort(wId)}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout: Study Stage (left) + Recall Telemetry & Queue (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Study Stage (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {currentCard ? (
            <>
              <div className="rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/70 p-6 sm:p-8 min-h-[340px] flex flex-col justify-between gap-6">
                {/* Quiet Unboxed Card Metadata Line */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                      {formatClassLabel(currentCard.weekId)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {currentRecord?.status === "mastered"
                        ? "Mastered"
                        : currentRecord?.status === "learning"
                          ? "In Review"
                          : "New Concept"}
                    </span>
                  </div>
                  <span className="font-mono tabular-nums">
                    Card {currentIndex + 1} of {activeDeck.length}
                  </span>
                </div>

                {/* Front Prompt */}
                <div className="space-y-4 py-2">
                  {promptDirection === "concept-first" ? (
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-slate-950 dark:text-slate-50 leading-snug text-balance">
                        {currentCard.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Recall the formal condition, equilibrium intuition, and key strategic trap before revealing.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Identify the game-theoretic model and managerial intuition:
                      </div>
                      {currentCard.formulaLatex && (
                        <div className="py-4 px-5 rounded-xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 overflow-x-auto text-slate-950 dark:text-slate-50">
                          <MathTex math={currentCard.formulaLatex} display />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Revealed Back Side */}
                  {isFlipped && (
                    <div className="pt-5 border-t border-stone-200/90 dark:border-slate-800 space-y-4 animate-fadeIn">
                      {promptDirection === "formula-first" && (
                        <h4 className="font-serif text-xl font-semibold text-slate-950 dark:text-slate-50">
                          {currentCard.title}
                        </h4>
                      )}

                      {promptDirection === "concept-first" && currentCard.formulaLatex && (
                        <div className="py-3.5 px-4 rounded-xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 overflow-x-auto text-slate-950 dark:text-slate-50">
                          <MathTex math={currentCard.formulaLatex} display />
                        </div>
                      )}

                      <div className="space-y-2.5 text-sm leading-relaxed max-w-[66ch]">
                        <p className="text-slate-800 dark:text-slate-200">
                          <strong className="font-semibold text-slate-950 dark:text-white">
                            Core Definition:{" "}
                          </strong>
                          <AnnotatedProse
                            text={currentCard.shortDefinition}
                            excludeTermIds={excludeSelfTermIds}
                            maxTerms={5}
                          />
                        </p>
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="font-semibold text-slate-950 dark:text-white">
                            Strategic Reading:{" "}
                          </strong>
                          <AnnotatedProse
                            text={currentCard.strategicTakeaway}
                            excludeTermIds={excludeSelfTermIds}
                            maxTerms={5}
                          />
                        </p>
                        {currentCard.commonTrap && (
                          <p className="text-amber-900 dark:text-amber-300 text-xs sm:text-[13px] pt-1">
                            <strong className="font-semibold">Exam Pitfall: </strong>
                            <AnnotatedProse
                              text={currentCard.commonTrap}
                              excludeTermIds={excludeSelfTermIds}
                              maxTerms={4}
                            />
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Footer */}
                <div className="pt-4 border-t border-stone-200/90 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  {!isFlipped ? (
                    <button
                      type="button"
                      onClick={() => setIsFlipped(true)}
                      className="px-5 py-2.5 min-h-[40px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
                    >
                      Reveal Answer · Space
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleRate("again")}
                        className="px-3.5 py-2 min-h-[40px] rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 text-xs font-semibold hover:bg-amber-100/80 dark:hover:bg-amber-950/70 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        1 · Again (This Session)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRate("good")}
                        className="px-3.5 py-2 min-h-[40px] rounded-lg border border-blue-300 dark:border-blue-700 bg-blue-50/70 dark:bg-blue-950/40 text-blue-950 dark:text-blue-200 text-xs font-semibold hover:bg-blue-100/80 dark:hover:bg-blue-950/70 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        2 · Good (+2d)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRate("mastered")}
                        className="px-3.5 py-2 min-h-[40px] rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        3 · Mastered (+7d)
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous flashcard"
                      className="px-3 py-2 min-h-[38px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next flashcard"
                      className="px-3 py-2 min-h-[38px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>

              {(onNavigateToWeek || glossary) && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 px-1">
                  <span>Need the formal proof or MBA business case?</span>
                  <div className="flex flex-wrap items-center gap-3">
                    {glossary && (
                      <button
                        type="button"
                        onClick={() => {
                          if (linkedGlossaryEntry) {
                            glossary.openTermOverlay(linkedGlossaryEntry.id);
                          } else {
                            glossary.openDictionary(currentCard.title);
                          }
                        }}
                        className="font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Inspect Derivation &amp; Business Context →
                      </button>
                    )}
                    {onNavigateToWeek && (
                      <button
                        type="button"
                        onClick={() => onNavigateToWeek(currentCard.weekId, "notes")}
                        className="font-medium text-slate-700 dark:text-slate-300 hover:text-blue-800 dark:hover:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Open {formatClassLabel(currentCard.weekId)} Notes →
                      </button>
                    )}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/70 p-8 text-center space-y-4">
              <div className="font-serif text-xl font-semibold text-slate-950 dark:text-slate-50">
                {masteryFilter === "due"
                  ? "All Due Cards Reviewed"
                  : "No Cards Match This Filter"}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                {masteryFilter === "due"
                  ? "You have cleared every scheduled card in this scope. Switch to All Cards for extra pre-exam drilling or move to another class."
                  : "Try widening the class filter or switching prompt direction to see available concepts."}
              </p>
              <div className="flex items-center justify-center gap-2 pt-1 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    setMasteryFilter("all");
                    setCurrentIndex(0);
                    setIsFlipped(false);
                  }}
                  className="px-4 py-2 min-h-[38px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 cursor-pointer"
                >
                  Practice All Cards ({deckStats.total})
                </button>
                {weekFilter !== "all" && (
                  <button
                    type="button"
                    onClick={() => {
                      setWeekFilter("all");
                      setCurrentIndex(0);
                    }}
                    className="px-4 py-2 min-h-[38px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Show All Classes
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Zone: Recall Telemetry & Controls (4 cols) */}
        <aside className="lg:col-span-4 rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-serif text-base font-semibold text-slate-950 dark:text-slate-50">
                Recall Mastery
              </span>
              <span className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {deckStats.masteredPct}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Flashcard mastery percentage"
              aria-valuenow={deckStats.masteredPct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-full h-1.5 rounded-full bg-stone-200/90 dark:bg-slate-800 overflow-hidden"
            >
              <div
                className="h-full bg-emerald-700 dark:bg-emerald-400 transition-all duration-200"
                style={{ width: `${deckStats.masteredPct}%` }}
              />
            </div>
          </div>

          <dl className="divide-y divide-stone-200/80 dark:divide-slate-800 border-t border-b border-stone-200/80 dark:border-slate-800 text-xs">
            <div className="py-2.5 flex items-center justify-between">
              <dt className="text-slate-600 dark:text-slate-400">Due for Review</dt>
              <dd className="font-mono font-semibold text-amber-800 dark:text-amber-300 tabular-nums">
                {deckStats.due}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <dt className="text-slate-600 dark:text-slate-400">In Learning Queue</dt>
              <dd className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                {deckStats.learning}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <dt className="text-slate-600 dark:text-slate-400">Mastered Concepts</dt>
              <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {deckStats.mastered} / {deckStats.total}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <dt className="text-slate-600 dark:text-slate-400">Reviewed This Session</dt>
              <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {sessionReviewedCount}
              </dd>
            </div>
          </dl>

          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
            <div className="font-semibold text-slate-800 dark:text-slate-200">
              Keyboard Controls
            </div>
            <p className="leading-relaxed">
              Press <kbd className="font-mono px-1 py-0.5 rounded bg-[#F7F5F0] dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">Space</kbd> to flip, then{" "}
              <kbd className="font-mono px-1 py-0.5 rounded bg-[#F7F5F0] dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">1</kbd>{" "}
              <kbd className="font-mono px-1 py-0.5 rounded bg-[#F7F5F0] dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">2</kbd>{" "}
              <kbd className="font-mono px-1 py-0.5 rounded bg-[#F7F5F0] dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">3</kbd> to rate recall.
            </p>
          </div>

          {Object.keys(progress).length > 0 && (
            <div className="pt-2 border-t border-stone-200/80 dark:border-slate-800">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Reset Flashcard Progress
                </button>
              ) : (
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-rose-700 dark:text-rose-400 font-medium">
                    Clear all recall history?
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2 py-1 rounded border border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleResetProgress}
                      className="px-2.5 py-1 rounded bg-rose-700 text-white font-semibold cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
