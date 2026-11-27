import React, { useMemo, useState } from "react";
import type { ExamAttemptRecord, MistakeEntry } from "./ExamAndMistakeWorkbench";
import type { EvaluatedCompetencyBadge } from "../data/competencyBadges";
import { OverviewCompetencyStrip } from "./SidebarCompetencyPanel";

export interface OverviewWeekItem {
  id: number;
  title: string;
  chineseTitle: string;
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
  onOpenQuizMode: (mode: "practice" | "exam" | "mistakes") => void;
  competencyBadges?: EvaluatedCompetencyBadge[];
  onTriggerCompetencyAction?: (action: { type: "week" | "quiz" | "exam"; weekId?: number }) => void;
}

type PhaseFilterId = "all" | "foundations" | "phase1" | "phase2" | "phase3" | "capstone";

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
    thesis: "Integrate the 10-week diagnostic flowchart, formula ledger, and second-order incentive audits across multi-stage deals.",
    weekIds: [11],
  },
];

const SHORT_WEEK_LABELS: Record<number, string> = {
  0: "Diagnosis",
  1: "Dilemmas",
  2: "Sequential",
  3: "Nash Eq",
  4: "Mixed",
  5: "Commitment",
  6: "Repeated",
  7: "Auctions I",
  8: "Auctions II",
  9: "Bargaining",
  10: "Asym. Info",
  11: "Synthesis",
};

interface SvgNodePos {
  id: number;
  x: number;
  y: number;
  phase: Exclude<PhaseFilterId, "all">;
}

const ARCHITECTURE_NODES: SvgNodePos[] = [
  // Row 1: Foundations -> Phase I
  { id: 0, x: 56, y: 54, phase: "foundations" },
  { id: 1, x: 168, y: 54, phase: "phase1" },
  { id: 2, x: 266, y: 54, phase: "phase1" },
  { id: 3, x: 364, y: 54, phase: "phase1" },
  // Row 2: Phase II (right-to-left serpentine flow for visual rhythm)
  { id: 4, x: 364, y: 146, phase: "phase2" },
  { id: 5, x: 244, y: 146, phase: "phase2" },
  { id: 6, x: 124, y: 146, phase: "phase2" },
  // Row 3: Phase III -> Capstone
  { id: 7, x: 56, y: 238, phase: "phase3" },
  { id: 8, x: 136, y: 238, phase: "phase3" },
  { id: 9, x: 216, y: 238, phase: "phase3" },
  { id: 10, x: 296, y: 238, phase: "phase3" },
  { id: 11, x: 386, y: 238, phase: "capstone" },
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
  competencyBadges = [],
  onTriggerCompetencyAction,
}) => {
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilterId>("all");
  const [hoveredWeekId, setHoveredWeekId] = useState<number | null>(null);

  const weekById = useMemo(() => {
    const map: Record<number, OverviewWeekItem> = {};
    for (const w of curriculum) map[w.id] = w;
    return map;
  }, [curriculum]);

  const completedCount = completedWeeks.length;
  const totalModules = curriculum.length;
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

  const inspectedWeek = weekById[hoveredWeekId ?? nextRecommendedWeekId] ?? curriculum[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ================================================================ */}
      {/* SECTION 1: EDITORIAL MASTHEAD HERO + INTERACTIVE SVG ARCHITECTURE */}
      {/* ================================================================ */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 lg:p-10 space-y-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
          {/* Left: Editorial Masthead */}
          <div className="xl:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>Executive Master &amp; MBA</span>
                <span aria-hidden="true">·</span>
                <span>Prof. Chiu Yu Ko</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">12 Modules (W0–W11)</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-slate-50 tracking-tight leading-[1.15] text-balance">
                Strategic Thinking: Game Theory for Business Strategy
              </h1>

              <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                A structured ten-week executive curriculum and capstone synthesis covering competitive
                pricing, sequential commitment, repeated deterrence, auctions, bilateral bargaining,
                and asymmetric information.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenWeek(nextRecommendedWeekId, "notes")}
                  className="px-4 py-2.5 text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {completedCount === 0
                    ? "Start with Week 0"
                    : completedCount >= totalModules
                      ? "Review Week 11 Synthesis"
                      : `Continue Week ${nextRecommendedWeekId}`}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuizMode("exam")}
                  className="px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Timed Mock Exam
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTool("oligopoly")}
                  className="px-4 py-2.5 text-xs font-medium text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0"
                >
                  Oligopoly Solver →
                </button>
              </div>

              {/* Three-Step Method Micro-Index */}
              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200 dark:border-slate-800 text-xs">
                <div className="space-y-0.5">
                  <div className="font-mono tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                    01. Diagnose
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 leading-snug">
                    Players, timing &amp; private facts
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-mono tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                    02. Formalize
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 leading-snug">
                    Matrices, trees &amp; payoff curves
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-mono tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                    03. Solve
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 leading-snug">
                    Equilibria &amp; incentive audits
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Pure-SVG Course Architecture Map */}
          <div className="xl:col-span-6 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Course Architecture Map
              </span>
              <span className="text-slate-600 dark:text-slate-400">
                Select any node to jump directly
              </span>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 442 288"
                role="img"
                aria-label="Interactive 12-week strategic course map from Week 0 Foundations through Phases I, II, III to Week 11 Capstone Synthesis"
                className="w-full h-auto min-w-[320px]"
              >
                {/* Phase Track Band Labels */}
                <text
                  x="16"
                  y="20"
                  className="fill-slate-500 dark:fill-slate-400"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  FOUNDATIONS → PHASE I · MAP THE GAME
                </text>
                <text
                  x="16"
                  y="112"
                  className="fill-slate-500 dark:fill-slate-400"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  PHASE II · SHAPE RIVAL BEHAVIOR
                </text>
                <text
                  x="16"
                  y="204"
                  className="fill-slate-500 dark:fill-slate-400"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  PHASE III · AUCTIONS, BARGAINING &amp; INFO → CAPSTONE
                </text>

                {/* Serpentine Progression Connectors */}
                <path
                  d="M 56 54 L 364 54 C 402 54 402 146 364 146 L 124 146 C 32 146 32 238 56 238 L 386 238"
                  fill="none"
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Clickable Module Nodes */}
                {ARCHITECTURE_NODES.map((node) => {
                  const isDone = completedWeeks.includes(node.id);
                  const isNext = node.id === nextRecommendedWeekId && !isDone;
                  const isHovered = hoveredWeekId === node.id;

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Open Week ${node.id}: ${weekById[node.id]?.title || SHORT_WEEK_LABELS[node.id]}${isDone ? " (Studied)" : ""}`}
                      onClick={() => onOpenWeek(node.id, node.id === 11 ? "simulator" : "notes")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onOpenWeek(node.id, node.id === 11 ? "simulator" : "notes");
                        }
                      }}
                      onMouseEnter={() => setHoveredWeekId(node.id)}
                      onMouseLeave={() => setHoveredWeekId(null)}
                      onFocus={() => setHoveredWeekId(node.id)}
                      onBlur={() => setHoveredWeekId(null)}
                      className="cursor-pointer outline-none"
                    >
                      {(isHovered || isNext) && (
                        <circle
                          r="23"
                          className="fill-blue-500/15 dark:fill-blue-400/20 stroke-blue-600/40 dark:stroke-blue-400/50"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        r="17"
                        className={
                          isDone
                            ? "fill-emerald-700 dark:fill-emerald-600 stroke-white dark:stroke-slate-950"
                            : isHovered || isNext
                              ? "fill-blue-700 dark:fill-blue-500 stroke-white dark:stroke-slate-950"
                              : "fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-600"
                        }
                        strokeWidth="2"
                      />
                      <text
                        y="4"
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        className={
                          isDone || isHovered || isNext
                            ? "fill-white"
                            : "fill-slate-800 dark:fill-slate-200"
                        }
                      >
                        {isDone ? "✓" : `W${node.id}`}
                      </text>
                      <text
                        y="32"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight={isHovered || isNext ? "700" : "500"}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        className={
                          isHovered || isNext
                            ? "fill-blue-800 dark:fill-blue-300"
                            : "fill-slate-600 dark:fill-slate-400"
                        }
                      >
                        {SHORT_WEEK_LABELS[node.id]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Live Node Inspector Caption */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
              <div className="min-w-0">
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 mr-2">
                  Week {inspectedWeek.id}
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {inspectedWeek.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenWeek(inspectedWeek.id, "notes")}
                className="text-blue-700 dark:text-blue-400 hover:underline font-medium whitespace-nowrap shrink-0"
              >
                Open →
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* FULL-WIDTH 4-COLUMN STUDY PULSE STRIP                            */}
        {/* ================================================================ */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Modules Studied
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                {completedCount}/{totalModules}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
                ({progressPct}%)
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Practice Accuracy
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                {quizAccuracyPct !== null ? `${quizAccuracyPct}%` : "—"}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
                {totalQuizAnswered}/{totalQuizCount} drills
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuizMode("practice")}
              className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
            >
              Open Practice Drills →
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Active Mistake Queue
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className={`text-xl font-bold font-mono tabular-nums ${
                  activeMistakeCount > 0
                    ? "text-amber-700 dark:text-amber-400"
                    : "text-emerald-700 dark:text-emerald-400"
                }`}
              >
                {activeMistakeCount}
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {activeMistakeCount === 0 ? "All clear" : "items to resolve"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuizMode("mistakes")}
              className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
            >
              Review Weak Areas →
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Latest Mock Exam
            </div>
            {latestExam ? (
              <>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                    {Math.round((latestExam.correctCount / latestExam.totalQuestions) * 100)}%
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
                    {latestExam.correctCount}/{latestExam.totalQuestions}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuizMode("exam")}
                  className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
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
                  className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
                >
                  Start Timed Exam →
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 2: INTERACTIVE VISUAL PHASE ROADMAP (WEEKS 0–11)         */}
      {/* ================================================================ */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Curriculum Progression · Weeks 0–11
            </div>
            <h2 className="font-serif text-2xl font-semibold text-slate-900 dark:text-slate-50 tracking-tight">
              Visual Course Roadmap
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Phase Filter Segmented Control */}
            <div
              role="group"
              aria-label="Filter roadmap by course phase"
              className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto max-w-full text-xs font-medium"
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
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={phaseFilter === tab.id}
                  onClick={() => setPhaseFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    phaseFilter === tab.id
                      ? "bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {hasAnyProgress && (
              <button
                type="button"
                onClick={onResetAllProgress}
                className="text-xs text-rose-700 dark:text-rose-400 hover:text-rose-900 dark:hover:text-rose-300 font-medium underline whitespace-nowrap"
              >
                Reset Progress
              </button>
            )}
          </div>
        </div>

        {/* Phase Tracks */}
        <div className="space-y-8">
          {visiblePhases.map((phase) => {
            const phaseWeeks = phase.weekIds
              .map((id) => weekById[id])
              .filter(Boolean) as OverviewWeekItem[];
            const phaseDone = phaseWeeks.filter((w) => completedWeeks.includes(w.id)).length;

            return (
              <div key={phase.id} className="space-y-3">
                {/* Phase Header */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                        {phase.index}.
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-50">
                        {phase.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
                      {phase.thesis}
                    </p>
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 shrink-0">
                    {phaseDone}/{phaseWeeks.length} studied
                  </div>
                </div>

                {/* Module Rows inside Phase */}
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                  {phaseWeeks.map((week) => {
                    const isDone = completedWeeks.includes(week.id);
                    const isRecommended = week.id === nextRecommendedWeekId && !isDone;
                    return (
                      <div
                        key={week.id}
                        className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-4 min-w-0">
                          <span
                            className={`font-mono tabular-nums text-xs font-semibold w-8 pt-0.5 shrink-0 ${
                              isDone
                                ? "text-emerald-700 dark:text-emerald-400"
                                : isRecommended
                                  ? "text-blue-700 dark:text-blue-400"
                                  : "text-slate-600 dark:text-slate-400"
                            }`}
                          >
                            W{week.id}
                          </span>
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                              <button
                                type="button"
                                onClick={() => onOpenWeek(week.id, "notes")}
                                className="text-left text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                              >
                                {week.title}
                              </button>
                              {isRecommended && (
                                <span className="text-xs font-medium text-blue-700 dark:text-blue-400">
                                  · Up Next
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                              {week.chineseTitle} · {week.coreConcepts.slice(0, 2).join(" · ")}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center flex-wrap gap-3 pl-12 lg:pl-0 shrink-0 text-xs font-medium">
                          <button
                            type="button"
                            onClick={() => onToggleWeekCompleted(week.id)}
                            aria-pressed={isDone}
                            className={`px-2.5 py-1.5 rounded-md border transition-colors whitespace-nowrap ${
                              isDone
                                ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-300 font-semibold"
                                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                            }`}
                          >
                            {isDone ? "✓ Studied" : "Mark Studied"}
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenWeek(week.id, "notes")}
                            className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
                          >
                            Notes
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenWeek(week.id, "simulator")}
                            className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
                          >
                            Lab
                          </button>
                          <button
                            type="button"
                            onClick={() => onPresentWeek(week.id)}
                            className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 font-semibold transition-colors whitespace-nowrap"
                          >
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M2 3h20" />
                              <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
                              <path d="m7 21 5-5 5 5" />
                            </svg>
                            Present
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 2B: STRATEGIC COMPETENCY CREDENTIALS                     */}
      {/* ================================================================ */}
      {competencyBadges.length > 0 && onTriggerCompetencyAction && (
        <OverviewCompetencyStrip
          badges={competencyBadges}
          onTriggerAction={onTriggerCompetencyAction}
        />
      )}

      {/* ================================================================ */}
      {/* SECTION 3: QUICK-LAUNCH INTERACTIVE TOOLKIT & EXAM SUITE         */}
      {/* ================================================================ */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onOpenTool("oligopoly")}
          className="text-left p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 rounded-xl transition-colors space-y-2"
        >
          <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
            Tool · Quantitative Lab
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Oligopoly Solver
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Cournot reaction curves, Stackelberg leadership, and differentiated Bertrand margins.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenTool("matrix")}
          className="text-left p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 rounded-xl transition-colors space-y-2"
        >
          <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
            Tool · Normal Form
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
            2×2 Matrix Solver
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Pure Nash equilibria, strictly dominated moves, and exact mixed probabilities.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenQuizMode("exam")}
          className="text-left p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 rounded-xl transition-colors space-y-2"
        >
          <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
            Assessment · Timed
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Mock Exam &amp; Diagnostics
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Closed-book countdown across 48 cases with weakest-module breakdown and mistake tracking.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenWeek(11, "simulator")}
          className="text-left p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 rounded-xl transition-colors space-y-2"
        >
          <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
            Capstone · Week 11
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Diagnostic Flowchart
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Master decision tree, 10-week formula ledger, and multi-stage executive synthesis.
          </p>
        </button>
      </section>
    </div>
  );
};
