import type { ExamAttemptRecord } from "../components/ExamAndMistakeWorkbench";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";

export type BadgeEmblemKey =
  | "compass"
  | "crown-matrix"
  | "branch-tree"
  | "equilibrium-wave"
  | "gavel-grid"
  | "scales"
  | "signal-prism"
  | "laurel-star";

export type BadgeCategory =
  | "Core Pillars"
  | "Class Milestones"
  | "Quiz Mastery"
  | "Exam & Phase Honors";

export interface QuizQuestionMeta {
  id: string;
  weekId: number;
  correctIndex: number;
}

export interface BadgeHistoryRecord {
  badgeId: string;
  earnedAt: string;
  masteredAt?: string;
  unlockedVia?: "modules" | "quiz" | "both" | null;
}

export interface CompetencyBadgeDefinition {
  id: string;
  title: string;
  shortTitle: string;
  domain: string;
  category: BadgeCategory;
  description: string;
  emblem: BadgeEmblemKey;
  accent: "blue" | "emerald" | "amber" | "indigo";
  requiredWeeks: number[];
  /** Optional lower threshold of requiredWeeks needed to unlock via modules (defaults to all requiredWeeks). */
  minWeeksToUnlock?: number;
  quizWeekIds?: number[];
  minQuizCorrect?: number;
  minTotalQuizCorrect?: number;
  minExamScorePct?: number;
  ctaTarget: {
    type: "week" | "quiz" | "exam";
    weekId?: number;
    label: string;
  };
}

export interface EvaluatedCompetencyBadge extends CompetencyBadgeDefinition {
  earned: boolean;
  mastered: boolean;
  weeksMet: boolean;
  quizMet: boolean;
  unlockedVia: "both" | "modules" | "quiz" | null;
  progressPct: number;
  weeksDone: number;
  weeksRequired: number;
  quizCorrectCount: number;
  quizRequiredCount: number;
  examMet: boolean;
  moduleMilestoneText: string;
  quizMilestoneText: string;
  /** Primary explicit requirement headline shown in the Strategic Leaderboard */
  achievementRequirement: string;
  /** Current live measurement text shown alongside the requirement */
  liveProgressDetail: string;
  requirementLine: string;
  nextStepLabel: string;
  nextStepAction: { type: "week" | "quiz" | "exam"; weekId?: number };
}

export const COMPETENCY_BADGE_DEFINITIONS: CompetencyBadgeDefinition[] = [
  {
    id: "strategic-diagnostician",
    title: "Strategic Diagnostician",
    shortTitle: "Diagnostician",
    domain: "Foundations · C1–C2",
    category: "Core Pillars",
    description:
      "Classifies players, move timing, and payoff interdependence before choosing an analytical tool.",
    emblem: "compass",
    accent: "blue",
    requiredWeeks: [0, 1],
    minWeeksToUnlock: 1,
    quizWeekIds: [1, 2, 3],
    minQuizCorrect: 2,
    ctaTarget: { type: "week", weekId: 0, label: "Open Class 1" },
  },
  {
    id: "master-of-dominance",
    title: "Master of Dominance",
    shortTitle: "Dominance",
    domain: "Phase I · C2 & C4",
    category: "Core Pillars",
    description:
      "Identifies strictly dominant traps, executes IESDS pruning, and solves simultaneous Nash and oligopoly markets.",
    emblem: "crown-matrix",
    accent: "indigo",
    requiredWeeks: [1, 3],
    quizWeekIds: [1, 3],
    minQuizCorrect: 3,
    ctaTarget: { type: "week", weekId: 1, label: "Study Dominance" },
  },
  {
    id: "backward-induction-architect",
    title: "Backward Induction Architect",
    shortTitle: "Rollback",
    domain: "Sequential · C3 & C6",
    category: "Core Pillars",
    description:
      "Folds extensive-form trees from terminal payoffs and distinguishes empty bluffs from irreversible commitments.",
    emblem: "branch-tree",
    accent: "emerald",
    requiredWeeks: [2, 5],
    quizWeekIds: [2, 5],
    minQuizCorrect: 2,
    ctaTarget: { type: "week", weekId: 2, label: "Study Game Trees" },
  },
  {
    id: "equilibrium-strategist",
    title: "Equilibrium Strategist",
    shortTitle: "Dynamic Eq.",
    domain: "Phase II · C5 & C7",
    category: "Core Pillars",
    description:
      "Calibrates mixed-strategy indifference probabilities and Grim Trigger patience thresholds for repeated competition.",
    emblem: "equilibrium-wave",
    accent: "blue",
    requiredWeeks: [4, 6],
    quizWeekIds: [4, 6],
    minQuizCorrect: 3,
    ctaTarget: { type: "week", weekId: 4, label: "Study Mixed & Repeated" },
  },
  {
    id: "mechanism-designer",
    title: "Mechanism & Auction Designer",
    shortTitle: "Mechanisms",
    domain: "Phase III · C8 & C9",
    category: "Core Pillars",
    description:
      "Designs incentive-compatible auctions, optimal bid shading rules, screening menus, and VCG externality payments.",
    emblem: "gavel-grid",
    accent: "amber",
    requiredWeeks: [7, 8],
    quizWeekIds: [7, 8],
    minQuizCorrect: 5,
    ctaTarget: { type: "week", weekId: 7, label: "Study Auctions" },
  },
  {
    id: "bargaining-tactician",
    title: "Bargaining Tactician",
    shortTitle: "Bargaining",
    domain: "Negotiation · C10",
    category: "Core Pillars",
    description:
      "Leverages outside options (BATNA), Rubinstein patience ratios, and multi-issue logrolling to expand and capture surplus.",
    emblem: "scales",
    accent: "emerald",
    requiredWeeks: [9],
    quizWeekIds: [9],
    minQuizCorrect: 3,
    ctaTarget: { type: "week", weekId: 9, label: "Study Bargaining" },
  },
  {
    id: "information-asymmetrician",
    title: "Information Strategist",
    shortTitle: "Asymmetric Info",
    domain: "Signaling · C11",
    category: "Core Pillars",
    description:
      "Diagnoses Lemons unraveling, single-crossing separating signals, screening contracts, and moral-hazard trade-offs.",
    emblem: "signal-prism",
    accent: "indigo",
    requiredWeeks: [10],
    quizWeekIds: [10],
    minQuizCorrect: 3,
    ctaTarget: { type: "week", weekId: 10, label: "Study Asymmetric Info" },
  },
  {
    id: "grand-strategist",
    title: "Grand Strategist",
    shortTitle: "Grand Master",
    domain: "Capstone · C12 & Exam",
    category: "Core Pillars",
    description:
      "Completes the Class 12 Synthesis or proves executive readiness via ≥75% Timed Mock Exam score or 20+ quiz solutions.",
    emblem: "laurel-star",
    accent: "amber",
    requiredWeeks: [11],
    minTotalQuizCorrect: 20,
    minExamScorePct: 75,
    ctaTarget: { type: "exam", label: "Take Mock Exam" },
  },
];

export interface CompetencyEvaluationParams {
  completedWeeks: number[];
  quizAnswers: Record<string, number>;
  questions: QuizQuestionMeta[];
  examHistory: ExamAttemptRecord[];
}

export function evaluateCompetencyBadges(
  params: CompetencyEvaluationParams
): EvaluatedCompetencyBadge[] {
  const { completedWeeks, quizAnswers, questions, examHistory } = params;

  const correctByWeek: Record<number, number> = {};
  let totalCorrect = 0;

  for (const q of questions) {
    if (quizAnswers[q.id] === q.correctIndex) {
      totalCorrect++;
      correctByWeek[q.weekId] = (correctByWeek[q.weekId] || 0) + 1;
    }
  }

  const bestExamPct = examHistory.reduce((best, attempt) => {
    const pct =
      attempt.totalQuestions > 0
        ? Math.round((attempt.correctCount / attempt.totalQuestions) * 100)
        : 0;
    return Math.max(best, pct);
  }, 0);

  return COMPETENCY_BADGE_DEFINITIONS.map((def) => {
    const weeksDone = def.requiredWeeks.filter((w) => completedWeeks.includes(w)).length;
    const weeksRequired = def.minWeeksToUnlock ?? def.requiredWeeks.length;
    const allRequiredWeeksDone = weeksDone >= def.requiredWeeks.length;
    const weeksMet = weeksDone >= weeksRequired;
    const nextMissingWeek = def.requiredWeeks.find((w) => !completedWeeks.includes(w));

    let quizCorrectCount = 0;
    let quizRequiredCount = 0;
    let quizMet = false;
    let examMet = false;

    if (def.quizWeekIds && def.minQuizCorrect) {
      quizRequiredCount = def.minQuizCorrect;
      quizCorrectCount = def.quizWeekIds.reduce((sum, w) => sum + (correctByWeek[w] || 0), 0);
      quizMet = quizCorrectCount >= quizRequiredCount;
      examMet = quizMet;
    } else if (def.minTotalQuizCorrect || def.minExamScorePct) {
      quizRequiredCount = def.minTotalQuizCorrect ?? 0;
      quizCorrectCount = totalCorrect;
      const reachedQuizCount = def.minTotalQuizCorrect ? totalCorrect >= def.minTotalQuizCorrect : false;
      const reachedExam = def.minExamScorePct ? bestExamPct >= def.minExamScorePct : false;
      examMet = reachedExam || reachedQuizCount;
      quizMet = examMet;
    }

    const hasMilestone = Boolean(def.minQuizCorrect || def.minExamScorePct || def.minTotalQuizCorrect);

    // Dynamic unlocking: earn the badge as soon as EITHER the module milestone OR quiz/exam milestone is reached.
    // Completing BOTH (including all requiredWeeks) elevates the badge to Mastered status.
    const earned = hasMilestone ? weeksMet || quizMet : weeksMet;
    const mastered = hasMilestone ? allRequiredWeeksDone && quizMet : allRequiredWeeksDone;
    const unlockedVia: EvaluatedCompetencyBadge["unlockedVia"] = !earned
      ? null
      : weeksMet && quizMet
      ? "both"
      : weeksMet
      ? "modules"
      : "quiz";

    const weekRatio = weeksRequired > 0 ? Math.min(1, weeksDone / weeksRequired) : 1;
    let milestoneRatio = 0;
    if (def.quizWeekIds && def.minQuizCorrect) {
      milestoneRatio = Math.min(1, quizCorrectCount / def.minQuizCorrect);
    } else if (def.minExamScorePct && def.minTotalQuizCorrect) {
      milestoneRatio = Math.max(
        Math.min(1, bestExamPct / def.minExamScorePct),
        Math.min(1, totalCorrect / def.minTotalQuizCorrect)
      );
    }

    const progressPct = earned
      ? 100
      : hasMilestone
      ? Math.round(Math.max(weekRatio, milestoneRatio) * 100)
      : Math.round(weekRatio * 100);

    const weekLabel = def.requiredWeeks.map((w) => `W${w}`).join(
      def.minWeeksToUnlock && def.minWeeksToUnlock < def.requiredWeeks.length ? " or " : " & "
    );
    const moduleMilestoneText = `Modules ${weekLabel} (${Math.min(weeksDone, weeksRequired)}/${weeksRequired})`;

    let quizMilestoneText = "";
    if (def.quizWeekIds && def.minQuizCorrect) {
      const quizScope = def.quizWeekIds.map((w) => `W${w}`).join("/");
      quizMilestoneText = `${quizScope} Quizzes (${Math.min(quizCorrectCount, quizRequiredCount)}/${quizRequiredCount} correct)`;
    } else if (def.minExamScorePct && def.minTotalQuizCorrect) {
      quizMilestoneText = `Exam ≥${def.minExamScorePct}% (best ${bestExamPct}%) or ${Math.min(
        totalCorrect,
        def.minTotalQuizCorrect
      )}/${def.minTotalQuizCorrect} quizzes`;
    }

    let requirementLine = moduleMilestoneText;
    let achievementRequirement = `Complete ${weekLabel} Milestone`;
    if (def.quizWeekIds && def.minQuizCorrect) {
      requirementLine = `${weekLabel} (${Math.min(weeksDone, weeksRequired)}/${weeksRequired}) or Quiz ${Math.min(
        quizCorrectCount,
        quizRequiredCount
      )}/${quizRequiredCount}`;
      achievementRequirement = `Complete ${weekLabel} Milestone or Quiz Milestone (${def.minQuizCorrect} correct in ${def.quizWeekIds
        .map((w) => `W${w}`)
        .join("/")})`;
    } else if (def.minExamScorePct && def.minTotalQuizCorrect) {
      requirementLine = `C12 (${weeksDone}/1) or Exam ≥${def.minExamScorePct}% / ${Math.min(
        totalCorrect,
        def.minTotalQuizCorrect
      )}/${def.minTotalQuizCorrect} quizzes`;
      achievementRequirement = `Complete Class 12 Milestone or Exam Milestone (${def.minExamScorePct}% score) / ${def.minTotalQuizCorrect} Quizzes`;
    }

    const liveProgressDetail = `${moduleMilestoneText}${
      quizMilestoneText ? ` · ${quizMilestoneText}` : ""
    }`;

    let nextStepLabel = def.ctaTarget.label;
    let nextStepAction: { type: "week" | "quiz" | "exam"; weekId?: number } = {
      type: def.ctaTarget.type,
      weekId: def.ctaTarget.weekId,
    };

    if (!earned) {
      if (milestoneRatio > weekRatio && !quizMet) {
        if (def.minExamScorePct) {
          nextStepLabel = "Take Timed Mock Exam →";
          nextStepAction = { type: "exam" };
        } else {
          nextStepLabel = "Finish Quiz Milestone →";
          nextStepAction = { type: "quiz" };
        }
      } else if (!weeksMet && nextMissingWeek !== undefined) {
        nextStepLabel = `Study ${formatClassLabel(nextMissingWeek)} →`;
        nextStepAction = { type: "week", weekId: nextMissingWeek };
      } else if (!quizMet) {
        nextStepLabel = def.minExamScorePct ? "Take Timed Mock Exam →" : "Practice Quizzes →";
        nextStepAction = { type: def.minExamScorePct ? "exam" : "quiz" };
      }
    } else if (!mastered) {
      if (!allRequiredWeeksDone && nextMissingWeek !== undefined) {
        nextStepLabel = `Master via ${formatClassLabel(nextMissingWeek)} →`;
        nextStepAction = { type: "week", weekId: nextMissingWeek };
      } else if (!quizMet) {
        nextStepLabel = def.minExamScorePct ? "Master via Mock Exam →" : "Master via Quizzes →";
        nextStepAction = { type: def.minExamScorePct ? "exam" : "quiz" };
      }
    } else {
      nextStepLabel =
        def.requiredWeeks[0] !== undefined ? `Revisit ${formatClassLabel(def.requiredWeeks[0])} →` : "Review Quizzes →";
      nextStepAction =
        def.requiredWeeks[0] !== undefined
          ? { type: "week", weekId: def.requiredWeeks[0] }
          : { type: "quiz" };
    }

    return {
      ...def,
      earned,
      mastered,
      weeksMet,
      quizMet,
      unlockedVia,
      progressPct,
      weeksDone,
      weeksRequired,
      quizCorrectCount,
      quizRequiredCount,
      examMet,
      moduleMilestoneText,
      quizMilestoneText,
      achievementRequirement,
      liveProgressDetail,
      requirementLine,
      nextStepLabel,
      nextStepAction,
    };
  });
}

const WEEKLY_MILESTONE_SPECS: Array<{
  weekId: number;
  id: string;
  title: string;
  shortTitle: string;
  topic: string;
  description: string;
  emblem: BadgeEmblemKey;
  accent: CompetencyBadgeDefinition["accent"];
}> = [
  {
    weekId: 0,
    id: "week-0-framing-pioneer",
    title: "Strategic Framing Pioneer",
    shortTitle: "C1 Framing",
    topic: "Strategic Framing & Setup",
    description: "Establishes players, actions, information sets, and payoff structures before solving.",
    emblem: "compass",
    accent: "blue",
  },
  {
    weekId: 1,
    id: "week-1-dominance-analyst",
    title: "Dominance & IESDS Analyst",
    shortTitle: "C2 Dominance",
    topic: "Dominance & Rationalizability",
    description: "Eliminates strictly dominated strategies and diagnoses Prisoner's Dilemma traps.",
    emblem: "crown-matrix",
    accent: "indigo",
  },
  {
    weekId: 2,
    id: "week-2-tree-cartographer",
    title: "Extensive-Form Cartographer",
    shortTitle: "C3 Game Trees",
    topic: "Sequential Games & Backward Induction",
    description: "Maps multi-stage decision trees and solves for Subgame Perfect Equilibrium.",
    emblem: "branch-tree",
    accent: "emerald",
  },
  {
    weekId: 3,
    id: "week-3-oligopoly-solver",
    title: "Pure Nash & Oligopoly Solver",
    shortTitle: "C4 Oligopoly",
    topic: "Nash Equilibrium, Cournot & Bertrand",
    description: "Computes mutual best responses and quantity-versus-price oligopoly equilibria.",
    emblem: "crown-matrix",
    accent: "blue",
  },
  {
    weekId: 4,
    id: "week-4-mixing-calibrator",
    title: "Indifference & Mixing Calibrator",
    shortTitle: "C5 Mixing",
    topic: "Mixed Strategies & Randomized Play",
    description: "Derives exact indifference probabilities to keep rivals unpredictable in zero-sum and entry games.",
    emblem: "equilibrium-wave",
    accent: "indigo",
  },
  {
    weekId: 5,
    id: "week-5-commitment-architect",
    title: "Credible Commitment Architect",
    shortTitle: "C6 Commitment",
    topic: "Strategic Moves, Threats & Promises",
    description: "Designs irreversible commitments, capacity burns, and hostages that alter rival incentives.",
    emblem: "branch-tree",
    accent: "emerald",
  },
  {
    weekId: 6,
    id: "week-6-folk-negotiator",
    title: "Folk Theorem Negotiator",
    shortTitle: "C7 Repeated",
    topic: "Repeated Games & Tacit Collusion",
    description: "Calculates critical discount factors (δ*) sustaining cooperation under Grim Trigger and Tit-for-Tat.",
    emblem: "equilibrium-wave",
    accent: "blue",
  },
  {
    weekId: 7,
    id: "week-7-auction-specialist",
    title: "Revenue Equivalence Specialist",
    shortTitle: "C8 Auctions",
    topic: "Auction Theory & Optimal Bidding",
    description: "Applies Vickrey truthful bidding, first-price bid shading, and Winner's Curse adjustments.",
    emblem: "gavel-grid",
    accent: "amber",
  },
  {
    weekId: 8,
    id: "week-8-mechanism-architect",
    title: "VCG & Incentive Designer",
    shortTitle: "C9 Mechanisms",
    topic: "Mechanism Design & Revelation Principle",
    description: "Constructs IC/IR screening menus and Vickrey-Clarke-Groves externality pricing rules.",
    emblem: "gavel-grid",
    accent: "amber",
  },
  {
    weekId: 9,
    id: "week-9-rubinstein-maximizer",
    title: "Rubinstein Surplus Maximizer",
    shortTitle: "C10 Bargaining",
    topic: "Bargaining, BATNA & Logrolling",
    description: "Quantifies patience leverage, outside options, and integrative multi-issue surplus trades.",
    emblem: "scales",
    accent: "emerald",
  },
  {
    weekId: 10,
    id: "week-10-signaling-auditor",
    title: "Spence Signaling & Lemons Auditor",
    shortTitle: "C11 Signaling",
    topic: "Asymmetric Information & Moral Hazard",
    description: "Separates adverse selection from moral hazard using single-crossing signals and screening.",
    emblem: "signal-prism",
    accent: "indigo",
  },
  {
    weekId: 11,
    id: "week-11-synthesis-fellow",
    title: "Capstone Synthesis Fellow",
    shortTitle: "C12 Capstone",
    topic: "Executive Strategy Synthesis",
    description: "Integrates all eleven weeks into a unified boardroom diagnostic protocol.",
    emblem: "laurel-star",
    accent: "amber",
  },
];

/**
 * Evaluates the full 40-badge Strategic Competency catalog for the Strategic Leaderboard modal:
 * - 8 Core Pillars (also featured in the compact sidebar medallion grid)
 * - 12 Weekly Curriculum Milestones (Classes 1–12)
 * - 12 Quiz Accuracy & Volume Milestones
 * - 8 Exam & Phase Honors
 */
export function evaluateAllLeaderboardBadges(
  params: CompetencyEvaluationParams
): EvaluatedCompetencyBadge[] {
  const { completedWeeks, quizAnswers, questions, examHistory } = params;
  const coreBadges = evaluateCompetencyBadges(params);

  const answeredCount = questions.reduce(
    (sum, q) => sum + (quizAnswers[q.id] !== undefined ? 1 : 0),
    0
  );
  const totalCorrect = questions.reduce(
    (sum, q) => sum + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const totalQuestions = questions.length;
  const overallQuizAccuracyPct =
    answeredCount > 0 ? Math.round((totalCorrect / answeredCount) * 100) : 0;

  const statsForWeeks = (weekIds: number[]) => {
    const subset = questions.filter((q) => weekIds.includes(q.weekId));
    const answered = subset.filter((q) => quizAnswers[q.id] !== undefined).length;
    const correct = subset.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
    const total = subset.length;
    const scorePct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { answered, correct, total, scorePct };
  };

  const bestExamPct = examHistory.reduce((best, attempt) => {
    const pct =
      attempt.totalQuestions > 0
        ? Math.round((attempt.correctCount / attempt.totalQuestions) * 100)
        : 0;
    return Math.max(best, pct);
  }, 0);

  // 12 Weekly Curriculum Milestones (#9–#20)
  const weeklyBadges: EvaluatedCompetencyBadge[] = WEEKLY_MILESTONE_SPECS.map((spec) => {
    const isDone = completedWeeks.includes(spec.weekId);
    const weekQuiz = statsForWeeks([spec.weekId]);
    const hasWeekQuiz = weekQuiz.total > 0;
    const quizMastered = hasWeekQuiz ? weekQuiz.scorePct >= 80 : isDone;
    const requirement = `Complete ${formatClassLabel(spec.weekId)} Milestone: ${spec.topic}`;

    return {
      id: spec.id,
      title: spec.title,
      shortTitle: spec.shortTitle,
      domain: `${formatClassLabel(spec.weekId)} · Curriculum`,
      category: "Class Milestones",
      description: spec.description,
      emblem: spec.emblem,
      accent: spec.accent,
      requiredWeeks: [spec.weekId],
      ctaTarget: { type: "week", weekId: spec.weekId, label: `Open ${formatClassLabel(spec.weekId)}` },
      earned: isDone,
      mastered: isDone && quizMastered,
      weeksMet: isDone,
      quizMet: quizMastered,
      unlockedVia: isDone ? (quizMastered ? "both" : "modules") : null,
      progressPct: isDone ? 100 : 0,
      weeksDone: isDone ? 1 : 0,
      weeksRequired: 1,
      quizCorrectCount: weekQuiz.correct,
      quizRequiredCount: hasWeekQuiz ? Math.ceil(weekQuiz.total * 0.8) : 0,
      examMet: false,
      moduleMilestoneText: `Complete ${formatClassLabel(spec.weekId)} Milestone (${isDone ? 1 : 0}/1)`,
      quizMilestoneText: hasWeekQuiz
        ? `${formatClassLabel(spec.weekId)} Quiz Mastery ≥80% (${weekQuiz.correct}/${weekQuiz.total} · ${weekQuiz.scorePct}%)`
        : "",
      achievementRequirement: requirement,
      liveProgressDetail: isDone
        ? `${formatClassLabel(spec.weekId)} completed${hasWeekQuiz ? ` · ${formatClassShort(spec.weekId)} Quiz ${weekQuiz.scorePct}%` : ""}`
        : `${formatClassLabel(spec.weekId)} not yet marked complete`,
      requirementLine: requirement,
      nextStepLabel: isDone ? `Review ${formatClassLabel(spec.weekId)} →` : `Complete ${formatClassLabel(spec.weekId)} →`,
      nextStepAction: { type: "week", weekId: spec.weekId },
    };
  });

  // Helper to construct Quiz & Exam leaderboard badges cleanly
  const buildSpecializedBadge = (cfg: {
    id: string;
    title: string;
    shortTitle: string;
    domain: string;
    category: BadgeCategory;
    description: string;
    emblem: BadgeEmblemKey;
    accent: CompetencyBadgeDefinition["accent"];
    earned: boolean;
    mastered?: boolean;
    progressPct: number;
    achievementRequirement: string;
    liveProgressDetail: string;
    moduleMilestoneText: string;
    quizMilestoneText: string;
    weeksMet?: boolean;
    quizMet?: boolean;
    nextStepLabel: string;
    nextStepAction: { type: "week" | "quiz" | "exam"; weekId?: number };
    requiredWeeks?: number[];
    minExamScorePct?: number;
  }): EvaluatedCompetencyBadge => ({
    id: cfg.id,
    title: cfg.title,
    shortTitle: cfg.shortTitle,
    domain: cfg.domain,
    category: cfg.category,
    description: cfg.description,
    emblem: cfg.emblem,
    accent: cfg.accent,
    requiredWeeks: cfg.requiredWeeks ?? [],
    minExamScorePct: cfg.minExamScorePct,
    ctaTarget: {
      type: cfg.nextStepAction.type,
      weekId: cfg.nextStepAction.weekId,
      label: cfg.nextStepLabel,
    },
    earned: cfg.earned,
    mastered: cfg.mastered ?? cfg.earned,
    weeksMet: cfg.weeksMet ?? false,
    quizMet: cfg.quizMet ?? cfg.earned,
    unlockedVia: cfg.earned ? (cfg.weeksMet ? "modules" : "quiz") : null,
    progressPct: cfg.earned ? 100 : Math.max(0, Math.min(99, Math.round(cfg.progressPct))),
    weeksDone: cfg.weeksMet ? (cfg.requiredWeeks?.length ?? 1) : 0,
    weeksRequired: cfg.requiredWeeks?.length ?? 0,
    quizCorrectCount: totalCorrect,
    quizRequiredCount: 0,
    examMet: Boolean(cfg.minExamScorePct && cfg.earned),
    moduleMilestoneText: cfg.moduleMilestoneText,
    quizMilestoneText: cfg.quizMilestoneText,
    achievementRequirement: cfg.achievementRequirement,
    liveProgressDetail: cfg.liveProgressDetail,
    requirementLine: cfg.achievementRequirement,
    nextStepLabel: cfg.nextStepLabel,
    nextStepAction: cfg.nextStepAction,
  });

  // 12 Quiz Accuracy & Volume Milestones (#21–#32)
  const volumeSpecs: Array<{
    id: string;
    title: string;
    shortTitle: string;
    target: number;
    description: string;
    emblem: BadgeEmblemKey;
    accent: CompetencyBadgeDefinition["accent"];
  }> = [
    {
      id: "quiz-first-spark",
      title: "First Strategic Deduction",
      shortTitle: "1 Quiz",
      target: 1,
      description: "Solves your first graded game-theory problem in the Quiz Workbench.",
      emblem: "compass",
      accent: "blue",
    },
    {
      id: "quiz-five-correct",
      title: "Payoff Matrix Apprentice",
      shortTitle: "5 Quizzes",
      target: 5,
      description: "Builds steady analytical momentum with five correct quiz solutions.",
      emblem: "crown-matrix",
      accent: "indigo",
    },
    {
      id: "quiz-ten-correct",
      title: "Equilibrium Practitioner",
      shortTitle: "10 Quizzes",
      target: 10,
      description: "Demonstrates breadth across multiple equilibrium concepts and weeks.",
      emblem: "branch-tree",
      accent: "emerald",
    },
    {
      id: "quiz-fifteen-correct",
      title: "Strategic Problem Solver",
      shortTitle: "15 Quizzes",
      target: 15,
      description: "Consistently translates business vignettes into solvable strategic models.",
      emblem: "equilibrium-wave",
      accent: "blue",
    },
    {
      id: "quiz-twentyfive-correct",
      title: "Analytical Powerhouse",
      shortTitle: "25 Quizzes",
      target: 25,
      description: "Solves over half of the entire course quiz bank accurately.",
      emblem: "gavel-grid",
      accent: "amber",
    },
    {
      id: "quiz-thirtyfive-correct",
      title: "Curriculum Quiz Virtuoso",
      shortTitle: "35 Quizzes",
      target: 35,
      description: "Reaches elite breadth across static, dynamic, auction, and signaling questions.",
      emblem: "scales",
      accent: "emerald",
    },
    {
      id: "quiz-all-bank",
      title: "Complete Question Bank Sweep",
      shortTitle: "All Quizzes",
      target: totalQuestions || 48,
      description: "Solves every single problem in the Strategic Game Theory question bank.",
      emblem: "laurel-star",
      accent: "amber",
    },
  ];

  const quizVolumeBadges: EvaluatedCompetencyBadge[] = volumeSpecs.map((spec) => {
    const earned = totalCorrect >= spec.target;
    const pct = spec.target > 0 ? (totalCorrect / spec.target) * 100 : 0;
    const requirement = `Quiz Milestone: ${spec.target} correct ${
      spec.target === 1 ? "solution" : "solutions"
    }`;
    return buildSpecializedBadge({
      id: spec.id,
      title: spec.title,
      shortTitle: spec.shortTitle,
      domain: `Quiz Volume · ${spec.target} Solved`,
      category: "Quiz Mastery",
      description: spec.description,
      emblem: spec.emblem,
      accent: spec.accent,
      earned,
      progressPct: pct,
      achievementRequirement: requirement,
      liveProgressDetail: `${Math.min(totalCorrect, spec.target)}/${spec.target} correct`,
      moduleMilestoneText: "",
      quizMilestoneText: `${Math.min(totalCorrect, spec.target)}/${spec.target} correct answers`,
      quizMet: earned,
      nextStepLabel: earned ? "Review Quizzes →" : "Practice Quizzes →",
      nextStepAction: { type: "quiz" },
    });
  });

  const accuracySpecs: Array<{
    id: string;
    title: string;
    shortTitle: string;
    minPct: number;
    minAnswered: number;
    description: string;
    accent: CompetencyBadgeDefinition["accent"];
  }> = [
    {
      id: "quiz-accuracy-70",
      title: "70% Precision Strategist",
      shortTitle: "70% Quiz",
      minPct: 70,
      minAnswered: 5,
      description: "Maintains at least 70% accuracy across five or more attempted quiz problems.",
      accent: "blue",
    },
    {
      id: "quiz-accuracy-80",
      title: "80% High-Precision Tactician",
      shortTitle: "80% Quiz",
      minPct: 80,
      minAnswered: 8,
      description: "Sustains 80%+ quiz precision across eight or more attempted problems.",
      accent: "emerald",
    },
    {
      id: "quiz-accuracy-90",
      title: "90% Executive Accuracy Distinction",
      shortTitle: "90% Quiz",
      minPct: 90,
      minAnswered: 12,
      description: "Delivers near-flawless 90%+ accuracy across twelve or more quiz problems.",
      accent: "amber",
    },
  ];

  const quizAccuracyBadges: EvaluatedCompetencyBadge[] = accuracySpecs.map((spec) => {
    const earned = answeredCount >= spec.minAnswered && overallQuizAccuracyPct >= spec.minPct;
    const countRatio = Math.min(1, answeredCount / spec.minAnswered);
    const accRatio = Math.min(1, overallQuizAccuracyPct / spec.minPct);
    const progressPct = countRatio * accRatio * 100;
    const requirement = `Quiz Milestone: ${spec.minPct}% score (min. ${spec.minAnswered} answered)`;
    return buildSpecializedBadge({
      id: spec.id,
      title: spec.title,
      shortTitle: spec.shortTitle,
      domain: `Quiz Accuracy · ${spec.minPct}%`,
      category: "Quiz Mastery",
      description: spec.description,
      emblem: "signal-prism",
      accent: spec.accent,
      earned,
      progressPct,
      achievementRequirement: requirement,
      liveProgressDetail: `Current: ${overallQuizAccuracyPct}% across ${answeredCount} answered`,
      moduleMilestoneText: "",
      quizMilestoneText: `${overallQuizAccuracyPct}% accuracy (${answeredCount}/${spec.minAnswered} min. answered)`,
      quizMet: earned,
      nextStepLabel: earned ? "Review Quizzes →" : "Boost Quiz Accuracy →",
      nextStepAction: { type: "quiz" },
    });
  });

  const w7Quiz = statsForWeeks([7]);
  const phase3Quiz = statsForWeeks([8, 9, 10]);

  const specializedQuizBadges: EvaluatedCompetencyBadge[] = [
    buildSpecializedBadge({
      id: "quiz-auctions-ace",
      title: "Auction Bidding Ace",
      shortTitle: "Auction Ace",
      domain: "Class 8 · Quiz Specialist",
      category: "Quiz Mastery",
      description: "Scores 80% or higher across the entire Class 8 Auctions & Bid Shading question set.",
      emblem: "gavel-grid",
      accent: "amber",
      earned: w7Quiz.total > 0 && w7Quiz.scorePct >= 80,
      progressPct: (w7Quiz.scorePct / 80) * 100,
      achievementRequirement: "Quiz Milestone: 80% score on Class 8 Auction quizzes",
      liveProgressDetail: `Class 8 score: ${w7Quiz.scorePct}% (${w7Quiz.correct}/${w7Quiz.total})`,
      moduleMilestoneText: "",
      quizMilestoneText: `C8 Auctions: ${w7Quiz.correct}/${w7Quiz.total} (${w7Quiz.scorePct}% / 80% target)`,
      quizMet: w7Quiz.total > 0 && w7Quiz.scorePct >= 80,
      nextStepLabel: "Practice Auction Quizzes →",
      nextStepAction: { type: "quiz" },
    }),
    buildSpecializedBadge({
      id: "quiz-phase3-specialist",
      title: "Advanced Incentives Ace",
      shortTitle: "Incentives Ace",
      domain: "Classes 9–11 · Quiz Specialist",
      category: "Quiz Mastery",
      description: "Scores 80% or higher across Mechanism Design, Bargaining, and Signaling quizzes.",
      emblem: "scales",
      accent: "indigo",
      earned: phase3Quiz.total > 0 && phase3Quiz.scorePct >= 80,
      progressPct: (phase3Quiz.scorePct / 80) * 100,
      achievementRequirement: "Quiz Milestone: 80% score across Classes 9–11 quizzes",
      liveProgressDetail: `Classes 9–11 score: ${phase3Quiz.scorePct}% (${phase3Quiz.correct}/${phase3Quiz.total})`,
      moduleMilestoneText: "",
      quizMilestoneText: `C9–C11 Quizzes: ${phase3Quiz.correct}/${phase3Quiz.total} (${phase3Quiz.scorePct}% / 80% target)`,
      quizMet: phase3Quiz.total > 0 && phase3Quiz.scorePct >= 80,
      nextStepLabel: "Practice C9–C11 Quizzes →",
      nextStepAction: { type: "quiz" },
    }),
  ];

  // 8 Exam & Phase Honors (#33–#40)
  const phaseSpecs: Array<{
    id: string;
    title: string;
    shortTitle: string;
    domain: string;
    weeks: number[];
    description: string;
    emblem: BadgeEmblemKey;
    accent: CompetencyBadgeDefinition["accent"];
    requirement: string;
  }> = [
    {
      id: "phase-1-static-honor",
      title: "Phase I Static Games Honor",
      shortTitle: "Phase I Honor",
      domain: "Phase I · C1–C4",
      weeks: [0, 1, 2, 3],
      description: "Completes the entire Foundations & Static Competition block (Classes 1 through 3).",
      emblem: "crown-matrix",
      accent: "blue",
      requirement: "Complete Phase I Milestone: Classes 1, 2, 3 & 4",
    },
    {
      id: "phase-2-dynamic-honor",
      title: "Phase II Dynamic Strategy Honor",
      shortTitle: "Phase II Honor",
      domain: "Phase II · C5–C7",
      weeks: [4, 5, 6],
      description: "Completes Mixing, Credible Commitments, and Repeated Competition (Classes 5 through 6).",
      emblem: "equilibrium-wave",
      accent: "emerald",
      requirement: "Complete Phase II Milestone: Classes 5, 6 & 7",
    },
    {
      id: "phase-3-info-honor",
      title: "Phase III Information & Design Honor",
      shortTitle: "Phase III Honor",
      domain: "Phase III · C8–C11",
      weeks: [7, 8, 9, 10],
      description: "Completes Auctions, Mechanism Design, Bargaining, and Asymmetric Information (Classes 8–11).",
      emblem: "signal-prism",
      accent: "indigo",
      requirement: "Complete Phase III Milestone: Classes 8, 9, 10 & 11",
    },
    {
      id: "full-curriculum-scholar",
      title: "Full 12-Module Syllabus Scholar",
      shortTitle: "Full Syllabus",
      domain: "Complete Course · C1–C12",
      weeks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      description: "Completes every single module across all twelve classes of Strategic Game Theory.",
      emblem: "laurel-star",
      accent: "amber",
      requirement: "Complete All 12 Class Milestones (Classes 1–12)",
    },
  ];

  const phaseHonorBadges: EvaluatedCompetencyBadge[] = phaseSpecs.map((spec) => {
    const done = spec.weeks.filter((w) => completedWeeks.includes(w)).length;
    const nextMissing = spec.weeks.find((w) => !completedWeeks.includes(w)) ?? spec.weeks[0];
    const earned = done >= spec.weeks.length;
    return buildSpecializedBadge({
      id: spec.id,
      title: spec.title,
      shortTitle: spec.shortTitle,
      domain: spec.domain,
      category: "Exam & Phase Honors",
      description: spec.description,
      emblem: spec.emblem,
      accent: spec.accent,
      earned,
      progressPct: (done / spec.weeks.length) * 100,
      achievementRequirement: spec.requirement,
      liveProgressDetail: `${done}/${spec.weeks.length} modules completed`,
      moduleMilestoneText: `${done}/${spec.weeks.length} required modules completed`,
      quizMilestoneText: "",
      weeksMet: earned,
      quizMet: false,
      requiredWeeks: spec.weeks,
      nextStepLabel: earned ? `Revisit ${formatClassLabel(spec.weeks[0])} →` : `Study ${formatClassLabel(nextMissing)} →`,
      nextStepAction: { type: "week", weekId: nextMissing },
    });
  });

  const examSpecs: Array<{
    id: string;
    title: string;
    shortTitle: string;
    minAttempts?: number;
    minScorePct?: number;
    description: string;
    accent: CompetencyBadgeDefinition["accent"];
    requirement: string;
  }> = [
    {
      id: "exam-first-attempt",
      title: "Timed Exam Challenger",
      shortTitle: "1st Mock Exam",
      minAttempts: 1,
      description: "Tests strategic decision-making under real clock pressure in a Timed Mock Exam.",
      accent: "blue",
      requirement: "Exam Milestone: Complete 1 Timed Mock Exam",
    },
    {
      id: "exam-pass-70",
      title: "Boardroom Readiness Pass",
      shortTitle: "70% Exam",
      minScorePct: 70,
      description: "Achieves a solid 70%+ executive pass score on a Timed Mock Exam.",
      accent: "emerald",
      requirement: "Exam Milestone: 70% score on a Timed Mock Exam",
    },
    {
      id: "exam-honors-80",
      title: "Executive Exam Distinction",
      shortTitle: "80% Exam",
      minScorePct: 80,
      description: "Demonstrates high-velocity command with an 80%+ Timed Mock Exam score.",
      accent: "indigo",
      requirement: "Exam Milestone: 80% score on a Timed Mock Exam",
    },
    {
      id: "exam-summa-90",
      title: "Summa Cum Laude Strategist",
      shortTitle: "90% Exam",
      minScorePct: 90,
      description: "Attains top-tier 90%+ mastery on a comprehensive Timed Mock Exam.",
      accent: "amber",
      requirement: "Exam Milestone: 90% score on a Timed Mock Exam",
    },
  ];

  const examHonorBadges: EvaluatedCompetencyBadge[] = examSpecs.map((spec) => {
    const earned = spec.minAttempts
      ? examHistory.length >= spec.minAttempts
      : bestExamPct >= (spec.minScorePct ?? 100);
    const progressPct = spec.minAttempts
      ? Math.min(100, (examHistory.length / spec.minAttempts) * 100)
      : Math.min(100, (bestExamPct / (spec.minScorePct ?? 100)) * 100);
    const liveDetail = spec.minAttempts
      ? `${examHistory.length}/${spec.minAttempts} timed mock exams completed`
      : `Best Timed Mock Exam score: ${bestExamPct}% (target ${spec.minScorePct}%)`;

    return buildSpecializedBadge({
      id: spec.id,
      title: spec.title,
      shortTitle: spec.shortTitle,
      domain: spec.minScorePct ? `Mock Exam · ${spec.minScorePct}%` : "Mock Exam · First Run",
      category: "Exam & Phase Honors",
      description: spec.description,
      emblem: "laurel-star",
      accent: spec.accent,
      earned,
      progressPct,
      achievementRequirement: spec.requirement,
      liveProgressDetail: liveDetail,
      moduleMilestoneText: "",
      quizMilestoneText: liveDetail,
      quizMet: earned,
      minExamScorePct: spec.minScorePct ?? 1,
      nextStepLabel: earned ? "Retake Mock Exam →" : "Take Timed Mock Exam →",
      nextStepAction: { type: "exam" },
    });
  });

  return [
    ...coreBadges, // 8
    ...weeklyBadges, // 12 (total 20)
    ...quizVolumeBadges, // 7 (total 27)
    ...quizAccuracyBadges, // 3 (total 30)
    ...specializedQuizBadges, // 2 (total 32)
    ...phaseHonorBadges, // 4 (total 36)
    ...examHonorBadges, // 4 (total 40)
  ];
}

export interface ModuleCompetencyScore {
  weekId: number;
  shortLabel: string;
  title: string;
  domainId: string;
  completed: boolean;
  quizCorrect: number;
  quizTotal: number;
  scorePct: number;
}

export interface RadarAxisMetric {
  id: string;
  label: string;
  shortLabel: string;
  weekIds: number[];
  scorePct: number;
  completedModules: number;
  totalModules: number;
  quizCorrect: number;
  quizTotal: number;
  recommendedWeekId: number;
  summary: string;
}

export interface StrategicRadarProfile {
  overallScorePct: number;
  strongestDomain: RadarAxisMetric | null;
  focusDomain: RadarAxisMetric | null;
  domainAxes: RadarAxisMetric[];
  moduleScores: ModuleCompetencyScore[];
}

const RADAR_DOMAIN_SPECS: Array<{
  id: string;
  label: string;
  shortLabel: string;
  weekIds: number[];
  summary: string;
}> = [
  {
    id: "equilibrium-analysis",
    label: "Equilibrium Analysis",
    shortLabel: "Equilibrium",
    weekIds: [1, 3, 4],
    summary: "Dominance, IESDS, Pure Nash, Cournot/Bertrand oligopoly, and mixed strategies (C2, C4, C5).",
  },
  {
    id: "sequential-strategy",
    label: "Sequential & Moves",
    shortLabel: "Sequential",
    weekIds: [0, 2, 5],
    summary: "Strategic framing, extensive-form trees, backward induction, and credible commitments (C1, C3, C6).",
  },
  {
    id: "repeated-synthesis",
    label: "Repeated & Synthesis",
    shortLabel: "Dynamics",
    weekIds: [6, 11],
    summary: "Repeated games, Folk Theorem collusion thresholds, and executive capstone synthesis (C7, C12).",
  },
  {
    id: "mechanism-design",
    label: "Mechanism Design",
    shortLabel: "Mechanism",
    weekIds: [7, 8],
    summary: "Auction theory, optimal bid shading, screening menus, and VCG incentive mechanisms (C8, C9).",
  },
  {
    id: "bargaining",
    label: "Bargaining",
    shortLabel: "Bargaining",
    weekIds: [9],
    summary: "Rubinstein alternating offers, BATNA leverage, and multi-issue logrolling surplus (C10).",
  },
  {
    id: "asymmetric-info",
    label: "Asymmetric Information",
    shortLabel: "Signaling",
    weekIds: [10],
    summary: "Adverse selection, Spence signaling, screening contracts, and moral hazard (C11).",
  },
];

export function computeStrategicRadarProfile(params: {
  completedWeeks: number[];
  quizAnswers: Record<string, number>;
  questions: QuizQuestionMeta[];
}): StrategicRadarProfile {
  const { completedWeeks, quizAnswers, questions } = params;

  const domainByWeek = new Map<number, string>();
  for (const spec of RADAR_DOMAIN_SPECS) {
    for (const w of spec.weekIds) {
      domainByWeek.set(w, spec.id);
    }
  }

  const moduleScores: ModuleCompetencyScore[] = WEEKLY_MILESTONE_SPECS.map((spec) => {
    const completed = completedWeeks.includes(spec.weekId);
    const weekQuestions = questions.filter((q) => q.weekId === spec.weekId);
    const quizTotal = weekQuestions.length;
    const quizCorrect = weekQuestions.filter(
      (q) => quizAnswers[q.id] === q.correctIndex
    ).length;

    // Class 1 has no quiz items (100% on completion); Classes 2-12 blend 50% module completion + 50% quiz mastery
    const scorePct =
      quizTotal === 0
        ? completed
          ? 100
          : 0
        : Math.round((completed ? 50 : 0) + (quizCorrect / quizTotal) * 50);

    return {
      weekId: spec.weekId,
      shortLabel: formatClassShort(spec.weekId),
      title: spec.topic,
      domainId: domainByWeek.get(spec.weekId) ?? "equilibrium-analysis",
      completed,
      quizCorrect,
      quizTotal,
      scorePct,
    };
  });

  const scoreByWeek = new Map(moduleScores.map((m) => [m.weekId, m]));

  const domainAxes: RadarAxisMetric[] = RADAR_DOMAIN_SPECS.map((spec) => {
    const mods = spec.weekIds
      .map((w) => scoreByWeek.get(w))
      .filter((m): m is ModuleCompetencyScore => Boolean(m));

    const scorePct =
      mods.length > 0
        ? Math.round(mods.reduce((sum, m) => sum + m.scorePct, 0) / mods.length)
        : 0;
    const completedModules = mods.filter((m) => m.completed).length;
    const quizCorrect = mods.reduce((sum, m) => sum + m.quizCorrect, 0);
    const quizTotal = mods.reduce((sum, m) => sum + m.quizTotal, 0);
    const weakestMod = mods.reduce<ModuleCompetencyScore | null>(
      (min, curr) => (!min || curr.scorePct < min.scorePct ? curr : min),
      null
    );

    return {
      id: spec.id,
      label: spec.label,
      shortLabel: spec.shortLabel,
      weekIds: spec.weekIds,
      scorePct,
      completedModules,
      totalModules: mods.length,
      quizCorrect,
      quizTotal,
      recommendedWeekId: weakestMod?.weekId ?? spec.weekIds[0],
      summary: spec.summary,
    };
  });

  const overallScorePct =
    moduleScores.length > 0
      ? Math.round(
          moduleScores.reduce((sum, m) => sum + m.scorePct, 0) / moduleScores.length
        )
      : 0;

  const nonZeroDomains = domainAxes.filter((d) => d.scorePct > 0);
  const strongestDomain =
    nonZeroDomains.length > 0
      ? nonZeroDomains.reduce((best, curr) => (curr.scorePct > best.scorePct ? curr : best))
      : null;

  const focusDomain = domainAxes.reduce<RadarAxisMetric | null>(
    (lowest, curr) => (!lowest || curr.scorePct < lowest.scorePct ? curr : lowest),
    null
  );

  return {
    overallScorePct,
    strongestDomain,
    focusDomain,
    domainAxes,
    moduleScores,
  };
}

