import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  formatClassLabel,
  formatClassShort,
  getClassNumber,
} from "../utils/classLabeling";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Pause,
  Play,
  Presentation,
  BookOpen,
  FlaskConical,
  ClipboardCheck,
  Flag,
} from "lucide-react";
import type { OverviewWeekItem } from "./OverviewRoadmapView";
import type { QuizModuleBreakdownItem } from "./QuizProgressWidget";

export type JourneyPhaseId =
  | "all"
  | "foundations"
  | "phase1"
  | "phase2"
  | "phase3"
  | "capstone";

export interface JourneyPhaseDescriptor {
  id: Exclude<JourneyPhaseId, "all">;
  index: string;
  shortLabel: string;
  title: string;
  thesis: string;
  weekIds: number[];
}

interface StrategicJourneyRoadmapProps {
  curriculum: OverviewWeekItem[];
  phases: JourneyPhaseDescriptor[];
  completedWeeks: number[];
  nextRecommendedWeekId: number;
  phaseFilter: JourneyPhaseId;
  studyScopeFilter: "all" | "completed" | "remaining";
  quizModuleBreakdown?: QuizModuleBreakdownItem[];
  selectedWeekId?: number;
  onSelectWeekId?: (weekId: number) => void;
  onSelectPhaseFilter: (phaseId: JourneyPhaseId) => void;
  onToggleWeekCompleted: (weekId: number) => void;
  onOpenWeek: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  onPresentWeek: (weekId: number) => void;
  onOpenQuizMode: (mode: "practice" | "exam" | "mistakes", weekFilter?: number | "all") => void;
}

interface JourneyStation {
  id: number;
  x: number;
  y: number;
  phaseId: Exclude<JourneyPhaseId, "all">;
  shortLabel: string;
  milestoneObjective: string;
}

const JOURNEY_STATIONS: JourneyStation[] = [
  {
    id: 0,
    x: 64,
    y: 158,
    phaseId: "foundations",
    shortLabel: "Diagnosis",
    milestoneObjective:
      "Establish the 5-step strategic diagnosis: players, timing, actions, payoffs, and information structure.",
  },
  {
    id: 1,
    x: 154,
    y: 112,
    phaseId: "phase1",
    shortLabel: "Dilemmas",
    milestoneObjective:
      "Identify dominant strategies and diagnose why rational rivals get trapped in Prisoner's Dilemmas.",
  },
  {
    id: 2,
    x: 244,
    y: 162,
    phaseId: "phase1",
    shortLabel: "Sequential",
    milestoneObjective:
      "Solve sequential trees via backward induction and separate credible commitments from empty threats.",
  },
  {
    id: 3,
    x: 334,
    y: 112,
    phaseId: "phase1",
    shortLabel: "Nash Eq.",
    milestoneObjective:
      "Locate simultaneous-move Nash equilibria using best-response analysis and iterated dominance (IESDS).",
  },
  {
    id: 4,
    x: 424,
    y: 196,
    phaseId: "phase2",
    shortLabel: "Mixed",
    milestoneObjective:
      "Apply the Indifference Principle to randomized pricing, audits, and competitive unpredictability.",
  },
  {
    id: 5,
    x: 514,
    y: 144,
    phaseId: "phase2",
    shortLabel: "Commitment",
    milestoneObjective:
      "Use irreversible capital commitments, sunk costs, and contracts to reshape rival best responses.",
  },
  {
    id: 6,
    x: 604,
    y: 196,
    phaseId: "phase2",
    shortLabel: "Repeated",
    milestoneObjective:
      "Sustain tacit cooperation across repeated interactions when patience exceeds short-run defection gains.",
  },
  {
    id: 7,
    x: 694,
    y: 112,
    phaseId: "phase3",
    shortLabel: "Auctions I",
    milestoneObjective:
      "Compare First-Price, Vickrey, English, and Dutch auctions via bid shading and the Winner's Curse.",
  },
  {
    id: 8,
    x: 784,
    y: 162,
    phaseId: "phase3",
    shortLabel: "Auctions II",
    milestoneObjective:
      "Design collusion-resistant mechanisms, optimal Myerson reserve prices, and GSP search ad auctions.",
  },
  {
    id: 9,
    x: 874,
    y: 112,
    phaseId: "phase3",
    shortLabel: "Bargaining",
    milestoneObjective:
      "Capture bilateral surplus using BATNA threat points, Rubinstein patience, and multi-issue bundling.",
  },
  {
    id: 10,
    x: 964,
    y: 162,
    phaseId: "phase3",
    shortLabel: "Asym. Info",
    milestoneObjective:
      "Counter adverse selection and moral hazard through costly signalling, screening menus, and incentives.",
  },
  {
    id: 11,
    x: 1054,
    y: 118,
    phaseId: "capstone",
    shortLabel: "Synthesis",
    milestoneObjective:
      "Synthesize all 10 strategic modules into a unified boardroom diagnostic flowchart and formula ledger.",
  },
];

interface PhaseBandGeometry {
  id: Exclude<JourneyPhaseId, "all">;
  x1: number;
  x2: number;
  label: string;
  milestoneName: string;
}

const PHASE_BANDS: PhaseBandGeometry[] = [
  { id: "foundations", x1: 16, x2: 109, label: "00. Foundations", milestoneName: "Diagnostic Lens" },
  { id: "phase1", x1: 109, x2: 379, label: "01. Map the Game", milestoneName: "Equilibrium Mastery" },
  { id: "phase2", x1: 379, x2: 649, label: "02. Shape Behavior", milestoneName: "Dynamic Leverage" },
  { id: "phase3", x1: 649, x2: 1009, label: "03. Auctions, Bargaining & Info", milestoneName: "Deal Architecture" },
  { id: "capstone", x1: 1009, x2: 1104, label: "04. Capstone", milestoneName: "Executive Synthesis" },
];

function buildBezierSegment(a: JourneyStation, b: JourneyStation): string {
  const midX = ((a.x + b.x) / 2).toFixed(1);
  return `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`;
}

export const StrategicJourneyRoadmap: React.FC<StrategicJourneyRoadmapProps> = ({
  curriculum,
  phases,
  completedWeeks,
  nextRecommendedWeekId,
  phaseFilter,
  studyScopeFilter,
  quizModuleBreakdown = [],
  selectedWeekId: controlledSelectedWeekId,
  onSelectWeekId,
  onSelectPhaseFilter,
  onToggleWeekCompleted,
  onOpenWeek,
  onPresentWeek,
  onOpenQuizMode,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [internalSelectedId, setInternalSelectedId] = useState<number>(nextRecommendedWeekId);
  const [isTourPlaying, setIsTourPlaying] = useState<boolean>(false);
  const nodeButtonRefs = useRef<Record<number, SVGGElement | null>>({});

  const selectedId =
    controlledSelectedWeekId !== undefined ? controlledSelectedWeekId : internalSelectedId;

  const setSelectedId = (id: number) => {
    setInternalSelectedId(id);
    onSelectWeekId?.(id);
  };

  // Keep internal selection sensible when user toggles phase filter
  useEffect(() => {
    if (phaseFilter === "all") return;
    const activePhase = phases.find((p) => p.id === phaseFilter);
    if (!activePhase) return;
    if (!activePhase.weekIds.includes(selectedId)) {
      const firstPendingInPhase = activePhase.weekIds.find((w) => !completedWeeks.includes(w));
      setSelectedId(firstPendingInPhase ?? activePhase.weekIds[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phaseFilter]);

  // Guided step-through tour timer
  useEffect(() => {
    if (!isTourPlaying) return;
    const timer = window.setInterval(() => {
      setInternalSelectedId((prev) => {
        const next = prev >= 11 ? 0 : prev + 1;
        onSelectWeekId?.(next);
        if (prev >= 11) {
          setIsTourPlaying(false);
        }
        return next;
      });
    }, 1850);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTourPlaying]);

  const weekById = useMemo(() => {
    const map: Record<number, OverviewWeekItem> = {};
    for (const w of curriculum) map[w.id] = w;
    return map;
  }, [curriculum]);

  const quizByWeekId = useMemo(() => {
    const map: Record<number, QuizModuleBreakdownItem> = {};
    for (const item of quizModuleBreakdown) map[item.weekId] = item;
    return map;
  }, [quizModuleBreakdown]);

  const phaseById = useMemo(() => {
    const map: Record<string, JourneyPhaseDescriptor> = {};
    for (const p of phases) map[p.id] = p;
    return map;
  }, [phases]);

  const completedSet = useMemo(() => new Set(completedWeeks), [completedWeeks]);

  const completedPhaseCount = useMemo(
    () => phases.filter((p) => p.weekIds.every((w) => completedSet.has(w))).length,
    [phases, completedSet]
  );

  const allCompleted = completedWeeks.length >= curriculum.length;
  const activeStation = JOURNEY_STATIONS[selectedId] ?? JOURNEY_STATIONS[0];
  const activeWeek = weekById[activeStation.id] ?? curriculum[0];
  const activePhase = phaseById[activeStation.phaseId] ?? phases[0];
  const activeQuiz = quizByWeekId[activeStation.id];
  const isActiveDone = completedSet.has(activeStation.id);
  const isActiveNext = !allCompleted && activeStation.id === nextRecommendedWeekId && !isActiveDone;

  const handleManualSelect = (id: number) => {
    setIsTourPlaying(false);
    setSelectedId(id);
  };

  const handleToggleTour = () => {
    if (isTourPlaying) {
      setIsTourPlaying(false);
    } else {
      if (selectedId >= 11) {
        setSelectedId(0);
      }
      setIsTourPlaying(true);
    }
  };

  const handleStationKeyDown = (e: React.KeyboardEvent, id: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = Math.min(11, id + 1);
      handleManualSelect(next);
      nodeButtonRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = Math.max(0, id - 1);
      handleManualSelect(prev);
      nodeButtonRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      handleManualSelect(0);
      nodeButtonRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      handleManualSelect(11);
      nodeButtonRefs.current[11]?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleManualSelect(id);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Journey Controls & Semantic Status Legend */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800 dark:text-emerald-400">
            <span
              className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-emerald-700 dark:bg-emerald-500 text-white"
              aria-hidden="true"
            >
              <Check className="w-2.5 h-2.5" strokeWidth={3} />
            </span>
            <span>
              Completed{" "}
              <span className="font-mono tabular-nums font-semibold">
                ({completedWeeks.length})
              </span>
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 font-medium text-blue-800 dark:text-blue-400">
            <span
              className="inline-block w-3.5 h-3.5 rounded-full border-2 border-blue-800 dark:border-blue-400 bg-blue-800/15 dark:bg-blue-400/20"
              aria-hidden="true"
            />
            <span>
              Next Milestone{" "}
              <span className="font-mono tabular-nums font-semibold">
                ({allCompleted ? "Done" : formatClassShort(nextRecommendedWeekId)})
              </span>
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
            <span
              className="inline-block w-3.5 h-3.5 rounded-full border border-dashed border-stone-400 dark:border-slate-500 bg-white dark:bg-slate-900"
              aria-hidden="true"
            />
            <span>
              Pending{" "}
              <span className="font-mono tabular-nums">
                ({Math.max(0, curriculum.length - completedWeeks.length)})
              </span>
            </span>
          </span>

          <span className="text-stone-300 dark:text-slate-700 hidden sm:inline" aria-hidden="true">
            ·
          </span>

          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
            <Flag className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <span>
              Phase Milestones{" "}
              <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                {completedPhaseCount}/{phases.length}
              </span>
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!allCompleted && selectedId !== nextRecommendedWeekId && (
            <button
              type="button"
              onClick={() => handleManualSelect(nextRecommendedWeekId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-medium text-blue-800 dark:text-blue-400 hover:bg-blue-50/70 dark:hover:bg-blue-950/40 border border-stone-200/90 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              Jump to {formatClassShort(nextRecommendedWeekId)}
            </button>
          )}
          <button
            type="button"
            onClick={handleToggleTour}
            aria-pressed={isTourPlaying}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isTourPlaying
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-stone-200/90 dark:border-slate-700 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
            }`}
          >
            {isTourPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                Pause Tour
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Trace 12-Class Arc
              </>
            )}
          </button>
        </div>
      </div>

      {/* Zone 1: Interactive 12-Class Strategic Journey Canvas */}
      <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 overflow-hidden">
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 1120 286"
            role="region"
            aria-label="Interactive 12-class Strategic Thinking visual journey roadmap across Foundations, Phases I to III, and Capstone Synthesis"
            className="w-full h-auto min-w-[780px] block select-none"
          >
            {/* Subtle Phase Column Hairline Bands */}
            {PHASE_BANDS.map((band, idx) => {
              const phaseObj = phaseById[band.id];
              const phaseWeeks = phaseObj?.weekIds ?? [];
              const phaseDoneCount = phaseWeeks.filter((w) => completedSet.has(w)).length;
              const isPhaseCleared = phaseWeeks.length > 0 && phaseDoneCount === phaseWeeks.length;
              const isPhaseFocused = phaseFilter === band.id;
              const isPhaseDimmed = phaseFilter !== "all" && phaseFilter !== band.id;
              const bandMidX = (band.x1 + band.x2) / 2;

              return (
                <g
                  key={band.id}
                  className={`transition-opacity duration-200 ${
                    isPhaseDimmed ? "opacity-35" : "opacity-100"
                  }`}
                >
                  {/* Subtle alternating tint on focused phase */}
                  {isPhaseFocused && (
                    <rect
                      x={band.x1}
                      y={10}
                      width={band.x2 - band.x1}
                      height={266}
                      rx={8}
                      className="fill-blue-50/55 dark:fill-blue-950/25"
                    />
                  )}

                  {/* Vertical hairline divider between phases */}
                  {idx > 0 && (
                    <line
                      x1={band.x1}
                      y1={18}
                      x2={band.x1}
                      y2={268}
                      className="stroke-stone-200 dark:stroke-slate-800"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  )}

                  {/* Clickable Phase Header */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`Filter roadmap to ${band.label} (${phaseDoneCount} of ${phaseWeeks.length} completed)`}
                    onClick={() =>
                      onSelectPhaseFilter(phaseFilter === band.id ? "all" : band.id)
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectPhaseFilter(phaseFilter === band.id ? "all" : band.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <text
                      x={bandMidX}
                      y={30}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      className={
                        isPhaseFocused
                          ? "fill-blue-800 dark:fill-blue-400"
                          : "fill-slate-700 dark:fill-slate-300 hover:fill-slate-950 dark:hover:fill-white"
                      }
                    >
                      {band.label}
                    </text>

                    {/* Phase Milestone Diamond + Ratio */}
                    <g transform={`translate(${bandMidX}, 47)`}>
                      <motion.polygon
                        points="0,-5 5,0 0,5 -5,0"
                        animate={
                          isPhaseCleared && !prefersReducedMotion
                            ? { scale: [1, 1.15, 1] }
                            : { scale: 1 }
                        }
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className={
                          isPhaseCleared
                            ? "fill-emerald-700 dark:fill-emerald-400 stroke-emerald-700 dark:stroke-emerald-400"
                            : "fill-transparent stroke-stone-400 dark:stroke-slate-600"
                        }
                        strokeWidth="1.25"
                      />
                      <text
                        x={10}
                        y={3.5}
                        textAnchor="start"
                        fontSize="9.5"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                        className={
                          isPhaseCleared
                            ? "fill-emerald-700 dark:fill-emerald-400"
                            : "fill-stone-500 dark:fill-slate-400"
                        }
                      >
                        {isPhaseCleared ? "Cleared" : `${phaseDoneCount}/${phaseWeeks.length}`}
                      </text>
                    </g>
                  </g>
                </g>
              );
            })}

            {/* Horizontal baseline horizon guide */}
            <line
              x1={32}
              y1={156}
              x2={1088}
              y2={156}
              className="stroke-stone-200/70 dark:stroke-slate-800/70"
              strokeWidth="1"
            />

            {/* Connecting Bezier Trajectory Segments (C1 -> C2 -> ... -> C12) */}
            {JOURNEY_STATIONS.slice(0, -1).map((station, i) => {
              const nextStation = JOURNEY_STATIONS[i + 1];
              const d = buildBezierSegment(station, nextStation);
              const fromDone = completedSet.has(station.id);
              const toDone = completedSet.has(nextStation.id);
              const isCompletedEdge = fromDone && toDone;
              const isFrontierEdge =
                !allCompleted && fromDone && nextStation.id === nextRecommendedWeekId;
              const isEdgeDimmed =
                phaseFilter !== "all" &&
                station.phaseId !== phaseFilter &&
                nextStation.phaseId !== phaseFilter;

              return (
                <g
                  key={`edge-${station.id}-${nextStation.id}`}
                  className={`transition-opacity duration-200 ${
                    isEdgeDimmed ? "opacity-25" : "opacity-100"
                  }`}
                >
                  {/* Base Pending Dashed Track */}
                  <path
                    d={d}
                    fill="none"
                    className="stroke-stone-300 dark:stroke-slate-700"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />

                  {/* Completed Emerald Trajectory */}
                  {isCompletedEdge && (
                    <motion.path
                      d={d}
                      fill="none"
                      className="stroke-emerald-600 dark:stroke-emerald-400"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}

                  {/* Active Frontier Edge Leading Into Next Pending Milestone */}
                  {isFrontierEdge && (
                    <>
                      <motion.path
                        d={d}
                        fill="none"
                        className="stroke-blue-700/80 dark:stroke-blue-400/85"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      />
                      {!prefersReducedMotion && (
                        <motion.path
                          d={d}
                          fill="none"
                          className="stroke-blue-300 dark:stroke-blue-200"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeDasharray="8 28"
                          animate={{ strokeDashoffset: [36, 0] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                    </>
                  )}
                </g>
              );
            })}

            {/* 12 Interactive Week Milestone Stations */}
            {JOURNEY_STATIONS.map((station) => {
              const isDone = completedSet.has(station.id);
              const isNext = !allCompleted && station.id === nextRecommendedWeekId && !isDone;
              const isSelected = station.id === selectedId;
              const isCapstone = station.id === 11;
              const quizStats = quizByWeekId[station.id];
              const quizDone =
                quizStats && quizStats.total > 0 && quizStats.correct === quizStats.total;

              const isDimmedByPhase =
                phaseFilter !== "all" && station.phaseId !== phaseFilter && !isSelected;
              const isDimmedByScope =
                ((studyScopeFilter === "remaining" && isDone) ||
                  (studyScopeFilter === "completed" && !isDone)) &&
                !isSelected;
              const isDimmed = isDimmedByPhase || isDimmedByScope;

              const statusText = isDone
                ? "Completed"
                : isNext
                  ? "Up Next"
                  : isCapstone
                    ? "Capstone"
                    : "Pending";

              return (
                <g
                  key={station.id}
                  ref={(el) => {
                    nodeButtonRefs.current[station.id] = el;
                  }}
                  transform={`translate(${station.x}, ${station.y})`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${formatClassLabel(station.id)}: ${weekById[station.id]?.title || station.shortLabel} — ${statusText}`}
                  onClick={() => handleManualSelect(station.id)}
                  onKeyDown={(e) => handleStationKeyDown(e, station.id)}
                  className={`cursor-pointer outline-none transition-opacity duration-200 ${
                    isDimmed ? "opacity-30 hover:opacity-100" : "opacity-100"
                  }`}
                >
                  {/* Calm Expanding Halo on the Active Pending Frontier Milestone */}
                  {isNext && !prefersReducedMotion && (
                    <motion.circle
                      r={24}
                      fill="none"
                      className="stroke-blue-700/55 dark:stroke-blue-400/60"
                      strokeWidth="1.75"
                      initial={{ scale: 0.96, opacity: 0.55 }}
                      animate={{ scale: [0.96, 1.44], opacity: [0.55, 0] }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />
                  )}

                  {/* Selected Node Outer Architectural Ring */}
                  {isSelected && (
                    <motion.circle
                      r={28}
                      fill="none"
                      initial={prefersReducedMotion ? false : { scale: 0.88, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className={
                        isDone
                          ? "stroke-emerald-700/55 dark:stroke-emerald-400/65"
                          : "stroke-blue-800/65 dark:stroke-blue-400/75"
                      }
                      strokeWidth="1.75"
                    />
                  )}

                  {/* Node Interactive Scale Wrapper (compositor transform only) */}
                  <motion.g
                    animate={{ scale: isSelected ? 1.07 : 1 }}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* Capstone subtle outer octagram/diamond halo */}
                    {isCapstone && (
                      <circle
                        r={24}
                        fill="none"
                        className={
                          isDone
                            ? "stroke-emerald-600/40 dark:stroke-emerald-400/45"
                            : "stroke-amber-600/45 dark:stroke-amber-400/45"
                        }
                        strokeWidth="1.25"
                        strokeDasharray="3 3"
                      />
                    )}

                    {/* Primary Medallion Circle */}
                    <circle
                      r={20}
                      className={
                        isDone
                          ? "fill-emerald-700 dark:fill-emerald-500 stroke-white dark:stroke-slate-950"
                          : isNext
                            ? "fill-blue-800 dark:fill-blue-500 stroke-white dark:stroke-slate-950"
                            : isSelected
                              ? "fill-white dark:fill-slate-800 stroke-blue-800 dark:stroke-blue-400"
                              : "fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-600"
                      }
                      strokeWidth={isSelected && !isDone && !isNext ? "2.5" : "2"}
                      strokeDasharray={!isDone && !isNext && !isSelected ? "3 2" : undefined}
                    />

                    {/* Inner Glyph: Animated Checkmark for Completed or Week Code for Pending */}
                    {isDone ? (
                      <g>
                        <motion.path
                          d="M -6.5 0.5 L -1.8 5.2 L 7 -4.8"
                          fill="none"
                          className="stroke-white dark:stroke-slate-950"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </g>
                    ) : (
                      <text
                        y="4.5"
                        textAnchor="middle"
                        fontSize="11.5"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        className={
                          isNext
                            ? "fill-white"
                            : isSelected
                              ? "fill-blue-900 dark:fill-blue-300"
                              : "fill-slate-800 dark:fill-slate-200"
                        }
                      >
                        {formatClassShort(station.id)}
                      </text>
                    )}

                    {/* Subtle Small Class Number Sub-Tag Above Completed Node */}
                    {isDone && (
                      <text
                        y="-26"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        className="fill-emerald-800 dark:fill-emerald-400"
                      >
                        {formatClassShort(station.id)}
                      </text>
                    )}

                    {/* Tiny Quiz Mastery Star on Upper-Right Rim if 100% Quiz Mastered */}
                    {quizDone && (
                      <circle
                        cx="14"
                        cy="-14"
                        r="4.5"
                        className="fill-amber-500 dark:fill-amber-400 stroke-white dark:stroke-slate-950"
                        strokeWidth="1.5"
                      />
                    )}
                  </motion.g>

                  {/* Station Short Title Below Node */}
                  <text
                    y="38"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight={isSelected || isNext ? "700" : "500"}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className={
                      isSelected
                        ? "fill-slate-950 dark:fill-white"
                        : isDone
                          ? "fill-emerald-900 dark:fill-emerald-300"
                          : isNext
                            ? "fill-blue-900 dark:fill-blue-300"
                            : "fill-slate-700 dark:fill-slate-300"
                    }
                  >
                    {station.shortLabel}
                  </text>

                  {/* Dual-Coded Explicit Status Micro-Label Below Title */}
                  <text
                    y="52"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                    className={
                      isDone
                        ? "fill-emerald-700 dark:fill-emerald-400"
                        : isNext
                          ? "fill-blue-800 dark:fill-blue-400"
                          : "fill-stone-500 dark:fill-slate-500"
                    }
                  >
                    {statusText}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Zone 2: Selected Milestone Briefing & Live Action Bar */}
        <div className="border-t border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 px-5 sm:px-6 py-4 sm:py-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStation.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -3 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              {/* Top Row: Full-Measure Milestone Briefing + Compact Stepper */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-5">
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
                      Class {getClassNumber(activeStation.id)} of 12
                    </span>
                    <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-slate-600 dark:text-slate-400">
                      {activePhase.title}
                    </span>
                    <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                      ·
                    </span>
                    <span
                      className={`font-semibold ${
                        isActiveDone
                          ? "text-emerald-700 dark:text-emerald-400"
                          : isActiveNext
                            ? "text-blue-800 dark:text-blue-400"
                            : "text-amber-700 dark:text-amber-400"
                      }`}
                    >
                      {isActiveDone
                        ? "✓ Completed Milestone"
                        : isActiveNext
                          ? "◎ Next Pending Milestone"
                          : "○ Pending Milestone"}
                    </span>
                    {activeQuiz && activeQuiz.total > 0 && (
                      <>
                        <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                          Quiz {activeQuiz.correct}/{activeQuiz.total}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h3 className="font-serif text-lg sm:text-[1.2rem] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                      {activeWeek?.title ?? activeStation.shortLabel}
                    </h3>
                    {activeWeek?.chineseTitle && (
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {activeWeek.chineseTitle}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[68ch]">
                    {activeStation.milestoneObjective}
                  </p>

                  {activeWeek?.coreConcepts && activeWeek.coreConcepts.length > 0 && (
                    <div className="text-[11.5px] text-stone-500 dark:text-slate-400 pt-0.5">
                      Key concepts: {activeWeek.coreConcepts.slice(0, 3).join(" · ")}
                    </div>
                  )}
                </div>

                {/* Prev / Next Milestone Stepper */}
                <div className="flex items-center gap-1.5 text-xs shrink-0 self-start">
                  <button
                    type="button"
                    disabled={activeStation.id <= 0}
                    onClick={() => handleManualSelect(Math.max(0, activeStation.id - 1))}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[32px] rounded-md border border-stone-200/90 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Prev
                  </button>
                  <span className="font-mono tabular-nums text-[11px] text-stone-500 dark:text-slate-400 px-1.5">
                    {activeStation.id + 1} / 12
                  </span>
                  <button
                    type="button"
                    disabled={activeStation.id >= 11}
                    onClick={() => handleManualSelect(Math.min(11, activeStation.id + 1))}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[32px] rounded-md border border-stone-200/90 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3.5 border-t border-stone-200/80 dark:border-slate-800/80">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenWeek(activeStation.id, "notes")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[36px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Open Notes
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWeekCompleted(activeStation.id)}
                    aria-pressed={isActiveDone}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActiveDone
                        ? "bg-emerald-50/90 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-300"
                        : "bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    {isActiveDone ? "Studied" : "Mark Studied"}
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenWeek(activeStation.id, "simulator")}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-700 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                    Lab
                  </button>

                  {activeStation.id >= 1 && (
                    <button
                      type="button"
                      onClick={() => onOpenQuizMode("practice", activeStation.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-700 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      Quiz
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onPresentWeek(activeStation.id)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-2 min-h-[36px] text-xs font-semibold text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                  Present
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
