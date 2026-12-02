import React, { lazy, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { formatClassLabel } from "../utils/classLabeling";
import type { ExamAttemptRecord, MistakeEntry } from "./ExamAndMistakeWorkbench";
import type { EvaluatedCompetencyBadge } from "../data/competencyBadges";
import { OverviewCompetencyStrip } from "./SidebarCompetencyPanel";
import type { QuizModuleBreakdownItem } from "./QuizProgressWidget";
import { LazyChunkBoundary } from "./LazyChunkBoundary";
import {
  DeferredSectionPlaceholder,
  ViewportDeferredSection,
} from "./ViewportDeferredSection";
import {
  EDITORIAL_ARTWORK,
  EditorialArtPlate,
} from "../data/editorialArtwork";
import { BEGINNER_STRIP_DISMISSED_KEY } from "../data/beginnerPrimerData";

const LazyStrategicJourneyRoadmap = lazy(() =>
  import("./StrategicJourneyRoadmap").then((m) => ({
    default: m.StrategicJourneyRoadmap,
  }))
);

const LazyVerticalScrollTimeline = lazy(() =>
  import("./VerticalScrollTimeline").then((m) => ({
    default: m.VerticalScrollTimeline,
  }))
);

const LazyStrategicMilestonesBar = lazy(() =>
  import("./StrategicMilestonesBar").then((m) => ({
    default: m.StrategicMilestonesBar,
  }))
);

const LazyQuizProgressWidget = lazy(() =>
  import("./QuizProgressWidget").then((m) => ({
    default: m.QuizProgressWidget,
  }))
);

const LazyAppendixVisuals = lazy(() =>
  import("./AppendixVisuals").then((m) => ({
    default: m.AppendixVisuals,
  }))
);

export interface OverviewWeekItem {
  id: number;
  title: string;
  chineseTitle?: string;
  duration: string;
  coreConcepts: string[];
  slidePath?: string;
  pageCount?: number;
}

interface OverviewRoadmapViewProps {
  curriculum: OverviewWeekItem[];
  completedWeeks: number[];
  totalQuizAnswered: number;
  totalQuizCorrect: number;
  totalQuizCount: number;
  mistakeBank: Record<string, MistakeEntry>;
  examHistory: ExamAttemptRecord[];
  onToggleWeekCompleted: (weekId: number) => void;
  onResetAllProgress: () => void;
  onOpenWeek: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  onPresentWeek: (weekId: number) => void;
  onOpenTool: (tool: "matrix" | "oligopoly" | "tikz") => void;
  onOpenQuizMode: (mode: "practice" | "exam" | "mistakes", weekFilter?: number | "all") => void;
  onPresentSlide?: (
    weekId: number,
    opts: { section: "main" | "appendix"; slideIndex: number }
  ) => void;
  onOpenVisualLibrary?: () => void;
  onOpenBeginnerPrimer?: (initialTab?: "primer" | "symbols") => void;
  beginnerPrimerCompleted?: boolean;
  onAnnouncement?: (msg: string) => void;
  quizModuleBreakdown?: QuizModuleBreakdownItem[];
  competencyBadges?: EvaluatedCompetencyBadge[];
  onTriggerCompetencyAction?: (action: { type: "week" | "quiz" | "exam"; weekId?: number }) => void;
}

type PhaseFilterId = "all" | "foundations" | "phase1" | "phase2" | "phase3" | "capstone";
type StudyScopeFilter = "all" | "completed" | "remaining";

const STUDY_SCOPE_STORAGE_KEY = "stgt_overview_study_scope_v1";

interface RoadmapPhase {
  id: Exclude<PhaseFilterId, "all">;
  index: string;
  shortLabel: string;
  title: string;
  thesis: string;
  weekIds: number[];
}

const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: "foundations",
    index: "00",
    shortLabel: "Foundations",
    title: "Strategic Diagnosis",
    thesis: "Classify players, move order, payoffs, and hidden information before selecting an analytical model.",
    weekIds: [0],
  },
  {
    id: "phase1",
    index: "01",
    shortLabel: "Phase I · Map",
    title: "Phase I: Map the Competitive Game",
    thesis: "Diagnose dominant-strategy traps, solve sequential trees via backward induction, and isolate simultaneous Nash equilibria.",
    weekIds: [1, 2, 3],
  },
  {
    id: "phase2",
    index: "02",
    shortLabel: "Phase II · Shape",
    title: "Phase II: Shape Rival Behavior",
    thesis: "Deploy randomized unpredictability, irreversible capital commitments, and repeated-game deterrence to alter market outcomes.",
    weekIds: [4, 5, 6],
  },
  {
    id: "phase3",
    index: "03",
    shortLabel: "Phase III · Deals",
    title: "Phase III: Auctions, Bargaining & Information",
    thesis: "Engineer bidding rules, bilateral surplus splits, and separating contracts under private values and hidden quality.",
    weekIds: [7, 8, 9, 10],
  },
  {
    id: "capstone",
    index: "04",
    shortLabel: "Capstone",
    title: "Course Conclusion & Executive Synthesis",
    thesis: "Integrate the 10-class diagnostic flowchart, formula ledger, and second-order incentive audits across multi-stage deals.",
    weekIds: [11],
  },
];

export const OverviewRoadmapView: React.FC<OverviewRoadmapViewProps> = ({
  curriculum,
  completedWeeks,
  totalQuizAnswered,
  totalQuizCorrect,
  totalQuizCount,
  mistakeBank,
  examHistory,
  onToggleWeekCompleted,
  onResetAllProgress,
  onOpenWeek,
  onPresentWeek,
  onOpenTool,
  onOpenQuizMode,
  onPresentSlide,
  onOpenVisualLibrary,
  onOpenBeginnerPrimer,
  beginnerPrimerCompleted = false,
  onAnnouncement,
  quizModuleBreakdown = [],
  competencyBadges = [],
  onTriggerCompetencyAction,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const syllabusIndexRef = useRef<HTMLDivElement | null>(null);
  const milestonesSectionRef = useRef<HTMLDivElement | null>(null);
  const [focusedMilestoneId, setFocusedMilestoneId] = useState<string | null>(null);
  const [milestoneFocusKey, setMilestoneFocusKey] = useState<number>(0);
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilterId>("all");
  const [beginnerStripDismissed, setBeginnerStripDismissed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem(BEGINNER_STRIP_DISMISSED_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [studyScopeFilter, setStudyScopeFilter] = useState<StudyScopeFilter>(() => {
    if (typeof window === "undefined") return "all";
    try {
      const saved = window.localStorage.getItem(STUDY_SCOPE_STORAGE_KEY);
      return saved === "remaining" || saved === "completed" ? saved : "all";
    } catch {
      return "all";
    }
  });
  const [syllabusIndexExpanded, setSyllabusIndexExpanded] = useState<boolean>(true);
  const [selectedJourneyWeekId, setSelectedJourneyWeekId] = useState<number>(() => {
    for (let id = 0; id <= 11; id++) {
      if (!completedWeeks.includes(id)) return id;
    }
    return 11;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STUDY_SCOPE_STORAGE_KEY, studyScopeFilter);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [studyScopeFilter]);

  const dismissBeginnerStrip = () => {
    setBeginnerStripDismissed(true);
    try {
      window.localStorage.setItem(BEGINNER_STRIP_DISMISSED_KEY, "true");
    } catch {
      // Ignore storage restrictions
    }
  };

  const weekById = useMemo(() => {
    const map: Record<number, OverviewWeekItem> = {};
    for (const w of curriculum) map[w.id] = w;
    return map;
  }, [curriculum]);

  const completedCount = completedWeeks.length;
  const totalModules = curriculum.length;
  const remainingModuleCount = Math.max(0, totalModules - completedCount);
  const progressPct = Math.round((completedCount / Math.max(1, totalModules)) * 100);

  const nextRecommendedWeekId = useMemo(() => {
    for (let id = 0; id <= 11; id++) {
      if (!completedWeeks.includes(id)) return id;
    }
    return 11;
  }, [completedWeeks]);

  const activeMistakeCount = useMemo(
    () => (Object.values(mistakeBank) as MistakeEntry[]).filter((entry) => !entry.resolved).length,
    [mistakeBank]
  );

  const latestExam = examHistory[0] ?? null;
  const quizAccuracyPct =
    totalQuizAnswered > 0 ? Math.round((totalQuizCorrect / totalQuizAnswered) * 100) : null;

  const hasAnyProgress =
    completedCount > 0 ||
    totalQuizAnswered > 0 ||
    Object.keys(mistakeBank).length > 0 ||
    examHistory.length > 0;

  const visiblePhases = useMemo(() => {
    if (phaseFilter === "all") return ROADMAP_PHASES;
    return ROADMAP_PHASES.filter((p) => p.id === phaseFilter);
  }, [phaseFilter]);

  const remainingCountByPhase = useMemo(() => {
    const counts: Record<PhaseFilterId, number> = {
      all: remainingModuleCount,
      foundations: 0,
      phase1: 0,
      phase2: 0,
      phase3: 0,
      capstone: 0,
    };
    for (const phase of ROADMAP_PHASES) {
      counts[phase.id] = phase.weekIds.filter(
        (id) => weekById[id] && !completedWeeks.includes(id)
      ).length;
    }
    return counts;
  }, [completedWeeks, remainingModuleCount, weekById]);

  const completedCountByPhase = useMemo(() => {
    const counts: Record<PhaseFilterId, number> = {
      all: completedCount,
      foundations: 0,
      phase1: 0,
      phase2: 0,
      phase3: 0,
      capstone: 0,
    };
    for (const phase of ROADMAP_PHASES) {
      counts[phase.id] = phase.weekIds.filter(
        (id) => weekById[id] && completedWeeks.includes(id)
      ).length;
    }
    return counts;
  }, [completedWeeks, completedCount, weekById]);

  const filteredPhaseTracks = useMemo(() => {
    return visiblePhases
      .map((phase) => {
        const allPhaseWeeks = phase.weekIds
          .map((id) => weekById[id])
          .filter(Boolean) as OverviewWeekItem[];
        const phaseDone = allPhaseWeeks.filter((w) => completedWeeks.includes(w.id)).length;
        const displayedWeeks =
          studyScopeFilter === "remaining"
            ? allPhaseWeeks.filter((w) => !completedWeeks.includes(w.id))
            : studyScopeFilter === "completed"
              ? allPhaseWeeks.filter((w) => completedWeeks.includes(w.id))
              : allPhaseWeeks;
        return {
          phase,
          allPhaseWeeks,
          phaseDone,
          displayedWeeks,
        };
      })
      .filter((track) => track.displayedWeeks.length > 0);
  }, [visiblePhases, weekById, completedWeeks, studyScopeFilter]);

  const filteredModuleCount = useMemo(
    () => filteredPhaseTracks.reduce((acc, t) => acc + t.displayedWeeks.length, 0),
    [filteredPhaseTracks]
  );

  const isSyllabusAutoExpanded = phaseFilter !== "all" || studyScopeFilter !== "all";
  const showSyllabusIndex = isSyllabusAutoExpanded || syllabusIndexExpanded;

  const handlePieFilterSelect = (nextScope: StudyScopeFilter) => {
    setStudyScopeFilter(nextScope);
    if (nextScope !== "all" && phaseFilter !== "all") {
      const phaseMatches =
        nextScope === "completed"
          ? completedCountByPhase[phaseFilter]
          : remainingCountByPhase[phaseFilter];
      const totalMatches = nextScope === "completed" ? completedCount : remainingModuleCount;
      if (phaseMatches === 0 && totalMatches > 0) {
        setPhaseFilter("all");
      }
    }
    if (nextScope !== "all") {
      setSyllabusIndexExpanded(true);
      window.requestAnimationFrame(() => {
        syllabusIndexRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  const handleJumpToMilestoneCase = (milestoneId: string) => {
    setFocusedMilestoneId(milestoneId);
    setMilestoneFocusKey((prev) => prev + 1);
    window.requestAnimationFrame(() => {
      milestonesSectionRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* ================================================================ */}
      {/* SECTION 1: EDITORIAL MASTHEAD HERO + FRAMED ARTWORK PLATE        */}
      {/* ================================================================ */}
      <section className="bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-5 sm:px-8 lg:px-10 py-6 sm:py-8 space-y-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          {/* Left: Editorial Masthead (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Executive Master &amp; MBA</span>
                <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">·</span>
                <span>Prof. Chiu Yu Ko</span>
                <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400 font-semibold">12 Modules (C1–C12)</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-[2.25rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-[1.14] text-balance">
                Strategic Thinking: Game Theory for Business Strategy
              </h1>

              <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-[1.68] max-w-[56ch]">
                A structured twelve-class executive curriculum and capstone synthesis covering competitive
                pricing, sequential commitment, repeated deterrence, auctions, bilateral bargaining,
                and asymmetric information.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenWeek(nextRecommendedWeekId, "notes")}
                  className="px-4 py-2.5 min-h-[40px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {completedCount === 0
                    ? "Start with Class 1"
                    : completedCount >= totalModules
                      ? "Review Class 12 Synthesis"
                      : `Continue ${formatClassLabel(nextRecommendedWeekId)}`}
                </button>
                {onOpenBeginnerPrimer && (
                  <button
                    type="button"
                    onClick={() => onOpenBeginnerPrimer("primer")}
                    className="px-4 py-2.5 min-h-[40px] text-xs font-medium text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/80 bg-blue-50/60 dark:bg-blue-950/35 hover:bg-blue-100/70 dark:hover:bg-blue-950/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {beginnerPrimerCompleted
                      ? "Prerequisites & Symbols"
                      : "Math & Econ Prerequisites"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenQuizMode("exam")}
                  className="px-4 py-2.5 min-h-[40px] text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white border border-stone-200 dark:border-slate-700 hover:bg-stone-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Timed Mock Exam
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTool("oligopoly")}
                  className="px-3 py-2.5 min-h-[40px] text-xs font-medium text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Oligopoly Solver →
                </button>
              </div>

              {/* Three-Step Method Micro-Index */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-200/90 dark:border-slate-800 text-xs">
                <div className="space-y-0.5">
                  <div className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
                    01. Diagnose
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 leading-snug">
                    Players, timing &amp; private facts
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
                    02. Formalize
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 leading-snug">
                    Matrices, trees &amp; payoff curves
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
                    03. Solve
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 leading-snug">
                    Equilibria &amp; incentive audits
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Dedicated Full-Height Editorial Art Plate (5 cols) */}
          <div className="lg:col-span-5 flex">
            <EditorialArtPlate
              art={EDITORIAL_ARTWORK.masthead}
              className="h-52 sm:h-60 lg:h-full min-h-[240px] w-full"
              showPlateCaption
              priority
              caption="Strategic Thinking · Architectural Blueprint"
            />
          </div>
        </div>

        {/* ================================================================ */}
        {/* FULL-WIDTH 4-COLUMN TYPOGRAPHIC READINESS LEDGER                 */}
        {/* ================================================================ */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 xl:gap-0 xl:divide-x xl:divide-stone-200/90 dark:xl:divide-slate-800 pt-6 border-t border-stone-200/90 dark:border-slate-800">
          <div className="space-y-1.5 xl:pr-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Modules Studied
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
                {completedCount}/{totalModules}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                ({progressPct}%)
              </span>
            </div>
            <div className="w-full h-1.5 bg-stone-200/90 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-800 dark:bg-blue-400 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="space-y-1.5 xl:px-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Practice Accuracy
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
                {quizAccuracyPct !== null ? `${quizAccuracyPct}%` : "—"}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {totalQuizAnswered}/{totalQuizCount} drills
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuizMode("practice")}
              className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Open Practice Drills →
            </button>
          </div>

          <div className="space-y-1.5 xl:px-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Active Mistake Queue
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className={`text-2xl font-bold font-mono tabular-nums ${
                  activeMistakeCount > 0
                    ? "text-amber-700 dark:text-amber-400"
                    : "text-emerald-700 dark:text-emerald-400"
                }`}
              >
                {activeMistakeCount}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {activeMistakeCount === 0 ? "All clear" : "items to resolve"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuizMode("mistakes")}
              className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Review Weak Areas →
            </button>
          </div>

          <div className="space-y-1.5 xl:pl-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Latest Mock Exam
            </div>
            {latestExam ? (
              <>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
                    {Math.round((latestExam.correctCount / latestExam.totalQuestions) * 100)}%
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {latestExam.correctCount}/{latestExam.totalQuestions}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuizMode("exam")}
                  className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  New Mock Exam →
                </button>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 pt-1">
                  Not attempted yet
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuizMode("exam")}
                  className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Start Timed Exam →
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* OPTIONAL DISMISSIBLE ECON & MATH PREREQUISITES STRIP */}
      {onOpenBeginnerPrimer && !beginnerStripDismissed && (
        <section
          aria-label="Econ and math prerequisites and symbol guide"
          className="bg-[#FBF9F5] dark:bg-slate-900/90 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-5 sm:px-8 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="space-y-1 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-blue-800 dark:text-blue-400">
                No Economics Background?
              </span>
              <span aria-hidden="true">·</span>
              <span>4 quantitative tools assumed in Classes 4–11</span>
              <span aria-hidden="true">·</span>
              <span>Zero overlap with Class 1</span>
              {beginnerPrimerCompleted && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">
                    Completed
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Interactive warm-up on demand &amp; profit (<span className="font-mono text-xs">π</span>),
              expected value algebra, patience (<span className="font-mono text-xs">δ</span>), and
              threshold checks—plus all 16 course symbols anytime via{" "}
              <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                B
              </kbd>
              .
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <button
              type="button"
              onClick={() => onOpenBeginnerPrimer("primer")}
              className="px-3.5 py-2 min-h-[38px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              4 Math Prerequisites
            </button>
            <button
              type="button"
              onClick={() => onOpenBeginnerPrimer("symbols")}
              className="px-3.5 py-2 min-h-[38px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Symbol Decoder (16)
            </button>
            <button
              type="button"
              onClick={dismissBeginnerStrip}
              aria-label="Dismiss prerequisites orientation banner"
              className="px-2.5 py-2 min-h-[38px] rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* SECTION 2: UNIFIED 12-WEEK INTERACTIVE VISUAL COURSE ROADMAP     */}
      {/* ================================================================ */}
      <section className="bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-5 sm:px-8 lg:px-10 py-6 sm:py-8 space-y-6">
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>
                  {studyScopeFilter === "remaining"
                    ? "Pending Study Plan"
                    : studyScopeFilter === "completed"
                      ? "Completed Curriculum"
                      : "Curriculum Progression · Classes 1–12"}
                </span>
                <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono tabular-nums">
                  {studyScopeFilter === "remaining"
                    ? `${remainingModuleCount} of ${totalModules} modules pending`
                    : studyScopeFilter === "completed"
                      ? `${completedCount} of ${totalModules} modules completed`
                      : `${completedCount} of ${totalModules} studied`}
                </span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight">
                Visual Course Roadmap
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              {/* Interactive Curriculum Scope Segmented Toggle */}
              <div
                role="group"
                aria-label="Filter roadmap by completion status"
                className="inline-flex items-center p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800"
              >
                <button
                  type="button"
                  aria-pressed={studyScopeFilter === "all"}
                  onClick={() => setStudyScopeFilter("all")}
                  className={`px-3 py-1.5 min-h-[34px] text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                    studyScopeFilter === "all"
                      ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold border border-stone-200/90 dark:border-slate-700"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium border border-transparent"
                  }`}
                >
                  All{" "}
                  <span className="font-mono tabular-nums text-[11px] opacity-75">
                    ({totalModules})
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed={studyScopeFilter === "completed"}
                  onClick={() => setStudyScopeFilter("completed")}
                  className={`px-3 py-1.5 min-h-[34px] text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                    studyScopeFilter === "completed"
                      ? "bg-white dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 font-semibold border border-emerald-300/80 dark:border-emerald-700/70"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium border border-transparent"
                  }`}
                >
                  Completed{" "}
                  <span className="font-mono tabular-nums text-[11px] opacity-75">
                    ({completedCount})
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed={studyScopeFilter === "remaining"}
                  onClick={() => setStudyScopeFilter("remaining")}
                  className={`px-3 py-1.5 min-h-[34px] text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                    studyScopeFilter === "remaining"
                      ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold border border-stone-200/90 dark:border-slate-700"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium border border-transparent"
                  }`}
                >
                  Pending{" "}
                  <span className="font-mono tabular-nums text-[11px] opacity-75">
                    ({remainingModuleCount})
                  </span>
                </button>
              </div>

              {hasAnyProgress && (
                <button
                  type="button"
                  onClick={onResetAllProgress}
                  className="text-xs text-rose-700 dark:text-rose-400 hover:text-rose-900 dark:hover:text-rose-300 font-medium underline whitespace-nowrap cursor-pointer"
                >
                  Reset Progress
                </button>
              )}
            </div>
          </div>

          {/* Editorial Underline Phase Filter Bar */}
          <div
            role="group"
            aria-label="Filter roadmap by course phase"
            className="flex items-center gap-6 border-b border-stone-200 dark:border-slate-800 overflow-x-auto text-[13px]"
          >
            {(
              [
                { id: "all", label: "All Phases" },
                { id: "foundations", label: "Foundations" },
                { id: "phase1", label: "Phase I" },
                { id: "phase2", label: "Phase II" },
                { id: "phase3", label: "Phase III" },
                { id: "capstone", label: "Capstone" },
              ] as const
            ).map((tab) => {
              const phaseScopedCount =
                studyScopeFilter === "completed"
                  ? completedCountByPhase[tab.id]
                  : remainingCountByPhase[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={phaseFilter === tab.id}
                  onClick={() => setPhaseFilter(tab.id)}
                  className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    phaseFilter === tab.id
                      ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                      : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                  }`}
                >
                  {tab.label}
                  {studyScopeFilter !== "all" && (
                    <span className="font-mono tabular-nums text-[11px] ml-1.5 opacity-75">
                      ({phaseScopedCount})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {/* Interactive 12-Class Strategic Thinking Visual Journey Map */}
          <ViewportDeferredSection
            sectionId="journey-roadmap"
            variant="roadmap"
            minHeightClass="min-h-[300px]"
            rootMargin="120px 0px"
            forceMount={isSyllabusAutoExpanded}
            title="Strategic Thinking Visual Journey Map"
          >
            <LazyChunkBoundary
              variant="simulator"
              fallback={
                <DeferredSectionPlaceholder
                  variant="roadmap"
                  minHeightClass="min-h-[300px]"
                  title="Strategic Thinking Visual Journey Map"
                />
              }
            >
              <LazyStrategicJourneyRoadmap
                curriculum={curriculum}
                phases={ROADMAP_PHASES}
                completedWeeks={completedWeeks}
                nextRecommendedWeekId={nextRecommendedWeekId}
                phaseFilter={phaseFilter}
                studyScopeFilter={studyScopeFilter}
                quizModuleBreakdown={quizModuleBreakdown}
                selectedWeekId={selectedJourneyWeekId}
                onSelectWeekId={setSelectedJourneyWeekId}
                onSelectPhaseFilter={setPhaseFilter}
                onToggleWeekCompleted={onToggleWeekCompleted}
                onOpenWeek={onOpenWeek}
                onPresentWeek={onPresentWeek}
                onOpenQuizMode={onOpenQuizMode}
              />
            </LazyChunkBoundary>
          </ViewportDeferredSection>
        </div>

        {/* Scroll-Synced 12-Class Vertical Progression Timeline */}
        <div
          ref={syllabusIndexRef}
          className="pt-5 border-t border-stone-200/90 dark:border-slate-800 space-y-5 scroll-mt-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50">
                  12-Class Interactive Progression Timeline
                </h3>
                <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                  {filteredModuleCount} of {totalModules} modules
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {studyScopeFilter === "completed"
                  ? `Scroll-synced view of completed modules (${filteredModuleCount} of ${totalModules}) and unlocked milestones.`
                  : studyScopeFilter === "remaining"
                    ? `Scroll-synced view of pending modules (${filteredModuleCount} of ${totalModules}) and upcoming milestone gates.`
                    : "Scroll to dynamically highlight active weeks and upcoming milestones across all 5 curriculum phases."}
              </p>
            </div>

            {isSyllabusAutoExpanded ? (
              <button
                type="button"
                onClick={() => {
                  setStudyScopeFilter("all");
                  setPhaseFilter("all");
                }}
                className="px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border border-stone-200/90 dark:border-slate-700 bg-[#F7F5F0]/80 dark:bg-slate-950/60 text-blue-800 dark:text-blue-400 hover:bg-[#F1EEE7] dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Clear Filter ({totalModules} Modules)
              </button>
            ) : (
              <button
                type="button"
                aria-expanded={syllabusIndexExpanded}
                onClick={() => setSyllabusIndexExpanded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border border-stone-200/90 dark:border-slate-700 bg-[#F7F5F0]/80 dark:bg-slate-950/60 text-slate-800 dark:text-slate-200 hover:bg-[#F1EEE7] dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {syllabusIndexExpanded
                    ? "Collapse Timeline"
                    : `Expand 12-Class Timeline`}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    syllabusIndexExpanded ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          {showSyllabusIndex && (
            <ViewportDeferredSection
              sectionId="vertical-timeline"
              variant="timeline"
              minHeightClass="min-h-[420px]"
              rootMargin="160px 0px"
              forceMount={isSyllabusAutoExpanded}
              title="12-Class Interactive Progression Timeline"
            >
              <LazyChunkBoundary
                variant="workspace"
                fallback={
                  <DeferredSectionPlaceholder
                    variant="timeline"
                    minHeightClass="min-h-[420px]"
                    title="12-Class Interactive Progression Timeline"
                  />
                }
              >
                <LazyVerticalScrollTimeline
                  curriculum={curriculum}
                  phases={ROADMAP_PHASES}
                  filteredPhaseTracks={filteredPhaseTracks}
                  completedWeeks={completedWeeks}
                  nextRecommendedWeekId={nextRecommendedWeekId}
                  phaseFilter={phaseFilter}
                  studyScopeFilter={studyScopeFilter}
                  quizModuleBreakdown={quizModuleBreakdown}
                  selectedWeekId={selectedJourneyWeekId}
                  onActiveWeekChange={setSelectedJourneyWeekId}
                  onToggleWeekCompleted={onToggleWeekCompleted}
                  onOpenWeek={onOpenWeek}
                  onPresentWeek={onPresentWeek}
                  onOpenQuizMode={onOpenQuizMode}
                  onJumpToMilestoneCase={handleJumpToMilestoneCase}
                  onSelectPhaseFilter={setPhaseFilter}
                  onSelectStudyScope={setStudyScopeFilter}
                  onResetFilters={() => {
                    setStudyScopeFilter("all");
                    setPhaseFilter("all");
                  }}
                />
              </LazyChunkBoundary>
            </ViewportDeferredSection>
          )}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 3: STRATEGIC MILESTONES PROGRESS & UNLOCKABLE CASES      */}
      {/* ================================================================ */}
      <div ref={milestonesSectionRef} className="scroll-mt-20">
        <ViewportDeferredSection
          sectionId="milestones-d3"
          variant="chart"
          minHeightClass="min-h-[440px]"
          rootMargin="120px 0px"
          forceMount={milestoneFocusKey > 0}
          title="Strategic Milestones & Case Simulations"
        >
          <LazyChunkBoundary
            variant="simulator"
            fallback={
              <DeferredSectionPlaceholder
                variant="chart"
                minHeightClass="min-h-[440px]"
                title="Strategic Milestones & Case Simulations"
              />
            }
          >
            <LazyStrategicMilestonesBar
              curriculum={curriculum}
              completedWeeks={completedWeeks}
              activeScopeFilter={studyScopeFilter}
              onSelectScopeFilter={handlePieFilterSelect}
              focusedMilestoneId={focusedMilestoneId}
              focusRequestKey={milestoneFocusKey}
              onToggleWeekCompleted={onToggleWeekCompleted}
              onOpenWeek={onOpenWeek}
              onOpenQuizMode={onOpenQuizMode}
            />
          </LazyChunkBoundary>
        </ViewportDeferredSection>
      </div>

      {/* ================================================================ */}
      {/* SECTION 4: QUIZ PROGRESS SUMMARY & PER-MODULE COVERAGE           */}
      {/* ================================================================ */}
      <ViewportDeferredSection
        sectionId="quiz-progress"
        variant="metrics"
        minHeightClass="min-h-[260px]"
        rootMargin="140px 0px"
        title="Quiz Progress & Module Coverage"
      >
        <LazyChunkBoundary
          variant="simulator"
          fallback={
            <DeferredSectionPlaceholder
              variant="metrics"
              minHeightClass="min-h-[260px]"
              title="Quiz Progress & Module Coverage"
            />
          }
        >
          <LazyQuizProgressWidget
            totalAnswered={totalQuizAnswered}
            totalCorrect={totalQuizCorrect}
            totalQuestions={totalQuizCount}
            activeMistakeCount={activeMistakeCount}
            moduleBreakdown={quizModuleBreakdown}
            onResumePractice={(weekFilter) => onOpenQuizMode("practice", weekFilter ?? "all")}
            onOpenMistakes={() => onOpenQuizMode("mistakes")}
            onOpenMockExam={() => onOpenQuizMode("exam")}
          />
        </LazyChunkBoundary>
      </ViewportDeferredSection>

      {/* ================================================================ */}
      {/* SECTION 5: STRATEGIC COMPETENCY CREDENTIALS & QUICK TOOLKIT      */}
      {/* ================================================================ */}
      {competencyBadges.length > 0 && onTriggerCompetencyAction && (
        <OverviewCompetencyStrip
          badges={competencyBadges}
          onTriggerAction={onTriggerCompetencyAction}
        />
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onOpenTool("oligopoly")}
          className="text-left p-5 bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 hover:border-blue-700/60 dark:hover:border-blue-500/70 rounded-2xl transition-colors space-y-2 cursor-pointer"
        >
          <div className="text-xs font-mono font-semibold text-blue-800 dark:text-blue-400">
            Tool · Quantitative Lab
          </div>
          <div className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-100">
            Oligopoly Solver
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Cournot reaction curves, Stackelberg leadership, and differentiated Bertrand margins.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenTool("matrix")}
          className="text-left p-5 bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 hover:border-blue-700/60 dark:hover:border-blue-500/70 rounded-2xl transition-colors space-y-2 cursor-pointer"
        >
          <div className="text-xs font-mono font-semibold text-blue-800 dark:text-blue-400">
            Tool · Normal Form
          </div>
          <div className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-100">
            2×2 Matrix Solver
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Pure Nash equilibria, strictly dominated moves, and exact mixed probabilities.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenQuizMode("exam")}
          className="text-left p-5 bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 hover:border-blue-700/60 dark:hover:border-blue-500/70 rounded-2xl transition-colors space-y-2 cursor-pointer"
        >
          <div className="text-xs font-mono font-semibold text-blue-800 dark:text-blue-400">
            Assessment · Timed
          </div>
          <div className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-100">
            Mock Exam &amp; Diagnostics
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Closed-book countdown across {totalQuizCount} cases with weakest-module breakdown and mistake tracking.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenWeek(11, "simulator")}
          className="text-left p-5 bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 hover:border-blue-700/60 dark:hover:border-blue-500/70 rounded-2xl transition-colors space-y-2 cursor-pointer"
        >
          <div className="text-xs font-mono font-semibold text-blue-800 dark:text-blue-400">
            Capstone · Class 12
          </div>
          <div className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-100">
            Diagnostic Flowchart
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Master decision tree, 10-class formula ledger, and multi-stage executive synthesis.
          </p>
        </button>
      </section>

      {/* ================================================================ */}
      {/* SECTION 6: SEARCHABLE VISUAL REFERENCE APPENDIX (ALL 31 SVGS)    */}
      {/* ================================================================ */}
      <ViewportDeferredSection
        sectionId="appendix-visuals"
        variant="default"
        minHeightClass="min-h-[380px]"
        rootMargin="200px 0px"
        title="Equilibrium Curves & Model Logic Library"
      >
        <LazyChunkBoundary
          variant="workspace"
          fallback={
            <DeferredSectionPlaceholder
              variant="default"
              minHeightClass="min-h-[380px]"
              title="Loading Visual Reference Appendix..."
            />
          }
        >
          <LazyAppendixVisuals
            embedded
            onOpenWeek={onOpenWeek}
            onPresentSlide={onPresentSlide}
            onOpenFullLibrary={onOpenVisualLibrary}
            onAnnouncement={onAnnouncement}
          />
        </LazyChunkBoundary>
      </ViewportDeferredSection>
    </div>
  );
};
