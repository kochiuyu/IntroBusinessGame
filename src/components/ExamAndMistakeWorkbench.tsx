import React, { useEffect, useMemo, useState } from "react";

export interface QuizQuestion {
  id: string;
  weekId: number;
  weekTag: string;
  title?: string;
  scenario?: string;
  question: string;
  options: string[];
  correctIndex: number;
  rationale: string;
}

export type QuizMode = "practice" | "exam" | "mistakes";

export interface MistakeEntry {
  questionId: string;
  missedCount: number;
  flagged: boolean;
  resolved: boolean;
  lastWrongIndex?: number;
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
  onResetPracticeAnswers: () => void;
  quizWeekFilter: number | "all";
  onChangeQuizWeekFilter: (filter: number | "all") => void;
  mistakeBank: Record<string, MistakeEntry>;
  onRecordMistake: (questionId: string, wrongIndex?: number, flagged?: boolean) => void;
  onToggleFlag: (questionId: string) => void;
  onResolveMistake: (questionId: string) => void;
  onClearMistakeBank: () => void;
  examHistory: ExamAttemptRecord[];
  onSaveExamAttempt: (attempt: ExamAttemptRecord) => void;
  onClearExamHistory: () => void;
  onNavigateToWeek: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  onAnnouncement: (message: string) => void;
}

type ExamScope = "all" | "phase1" | "phase2" | "phase3" | "weak";
type ExamStage = "setup" | "running" | "results";

const WEEK_LABELS: Record<number, string> = {
  1: "W1 · Dilemmas",
  2: "W2 · Sequential",
  3: "W3 · Nash Eq",
  4: "W4 · Mixed",
  5: "W5 · Commitment",
  6: "W6 · Repeated Games",
  7: "W7 · Auctions I",
  8: "W8 · Mechanisms",
  9: "W9 · Bargaining",
  10: "W10 · Asymmetric Info",
  11: "W11 · Synthesis",
};

const SCOPE_META: Record<ExamScope, { label: string; desc: string }> = {
  all: { label: "Full Course (W1–W11)", desc: "Comprehensive coverage across all modules and capstone synthesis." },
  phase1: { label: "Phase I · Map the Game (W1–W3)", desc: "Prisoner's Dilemma, sequential trees, and simultaneous Nash equilibrium." },
  phase2: { label: "Phase II · Shape Behavior (W4–W6)", desc: "Mixed strategies, credible commitments, and repeated cooperation." },
  phase3: { label: "Phase III & Synthesis (W7–W11)", desc: "Auctions, mechanism design, bargaining, signaling, and synthesis." },
  weak: { label: "Weak & Unresolved Priority", desc: "Targets active mistakes, flagged items, and your lowest-scoring modules." },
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
  onResetPracticeAnswers,
  quizWeekFilter,
  onChangeQuizWeekFilter,
  mistakeBank,
  onRecordMistake,
  onToggleFlag,
  onResolveMistake,
  onClearMistakeBank,
  examHistory,
  onSaveExamAttempt,
  onClearExamHistory,
  onNavigateToWeek,
  onAnnouncement,
}) => {
  // ---- Practice Stats ----
  const filteredPracticeQuestions = useMemo(() => {
    if (quizWeekFilter === "all") return questions;
    return questions.filter((q) => q.weekId === quizWeekFilter);
  }, [questions, quizWeekFilter]);

  const totalPracticeAnswered = Object.keys(practiceAnswers).length;
  const totalPracticeCorrect = useMemo(() => {
    return Object.entries(practiceAnswers).filter(([qId, ans]) => {
      const q = questions.find((item) => item.id === qId);
      return q && q.correctIndex === ans;
    }).length;
  }, [practiceAnswers, questions]);

  // ---- Weak Modules Diagnostic Across Practice + Exam History ----
  const moduleMastery = useMemo(() => {
    const stats: Record<number, { weekId: number; correct: number; total: number; activeMistakes: number }> = {};
    for (let w = 1; w <= 11; w++) {
      stats[w] = { weekId: w, correct: 0, total: 0, activeMistakes: 0 };
    }
    for (const q of questions) {
      const ans = practiceAnswers[q.id];
      if (ans !== undefined) {
        stats[q.weekId].total += 1;
        if (ans === q.correctIndex) stats[q.weekId].correct += 1;
      }
      const m = mistakeBank[q.id];
      if (m && !m.resolved) {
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

  // ---- Active & Resolved Mistakes ----
  const activeMistakeQuestions = useMemo(() => {
    return questions.filter((q) => {
      const entry = mistakeBank[q.id];
      return entry && !entry.resolved;
    });
  }, [questions, mistakeBank]);

  const resolvedMistakeQuestions = useMemo(() => {
    return questions.filter((q) => {
      const entry = mistakeBank[q.id];
      return entry && entry.resolved;
    });
  }, [questions, mistakeBank]);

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
  const [mistakeViewFilter, setMistakeViewFilter] = useState<"active" | "flagged" | "resolved">("active");
  const [mistakeWeekFilter, setMistakeWeekFilter] = useState<number | "all">("all");
  const [mistakeRetestMode, setMistakeRetestMode] = useState<boolean>(false);
  const [retestSelections, setRetestSelections] = useState<Record<string, number>>({});

  // Determine candidate pool for Mock Exam Scope
  const scopedPool = useMemo(() => {
    if (examScope === "phase1") return questions.filter((q) => q.weekId >= 1 && q.weekId <= 3);
    if (examScope === "phase2") return questions.filter((q) => q.weekId >= 4 && q.weekId <= 6);
    if (examScope === "phase3") return questions.filter((q) => q.weekId >= 7 && q.weekId <= 11);
    if (examScope === "weak") {
      const weakWeekIds = new Set(
        moduleMastery.filter((m) => m.activeMistakes > 0 || (m.accuracy !== null && m.accuracy < 75)).map((m) => m.weekId)
      );
      const priority = questions.filter((q) => (mistakeBank[q.id] && !mistakeBank[q.id].resolved) || weakWeekIds.has(q.weekId));
      return priority.length >= 5 ? priority : questions;
    }
    return questions;
  }, [examScope, questions, mistakeBank, moduleMastery]);

  const startMockExam = () => {
    const shuffled = shuffleArray(scopedPool);
    const targetCount = examCountOption === "all" ? shuffled.length : Math.min(examCountOption, shuffled.length);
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
    if (quizMode === "exam" && examStage === "running" && examTimeMinutes > 0 && secondsLeft === 0 && secondsElapsed > 0) {
      finalizeExam("expired");
    }
  }, [secondsLeft, secondsElapsed, quizMode, examStage, examTimeMinutes]);

  const currentExamQuestion = examQuestions[examIndex];
  const examAnsweredCount = Object.keys(examAnswers).length;
  const examFlaggedCount = Object.values(examFlagged).filter(Boolean).length;

  // Filtered questions for Mistake Review
  const displayedMistakeQuestions = useMemo(() => {
    return questions.filter((q) => {
      const entry = mistakeBank[q.id];
      if (!entry) return false;
      if (mistakeWeekFilter !== "all" && q.weekId !== mistakeWeekFilter) return false;
      if (mistakeRetestMode && retestSelections[q.id] !== undefined) return true;
      if (mistakeViewFilter === "active") return !entry.resolved;
      if (mistakeViewFilter === "flagged") return entry.flagged;
      if (mistakeViewFilter === "resolved") return entry.resolved;
      return true;
    });
  }, [questions, mistakeBank, mistakeViewFilter, mistakeWeekFilter, mistakeRetestMode, retestSelections]);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-8 lg:p-10 space-y-8 animate-fadeIn">
      {/* Header + Mode Segmented Switcher */}
      <div className="space-y-5 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Modules 1–10 &amp; Capstone Synthesis · {questions.length} Scenarios
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50 text-balance">
              Quizzes, Timed Mock Exams &amp; Mistake Review
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Practice by module with instant rationales, run timed closed-book mock exams, or target weak concepts in your local mistake bank.
            </p>
          </div>

          <div className="shrink-0 sm:text-right space-y-1" aria-live="polite">
            <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">Practice Accuracy</div>
            <div className="text-lg font-bold text-slate-900 dark:text-slate-50 font-mono tabular-nums">
              <span className="text-emerald-800 dark:text-emerald-400">{totalPracticeCorrect}</span> / {totalPracticeAnswered}{" "}
              <span className="text-xs font-normal text-slate-600 dark:text-slate-400">({questions.length} total)</span>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              Active Mistake Queue:{" "}
              <span className={activeMistakeQuestions.length > 0 ? "text-amber-800 dark:text-amber-400 font-semibold" : "text-emerald-800 dark:text-emerald-400 font-semibold"}>
                {activeMistakeQuestions.length}
              </span>
            </div>
          </div>
        </div>

        {/* 3-Mode Tablist */}
        <div
          role="tablist"
          aria-label="Quiz and exam study mode"
          onKeyDown={(e) => {
            const modes: QuizMode[] = ["practice", "exam", "mistakes"];
            const idx = modes.indexOf(quizMode);
            if (e.key === "ArrowRight") {
              e.preventDefault();
              onChangeQuizMode(modes[(idx + 1) % modes.length]);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              onChangeQuizMode(modes[(idx - 1 + modes.length) % modes.length]);
            }
          }}
          className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 rounded-lg w-fit max-w-full overflow-x-auto text-xs font-medium"
        >
          <button
            type="button"
            role="tab"
            aria-selected={quizMode === "practice"}
            onClick={() => onChangeQuizMode("practice")}
            className={`px-3.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              quizMode === "practice"
                ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            Practice &amp; Drills
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={quizMode === "exam"}
            onClick={() => onChangeQuizMode("exam")}
            className={`px-3.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              quizMode === "exam"
                ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            Timed Mock Exam
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={quizMode === "mistakes"}
            onClick={() => onChangeQuizMode("mistakes")}
            className={`px-3.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              quizMode === "mistakes"
                ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            Mistake Review ({activeMistakeQuestions.length})
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MODE 1: PRACTICE & DRILLS (INSTANT FEEDBACK)                 */}
      {/* ============================================================ */}
      {quizMode === "practice" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Filter quiz questions by module" className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              <button
                type="button"
                aria-pressed={quizWeekFilter === "all"}
                onClick={() => onChangeQuizWeekFilter("all")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors shrink-0 whitespace-nowrap ${
                  quizWeekFilter === "all"
                    ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                    : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                All ({questions.length})
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((wId) => {
                const count = questions.filter((q) => q.weekId === wId).length;
                return (
                  <button
                    type="button"
                    aria-pressed={quizWeekFilter === wId}
                    key={wId}
                    onClick={() => onChangeQuizWeekFilter(wId)}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-colors shrink-0 whitespace-nowrap ${
                      quizWeekFilter === wId
                        ? "bg-blue-800 dark:bg-blue-600 text-white font-semibold"
                        : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {WEEK_LABELS[wId]} ({count})
                  </button>
                );
              })}
            </div>

            {totalPracticeAnswered > 0 && (
              <button
                type="button"
                onClick={onResetPracticeAnswers}
                className="text-xs text-rose-700 dark:text-rose-400 hover:text-rose-900 dark:hover:text-rose-300 font-medium underline shrink-0"
              >
                Reset Practice Answers
              </button>
            )}
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredPracticeQuestions.map((q, idx) => {
              const selected = practiceAnswers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = isAnswered && selected === q.correctIndex;
              const isFlagged = Boolean(mistakeBank[q.id]?.flagged);

              return (
                <article key={q.id} className="py-7 first:pt-2 last:pb-0 space-y-4 max-w-3xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">
                      Question {idx + 1} · {q.weekTag}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-pressed={isFlagged}
                        onClick={() => onToggleFlag(q.id)}
                        className={`px-2 py-1 rounded border text-xs font-medium transition-colors ${
                          isFlagged
                            ? "bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300"
                            : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
                        }`}
                      >
                        {isFlagged ? "⚑ Flagged" : "Flag for Review"}
                      </button>
                      {isAnswered && (
                        <span className={`font-semibold ${isCorrect ? "text-emerald-800 dark:text-emerald-400" : "text-rose-800 dark:text-rose-400"}`}>
                          {isCorrect ? "✓ Correct" : "✗ Logged to Mistakes"}
                        </span>
                      )}
                    </div>
                  </div>

                  {q.title && <h3 className="font-serif text-base font-semibold text-slate-900 dark:text-slate-50 leading-snug">{q.title}</h3>}

                  {q.scenario && (
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-4">
                      {q.scenario}
                    </p>
                  )}

                  <p className="text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">{q.question}</p>

                  <div className="space-y-2" role="radiogroup" aria-label={q.title || `Question ${idx + 1}`}>
                    {q.options.map((opt, optIdx) => (
                      <button
                        type="button"
                        role="radio"
                        aria-checked={selected === optIdx}
                        key={optIdx}
                        onClick={() => {
                          onUpdatePracticeAnswer(q.id, optIdx);
                          if (optIdx !== q.correctIndex) {
                            onRecordMistake(q.id, optIdx, isFlagged);
                          }
                        }}
                        className={`w-full text-left p-3.5 rounded-lg text-sm border transition-colors flex items-start justify-between gap-3 ${
                          selected === optIdx
                            ? optIdx === q.correctIndex
                              ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-600 text-emerald-950 dark:text-emerald-200 font-medium"
                              : "bg-rose-50 dark:bg-rose-950/50 border-rose-400 dark:border-rose-600 text-rose-950 dark:text-rose-200 font-medium"
                            : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-slate-600 dark:text-slate-400 shrink-0 mt-0.5 font-semibold">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </div>
                        {selected === optIdx && (
                          <span className="font-mono text-xs font-bold shrink-0">
                            {optIdx === q.correctIndex ? "✓" : "✗"}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {isAnswered && (
                    <div role="status" aria-live="polite" className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-800 dark:text-slate-200 space-y-1 animate-fadeIn">
                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">Strategic Rationale</div>
                      <p className="leading-relaxed">{q.rationale}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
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
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">1. Choose Coverage Scope</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(Object.keys(SCOPE_META) as ExamScope[]).map((scopeKey) => {
                        const active = examScope === scopeKey;
                        return (
                          <button
                            key={scopeKey}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setExamScope(scopeKey)}
                            className={`p-3.5 rounded-lg border text-left transition-colors space-y-1 ${
                              active
                                ? "bg-blue-50/70 dark:bg-blue-950/50 border-blue-400 dark:border-blue-600 text-slate-900 dark:text-slate-50"
                                : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{SCOPE_META[scopeKey].label}</div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{SCOPE_META[scopeKey].desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100">2. Number of Questions</div>
                      <div className="flex flex-wrap gap-2">
                        {([10, 20, "all"] as const).map((cnt) => (
                          <button
                            key={String(cnt)}
                            type="button"
                            aria-pressed={examCountOption === cnt}
                            onClick={() => setExamCountOption(cnt)}
                            className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors ${
                              examCountOption === cnt
                                ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950 font-semibold"
                                : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                            }`}
                          >
                            {cnt === "all" ? `All (${scopedPool.length})` : `${cnt} Questions`}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100">3. Time Limit</div>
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
                            className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                              examTimeMinutes === opt.mins
                                ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950 font-semibold"
                                : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Launch Summary Card */}
                <div className="lg:col-span-5 p-5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-4">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Closed-Book Exam Simulation</h2>
                  <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <li>• Answers remain ungraded until final submission or clock expiration.</li>
                    <li>• Flag uncertain cases to revisit via the question navigator palette.</li>
                    <li>• Post-exam report computes per-week mastery and logs misses to your Mistake Bank.</li>
                  </ul>
                  <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs space-y-1 font-mono tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400 font-sans">Selected Scope:</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">{SCOPE_META[examScope].label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400 font-sans">Question Set:</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {examCountOption === "all" ? scopedPool.length : Math.min(examCountOption, scopedPool.length)} items
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400 font-sans">Clock:</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {examTimeMinutes > 0 ? `${examTimeMinutes}:00 countdown` : "Untimed"}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={startMockExam}
                    className="w-full py-2.5 px-4 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors"
                  >
                    Start Mock Exam
                  </button>
                </div>
              </div>

              {/* Recent Attempts Ledger */}
              {examHistory.length > 0 && (
                <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Recent Mock Exam History</h3>
                    <button
                      type="button"
                      onClick={onClearExamHistory}
                      className="text-xs text-rose-700 dark:text-rose-400 hover:text-rose-900 dark:hover:text-rose-300 font-medium underline"
                    >
                      Clear History
                    </button>
                  </div>
                  <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                          <th className="p-3">Date</th>
                          <th className="p-3">Scope</th>
                          <th className="p-3 text-right font-mono">Score</th>
                          <th className="p-3 text-right font-mono">Accuracy</th>
                          <th className="p-3 text-right font-mono">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 tabular-nums">
                        {examHistory.slice(0, 8).map((att) => {
                          const pct = Math.round((att.correctCount / att.totalQuestions) * 100);
                          return (
                            <tr key={att.id}>
                              <td className="p-3 text-slate-700 dark:text-slate-300">
                                {new Date(att.timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                              </td>
                              <td className="p-3 font-medium text-slate-900 dark:text-slate-100">{att.scopeLabel}</td>
                              <td className="p-3 text-right font-mono text-slate-900 dark:text-slate-100">
                                {att.correctCount}/{att.totalQuestions}
                              </td>
                              <td className={`p-3 text-right font-mono font-semibold ${pct >= 80 ? "text-emerald-800 dark:text-emerald-400" : pct >= 60 ? "text-slate-900 dark:text-slate-100" : "text-amber-800 dark:text-amber-400"}`}>
                                {pct}%
                              </td>
                              <td className="p-3 text-right font-mono text-slate-600 dark:text-slate-400">{formatClock(att.durationSeconds)}</td>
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

          {/* STAGE B: RUNNING EXAM */}
          {examStage === "running" && currentExamQuestion && (
            <div className="space-y-6">
              {/* Top Exam Control Strip */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <div className="font-mono tabular-nums">
                    <span className="text-slate-600 dark:text-slate-400 mr-1.5">{examTimeMinutes > 0 ? "Time Left:" : "Elapsed:"}</span>
                    <span
                      className={`text-sm font-bold ${
                        examTimeMinutes > 0 && secondsLeft <= 300 ? "text-amber-800 dark:text-amber-400" : "text-slate-900 dark:text-slate-100"
                      }`}
                    >
                      {examTimeMinutes > 0 && secondsLeft <= 300 ? "▲ " : ""}
                      {examTimeMinutes > 0 ? formatClock(secondsLeft) : formatClock(secondsElapsed)}
                    </span>
                  </div>
                  <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
                  <div className="text-slate-700 dark:text-slate-300 tabular-nums font-medium">
                    Answered: <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{examAnsweredCount}/{examQuestions.length}</span>
                  </div>
                  <div className="text-slate-700 dark:text-slate-300 tabular-nums font-medium">
                    Flagged: <span className="font-mono font-bold text-amber-800 dark:text-amber-400">{examFlaggedCount}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExamPaused((prev) => !prev)}
                    className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-lg transition-colors"
                  >
                    {examPaused ? "Resume Clock" : "Pause"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (examAnsweredCount < examQuestions.length) {
                        setConfirmSubmitOpen(true);
                      } else {
                        finalizeExam("submitted");
                      }
                    }}
                    className="px-3.5 py-1.5 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors"
                  >
                    Submit &amp; Grade
                  </button>
                </div>
              </div>

              {/* Inline Unanswered Submit Confirmation */}
              {confirmSubmitOpen && (
                <div role="alertdialog" aria-label="Confirm exam submission" className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-amber-950 dark:text-amber-200 font-medium">
                    You have {examQuestions.length - examAnsweredCount} unanswered question(s). Unanswered items will be scored incorrect and added to your Mistake Bank.
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setConfirmSubmitOpen(false)}
                      className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      Continue Exam
                    </button>
                    <button
                      type="button"
                      onClick={() => finalizeExam("submitted")}
                      className="px-3 py-1.5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-lg font-semibold hover:bg-slate-800 dark:hover:bg-white"
                    >
                      Submit Anyway
                    </button>
                  </div>
                </div>
              )}

              {/* Question Navigator Grid */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">Question Palette</div>
                <div className="flex flex-wrap gap-1.5" role="navigation" aria-label="Exam question navigator">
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
                        className={`min-w-[36px] h-9 px-2 rounded-lg text-xs font-mono font-semibold border transition-colors flex items-center justify-center gap-0.5 ${
                          isCurrent
                            ? "ring-2 ring-blue-700 dark:ring-blue-400 border-blue-700 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-blue-200"
                            : isFlag
                              ? "bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-700 text-amber-950 dark:text-amber-300"
                              : isAnswered
                                ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950"
                                : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                        }`}
                      >
                        {idx + 1}
                        {isFlag && <span aria-hidden="true">⚑</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Exam Question Card (Hidden if Paused) */}
              {examPaused ? (
                <div className="py-16 text-center bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Exam Timer Paused</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Questions are hidden while paused to preserve timed test integrity.</p>
                  <button
                    type="button"
                    onClick={() => setExamPaused(false)}
                    className="px-4 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-white"
                  >
                    Resume Exam
                  </button>
                </div>
              ) : (
                <article className="space-y-4 max-w-3xl pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-blue-800 dark:text-blue-400">
                      Question {examIndex + 1} of {examQuestions.length} · Week {currentExamQuestion.weekId}
                    </span>
                    <button
                      type="button"
                      aria-pressed={Boolean(examFlagged[currentExamQuestion.id])}
                      onClick={() =>
                        setExamFlagged((prev) => ({
                          ...prev,
                          [currentExamQuestion.id]: !prev[currentExamQuestion.id],
                        }))
                      }
                      className={`px-2.5 py-1 rounded border text-xs font-medium transition-colors ${
                        examFlagged[currentExamQuestion.id]
                          ? "bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-700 text-amber-950 dark:text-amber-300 font-semibold"
                          : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      {examFlagged[currentExamQuestion.id] ? "⚑ Flagged for Review" : "Flag for Review"}
                    </button>
                  </div>

                  {currentExamQuestion.title && (
                    <h3 className="font-serif text-base font-semibold text-slate-900 dark:text-slate-50 leading-snug">{currentExamQuestion.title}</h3>
                  )}

                  {currentExamQuestion.scenario && (
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-4">
                      {currentExamQuestion.scenario}
                    </p>
                  )}

                  <p className="text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">{currentExamQuestion.question}</p>

                  <div className="space-y-2" role="radiogroup" aria-label={`Exam question ${examIndex + 1}`}>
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
                          className={`w-full text-left p-3.5 rounded-lg text-sm border transition-colors flex items-start gap-2.5 ${
                            chosen
                              ? "bg-blue-50 dark:bg-blue-950/60 border-blue-600 dark:border-blue-500 text-slate-950 dark:text-blue-100 font-medium"
                              : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                          }`}
                        >
                          <span className="font-mono text-xs text-slate-600 dark:text-slate-400 shrink-0 mt-0.5 font-semibold">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Prev / Next Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                    <button
                      type="button"
                      disabled={examIndex === 0}
                      onClick={() => setExamIndex((i) => Math.max(0, i - 1))}
                      className="px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none"
                    >
                      ← Previous
                    </button>
                    {examIndex < examQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setExamIndex((i) => Math.min(examQuestions.length - 1, i + 1))}
                        className="px-4 py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 rounded-lg text-xs font-semibold"
                      >
                        Next Question →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => finalizeExam("submitted")}
                        className="px-4 py-2 bg-blue-800 dark:bg-blue-600 hover:bg-blue-900 dark:hover:bg-blue-500 text-white rounded-lg text-xs font-semibold"
                      >
                        Finish &amp; Grade Exam
                      </button>
                    )}
                  </div>
                </article>
              )}
            </div>
          )}

          {/* STAGE C: RESULTS & WEAK-AREA DIAGNOSTIC */}
          {examStage === "results" && lastCompletedRecord && (
            <div className="space-y-8 animate-fadeIn">
              {/* Score Hero Summary */}
              <div className="p-5 sm:p-6 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-blue-800 dark:text-blue-400">{lastCompletedRecord.scopeLabel}</div>
                  <h2 className="font-serif text-xl font-semibold text-slate-900 dark:text-slate-50 tabular-nums">
                    Final Score: {lastCompletedRecord.correctCount} / {lastCompletedRecord.totalQuestions} (
                    {Math.round((lastCompletedRecord.correctCount / lastCompletedRecord.totalQuestions) * 100)}%)
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                    Time Taken: {formatClock(lastCompletedRecord.durationSeconds)} · Missed items added to Mistake Review
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {lastCompletedRecord.correctCount < lastCompletedRecord.totalQuestions && (
                    <button
                      type="button"
                      onClick={() => {
                        setMistakeRetestMode(true);
                        onChangeQuizMode("mistakes");
                      }}
                      className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg transition-colors"
                    >
                      Re-Test Missed Items
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setExamStage("setup")}
                    className="px-3.5 py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors"
                  >
                    New Mock Exam
                  </button>
                </div>
              </div>

              {/* Module Breakdown */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Module Mastery Breakdown (Weakest First)</h3>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                        <th className="p-3">Module</th>
                        <th className="p-3 text-right font-mono">Score</th>
                        <th className="p-3 text-right font-mono">Accuracy</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Study Remediation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                      {[...lastCompletedRecord.weekBreakdown]
                        .sort((a, b) => a.correct / a.total - b.correct / b.total)
                        .map((wb) => {
                          const pct = Math.round((wb.correct / wb.total) * 100);
                          return (
                            <tr key={wb.weekId}>
                              <td className="p-3 font-semibold text-slate-900 dark:text-slate-100">{WEEK_LABELS[wb.weekId]}</td>
                              <td className="p-3 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200">
                                {wb.correct}/{wb.total}
                              </td>
                              <td className="p-3 text-right font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{pct}%</td>
                              <td className="p-3 font-medium">
                                {pct >= 80 ? (
                                  <span className="text-emerald-800 dark:text-emerald-400">✓ Strong</span>
                                ) : pct >= 50 ? (
                                  <span className="text-slate-700 dark:text-slate-300">● Review</span>
                                ) : (
                                  <span className="text-amber-800 dark:text-amber-400 font-semibold">▲ Priority Weak Area</span>
                                )}
                              </td>
                              <td className="p-3 text-right whitespace-nowrap space-x-3">
                                <button
                                  type="button"
                                  onClick={() => onNavigateToWeek(wb.weekId, "notes")}
                                  className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 font-medium underline"
                                >
                                  Notes
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onNavigateToWeek(wb.weekId, "simulator")}
                                  className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 font-medium underline"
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
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Detailed Question Review</h3>
                  <div className="flex items-center gap-1.5 text-xs">
                    {(
                      [
                        { id: "all", label: `All (${examQuestions.length})` },
                        {
                          id: "incorrect",
                          label: `Missed (${examQuestions.filter((q) => examAnswers[q.id] !== q.correctIndex).length})`,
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
                        className={`px-3 py-1 rounded-lg font-medium border ${
                          examResultFilter === f.id
                            ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950"
                            : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl px-5">
                  {examQuestions
                    .filter((q) => {
                      if (examResultFilter === "incorrect") return examAnswers[q.id] !== q.correctIndex;
                      if (examResultFilter === "flagged") return Boolean(examFlagged[q.id]);
                      return true;
                    })
                    .map((q, idx) => {
                      const picked = examAnswers[q.id];
                      const correct = picked === q.correctIndex;
                      return (
                        <div key={q.id} className="py-5 space-y-2.5 max-w-3xl">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-medium text-slate-600 dark:text-slate-400">
                              Item {idx + 1} · {q.weekTag}
                            </span>
                            <span className={`font-semibold ${correct ? "text-emerald-800 dark:text-emerald-400" : "text-rose-800 dark:text-rose-400"}`}>
                              {correct ? "✓ Correct" : picked === undefined ? "✗ Unanswered" : "✗ Incorrect"}
                            </span>
                          </div>
                          {q.title && <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{q.title}</div>}
                          <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">{q.question}</p>
                          <div className="text-xs space-y-1">
                            {picked !== undefined && !correct && (
                              <div className="text-rose-900 dark:text-rose-300">
                                <span className="font-semibold">Your Answer:</span> {String.fromCharCode(65 + picked)}. {q.options[picked]}
                              </div>
                            )}
                            <div className="text-emerald-900 dark:text-emerald-300">
                              <span className="font-semibold">Correct Answer:</span> {String.fromCharCode(65 + q.correctIndex)}.{" "}
                              {q.options[q.correctIndex]}
                            </div>
                          </div>
                          <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                            <span className="font-semibold text-slate-900 dark:text-slate-100">Rationale: </span>
                            {q.rationale}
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
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Cumulative Module Accuracy &amp; Weak-Area Radar</h2>
              {Object.keys(mistakeBank).length > 0 && (
                <button
                  type="button"
                  onClick={onClearMistakeBank}
                  className="text-xs text-rose-700 dark:text-rose-400 hover:text-rose-900 dark:hover:text-rose-300 font-medium underline"
                >
                  Clear Mistake Bank
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {moduleMastery.slice(0, 6).map((m) => (
                <div key={m.weekId} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-slate-100">W{m.weekId}</span>
                    <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {m.accuracy !== null ? `${m.accuracy}%` : "—"}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                    {m.activeMistakes > 0 ? (
                      <span className="text-amber-800 dark:text-amber-400 font-semibold">{m.activeMistakes} open</span>
                    ) : (
                      <span>{m.total > 0 ? "All clear" : "Not tested"}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigateToWeek(m.weekId, "notes")}
                    className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 underline"
                  >
                    Review Notes
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Mistake Queue Filters & Re-Test Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {(
                [
                  { id: "active", label: `Active Queue (${activeMistakeQuestions.length})` },
                  {
                    id: "flagged",
                    label: `Flagged (${questions.filter((q) => mistakeBank[q.id]?.flagged).length})`,
                  },
                  { id: "resolved", label: `Resolved (${resolvedMistakeQuestions.length})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={mistakeViewFilter === f.id}
                  onClick={() => setMistakeViewFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg font-medium border transition-colors ${
                    mistakeViewFilter === f.id
                      ? "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950 font-semibold"
                      : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {f.label}
                </button>
              ))}

              <label className="sr-only" htmlFor="mistake-week-select">
                Filter mistakes by module
              </label>
              <select
                id="mistake-week-select"
                value={mistakeWeekFilter === "all" ? "all" : String(mistakeWeekFilter)}
                onChange={(e) => setMistakeWeekFilter(e.target.value === "all" ? "all" : Number(e.target.value))}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-200"
              >
                <option value="all">All Modules</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((w) => (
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
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                mistakeRetestMode
                  ? "bg-blue-800 dark:bg-blue-600 border-blue-800 dark:border-blue-500 text-white"
                  : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              {mistakeRetestMode ? "Exit Re-Test Drill" : "Start Re-Test Drill"}
            </button>
          </div>

          {/* Mistake Cards */}
          {displayedMistakeQuestions.length === 0 ? (
            <div className="py-12 text-center bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {mistakeViewFilter === "active"
                  ? "No Active Mistakes Logged"
                  : mistakeViewFilter === "flagged"
                    ? "No Flagged Questions"
                    : "No Resolved Items Yet"}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                Any question you miss in Practice or Mock Exams—or explicitly flag for review—appears here automatically so you can drill weak areas until resolved.
              </p>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onChangeQuizMode("exam")}
                  className="px-3.5 py-1.5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-white"
                >
                  Take a Timed Mock Exam
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {displayedMistakeQuestions.map((q) => {
                const entry = mistakeBank[q.id];
                const retestChoice = retestSelections[q.id];
                const isRetestAnswered = retestChoice !== undefined;
                const isRetestRight = isRetestAnswered && retestChoice === q.correctIndex;

                return (
                  <article key={q.id} className="py-6 first:pt-2 last:pb-0 space-y-3.5 max-w-3xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{q.weekTag}</span>
                        {entry?.missedCount > 0 && (
                          <span className="text-amber-800 dark:text-amber-400 font-mono tabular-nums">
                            (Missed {entry.missedCount}×)
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onNavigateToWeek(q.weekId, "notes")}
                          className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 font-medium underline"
                        >
                          Open W{q.weekId} Notes
                        </button>
                        {!entry?.resolved && (
                          <button
                            type="button"
                            onClick={() => onResolveMistake(q.id)}
                            className="px-2.5 py-1 rounded border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-medium hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
                          >
                            ✓ Mark Resolved
                          </button>
                        )}
                      </div>
                    </div>

                    {q.title && <h3 className="font-serif text-base font-semibold text-slate-900 dark:text-slate-50">{q.title}</h3>}
                    {q.scenario && (
                      <p className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-3.5 leading-relaxed">
                        {q.scenario}
                      </p>
                    )}
                    <p className="text-[15px] font-semibold text-slate-900 dark:text-slate-100">{q.question}</p>

                    {mistakeRetestMode ? (
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              setRetestSelections((prev) => ({ ...prev, [q.id]: optIdx }));
                              if (optIdx === q.correctIndex) {
                                onResolveMistake(q.id);
                                onAnnouncement(`Question resolved and cleared from active mistakes.`);
                              }
                            }}
                            className={`w-full text-left p-3 rounded-lg text-sm border transition-colors flex items-start gap-2.5 ${
                              retestChoice === optIdx
                                ? optIdx === q.correctIndex
                                  ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-600 text-emerald-950 dark:text-emerald-200 font-medium"
                                  : "bg-rose-50 dark:bg-rose-950/50 border-rose-400 dark:border-rose-600 text-rose-950 dark:text-rose-200 font-medium"
                                : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                            }`}
                          >
                            <span className="font-mono text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-semibold">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        ))}
                        {isRetestAnswered && (
                          <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200 space-y-1">
                            <div className={`font-semibold ${isRetestRight ? "text-emerald-800 dark:text-emerald-400" : "text-rose-800 dark:text-rose-400"}`}>
                              {isRetestRight ? "✓ Resolved — Strategic Rationale:" : "✗ Try Again — Rationale:"}
                            </div>
                            <p className="leading-relaxed">{q.rationale}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg space-y-2 text-xs">
                        {entry?.lastWrongIndex !== undefined && entry.lastWrongIndex !== q.correctIndex && (
                          <div className="text-rose-900 dark:text-rose-300">
                            <span className="font-semibold">Previous Miss:</span>{" "}
                            {String.fromCharCode(65 + entry.lastWrongIndex)}. {q.options[entry.lastWrongIndex]}
                          </div>
                        )}
                        <div className="text-emerald-900 dark:text-emerald-300">
                          <span className="font-semibold">Correct Strategy:</span>{" "}
                          {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed pt-1 border-t border-slate-200 dark:border-slate-800">{q.rationale}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
