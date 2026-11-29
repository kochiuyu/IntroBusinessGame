import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  formatClassLabel,
  formatClassShort,
  getClassNumber,
} from "../utils/classLabeling";
import {
  ArrowDownRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Compass,
  Flag,
  FlaskConical,
  Lock,
  Presentation,
  Unlock,
} from "lucide-react";
import type { OverviewWeekItem } from "./OverviewRoadmapView";
import type { JourneyPhaseDescriptor, JourneyPhaseId } from "./StrategicJourneyRoadmap";
import type { QuizModuleBreakdownItem } from "./QuizProgressWidget";
import { EditorialArtPlate, getEditorialArtForPhase } from "../data/editorialArtwork";

export interface TimelineMilestoneGate {
  id: string;
  index: string;
  anchorWeekId: number;
  requiredWeeks: number[];
  rangeLabel: string;
  shortTitle: string;
  caseTitle: string;
  summary: string;
}

const TIMELINE_MILESTONES: TimelineMilestoneGate[] = [
  {
    id: "milestone-entry-equilibrium",
    index: "01",
    anchorWeekId: 3,
    requiredWeeks: [0, 1, 2, 3],
    rangeLabel: "C1–C4",
    shortTitle: "Entry & Equilibrium",
    caseTitle: "AeroAsia vs. Pacific Air: Preemptive Route Deterrence",
    summary: "Unlock the aviation hub entry case study and binding commitment stress-test.",
  },
  {
    id: "milestone-dynamic-leverage",
    index: "02",
    anchorWeekId: 6,
    requiredWeeks: [4, 5, 6],
    rangeLabel: "C5–C7",
    shortTitle: "Dynamic Leverage",
    caseTitle: "CloudScale vs. Nimbus: Multi-Quarter Pricing Truce",
    summary: "Unlock the hyperscaler repeated-pricing equilibrium and patience-threshold model.",
  },
  {
    id: "milestone-deals-information",
    index: "03",
    anchorWeekId: 10,
    requiredWeeks: [7, 8, 9, 10],
    rangeLabel: "C8–C11",
    shortTitle: "Deals & Information",
    caseTitle: "PayBridge Fintech: Runway Bargaining & Quality Signalling",
    summary: "Unlock the Rubinstein surplus split and separating-contract escrow simulation.",
  },
  {
    id: "milestone-capstone-synthesis",
    index: "04",
    anchorWeekId: 11,
    requiredWeeks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    rangeLabel: "C1–C12",
    shortTitle: "Capstone Synthesis",
    caseTitle: "VoltGrid Motors: Multi-Stage Charging Standard & Supply Chain Launch",
    summary: "Unlock the full-stack executive synthesis spanning alliances, tenders, and warranties.",
  },
];

const WEEK_SHORT_LABELS: Record<number, string> = {
  0: "Strategic Diagnosis",
  1: "Prisoner's Dilemmas",
  2: "Sequential Moves",
  3: "Nash Equilibrium",
  4: "Mixed Strategies",
  5: "Credible Commitment",
  6: "Repeated Games",
  7: "Auctions I",
  8: "Auctions II",
  9: "Bargaining & ZOPA",
  10: "Asymmetric Info",
  11: "Capstone Synthesis",
};

interface FilteredPhaseTrack {
  phase: JourneyPhaseDescriptor;
  allPhaseWeeks: OverviewWeekItem[];
  phaseDone: number;
  displayedWeeks: OverviewWeekItem[];
}

interface VerticalScrollTimelineProps {
  curriculum: OverviewWeekItem[];
  phases: JourneyPhaseDescriptor[];
  filteredPhaseTracks: FilteredPhaseTrack[];
  completedWeeks: number[];
  nextRecommendedWeekId: number;
  phaseFilter: JourneyPhaseId;
  studyScopeFilter: "all" | "completed" | "remaining";
  quizModuleBreakdown?: QuizModuleBreakdownItem[];
  selectedWeekId: number;
  onActiveWeekChange?: (weekId: number) => void;
  onToggleWeekCompleted: (weekId: number) => void;
  onOpenWeek: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  onPresentWeek: (weekId: number) => void;
  onOpenQuizMode: (mode: "practice" | "exam" | "mistakes", weekFilter?: number | "all") => void;
  onJumpToMilestoneCase?: (milestoneId: string) => void;
  onSelectPhaseFilter?: (phaseId: JourneyPhaseId) => void;
  onSelectStudyScope?: (scope: "all" | "completed" | "remaining") => void;
  onResetFilters?: () => void;
}

export const VerticalScrollTimeline: React.FC<VerticalScrollTimelineProps> = ({
  curriculum,
  phases,
  filteredPhaseTracks,
  completedWeeks,
  nextRecommendedWeekId,
  phaseFilter,
  studyScopeFilter,
  quizModuleBreakdown = [],
  selectedWeekId,
  onActiveWeekChange,
  onToggleWeekCompleted,
  onOpenWeek,
  onPresentWeek,
  onOpenQuizMode,
  onJumpToMilestoneCase,
  onSelectPhaseFilter,
  onSelectStudyScope,
  onResetFilters,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const streamContainerRef = useRef<HTMLDivElement | null>(null);
  const railScrollContainerRef = useRef<HTMLDivElement | null>(null);
  const weekCardRefs = useRef<Record<number, HTMLElement | null>>({});
  const milestoneCardRefs = useRef<Record<string, HTMLElement | null>>({});
  const railButtonRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const jumpLockUntilRef = useRef<number>(0);

  const completedSet = useMemo(() => new Set(completedWeeks), [completedWeeks]);

  const quizByWeekId = useMemo(() => {
    const map: Record<number, QuizModuleBreakdownItem> = {};
    for (const item of quizModuleBreakdown) map[item.weekId] = item;
    return map;
  }, [quizModuleBreakdown]);

  const phaseByWeekId = useMemo(() => {
    const map: Record<number, JourneyPhaseDescriptor> = {};
    for (const phase of phases) {
      for (const weekId of phase.weekIds) {
        map[weekId] = phase;
      }
    }
    return map;
  }, [phases]);

  const milestoneByAnchorWeek = useMemo(() => {
    const map: Record<number, TimelineMilestoneGate> = {};
    for (const m of TIMELINE_MILESTONES) {
      map[m.anchorWeekId] = m;
    }
    return map;
  }, []);

  const visibleWeeks = useMemo(
    () => filteredPhaseTracks.flatMap((track) => track.displayedWeeks),
    [filteredPhaseTracks]
  );

  const [activeWeekId, setActiveWeekId] = useState<number>(() => {
    if (visibleWeeks.some((w) => w.id === selectedWeekId)) return selectedWeekId;
    return visibleWeeks[0]?.id ?? nextRecommendedWeekId;
  });
  const activeWeekIdRef = useRef<number>(activeWeekId);
  activeWeekIdRef.current = activeWeekId;

  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Keep activeWeekId valid whenever filters narrow the visible weeks
  useEffect(() => {
    if (visibleWeeks.length === 0) return;
    if (!visibleWeeks.some((w) => w.id === activeWeekId)) {
      const preferred = visibleWeeks.some((w) => w.id === selectedWeekId)
        ? selectedWeekId
        : visibleWeeks[0].id;
      setActiveWeekId(preferred);
    }
  }, [visibleWeeks, activeWeekId, selectedWeekId]);

  // Gently keep the active week button visible inside the desktop sticky rail's inner scroll area
  useEffect(() => {
    const railEl = railScrollContainerRef.current;
    const activeBtn = railButtonRefs.current[activeWeekId];
    if (!railEl || !activeBtn) return;

    const btnTop = activeBtn.offsetTop;
    const btnBottom = btnTop + activeBtn.offsetHeight;
    const viewTop = railEl.scrollTop;
    const viewBottom = viewTop + railEl.clientHeight;
    const pad = 28;

    if (typeof railEl.scrollTo !== "function") return;

    if (btnTop < viewTop + pad) {
      railEl.scrollTo({
        top: Math.max(0, btnTop - pad),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    } else if (btnBottom > viewBottom - pad) {
      railEl.scrollTo({
        top: Math.max(0, btnBottom - railEl.clientHeight + pad),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, [activeWeekId, prefersReducedMotion]);

  // Passive scroll-synced engine: updates continuous vertical progress fill and active in-view week
  const measureScrollState = useCallback(() => {
    const container = streamContainerRef.current;
    if (!container || visibleWeeks.length === 0) return;

    const viewportHeight = window.innerHeight || 800;
    const focalLineY = Math.max(120, Math.min(300, viewportHeight * 0.34));
    const rect = container.getBoundingClientRect();

    // Continuous progress ratio (0..1) along the vertical timeline stream
    const travelDistance = Math.max(1, rect.height - viewportHeight * 0.35);
    const rawProgress = (focalLineY - rect.top) / travelDistance;
    const clampedProgress = Math.max(0, Math.min(1, rawProgress));
    setScrollProgress(clampedProgress);

    // Skip scroll-spy active-week updates briefly while a programmatic smooth-jump is settling
    if (Date.now() < jumpLockUntilRef.current) return;

    // If user scrolled to the very bottom of the page, highlight the last visible week
    const nearBottom =
      window.scrollY + viewportHeight >= document.documentElement.scrollHeight - 28;
    if (nearBottom) {
      const lastId = visibleWeeks[visibleWeeks.length - 1].id;
      if (activeWeekIdRef.current !== lastId) {
        activeWeekIdRef.current = lastId;
        setActiveWeekId(lastId);
        onActiveWeekChange?.(lastId);
      }
      return;
    }

    // Choose the last visible week card whose top crossed above the focal reading line,
    // or the closest card to the focal line if all cards are below it.
    let bestId = visibleWeeks[0].id;
    let bestDistance = Number.POSITIVE_INFINITY;
    let lastPassedId: number | null = null;

    for (const week of visibleWeeks) {
      const el = weekCardRefs.current[week.id];
      if (!el) continue;
      const cardRect = el.getBoundingClientRect();
      if (cardRect.top <= focalLineY + 24) {
        lastPassedId = week.id;
      }
      const centerDist = Math.abs(cardRect.top + cardRect.height * 0.35 - focalLineY);
      if (centerDist < bestDistance) {
        bestDistance = centerDist;
        bestId = week.id;
      }
    }

    const nextActiveId = lastPassedId !== null ? lastPassedId : bestId;
    if (activeWeekIdRef.current !== nextActiveId) {
      activeWeekIdRef.current = nextActiveId;
      setActiveWeekId(nextActiveId);
      onActiveWeekChange?.(nextActiveId);
    }
  }, [visibleWeeks, onActiveWeekChange]);

  useEffect(() => {
    if (visibleWeeks.length === 0) return;

    let rafId: number | null = null;
    const scheduleMeasure = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        measureScrollState();
      });
    };

    scheduleMeasure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && streamContainerRef.current) {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(streamContainerRef.current);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      resizeObserver?.disconnect();
    };
  }, [measureScrollState, visibleWeeks.length]);

  const scrollToWeek = useCallback(
    (weekId: number) => {
      const target = weekCardRefs.current[weekId];
      jumpLockUntilRef.current = Date.now() + (prefersReducedMotion ? 100 : 580);
      setActiveWeekId(weekId);
      onActiveWeekChange?.(weekId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "center",
        });
      }
    },
    [prefersReducedMotion, onActiveWeekChange]
  );

  const scrollToMilestoneGate = useCallback(
    (milestoneId: string) => {
      const target = milestoneCardRefs.current[milestoneId];
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "center",
        });
      } else {
        onJumpToMilestoneCase?.(milestoneId);
      }
    },
    [prefersReducedMotion, onJumpToMilestoneCase]
  );

  const handleRailKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (visibleWeeks.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = visibleWeeks[Math.min(visibleWeeks.length - 1, idx + 1)];
      if (next) {
        scrollToWeek(next.id);
        railButtonRefs.current[next.id]?.focus();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = visibleWeeks[Math.max(0, idx - 1)];
      if (prev) {
        scrollToWeek(prev.id);
        railButtonRefs.current[prev.id]?.focus();
      }
    } else if (e.key === "Home") {
      e.preventDefault();
      const first = visibleWeeks[0];
      if (first) {
        scrollToWeek(first.id);
        railButtonRefs.current[first.id]?.focus();
      }
    } else if (e.key === "End") {
      e.preventDefault();
      const last = visibleWeeks[visibleWeeks.length - 1];
      if (last) {
        scrollToWeek(last.id);
        railButtonRefs.current[last.id]?.focus();
      }
    }
  };

  // Compute milestone completion status + identify the dynamically upcoming milestone ahead of activeWeekId
  const milestoneEvaluations = useMemo(() => {
    return TIMELINE_MILESTONES.map((m) => {
      const doneCount = m.requiredWeeks.filter((w) => completedSet.has(w)).length;
      const totalRequired = m.requiredWeeks.length;
      const unlocked = doneCount === totalRequired;
      const pct = Math.round((doneCount / Math.max(1, totalRequired)) * 100);
      return {
        milestone: m,
        doneCount,
        totalRequired,
        unlocked,
        remainingCount: Math.max(0, totalRequired - doneCount),
        pct,
      };
    });
  }, [completedSet]);

  const milestoneEvalById = useMemo(() => {
    const map: Record<string, (typeof milestoneEvaluations)[number]> = {};
    for (const item of milestoneEvaluations) map[item.milestone.id] = item;
    return map;
  }, [milestoneEvaluations]);

  const upcomingMilestoneEval = useMemo(() => {
    return (
      milestoneEvaluations.find((item) => item.milestone.anchorWeekId >= activeWeekId) ??
      milestoneEvaluations[milestoneEvaluations.length - 1]
    );
  }, [milestoneEvaluations, activeWeekId]);

  const completedCount = completedWeeks.length;
  const totalModules = curriculum.length;
  const remainingModuleCount = Math.max(0, totalModules - completedCount);

  if (filteredPhaseTracks.length === 0) {
    return (
      <div className="rounded-xl bg-[#F7F5F0]/80 dark:bg-slate-950/55 border border-stone-200/85 dark:border-slate-800 px-6 py-8 text-center space-y-3">
        <div className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50">
          {studyScopeFilter === "completed"
            ? completedCount === 0
              ? "No completed modules yet"
              : "No completed modules in this phase"
            : remainingModuleCount === 0
              ? "All 12 modules studied"
              : "No pending modules in this phase"}
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-[52ch] mx-auto leading-relaxed">
          {studyScopeFilter === "completed"
            ? completedCount === 0
              ? "Mark any weekly module as studied to track your completion percentage and unlock executive milestone case studies."
              : `No modules in this phase are marked completed yet. You have ${completedCount} completed module${completedCount === 1 ? "" : "s"} in other phases.`
            : remainingModuleCount === 0
              ? "You have completed the full 12-class curriculum from Class 1 Foundations through Class 12 Synthesis. Revisit any module or test your mastery in a timed mock exam."
              : `Every module in this phase is already marked studied. You have ${remainingModuleCount} pending module${remainingModuleCount === 1 ? "" : "s"} in other phases of your study plan.`}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          {studyScopeFilter === "completed" && completedCount === 0 && onSelectStudyScope && (
            <button
              type="button"
              onClick={() => onSelectStudyScope("remaining")}
              className="px-4 py-2 min-h-[40px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Show Pending Modules ({remainingModuleCount})
            </button>
          )}
          {studyScopeFilter === "completed" &&
            completedCount > 0 &&
            phaseFilter !== "all" &&
            onSelectPhaseFilter && (
              <button
                type="button"
                onClick={() => onSelectPhaseFilter("all")}
                className="px-4 py-2 min-h-[40px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Show All Completed ({completedCount})
              </button>
            )}
          {studyScopeFilter === "remaining" &&
            remainingModuleCount > 0 &&
            phaseFilter !== "all" &&
            onSelectPhaseFilter && (
              <button
                type="button"
                onClick={() => onSelectPhaseFilter("all")}
                className="px-4 py-2 min-h-[40px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Show All Pending ({remainingModuleCount})
              </button>
            )}
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-4 py-2 min-h-[40px] text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Full Curriculum
            </button>
          )}
          {studyScopeFilter === "remaining" && remainingModuleCount === 0 && (
            <button
              type="button"
              onClick={() => onOpenQuizMode("exam")}
              className="px-4 py-2 min-h-[40px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Launch Timed Mock Exam →
            </button>
          )}
        </div>
      </div>
    );
  }

  const activeWeekObj =
    visibleWeeks.find((w) => w.id === activeWeekId) ?? visibleWeeks[0];
  const activeWeekPhase = activeWeekObj ? phaseByWeekId[activeWeekObj.id] : undefined;
  const activeWeekDone = activeWeekObj ? completedSet.has(activeWeekObj.id) : false;
  const activeWeekNext =
    activeWeekObj !== undefined &&
    activeWeekObj.id === nextRecommendedWeekId &&
    !activeWeekDone;
  const activeIndexInVisible = Math.max(
    0,
    visibleWeeks.findIndex((w) => w.id === activeWeekObj?.id)
  );
  const weeksUntilUpcoming = Math.max(
    0,
    upcomingMilestoneEval.milestone.anchorWeekId - (activeWeekObj?.id ?? 0)
  );

  // Active index ratio for the desktop sticky vertical rail line
  const railFillRatio =
    visibleWeeks.length <= 1
      ? 1
      : Math.max(
          scrollProgress,
          activeIndexInVisible / Math.max(1, visibleWeeks.length - 1)
        );

  return (
    <div className="space-y-5">
      {/* Compact Inline Navigator for Mobile & Tablet (< xl): avoids bulky mobile sticky bars */}
      <div className="xl:hidden rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
            <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
              Active · {formatClassShort(activeWeekObj.id)}
            </span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
              {WEEK_SHORT_LABELS[activeWeekObj.id] ?? activeWeekObj.title}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onJumpToMilestoneCase?.(upcomingMilestoneEval.milestone.id)}
            className="inline-flex items-center gap-1 font-medium text-amber-800 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Flag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              Next Milestone {upcomingMilestoneEval.milestone.index}:{" "}
              {upcomingMilestoneEval.milestone.shortTitle}
            </span>
          </button>
        </div>

        <div
          role="navigation"
          aria-label="Jump to class in 12-class timeline"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {visibleWeeks.map((week) => {
            const isActive = week.id === activeWeekObj.id;
            const isDone = completedSet.has(week.id);
            const isNext = week.id === nextRecommendedWeekId && !isDone;
            return (
              <button
                key={week.id}
                type="button"
                onClick={() => scrollToWeek(week.id)}
                aria-current={isActive ? "step" : undefined}
                className={`px-2.5 py-1.5 min-h-[34px] rounded-md font-mono tabular-nums text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100 font-semibold"
                    : isDone
                      ? "bg-emerald-50/85 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-300/80 dark:border-emerald-700/70 font-medium"
                      : isNext
                        ? "bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-400 border-blue-700/70 dark:border-blue-400/70 font-semibold"
                        : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-stone-200/90 dark:border-slate-800 hover:text-slate-950 dark:hover:text-slate-100"
                }`}
              >
                {isDone ? "✓ " : ""}{formatClassShort(week.id)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Two-Zone Scroll-Synced Vertical Timeline Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 xl:gap-8 items-start">
        {/* LEFT ZONE (Desktop): Sticky Scroll-Synced Progression Spine & Upcoming Milestone Tracker */}
        <aside
          aria-label="Scroll-synced 12-class progression timeline navigation"
          className="hidden xl:block xl:col-span-4 xl:sticky xl:top-20"
        >
          <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-4">
            {/* Live Active Class Focus Readout */}
            <div className="space-y-2 pb-3.5 border-b border-stone-200/90 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
                  In Focus · C{getClassNumber(activeWeekObj.id)} of 12
                </span>
                <span
                  className={`font-semibold ${
                    activeWeekDone
                      ? "text-emerald-700 dark:text-emerald-400"
                      : activeWeekNext
                        ? "text-blue-800 dark:text-blue-400"
                        : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {activeWeekDone ? "✓ Studied" : activeWeekNext ? "◎ Up Next" : "○ Pending"}
                </span>
              </div>

              <div className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-50 leading-snug line-clamp-2">
                {activeWeekObj.title}
              </div>

              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="truncate">{activeWeekPhase?.shortLabel ?? "Curriculum"}</span>
                <span className="font-mono tabular-nums shrink-0">
                  {Math.round(scrollProgress * 100)}% scrolled
                </span>
              </div>

              {/* Scroll-Synced Linear Readout Bar (compositor scaleX only) */}
              <div
                aria-hidden="true"
                className="h-1 w-full rounded-full bg-stone-200/95 dark:bg-slate-800 overflow-hidden"
              >
                <div
                  className="h-full w-full origin-left rounded-full bg-blue-800 dark:bg-blue-400 transition-transform duration-150 ease-out"
                  style={{
                    transform: `scaleX(${Math.max(0.04, Math.min(1, scrollProgress))})`,
                  }}
                />
              </div>
            </div>

            {/* Interactive Vertical Spine with 12 Weeks + 4 Embedded Milestone Diamonds */}
            <div
              ref={railScrollContainerRef}
              className="relative pl-5 max-h-[calc(100vh-22rem)] overflow-y-auto pr-1"
            >
              {/* Vertical Spine Track & Live Scroll-Linked Fill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[8.5px] top-2.5 bottom-2.5 w-[2px] bg-stone-200 dark:bg-slate-800 rounded-full overflow-hidden"
              >
                <div
                  className="w-full h-full origin-top bg-gradient-to-b from-emerald-600 via-blue-700 to-blue-500 dark:from-emerald-400 dark:via-blue-400 dark:to-blue-300 transition-transform duration-150 ease-out"
                  style={{
                    transform: `scaleY(${Math.max(0.05, Math.min(1, railFillRatio))})`,
                  }}
                />
              </div>

              <ol className="space-y-0.5">
                {visibleWeeks.map((week, idx) => {
                  const isActive = week.id === activeWeekObj.id;
                  const isDone = completedSet.has(week.id);
                  const isNext = week.id === nextRecommendedWeekId && !isDone;
                  const milestoneAfter = milestoneByAnchorWeek[week.id];
                  const milestoneEval = milestoneAfter
                    ? milestoneEvalById[milestoneAfter.id]
                    : undefined;
                  const isUpcomingGate =
                    milestoneAfter !== undefined &&
                    milestoneAfter.id === upcomingMilestoneEval.milestone.id;

                  return (
                    <li key={week.id} className="space-y-0.5">
                      <button
                        ref={(el) => {
                          railButtonRefs.current[week.id] = el;
                        }}
                        type="button"
                        onClick={() => scrollToWeek(week.id)}
                        onKeyDown={(e) => handleRailKeyDown(e, idx)}
                        aria-current={isActive ? "step" : undefined}
                        className={`group relative w-full text-left flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                          isActive
                            ? "bg-white dark:bg-slate-900 border border-stone-200/95 dark:border-slate-700 text-slate-950 dark:text-white"
                            : "border border-transparent text-slate-600 dark:text-slate-400 hover:bg-white/65 dark:hover:bg-slate-900/50 hover:text-slate-950 dark:hover:text-slate-100"
                        }`}
                      >
                        {/* Spine Node Anchor */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[10.5px] top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-transform duration-150 ${
                            isActive
                              ? "w-3.5 h-3.5 scale-110 ring-2 ring-blue-700/25 dark:ring-blue-400/30"
                              : "w-2.5 h-2.5"
                          } ${
                            isDone
                              ? "bg-emerald-700 dark:bg-emerald-400 border border-white dark:border-slate-950"
                              : isActive || isNext
                                ? "bg-blue-800 dark:bg-blue-400 border border-white dark:border-slate-950"
                                : "bg-[#F7F5F0] dark:bg-slate-900 border-[1.5px] border-stone-400 dark:border-slate-600"
                          }`}
                        >
                          {isDone && isActive && (
                            <Check
                              className="w-2 h-2 text-white dark:text-slate-950"
                              strokeWidth={3.5}
                            />
                          )}
                        </span>

                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`font-mono tabular-nums text-[11px] font-semibold w-6 shrink-0 ${
                              isActive
                                ? "text-blue-800 dark:text-blue-400"
                                : isDone
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : isNext
                                    ? "text-blue-800 dark:text-blue-400"
                                    : "text-slate-500 dark:text-slate-500"
                            }`}
                          >
                            {formatClassShort(week.id)}
                          </span>
                          <span
                            className={`text-xs truncate ${
                              isActive ? "font-semibold" : "font-medium"
                            }`}
                          >
                            {WEEK_SHORT_LABELS[week.id] ?? week.title}
                          </span>
                        </div>

                        <span
                          className={`font-mono tabular-nums text-[10.5px] whitespace-nowrap shrink-0 ${
                            isActive
                              ? "text-blue-800 dark:text-blue-400 font-semibold"
                              : isDone
                                ? "text-emerald-700 dark:text-emerald-400"
                                : isNext
                                  ? "text-blue-700 dark:text-blue-400 font-medium"
                                  : "text-stone-400 dark:text-slate-600"
                          }`}
                        >
                          {isActive
                            ? "Viewing"
                            : isDone
                              ? "✓"
                              : isNext
                                ? "Next"
                                : ""}
                        </span>
                      </button>

                      {/* Embedded Milestone Gate Diamond on the Vertical Spine */}
                      {milestoneAfter && milestoneEval && (
                        <button
                          type="button"
                          onClick={() => scrollToMilestoneGate(milestoneAfter.id)}
                          className={`relative w-full text-left flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                            isUpcomingGate
                              ? "bg-amber-50/75 dark:bg-amber-950/30 border-amber-300/80 dark:border-amber-700/60 text-amber-950 dark:text-amber-200"
                              : milestoneEval.unlocked
                                ? "bg-emerald-50/50 dark:bg-emerald-950/25 border-emerald-200/80 dark:border-emerald-800/50 text-emerald-900 dark:text-emerald-300"
                                : "border-transparent text-slate-500 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-900/50"
                          }`}
                        >
                          {/* Rotated Diamond Milestone Marker */}
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[10.5px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 border transition-transform duration-150 ${
                              milestoneEval.unlocked
                                ? "bg-emerald-600 dark:bg-emerald-400 border-emerald-700 dark:border-emerald-300"
                                : isUpcomingGate
                                  ? "bg-amber-500 dark:bg-amber-400 border-amber-700 dark:border-amber-300 scale-110"
                                  : "bg-[#F7F5F0] dark:bg-slate-900 border-stone-400 dark:border-slate-500"
                            }`}
                          />

                          <div className="flex items-center gap-1.5 min-w-0 text-[11px]">
                            <span className="font-mono tabular-nums font-semibold shrink-0">
                              M{milestoneAfter.index}
                            </span>
                            <span className="truncate font-medium">
                              {milestoneAfter.shortTitle}
                            </span>
                          </div>

                          <span className="font-mono tabular-nums text-[10px] font-semibold whitespace-nowrap shrink-0">
                            {milestoneEval.unlocked
                              ? "Unlocked"
                              : isUpcomingGate
                                ? "Upcoming"
                                : `${milestoneEval.doneCount}/${milestoneEval.totalRequired}`}
                          </span>
                        </button>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Dynamic Upcoming Milestone Card in Sticky Rail */}
            <div className="pt-3.5 border-t border-stone-200/90 dark:border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold ${
                    upcomingMilestoneEval.unlocked
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-amber-800 dark:text-amber-400"
                  }`}
                >
                  {upcomingMilestoneEval.unlocked ? (
                    <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {upcomingMilestoneEval.unlocked
                    ? `Milestone ${upcomingMilestoneEval.milestone.index} Unlocked`
                    : `Upcoming · Milestone ${upcomingMilestoneEval.milestone.index}`}
                </span>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {upcomingMilestoneEval.doneCount}/{upcomingMilestoneEval.totalRequired} studied
                </span>
              </div>

              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-slate-950 dark:text-slate-100">
                  {upcomingMilestoneEval.milestone.shortTitle} (
                  {upcomingMilestoneEval.milestone.rangeLabel})
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {upcomingMilestoneEval.unlocked
                    ? upcomingMilestoneEval.milestone.caseTitle
                    : weeksUntilUpcoming === 0
                      ? `Checkpoint reached at ${formatClassShort(upcomingMilestoneEval.milestone.anchorWeekId)} · ${upcomingMilestoneEval.remainingCount} module${upcomingMilestoneEval.remainingCount === 1 ? "" : "s"} left to unlock.`
                      : `${weeksUntilUpcoming} class${weeksUntilUpcoming === 1 ? "" : "es"} ahead of ${formatClassShort(activeWeekObj.id)} · ${upcomingMilestoneEval.remainingCount} module${upcomingMilestoneEval.remainingCount === 1 ? "" : "s"} left to unlock.`}
                </p>
              </div>

              <div className="h-1.5 w-full rounded-full bg-stone-200/90 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full w-full origin-left rounded-full transition-transform duration-200 ease-out ${
                    upcomingMilestoneEval.unlocked
                      ? "bg-emerald-600 dark:bg-emerald-400"
                      : "bg-amber-600 dark:bg-amber-400"
                  }`}
                  style={{
                    transform: `scaleX(${Math.max(0.03, upcomingMilestoneEval.pct / 100)})`,
                  }}
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                {activeWeekObj.id !== nextRecommendedWeekId &&
                  visibleWeeks.some((w) => w.id === nextRecommendedWeekId) && (
                    <button
                      type="button"
                      onClick={() => scrollToWeek(nextRecommendedWeekId)}
                      className="inline-flex items-center gap-1 text-[11.5px] font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      Jump to {formatClassShort(nextRecommendedWeekId)}
                    </button>
                  )}

                <button
                  type="button"
                  onClick={() =>
                    onJumpToMilestoneCase?.(upcomingMilestoneEval.milestone.id)
                  }
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-blue-800 dark:text-blue-400 hover:underline ml-auto whitespace-nowrap cursor-pointer"
                >
                  <span>
                    {upcomingMilestoneEval.unlocked
                      ? "Open Case Study"
                      : "Inspect Milestone"}
                  </span>
                  <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT ZONE: Scroll-Tracked 12-Class Vertical Progression Stream */}
        <div ref={streamContainerRef} className="xl:col-span-8 relative pl-7 sm:pl-9">
          {/* Continuous Vertical Scroll-Synced Spine Along the Stream */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-stone-200/95 dark:bg-slate-800 rounded-full overflow-hidden"
          >
            <div
              className="w-full h-full origin-top bg-gradient-to-b from-emerald-600 via-blue-700 to-blue-500 dark:from-emerald-400 dark:via-blue-400 dark:to-blue-300 transition-transform duration-150 ease-out"
              style={{
                transform: `scaleY(${Math.max(0.03, Math.min(1, scrollProgress))})`,
              }}
            />
          </div>

          <div className="space-y-8">
            {filteredPhaseTracks.map(({ phase, allPhaseWeeks, phaseDone, displayedWeeks }) => {
              const isPhaseActive = displayedWeeks.some((w) => w.id === activeWeekObj.id);
              const isPhaseComplete =
                allPhaseWeeks.length > 0 && phaseDone === allPhaseWeeks.length;

              return (
                <div key={phase.id} className="space-y-4">
                  {/* Phase Editorial Header */}
                  <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-stone-200/90 dark:border-slate-800">
                    {/* Phase Anchor Marker on Vertical Axis */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-4 sm:-left-5 top-2 -translate-x-1/2 w-2.5 h-2.5 rounded-sm border transition-colors ${
                        isPhaseComplete
                          ? "bg-emerald-600 dark:bg-emerald-400 border-emerald-700 dark:border-emerald-300"
                          : isPhaseActive
                            ? "bg-blue-800 dark:bg-blue-400 border-blue-900 dark:border-blue-300"
                            : "bg-white dark:bg-slate-900 border-stone-400 dark:border-slate-600"
                      }`}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 min-w-0">
                      <EditorialArtPlate
                        art={getEditorialArtForPhase(phase.id)}
                        className="w-full sm:w-32 h-24 sm:h-[68px] shrink-0"
                      />
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="font-mono tabular-nums text-xs font-semibold text-blue-800 dark:text-blue-400">
                            {phase.index}.
                          </span>
                          <h3 className="font-serif text-[1.1rem] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                            {phase.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 max-w-[60ch] leading-relaxed">
                          {phase.thesis}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0 sm:self-start sm:pt-0.5">
                      {studyScopeFilter === "remaining"
                        ? `${displayedWeeks.length} pending · ${phaseDone}/${allPhaseWeeks.length}`
                        : studyScopeFilter === "completed"
                          ? `${displayedWeeks.length}/${allPhaseWeeks.length} completed`
                          : `${phaseDone}/${allPhaseWeeks.length} studied`}
                    </div>
                  </div>

                  {/* Weekly Timeline Cards + Interleaved Milestone Gate Checkpoints */}
                  <div className="space-y-3.5">
                    {displayedWeeks.map((week) => {
                      const isDone = completedSet.has(week.id);
                      const isRecommended = week.id === nextRecommendedWeekId && !isDone;
                      const isActiveInView = week.id === activeWeekObj.id;
                      const weekQuiz = quizByWeekId[week.id];
                      const milestoneAfter = milestoneByAnchorWeek[week.id];
                      const milestoneEval = milestoneAfter
                        ? milestoneEvalById[milestoneAfter.id]
                        : undefined;
                      const isUpcomingMilestone =
                        milestoneAfter !== undefined &&
                        milestoneAfter.id === upcomingMilestoneEval.milestone.id;
                      const isMilestoneAhead =
                        milestoneAfter !== undefined &&
                        milestoneAfter.anchorWeekId >= activeWeekObj.id;

                      return (
                        <React.Fragment key={week.id}>
                          <article
                            ref={(el) => {
                              weekCardRefs.current[week.id] = el;
                            }}
                            data-week-id={week.id}
                            aria-current={isActiveInView ? "step" : undefined}
                            className={`relative rounded-xl border px-4 sm:px-5 py-4 transition-colors duration-200 scroll-mt-24 ${
                              isActiveInView
                                ? "bg-[#FBF9F5] dark:bg-slate-900 border-blue-800/70 dark:border-blue-400/70"
                                : isDone
                                  ? "bg-white dark:bg-slate-900/70 border-stone-200/90 dark:border-slate-800 hover:border-emerald-500/60 dark:hover:border-emerald-600/60"
                                  : "bg-white dark:bg-slate-900/75 border-stone-200/90 dark:border-slate-800 hover:border-stone-300 dark:hover:border-slate-700"
                            }`}
                          >
                            {/* Geometric Node Medallion Anchored on the Vertical Spine */}
                            <button
                              type="button"
                              onClick={() => scrollToWeek(week.id)}
                              aria-label={`Focus ${formatClassLabel(week.id)}: ${week.title}`}
                              className={`absolute -left-4 sm:-left-5 top-5 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-transform duration-200 cursor-pointer ${
                                isActiveInView
                                  ? "scale-110 ring-4 ring-blue-700/15 dark:ring-blue-400/20"
                                  : "scale-100"
                              } ${
                                isDone
                                  ? "bg-emerald-700 dark:bg-emerald-500 border-white dark:border-slate-950 text-white dark:text-slate-950"
                                  : isActiveInView || isRecommended
                                    ? "bg-blue-800 dark:bg-blue-400 border-white dark:border-slate-950 text-white dark:text-slate-950"
                                    : "bg-white dark:bg-slate-950 border-stone-300 dark:border-slate-600 text-slate-700 dark:text-slate-300"
                              }`}
                            >
                              {isDone ? (
                                <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                              ) : (
                                <span className="font-mono tabular-nums text-[9.5px] font-bold">
                                  {getClassNumber(week.id)}
                                </span>
                              )}
                            </button>

                            <div className="space-y-3">
                              {/* Top Unboxed Metadata Line (Zero Static Pills) */}
                              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                  <span
                                    className={`font-mono tabular-nums font-semibold ${
                                      isDone
                                        ? "text-emerald-700 dark:text-emerald-400"
                                        : isActiveInView || isRecommended
                                          ? "text-blue-800 dark:text-blue-400"
                                          : "text-slate-600 dark:text-slate-400"
                                    }`}
                                  >
                                    {formatClassLabel(week.id)}
                                  </span>
                                  <span
                                    className="text-stone-300 dark:text-slate-700"
                                    aria-hidden="true"
                                  >
                                    ·
                                  </span>
                                  <span
                                    className={`font-semibold ${
                                      isDone
                                        ? "text-emerald-700 dark:text-emerald-400"
                                        : isRecommended
                                          ? "text-blue-800 dark:text-blue-400"
                                          : "text-slate-500 dark:text-slate-400"
                                    }`}
                                  >
                                    {isDone
                                      ? "✓ Studied"
                                      : isRecommended
                                        ? "◎ Up Next"
                                        : "○ Pending"}
                                  </span>
                                  {isActiveInView && (
                                    <>
                                      <span
                                        className="text-stone-300 dark:text-slate-700"
                                        aria-hidden="true"
                                      >
                                        ·
                                      </span>
                                      <span className="font-semibold text-blue-800 dark:text-blue-400">
                                        In Focus
                                      </span>
                                    </>
                                  )}
                                  {weekQuiz && weekQuiz.total > 0 && (
                                    <>
                                      <span
                                        className="text-stone-300 dark:text-slate-700"
                                        aria-hidden="true"
                                      >
                                        ·
                                      </span>
                                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                                        Quiz {weekQuiz.correct}/{weekQuiz.total}
                                      </span>
                                    </>
                                  )}
                                </div>

                                <span className="text-[11.5px] font-mono tabular-nums text-stone-500 dark:text-slate-500 whitespace-nowrap">
                                  {week.duration}
                                </span>
                              </div>

                              {/* Title, Chinese Subtitle & Key Concepts */}
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                  <button
                                    type="button"
                                    onClick={() => onOpenWeek(week.id, "notes")}
                                    className="text-left font-serif text-[16px] sm:text-[17px] font-semibold text-slate-950 dark:text-slate-50 hover:text-blue-800 dark:hover:text-blue-400 transition-colors leading-snug cursor-pointer"
                                  >
                                    {week.title}
                                  </button>
                                  <span className="text-xs text-slate-500 dark:text-slate-400">
                                    {week.chineseTitle}
                                  </span>
                                </div>

                                {week.coreConcepts.length > 0 && (
                                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {week.coreConcepts.slice(0, 3).join(" · ")}
                                  </p>
                                )}
                              </div>

                              {/* Single-Line Interactive Action Footer */}
                              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-stone-200/80 dark:border-slate-800/80 text-xs font-medium">
                                <div className="flex flex-wrap items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => onToggleWeekCompleted(week.id)}
                                    aria-pressed={isDone}
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[34px] rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                      isDone
                                        ? "bg-emerald-50/90 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-300 font-semibold"
                                        : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                                    }`}
                                  >
                                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                    {isDone ? "Studied" : "Mark Studied"}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => onOpenWeek(week.id, "notes")}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-md text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                  >
                                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                                    Notes
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => onOpenWeek(week.id, "simulator")}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-md text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                  >
                                    <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                                    Lab
                                  </button>

                                  {week.id >= 1 && (
                                    <button
                                      type="button"
                                      onClick={() => onOpenQuizMode("practice", week.id)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-md text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                      <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                      Quiz
                                    </button>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => onPresentWeek(week.id)}
                                  className="inline-flex items-center gap-1 px-2 py-1.5 min-h-[34px] text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                                  Present
                                </button>
                              </div>
                            </div>
                          </article>

                          {/* Interleaved Milestone Gate Checkpoint Immediately After Its Boundary Week */}
                          {milestoneAfter && milestoneEval && (
                            <div
                              ref={(el) => {
                                milestoneCardRefs.current[milestoneAfter.id] = el;
                              }}
                              className={`relative rounded-xl border px-4 sm:px-5 py-3.5 transition-colors duration-200 scroll-mt-24 ${
                                isUpcomingMilestone
                                  ? milestoneEval.unlocked
                                    ? "bg-emerald-50/65 dark:bg-emerald-950/30 border-emerald-500/75 dark:border-emerald-500/60"
                                    : "bg-amber-50/65 dark:bg-amber-950/25 border-amber-500/75 dark:border-amber-500/60"
                                  : milestoneEval.unlocked
                                    ? "bg-[#F7F5F0]/80 dark:bg-slate-950/55 border-emerald-300/75 dark:border-emerald-800/70"
                                    : isMilestoneAhead
                                      ? "bg-[#F7F5F0]/75 dark:bg-slate-950/55 border-stone-200/90 dark:border-slate-800"
                                      : "bg-[#F7F5F0]/50 dark:bg-slate-950/35 border-stone-200/75 dark:border-slate-800/80 opacity-85"
                              }`}
                            >
                              {/* Rotated Diamond Gate Medallion on the Vertical Spine */}
                              <div
                                aria-hidden="true"
                                className={`absolute -left-4 sm:-left-5 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rotate-45 rounded-[3px] flex items-center justify-center border-2 transition-transform duration-200 ${
                                  isUpcomingMilestone ? "scale-110" : "scale-100"
                                } ${
                                  milestoneEval.unlocked
                                    ? "bg-emerald-700 dark:bg-emerald-500 border-white dark:border-slate-950 text-white dark:text-slate-950"
                                    : isUpcomingMilestone
                                      ? "bg-amber-600 dark:bg-amber-400 border-white dark:border-slate-950 text-white dark:text-slate-950"
                                      : "bg-[#F7F5F0] dark:bg-slate-900 border-stone-400 dark:border-slate-600 text-stone-600 dark:text-slate-400"
                                }`}
                              >
                                {milestoneEval.unlocked ? (
                                  <Unlock
                                    className="w-2.5 h-2.5 -rotate-45"
                                    strokeWidth={2.5}
                                  />
                                ) : (
                                  <Lock
                                    className="w-2.5 h-2.5 -rotate-45"
                                    strokeWidth={2.5}
                                  />
                                )}
                              </div>

                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="space-y-1 min-w-0">
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                                      Milestone {milestoneAfter.index} · {milestoneAfter.rangeLabel}
                                    </span>
                                    <span
                                      className="text-stone-300 dark:text-slate-700"
                                      aria-hidden="true"
                                    >
                                      ·
                                    </span>
                                    <span
                                      className={`font-semibold ${
                                        milestoneEval.unlocked
                                          ? "text-emerald-700 dark:text-emerald-400"
                                          : isUpcomingMilestone
                                            ? "text-amber-800 dark:text-amber-400"
                                            : "text-slate-500 dark:text-slate-400"
                                      }`}
                                    >
                                      {milestoneEval.unlocked
                                        ? "✓ Unlocked Case Study"
                                        : isUpcomingMilestone
                                          ? "Upcoming Milestone Ahead"
                                          : `${milestoneEval.doneCount}/${milestoneEval.totalRequired} required studied`}
                                    </span>
                                  </div>

                                  <div className="text-[13.5px] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                                    {milestoneAfter.shortTitle} — {milestoneAfter.caseTitle}
                                  </div>

                                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {milestoneAfter.summary}
                                  </p>
                                </div>

                                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                                  <span className="font-mono tabular-nums text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    {milestoneEval.doneCount}/{milestoneEval.totalRequired} ({milestoneEval.pct}%)
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onJumpToMilestoneCase?.(milestoneAfter.id)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-lg border border-stone-200/95 dark:border-slate-700 bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-400 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                  >
                                    <span>
                                      {milestoneEval.unlocked ? "Open Case" : "View Milestone"}
                                    </span>
                                    <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
