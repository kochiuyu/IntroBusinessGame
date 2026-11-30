import React, { useEffect, useMemo, useState } from "react";
import type { QuizQuestion, QuizDifficulty } from "../data/quizQuestions";
import { QuizVisualDiagram } from "./QuizVisualDiagram";
import { FlashcardStudyDeck } from "./FlashcardStudyDeck";
import { FormulaCheatSheetBuilder } from "./FormulaCheatSheetBuilder";
import { AnnotatedProse } from "./GlossaryTerm";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";
import {
  buildCanonicalStudyDeck,
  isFlashcardDue,
  type FlashcardProgressRecord,
} from "../utils/studyToolsStorage";

export type { QuizQuestion, QuizDifficulty };

export type QuizMode = "practice" | "exam" | "mistakes" | "flashcards" | "formulas";

export interface MistakeEntry {
  questionId: string;
  missedCount: number;
  flagged: boolean;
  resolved: boolean;
  lastWrongIndex?: number;
  reviewNote?: string;
  flaggedAt?: string;
  updatedAt: string;
}

export interface ExamAttemptRecord {
  id: string;
  timestamp: string;
  scopeLabel: string;
  totalQuestions: number;
  correctCount: number;
  durationSeconds: number;
  weekBreakdown: Array<{ weekId: number; correct: number; total: number }>;
}

interface ExamAndMistakeWorkbenchProps {
  questions: QuizQuestion[];
  quizMode: QuizMode;
  onChangeQuizMode: (mode: QuizMode) => void;
  practiceAnswers: Record<string, number>;
  onUpdatePracticeAnswer: (questionId: string, optionIndex: number) => void;
  onClearSinglePracticeAnswer?: (questionId: string) => void;
  onResetPracticeAnswers: () => void;
  quizWeekFilter: number | "all";
  onChangeQuizWeekFilter: (filter: number | "all") => void;
  mistakeBank: Record<string, MistakeEntry>;
  onRecordMistake: (questionId: string, wrongIndex?: number, flagged?: boolean) => void;
  onToggleFlag: (questionId: string) => void;
  onUpdateReviewNote?: (questionId: string, note: string) => void;
  onClearReviewLater?: () => void;
  onResolveMistake: (questionId: string) => void;
  onClearMistakeBank: () => void;
  examHistory: ExamAttemptRecord[];
  onSaveExamAttempt: (attempt: ExamAttemptRecord) => void;
  onClearExamHistory: () => void;
  onNavigateToWeek: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  onAnnouncement: (message: string) => void;
  flashcardProgress?: Record<string, FlashcardProgressRecord>;
  onUpdateFlashcardProgress?: (next: Record<string, FlashcardProgressRecord>) => void;
}

type ExamScope = "all" | "phase1" | "phase2" | "phase3" | "weak";
type ExamStage = "setup" | "running" | "results";
type PracticeLayoutMode = "focus" | "list";
type PracticeStatusFilter = "all" | "unanswered" | "missed" | "flagged";
type PracticeSidebarTab = "navigator" | "reviewLater";

const PRACTICE_LAYOUT_STORAGE_KEY = "stgt_quiz_practice_layout_v1";

const DIFFICULTY_META: Record<QuizDifficulty, { label: string; toneClass: string }> = {
  foundation: {
    label: "Foundation",
    toneClass: "text-emerald-700 dark:text-emerald-400",
  },
  applied: {
    label: "Applied",
    toneClass: "text-blue-800 dark:text-blue-400",
  },
  executive: {
    label: "Executive",
    toneClass: "text-amber-700 dark:text-amber-400",
  },
};

const WEEK_SHORT_LABELS: Record<number, string> = {
  0: "Foundations",
  1: "Dilemmas",
  2: "Sequential",
  3: "Nash Eq",
  4: "Mixed",
  5: "Commitment",
  6: "Repeated",
  7: "Auctions I",
  8: "Mechanisms",
  9: "Bargaining",
  10: "Asym. Info",
  11: "Synthesis",
};

const WEEK_LABELS: Record<number, string> = {
  0: "C1 · Foundations",
  1: "C2 · Dilemmas",
  2: "C3 · Sequential",
  3: "C4 · Nash Eq",
  4: "C5 · Mixed",
  5: "C6 · Commitment",
  6: "C7 · Repeated Games",
  7: "C8 · Auctions I",
  8: "C9 · Mechanisms",
  9: "C10 · Bargaining",
  10: "C11 · Asymmetric Info",
  11: "C12 · Synthesis",
};

const SCOPE_META: Record<ExamScope, { label: string; desc: string }> = {
  all: {
    label: "Full Course (C1–C12)",
    desc: "Comprehensive coverage across all 12 classes and capstone synthesis.",
  },
  phase1: {
    label: "Phase I · Map the Game (C1–C4)",
    desc: "Strategic diagnosis, Prisoner's Dilemma, sequential trees, and simultaneous Nash equilibrium.",
  },
  phase2: {
    label: "Phase II · Shape Behavior (C5–C7)",
    desc: "Mixed strategies, credible commitments, and repeated cooperation.",
  },
  phase3: {
    label: "Phase III & Synthesis (C8–C12)",
    desc: "Auctions, mechanism design, bargaining, signaling, and synthesis.",
  },
  weak: {
    label: "Weak & Unresolved Priority",
    desc: "Targets active mistakes, flagged items, and your lowest-scoring modules.",
  },
};

const formatClock = (seconds: number): string => {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const shuffleArray = <T,>(items: T[]): T[] => {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const ExamAndMistakeWorkbench: React.FC<ExamAndMistakeWorkbenchProps> = ({
  questions,
  quizMode,
  onChangeQuizMode,
  practiceAnswers,
  onUpdatePracticeAnswer,
  onClearSinglePracticeAnswer,
  onResetPracticeAnswers,
  quizWeekFilter,
  onChangeQuizWeekFilter,
  mistakeBank,
  onRecordMistake,
  onToggleFlag,
  onUpdateReviewNote,
  onClearReviewLater,
  onResolveMistake,
  onClearMistakeBank,
  examHistory,
  onSaveExamAttempt,
  onClearExamHistory,
  onNavigateToWeek,
  onAnnouncement,
  flashcardProgress,
  onUpdateFlashcardProgress,
}) => {
  const [localFlashcardProgress, setLocalFlashcardProgress] = useState<
    Record<string, FlashcardProgressRecord>
  >({});
  const effectiveFlashcardProgress = flashcardProgress ?? localFlashcardProgress;
  const handleFlashcardProgressUpdate = onUpdateFlashcardProgress ?? setLocalFlashcardProgress;
  const canonicalStudyDeck = useMemo(() => buildCanonicalStudyDeck(), []);
  const dueFlashcardsCount = useMemo(() => {
    const now = Date.now();
    return canonicalStudyDeck.filter((c) => isFlashcardDue(effectiveFlashcardProgress[c.id], now))
      .length;
  }, [canonicalStudyDeck, effectiveFlashcardProgress]);

  // ---- Practice Layout, Status Filter, Shuffle & Review Later State ----
  const [practiceLayout, setPracticeLayout] = useState<PracticeLayoutMode>(() => {
    if (typeof window === "undefined") return "focus";
    try {
      const saved = window.localStorage.getItem(PRACTICE_LAYOUT_STORAGE_KEY);
      return saved === "list" ? "list" : "focus";
    } catch {
      return "focus";
    }
  });
  const [practiceStatusFilter, setPracticeStatusFilter] = useState<PracticeStatusFilter>("all");
  const [practiceDifficultyFilter, setPracticeDifficultyFilter] = useState<"all" | QuizDifficulty>(
    "all"
  );
  const [practiceSidebarTab, setPracticeSidebarTab] = useState<PracticeSidebarTab>("navigator");
  const [practiceShuffledIds, setPracticeShuffledIds] = useState<string[] | null>(null);
  const [stickyPracticeIds, setStickyPracticeIds] = useState<Record<string, boolean>>({});
  const [practiceSessionStats, setPracticeSessionStats] = useState<{
    attempted: number;
    correct: number;
    streak: number;
    bestStreak: number;
  }>({ attempted: 0, correct: 0, streak: 0, bestStreak: 0 });
  const [pendingFocusQuestionId, setPendingFocusQuestionId] = useState<string | null>(null);
  const [listReviewLaterOpen, setListReviewLaterOpen] = useState<boolean>(false);
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [focusIndex, setFocusIndex] = useState<number>(0);

  const toggleHint = (questionId: string) => {
    setRevealedHints((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(PRACTICE_LAYOUT_STORAGE_KEY, practiceLayout);
    } catch {
      // Ignore storage write failures
    }
  }, [practiceLayout]);

  // ---- Practice Stats & Ordering ----
  const weekScopedQuestions = useMemo(() => {
    if (quizWeekFilter === "all") return questions;
    return questions.filter((q) => q.weekId === quizWeekFilter);
  }, [questions, quizWeekFilter]);

  const practiceStatusCounts = useMemo(() => {
    let unanswered = 0;
    let missed = 0;
    let flagged = 0;
    for (const q of weekScopedQuestions) {
      const ans = practiceAnswers[q.id];
      if (ans === undefined) unanswered += 1;
      else if (ans !== q.correctIndex) missed += 1;
      if (mistakeBank[q.id]?.flagged) flagged += 1;
    }
    return {
      all: weekScopedQuestions.length,
      unanswered,
      missed,
      flagged,
    };
  }, [weekScopedQuestions, practiceAnswers, mistakeBank]);

  const practiceDifficultyCounts = useMemo(() => {
    let foundation = 0;
    let applied = 0;
    let executive = 0;
    for (const q of weekScopedQuestions) {
      if (q.difficulty === "foundation") foundation += 1;
      else if (q.difficulty === "applied") applied += 1;
      else executive += 1;
    }
    return {
      all: weekScopedQuestions.length,
      foundation,
      applied,
      executive,
    };
  }, [weekScopedQuestions]);

  const filteredPracticeQuestions = useMemo(() => {
    const base = weekScopedQuestions.filter((q) => {
      if (practiceDifficultyFilter !== "all" && q.difficulty !== practiceDifficultyFilter) {
        return false;
      }
      const ans = practiceAnswers[q.id];
      const isSticky = Boolean(stickyPracticeIds[q.id]);
      if (practiceStatusFilter === "unanswered") return ans === undefined || isSticky;
      if (practiceStatusFilter === "missed") {
        return (ans !== undefined && ans !== q.correctIndex) || isSticky;
      }
      if (practiceStatusFilter === "flagged") return Boolean(mistakeBank[q.id]?.flagged) || isSticky;
      return true;
    });

    if (!practiceShuffledIds) return base;
    const rankMap = new Map<string, number>();
    practiceShuffledIds.forEach((id, index) => rankMap.set(id, index));
    return [...base].sort((a, b) => {
      const ra = rankMap.get(a.id) ?? Number.MAX_SAFE_INTEGER;
      const rb = rankMap.get(b.id) ?? Number.MAX_SAFE_INTEGER;
      return ra - rb;
    });
  }, [
    weekScopedQuestions,
    practiceAnswers,
    mistakeBank,
    practiceStatusFilter,
    practiceDifficultyFilter,
    practiceShuffledIds,
    stickyPracticeIds,
  ]);

  // Reset sticky retention and align focusIndex when filters change
  useEffect(() => {
    setStickyPracticeIds({});
    if (pendingFocusQuestionId) return;
    const firstUnanswered = filteredPracticeQuestions.findIndex(
      (q) => practiceAnswers[q.id] === undefined
    );
    setFocusIndex(firstUnanswered >= 0 ? firstUnanswered : 0);
  }, [quizWeekFilter, practiceStatusFilter, practiceDifficultyFilter]);

  // Handle explicit jump to a specific question (e.g., from Review Later list)
  useEffect(() => {
    if (!pendingFocusQuestionId) return;
    const targetIdx = filteredPracticeQuestions.findIndex((q) => q.id === pendingFocusQuestionId);
    if (targetIdx >= 0) {
      setFocusIndex(targetIdx);
      setPendingFocusQuestionId(null);
    }
  }, [pendingFocusQuestionId, filteredPracticeQuestions]);

  useEffect(() => {
    if (focusIndex >= filteredPracticeQuestions.length && filteredPracticeQuestions.length > 0) {
      setFocusIndex(filteredPracticeQuestions.length - 1);
    }
  }, [focusIndex, filteredPracticeQuestions.length]);

  const handlePracticeSelectOption = (q: QuizQuestion, optIdx: number) => {
    const isFlagged = Boolean(mistakeBank[q.id]?.flagged);
    const isRight = optIdx === q.correctIndex;
    const alreadyAnswered = practiceAnswers[q.id] !== undefined;

    setStickyPracticeIds((prev) => ({ ...prev, [q.id]: true }));
    onUpdatePracticeAnswer(q.id, optIdx);

    if (!isRight) {
      onRecordMistake(q.id, optIdx, isFlagged);
    }

    if (!alreadyAnswered) {
      setPracticeSessionStats((prev) => {
        const nextStreak = isRight ? prev.streak + 1 : 0;
        return {
          attempted: prev.attempted + 1,
          correct: prev.correct + (isRight ? 1 : 0),
          streak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
        };
      });
    }

    onAnnouncement(
      isRight
        ? `Correct! Option ${String.fromCharCode(65 + optIdx)}. Worked rationale displayed below.`
        : `Incorrect. Optimal strategy is Option ${String.fromCharCode(65 + q.correctIndex)}. Worked rationale displayed below.`
    );
  };

  const handleTogglePracticeFlag = (questionId: string) => {
    if (practiceStatusFilter === "flagged") {
      setStickyPracticeIds((prev) => ({ ...prev, [questionId]: true }));
    }
    onToggleFlag(questionId);
  };

  const handleJumpToReviewLaterQuestion = (q: QuizQuestion) => {
    if (quizMode !== "practice") {
      onChangeQuizMode("practice");
    }
    if (practiceLayout !== "focus") {
      setPracticeLayout("focus");
    }
    if (quizWeekFilter !== "all" && quizWeekFilter !== q.weekId) {
      onChangeQuizWeekFilter("all");
    }
    if (practiceDifficultyFilter !== "all" && practiceDifficultyFilter !== q.difficulty) {
      setPracticeDifficultyFilter("all");
    }
    if (practiceStatusFilter !== "all" && practiceStatusFilter !== "flagged") {
      setPracticeStatusFilter("flagged");
    }
    const existingIdx = filteredPracticeQuestions.findIndex((item) => item.id === q.id);
    if (existingIdx >= 0) {
      setFocusIndex(existingIdx);
    } else {
      setPendingFocusQuestionId(q.id);
    }
    onAnnouncement(`Opened Review Later case: ${q.title || q.weekTag}.`);
  };

  const handleStartReviewLaterDrill = () => {
    onChangeQuizMode("practice");
    onChangeQuizWeekFilter("all");
    setPracticeDifficultyFilter("all");
    setPracticeStatusFilter("flagged");
    setPracticeLayout("focus");
    setPracticeSidebarTab("reviewLater");
    setFocusIndex(0);
    onAnnouncement(`Focused Practice Mode on your Review Later queue.`);
  };

  const handleTogglePracticeShuffle = () => {
    if (practiceShuffledIds) {
      setPracticeShuffledIds(null);
      setFocusIndex(0);
      onAnnouncement("Practice deck restored to syllabus order.");
    } else {
      const shuffled = shuffleArray(questions.map((q) => q.id));
      setPracticeShuffledIds(shuffled);
      setFocusIndex(0);
      onAnnouncement("Practice deck shuffled for randomized exam drilling.");
    }
  };

  const totalPracticeAnswered = useMemo(
    () => questions.filter((q) => practiceAnswers[q.id] !== undefined).length,
    [questions, practiceAnswers]
  );
  const totalPracticeCorrect = useMemo(() => {
    return questions.filter((q) => practiceAnswers[q.id] === q.correctIndex).length;
  }, [practiceAnswers, questions]);

  const practiceAccuracyPct =
    totalPracticeAnswered > 0
      ? Math.round((totalPracticeCorrect / totalPracticeAnswered) * 100)
      : null;

  const practiceCoveragePct =
    questions.length > 0 ? Math.round((totalPracticeAnswered / questions.length) * 100) : 0;

  // Per-week quick coverage summary for Practice Module Strip
  const practiceWeekStats = useMemo(() => {
    return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
      .map((wId) => {
        const list = questions.filter((q) => q.weekId === wId);
        const answered = list.filter((q) => practiceAnswers[q.id] !== undefined).length;
        const correct = list.filter((q) => practiceAnswers[q.id] === q.correctIndex).length;
        return { weekId: wId, total: list.length, answered, correct };
      })
      .filter((w) => w.total > 0);
  }, [questions, practiceAnswers]);

  // ---- Weak Modules Diagnostic Across Practice + Exam History ----
  const moduleMastery = useMemo(() => {
    const stats: Record<
      number,
      { weekId: number; correct: number; total: number; activeMistakes: number }
    > = {};
    for (let w = 0; w <= 11; w++) {
      stats[w] = { weekId: w, correct: 0, total: 0, activeMistakes: 0 };
    }
    for (const q of questions) {
      const ans = practiceAnswers[q.id];
      if (ans !== undefined && stats[q.weekId]) {
        stats[q.weekId].total += 1;
        if (ans === q.correctIndex) stats[q.weekId].correct += 1;
      }
      const m = mistakeBank[q.id];
      if (m && !m.resolved && stats[q.weekId]) {
        stats[q.weekId].activeMistakes += 1;
      }
    }
    for (const attempt of examHistory) {
      for (const wb of attempt.weekBreakdown) {
        if (stats[wb.weekId]) {
          stats[wb.weekId].correct += wb.correct;
          stats[wb.weekId].total += wb.total;
        }
      }
    }
    return Object.values(stats)
      .map((s) => ({
        ...s,
        accuracy: s.total > 0 ? Math.round((s.correct / s.total) * 100) : null,
      }))
      .sort((a, b) => {
        if (b.activeMistakes !== a.activeMistakes) return b.activeMistakes - a.activeMistakes;
        const accA = a.accuracy ?? 101;
        const accB = b.accuracy ?? 101;
        return accA - accB;
      });
  }, [questions, practiceAnswers, mistakeBank, examHistory]);

  // ---- Active Mistakes, Resolved Items & Dedicated Review Later List ----
  const activeMistakeQuestions = useMemo(() => {
    return questions.filter((q) => {
      const entry = mistakeBank[q.id];
      return entry && !entry.resolved && entry.missedCount > 0;
    });
  }, [questions, mistakeBank]);

  const resolvedMistakeQuestions = useMemo(() => {
    return questions.filter((q) => {
      const entry = mistakeBank[q.id];
      return entry && entry.resolved;
    });
  }, [questions, mistakeBank]);

  const reviewLaterQuestions = useMemo(() => {
    return questions
      .filter((q) => Boolean(mistakeBank[q.id]?.flagged))
      .sort((a, b) => {
        const tsA = Date.parse(mistakeBank[a.id]?.flaggedAt ?? mistakeBank[a.id]?.updatedAt ?? "") || 0;
        const tsB = Date.parse(mistakeBank[b.id]?.flaggedAt ?? mistakeBank[b.id]?.updatedAt ?? "") || 0;
        return tsB - tsA;
      });
  }, [questions, mistakeBank]);

  const flaggedQuestionsCount = reviewLaterQuestions.length;

  // ---- Timed Mock Exam State ----
  const [examStage, setExamStage] = useState<ExamStage>("setup");
  const [examScope, setExamScope] = useState<ExamScope>("all");
  const [examCountOption, setExamCountOption] = useState<10 | 20 | "all">(10);
  const [examTimeMinutes, setExamTimeMinutes] = useState<number>(15); // 0 = untimed

  const [examQuestions, setExamQuestions] = useState<QuizQuestion[]>([]);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examFlagged, setExamFlagged] = useState<Record<string, boolean>>({});
  const [examIndex, setExamIndex] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0);
  const [examPaused, setExamPaused] = useState<boolean>(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState<boolean>(false);
  const [examResultFilter, setExamResultFilter] = useState<"all" | "incorrect" | "flagged">("all");
  const [lastCompletedRecord, setLastCompletedRecord] = useState<ExamAttemptRecord | null>(null);

  // ---- Mistake Review State ----
  const [mistakeViewFilter, setMistakeViewFilter] = useState<"active" | "flagged" | "resolved">(
    "active"
  );
  const [mistakeWeekFilter, setMistakeWeekFilter] = useState<number | "all">("all");
  const [mistakeRetestMode, setMistakeRetestMode] = useState<boolean>(false);
  const [retestSelections, setRetestSelections] = useState<Record<string, number>>({});

  // Compute pool sizes for all scopes so setup cards show real counts
  const scopePoolMap = useMemo(() => {
    const weakWeekIds = new Set(
      moduleMastery
        .filter((m) => m.activeMistakes > 0 || (m.accuracy !== null && m.accuracy < 75))
        .map((m) => m.weekId)
    );
    const weakPriority = questions.filter(
      (q) => (mistakeBank[q.id] && !mistakeBank[q.id].resolved) || weakWeekIds.has(q.weekId)
    );
    return {
      all: questions,
      phase1: questions.filter((q) => q.weekId >= 0 && q.weekId <= 3),
      phase2: questions.filter((q) => q.weekId >= 4 && q.weekId <= 6),
      phase3: questions.filter((q) => q.weekId >= 7 && q.weekId <= 11),
      weak: weakPriority.length >= 5 ? weakPriority : questions,
    };
  }, [questions, mistakeBank, moduleMastery]);

  const scopedPool = scopePoolMap[examScope];

  const startMockExam = () => {
    const shuffled = shuffleArray(scopedPool);
    const targetCount =
      examCountOption === "all" ? shuffled.length : Math.min(examCountOption, shuffled.length);
    const picked = shuffled.slice(0, targetCount);

    setExamQuestions(picked);
    setExamAnswers({});
    setExamFlagged({});
    setExamIndex(0);
    setSecondsElapsed(0);
    setSecondsLeft(examTimeMinutes > 0 ? examTimeMinutes * 60 : 0);
    setExamPaused(false);
    setConfirmSubmitOpen(false);
    setExamResultFilter("all");
    setExamStage("running");
    onAnnouncement(`Mock exam started with ${picked.length} questions.`);
  };

  const finalizeExam = (reason: "submitted" | "expired") => {
    const breakdownMap: Record<number, { weekId: number; correct: number; total: number }> = {};
    let correctCount = 0;

    for (const q of examQuestions) {
      if (!breakdownMap[q.weekId]) {
        breakdownMap[q.weekId] = { weekId: q.weekId, correct: 0, total: 0 };
      }
      breakdownMap[q.weekId].total += 1;

      const selected = examAnswers[q.id];
      const isRight = selected === q.correctIndex;
      const isFlag = Boolean(examFlagged[q.id]);
      if (isRight) {
        correctCount += 1;
        breakdownMap[q.weekId].correct += 1;
        if (isFlag && !mistakeBank[q.id]?.flagged) {
          onToggleFlag(q.id);
        }
      } else {
        onRecordMistake(q.id, selected, isFlag);
      }
    }

    const record: ExamAttemptRecord = {
      id: `exam_${Date.now()}`,
      timestamp: new Date().toISOString(),
      scopeLabel: SCOPE_META[examScope].label,
      totalQuestions: examQuestions.length,
      correctCount,
      durationSeconds: secondsElapsed,
      weekBreakdown: Object.values(breakdownMap).sort((a, b) => a.weekId - b.weekId),
    };

    setLastCompletedRecord(record);
    onSaveExamAttempt(record);
    setExamStage("results");
    setConfirmSubmitOpen(false);
    onAnnouncement(
      reason === "expired"
        ? `Time expired. Exam automatically graded: ${correctCount} of ${examQuestions.length} correct.`
        : `Exam submitted: ${correctCount} of ${examQuestions.length} correct.`
    );
  };

  // Live Mock Exam Countdown
  useEffect(() => {
    if (quizMode !== "exam" || examStage !== "running" || examPaused) return;
    const timer = window.setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
      if (examTimeMinutes > 0) {
        setSecondsLeft((prev) => {
          if (prev === 301) {
            onAnnouncement("5 minutes remaining in your mock exam.");
          } else if (prev === 61) {
            onAnnouncement("1 minute remaining in your mock exam.");
          }
          if (prev <= 1) {
            window.clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [quizMode, examStage, examPaused, examTimeMinutes, onAnnouncement]);

  // Auto-submit cleanly if timed exam hits 0
  useEffect(() => {
    if (
      quizMode === "exam" &&
      examStage === "running" &&
      examTimeMinutes > 0 &&
      secondsLeft === 0 &&
      secondsElapsed > 0
    ) {
      finalizeExam("expired");
    }
  }, [secondsLeft, secondsElapsed, quizMode, examStage, examTimeMinutes]);

  const currentExamQuestion = examQuestions[examIndex];
  const examAnsweredCount = Object.keys(examAnswers).length;
  const examFlaggedCount = Object.values(examFlagged).filter(Boolean).length;
  const currentFocusQuestion = filteredPracticeQuestions[focusIndex] ?? null;

  // Keyboard shortcuts for Focus Practice & Running Exam (A-D / 1-4, Left/Right, F to flag)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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

      const key = e.key.toLowerCase();
      const optionIndexMap: Record<string, number> = {
        a: 0,
        b: 1,
        c: 2,
        d: 3,
        "1": 0,
        "2": 1,
        "3": 2,
        "4": 3,
      };

      if (quizMode === "practice" && practiceLayout === "focus" && currentFocusQuestion) {
        if (key === "arrowright") {
          setFocusIndex((i) => Math.min(filteredPracticeQuestions.length - 1, i + 1));
        } else if (key === "arrowleft") {
          setFocusIndex((i) => Math.max(0, i - 1));
        } else if (key === "f") {
          handleTogglePracticeFlag(currentFocusQuestion.id);
        } else if (key === "r" && practiceAnswers[currentFocusQuestion.id] !== undefined && onClearSinglePracticeAnswer) {
          onClearSinglePracticeAnswer(currentFocusQuestion.id);
        } else if (key === "h" && currentFocusQuestion.hint) {
          setRevealedHints((prev) => ({
            ...prev,
            [currentFocusQuestion.id]: !prev[currentFocusQuestion.id],
          }));
        } else if (key in optionIndexMap) {
          const optIdx = optionIndexMap[key];
          if (optIdx < currentFocusQuestion.options.length) {
            handlePracticeSelectOption(currentFocusQuestion, optIdx);
          }
        }
      } else if (quizMode === "exam" && examStage === "running" && !examPaused && currentExamQuestion) {
        if (key === "arrowright") {
          setExamIndex((i) => Math.min(examQuestions.length - 1, i + 1));
        } else if (key === "arrowleft") {
          setExamIndex((i) => Math.max(0, i - 1));
        } else if (key === "f") {
          setExamFlagged((prev) => ({
            ...prev,
            [currentExamQuestion.id]: !prev[currentExamQuestion.id],
          }));
        } else if (key in optionIndexMap) {
          const optIdx = optionIndexMap[key];
          if (optIdx < currentExamQuestion.options.length) {
            setExamAnswers((prev) => ({
              ...prev,
              [currentExamQuestion.id]: optIdx,
            }));
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    quizMode,
    practiceLayout,
    currentFocusQuestion,
    filteredPracticeQuestions.length,
    practiceAnswers,
    mistakeBank,
    onToggleFlag,
    onUpdatePracticeAnswer,
    onClearSinglePracticeAnswer,
    onRecordMistake,
    examStage,
    examPaused,
    currentExamQuestion,
    examQuestions.length,
  ]);

  // Filtered questions for Mistake Review
  const displayedMistakeQuestions = useMemo(() => {
    return questions.filter((q) => {
      const entry = mistakeBank[q.id];
      if (!entry) return false;
      if (mistakeWeekFilter !== "all" && q.weekId !== mistakeWeekFilter) return false;
      if (mistakeRetestMode && retestSelections[q.id] !== undefined) return true;
      if (mistakeViewFilter === "active") return !entry.resolved && entry.missedCount > 0;
      if (mistakeViewFilter === "flagged") return entry.flagged;
      if (mistakeViewFilter === "resolved") return entry.resolved;
      return true;
    });
  }, [
    questions,
    mistakeBank,
    mistakeViewFilter,
    mistakeWeekFilter,
    mistakeRetestMode,
    retestSelections,
  ]);

  // Helper to render a single Practice Question cleanly (shared by Focus & List layouts)
  const renderPracticeQuestionArticle = (
    q: QuizQuestion,
    displayIndex: number,
    totalInView: number,
    isFocusedCard: boolean
  ) => {
    const selected = practiceAnswers[q.id];
    const isAnswered = selected !== undefined;
    const isCorrect = isAnswered && selected === q.correctIndex;
    const entry = mistakeBank[q.id];
    const isFlagged = Boolean(entry?.flagged);
    const savedNote = entry?.reviewNote ?? "";

    return (
      <article
        key={q.id}
        className={
          isFocusedCard
            ? "space-y-5 max-w-[72ch]"
            : "py-8 first:pt-2 last:pb-0 space-y-5 max-w-[72ch]"
        }
      >
        {/* Top Metadata + Utility Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-500 dark:text-slate-400">
            <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
              Case {String(displayIndex + 1).padStart(2, "0")} /{" "}
              {String(totalInView).padStart(2, "0")}
            </span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="font-medium text-slate-700 dark:text-slate-300">{q.weekTag}</span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className={`font-medium ${DIFFICULTY_META[q.difficulty].toneClass}`}>
              {DIFFICULTY_META[q.difficulty].label}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {isAnswered && (
              <span
                className={`font-semibold whitespace-nowrap ${
                  isCorrect
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-rose-700 dark:text-rose-400"
                }`}
              >
                {isCorrect ? "✓ Correct" : "✗ Logged to Mistakes"}
              </span>
            )}
            <button
              type="button"
              onClick={() => onNavigateToWeek(q.weekId, "notes")}
              className="text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-400 font-medium hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {formatClassShort(q.weekId)} Notes
            </button>
            <button
              type="button"
              aria-pressed={isFlagged}
              onClick={() => handleTogglePracticeFlag(q.id)}
              className={`px-2.5 py-1.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                isFlagged
                  ? "bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300 font-semibold"
                  : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-stone-50 dark:hover:bg-slate-800"
              }`}
            >
              {isFlagged ? "⚑ In Review Later" : "⚑ Review Later"}
            </button>
          </div>
        </div>

        {/* Inline Personal Study Note for Flagged 'Review Later' Questions */}
        {isFlagged && onUpdateReviewNote && (
          <div className="px-4 py-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/90 dark:border-amber-800/70 flex flex-col sm:flex-row sm:items-center gap-2 text-xs animate-fadeIn">
            <label
              htmlFor={`review-note-${q.id}`}
              className="font-semibold text-amber-950 dark:text-amber-200 whitespace-nowrap shrink-0"
            >
              ⚑ Review Later Note:
            </label>
            <input
              id={`review-note-${q.id}`}
              type="text"
              value={savedNote}
              onChange={(e) => onUpdateReviewNote(q.id, e.target.value)}
              placeholder="Jot down why this concept felt tricky (e.g., check indifference math or dominance step)..."
              maxLength={280}
              className="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-amber-200/90 dark:border-amber-800/80 bg-white dark:bg-slate-950/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
          </div>
        )}

        {/* Case Title */}
        {q.title && (
          <h3 className="font-serif text-xl sm:text-[1.35rem] font-semibold text-slate-950 dark:text-slate-50 leading-snug text-balance">
            {q.title}
          </h3>
        )}

        {/* Scenario Context Sheet */}
        {q.scenario && (
          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/85 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-1.5">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Case Scenario
            </div>
            <p className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-[1.72]">
              {q.scenario}
            </p>
          </div>
        )}

        {/* Visual Strategic Diagram */}
        {q.visual && <QuizVisualDiagram spec={q.visual} />}

        {/* Question Prompt */}
        <p className="text-[15.5px] font-semibold text-slate-950 dark:text-slate-100 leading-relaxed">
          {q.question}
        </p>

        {/* Optional Strategic Hint (Before Answering in Practice Mode) */}
        {q.hint && !isAnswered && (
          <div className="space-y-2">
            <button
              type="button"
              aria-expanded={Boolean(revealedHints[q.id])}
              onClick={() => toggleHint(q.id)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 rounded"
            >
              <span>{revealedHints[q.id] ? "Hide Strategic Hint" : "Show Strategic Hint"}</span>
              {isFocusedCard && (
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                  (H)
                </span>
              )}
            </button>
            {revealedHints[q.id] && (
              <div className="px-4 py-3 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl text-[13.5px] text-slate-700 dark:text-slate-300 leading-relaxed animate-fadeIn">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Strategic Hint:{" "}
                </span>
                <AnnotatedProse
                  text={q.hint}
                  onNavigateToWeek={(wId) => onNavigateToWeek(wId, "notes")}
                />
              </div>
            )}
          </div>
        )}

        {/* Interactive Multiple-Choice Options */}
        <div
          className="space-y-2.5"
          role="radiogroup"
          aria-label={q.title || `Question ${displayIndex + 1}`}
        >
          {q.options.map((opt, optIdx) => {
            const isPicked = selected === optIdx;
            const isRightOption = optIdx === q.correctIndex;
            const revealAsCorrect = isAnswered && !isCorrect && isRightOption;

            const optionTone = isPicked
              ? isRightOption
                ? "bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-500 dark:border-emerald-600 text-emerald-950 dark:text-emerald-100 font-medium"
                : "bg-rose-50/90 dark:bg-rose-950/45 border-rose-400 dark:border-rose-600 text-rose-950 dark:text-rose-100 font-medium"
              : revealAsCorrect
                ? "bg-emerald-50/45 dark:bg-emerald-950/25 border-emerald-400/80 dark:border-emerald-700 text-slate-900 dark:text-emerald-100"
                : "bg-white dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#FAF8F4] dark:hover:bg-slate-800/60 hover:border-stone-300 dark:hover:border-slate-700";

            const keycapTone = isPicked
              ? isRightOption
                ? "bg-emerald-700 dark:bg-emerald-500 text-white border-emerald-700 dark:border-emerald-500"
                : "bg-rose-700 dark:bg-rose-500 text-white border-rose-700 dark:border-rose-500"
              : revealAsCorrect
                ? "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 border-emerald-400 dark:border-emerald-700"
                : "bg-[#F7F5F0] dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-stone-200 dark:border-slate-700";

            return (
              <button
                type="button"
                role="radio"
                aria-checked={isPicked}
                key={optIdx}
                onClick={() => handlePracticeSelectOption(q, optIdx)}
                className={`w-full min-h-[48px] text-left px-4 py-3.5 rounded-xl text-[14.5px] leading-relaxed border transition-colors flex items-start justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${optionTone}`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`w-6 h-6 rounded-md border font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${keycapTone}`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{opt}</span>
                </div>
                {(isPicked || revealAsCorrect) && (
                  <span
                    className={`font-mono text-xs font-semibold shrink-0 mt-1 whitespace-nowrap ${
                      isRightOption
                        ? "text-emerald-800 dark:text-emerald-400"
                        : "text-rose-800 dark:text-rose-400"
                    }`}
                  >
                    {isRightOption ? (isPicked ? "✓ Correct" : "✓ Optimal") : "✗ Missed"}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback + Structured Worked Rationale */}
        {isAnswered && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border overflow-hidden animate-fadeIn ${
              isCorrect
                ? "border-emerald-300/90 dark:border-emerald-800/80 bg-[#F7F5F0]/85 dark:bg-slate-950/65"
                : "border-rose-300/90 dark:border-rose-800/80 bg-[#F7F5F0]/85 dark:bg-slate-950/65"
            }`}
          >
            {/* Verdict Header */}
            <div
              className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${
                isCorrect
                  ? "bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-200/80 dark:border-emerald-800/70"
                  : "bg-rose-50/80 dark:bg-rose-950/35 border-rose-200/80 dark:border-rose-800/70"
              }`}
            >
              <div className="space-y-0.5">
                <div
                  className={`font-serif text-[14.5px] font-semibold ${
                    isCorrect
                      ? "text-emerald-950 dark:text-emerald-200"
                      : "text-rose-950 dark:text-rose-200"
                  }`}
                >
                  {isCorrect
                    ? "✓ Immediate Feedback: Correct — Concept Verified"
                    : "✗ Immediate Feedback: Not Quite — Study the Worked Rationale"}
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
                  {isCorrect
                    ? `Selected Option ${String.fromCharCode(65 + selected)} matches the equilibrium strategy.`
                    : `You selected Option ${String.fromCharCode(65 + selected)} · Optimal strategy is Option ${String.fromCharCode(65 + q.correctIndex)}.`}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {onClearSinglePracticeAnswer && (
                  <button
                    type="button"
                    onClick={() => onClearSinglePracticeAnswer(q.id)}
                    className="px-3 py-1.5 min-h-[34px] rounded-lg border border-stone-300/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Retry Question{isFocusedCard ? " (R)" : ""}
                  </button>
                )}
                <button
                  type="button"
                  aria-pressed={isFlagged}
                  onClick={() => handleTogglePracticeFlag(q.id)}
                  className={`px-3 py-1.5 min-h-[34px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isFlagged
                      ? "bg-amber-100/90 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-200 font-semibold"
                      : "bg-white dark:bg-slate-900 border-stone-300/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {isFlagged ? "⚑ Saved in Review Later" : "+ Add to Review Later"}
                </button>
              </div>
            </div>

            {/* Structured 3-Step Worked Rationale Body */}
            <div className="px-5 py-4 space-y-4 text-sm text-slate-800 dark:text-slate-200">
              {q.hint && (
                <div className="space-y-1">
                  <div className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                    01. Analytical Setup
                  </div>
                  <p className="text-[13.5px] leading-[1.68] text-slate-700 dark:text-slate-300">
                    <AnnotatedProse
                      text={q.hint}
                      onNavigateToWeek={(wId) => onNavigateToWeek(wId, "notes")}
                    />
                  </p>
                </div>
              )}

              <div className="space-y-1 pt-3 border-t border-stone-200/80 dark:border-slate-800">
                <div className="text-[11px] font-mono font-semibold text-emerald-800 dark:text-emerald-400">
                  {q.hint ? "02." : "01."} Optimal Strategy · Option{" "}
                  {String.fromCharCode(65 + q.correctIndex)}
                </div>
                <p className="text-[13.5px] font-medium leading-[1.65] text-slate-950 dark:text-slate-100">
                  {q.options[q.correctIndex]}
                </p>
              </div>

              <div className="space-y-1 pt-3 border-t border-stone-200/80 dark:border-slate-800">
                <div className="text-[11px] font-mono font-semibold text-blue-800 dark:text-blue-400">
                  {q.hint ? "03." : "02."} Worked Rationale &amp; Strategic Proof
                </div>
                <p className="text-[14px] leading-[1.72] text-slate-700 dark:text-slate-300">
                  <AnnotatedProse
                    text={q.rationale}
                    onNavigateToWeek={(wId) => onNavigateToWeek(wId, "notes")}
                  />
                </p>
              </div>

              {/* Remediation Links + Quick Next */}
              <div className="pt-3 border-t border-stone-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <button
                    type="button"
                    onClick={() => onNavigateToWeek(q.weekId, "notes")}
                    className="font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Review {formatClassLabel(q.weekId)} Notes →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateToWeek(q.weekId, "simulator")}
                    className="font-medium text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Open {formatClassShort(q.weekId)} Lab →
                  </button>
                </div>
                {isFocusedCard && displayIndex < totalInView - 1 && (
                  <button
                    type="button"
                    onClick={() => setFocusIndex((i) => Math.min(totalInView - 1, i + 1))}
                    className="font-semibold text-slate-950 dark:text-slate-100 hover:text-blue-800 dark:hover:text-blue-400 whitespace-nowrap cursor-pointer"
                  >
                    Next Case →
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-6 sm:px-10 lg:px-12 py-7 sm:py-10 space-y-8 animate-fadeIn">
      {/* ================================================================ */}
      {/* EDITORIAL HEADER + 4-COLUMN ASSESSMENT LEDGER + MODE TABS        */}
      {/* ================================================================ */}
      <div className="exam-workbench-chrome space-y-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Assessment Studio</span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums">
              Classes 1–12 · {questions.length} Applied Cases
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-[2rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-[1.16] text-balance">
            Quizzes, Exam Prep &amp; Study Workbench
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-[64ch]">
            Drill strategic reasoning case by case with instant rationales, benchmark your pacing in
            closed-book mock exams, review flashcards, or print a tailored formula cheat sheet.
          </p>
        </div>

        {/* Hairline 4-Column Assessment Telemetry Strip */}
        <div
          aria-live="polite"
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-stone-200/90 dark:lg:divide-slate-800 py-5 border-t border-b border-stone-200/90 dark:border-slate-800"
        >
          <div className="space-y-1.5 lg:pr-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Case Bank Attempted
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
                {totalPracticeAnswered}/{questions.length}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                ({practiceCoveragePct}%)
              </span>
            </div>
            <div className="w-full h-1.5 bg-stone-200/90 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-800 dark:bg-blue-400 transition-all duration-200"
                style={{ width: `${practiceCoveragePct}%` }}
              />
            </div>
          </div>

          <div className="space-y-1 lg:px-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Practice Accuracy
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
                {practiceAccuracyPct !== null ? `${practiceAccuracyPct}%` : "—"}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {totalPracticeCorrect} correct
              </span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {practiceAccuracyPct === null
                ? "Start any drill to score"
                : practiceAccuracyPct >= 80
                  ? "Strong mastery"
                  : practiceAccuracyPct >= 60
                    ? "Steady progress"
                    : "Review missed rationales"}
            </div>
          </div>

          <div className="space-y-1 lg:px-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Review Later &amp; Mistakes
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className={`text-xl font-bold font-mono tabular-nums ${
                  flaggedQuestionsCount > 0 || activeMistakeQuestions.length > 0
                    ? "text-amber-700 dark:text-amber-400"
                    : "text-emerald-700 dark:text-emerald-400"
                }`}
              >
                {flaggedQuestionsCount}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                saved for review
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              <span>{activeMistakeQuestions.length} open mistakes</span>
              {flaggedQuestionsCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={handleStartReviewLaterDrill}
                    className="font-sans font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    Drill Queue →
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="space-y-1 lg:pl-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Mock Exams Logged
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
                {examHistory.length}
              </span>
              {examHistory[0] && (
                <span className="text-xs font-mono tabular-nums text-blue-800 dark:text-blue-400 font-semibold">
                  Latest:{" "}
                  {Math.round((examHistory[0].correctCount / examHistory[0].totalQuestions) * 100)}%
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {examHistory[0] ? examHistory[0].scopeLabel : "No timed attempts yet"}
            </div>
          </div>
        </div>

        {/* 5-Mode Editorial Underline Tablist */}
        <div
          role="tablist"
          aria-label="Quiz and exam study mode"
          onKeyDown={(e) => {
            const modes: QuizMode[] = ["practice", "exam", "mistakes", "flashcards", "formulas"];
            const idx = modes.indexOf(quizMode);
            if (e.key === "ArrowRight") {
              e.preventDefault();
              onChangeQuizMode(modes[(idx + 1) % modes.length]);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              onChangeQuizMode(modes[(idx - 1 + modes.length) % modes.length]);
            }
          }}
          className="flex items-center gap-6 border-b border-stone-200 dark:border-slate-800 overflow-x-auto text-[13px]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={quizMode === "practice"}
            onClick={() => onChangeQuizMode("practice")}
            className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              quizMode === "practice"
                ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
            }`}
          >
            Practice Mode
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={quizMode === "exam"}
            onClick={() => onChangeQuizMode("exam")}
            className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              quizMode === "exam"
                ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
            }`}
          >
            Timed Mock Exam
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={quizMode === "mistakes"}
            onClick={() => onChangeQuizMode("mistakes")}
            className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              quizMode === "mistakes"
                ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
            }`}
          >
            Mistake Review{" "}
            <span className="font-mono tabular-nums text-xs opacity-75">
              ({activeMistakeQuestions.length})
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={quizMode === "flashcards"}
            onClick={() => onChangeQuizMode("flashcards")}
            className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              quizMode === "flashcards"
                ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
            }`}
          >
            Flashcards{" "}
            <span className="font-mono tabular-nums text-xs opacity-75">
              ({dueFlashcardsCount} due)
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={quizMode === "formulas"}
            onClick={() => onChangeQuizMode("formulas")}
            className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              quizMode === "formulas"
                ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
            }`}
          >
            Formula Sheet
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MODE 1: PRACTICE MODE (IMMEDIATE FEEDBACK + REVIEW LATER)    */}
      {/* ============================================================ */}
      {quizMode === "practice" && (
        <div className="space-y-6">
          {/* Practice Mode Session Strip */}
          <div className="px-4 py-3 rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-950 dark:text-slate-100">
                Practice Mode Active
              </span>
              <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <span>Immediate grading &amp; worked rationales on every choice</span>
              {practiceSessionStats.attempted > 0 && (
                <>
                  <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-slate-800 dark:text-slate-200 font-medium">
                    Session {practiceSessionStats.correct}/{practiceSessionStats.attempted}
                    {practiceSessionStats.streak >= 2
                      ? ` · ${practiceSessionStats.streak} streak`
                      : ""}
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                aria-pressed={Boolean(practiceShuffledIds)}
                onClick={handleTogglePracticeShuffle}
                className={`px-3 py-1.5 min-h-[34px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  practiceShuffledIds
                    ? "bg-blue-50 dark:bg-blue-950/50 border-blue-300 dark:border-blue-700 text-blue-900 dark:text-blue-200 font-semibold"
                    : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800"
                }`}
              >
                {practiceShuffledIds ? "Shuffled Order (Reset)" : "Shuffle Deck"}
              </button>
              <button
                type="button"
                aria-pressed={
                  practiceLayout === "focus"
                    ? practiceSidebarTab === "reviewLater"
                    : listReviewLaterOpen
                }
                onClick={() => {
                  if (practiceLayout === "focus") {
                    setPracticeSidebarTab((prev) =>
                      prev === "reviewLater" ? "navigator" : "reviewLater"
                    );
                  } else {
                    setListReviewLaterOpen((prev) => !prev);
                  }
                }}
                className={`px-3 py-1.5 min-h-[34px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  flaggedQuestionsCount > 0
                    ? "bg-amber-50 dark:bg-amber-950/45 border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-200 font-semibold"
                    : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800"
                }`}
              >
                ⚑ Review Later ({flaggedQuestionsCount})
              </button>
            </div>
          </div>

          {/* Compact Wrap Module Filter Grid */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-400">
                Filter by Module
              </span>
              {totalPracticeAnswered > 0 && (
                <button
                  type="button"
                  onClick={onResetPracticeAnswers}
                  className="text-xs text-rose-700 dark:text-rose-400 hover:text-rose-900 dark:hover:text-rose-300 font-medium underline shrink-0 cursor-pointer"
                >
                  Reset Practice Answers
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter quiz questions by module"
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2"
            >
              <button
                type="button"
                aria-pressed={quizWeekFilter === "all"}
                onClick={() => onChangeQuizWeekFilter("all")}
                className={`min-w-0 text-left px-3 py-2 rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                  quizWeekFilter === "all"
                    ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950"
                    : "bg-[#F7F5F0]/80 dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-stone-300 dark:hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 text-xs font-mono tabular-nums">
                  <span className="font-semibold">All</span>
                  <span className="opacity-75">
                    {totalPracticeAnswered}/{questions.length}
                  </span>
                </div>
                <div className="text-[11px] opacity-80 truncate mt-0.5">Full Course Bank</div>
              </button>

              {practiceWeekStats.map((w) => {
                const active = quizWeekFilter === w.weekId;
                const allDone = w.answered === w.total && w.total > 0;
                const allCorrect = allDone && w.correct === w.total;
                return (
                  <button
                    key={w.weekId}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeQuizWeekFilter(w.weekId)}
                    className={`min-w-0 text-left px-3 py-2 rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                      active
                        ? "bg-blue-800 dark:bg-blue-500 border-blue-800 dark:border-blue-500 text-white"
                        : "bg-[#F7F5F0]/80 dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-stone-300 dark:hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5 text-xs font-mono tabular-nums">
                      <span className="font-semibold">
                        {formatClassShort(w.weekId)}
                        {allCorrect && !active && (
                          <span className="text-emerald-700 dark:text-emerald-400 ml-1">✓</span>
                        )}
                      </span>
                      <span className="opacity-75">
                        {w.answered}/{w.total}
                      </span>
                    </div>
                    <div className="text-[11px] opacity-80 truncate mt-0.5">
                      {WEEK_SHORT_LABELS[w.weekId]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secondary Toolbar: Status Filter + Difficulty Filter + Focus/List View Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-4 border-t border-stone-200/90 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="group"
                aria-label="Filter practice questions by status"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800"
              >
                {(
                  [
                    { id: "all", label: "All", count: practiceStatusCounts.all },
                    {
                      id: "unanswered",
                      label: "Unanswered",
                      count: practiceStatusCounts.unanswered,
                    },
                    { id: "missed", label: "Missed", count: practiceStatusCounts.missed },
                    { id: "flagged", label: "Review Later", count: practiceStatusCounts.flagged },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={practiceStatusFilter === item.id}
                    onClick={() => setPracticeStatusFilter(item.id)}
                    className={`px-2.5 py-1.5 min-h-[32px] text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      practiceStatusFilter === item.id
                        ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold border border-stone-200/90 dark:border-slate-700"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium border border-transparent"
                    }`}
                  >
                    {item.label}{" "}
                    <span className="font-mono tabular-nums text-[11px] opacity-75">
                      ({item.count})
                    </span>
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Filter practice questions by difficulty"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800"
              >
                {(
                  [
                    { id: "all", label: "All Levels", count: practiceDifficultyCounts.all },
                    {
                      id: "foundation",
                      label: "Foundation",
                      count: practiceDifficultyCounts.foundation,
                    },
                    { id: "applied", label: "Applied", count: practiceDifficultyCounts.applied },
                    {
                      id: "executive",
                      label: "Executive",
                      count: practiceDifficultyCounts.executive,
                    },
                  ] as const
                ).map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    aria-pressed={practiceDifficultyFilter === tier.id}
                    onClick={() => setPracticeDifficultyFilter(tier.id)}
                    className={`px-2.5 py-1.5 min-h-[32px] text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      practiceDifficultyFilter === tier.id
                        ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold border border-stone-200/90 dark:border-slate-700"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium border border-transparent"
                    }`}
                  >
                    {tier.label}{" "}
                    <span className="font-mono tabular-nums text-[11px] opacity-75">
                      ({tier.count})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div
              role="group"
              aria-label="Choose practice view layout"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800 self-start lg:self-auto shrink-0"
            >
              <button
                type="button"
                aria-pressed={practiceLayout === "focus"}
                onClick={() => setPracticeLayout("focus")}
                className={`px-3 py-1.5 min-h-[32px] text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  practiceLayout === "focus"
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold border border-stone-200/90 dark:border-slate-700"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium border border-transparent"
                }`}
              >
                Focus Card
              </button>
              <button
                type="button"
                aria-pressed={practiceLayout === "list"}
                onClick={() => setPracticeLayout("list")}
                className={`px-3 py-1.5 min-h-[32px] text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  practiceLayout === "list"
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold border border-stone-200/90 dark:border-slate-700"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium border border-transparent"
                }`}
              >
                All Cases
              </button>
            </div>
          </div>

          {/* List View Collapsible 'Review Later' Queue Panel */}
          {practiceLayout === "list" && listReviewLaterOpen && (
            <section
              aria-label="Review Later queue"
              className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 p-5 space-y-4 animate-fadeIn"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <h2 className="font-serif text-base font-semibold text-slate-950 dark:text-slate-100">
                    Review Later List ({reviewLaterQuestions.length})
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Challenging cases saved for targeted mastery. Click any case to open it in Focus
                    Practice.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {reviewLaterQuestions.length > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={handleStartReviewLaterDrill}
                        className="px-3 py-1.5 min-h-[34px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-white cursor-pointer whitespace-nowrap"
                      >
                        Drill Queue in Focus Mode →
                      </button>
                      {onClearReviewLater && (
                        <button
                          type="button"
                          onClick={onClearReviewLater}
                          className="text-xs text-rose-700 dark:text-rose-400 hover:underline font-medium cursor-pointer whitespace-nowrap"
                        >
                          Clear List
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              {reviewLaterQuestions.length === 0 ? (
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  No questions saved yet. Click <span className="font-semibold">⚑ Review Later</span>{" "}
                  on any question to build your personal revision queue.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {reviewLaterQuestions.map((rq) => {
                    const rAns = practiceAnswers[rq.id];
                    const rStatus =
                      rAns === undefined
                        ? "Unanswered"
                        : rAns === rq.correctIndex
                          ? "✓ Correct"
                          : "✗ Missed";
                    const rNote = mistakeBank[rq.id]?.reviewNote;
                    return (
                      <div
                        key={rq.id}
                        className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 flex items-start justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => handleJumpToReviewLaterQuestion(rq)}
                          className="min-w-0 flex-1 text-left space-y-1 cursor-pointer group"
                        >
                          <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-blue-800 dark:text-blue-400">
                              {formatClassShort(rq.weekId)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{rStatus}</span>
                          </div>
                          <div className="text-xs font-semibold text-slate-950 dark:text-slate-100 group-hover:text-blue-800 dark:group-hover:text-blue-400 line-clamp-2">
                            {rq.title || rq.question}
                          </div>
                          {rNote && (
                            <div className="text-[11px] text-amber-900 dark:text-amber-300 line-clamp-1">
                              Note: {rNote}
                            </div>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTogglePracticeFlag(rq.id)}
                          aria-label={`Remove ${rq.title || rq.id} from Review Later`}
                          className="px-2 py-1 text-xs text-slate-500 dark:text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 cursor-pointer shrink-0"
                        >
                          Remove
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Empty Filter State */}
          {filteredPracticeQuestions.length === 0 ? (
            <div className="rounded-xl bg-[#F7F5F0]/80 dark:bg-slate-950/55 border border-stone-200/85 dark:border-slate-800 px-6 py-10 text-center space-y-3">
              <div className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50">
                No matching cases in this filter
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-[50ch] mx-auto leading-relaxed">
                {practiceDifficultyFilter !== "all"
                  ? `No ${DIFFICULTY_META[practiceDifficultyFilter].label.toLowerCase()} cases match your current status filter in this module selection.`
                  : practiceStatusFilter === "unanswered"
                    ? "Every question in this module selection has been attempted."
                    : practiceStatusFilter === "missed"
                      ? "Zero missed questions in this module selection."
                      : "Your Review Later list is empty for this module selection. Flag tricky questions while practicing to study them here."}
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPracticeStatusFilter("all");
                    setPracticeDifficultyFilter("all");
                  }}
                  className="px-4 py-2 min-h-[40px] bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-white cursor-pointer"
                >
                  Show All Cases ({weekScopedQuestions.length})
                </button>
                {quizWeekFilter !== "all" && (
                  <button
                    type="button"
                    onClick={() => {
                      onChangeQuizWeekFilter("all");
                      setPracticeStatusFilter("all");
                      setPracticeDifficultyFilter("all");
                    }}
                    className="px-4 py-2 min-h-[40px] border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-lg hover:bg-stone-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    View Full Course Bank
                  </button>
                )}
              </div>
            </div>
          ) : practiceLayout === "focus" && currentFocusQuestion ? (
            /* FOCUS CARD MODE (2-Column Editorial Studio on Desktop) */
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start pt-2">
              {/* Main Active Question Sheet */}
              <div className="xl:col-span-8 space-y-6">
                {renderPracticeQuestionArticle(
                  currentFocusQuestion,
                  focusIndex,
                  filteredPracticeQuestions.length,
                  true
                )}

                {/* Focus Prev / Next Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-stone-200/90 dark:border-slate-800 max-w-[72ch]">
                  <button
                    type="button"
                    disabled={focusIndex === 0}
                    onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                    className="px-4 py-2 min-h-[40px] border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors disabled:opacity-40 disabled:pointer-events-none cursor-pointer whitespace-nowrap"
                  >
                    ← Previous Case
                  </button>

                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">
                    Keys: A–D answer · ←/→ move · H hint · F review later · R retry
                  </span>

                  <div className="flex items-center gap-2">
                    {focusIndex < filteredPracticeQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setFocusIndex((i) =>
                            Math.min(filteredPracticeQuestions.length - 1, i + 1)
                          )
                        }
                        className="px-4 py-2 min-h-[40px] bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Next Case →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onChangeQuizMode("exam")}
                        className="px-4 py-2 min-h-[40px] bg-blue-800 dark:bg-blue-600 hover:bg-blue-900 dark:hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Try Timed Mock Exam →
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Sticky Companion: Case Navigator + Dedicated 'Review Later' List */}
              <aside
                aria-label="Practice case navigator and Review Later list"
                className="xl:col-span-4 xl:sticky xl:top-24 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-4"
              >
                {/* 2-Tab Companion Switcher */}
                <div
                  role="tablist"
                  aria-label="Practice companion panels"
                  className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-white/80 dark:bg-slate-900/90 border border-stone-200/90 dark:border-slate-800"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={practiceSidebarTab === "navigator"}
                    onClick={() => setPracticeSidebarTab("navigator")}
                    className={`px-2.5 py-1.5 min-h-[34px] rounded-md text-xs transition-colors whitespace-nowrap cursor-pointer ${
                      practiceSidebarTab === "navigator"
                        ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium"
                    }`}
                  >
                    Navigator
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={practiceSidebarTab === "reviewLater"}
                    onClick={() => setPracticeSidebarTab("reviewLater")}
                    className={`px-2.5 py-1.5 min-h-[34px] rounded-md text-xs transition-colors whitespace-nowrap cursor-pointer ${
                      practiceSidebarTab === "reviewLater"
                        ? "bg-amber-700 dark:bg-amber-500 text-white dark:text-slate-950 font-semibold"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium"
                    }`}
                  >
                    Review Later ({reviewLaterQuestions.length})
                  </button>
                </div>

                {practiceSidebarTab === "navigator" ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-serif text-[14px] font-semibold text-slate-950 dark:text-slate-100">
                        Case Navigator
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {focusIndex + 1} / {filteredPracticeQuestions.length}
                      </span>
                    </div>

                    <div className="grid grid-cols-6 sm:grid-cols-8 xl:grid-cols-6 gap-1.5">
                      {filteredPracticeQuestions.map((item, idx) => {
                        const ans = practiceAnswers[item.id];
                        const answered = ans !== undefined;
                        const right = answered && ans === item.correctIndex;
                        const flagged = Boolean(mistakeBank[item.id]?.flagged);
                        const isCurrent = idx === focusIndex;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setFocusIndex(idx)}
                            aria-current={isCurrent ? "step" : undefined}
                            aria-label={`Case ${idx + 1}: ${item.weekTag}${answered ? (right ? ", correct" : ", missed") : ", unanswered"}${flagged ? ", saved in Review Later" : ""}`}
                            className={`relative h-9 rounded-lg text-xs font-mono tabular-nums font-semibold border transition-colors flex items-center justify-center cursor-pointer ${
                              isCurrent
                                ? "ring-2 ring-blue-700 dark:ring-blue-400 border-blue-700 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-blue-100"
                                : answered
                                  ? right
                                    ? "bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-300"
                                    : "bg-rose-50/90 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-300"
                                  : flagged
                                    ? "bg-amber-50/90 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300"
                                    : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800"
                            }`}
                          >
                            <span>{idx + 1}</span>
                            {flagged && (
                              <span
                                aria-hidden="true"
                                className="absolute top-0.5 right-1 text-[9px] leading-none text-amber-700 dark:text-amber-400"
                              >
                                ⚑
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Quick Jump to Next Unanswered */}
                    {(() => {
                      const nextUnansweredIdx = filteredPracticeQuestions.findIndex(
                        (item, idx) => idx > focusIndex && practiceAnswers[item.id] === undefined
                      );
                      const fallbackUnansweredIdx =
                        nextUnansweredIdx >= 0
                          ? nextUnansweredIdx
                          : filteredPracticeQuestions.findIndex(
                              (item) => practiceAnswers[item.id] === undefined
                            );
                      if (fallbackUnansweredIdx < 0 || fallbackUnansweredIdx === focusIndex)
                        return null;
                      return (
                        <button
                          type="button"
                          onClick={() => setFocusIndex(fallbackUnansweredIdx)}
                          className="w-full py-2 px-3 min-h-[38px] text-xs font-medium text-blue-800 dark:text-blue-400 hover:bg-white dark:hover:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg transition-colors cursor-pointer"
                        >
                          Jump to Next Unanswered (#{fallbackUnansweredIdx + 1}) →
                        </button>
                      );
                    })()}

                    <div className="pt-3 border-t border-stone-200/90 dark:border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                        Emerald: Correct
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-rose-700 dark:text-rose-400 font-medium">
                        Rose: Missed
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-700 dark:text-amber-400 font-medium">
                        ⚑ Review Later
                      </span>
                    </div>
                  </div>
                ) : (
                  /* DEDICATED 'REVIEW LATER' LIST VIEW */
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-[14px] font-semibold text-slate-950 dark:text-slate-100">
                        Review Later Queue
                      </span>
                      {reviewLaterQuestions.length > 0 && onClearReviewLater && (
                        <button
                          type="button"
                          onClick={onClearReviewLater}
                          className="text-[11px] text-rose-700 dark:text-rose-400 hover:underline font-medium cursor-pointer"
                        >
                          Clear All
                        </button>
                      )}
                    </div>

                    {reviewLaterQuestions.length === 0 ? (
                      <div className="p-4 rounded-xl bg-white/85 dark:bg-slate-900/80 border border-stone-200/85 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-2 leading-relaxed">
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          Your Review Later list is empty
                        </div>
                        <p>
                          Click <span className="font-semibold">⚑ Review Later</span> (or press{" "}
                          <span className="font-mono font-semibold">F</span>) on any tricky case to
                          bookmark it here with optional study notes.
                        </p>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={handleStartReviewLaterDrill}
                          className="w-full py-2 px-3 min-h-[38px] rounded-lg bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Drill Review Later Queue ({reviewLaterQuestions.length}) →
                        </button>

                        <div className="max-h-[420px] overflow-y-auto space-y-2 pr-0.5">
                          {reviewLaterQuestions.map((rq) => {
                            const rAns = practiceAnswers[rq.id];
                            const isCurrentActive = currentFocusQuestion.id === rq.id;
                            const rNote = mistakeBank[rq.id]?.reviewNote;
                            const statusLabel =
                              rAns === undefined
                                ? "Unanswered"
                                : rAns === rq.correctIndex
                                  ? "✓ Correct"
                                  : "✗ Missed";
                            const statusTone =
                              rAns === undefined
                                ? "text-slate-500 dark:text-slate-400"
                                : rAns === rq.correctIndex
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-700 dark:text-rose-400";

                            return (
                              <div
                                key={rq.id}
                                className={`p-3 rounded-xl border transition-colors space-y-1.5 ${
                                  isCurrentActive
                                    ? "bg-blue-50/75 dark:bg-blue-950/45 border-blue-400 dark:border-blue-600"
                                    : "bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-800 hover:border-stone-300 dark:hover:border-slate-700"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px]">
                                  <div className="flex items-center gap-1.5 font-mono tabular-nums">
                                    <span className="font-semibold text-blue-800 dark:text-blue-400">
                                      {formatClassShort(rq.weekId)}
                                    </span>
                                    <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                                      ·
                                    </span>
                                    <span className={`font-sans font-medium ${statusTone}`}>
                                      {statusLabel}
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleTogglePracticeFlag(rq.id)}
                                    aria-label={`Remove ${rq.title || rq.id} from Review Later`}
                                    className="text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 font-medium cursor-pointer"
                                  >
                                    Remove
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleJumpToReviewLaterQuestion(rq)}
                                  className="w-full text-left text-xs font-semibold text-slate-950 dark:text-slate-100 hover:text-blue-800 dark:hover:text-blue-400 leading-snug line-clamp-2 cursor-pointer"
                                >
                                  {rq.title || rq.question}
                                </button>
                                {rNote && (
                                  <p className="text-[11px] text-amber-900 dark:text-amber-300 leading-snug line-clamp-2">
                                    Note: {rNote}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </aside>
            </div>
          ) : (
            /* ALL CASES CONTINUOUS EDITORIAL STREAM */
            <div className="divide-y divide-stone-200/90 dark:divide-slate-800">
              {filteredPracticeQuestions.map((q, idx) =>
                renderPracticeQuestionArticle(q, idx, filteredPracticeQuestions.length, false)
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 2: TIMED MOCK EXAM                                      */}
      {/* ============================================================ */}
      {quizMode === "exam" && (
        <div className="space-y-8">
          {/* STAGE A: MOCK EXAM CONFIGURATION */}
          {examStage === "setup" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-3">
                    <h2 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50">
                      01. Choose Coverage Scope
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(Object.keys(SCOPE_META) as ExamScope[]).map((scopeKey) => {
                        const active = examScope === scopeKey;
                        const poolSize = scopePoolMap[scopeKey].length;
                        return (
                          <button
                            key={scopeKey}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setExamScope(scopeKey)}
                            className={`p-4 rounded-xl border text-left transition-colors space-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                              active
                                ? "bg-blue-50/75 dark:bg-blue-950/45 border-blue-700 dark:border-blue-500 text-slate-950 dark:text-slate-50"
                                : "bg-white dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 hover:bg-[#FAF8F4] dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-xs font-semibold text-slate-950 dark:text-slate-100">
                                {SCOPE_META[scopeKey].label}
                              </span>
                              <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                                {poolSize}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                              {SCOPE_META[scopeKey].desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-stone-200/90 dark:border-slate-800">
                    <div className="space-y-2.5">
                      <div className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-100">
                        02. Number of Questions
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {([10, 20, "all"] as const).map((cnt) => (
                          <button
                            key={String(cnt)}
                            type="button"
                            aria-pressed={examCountOption === cnt}
                            onClick={() => setExamCountOption(cnt)}
                            className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                              examCountOption === cnt
                                ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950 font-semibold"
                                : "bg-white dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#FAF8F4] dark:hover:bg-slate-800"
                            }`}
                          >
                            {cnt === "all" ? `All (${scopedPool.length})` : `${cnt} Questions`}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-100">
                        03. Time Limit
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { mins: 15, label: "15 min" },
                          { mins: 30, label: "30 min" },
                          { mins: 45, label: "45 min" },
                          { mins: 0, label: "Untimed" },
                        ].map((opt) => (
                          <button
                            key={opt.mins}
                            type="button"
                            aria-pressed={examTimeMinutes === opt.mins}
                            onClick={() => setExamTimeMinutes(opt.mins)}
                            className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                              examTimeMinutes === opt.mins
                                ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950 font-semibold"
                                : "bg-white dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#FAF8F4] dark:hover:bg-slate-800"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Launch Summary Sheet */}
                {(() => {
                  const plannedCount =
                    examCountOption === "all"
                      ? scopedPool.length
                      : Math.min(examCountOption, scopedPool.length);
                  const paceMins =
                    examTimeMinutes > 0 && plannedCount > 0
                      ? (examTimeMinutes / plannedCount).toFixed(1)
                      : null;

                  return (
                    <div className="lg:col-span-5 p-6 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-5">
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                          Exam Briefing
                        </div>
                        <h2 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-100">
                          Closed-Book Simulation
                        </h2>
                      </div>

                      <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <li>• Responses remain ungraded until submission or clock expiration.</li>
                        <li>• Flag uncertain cases to revisit via the live question palette.</li>
                        <li>• Post-exam diagnostics compute per-module accuracy and log misses.</li>
                      </ul>

                      <div className="divide-y divide-stone-200/80 dark:divide-slate-800 border-t border-b border-stone-200/90 dark:border-slate-800 text-xs font-mono tabular-nums">
                        <div className="py-2.5 flex justify-between gap-3">
                          <span className="text-slate-600 dark:text-slate-400 font-sans">
                            Selected Scope
                          </span>
                          <span className="font-semibold text-slate-950 dark:text-slate-100 text-right">
                            {SCOPE_META[examScope].label}
                          </span>
                        </div>
                        <div className="py-2.5 flex justify-between gap-3">
                          <span className="text-slate-600 dark:text-slate-400 font-sans">
                            Question Set
                          </span>
                          <span className="font-semibold text-slate-950 dark:text-slate-100">
                            {plannedCount} items
                          </span>
                        </div>
                        <div className="py-2.5 flex justify-between gap-3">
                          <span className="text-slate-600 dark:text-slate-400 font-sans">
                            Clock &amp; Pace
                          </span>
                          <span className="font-semibold text-slate-950 dark:text-slate-100">
                            {examTimeMinutes > 0
                              ? `${examTimeMinutes}:00 (~${paceMins} min/item)`
                              : "Untimed"}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={startMockExam}
                        className="w-full py-2.5 px-4 min-h-[42px] bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        Start Mock Exam →
                      </button>
                    </div>
                  );
                })()}
              </div>

              {/* Recent Attempts Ledger */}
              {examHistory.length > 0 && (
                <div className="pt-6 border-t border-stone-200/90 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-base font-semibold text-slate-950 dark:text-slate-100">
                      Recent Mock Exam History
                    </h3>
                    <button
                      type="button"
                      onClick={onClearExamHistory}
                      className="text-xs text-rose-700 dark:text-rose-400 hover:text-rose-900 dark:hover:text-rose-300 font-medium underline cursor-pointer"
                    >
                      Clear History
                    </button>
                  </div>
                  <div className="overflow-x-auto border border-stone-200/90 dark:border-slate-800 rounded-xl">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F7F5F0]/80 dark:bg-slate-950 border-b border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                          <th className="p-3">Date</th>
                          <th className="p-3">Scope</th>
                          <th className="p-3 text-right font-mono">Score</th>
                          <th className="p-3 text-right font-mono">Accuracy</th>
                          <th className="p-3 text-right font-mono">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/80 dark:divide-slate-800 bg-white dark:bg-slate-900 tabular-nums">
                        {examHistory.slice(0, 8).map((att) => {
                          const pct = Math.round((att.correctCount / att.totalQuestions) * 100);
                          return (
                            <tr key={att.id}>
                              <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                                {new Date(att.timestamp).toLocaleDateString(undefined, {
                                  month: "short",
                                  day: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </td>
                              <td className="p-3 font-medium text-slate-950 dark:text-slate-100">
                                {att.scopeLabel}
                              </td>
                              <td className="p-3 text-right font-mono text-slate-900 dark:text-slate-100">
                                {att.correctCount}/{att.totalQuestions}
                              </td>
                              <td
                                className={`p-3 text-right font-mono font-semibold ${
                                  pct >= 80
                                    ? "text-emerald-700 dark:text-emerald-400"
                                    : pct >= 60
                                      ? "text-slate-900 dark:text-slate-100"
                                      : "text-amber-700 dark:text-amber-400"
                                }`}
                              >
                                {pct}%
                              </td>
                              <td className="p-3 text-right font-mono text-slate-600 dark:text-slate-400">
                                {formatClock(att.durationSeconds)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STAGE B: RUNNING EXAM (2-COLUMN PROCTORED LAYOUT) */}
          {examStage === "running" && currentExamQuestion && (
            <div className="space-y-5">
              {/* Inline Unanswered Submit Confirmation */}
              {confirmSubmitOpen && (
                <div
                  role="alertdialog"
                  aria-label="Confirm exam submission"
                  className="p-4 bg-amber-50/90 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <span className="text-amber-950 dark:text-amber-200 font-medium">
                    You have {examQuestions.length - examAnsweredCount} unanswered question(s).
                    Unanswered items will be scored incorrect and added to your Mistake Bank.
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setConfirmSubmitOpen(false)}
                      className="px-3 py-1.5 min-h-[36px] bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg font-medium hover:bg-stone-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Continue Exam
                    </button>
                    <button
                      type="button"
                      onClick={() => finalizeExam("submitted")}
                      className="px-3 py-1.5 min-h-[36px] bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-lg font-semibold hover:bg-slate-800 dark:hover:bg-white cursor-pointer"
                    >
                      Submit Anyway
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                {/* Left: Active Exam Question Sheet */}
                <div className="xl:col-span-8">
                  {examPaused ? (
                    <div className="py-16 px-6 text-center bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-3">
                      <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-100">
                        Exam Timer Paused
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                        Questions are hidden while paused to preserve closed-book timing integrity.
                      </p>
                      <button
                        type="button"
                        onClick={() => setExamPaused(false)}
                        className="px-4 py-2 min-h-[40px] bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-white cursor-pointer"
                      >
                        Resume Exam
                      </button>
                    </div>
                  ) : (
                    <article className="space-y-5 max-w-[72ch]">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
                            Question {String(examIndex + 1).padStart(2, "0")} /{" "}
                            {String(examQuestions.length).padStart(2, "0")} ·{" "}
                            {formatClassLabel(currentExamQuestion.weekId)}
                          </span>
                          <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                            ·
                          </span>
                          <span
                            className={`font-medium ${DIFFICULTY_META[currentExamQuestion.difficulty].toneClass}`}
                          >
                            {DIFFICULTY_META[currentExamQuestion.difficulty].label}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-pressed={Boolean(examFlagged[currentExamQuestion.id])}
                          onClick={() =>
                            setExamFlagged((prev) => ({
                              ...prev,
                              [currentExamQuestion.id]: !prev[currentExamQuestion.id],
                            }))
                          }
                          className={`px-2.5 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                            examFlagged[currentExamQuestion.id]
                              ? "bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-700 text-amber-950 dark:text-amber-300 font-semibold"
                              : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          {examFlagged[currentExamQuestion.id]
                            ? "⚑ Flagged for Review Later"
                            : "⚑ Review Later"}
                        </button>
                      </div>

                      {currentExamQuestion.title && (
                        <h3 className="font-serif text-xl sm:text-[1.35rem] font-semibold text-slate-950 dark:text-slate-50 leading-snug text-balance">
                          {currentExamQuestion.title}
                        </h3>
                      )}

                      {currentExamQuestion.scenario && (
                        <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/85 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-1.5">
                          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            Case Scenario
                          </div>
                          <p className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-[1.72]">
                            {currentExamQuestion.scenario}
                          </p>
                        </div>
                      )}

                      {currentExamQuestion.visual && (
                        <QuizVisualDiagram spec={currentExamQuestion.visual} />
                      )}

                      <p className="text-[15.5px] font-semibold text-slate-950 dark:text-slate-100 leading-relaxed">
                        {currentExamQuestion.question}
                      </p>

                      <div
                        className="space-y-2.5"
                        role="radiogroup"
                        aria-label={`Exam question ${examIndex + 1}`}
                      >
                        {currentExamQuestion.options.map((opt, optIdx) => {
                          const chosen = examAnswers[currentExamQuestion.id] === optIdx;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              role="radio"
                              aria-checked={chosen}
                              onClick={() =>
                                setExamAnswers((prev) => ({
                                  ...prev,
                                  [currentExamQuestion.id]: optIdx,
                                }))
                              }
                              className={`w-full min-h-[48px] text-left px-4 py-3.5 rounded-xl text-[14.5px] leading-relaxed border transition-colors flex items-start gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                                chosen
                                  ? "bg-blue-50/90 dark:bg-blue-950/55 border-blue-700 dark:border-blue-500 text-slate-950 dark:text-blue-100 font-medium"
                                  : "bg-white dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#FAF8F4] dark:hover:bg-slate-800/60 hover:border-stone-300 dark:hover:border-slate-700"
                              }`}
                            >
                              <span
                                className={`w-6 h-6 rounded-md border font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${
                                  chosen
                                    ? "bg-blue-800 dark:bg-blue-500 border-blue-800 dark:border-blue-500 text-white"
                                    : "bg-[#F7F5F0] dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                                }`}
                              >
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Prev / Next Footer */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-stone-200/90 dark:border-slate-800">
                        <button
                          type="button"
                          disabled={examIndex === 0}
                          onClick={() => setExamIndex((i) => Math.max(0, i - 1))}
                          className="px-4 py-2 min-h-[40px] border border-stone-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                        >
                          ← Previous
                        </button>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">
                          Keys: A–D select · ←/→ move · F flag
                        </span>
                        {examIndex < examQuestions.length - 1 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setExamIndex((i) => Math.min(examQuestions.length - 1, i + 1))
                            }
                            className="px-4 py-2 min-h-[40px] bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 rounded-lg text-xs font-semibold cursor-pointer"
                          >
                            Next Question →
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              if (examAnsweredCount < examQuestions.length) {
                                setConfirmSubmitOpen(true);
                              } else {
                                finalizeExam("submitted");
                              }
                            }}
                            className="px-4 py-2 min-h-[40px] bg-blue-800 dark:bg-blue-600 hover:bg-blue-900 dark:hover:bg-blue-500 text-white rounded-lg text-xs font-semibold cursor-pointer"
                          >
                            Finish &amp; Grade Exam
                          </button>
                        )}
                      </div>
                    </article>
                  )}
                </div>

                {/* Right: Sticky Exam Control & Question Palette */}
                <aside
                  aria-label="Exam timer and question navigator"
                  className="xl:col-span-4 xl:sticky xl:top-24 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-5"
                >
                  {/* Clock + Progress */}
                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        {examTimeMinutes > 0 ? "Time Remaining" : "Elapsed Time"}
                      </span>
                      <span
                        className={`text-xl font-bold font-mono tabular-nums ${
                          examTimeMinutes > 0 && secondsLeft <= 300
                            ? "text-amber-700 dark:text-amber-400"
                            : "text-slate-950 dark:text-slate-50"
                        }`}
                      >
                        {examTimeMinutes > 0 && secondsLeft <= 300 ? "▲ " : ""}
                        {examTimeMinutes > 0
                          ? formatClock(secondsLeft)
                          : formatClock(secondsElapsed)}
                      </span>
                    </div>

                    {examTimeMinutes > 0 && (
                      <div className="w-full h-1.5 bg-stone-200/90 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            secondsLeft <= 300
                              ? "bg-amber-600 dark:bg-amber-400"
                              : "bg-blue-800 dark:bg-blue-400"
                          }`}
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round((secondsLeft / (examTimeMinutes * 60)) * 100)
                            )}%`,
                          }}
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums pt-1">
                      <span>
                        Answered:{" "}
                        <strong className="text-slate-950 dark:text-slate-100">
                          {examAnsweredCount}/{examQuestions.length}
                        </strong>
                      </span>
                      <span>
                        Flagged:{" "}
                        <strong className="text-amber-700 dark:text-amber-400">
                          {examFlaggedCount}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* Question Palette */}
                  <div className="space-y-2 pt-4 border-t border-stone-200/90 dark:border-slate-800">
                    <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Question Palette
                    </div>
                    <div
                      className="grid grid-cols-5 sm:grid-cols-8 xl:grid-cols-5 gap-1.5"
                      role="navigation"
                      aria-label="Exam question navigator"
                    >
                      {examQuestions.map((q, idx) => {
                        const isCurrent = idx === examIndex;
                        const isAnswered = examAnswers[q.id] !== undefined;
                        const isFlag = Boolean(examFlagged[q.id]);
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setExamIndex(idx)}
                            aria-current={isCurrent ? "step" : undefined}
                            aria-label={`Question ${idx + 1}${isAnswered ? ", answered" : ", unanswered"}${isFlag ? ", flagged for review" : ""}`}
                            className={`h-9 rounded-lg text-xs font-mono tabular-nums font-semibold border transition-colors flex items-center justify-center gap-0.5 cursor-pointer ${
                              isCurrent
                                ? "ring-2 ring-blue-700 dark:ring-blue-400 border-blue-700 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-blue-200"
                                : isFlag
                                  ? "bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-700 text-amber-950 dark:text-amber-300"
                                  : isAnswered
                                    ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950"
                                    : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800"
                            }`}
                          >
                            {idx + 1}
                            {isFlag && <span aria-hidden="true">⚑</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Controls */}
                  <div className="pt-4 border-t border-stone-200/90 dark:border-slate-800 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (examAnsweredCount < examQuestions.length) {
                          setConfirmSubmitOpen(true);
                        } else {
                          finalizeExam("submitted");
                        }
                      }}
                      className="w-full py-2.5 px-3.5 min-h-[40px] bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      Submit &amp; Grade Exam
                    </button>
                    <button
                      type="button"
                      onClick={() => setExamPaused((prev) => !prev)}
                      className="w-full py-2 px-3 min-h-[38px] border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      {examPaused ? "Resume Clock" : "Pause Exam"}
                    </button>
                  </div>
                </aside>
              </div>
            </div>
          )}

          {/* STAGE C: RESULTS & WEAK-AREA DIAGNOSTIC */}
          {examStage === "results" && lastCompletedRecord && (
            <div className="space-y-8 animate-fadeIn">
              {/* Score Hero Summary with SVG Score Ring */}
              {(() => {
                const scorePct = Math.round(
                  (lastCompletedRecord.correctCount / lastCompletedRecord.totalQuestions) * 100
                );
                const avgSeconds = Math.round(
                  lastCompletedRecord.durationSeconds / Math.max(1, lastCompletedRecord.totalQuestions)
                );
                const ringRadius = 38;
                const ringCirc = 2 * Math.PI * ringRadius;
                const ringOffset = ringCirc - (scorePct / 100) * ringCirc;
                const band =
                  scorePct >= 80
                    ? {
                        label: "Distinction",
                        stroke: "stroke-emerald-700 dark:stroke-emerald-400",
                        text: "text-emerald-700 dark:text-emerald-400",
                      }
                    : scorePct >= 60
                      ? {
                          label: "Proficient",
                          stroke: "stroke-blue-800 dark:stroke-blue-400",
                          text: "text-blue-800 dark:text-blue-400",
                        }
                      : {
                          label: "Targeted Review Recommended",
                          stroke: "stroke-amber-600 dark:stroke-amber-400",
                          text: "text-amber-700 dark:text-amber-400",
                        };

                return (
                  <div className="p-6 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                      <div className="relative w-24 h-24 shrink-0">
                        <svg
                          viewBox="0 0 96 96"
                          role="img"
                          aria-label={`Mock exam score ${scorePct} percent`}
                          className="w-full h-full -rotate-90"
                        >
                          <circle
                            cx="48"
                            cy="48"
                            r={ringRadius}
                            fill="none"
                            strokeWidth="6.5"
                            className="stroke-stone-200/90 dark:stroke-slate-800"
                          />
                          <circle
                            cx="48"
                            cy="48"
                            r={ringRadius}
                            fill="none"
                            strokeWidth="6.5"
                            strokeLinecap="round"
                            strokeDasharray={ringCirc}
                            strokeDashoffset={ringOffset}
                            className={band.stroke}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-mono tabular-nums text-xl font-bold text-slate-950 dark:text-slate-50">
                            {scorePct}%
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className={`text-xs font-semibold ${band.text}`}>
                          {band.label} · {lastCompletedRecord.scopeLabel}
                        </div>
                        <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-950 dark:text-slate-50 tabular-nums">
                          {lastCompletedRecord.correctCount} of {lastCompletedRecord.totalQuestions}{" "}
                          Correct
                        </h2>
                        <p className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                          Duration {formatClock(lastCompletedRecord.durationSeconds)} · ~{avgSeconds}s
                          per case · Misses saved to Mistake Review
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {lastCompletedRecord.correctCount < lastCompletedRecord.totalQuestions && (
                        <button
                          type="button"
                          onClick={() => {
                            setMistakeRetestMode(true);
                            onChangeQuizMode("mistakes");
                          }}
                          className="px-4 py-2.5 min-h-[40px] bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Re-Test Missed Items
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setExamStage("setup")}
                        className="px-4 py-2.5 min-h-[40px] bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        New Mock Exam
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* Module Breakdown */}
              <div className="space-y-3">
                <h3 className="font-serif text-base font-semibold text-slate-950 dark:text-slate-100">
                  Module Mastery Breakdown (Weakest First)
                </h3>
                <div className="overflow-x-auto border border-stone-200/90 dark:border-slate-800 rounded-xl">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F7F5F0]/80 dark:bg-slate-950 border-b border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                        <th className="p-3">Module</th>
                        <th className="p-3 text-right font-mono">Score</th>
                        <th className="p-3 text-right font-mono">Accuracy</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Study Remediation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200/80 dark:divide-slate-800 bg-white dark:bg-slate-900">
                      {[...lastCompletedRecord.weekBreakdown]
                        .sort((a, b) => a.correct / a.total - b.correct / b.total)
                        .map((wb) => {
                          const pct = Math.round((wb.correct / wb.total) * 100);
                          return (
                            <tr key={wb.weekId}>
                              <td className="p-3 font-semibold text-slate-950 dark:text-slate-100">
                                {WEEK_LABELS[wb.weekId]}
                              </td>
                              <td className="p-3 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200">
                                {wb.correct}/{wb.total}
                              </td>
                              <td className="p-3 text-right font-mono font-bold tabular-nums text-slate-950 dark:text-slate-100">
                                {pct}%
                              </td>
                              <td className="p-3 font-medium">
                                {pct >= 80 ? (
                                  <span className="text-emerald-700 dark:text-emerald-400">
                                    ✓ Strong
                                  </span>
                                ) : pct >= 50 ? (
                                  <span className="text-slate-700 dark:text-slate-300">
                                    Review
                                  </span>
                                ) : (
                                  <span className="text-amber-700 dark:text-amber-400 font-semibold">
                                    ▲ Priority Weak Area
                                  </span>
                                )}
                              </td>
                              <td className="p-3 text-right whitespace-nowrap space-x-3">
                                <button
                                  type="button"
                                  onClick={() => onNavigateToWeek(wb.weekId, "notes")}
                                  className="text-blue-800 dark:text-blue-400 hover:underline font-medium cursor-pointer"
                                >
                                  Notes
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onNavigateToWeek(wb.weekId, "simulator")}
                                  className="text-blue-800 dark:text-blue-400 hover:underline font-medium cursor-pointer"
                                >
                                  Lab
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Answer Sheet & Rationales */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-base font-semibold text-slate-950 dark:text-slate-100">
                    Detailed Question Review
                  </h3>
                  <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800 text-xs">
                    {(
                      [
                        { id: "all", label: `All (${examQuestions.length})` },
                        {
                          id: "incorrect",
                          label: `Missed (${
                            examQuestions.filter((q) => examAnswers[q.id] !== q.correctIndex).length
                          })`,
                        },
                        {
                          id: "flagged",
                          label: `Flagged (${examQuestions.filter((q) => examFlagged[q.id]).length})`,
                        },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={examResultFilter === f.id}
                        onClick={() => setExamResultFilter(f.id)}
                        className={`px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          examResultFilter === f.id
                            ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold border border-stone-200/90 dark:border-slate-700"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-stone-200/90 dark:divide-slate-800 border border-stone-200/90 dark:border-slate-800 rounded-xl px-5 sm:px-6">
                  {examQuestions
                    .filter((q) => {
                      if (examResultFilter === "incorrect")
                        return examAnswers[q.id] !== q.correctIndex;
                      if (examResultFilter === "flagged") return Boolean(examFlagged[q.id]);
                      return true;
                    })
                    .map((q, idx) => {
                      const picked = examAnswers[q.id];
                      const correct = picked === q.correctIndex;
                      const isSavedForReview = Boolean(mistakeBank[q.id]?.flagged);
                      return (
                        <div key={q.id} className="py-6 space-y-3 max-w-[70ch]">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                                Item {String(idx + 1).padStart(2, "0")} · {q.weekTag}
                              </span>
                              <span
                                className="text-stone-300 dark:text-slate-700"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              <span
                                className={`font-medium ${DIFFICULTY_META[q.difficulty].toneClass}`}
                              >
                                {DIFFICULTY_META[q.difficulty].label}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span
                                className={`font-semibold ${
                                  correct
                                    ? "text-emerald-700 dark:text-emerald-400"
                                    : "text-rose-700 dark:text-rose-400"
                                }`}
                              >
                                {correct
                                  ? "✓ Correct"
                                  : picked === undefined
                                    ? "✗ Unanswered"
                                    : "✗ Incorrect"}
                              </span>
                              <button
                                type="button"
                                aria-pressed={isSavedForReview}
                                onClick={() => onToggleFlag(q.id)}
                                className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                                  isSavedForReview
                                    ? "bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300 font-semibold"
                                    : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800"
                                }`}
                              >
                                {isSavedForReview ? "⚑ In Review Later" : "⚑ Review Later"}
                              </button>
                            </div>
                          </div>
                          {q.title && (
                            <div className="font-serif text-base font-semibold text-slate-950 dark:text-slate-100">
                              {q.title}
                            </div>
                          )}
                          <p className="text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                            {q.question}
                          </p>
                          <div className="text-xs space-y-1.5">
                            {picked !== undefined && !correct && (
                              <div className="text-rose-800 dark:text-rose-300">
                                <span className="font-semibold">Your Answer:</span>{" "}
                                {String.fromCharCode(65 + picked)}. {q.options[picked]}
                              </div>
                            )}
                            <div className="text-emerald-800 dark:text-emerald-300">
                              <span className="font-semibold">Correct Answer:</span>{" "}
                              {String.fromCharCode(65 + q.correctIndex)}.{" "}
                              {q.options[q.correctIndex]}
                            </div>
                          </div>
                          <div className="px-4 py-3.5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 leading-[1.7]">
                            <span className="font-semibold text-slate-950 dark:text-slate-100">
                              Worked Rationale:{" "}
                            </span>
                            <AnnotatedProse
                              text={q.rationale}
                              onNavigateToWeek={(wId) => onNavigateToWeek(wId, "notes")}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 3: MISTAKE REVIEW & WEAK AREAS                          */}
      {/* ============================================================ */}
      {quizMode === "mistakes" && (
        <div className="space-y-8">
          {/* Course-Wide Weakest Modules Strip */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <h2 className="font-serif text-base font-semibold text-slate-950 dark:text-slate-100">
                  Cumulative Module Accuracy &amp; Weak-Area Radar
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sorted by unresolved mistakes and lowest accuracy. Click a module to filter your
                  queue.
                </p>
              </div>
              {Object.keys(mistakeBank).length > 0 && (
                <button
                  type="button"
                  onClick={onClearMistakeBank}
                  className="text-xs text-rose-700 dark:text-rose-400 hover:text-rose-900 dark:hover:text-rose-300 font-medium underline cursor-pointer"
                >
                  Clear Mistake Bank
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {moduleMastery.slice(0, 6).map((m) => {
                const isSelected = mistakeWeekFilter === m.weekId;
                const barWidth = m.accuracy ?? 0;
                const barTone =
                  m.accuracy === null
                    ? "bg-stone-300 dark:bg-slate-700"
                    : m.accuracy >= 80
                      ? "bg-emerald-700 dark:bg-emerald-400"
                      : m.accuracy >= 60
                        ? "bg-blue-800 dark:bg-blue-400"
                        : "bg-amber-600 dark:bg-amber-400";

                return (
                  <div
                    key={m.weekId}
                    className={`p-3.5 rounded-xl border transition-colors space-y-2 ${
                      isSelected
                        ? "bg-blue-50/75 dark:bg-blue-950/45 border-blue-700 dark:border-blue-500"
                        : "bg-[#F7F5F0]/80 dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setMistakeWeekFilter((prev) => (prev === m.weekId ? "all" : m.weekId))
                      }
                      className="w-full text-left space-y-1.5 cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-slate-950 dark:text-slate-100">
                          {formatClassShort(m.weekId)}
                        </span>
                        <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300 font-semibold">
                          {m.accuracy !== null ? `${m.accuracy}%` : "—"}
                        </span>
                      </div>
                      <div className="text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate">
                        {WEEK_SHORT_LABELS[m.weekId]}
                      </div>
                      <div className="w-full h-1 bg-stone-200/90 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full ${barTone}`} style={{ width: `${barWidth}%` }} />
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                        {m.activeMistakes > 0 ? (
                          <span className="text-amber-700 dark:text-amber-400 font-semibold">
                            {m.activeMistakes} open
                          </span>
                        ) : (
                          <span>{m.total > 0 ? "All clear" : "Not tested"}</span>
                        )}
                      </div>
                    </button>
                    <div className="pt-1 border-t border-stone-200/80 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => onNavigateToWeek(m.weekId, "notes")}
                        className="text-[11px] font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        Review Notes →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mistake Queue Filters & Re-Test Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-stone-200/90 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <div
                role="group"
                aria-label="Filter mistake bank by status"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800"
              >
                {(
                  [
                    { id: "active", label: `Active (${activeMistakeQuestions.length})` },
                    { id: "flagged", label: `Review Later (${flaggedQuestionsCount})` },
                    { id: "resolved", label: `Resolved (${resolvedMistakeQuestions.length})` },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={mistakeViewFilter === f.id}
                    onClick={() => setMistakeViewFilter(f.id)}
                    className={`px-3 py-1.5 min-h-[32px] rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      mistakeViewFilter === f.id
                        ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold border border-stone-200/90 dark:border-slate-700"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <label className="sr-only" htmlFor="mistake-week-select">
                Filter mistakes by module
              </label>
              <select
                id="mistake-week-select"
                value={mistakeWeekFilter === "all" ? "all" : String(mistakeWeekFilter)}
                onChange={(e) =>
                  setMistakeWeekFilter(e.target.value === "all" ? "all" : Number(e.target.value))
                }
                className="px-3 py-2 min-h-[38px] rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <option value="all">All Modules</option>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((w) => (
                  <option key={w} value={w}>
                    {WEEK_LABELS[w]}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              aria-pressed={mistakeRetestMode}
              onClick={() => {
                setMistakeRetestMode((prev) => !prev);
                setRetestSelections({});
              }}
              className={`px-4 py-2 min-h-[40px] rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer ${
                mistakeRetestMode
                  ? "bg-blue-800 dark:bg-blue-600 border-blue-800 dark:border-blue-500 text-white"
                  : "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white"
              }`}
            >
              {mistakeRetestMode ? "Exit Re-Test Drill" : "Start Re-Test Drill"}
            </button>
          </div>

          {mistakeRetestMode && displayedMistakeQuestions.length > 0 && (
            <div className="px-4 py-3 rounded-xl bg-blue-50/75 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-blue-950 dark:text-blue-200">
              Re-Test Drill active — select the correct option on any item below to automatically
              resolve and clear it from your active mistake queue.
            </div>
          )}

          {/* Mistake Cards */}
          {displayedMistakeQuestions.length === 0 ? (
            <div className="py-12 px-6 text-center bg-[#F7F5F0]/80 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-3">
              <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-100">
                {mistakeViewFilter === "active"
                  ? "No Active Mistakes Logged"
                  : mistakeViewFilter === "flagged"
                    ? "No Flagged Questions"
                    : "No Resolved Items Yet"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                Any question you miss in Practice or Mock Exams—or explicitly flag for review—appears
                here automatically so you can drill weak areas until resolved.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onChangeQuizMode("practice")}
                  className="px-4 py-2 min-h-[40px] border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-lg hover:bg-stone-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Open Practice Drills
                </button>
                <button
                  type="button"
                  onClick={() => onChangeQuizMode("exam")}
                  className="px-4 py-2 min-h-[40px] bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-white cursor-pointer"
                >
                  Take a Timed Mock Exam
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-stone-200/90 dark:divide-slate-800">
              {displayedMistakeQuestions.map((q) => {
                const entry = mistakeBank[q.id];
                const retestChoice = retestSelections[q.id];
                const isRetestAnswered = retestChoice !== undefined;
                const isRetestRight = isRetestAnswered && retestChoice === q.correctIndex;

                return (
                  <article key={q.id} className="py-7 first:pt-2 last:pb-0 space-y-4 max-w-[72ch]">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-semibold text-blue-800 dark:text-blue-400">
                          {q.weekTag}
                        </span>
                        <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                          ·
                        </span>
                        <span className={`font-medium ${DIFFICULTY_META[q.difficulty].toneClass}`}>
                          {DIFFICULTY_META[q.difficulty].label}
                        </span>
                        {entry?.missedCount > 0 && (
                          <span className="text-amber-700 dark:text-amber-400 font-mono tabular-nums">
                            · Missed {entry.missedCount}×
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onNavigateToWeek(q.weekId, "notes")}
                          className="text-blue-800 dark:text-blue-400 hover:underline font-medium cursor-pointer"
                        >
                          Open {formatClassShort(q.weekId)} Notes
                        </button>
                        <button
                          type="button"
                          aria-pressed={Boolean(entry?.flagged)}
                          onClick={() => onToggleFlag(q.id)}
                          className={`px-2.5 py-1.5 rounded-md border font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            entry?.flagged
                              ? "border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 font-semibold"
                              : "border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          {entry?.flagged ? "⚑ In Review Later" : "⚑ Review Later"}
                        </button>
                        {!entry?.resolved && entry?.missedCount > 0 && (
                          <button
                            type="button"
                            onClick={() => onResolveMistake(q.id)}
                            className="px-2.5 py-1.5 rounded-md border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-medium hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer"
                          >
                            ✓ Mark Resolved
                          </button>
                        )}
                      </div>
                    </div>

                    {entry?.reviewNote && (
                      <div className="px-3.5 py-2.5 rounded-lg bg-amber-50/75 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/70 text-xs text-amber-950 dark:text-amber-200">
                        <span className="font-semibold">⚑ Review Later Note:</span>{" "}
                        {entry.reviewNote}
                      </div>
                    )}

                    {q.title && (
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                        {q.title}
                      </h3>
                    )}
                    {q.scenario && (
                      <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/85 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-1">
                        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          Case Scenario
                        </div>
                        <p className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-[1.72]">
                          {q.scenario}
                        </p>
                      </div>
                    )}
                    {q.visual && <QuizVisualDiagram spec={q.visual} />}
                    <p className="text-[15.5px] font-semibold text-slate-950 dark:text-slate-100 leading-relaxed">
                      {q.question}
                    </p>

                    {mistakeRetestMode ? (
                      <div className="space-y-3">
                        {q.hint && (
                          <div className="space-y-2">
                            <button
                              type="button"
                              aria-expanded={Boolean(revealedHints[q.id])}
                              onClick={() => toggleHint(q.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer rounded"
                            >
                              {revealedHints[q.id] ? "Hide Strategic Hint" : "Show Strategic Hint"}
                            </button>
                            {revealedHints[q.id] && (
                              <div className="px-4 py-3 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl text-[13.5px] text-slate-700 dark:text-slate-300 leading-relaxed animate-fadeIn">
                                <span className="font-semibold text-slate-900 dark:text-slate-100">
                                  Strategic Hint:{" "}
                                </span>
                                {q.hint}
                              </div>
                            )}
                          </div>
                        )}
                        <div className="space-y-2.5">
                        {q.options.map((opt, optIdx) => {
                          const picked = retestChoice === optIdx;
                          const isRightOpt = optIdx === q.correctIndex;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => {
                                setRetestSelections((prev) => ({ ...prev, [q.id]: optIdx }));
                                if (optIdx === q.correctIndex) {
                                  onResolveMistake(q.id);
                                  onAnnouncement(
                                    "Question resolved and cleared from active mistakes."
                                  );
                                }
                              }}
                              className={`w-full min-h-[48px] text-left px-4 py-3.5 rounded-xl text-[14.5px] leading-relaxed border transition-colors flex items-start gap-3 cursor-pointer ${
                                picked
                                  ? isRightOpt
                                    ? "bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-600 text-emerald-950 dark:text-emerald-100 font-medium"
                                    : "bg-rose-50/90 dark:bg-rose-950/50 border-rose-400 dark:border-rose-600 text-rose-950 dark:text-rose-100 font-medium"
                                  : "bg-white dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#FAF8F4] dark:hover:bg-slate-800/60"
                              }`}
                            >
                              <span
                                className={`w-6 h-6 rounded-md border font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${
                                  picked
                                    ? isRightOpt
                                      ? "bg-emerald-700 dark:bg-emerald-500 border-emerald-700 dark:border-emerald-500 text-white"
                                      : "bg-rose-700 dark:bg-rose-500 border-rose-700 dark:border-rose-500 text-white"
                                    : "bg-[#F7F5F0] dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                                }`}
                              >
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                        </div>
                        {isRetestAnswered && (
                          <div className="px-5 py-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-200 space-y-1.5">
                            <div
                              className={`font-semibold ${
                                isRetestRight
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-700 dark:text-rose-400"
                              }`}
                            >
                              {isRetestRight
                                ? "✓ Resolved — Strategic Rationale"
                                : "✗ Try Again — Strategic Rationale"}
                            </div>
                            <p className="leading-[1.7] text-slate-700 dark:text-slate-300">
                              <AnnotatedProse
                                text={q.rationale}
                                onNavigateToWeek={(wId) => onNavigateToWeek(wId, "notes")}
                              />
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="px-5 py-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-2.5 text-xs">
                        {entry?.lastWrongIndex !== undefined &&
                          entry.lastWrongIndex !== q.correctIndex && (
                            <div className="text-rose-800 dark:text-rose-300">
                              <span className="font-semibold">Previous Miss:</span>{" "}
                              {String.fromCharCode(65 + entry.lastWrongIndex)}.{" "}
                              {q.options[entry.lastWrongIndex]}
                            </div>
                          )}
                        <div className="text-emerald-800 dark:text-emerald-300">
                          <span className="font-semibold">Correct Strategy:</span>{" "}
                          {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 leading-[1.7] pt-2.5 border-t border-stone-200/80 dark:border-slate-800">
                          <AnnotatedProse
                            text={q.rationale}
                            onNavigateToWeek={(wId) => onNavigateToWeek(wId, "notes")}
                          />
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 4: SPACED-REPETITION FLASHCARD STUDY DECK               */}
      {/* ============================================================ */}
      {quizMode === "flashcards" && (
        <FlashcardStudyDeck
          progress={effectiveFlashcardProgress}
          onUpdateProgress={handleFlashcardProgressUpdate}
          onNavigateToWeek={onNavigateToWeek}
          onAnnouncement={onAnnouncement}
        />
      )}

      {/* ============================================================ */}
      {/* MODE 5: PRINTABLE FORMULA CHEAT SHEET BUILDER                */}
      {/* ============================================================ */}
      {quizMode === "formulas" && (
        <FormulaCheatSheetBuilder onAnnouncement={onAnnouncement} />
      )}
    </div>
  );
};
