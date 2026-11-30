import React, { lazy, useState, useEffect, useMemo, useRef } from "react";
import {
  formatClassLabel,
  formatClassShort,
  getClassNumber,
} from "./utils/classLabeling";
import type { SearchDestination } from "./components/GlobalSearchModal";
import type {
  QuizMode,
  MistakeEntry,
  ExamAttemptRecord,
} from "./components/ExamAndMistakeWorkbench";
import { MathTex } from "./components/MathTex";
import { OverviewRoadmapView } from "./components/OverviewRoadmapView";
import {
  computeStrategicRadarProfile,
  evaluateAllLeaderboardBadges,
  type BadgeHistoryRecord,
  type EvaluatedCompetencyBadge,
} from "./data/competencyBadges";
import {
  SidebarCompetencyPanel,
  BadgeUnlockToast,
} from "./components/SidebarCompetencyPanel";
import { QUIZ_QUESTIONS } from "./data/quizQuestions";
import type { TikzExportPayload } from "./utils/tikzExport";
import {
  SidebarThemeToggle,
  type ResolvedTheme,
  type ThemePreference,
} from "./components/SidebarThemeToggle";
import { LazyChunkBoundary } from "./components/LazyChunkBoundary";
import {
  buildProgressBackupEnvelope,
  downloadProgressBackup,
  mergeProgressSnapshots,
  readAuxiliaryLocalProgress,
  summarizeProgressSnapshot,
  writeAuxiliaryLocalProgress,
  type ProgressBackupEnvelope,
  type ProgressSnapshotData,
} from "./utils/progressBackup";
import type { ProgressRestoreMode } from "./components/ProgressBackupModal";
import { PWAInstallButton, OfflineIndicator } from "./components/PWAInstallControls";
import { ReadingErgonomicsControl } from "./components/ReadingErgonomicsControl";
import { KeyboardShortcutsModal } from "./components/KeyboardShortcutsModal";
import {
  applyReadingPreferencesToDom,
  DEFAULT_READING_PREFERENCES,
  readFlashcardProgress,
  readReadingPreferences,
  writeFlashcardProgress,
  writeReadingPreferences,
  type FlashcardProgressRecord,
  type ReadingPreferences,
} from "./utils/studyToolsStorage";
import {
  GlossaryDictionaryProvider,
  useGlossaryDictionary,
} from "./contexts/GlossaryDictionaryContext";
import { GlossaryDictionaryOverlay } from "./components/GlossaryDictionaryOverlay";

// Deferred view, simulator, and modal chunks — keeps initial GitHub Pages Overview fast
const LectureNotesView = lazy(() =>
  import("./components/LectureNotesView").then((m) => ({ default: m.LectureNotesView }))
);
const GameTreeDiagram = lazy(() =>
  import("./components/GameTreeDiagram").then((m) => ({ default: m.GameTreeDiagram }))
);
const DominanceSolvableMatrix = lazy(() =>
  import("./components/DominanceSolvableMatrix").then((m) => ({ default: m.DominanceSolvableMatrix }))
);
const CommitmentGameTree = lazy(() =>
  import("./components/CommitmentGameTree").then((m) => ({ default: m.CommitmentGameTree }))
);
const MixedStrategyVisualizer = lazy(() =>
  import("./components/MixedStrategyVisualizer").then((m) => ({ default: m.MixedStrategyVisualizer }))
);
const RepeatedGameSimulator = lazy(() =>
  import("./components/RepeatedGameSimulator").then((m) => ({ default: m.RepeatedGameSimulator }))
);
const AuctionSimulator = lazy(() =>
  import("./components/AuctionSimulator").then((m) => ({ default: m.AuctionSimulator }))
);
const MechanismDesignSimulator = lazy(() =>
  import("./components/MechanismDesignSimulator").then((m) => ({ default: m.MechanismDesignSimulator }))
);
const BargainingSimulator = lazy(() =>
  import("./components/BargainingSimulator").then((m) => ({ default: m.BargainingSimulator }))
);
const AsymmetricInfoSimulator = lazy(() =>
  import("./components/AsymmetricInfoSimulator").then((m) => ({ default: m.AsymmetricInfoSimulator }))
);
const CourseSynthesisWorkbench = lazy(() =>
  import("./components/CourseSynthesisWorkbench").then((m) => ({ default: m.CourseSynthesisWorkbench }))
);
const OligopolySimulator = lazy(() =>
  import("./components/OligopolySimulator").then((m) => ({ default: m.OligopolySimulator }))
);
const PayoffMatrixSolver = lazy(() =>
  import("./components/PayoffMatrixSolver").then((m) => ({ default: m.PayoffMatrixSolver }))
);
const GameTikzStudio = lazy(() =>
  import("./components/GameTikzStudio").then((m) => ({ default: m.GameTikzStudio }))
);
const ExamAndMistakeWorkbench = lazy(() =>
  import("./components/ExamAndMistakeWorkbench").then((m) => ({ default: m.ExamAndMistakeWorkbench }))
);
const GlobalSearchModal = lazy(() =>
  import("./components/GlobalSearchModal").then((m) => ({ default: m.GlobalSearchModal }))
);
const PresenterModeModal = lazy(() =>
  import("./components/PresenterModeModal").then((m) => ({ default: m.PresenterModeModal }))
);
const ProgressBackupModal = lazy(() =>
  import("./components/ProgressBackupModal").then((m) => ({ default: m.ProgressBackupModal }))
);
const AppendixVisuals = lazy(() =>
  import("./components/AppendixVisuals").then((m) => ({ default: m.AppendixVisuals }))
);

const SidebarGlossaryTrigger: React.FC<{ onBeforeOpen?: () => void }> = ({ onBeforeOpen }) => {
  const glossary = useGlossaryDictionary();
  if (!glossary) return null;
  return (
    <button
      type="button"
      onClick={() => {
        onBeforeOpen?.();
        glossary.openDictionary();
      }}
      className="w-full px-3 py-2 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 hover:border-blue-300 dark:hover:border-blue-700/80 text-left text-xs text-slate-700 dark:text-slate-200 flex items-center justify-between gap-2 transition-colors cursor-pointer"
      aria-label="Open interactive glossary and term dictionary (G)"
      aria-haspopup="dialog"
    >
      <span className="flex items-center gap-2 truncate">
        <svg
          className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          <path d="M8 7h6" />
          <path d="M8 11h8" />
        </svg>
        <span className="truncate font-medium">Term Dictionary</span>
      </span>
      <kbd className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400 bg-stone-100 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 px-1.5 py-0.5 rounded shrink-0">
        G
      </kbd>
    </button>
  );
};

const GlossaryKeyboardBridge: React.FC<{ disabled: boolean }> = ({ disabled }) => {
  const glossary = useGlossaryDictionary();
  useEffect(() => {
    if (!glossary) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (disabled) return;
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
      if (e.key.toLowerCase() === "g") {
        e.preventDefault();
        if (glossary.isOpen) {
          glossary.closeOverlay();
        } else {
          glossary.openDictionary();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [disabled, glossary]);
  return null;
};

// --- Clean Inline Lucide Icons ---
    const Icon = ({ name, className = "w-5 h-5", ...props }) => {
      const paths = {
        book: <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20M4 19.5V4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5" />,
        checkCircle: <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3" />,
        circle: <circle cx="12" cy="12" r="10" />,
        check: <polyline points="20 6 9 17 4 12" />,
        clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
        award: <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></>,
        chevronRight: <polyline points="9 18 15 12 9 6" />,
        chevronDown: <polyline points="6 9 12 15 18 9" />,
        download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
        upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>,
        externalLink: <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>,
        play: <polygon points="5 3 19 12 5 21 5 3" />,
        fileText: <><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></>,
        barChart: <><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></>,
        helpCircle: <><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
        refresh: <><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></>,
        save: <><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></>,
        target: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
        zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
        layers: <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
        eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
        eyeOff: <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></>,
        lightbulb: <><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></>,
        shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
        sparkles: <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />,
        x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
        printer: <><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></>,
        code: <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>,
        gitBranch: <><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></>,
        table: <><path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/></>,
        present: <><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></>
      };

      // Parse Tailwind width/height classes into explicit pixel dimensions for fallback safety
      let iconPx = 20;
      if (className.includes("w-2.5") || className.includes("h-2.5")) iconPx = 10;
      else if (className.includes("w-3 ") || className.endsWith("w-3") || className.includes("h-3")) iconPx = 12;
      else if (className.includes("w-3.5") || className.includes("h-3.5")) iconPx = 14;
      else if (className.includes("w-4") || className.includes("h-4")) iconPx = 16;
      else if (className.includes("w-5") || className.includes("h-5")) iconPx = 20;
      else if (className.includes("w-6") || className.includes("h-6")) iconPx = 24;
      else if (className.includes("w-7") || className.includes("h-7")) iconPx = 28;
      else if (className.includes("w-8") || className.includes("h-8")) iconPx = 32;
      else if (className.includes("w-10") || className.includes("h-10")) iconPx = 40;

      if (name === "xLogo") {
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconPx}
            height={iconPx}
            style={{ width: `${iconPx}px`, height: `${iconPx}px`, maxWidth: `${iconPx}px`, maxHeight: `${iconPx}px`, flexShrink: 0, display: "inline-block" }}
            fill="currentColor"
            className={className}
            {...props}
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        );
      }

      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width={iconPx}
          height={iconPx}
          style={{ width: `${iconPx}px`, height: `${iconPx}px`, maxWidth: `${iconPx}px`, maxHeight: `${iconPx}px`, flexShrink: 0, display: "inline-block" }}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          {...props}
        >
          {paths[name] || <circle cx="12" cy="12" r="8" />}
        </svg>
      );
    };

    // --- Official Course Recaps Data (Synthesized from Lecture Materials) ---
    const WEEK0_RECAP = {
      weekId: 0,
      title: "Course Overview & Strategic Diagnosis: Methodological Foundations and Whole-Course Roadmap",
      chineseTitle: "課程全景導覽：策略診斷框架與方法論基礎",
      duration: "14 Core Slides + 6 Supplementary • Lecture Material",
      markdownPath: "./recaps/week00-recap.md",
      academicTakeaway: "Make better decisions when other decision-makers are thinking too: diagnose the problem, define the players and payoffs, and choose the representation that matches reality.",
      chineseTakeaway: "當其他決策者也在深謀遠慮時，做出更優決策：先診斷策略問題，釐清參與者與回報，再選用符合真實時序與資訊結構的博弈模型。",
      readTime: "10 min read • Expanded MBA Foundations",
      intro: "Class 1 establishes the guiding mental model and 5-Step Strategic Diagnosis Framework applied across the entire executive course (Classes 2–11 core modules plus Class 12 Course Conclusion & Executive Synthesis). Alongside core philosophy, matrix-vs.-tree timing rules, and course standards, this expanded study guide adds a worked 5-step quantitative diagnosis walkthrough (static NPV vs. sequential game tree), an ordinal-vs.-cardinal payoff audit guide, a common modeling pitfalls reference, and a 5-item diagnostic self-check.",
      sections: [
        {
          id: "w0-core-philosophy",
          title: "What Game Theory Is (and Is NOT)",
          chineseTitle: "博弈論的本質：科學思維 vs. 認識誤區",
          content: [
            "Game theory provides formal tools to anticipate strategic responses, detect stable equilibria, escape destructive traps (such as price wars), and structure credible commitments.",
            "It is NOT a manipulative handbook to defeat rivals at all costs, nor does it guarantee a single magic move in every situation. Its true value lies in disciplined diagnosis."
          ]
        },
        {
          id: "w0-diagnosis-framework",
          title: "The 5-Step Strategic Diagnosis Framework",
          chineseTitle: "五步驟策略診斷框架",
          steps: [
            { step: 1, title: "Decision", desc: "Who must decide what? Identify the primary strategic choice facing your firm." },
            { step: 2, title: "Game", desc: "Who are the players, and what actions are realistically available to each?" },
            { step: 3, title: "Structure", desc: "What is the timing (simultaneous vs. sequential), information transparency, and payoffs?" },
            { step: 4, title: "Analysis", desc: "What responses, dominant strategies, or equilibria does the model predict?" },
            { step: 5, title: "Recommendation", desc: "What should the executive do, and what critical assumption could reverse the conclusion?" }
          ]
        },
        {
          id: "w0-representations",
          title: "Two Core Strategic Representations",
          chineseTitle: "兩大核心表象：收益矩陣 vs. 博弈樹",
          comparison: [
            { form: "Payoff Matrix (Normal Form)", use: "Simultaneous moves: players act without knowing rivals' current choices (e.g. price competition, ad budgets, AI capex). Formalized in Class 2." },
            { form: "Game Tree (Extensive Form)", use: "Sequential moves: decisions occur in order, and later movers observe earlier actions (e.g. market entry, product launches, preemptive capacity). Formalized in Class 3." }
          ]
        },
        {
          id: "w0-payoff-audit",
          title: "Worked NPV vs. Game-Tree Diagnosis & Payoff Audit",
          chineseTitle: "淨現值與博弈樹對照演練及報酬審計",
          content: [
            "Static DCF Trap: A regional coffee chain sees +$4M NPV from a unilateral price cut assuming the rival holds price—yet once modeled sequentially, the rival's rational match drops profit to -$3M, requiring an unrealistic >42.9% passivity belief just to break even.",
            "Ordinal vs. Cardinal Discipline: Pure-strategy dominance and backward induction require only ordinal rankings, whereas mixed strategies, commitment costs K, repeated-game discount thresholds δ*, and bargaining splits require cardinal cash-flow payoffs."
          ]
        }
      ]
    };

    const WEEK1_RECAP = {
      weekId: 1,
      title: "Course Recap: The Nature of Strategic Interaction",
      chineseTitle: "課堂精華回顧：策略互動的本質與囚徒困境",
      duration: "18 Core Slides + 8 Supplementary • Lecture Material",
      markdownPath: "./recaps/week01-recap.md",
      academicTakeaway: "When your best decision depends on what someone else decides, model the game first, compare payoffs through best responses, check for dominance, and question the assumptions.",
      chineseTakeaway: "當你的最佳決策取決於對手的選擇時，先為博弈建模，透過最佳反應比較報酬、識別優勢策略，並檢視模型背後的假設。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Class 2 introduces strategic interaction at a clear, practical level: situations where your best choice depends on what someone else chooses. Using a simple 2×2 Pricing Game and three real-world business cases, we learn how to structure a game into players, actions, and payoffs, solve it with best responses and strictly dominant strategies, and recognize when changing an assumption changes the entire prediction.",
      sections: [
        {
          id: "w1-elements",
          title: "1. Diagnose the Game: Players, Actions & Payoffs",
          chineseTitle: "診斷博弈：參與者、行動與報酬",
          summary: "Before debating what will happen, write down three core elements and check the information structure.",
          points: [
            { label: "Players", desc: "Who are the decision-makers whose choices interact? (e.g., Firm A and Firm B)" },
            { label: "Actions", desc: "What specific choices can each player make? (e.g., Keep High Price or Cut Price)" },
            { label: "Payoffs", desc: "What does each player get under every combination of choices? (profit, share, or value)" }
          ],
          insight: "Simultaneous moves are about information, not the clock. A game is simultaneous whenever each player must choose without seeing what the other player chose—even if the decisions happen on different days."
        },
        {
          id: "w1-responses",
          title: "2. Payoff Matrices & Best Responses",
          chineseTitle: "報酬矩陣與最佳反應分析",
          content: [
            "In a 2×2 payoff matrix, each cell lists a pair of numbers: the first (blue) number is the Row player's payoff, and the second (red) number is the Column player's payoff.",
            "In the Pricing Game—with payoffs (8, 8) if both keep High, (2, 12) or (12, 2) if only one cuts, and (4, 4) if both Cut—we solve by holding the rival's choice fixed and asking: what is my best response?",
            "If Firm B keeps High, Firm A compares Cut (12) vs. High (8), so Cut is Firm A's best response. If Firm B Cuts, Firm A compares Cut (4) vs. High (2), so Cut is again Firm A's best response."
          ]
        },
        {
          id: "w1-dilemma",
          title: "3. Strictly Dominant Strategies & The Prisoner's Dilemma",
          chineseTitle: "嚴格優勢策略與囚徒困境",
          content: [
            "An action is a strictly dominant strategy if it gives a strictly higher payoff than every other choice no matter what the other player does. In the Pricing Game, Cut is strictly dominant for both Firm A and Firm B.",
            "Because both firms follow their own individual incentive to Cut, the predicted outcome is (Cut, Cut) with payoffs (4, 4)—even though both firms would earn (8, 8) if both kept High prices.",
            "This is the essence of the Prisoner's Dilemma: the problem is not stupidity or confusion, but a conflict between individual rationality and joint interest."
          ],
          coreRule: "Individual incentives can push both sides into an outcome that leaves everyone worse off than cooperation."
        },
        {
          id: "w1-applications",
          title: "4. Three Business Applications",
          chineseTitle: "三大商業實戰應用案例",
          summary: "The same diagnostic lens applies across industries—and also shows when a situation is NOT a Prisoner's Dilemma.",
          cases: [
            {
              tag: "Platforms",
              name: "Food-Delivery Vouchers",
              detail: "Competing platforms face strong pressure to issue subsidies to steal orders. If both subsidize heavily, market shares remain roughly balanced while margins are burned—a classic Prisoner's Dilemma."
            },
            {
              tag: "Tech & AI",
              name: "AI Hardware Investment",
              detail: "Tech firms invest aggressively in compute and AI infrastructure because falling behind a rival carries severe strategic risk, even when mutual heavy spending squeezes near-term returns."
            },
            {
              tag: "Aviation",
              name: "Airline Baggage Policy",
              detail: "Not every competitive choice is a symmetric dilemma. When carriers differ in brand positioning, customer loyalty, or cost structure, one airline may profitably differentiate (e.g., keeping free bags) while rivals charge fees."
            }
          ]
        },
        {
          id: "w1-assumptions",
          title: "5. Solving the Game vs. Checking the Assumptions",
          chineseTitle: "求解博弈與檢視假設",
          content: [
            "Solving a payoff matrix is mechanical once the numbers are written down, but real strategic judgment comes from questioning whether those numbers and rules match reality.",
            "Ask what could change the prediction: What if one firm moves first and commits? What if firms compete repeatedly over time? What if customers reward reliability or capacity limits cap the upside of cutting price?"
          ],
          tools: [
            {
              tool: "Payoff Decomposition (報酬拆解)",
              desc: "In the Pricing Game, the dilemma arises because Temptation (12) > Reward (8) > Punishment (4) > Sucker (2). Change that ranking and the dilemma can disappear."
            },
            {
              tool: "Bridge to Class 3 (下課預告)",
              desc: "Next class relaxes simultaneous play: what happens when one player moves first and the rival observes that move before responding?"
            }
          ]
        }
      ]
    };

    const WEEK2_RECAP = {
      weekId: 2,
      title: "Course Recap: Games with Sequential Moves",
      chineseTitle: "課堂精華回顧：序貫博弈與向後歸納法",
      duration: "19 Core Slides + 12 Supplementary • Lecture Material",
      markdownPath: "./recaps/week02-recap.md",
      academicTakeaway: "When later players can observe and respond, timing changes the game. Read forward, solve backward via backward induction, and explain the timing mechanism.",
      chineseTakeaway: "當後來者能觀察先行者的行動並作出回應時，決策順序會改變博弈結果。正向閱讀博弈樹，逆向歸納求解，並釐清先動或後動優勢的機制。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Class 3 introduces sequential-move games where later players observe earlier actions before responding. Using the Entry Game, an Extended Entry Game, and a First- vs. Second-Mover timing comparison alongside three business applications, we learn how to read and solve game trees via backward induction, separate credible from non-credible threats, distinguish actions from complete strategies, and defend payoff assumptions.",
      sections: [
        {
          id: "w2-interdependence",
          title: "Review of Strategic Interdependence",
          chineseTitle: "策略依存性與合作困境回顧",
          content: [
            "The class began by revisiting the idea that a player's best decision depends on what other players are expected to do. Examples such as price competition illustrated how individually rational choices can produce poor outcomes for everyone.",
            "Although cooperation may improve the collective outcome, it can be difficult to sustain when each player has an incentive to act in their own short-term interest. Trust, shared norms, repeated interaction, and changes in incentives may help players avoid these outcomes."
          ]
        },
        {
          id: "w2-timing-types",
          title: "Simultaneous and Sequential Games",
          chineseTitle: "同時博弈 vs 序貫博弈",
          points: [
            { label: "Simultaneous Games", desc: "Players choose their actions without observing the current choices of others." },
            { label: "Sequential Games", desc: "Players move in turn, and later players observe earlier actions before making their decisions." }
          ],
          insight: "In a sequential game, the order of moves matters because an earlier action can influence how another player responds. Players must therefore look ahead and anticipate the consequences of each possible action. Business examples included product launches, market entry, pricing decisions, lending rates, and production decisions. These examples demonstrated that the value of moving first or waiting depends on the structure of the particular game."
        },
        {
          id: "w2-gametrees",
          title: "Representing Sequential Games with Game Trees",
          chineseTitle: "以博弈樹（Game Tree）呈現決策流程",
          elements: [
            "1. The players participating in the interaction",
            "2. The exact order in which they move",
            "3. The actions available at each decision point (nodes & branches)",
            "4. The possible paths generated by those actions",
            "5. The payoffs at the end of each path (terminal nodes)"
          ],
          warning: "Constructing the game tree requires careful judgment about who moves first, what later players observe, and which actions are realistically available. An incorrectly specified sequence of moves can lead to an incorrect strategic prediction."
        },
        {
          id: "w2-actions-vs-strategies",
          title: "Actions and Strategies",
          chineseTitle: "行動（Action）與策略（Strategy）的本質區別",
          definitions: [
            {
              term: "Action (行動)",
              desc: "A particular choice made at one single decision point."
            },
            {
              term: "Strategy (策略)",
              desc: "A complete plan describing what a player would do at every decision point at which they might be called upon to act."
            }
          ],
          detail: "When a player moves only once, the distinction between an action and a strategy may not appear important. When a player may move more than once or may need to respond to different earlier actions, however, a complete strategy must specify the player's intended response in every possible situation."
        },
        {
          id: "w2-backward-induction",
          title: "Backward Induction (向後歸納法)",
          chineseTitle: "向後歸納法的三步驟分析架構",
          summary: "Rather than beginning at the start of the game and simply predicting what might happen next, backward induction begins with the final decision.",
          steps: [
            { step: 1, title: "Identify the last player", desc: "Identify the last player required to make a decision at the terminal stages of the game." },
            { step: 2, title: "Determine final optimal action", desc: "Determine which action that player would choose at each possible final decision point by comparing terminal payoffs." },
            { step: 3, title: "Work backward through the tree", desc: "Work backward through the game tree, using these predicted choices to determine what earlier players should do." }
          ],
          takeaway: "By anticipating how later players will respond, an earlier player can select the action that produces the most favorable eventual outcome. Backward induction therefore connects present decisions with their future strategic consequences."
        },
        {
          id: "w2-market-entry",
          title: "Market Entry and the Incumbent's Response",
          chineseTitle: "市場進入與現有企業回應（對抗 vs 容納）",
          content: [
            "Market entry was used as a central example. A potential entrant first decides whether to enter a market. If entry occurs, the incumbent firm must decide whether to fight the entrant or accommodate its entry.",
            "The entrant should not base its decision only on the incumbent's stated threat to fight. Instead, it should examine the incumbent's payoffs after entry has already occurred. If accommodating entry would be more profitable than fighting, a rational incumbent would accommodate at that stage.",
            "The entrant can anticipate this response through backward induction. If entry followed by accommodation gives the entrant a favorable payoff, it may choose to enter despite the incumbent's threat.",
            "Core Lesson: Strategic decisions should be based on what another player will have an incentive to do when the relevant decision point is reached, rather than simply on what that player currently claims it will do."
          ]
        },
        {
          id: "w2-credibility",
          title: "Credible and Non-Credible Threats",
          chineseTitle: "可信威脅 vs 不可信威脅（廉價口頭威嚇）",
          content: [
            "The market-entry example introduced the importance of credibility. A threat can influence another player's behavior only if carrying it out would be rational when the time comes.",
            "An incumbent may announce that it will respond aggressively to any entrant. However, if fighting is costly and accommodation becomes more profitable after entry, the threat may not be credible. A rational entrant should therefore distinguish between the incumbent's words and its actual future incentives.",
            "A threat becomes more credible when the player has made a commitment that changes those incentives or makes retreat difficult. Investments in excess capacity, contractual obligations, established policies, and reputational concerns may make a threatened response more believable."
          ]
        },
        {
          id: "w2-mover-advantages",
          title: "First-Mover and Second-Mover Advantages",
          chineseTitle: "先行者優勢 vs 後發者優勢",
          comparison: [
            {
              side: "First-Mover Advantage (先行者)",
              benefits: [
                "Shaping the rules of the game by making an early commitment",
                "Securing early customers, key distributors, or scarce prime locations",
                "Preempting strategic capacity and erecting scale barriers",
                "Constraining the choices and strategic responses available to later entrants"
              ]
            },
            {
              side: "Second-Mover Advantage (後發者 / 快速跟隨者)",
              benefits: [
                "Observing the first mover's action and consumer adoption rates",
                "Learning from pioneer missteps, technical glitches, and regulatory friction",
                "Improving technology, features, and cost efficiency before launch",
                "Avoiding the enormous capital cost and uncertainty of pioneering a new market"
              ]
            }
          ],
          verdict: "Whether there is a first-mover advantage or second-mover advantage therefore depends on the specific payoffs, information, and available responses in the game."
        },
        {
          id: "w2-tech-launch",
          title: "Technology Launch Timing",
          chineseTitle: "科技新產品上市時機的權衡",
          tradeoffs: [
            {
              option: "Launching Early (搶先上市)",
              reasons: [
                "Establish a strong market position and user base",
                "Attract early adopters before competitors introduce substitutes",
                "Build an industry-leading reputation as an innovative pioneer",
                "Influence subsequent technical standards and ecosystem development"
              ]
            },
            {
              option: "Waiting (等待觀察後發制人)",
              reasons: [
                "Observe the performance and customer satisfaction of the early entrant",
                "Learn directly from competitor trial-and-error without paying the tuition",
                "Refine and harden the technology prior to commercial scale",
                "Avoid the severe risk and financial burn of market education"
              ]
            }
          ]
        },
        {
          id: "w2-platform-entry",
          title: "Platform Entry and Regulatory Responses",
          chineseTitle: "平台進入策略與監管回應博弈",
          content: [
            "The class also applied game-tree analysis to decisions involving platforms and regulators. A platform might choose among entry methods such as organic expansion, acquisition, or partnership, after which a regulator may approve, restrict, or challenge the chosen approach.",
            "To analyze such a situation, the model must clearly identify: (1) the platform and regulator as players, (2) the sequence of their decisions, (3) the entry methods available to the platform, (4) the possible regulatory responses, and (5) the payoffs associated with each final outcome.",
            "The platform should anticipate how the regulator is likely to respond to each entry method. This expected regulatory response then influences the platform's initial choice."
          ]
        },
        {
          id: "w2-role-of-models",
          title: "Practical Role of Economic Models",
          chineseTitle: "經濟學博弈模型的實踐價值與局限",
          takeaways: [
            "Game trees are simplified representations of business situations. Their purpose is not to reproduce every detail of reality, but to isolate the most important strategic relationships.",
            "A useful model should identify the relevant players, actions, timing, information, and payoffs clearly enough to explain the logic behind a decision.",
            "Assumptions and payoff assignments should be justified because different assumptions may generate different predicted outcomes."
          ]
        }
      ]
    };

    const WEEK3_RECAP = {
      weekId: 3,
      title: "Course Recap: Simultaneous Competition",
      chineseTitle: "課堂精華回顧：同時競爭、最佳回應與納什均衡",
      duration: "20 Core Slides + 10 Supplementary • Lecture Material",
      markdownPath: "./recaps/week03-recap.md",
      academicTakeaway: "Choose without observing the rival, but reason about the rival's incentives. Construct the matrix, mark best responses, find every stable outcome, and defend the business logic.",
      chineseTakeaway: "在無法觀察對手當下決策時，仍須推演對手的誘因。建立報酬矩陣、標記最佳回應、找出所有穩定均衡，並為背後的商業邏輯提出論證。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Class 4 transitions from sequential trees to simultaneous-move payoff matrices where neither player observes the rival's current choice before committing. Using Capacity Competition, Price Competition, Product Standards, Competitive Positioning, and a 3×3 Iterated Elimination walkthrough alongside two real-firm application workshops, we learn to mark best responses, identify one, several, or no pure-strategy Nash equilibria, prune strictly dominated strategies, and defend the business assumptions behind every payoff ranking.",
      sections: [
        {
          id: "w3-simultaneous-timing",
          title: "The Nature of Simultaneous Moves",
          chineseTitle: "同時博弈的本質：資訊不完全性而非鐘錶時間",
          content: [
            "In business decision-making, 'simultaneous' does not mean actions occur at the exact same second. Rather, it means that neither decision-maker observes the competitor's choice prior to committing resources.",
            "Examples include sealed-bid tenders, corporate annual R&D allocations, Black Friday promotional pricing, and console hardware launch pricing. Because you cannot react, you must formulate rational beliefs about rival actions and optimize against those expectations."
          ]
        },
        {
          id: "w3-best-response-dominance",
          title: "Best Responses & Strictly Dominated Strategies",
          chineseTitle: "最佳回應函數與嚴格劣勢策略",
          definition: "An action is player i's Best Response if it delivers the highest payoff given the rival's strategy: u_i(s_i*, s_{-i}) >= u_i(s_i, s_{-i}) for all available s_i.",
          rule: "Strictly Dominated Strategy: An action that delivers strictly lower payoffs than some alternative under EVERY conceivable rival choice. Rational executives NEVER play strictly dominated strategies."
        },
        {
          id: "w3-iesds",
          title: "Iterated Elimination of Strictly Dominated Strategies (IESDS)",
          chineseTitle: "嚴格劣勢策略的重複剔除（IESDS）",
          content: [
            "Pruning dominated actions reduces strategic noise. Rational players never play dominated moves, and knowing rivals are rational, you anticipate they will not play them either.",
            "Theorem: IESDS never eliminates any Nash Equilibrium. When IESDS reduces a game to a unique outcome, the game is Dominance Solvable without requiring communication or trust."
          ]
        },
        {
          id: "w3-nash-eq",
          title: "Nash Equilibrium & Strategic Stability",
          chineseTitle: "納什均衡與自我履約的穩定性",
          content: [
            "A Nash Equilibrium is a state where each player's strategy is simultaneously a best response to the strategies chosen by everyone else. No player has a unilateral incentive to deviate.",
            "Crucial Distinction: Strategic stability does NOT equal collective optimality. In the Prisoner's Dilemma, individually rational equilibrium produces mutual profit destruction."
          ]
        },
        {
          id: "w3-archetypes",
          title: "The 4 Classic 2x2 Simultaneous Game Archetypes",
          chineseTitle: "四大經典 2x2 同時博弈範式",
          archetypes: [
            { name: "Prisoner's Dilemma", eq: "1 Unique (Defect, Defect)", issue: "Pareto inefficient; price-war trap.", solution: "Binding contracts, repeated interaction." },
            { name: "Coordination Game", eq: "2 Pure Eq on diagonal", issue: "Risk of miscoordination (0, 0).", solution: "Focal points (Schelling points), pre-announcements." },
            { name: "Hawk-Dove / Chicken", eq: "2 Asymmetric Eq", issue: "Mutual aggression causes disaster.", solution: "Irreversible commitment to stand firm." },
            { name: "Matching Pennies", eq: "0 Pure Strategy Eq", issue: "Cyclic incentives; pure conflict.", solution: "Mixed strategies (Class 5 deliberate randomization)." }
          ]
        },
        {
          id: "w3-cournot-bertrand",
          title: "Oligopoly Competition: Cournot vs. Bertrand",
          chineseTitle: "寡頭競爭模型：古諾（產量）vs. 伯川德（價格）",
          comparison: [
            {
              model: "Cournot (Quantity / Capacity Competition)",
              mechanism: "Firms choose output simultaneously; market price clears total supply.",
              properties: "Quantities are strategic substitutes (rival expands -> you contract). Equilibrium price settles between monopoly and perfect competition.",
              domain: "Heavy asset industries with long lead times (Aircraft assembly, wafer fab allocation, oil quotas)."
            },
            {
              model: "Bertrand (Price Competition)",
              mechanism: "Firms set prices simultaneously for homogeneous goods; lowest price captures 100% market.",
              properties: "Bertrand Paradox: With only 2 firms, price collapses to Marginal Cost (P = MC), destroying all economic profit.",
              domain: "Commoditized digital goods or retail. Executives escape through differentiation, capacity constraints, and switching costs."
            }
          ]
        }
      ]
    };

    const WEEK4_RECAP = {
      weekId: 4,
      title: "Course Recap: Mixed Strategies",
      chineseTitle: "課堂精華回顧：混合策略、預期收益與無差異原則",
      duration: "21 Core Slides + 7 Supplementary • Lecture Material",
      markdownPath: "./recaps/week04-recap.md",
      academicTakeaway: "When predictability makes you exploitable, randomisation can be rational. Check pure actions, define probabilities, equalise the opponent, verify, and interpret.",
      chineseTakeaway: "當可預測性使你易受針對時，策略性隨機化即是理性選擇。先檢查純策略、定義概率、令對手無差異、代入驗證，再解讀商業含義。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Class 5 extends simultaneous-move games to mixed strategies when no pure-strategy Nash equilibrium exists. Starting from Rock–Paper–Scissors and solving the Coffee Chain Promotion Timing game step by step, we calculate expected payoffs, apply the cross-player indifference condition to find equilibrium probabilities (p = 0.25, q = 0.60), verify expected payoffs (4.2 and 1.5), and apply strategic randomisation to promotion timing, positioning, and inspection-deterrence cases.",
      sections: [
        {
          id: "w4-unpredictability",
          title: "The Strategic Necessity of Being Unpredictable",
          chineseTitle: "戰略不可預測性的必要性：零純策略均衡的困境",
          content: [
            "In zero-sum games, inspection environments, and discount wars, any fixed pure strategy creates an exploitable pattern. If your rival can forecast your move, they will position their resources to counter you.",
            "Matching Pennies, penalty kicks, and tennis serves demonstrate that when incentives cycle infinitely, true stability can only be achieved through calculated stochastic randomization."
          ]
        },
        {
          id: "w4-indifference-principle",
          title: "The Indifference Principle Engine",
          chineseTitle: "無差異原則：混合策略的核心數學引擎",
          definition: "A rational player will strictly randomize between two pure actions if and only if both actions yield the exact same expected payoff: E[U_i(Action 1)] = E[U_i(Action 2)] = E[U_i(sigma*)].",
          rule: "The Great Counter-Intuitive Truth: You do NOT choose p* to maximize your own immediate score; you choose p* to make your RIVAL indifferent among their pure actions!"
        },
        {
          id: "w4-algebra-derivation",
          title: "Algebraic Derivation of Mixing Probabilities (p* and q*)",
          chineseTitle: "混合均衡概率（p* 與 q*）的代數推導步驟",
          content: [
            "Equate Row's expected payoffs to solve for Column's probability q*: q* = (D - B) / ((A - B) - (C - D)).",
            "Equate Column's expected payoffs to solve for Row's probability p*: p* = (d - c) / ((a - c) - (b - d)).",
            "Nash's Theorem (1950): Every finite normal-form game has at least one Nash Equilibrium when mixed strategies are permitted."
          ]
        },
        {
          id: "w4-business-apps",
          title: "Corporate Applications: Sales Models, Audits & Dynamic Pricing",
          chineseTitle: "企業應用：促銷折扣模型、合規審計與動態算法定價",
          applications: [
            { name: "Varian's Model of Sales", domain: "Retail Pricing", insight: "Randomized discounts price-discriminate between informed bargain hunters and uninformed loyal shoppers. Predictable discount calendars destroy gross margins." },
            { name: "The Auditing Paradox", domain: "Tax & Compliance", insight: "Increasing fines does not reduce evasion directly; it allows regulators to reduce audit frequency while maintaining taxpayer indifference." },
            { name: "Amazon Algorithmic Repricing", domain: "E-Commerce", insight: "Deterministic pricing algorithms create automated death spirals; state-of-the-art repricers inject stochastic noise to probe elasticity." },
            { name: "Stackelberg Security Games", domain: "Resource Defense", insight: "LAX airport screening and cyber-patrols use randomized algorithms to prevent adversaries from finding surveillance blind spots." }
          ]
        },
        {
          id: "w4-human-biases",
          title: "Human Cognitive Traps in Randomness",
          chineseTitle: "人類直覺在隨機化中的認知偏差",
          biases: [
            { name: "Alternation Bias", desc: "Humans switch options too frequently, wrongly believing repetition is non-random." },
            { name: "Clustering Illusion", desc: "Misinterpreting true random streaks and streaks as intentional strategic trends." },
            { name: "Gambler's Fallacy", desc: "Erroneously assuming that after several promotions, a full-price period is 'due'." }
          ],
          takeaway: "Never allow human intuition to manage mixed strategy decisions. Formulate the matrix, calculate p* and q*, and delegate execution to automated cryptographic randomizers."
        }
      ]
    };

    const WEEK5_RECAP = {
      weekId: 5,
      title: "Course Recap: Commitment and Strategic Moves",
      chineseTitle: "課堂精華回顧：戰略承諾、可信度與改變未來誘因",
      duration: "21 Core Slides + 9 Supplementary • Lecture Material",
      markdownPath: "./recaps/week05-recap.md",
      academicTakeaway: "A commitment is powerful only when it changes what will be rational later. Solve the baseline, change the game, solve again, and compare net value.",
      chineseTakeaway: "唯有改變了未來的理性選擇，戰略承諾才真正有效。先解基準博弈、再改變未來誘因、重新向後歸納求解，最後比較淨價值。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Class 6 shifts from preserving flexibility (Class 5) to deliberately restricting flexibility through observable, costly-to-reverse strategic commitments. Using the sequential entry game before and after a supply-contract commitment alongside the complete multi-stage tree, we test credibility at future nodes, distinguish commitment from cheap talk, costly signals, and pure sunk costs, evaluate four commitment devices, and weigh strategic influence against flexibility.",
      sections: [
        {
          id: "w5-entry-deterrence",
          title: "The Baseline Entry Game: Why Empty Threats Fail",
          chineseTitle: "基準市場進入博弈：為何口頭威脅必定失敗",
          content: [
            "In a sequential entry game, an entrant chooses whether to Enter or Stay Out. If entry occurs, an incumbent chooses whether to Fight (price war) or Accommodate (duopoly).",
            "At the post-entry node, accommodating yields a higher payoff than fighting. Because a rational incumbent will always accommodate, the entrant backward-induces that the threat to fight is pure cheap talk, and safely enters the market."
          ],
          keyTakeaway: "Talk is cheap. Any threat or promise that is not in your self-interest when the future decision node is reached has zero deterrent power."
        },
        {
          id: "w5-commitment-transformation",
          title: "Transforming the Game with Upfront Commitment",
          chineseTitle: "透過事前戰略承諾重塑未來博弈結構",
          content: [
            "Suppose the incumbent pays an upfront capital cost K = 1 for dedicated capacity or long-term contracts. This lowers future marginal costs of fighting.",
            "Post-commitment, fighting becomes the dominant response if entry occurs. The entrant foresees a price war and chooses to Stay Out.",
            "Incumbent net profit rises from 2 (accommodated duopoly) to 4 (monopoly minus commitment cost 5 - 1 = 4)."
          ],
          keyTakeaway: "Optimal Commitment Rule: Invest in commitment if and only if V(after rival response) - K > V(without commitment)."
        },
        {
          id: "w5-four-pillars",
          title: "The Four Pillars of Strategic Commitment",
          chineseTitle: "戰略承諾的四大核心支柱",
          content: [
            "1. Prior: Executed before the rival's relevant response.",
            "2. Observable: The rival can clearly verify or reliably infer the move.",
            "3. Irreversible / Costly Reversal: Withdrawal triggers prohibitive operational or legal penalties.",
            "4. Payoff-Relevant: Fundamentally reshapes future continuation payoffs or action spaces."
          ],
          keyTakeaway: "Observability and irreversibility are the twin anchors of credible strategic moves."
        },
        {
          id: "w5-sunk-cost-distinction",
          title: "Sunk Costs vs. Strategic Commitment Devices",
          chineseTitle: "沉沒成本謬誤與真正戰略承諾工具的界線",
          content: [
            "Sunk Cost Fallacy: 'We spent too much to stop.' Past expenses unrecoverable under both actions drop out of marginal comparison.",
            "A past expenditure only acts as a strategic commitment if it changes future marginal costs, expanded capacity, or imposes contractual penalties."
          ],
          keyTakeaway: "The mechanism of commitment is the changed continuation game, NOT the historical expense."
        },
        {
          id: "w5-commitment-devices",
          title: "Four Primary Commitment Devices in Industry",
          chineseTitle: "四種產業實戰承諾工具",
          content: [
            "Capacity & Physical Infrastructure: Semiconductor fabs, distribution networks, GPU clusters.",
            "Contracts & Financial Penalties: Take-or-pay supply agreements, most-favored-nation clauses.",
            "Reputational Bonding: Public CEO stances, transparent refund guarantees, brand staking.",
            "Cutting Off Options: Deliberately burning retreat bridges (Cortés strategy)."
          ]
        },
        {
          id: "w5-flexibility-tradeoff",
          title: "The Strategic Trade-Off: Commitment vs. Flexibility",
          chineseTitle: "戰略權衡：承諾鎖定 vs. 靈活性保留",
          content: [
            "Commitment is more valuable when: rival responses are sensitive to incentives, first-mover advantages exist, assets cannot be bypassed.",
            "Flexibility is more valuable when: demand or technology is uncertain, assets face rapid obsolescence, staged learning creates real-option value."
          ],
          keyTakeaway: "Commitment purchases leverage by sacrificing optionality. Weigh the deterrence surplus against the option value of flexibility."
        }
      ]
    };

    const WEEK6_RECAP = {
      weekId: 6,
      title: "Course Recap: Repeated Games",
      chineseTitle: "課堂精華回顧：重複博弈、懲罰機制與未來的價值",
      duration: "21 Core Slides + 11 Supplementary • Lecture Material",
      markdownPath: "./recaps/week06-recap.md",
      academicTakeaway: "Future interaction can change what is rational today. Define the stage game, specify punishment, compare future values, and interpret the threshold.",
      chineseTakeaway: "未來的策略互動能改變今天的理性選擇。界定階段博弈、設定懲罰規則、比較折現後的未來價值，並解讀合作門檻。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Class 7 shifts from upfront commitment (Class 6) to repeated interaction over time, where future rewards and punishments discipline today's behaviour. Using repeated price competition (Maintain vs. Discount), we explain why a known final period unravels cooperation, compare finite, indefinite, and infinite horizons, contrast Grim Trigger with Tit for Tat, derive the minimum discount factor δ ≥ 1/3, and apply dual thresholds and monitoring/recovery principles to buyer–supplier relationships.",
      sections: [
        {
          id: "w6-opening-dilemma",
          title: "The Pricing Stage Game & The Cooperation Question",
          chineseTitle: "基準定價博弈：囚徒困境與重複互動的破局可能",
          content: [
            "In a single-period stage game, two firms choose between Maintain (4, 4) and Discount (2, 2). Unilateral discount yields 5 to the discounter and 1 to the victim.",
            "In a one-shot interaction, Discount is strictly dominant; [Discount, Discount] (2, 2) is the unique Nash equilibrium despite destroying industry profit.",
            "Can the prospect of repeated future interaction discipline firms into maintaining high margins today without explicit illegal cartels?"
          ]
        },
        {
          id: "w6-finite-unraveling",
          title: "Why a Known Final Period Unravels Cooperation",
          chineseTitle: "為何已知的終止期限會導致合作徹底瓦解",
          content: [
            "In period T (the final period), there is no tomorrow to punish bad behavior, so both firms defect (Discount).",
            "At period T-1, both foresee that period T will collapse regardless of today's actions. Cooperation at T-1 cannot protect tomorrow, so both discount at T-1.",
            "Backward induction cascades all the way to period 1: In any finitely repeated Prisoner's Dilemma with a known final round, the one-shot defection repeats in every period."
          ],
          keyTakeaway: "The key to sustaining cooperation is not literal immortality; it is the absence of a known final interaction."
        },
        {
          id: "w6-two-strategies",
          title: "Two Repeated-Game Strategies: Grim Trigger vs. Tit for Tat",
          chineseTitle: "兩大經典重複博弈策略：冷酷觸發 vs. 以牙還牙",
          comparison: [
            {
              strategy: "Grim Trigger (Friedman 1971)",
              rule: "Begin by cooperating; cooperate while nobody deviates; punish with defection FOREVER upon any violation.",
              properties: "Maximum deterrence; lowest required discount factor threshold; fragile under observation errors."
            },
            {
              strategy: "Tit for Tat (Axelrod 1984)",
              rule: "Begin by cooperating; in every subsequent period, exactly copy the rival's previous period action.",
              properties: "Forgiving and responsive; punishment stops once cooperation resumes; may trigger retaliation echo cycles."
            }
          ]
        },
        {
          id: "w6-discount-factor",
          title: "The Discount Factor δ & Geometric Series Derivations",
          chineseTitle: "貼現因子 δ（耐心程度）與無窮等比數列推導",
          formula: "δ = p / (1 + r), where p is continuation probability and r is cost of capital.",
          derivation: "V_Cooperate = 4 / (1 - δ). V_Deviate = 5 + 2δ / (1 - δ). Cooperation holds iff 4 / (1 - δ) >= 5 + 2δ / (1 - δ) <=> δ >= 1/3.",
          generalRule: "General Grim Trigger Rule: δ* = (T - R) / (T - P). Lower temptation gain (T - R) and harsher punishment (P) make cooperation easier."
        },
        {
          id: "w6-asymmetric-partnerships",
          title: "Asymmetric Relationships & Dual Thresholds",
          chineseTitle: "非對稱企業夥伴關係與雙重門檻檢驗",
          content: [
            "In supply chain partnerships (powerful buyer vs. dependent supplier), payoffs and outside options differ.",
            "Separate thresholds must be checked: δ_1* = (T_1 - R_1)/(T_1 - P_1) and δ_2* = (T_2 - R_2)/(T_2 - P_2).",
            "Cooperation requires BOTH conditions to hold: δ >= max(δ_1*, δ_2*). The player with the larger threshold is the weakest link."
          ]
        },
        {
          id: "w6-monitoring-recovery",
          title: "Monitoring Noise & Recovery Mechanisms",
          chineseTitle: "資訊監控噪音、歸因謬誤與合作修復機制",
          takeaways: [
            "Secret rebates, customized enterprise bundling, and demand slumps make detecting cheating noisy.",
            "Permanent Grim Trigger destroys viable alliances upon a false positive or external demand slump.",
            "Effective real-world governance requires verified industry transparency indices and structured forgiveness periods."
          ]
        }
      ]
    };

    const WEEK7_RECAP = {
      weekId: 7,
      title: "Course Recap: Auctions I",
      chineseTitle: "課堂精華回顧：拍賣與競價策略（上）— 競價、資訊與拍賣規則",
      duration: "28 Core Slides + 5 Supplementary • Lecture Material",
      markdownPath: "./recaps/week07-recap.md",
      academicTakeaway: "When values are private, auction rules shape what bidders reveal and how aggressively they compete. Identify the value environment, read the payment rule, derive the incentive, and test the assumptions.",
      chineseTakeaway: "當估值屬於私有資訊時，拍賣規則會塑造競標者揭露的資訊與競爭強度。先判斷估值環境、閱讀支付規則、推導競標誘因，再檢驗假設條件。",
      readTime: "7 min read • Aligned with Revised Slides",
      intro: "Class 8 shifts from repeated interaction over time (Class 7) to private information and auction mechanisms that map bids into allocation and payment. Comparing First-Price, Second-Price, English, and Dutch formats across private- and common-value settings, we verify why truthful bidding is weakly dominant in a second-price auction, analyse first-price bid shading, unpack revenue equivalence and the winner's curse, and examine proxy bidding, digital ads, spectrum packages, and multi-attribute reverse procurement.",
      sections: [
        {
          id: "w7-opening-dilemma",
          title: "Opening Decision: A License Worth HK$100,000",
          chineseTitle: "開篇抉擇：價值十萬港元的營運牌照競標",
          content: [
            "Your firm values an exclusive commercial operating license at HK$100,000. You submit a sealed bid against a rival whose valuation is unknown.",
            "Under Rule A (First-Price): Highest bid wins and pays their own bid. Bidding HK$100,000 guarantees zero profit upon winning; you must shade downward.",
            "Under Rule B (Second-Price): Highest bid wins and pays the highest losing bid. Bidding your exact HK$100,000 valuation is weakly dominant: your bid decides whether you win, but the rival's bid determines what you pay."
          ]
        },
        {
          id: "w7-canonical-formats",
          title: "The Four Canonical Auction Formats & Equivalence Pairs",
          chineseTitle: "四種經典拍賣機制與策略等價配對",
          comparison: [
            {
              format: "First-Price Sealed Bid (FPSB)",
              rule: "Confidential sealed bids; highest bid wins and pays own bid.",
              strategy: "Strategic bid shading: b*(v) = [(n-1)/n] · v under risk neutrality."
            },
            {
              format: "Second-Price Sealed Bid (Vickrey)",
              rule: "Confidential sealed bids; highest bid wins and pays second-highest bid.",
              strategy: "Truthful revelation: b*(v) = v is weakly dominant."
            },
            {
              format: "English Open Ascending",
              rule: "Price ticks upward continuously until only one bidder remains.",
              strategy: "Stay active until price reaches valuation; resembles Second-Price."
            },
            {
              format: "Dutch Open Descending Clock",
              rule: "Price ticks downward continuously until the first bidder accepts.",
              strategy: "Wait until price hits shaded target; strategically equivalent to First-Price."
            }
          ]
        },
        {
          id: "w7-vickrey-dominance",
          title: "Why Truthful Bidding is Weakly Dominant in Second-Price",
          chineseTitle: "為何在次價拍賣中「誠實報價」是弱佔優策略",
          content: [
            "If the highest rival bid r < v: Bidding v wins and yields positive surplus v - r. Underbidding below r forfeits this profitable transaction; underbidding above r does not reduce your payment (you still pay r).",
            "If the highest rival bid r > v: Bidding v loses and pays 0. Overbidding above r causes you to win at a price exceeding your valuation, resulting in negative surplus v - r < 0.",
            "Conclusion: Truthful bidding b = v is at least as good as any alternative bid for every conceivable rival bid!"
          ]
        },
        {
          id: "w7-first-price-shading",
          title: "First-Price Bid Shading: The Winning Prob vs Margin Trade-off",
          chineseTitle: "首價拍賣競價折讓：得標機率與利潤空間的精確權衡",
          formula: "b*(v) = [(n - 1) / n] · v",
          derivation: "Higher bid increases win probability P(win) = [b/V_max]^(n-1) but reduces margin (v - b). First-order condition of expected profit (v - b) · [b/V_max]^(n-1) yields b*(v) = [(n-1)/n] · v.",
          riskEffect: "Risk-averse bidders shade less aggressively (b*(v) = [(n-1)/(n-1+α)] · v) because the fear of losing outweighs marginal profit."
        },
        {
          id: "w7-revenue-equivalence",
          title: "The Revenue Equivalence Theorem & The 4 Strict Assumptions",
          chineseTitle: "收益等價定理及其四項嚴格前置假設",
          content: [
            "Benchmark Theorem: Under risk neutrality, symmetry, independent private values (IPV), and efficient allocation to the highest-valuing bidder, all 4 canonical formats generate identical expected seller revenue: E[Revenue] = [(n-1)/(n+1)] · V_max.",
            "Intuition: Strategic bid shading in First-Price exactly compensates for the lower payment rule in Second-Price on average.",
            "Breakdown Conditions: Risk aversion causes First-Price to yield higher revenue; common values cause English auctions to reveal information and yield higher revenue."
          ]
        },
        {
          id: "w7-winners-curse",
          title: "The Winner's Curse in Common-Value Settings",
          chineseTitle: "共同價值拍賣與「贏家詛咒」逆向選擇風險",
          content: [
            "When asset value V is shared (mineral reserves, spectrum, corporate acquisitions), private signals s_i = V + ε_i are noisy.",
            "The winner is systematically the bidder with the most optimistic positive estimation error max(ε_i).",
            "Winning is informative: every rival estimated less. Naive bidders who bid unconditional estimates E[V|s_i] overpay and suffer post-award losses.",
            "Rational Bidding Rule: Condition your bid on the hypothetical event of winning: b*(s_i) = E[V | s_i = max_j s_j] < s_i."
          ]
        },
        {
          id: "w7-procurement-scoring",
          title: "Reverse Auctions & Multi-Attribute Procurement Scoring",
          chineseTitle: "採購反向拍賣與價格-品質雙維度評分機制",
          takeaways: [
            "Ordinary auctions have 1 seller and many buyers (highest bid wins); reverse procurement auctions have 1 buyer and many suppliers (lowest acceptable offer wins).",
            "Awarding solely on the lowest price creates severe adverse selection, contractor default, and execution delay.",
            "Modern procurement mechanisms deploy formulaic two-dimensional scoring: Total Score = w_p · PriceScore + w_q · QualityScore to ensure operational delivery."
          ]
        }
      ]
    };

    const WEEK8_RECAP = {
      weekId: 8,
      title: "Course Recap: Auctions Part 2 — Smart Auction Design",
      chineseTitle: "課堂精華回顧：拍賣與機制設計（下）— 賣方、買方與平台的智慧拍賣設計",
      duration: "18 Core Slides + 10 Supplementary • Lecture Material",
      markdownPath: "./recaps/week08-recap.md",
      academicTakeaway: "The designer chooses rules that shape entry, information, allocation, payment, and trust. Define the objective, choose the rule, predict the response, and stress-test the mechanism.",
      chineseTakeaway: "設計者選擇的規則會塑造參與門檻、資訊揭露、配置、支付與市場信任。先界定目標、選擇規則、預測競標反應，並壓力測試機制風險。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Class 9 shifts from Class 8's bidder perspective to the mechanism designer's perspective. Starting with the HK$60M reserve-price trade-off, we compare posted prices against auctions, match open, sealed, and multi-round formats to information needs, balance learning against privacy in repeated platforms, design participation and packaging boundaries, combine price with quality or predicted performance, diagnose bid-rigging rings, and apply the Five-Part Design Canvas to ad platforms and public tenders.",
      sections: [
        {
          id: "w8-market-failures",
          title: "The Two Lethal Market Failures in Auction Design",
          chineseTitle: "拍賣機制設計面臨的兩大市場失靈：贏家詛咒與共謀集團",
          content: [
            "Market Failure 1 (The Winner's Curse): In common-value assets (oil fields, spectrum, M&A takeovers), bidders have noisy estimates s_i = V* + ε_i. Naive bidders who bid their unconditional estimate win only when their estimation error was the most optimistically biased, leading directly to post-award financial losses.",
            "Market Failure 2 (Cartels & Bid-Rigging): Bidders secretly form 'bidding rings' to designate a low winning bid and suppress auction revenues, sharing illicit surplus through internal knockout kickbacks.",
            "The Designer's Core Dilemma: The very auction format that cures the Winner's Curse (Open Ascending) happens to be the easiest format for cartels to sustain!"
          ]
        },
        {
          id: "w8-cartel-breakdown",
          title: "Cartel Breakdown: Open Ascending vs. Sealed-Bid First-Price",
          chineseTitle: "打破投標共謀：公開遞增拍賣 vs. 密封首價拍賣的囚徒困境",
          comparison: [
            {
              format: "Open English Ascending Auction",
              rule: "Bids and bidder actions are observable in real time.",
              stability: "Cartels are highly STABLE: If any ring member cheats by raising the bid, the designated winner observes it instantly and retaliates by bidding up to valuation, eliminating cheater profit."
            },
            {
              format: "First-Price Sealed-Bid (FPSB)",
              rule: "All bids are confidential and submitted simultaneously.",
              stability: "Cartels COLLAPSE: A member can secretly submit an overbid (e.g. $10.1M instead of $10M) and steal the entire contract without immediate retaliation. Since everyone has this incentive, paranoia causes the ring to disintegrate."
            }
          ]
        },
        {
          id: "w8-reserve-price",
          title: "The Optimal Reserve Price: Myerson Revenue Derivation",
          chineseTitle: "最佳底價策略：收益最大化與未售出風險的權衡",
          formula: "r* = (V_max + v_0) / 2",
          derivation: "A reserve price r excludes low-paying buyers to extract higher surplus from high-valuing buyers. For uniform buyer valuations [0, V_max] and seller valuation v_0, expected revenue E[R(r)] = r · (1 - r/V_max) peaks at r* = (V_max + v_0)/2.",
          managerialRule: "Crucially, the optimal reserve price depends only on the distribution of valuations and seller cost; it is completely independent of the number of competing bidders n!"
        },
        {
          id: "w8-gsp-search-ads",
          title: "Generalized Second Price (GSP) in Search Advertising",
          chineseTitle: "搜尋引擎廣告競價：廣義次價拍賣（GSP）與誠實出價失效",
          content: [
            "In digital search ads (Google, Bing), multiple ad slots are auctioned simultaneously with decaying click-through rates (CTR): Slot 1 delivers more clicks than Slot 2.",
            "Payment Rule: The winner of Slot k pays the per-click bid of the advertiser ranked immediately below them in Slot k+1: p_k = b_{k+1}.",
            "Truthful Bidding Breakdown: Unlike single-item Vickrey auctions, bidding your true value (b = v) is NOT dominant! An advertiser can earn higher total surplus by intentionally shading below a rival to drop into Slot 2 at a steep per-click discount."
          ]
        },
        {
          id: "w8-smra-spectrum",
          title: "Simultaneous Multi-Round Ascending (SMRA) Spectrum Auctions",
          chineseTitle: "多輪同時遞增拍賣（SMRA）與頻譜組合包裹設計",
          content: [
            "Telecom spectrum exhibits strong geographic complementarities: Region A + Region B together are worth more than individual sums.",
            "Sequential or independent single-item auctions expose carriers to 'exposure risk'—winning one region at high cost but losing the complementary license.",
            "SMRA solves this by keeping all licenses open simultaneously over multiple rounds, enforcing activity rules to prevent sniping, and allowing package bids."
          ]
        }
      ]
    };

    const WEEK9_RECAP = {
      weekId: 9,
      title: "Bargaining and Negotiation: Surplus, Patience, and Deal Structure",
      chineseTitle: "談判與協商：合作剩餘、耐心程度與協議結構",
      duration: "19 Core Slides + 13 Supplementary • Lecture Material",
      markdownPath: "./recaps/week09-recap.md",
      academicTakeaway: "Parties may agree that trade creates value but disagree about how to divide it—set the Nash benchmark, solve the Rubinstein offer process, and package non-price terms to expand and protect value.",
      chineseTakeaway: "雙方同意合作能創造價值卻在分配上存在分歧：先確立納許基準、解出輪流出價與耐心影響，再透過多維度條款打包做大並保護合作成果。",
      readTime: "19 Core Slides + 13 Supplementary",
      intro: "Class 10 moves from multi-bidder auction design to bilateral bargaining where identified parties negotiate terms and divide cooperative surplus X. Following the exact classroom deck, we compare the static symmetric Nash bargaining benchmark against dynamic alternating-offer games (one-, two-, and three-round backward induction converging to the infinite-horizon Rubinstein limit) and apply the Five-Part Negotiation Canvas to multi-issue package deals, with 13 shared Optional Supplementary slides covering BATNA/ZOPA, disagreement payoffs, graphical and weighted Nash bargaining, unequal-patience Rubinstein shares, business applications, and common errors.",
      sections: [
        {
          id: "w9-nash-solution",
          title: "Axiomatic Benchmark: Nash Bargaining Solution (1950)",
          chineseTitle: "公理化基準：納許談判解與威脅點移轉",
          formula: "x_1* = d_1 + (F - d_1 - d_2)/2,  x_2* = d_2 + (F - d_1 - d_2)/2",
          derivation: "Maximizes the Nash product (x_1 - d_1)^α · (x_2 - d_2)^(1-α) subject to x_1 + x_2 = F. With equal bargaining power (α = 0.5), each party secures their disagreement payoff (d_i) and they split the remaining net surplus equally 50-50.",
          managerialRule: "Improving your outside option (raising d_1) transfers value dollar-for-dollar from the counterparty's baseline while preserving your equal cut of the incremental gains."
        },
        {
          id: "w9-finite-horizon",
          title: "Finite Alternating Offers & Backward Induction",
          chineseTitle: "有限輪次輪流出價與逆向歸納法",
          content: [
            "T=1 (Ultimatum Game): Proposer makes a take-it-or-leave-it offer. The responder accepts any x_2 > 0. The proposer captures virtually the entire surplus (100, 0).",
            "T=2 Rounds: In Round 2, Player 2 would capture all 100 (worth 100δ in Round 1). Thus in Round 1, Player 1 must offer Player 2 at least 100δ. Player 1 keeps 100(1 - δ).",
            "T=3 Rounds: Player 1 keeps 100(1 - δ + δ^2) in Round 1.",
            "Immediate Agreement: In equilibrium, the first proposal in Round 1 is accepted immediately without costly delay because the proposer matches the responder's discounted continuation payoff."
          ]
        },
        {
          id: "w9-rubinstein-infinite",
          title: "Rubinstein Infinite-Horizon Alternating Offers (1982)",
          chineseTitle: "魯賓斯坦無限期輪流出價模型：耐心即權力",
          formula: "x_1* = (1 - δ_2) / (1 - δ_1 · δ_2),  x_2* = δ_2 · (1 - δ_1) / (1 - δ_1 · δ_2)",
          derivation: "Stationary subgame perfect equilibrium with discount factors δ_1, δ_2. When patience is symmetric (δ_1 = δ_2 = δ), x_1* = 1/(1+δ) and x_2* = δ/(1+δ).",
          managerialRule: "As offer delay approaches zero (δ -> 1), the first-mover advantage vanishes and shares converge to exactly 50-50, micro-founding Nash's static axiomatic split!"
        },
        {
          id: "w9-package-trades",
          title: "Multi-Issue Package Deals: Expanding the Fixed Pie",
          chineseTitle: "超越單一價格談判：多維度條款打包做大合作蛋糕",
          content: [
            "The Single-Issue Trap: Arguing over price alone treats the pie F as fixed, making every dollar gained by the buyer a dollar taken from the seller.",
            "Multi-Attribute Expansion: By trading terms where parties have asymmetric valuations (e.g. territorial exclusivity, milestone cash advances, marketing funds), negotiators unlock positive-sum synergies.",
            "ZOPA (Zone of Possible Agreement): Package bundling expands the reservation price gap, turning an impasse (RP_S > RP_B) into a feasible agreement."
          ]
        },
        {
          id: "w9-canvas",
          title: "The Five-Part Negotiation Canvas & Common Pitfalls",
          chineseTitle: "談判策略五維畫布與五大常見決策陷阱",
          content: [
            "1. Cooperative Surplus (F): Total value created through mutual agreement.",
            "2. Static Benchmark: Disagreement points d_i and Nash 50-50 net split.",
            "3. Offer Process: Rubinstein patience δ_i and proposal sequence.",
            "4. Deal Package: Non-price bundles that expand total joint value.",
            "5. Safeguards: Earnouts, escrow accounts, milestone audits, and non-competes.",
            "Avoid the 5 traps: Fixed-pie bias, revealing tight cash runways, failing to improve BATNA, anchor neglect, and omitting execution safeguards."
          ]
        }
      ]
    };

    const WEEK10_RECAP = {
      weekId: 10,
      title: "Asymmetric Information: Adverse Selection, Moral Hazard, Signalling, and Screening",
      chineseTitle: "資訊不對稱：逆向選擇、道德風險、信號傳遞與甄別機制",
      duration: "20 Core Slides + 9 Supplementary • Lecture Material",
      markdownPath: "./recaps/week10-recap.md",
      academicTakeaway: "When one side knows something the other side cannot observe, markets and contracts change dramatically—diagnose hidden type vs. hidden action, design a credible mechanism, and check new incentives.",
      chineseTakeaway: "當一方掌握對方無法觀察的關鍵資訊時，必須先診斷簽約前隱藏類型或簽約後隱藏行動，再設計具公信力的機制並檢視衍生誘因。",
      readTime: "20 Core Slides + 9 Supplementary",
      intro: "Class 11 moves from complete-information bargaining to markets and contracts shaped by hidden information. Following the exact classroom deck, we examine why hidden quality triggers the lemons unraveling mechanism, distinguish adverse selection (hidden type before agreement) from moral hazard (hidden action afterward), contrast signalling and screening alongside pooling vs. separating outcomes, evaluate real institutions (warranties, reviews, certification, audits, reputation), and apply the six-step Information-Problem Canvas to the HK Phone trust case—with 9 shared Optional Supplementary slides covering continuous lemons, separating incentive conditions, Bayes' rule, loan screening menus, education signalling, IPOs, and common errors.",
      sections: [
        {
          id: "w10-lemons",
          title: "Opening Decision: The Unknown Used Device Market & Unraveling",
          chineseTitle: "開篇抉擇：資訊不透明的二手手機市場與逆向淘汰崩潰",
          content: [
            "Suppose 50% of used phones are High Quality (worth HK$10,000) and 50% are Low Quality lemons (worth HK$2,000). Initial pooled expected value is HK$6,000.",
            "If high-quality owners require more than HK$6,000 to sell, they exit the market when buyers offer HK$6,000, leaving only lemons behind.",
            "Rational buyers anticipate this adverse selection, revise expectations to 100% lemons, and market price crashes to HK$2,000.",
            "Teaching Point: Price affects participation, and participation changes the expected quality underlying the next price."
          ]
        },
        {
          id: "w10-diagnosis",
          title: "Adverse Selection (Before Agreement) vs. Moral Hazard (After Agreement)",
          chineseTitle: "逆向選擇（簽約前隱藏類型）與道德風險（簽約後隱藏行動）",
          content: [
            "Adverse Selection (Ex-Ante Hidden Type): Hidden product quality, borrower risk, or worker ability before agreement. Remedies: Signal, Screen, Certify.",
            "Moral Hazard (Ex-Post Hidden Action): Unobservable effort, care, or reckless risk-taking after agreement. Remedies: Monitor Inputs, Reward Output, Share Risk.",
            "Monitoring vs. Rewards: Input monitoring gives direct verification at high audit cost; output pay reduces monitoring cost but exposes agents to noise and encourages metric gaming."
          ]
        },
        {
          id: "w10-signalling-screening",
          title: "Signalling vs. Screening (Pooling vs. Separating)",
          chineseTitle: "信號傳遞 vs. 甄別機制（混同均衡與分離均衡）",
          formula: "U_H(s) >= U_H(n)  AND  U_L(n) >= U_L(s)",
          derivation: "In Signalling, the informed side takes an observable costly action (warranty, collateral, certification, education) first. Separation succeeds iff the signal is affordable for High types yet prohibitively costly for Low types to imitate.",
          managerialRule: "In Screening, the uninformed side offers a choice menu (e.g. Contract A low rate + high collateral vs. Contract B high rate + low collateral) so types self-select—checking whether wealth limits exclude good asset-poor borrowers."
        },
        {
          id: "w10-unintended",
          title: "Unintended Consequences & Supporting Institutions",
          chineseTitle: "意外後果檢驗與四大市場信任制度",
          content: [
            "Generous Warranty solves hidden quality (adverse selection) but induces buyer carelessness & return abuse (moral hazard).",
            "High Collateral screens borrower safety but excludes creditworthy, asset-poor borrowers.",
            "Output-Based Pay induces effort but drives metric gaming and neglect of unmeasured quality dimensions.",
            "Institutions—Customer Reviews, Independent Certification, Auditing, and Repeat-Play Reputation—restore trust only if the verifier itself is credible and unconflicted."
          ]
        },
        {
          id: "w10-canvas",
          title: "The 6-Step Information-Problem Canvas & Common Errors",
          chineseTitle: "資訊不對稱實戰六步畫布與五大常見誤區",
          content: [
            "1. Who knows what? -> 2. Before or after agreement? -> 3. Behavioral prediction (price/participation/effort).",
            "4. Design mechanism (signal/screen/monitor/certify) -> 5. Credibility check (why wrong type can't imitate) -> 6. Unintended consequence check.",
            "Avoid 5 Errors: Treating pool quality as fixed after exit, calling any expense a credible signal, confusing adverse selection with moral hazard, assuming monitoring always beats output pay, and ignoring secondary distortions."
          ]
        }
      ]
    };

    const WEEK11_RECAP = {
      weekId: 11,
      title: "Course Conclusion and Executive Synthesis: Unifying Strategic Diagnosis, Mechanism Design, and Incentive Audits",
      chineseTitle: "課程總結與高階策略整合：策略診斷、機制設計與次生激勵審計",
      duration: "16 Core Slides + 8 Supplementary • Lecture Material",
      markdownPath: "./recaps/week11-recap.md",
      academicTakeaway: "Diagnose the strategic architecture before selecting the model—and audit how every remedy shifts secondary incentives.",
      chineseTakeaway: "先精準診斷局勢的時序、重複度與資訊結構，再挑選對應模型；並始終檢驗方案是否引發次生激勵扭曲。",
      readTime: "12 min read • Expanded Capstone Synthesis",
      intro: "Class 12 unifies Classes 1–11 into a single boardroom operating system. Alongside the Three-Phase Architecture (Map, Shape, Design) and the Five-Gate Master Diagnostic Checklist, this expanded synthesis recap includes a complete 12-class formula and assumption-reversal ledger, a worked multi-stage Enterprise AI Capstone (integrating Spence SLA signalling, repeated-game collusion thresholds, and buyer moral-hazard deductibles), a PARTS Value-Net redesign guide, and an open-book exam execution playbook.",
      sections: [
        {
          id: "w11-three-phases",
          title: "The Three-Phase Executive Architecture (Classes 1–12)",
          chineseTitle: "三大階段全局架構（第1至12課）",
          content: [
            "Phase I — Map the Game (Classes 1–4): Diagnose players, timing, and payoffs; solve dominant strategies, sequential backward induction, IESDS, Nash equilibria, and Cournot vs. Bertrand oligopoly.",
            "Phase II — Shape Behavior (Classes 5–7): Deploy Indifference-principle mixing when pure strategies cycle, irreversible sunk capital K to establish credible threats, and discount-factor cooperation with calibrated forgiveness.",
            "Phase III — Design Deals & Information (Classes 8–11): Select optimal auction formats, Myerson reserves, and SMRA rules; negotiate net cooperative surplus via BATNA and Rubinstein patience; solve hidden types (Adverse Selection) and hidden actions (Moral Hazard)."
          ]
        },
        {
          id: "w11-diagnostic",
          title: "Five-Gate Master Game-Selection Checklist",
          chineseTitle: "五道關卡實戰模型診斷樹",
          content: [
            "1. Timing: Are choices simultaneous (Normal Form Matrix) or observed in sequence (Extensive Form Tree)?",
            "2. Horizon: Is the encounter one-shot or ongoing with future retaliation power (Discount Factor δ)?",
            "3. Stability: Does IESDS or pure Nash settle the game, or do cyclic best responses require Indifference randomization?",
            "4. Allocation vs. Split: Are multiple rivals bidding via auction rules (FPA, Vickrey, GSP, SMRA) or are two parties dividing bilateral surplus (Nash / Rubinstein)?",
            "5. Information: Do parties share key facts, or is type hidden before signing (Signalling/Screening) vs. effort hidden after signing (Monitoring/Output Pay)?"
          ]
        },
        {
          id: "w11-reversal-exam",
          title: "Assumption-Reversal Ledger & Open-Book Exam Playbook",
          chineseTitle: "假設反轉總表與開卷考試執行手冊",
          content: [
            "Every Strategic Conclusion Has a Flip Condition: Capacity ceilings break Bertrand; detection lags raise δ* from 1/3 to √(1/3); risk aversion breaks Revenue Equivalence; cash burn collapses Rubinstein share; zero-deductible warranties invite buyer carelessness.",
            "Exam Execution Cadence: Run the 60-second Five-Gate triage first, derive the equilibrium with algebraic verification checks (indifference check, IC bounds, net-of-K check), and close every answer with a one-sentence executive recommendation plus its binding boundary condition."
          ]
        }
      ]
    };

    // --- Complete 12-Module Curriculum Data Architecture (Class 1 + Classes 2-11 + Class 12 Synthesis) ---

    const CURRICULUM_DATA = [
      {
        id: 0,
        title: "Course Overview & Strategic Diagnosis — Methodological Foundations and Roadmap",
        chineseTitle: "課程全景導覽：策略診斷框架與12單元全局架構",
        status: "active",
        duration: "14 Core Slides + 6 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040084294102929468",
        recap: WEEK0_RECAP,
        coreConcepts: [
          "Strategic Interdependence vs. Isolated Decision-Making",
          "What Game Theory Is (and Is NOT)",
          "The 5-Step Strategic Diagnosis Framework (Decision, Game, Structure, Analysis, Recommendation)",
          "Payoff Matrix (Normal Form) vs. Game Tree (Extensive Form) Timing Test",
          "Three-Phase Course Architecture (Map C2–C4, Shape C5–C7, Design C8–C11) + C12 Synthesis",
          "Assessment Architecture (40/20/40), AI Policy (Approach 1) & Active Study Discipline"
        ],
        businessCases: [
          "Orientation Case: Allocating $20M R&D Capital in an Enterprise Software Duopoly",
          "Six Core Business Inquiries Across Price Wars, Preemption, Auctions, Bargaining & Hidden Info",
          "Simultaneous vs. Sequential Timing Diagnostics & Weekly Case Memo Structure"
        ],
        slidePath: "./slides/week00.pdf",
        pageCount: 14,
        executiveSummary: [
          "Strategic Discipline: Business strategy without game theory reduces to wishful thinking—your move changes rivals' incentives, and their response changes your optimal decision.",
          "Diagnose Before Modelling: Apply the 5-Step Framework (Decision, Game, Structure, Analysis, Recommendation) and select a model only after diagnosing the strategic problem.",
          "Representation Matches Information Timing: Use simultaneous normal-form matrices when players choose without observing rivals' moves, and sequential extensive-form trees when later movers observe earlier actions.",
          "Course Roadmap & Active Mastery: Build matrices and trees yourself, stress-test one assumption to find boundary conditions, and follow Approach 1 independent reasoning standards."
        ],
        caseAnalysis: {
          title: "Executive Strategic Diagnosis: Allocating $20M R&D in a Software Duopoly",
          subtitle: "3-Part MBA Exam Problem • 5-Step Diagnosis Framework, Static DCF Trap & Break-Even Beliefs",
          scenario: "You are the Chief Strategy Officer of a mid-sized enterprise software provider allocating $20M in R&D and go-to-market capital across three mutually exclusive tracks: (1) Attack Enterprise against a well-capitalized incumbent (standalone DCF = +$14M NPV if incumbent accommodates, but −$8M NPV if incumbent launches a defensive bundle; incumbent nets $50M by retaliating vs. $32M by accommodating), (2) Race SMB against a venture-backed discounter (+$9M NPV if startup holds price, −$5M NPV if startup matches; startup prefers matching at −$2M vs. −$6M), or (3) Differentiate into Mid-Market Workflow Automation (+$11M NPV uncontested; neither rival pivots because a $15M re-architecture would lower incumbent profit to $42M < $50M and startup profit to $3M < $6M).",
          prompt: "Part A — Model Diagnosis: Apply the 5-Step Strategic Diagnosis Framework to identify why a sequential game tree (not an isolated DCF or simultaneous matrix) governs this $20M capital decision.\nPart B — Quantitative Equilibrium Calculation: Compute each rival's rational response and solve for the minimum belief probability p* of incumbent passivity required to prefer Attack Enterprise over Mid-Market Workflow.\nPart C — Sensitivity & Boundary-Condition Audit: Identify the exact structural or regulatory shock that would reverse your capital allocation recommendation.",
          solution: {
            equilibrium: "Optimal Allocation: Mid-Market Workflow Automation (+$11M NPV). Attacking Enterprise requires an unrealistic p* ≥ 19/22 ≈ 86.4% probability of incumbent passivity (rational p = 0%).",
            breakdown: "Part A (5-Step Diagnosis): Decision = allocate $20M across three tracks; Players = Your Firm, Enterprise Incumbent, SMB Startup; Structure = sequential (rivals observe your public launch and R&D roadmap before responding); Representation = Extensive-Form Game Tree.\nPart B (Quantitative Proof): Static DCF naively ranks Attack Enterprise (+$14M) > Mid-Market (+$11M) > SMB (+$9M). Solving rival nodes backward: Incumbent strictly prefers Retaliate ($50M > $32M), collapsing Attack Enterprise to −$8M; Startup strictly prefers Match (−$2M > −$6M), collapsing Race SMB to −$5M; neither rival profitably enters Mid-Market ($42M < $50M; $3M < $6M), preserving +$11M. Break-even passivity belief p* solves 14p + (−8)(1 − p) ≥ 11 ⟹ 22p ≥ 19 ⟹ p* = 19/22 ≈ 86.4%. Because rational passivity is 0% ≪ 86.4%, Mid-Market strictly dominates.\nPart C (Boundary Condition): The recommendation reverses only if antitrust anti-bundling enforcement or open-API data portability cuts the incumbent's retaliation payoff below accommodation ($32M), or raises your post-retaliation enterprise NPV above +$11M.",
            managerialTakeaway: "Static DCF treats rivals as passive scenery. Always fold rival best responses backward into your cash-flow forecast, and quantify the break-even belief p* to expose hidden wishful thinking."
          }
        }
      },
      {
        id: 1,
        title: "The Nature of Strategic Interaction",
        chineseTitle: "策略互動的本質與囚徒困境",
        status: "active",
        duration: "3 Hours • Lecture & Case Seminar",
        preReadingUrl: "https://x.com/kochiuyu/status/2040035988567888116",
        recap: WEEK1_RECAP,
        coreConcepts: [
          "Strategic Interdependence (Players, Actions, Payoffs)",
          "Simultaneous Moves (Information, Not Clock Time)",
          "Reading a 2×2 Payoff Matrix",
          "Best Responses (Hold the Rival Fixed)",
          "Strictly Dominant Strategies",
          "The Prisoner's Dilemma & Price Wars",
          "Solving the Game vs. Checking the Assumptions"
        ],
        businessCases: [
          "Pricing Game: High Price vs. Cut Price",
          "Food-Delivery Vouchers & Subsidy Wars",
          "AI Hardware & Compute Investment",
          "Airline Baggage Policy & Asymmetric Payoffs"
        ],
        slidePath: "./slides/week01.pdf",
        pageCount: 18,
        executiveSummary: [
          "Model Before Guessing: Start every strategic problem by naming the players, their available actions, and the payoffs under every combination—remembering that simultaneous play means choosing without observing the rival's move.",
          "Think in Best Responses & Spot Dominance: Hold the rival's choice fixed to find your best response. When one move beats every alternative regardless of what the rival does, it is strictly dominant—which can lock both firms into a Prisoner's Dilemma like (Cut, Cut) = (4, 4) instead of (High, High) = (8, 8).",
          "Question the Payoffs Before Trusting the Model: Real cases like food-delivery vouchers, AI hardware spending, and airline baggage policies show that changing customer reactions, cost asymmetries, or timing can break the dilemma and change the right strategy."
        ],
        caseAnalysis: {
          title: "Coca-Cola vs. Pepsi: The Multi-Billion Dollar Advertising Dilemma",
          subtitle: "Duopoly Market Share Warfare & Joint Profit Destruction",
          scenario: "Imagine both Coca-Cola and Pepsi are deciding their annual advertising budgets in a mature beverage market with fixed consumer demand ($10B total gross margin). If both choose a 'Normal Budget' ($1B spend each), they split the market evenly and net $4B profit each. If one firm unilaterally doubles spend to 'Aggressive Ad Blitz' ($2.5B spend) while the other remains at Normal, the aggressive firm captures 70% share (netting $4.5B profit) and the quiet firm gets crushed to 30% share ($2B profit). If both run 'Aggressive Ad Blitz', market shares remain 50-50, but each burns $2.5B in ads, leaving each with only $2.5B profit.",
          matrix: {
            player1: "Coca-Cola",
            player2: "Pepsi",
            actions: ["Normal Ad Spend ($1B)", "Aggressive Blitz ($2.5B)"],
            payoffs: [
              [["$4.0B", "$4.0B"], ["$2.0B", "$4.5B"]],
              [["$4.5B", "$2.0B"], ["$2.5B", "$2.5B"]]
            ]
          },
          prompt: "Part A — Model Diagnosis: Classify this annual advertising interaction by timing, information structure, and game archetype.\nPart B — Quantitative Equilibrium Calculation: Derive both firms' best-response functions, prove strict dominance, and calculate the exact annual industry profit destroyed relative to mutual restraint.\nPart C — Sensitivity & Boundary-Condition Audit: Calculate the minimum media-cost surge or advertising surcharge Δc above $2.5B on the Blitz tier that flips (Normal, Normal) into a self-enforcing Nash equilibrium.",
          solution: {
            equilibrium: "Unique Nash Equilibrium in Strictly Dominant Strategies: [Aggressive Blitz, Aggressive Blitz] = ($2.5B, $2.5B); $3.0B/yr joint profit destroyed. Reversal threshold: Δc > $0.5B (Blitz spend > $3.0B).",
            breakdown: "Part A (Diagnosis): One-shot simultaneous 2×2 game (ad upfronts are locked before observing rival campaigns) displaying a symmetric Prisoner's Dilemma ranking: T ($4.5B) > R ($4.0B) > P ($2.5B) > S ($2.0B).\nPart B (Best Responses & Surplus Loss): Hold Pepsi fixed: if Pepsi plays Normal, Coke compares $4.5B (Blitz) > $4.0B (Normal) → BR = Blitz; if Pepsi plays Blitz, Coke compares $2.5B (Blitz) > $2.0B (Normal) → BR = Blitz. By symmetry, Blitz is strictly dominant for both firms, yielding ($2.5B, $2.5B). Joint profit falls from $4.0B + $4.0B = $8.0B to $2.5B + $2.5B = $5.0B, destroying exactly $3.0B in annual industry surplus.\nPart C (Sensitivity Threshold): If media inflation or an ad-spend tax adds cost Δc to the Blitz strategy, unilateral Blitz yields $4.5B − Δc and mutual Blitz yields $2.5B − Δc. Normal beats Blitz against Normal when $4.0B > $4.5B − Δc ⟹ Δc > $0.5B, and beats Blitz against Blitz when $2.0B > $2.5B − Δc ⟹ Δc > $0.5B. Thus any incremental Blitz cost above $0.5B (pushing Blitz spend past $3.0B) flips Normal into a strictly dominant strategy.",
            managerialTakeaway: "In mature duopolies, pure share-of-voice ad arms races are negative-sum. Leading brands escape by shifting spend toward market-expanding SKU innovation, exclusive foodservice contracts, or repeated-horizon restraint."
          }
        }
      },
      {
        id: 2,
        title: "Games with Sequential Moves",
        chineseTitle: "序貫博弈與向後歸納法",
        status: "active",
        duration: "19 Core Slides + 12 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040208298969047342",
        recap: WEEK2_RECAP,
        coreConcepts: [
          "Simultaneous vs. Sequential Moves (Observation & Order)",
          "Reading & Constructing a Game Tree",
          "Backward Induction (Solve Later Decisions First)",
          "Credible vs. Non-Credible Threats",
          "Action vs. Complete Strategy",
          "First-Mover Advantage (Commitment & Position)",
          "Second-Mover Advantage (Information & Flexibility)"
        ],
        businessCases: [
          "Entry Game: Enter vs. Stay Out & Fight vs. Accommodate",
          "Extended Entry Game: Remain vs. Withdraw After Fight",
          "Technology Launch Timing (Commit Early vs. Wait & Learn)",
          "Platform Entry Modes & Regulatory Responses",
          "Optional Extension: The Foldable-Phone Decision"
        ],
        slidePath: "./slides/week02.pdf",
        pageCount: 19,
        executiveSummary: [
          "Read Forward, Solve Backward: A game tree records who moves, what they observe, and terminal payoffs. Solve the last player's decision first, then fold backward to choose the opening move.",
          "Test Threat Credibility at the Decision Node: An incumbent's threat to Fight fails when Accommodate gives a higher continuation payoff (3 > 1). A complete strategy must specify choices even at nodes off the predicted path.",
          "Timing Advantage Depends on the Mechanism: Moving first wins when early commitment reshapes the follower's response (5 > 2); moving later wins when information, learning, and flexibility outweigh early commitment (6 > 5)."
        ],
        caseAnalysis: {
          title: "Netflix vs. Blockbuster: The Backward Induction of Digital Distribution",
          subtitle: "Analyzing Strategic Inertia & Sunk Asset Attachment",
          scenario: "In the early 2000s, Netflix launched unlimited DVD mail subscriptions with no late fees. Blockbuster generated over $800M annually (nearly 16% of total revenue) from retail late fees. Netflix moved first by introducing a subscription model. Blockbuster faced a sequential choice at its decision node: (1) Ignore/Dismiss Netflix as a niche mailing service, (2) Launch a competing online subscription and eliminate in-store late fees (Blockbuster Total Access), cannibalizing its own high-margin core profit engine.",
          treeDescription: "Node 1 (Netflix): [Launch Mail Subscription]. Node 2 (Blockbuster): [Cannibalize Core & Eliminate Late Fees] vs. [Preserve In-Store Cash Flow]. Terminal Payoffs: If Blockbuster cannibalizes early: Blockbuster survives with $500M valuation, Netflix captured at $100M buyout. If Blockbuster delays and defends cash flow: Netflix scales network effects, Blockbuster enters Chapter 11 bankruptcy ($0M), Netflix dominates ($100B+ market cap).",
          prompt: "Part A — Model Diagnosis: Map this rivalry as an extensive-form game tree and explain the difference between Blockbuster's complete contingent strategy and its observed action.\nPart B — Quantitative Equilibrium Calculation: Solve the tree via backward induction under long-term shareholder payoffs ($500M vs. $0M), then calculate the critical management horizon weight w* if executives weigh long-term equity value ($500M) against preserving $400M in near-term franchisee/EBITDA late-fee bonuses.\nPart C — Sensitivity & Boundary-Condition Audit: Identify the governance restructuring or M&A move that would have reversed Blockbuster's optimal response at Node 2.",
          solution: {
            equilibrium: "Shareholder SPE: Blockbuster Cannibalizes ($500M > $0M). Actual Agency SPE: Blockbuster Delays whenever management weight w < w* = 0.80, enabling Netflix's $100B+ dominance.",
            breakdown: "Part A (Sequential Structure): Node 1 (Netflix: Launch No-Late-Fee Subscription vs. Stay Out) → Node 2 (Blockbuster: Cannibalize Core vs. Defend Late Fees). A complete strategy for Blockbuster must specify its response even off the equilibrium path so Netflix can evaluate whether entry will be punished.\nPart B (Backward Induction & Agency Wedge): Under true shareholder NPV, at Node 2 Blockbuster compares Cannibalize ($500M) > Defend ($0M), which would cap Netflix at a $100M exit. However, because Blockbuster's executives and franchisees weighted near-term late-fee preservation ($400M over two bonus cycles) against long-term equity value ($500M) with horizon weight w, Blockbuster rationally chooses Cannibalize only if 500w > 400 ⟹ w > 400/500 = 0.80. With short-term governance (w < 0.80), Defend becomes Blockbuster's subgame-perfect choice at Node 2; anticipating this, Netflix launches and scales unchecked.\nPart C (Reversal Condition): Separating digital into an autonomous subsidiary with 5-year equity-only incentives (pushing w > 0.80), or acquiring Netflix for $50M in 2000 (locking in $500M − $50M = $450M net value > $0M), would have reversed Node 2 and foreclosed the disruptor.",
            managerialTakeaway: "When attacking an entrenched leader, design your business model so the incumbent's rational defense requires destroying its highest-margin cash cow—agency friction and franchise politics will turn their threat to fight into non-credible delay."
          }
        }
      },
      {
        id: 3,
        title: "Simultaneous Competition",
        chineseTitle: "同時競爭：最佳回應、納什均衡與重複剔除",
        status: "active",
        duration: "20 Core Slides + 10 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040209356831199262",
        recap: WEEK3_RECAP,
        coreConcepts: [
          "Simultaneous Moves (Observation vs. Clock Time)",
          "Best Response (Conditional on Rival's Choice)",
          "Pure-Strategy Nash Equilibrium (Mutual Best Responses)",
          "Dominant Strategy vs. Nash Equilibrium",
          "Three Patterns: One, Two, or No Pure Equilibrium",
          "Iterated Elimination of Strictly Dominated Strategies (IESDS)",
          "Strategic Stability vs. Collective Desirability"
        ],
        businessCases: [
          "Opening Decision: Capacity Competition (High vs. Low)",
          "One Pure Equilibrium: Price Competition (Cut vs. Maintain)",
          "Two Pure Equilibria: Product Standards (Standard A vs. B)",
          "No Pure Equilibrium: Competitive Positioning (Segment A vs. B)",
          "Worked 3×3 Matrix: Iterated Elimination & Real Pricing / Feature Battles"
        ],
        slidePath: "./slides/week03.pdf",
        pageCount: 20,
        executiveSummary: [
          "Mark Best Responses One Player at a Time: Hold the rival's strategy fixed, compare first (blue) payoffs vertically for Row and second (red) payoffs horizontally for Column; cells where marks overlap are pure-strategy Nash equilibria.",
          "Recognise Three Equilibrium Patterns & Prune Dominated Moves: Games can have one (Price Competition), two (Product Standards), or no pure equilibria (Competitive Positioning), and larger matrices can be simplified step by step via Iterated Elimination of Strictly Dominated Strategies.",
          "Defend the Business Logic Behind the Payoffs: Strategic stability does not guarantee collective desirability (High–High vs. Low–Low), and mechanical matrix solving is only persuasive when the underlying payoff rankings match real firm incentives."
        ],
        caseAnalysis: {
          title: "Airbus vs. Boeing: Wide-Body Capacity Allocation & Duopoly Preemption",
          subtitle: "Cournot Competition & Capacity Commitment in Global Aviation",
          scenario: "Airbus and Boeing are setting their annual wide-body production schedules (A350 vs. B787). The global commercial airline market can absorb 120 aircraft annually at premium lease yields ($8.0B profit each if both maintain Moderate Capacity). If one manufacturer unilaterally expands to High Capacity (80 aircraft) while the other stays Moderate (60 aircraft), the aggressive builder captures 65% market share ($10.0B profit) while the conservative builder suffers excess inventory ($2.0B profit). If both expand to High Capacity (160 total aircraft), oversupply depresses aircraft market prices, slashing profits to $4.0B each.",
          matrix: {
            player1: "Airbus",
            player2: "Boeing",
            actions: ["Moderate Capacity (60 Units)", "High Capacity (80 Units)"],
            payoffs: [
              [["$8.0B", "$8.0B"], ["$2.0B", "$10.0B"]],
              [["$10.0B", "$2.0B"], ["$4.0B", "$4.0B"]]
            ]
          },
          cellLabels: [
            ["Joint Welfare Max", "Boeing Preempts"],
            ["Airbus Preempts", "★ Nash Equilibrium"]
          ],
          cellDescriptions: [
            [
              "[Moderate, Moderate] — Joint Surplus Maximum ($8.0B, $8.0B): Both manufacturers exercise output discipline at 60 units each, sustaining high market lease yields. Total industry profit is maximized at $16.0B. However, this is NOT a Nash equilibrium: either manufacturer has an individual temptation to expand to 80 units to capture $10.0B.",
              "[Moderate, High] — Asymmetric Expansion ($2.0B, $10.0B): Boeing preempts the delivery slots by expanding to 80 units, generating $10.0B while leaving Airbus under-scaled at $2.0B. Airbus's immediate rational best response is to expand to High Capacity as well, moving the game to ($4.0B, $4.0B)."
            ],
            [
              "[High, Moderate] — Asymmetric Expansion ($10.0B, $2.0B): Airbus scales assembly lines to 80 units ($10.0B) while Boeing remains passive at 60 units ($2.0B). Boeing's rational best response is to retaliate with High Capacity, shifting the outcome to ($4.0B, $4.0B).",
              "[High, High] — Nash Equilibrium in Strictly Dominant Strategies ($4.0B, $4.0B): High Capacity is a strictly dominant strategy for both Airbus and Boeing ($10B > $8B; $4B > $2B). The commercial market becomes saturated with 160 aircraft, cutting profit in half and destroying $8.0B in cumulative industry surplus."
            ]
          ],
          prompt: "Part A — Model Diagnosis: Classify this wide-body build-rate game, verify whether IESDS solves it uniquely, and explain why strategic stability diverges from joint profit maximization.\nPart B — Quantitative Equilibrium Calculation: Solve for the unique Nash equilibrium, quantify total industry surplus destroyed, and compute the minimum repeated-game discount factor δ* needed to sustain (Moderate, Moderate).\nPart C — Sensitivity & Boundary-Condition Audit: Calculate the minimum overtime/engine-bottleneck surcharge ΔC on units 61–80 that eliminates the temptation to expand and restores Moderate Capacity in a one-shot game.",
          solution: {
            equilibrium: "Unique Pure-Strategy Nash Equilibrium (IESDS): [High Capacity, High Capacity] = ($4.0B, $4.0B); $8.0B surplus destroyed. Escape thresholds: repeated δ* = 1/3 ≈ 0.333 or one-shot surcharge ΔC > $2.0B.",
            breakdown: "Part A (Diagnosis & IESDS): Simultaneous quantity/capacity game (strategic substitutes in Cournot framing). Moderate Capacity is strictly dominated by High Capacity for both players ($10.0B > $8.0B; $4.0B > $2.0B). Round 1 of IESDS eliminates Moderate for both firms, leaving a dominance-solvable unique Nash equilibrium at [High, High].\nPart B (Equilibrium & Dynamic Escape): Mutual High Capacity yields ($4.0B, $4.0B) = $8.0B total versus $16.0B at [Moderate, Moderate], destroying $8.0B in industry surplus. If firms compete repeatedly over delivery cycles, Grim Trigger sustains Moderate whenever δ ≥ (T − R)/(T − P) = (10 − 8)/(10 − 4) = 2/6 = 1/3 ≈ 0.333.\nPart C (One-Shot Cost Reversal): To make Moderate Capacity strictly dominant without repetition, an overtime or engine-allocation surcharge ΔC on the incremental 20-aircraft expansion must satisfy both 10 − ΔC < 8 and 4 − ΔC < 2 ⟹ ΔC > $2.0B. Shared Tier-1 engine bottlenecks (CFM, Rolls-Royce) and steep liquidated-damages clauses act as structural governors that push effective expansion cost above $2.0B.",
            managerialTakeaway: "Capacity discipline fails when unilateral expansion is cheap. Aerospace duopolists preserve margins through multi-year non-cancellable order backlogs and shared upstream bottlenecks that raise marginal expansion costs above the unilateral temptation gain."
          }
        }
      },
      {
        id: 4,
        title: "Mixed Strategies",
        chineseTitle: "混合策略：隨機化、預期收益與無差異原則",
        status: "active",
        duration: "21 Core Slides + 7 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040211996885532677",
        recap: WEEK4_RECAP,
        coreConcepts: [
          "Pure vs. Mixed Strategies & Unpredictability",
          "Best-Response Cycling (No Pure Equilibrium)",
          "Expected Payoff & Cardinal Utility Values",
          "The Indifference Condition (Cross-Player Equations)",
          "Solving 2×2 Mixed-Strategy Nash Equilibria (p and q)",
          "Verification by Substitution & Support Checks",
          "Managerial Benefits, Costs & Implementation Risks of Randomisation"
        ],
        businessCases: [
          "Opening Intuition: Rock, Paper, Scissors (1/3 Uniform Mix)",
          "Coffee Chain Promotion Timing (Mon vs. Wed: p = 0.25, q = 0.60)",
          "Application 1: Real-Firm Promotion or Positioning Game",
          "Application 2: Inspection, Auditing & Deterrence",
          "Optional Extension: The BOGO Promotion Game"
        ],
        slidePath: "./slides/week04.pdf",
        pageCount: 21,
        executiveSummary: [
          "Randomisation Removes Exploitable Patterns: When best responses cycle with no overlapping cell (Rock–Paper–Scissors, Promotion Timing), choosing any single action deterministically invites counter-exploitation.",
          "Equalise the Opponent's Payoffs, Not Your Own: Your equilibrium mix p is solved from the column player's indifference equations (p = 0.25), and your rival's mix q is solved from your own payoffs (q = 0.60)—never assume 50–50.",
          "Interpret the Counter-Intuition & Weigh Implementation Costs: Because Monday offers larger traffic, the rival defends Monday more often (60%), leading the chain to promote more often on Wednesday (75%); in practice, weigh surprise against operational complexity and customer confusion."
        ],
        caseAnalysis: {
          title: "Coffee Chain Promotion Timing: Monday vs. Wednesday",
          subtitle: "Official Lecture Case (Slides 5–13) • Mixed Strategies & Indifference",
          scenario: "A prominent coffee chain chooses whether to launch its primary weekly discount promotion on Monday or Wednesday. Its main rival simultaneously chooses which day to deploy and staff a counter-promotional defensive campaign. Monday offers greater baseline foot-traffic demand than Wednesday. A prepared defense limits the promotion's effectiveness (yielding 3 each on Mon-Mon; 3 for chain and 2 for rival on Wed-Wed). However, preparing defensive campaigns is costly and fixed: if the rival prepares on the wrong day, it wastes resources, giving the chain a wide-open market (6, 0 on Mon-Wed; 5, 1 on Wed-Mon). Because every predictable choice can be counter-exploited, pure-strategy best responses cycle indefinitely.",
          matrix: {
            player1: "Coffee Chain",
            player2: "Rival Chain",
            actions: ["Promote Monday", "Promote Wednesday"],
            payoffs: [
              [["3", "3"], ["6", "0"]],
              [["5", "1"], ["3", "2"]]
            ]
          },
          cellLabels: [
            ["Mon Defense Active", "Chain Captures Mon Peak"],
            ["Rival Defends Wrong Day", "Wed Defense Active"]
          ],
          cellDescriptions: [
            [
              "[Promote Mon, Prepare Mon] — High Demand Defense Active (3, 3): Monday has peak baseline traffic. Both firms expend resources, resulting in balanced gains (3, 3). The chain wishes to switch to Wednesday to evade defense; the rival wishes to maintain Monday.",
              "[Promote Mon, Prepare Wed] — Chain Captures Monday Peak (6, 0): The coffee chain captures the full Monday demand peak completely undefended, generating payoff 6 while the rival earns 0 from wasted preparation."
            ],
            [
              "[Promote Wed, Prepare Mon] — Rival Defends Wrong Day (5, 1): The chain promotes on Wednesday when the rival is positioned on Monday. The chain earns 5 while the rival gets 1 from salvage customer traffic.",
              "[Promote Wed, Prepare Wed] — Wednesday Defense Active (3, 2): The rival anticipates Wednesday promotion, capping chain payoff at 3 and rival payoff at 2."
            ]
          ],
          prompt: "Part A — Model Diagnosis: Prove via best-response cycling that no pure-strategy Nash equilibrium exists and state why cardinal payoffs (not merely ordinal rankings) are mandatory here.\nPart B — Quantitative Equilibrium Calculation: Using the Cross-Player Indifference Principle, derive the exact equilibrium mixes p* (Chain) and q* (Rival) plus both firms' expected payoffs.\nPart C — Sensitivity & Boundary-Condition Audit: Suppose an office return-to-work surge lifts the Chain's undefended Monday payoff from 6 to 8 (all other payoffs unchanged). Recalculate p*, q*, and E[Chain], and explain the counter-intuitive comparative static.",
          solution: {
            equilibrium: "Baseline MSNE: p* = 0.25 (Mon) / 0.75 (Wed), q* = 0.60 (Mon) / 0.40 (Wed); E[Chain] = 4.2, E[Rival] = 1.5. Sensitivity (Mon payoff 6 → 8): p* stays 0.25; q* rises to 5/7 ≈ 71.4%; E[Chain] rises to 31/7 ≈ 4.43.",
            breakdown: "Part A (Cycling & Cardinality): Best responses cycle endlessly: (Mon, Mon) → (Wed, Mon) → (Wed, Wed) → (Mon, Wed) → (Mon, Mon). Because expected payoffs weight exact numeric gaps, only cardinal profit numbers determine valid mixing probabilities.\nPart B (Baseline Derivation): Equalise Rival's payoffs to find Chain's p*: 3p + 1(1 − p) = 0p + 2(1 − p) ⟹ 1 + 2p = 2 − 2p ⟹ 4p = 1 ⟹ p* = 0.25 (25% Mon, 75% Wed); E[Rival] = 1 + 2(0.25) = 1.5. Equalise Chain's payoffs to find Rival's q*: 3q + 6(1 − q) = 5q + 3(1 − q) ⟹ 6 − 3q = 3 + 2q ⟹ 5q = 3 ⟹ q* = 0.60 (60% Mon, 40% Wed); E[Chain] = 6 − 3(0.60) = 4.2.\nPart C (Comparative Static Shock): Raising Chain's (Mon, Wed) payoff from 6 to 8 leaves Rival's payoffs untouched, so Chain's optimal mix p* remains UNCHANGED at 0.25! Instead, Rival must defend Monday more aggressively to restore Chain's indifference: 3q + 8(1 − q) = 5q + 3(1 − q) ⟹ 8 − 5q = 3 + 2q ⟹ 7q = 5 ⟹ q* = 5/7 ≈ 71.4%, and E[Chain] = 3 + 2(5/7) = 31/7 ≈ 4.43.",
            managerialTakeaway: "Cross-Player Comparative Static Axiom: Making your own Monday promotion more lucrative does NOT make you promote more on Monday in equilibrium—it forces your rival to guard Monday harder (60% → 71.4%), while your profit rises via higher expected Wednesday and Monday returns."
          }
        }
      },
      {
        id: 5,
        title: "Commitment and Strategic Moves",
        chineseTitle: "戰略承諾、可信度與改變未來誘因",
        status: "active",
        duration: "21 Core Slides + 9 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040215057498620112",
        recap: WEEK5_RECAP,
        coreConcepts: [
          "Strategic Commitment vs. Cheap Talk",
          "Credibility & Backward Induction at Future Nodes",
          "Costly Signals vs. Commitment Devices",
          "Pure Sunk Costs vs. Changed Continuation Incentives",
          "Four Commitment Devices (Capacity, Contract, Delegation, Architecture)",
          "Complete Multi-Stage Entry-Commitment Game (Net Value 4 > 3)",
          "Commitment vs. Flexibility Trade-off & Quality Checklist"
        ],
        businessCases: [
          "Baseline Entry Game: Enter & Accommodate (4, 3)",
          "Supply-Contract Commitment & Complete Multi-Stage Tree (2, 4)",
          "Application 1: Capacity or Supplier Commitment",
          "Application 2: When a Long-Term Contract Backfires",
          "Optional Extension: The AI Infrastructure Decision"
        ],
        slidePath: "./slides/week05.pdf",
        pageCount: 21,
        executiveSummary: [
          "Commitment Changes the Game; Cheap Talk Does Not: A verbal threat to Fight fails when Accommodate yields a higher continuation payoff (3 > 1); credibility requires an earlier, observable, costly-to-reverse change to future payoffs or actions.",
          "Solve Before, Change the Game, Solve Again, Compare Net Value: A visible supply contract (cost 1) flips post-entry incentives to Fight (4 > 2), deters entry (2 > 0), and raises net incumbent payoff from 3 to 4.",
          "Separate Sunk Costs from Commitment & Weigh Flexibility: A common unrecoverable expense cancels out of later choices; the best commitment is the least costly reliable change that survives environmental uncertainty."
        ],
        caseAnalysis: {
          title: "Entry Deterrence & Credible Capacity Commitment",
          subtitle: "Official Lecture Case (Slides 3, 11–13, 22–26) • Sequential Move & Backward Induction",
          scenario: "A prospective Entrant decides whether to Enter or Stay Out of a profitable market dominated by an established Incumbent. If the entrant stays out, the incumbent retains monopoly profit (5, 0). If the entrant enters, the incumbent chooses whether to Fight (damaging price war) or Accommodate (duopoly). In the baseline game without commitment, Fighting yields (-1, -1) and Accommodating yields (2, 2) to each; since 2 > -1, accommodating is subgame-perfect, so the entrant enters. However, the incumbent can invest upfront K = 1 in dedicated capacity or take-or-pay supplier contracts. This shifts the continuation game such that Fighting becomes optimal (yielding 0 > -1), credibly deterring the entrant and yielding a net monopoly profit of 5 - 1 = 4.",
          matrix: {
            player1: "Prospective Entrant",
            player2: "Incumbent Monopolist",
            actions: ["Enter Market", "Stay Out"],
            payoffs: [
              [["-1", "0"], ["2", "-1"]],
              [["0", "4"], ["0", "4"]]
            ]
          },
          cellLabels: [
            ["Credible War (Post-Commitment)", "Accommodate (Post-Commitment)"],
            ["Entry Deterred (Monopoly Net of K=1)", "Entry Deterred (Monopoly Net of K=1)"]
          ],
          cellDescriptions: [
            [
              "[Enter, Fight] — Post-Commitment Price War (-1, 0): With dedicated capacity, incumbent marginal costs are low, making fighting optimal (0 > -1). The entrant incurs severe entry losses (-1).",
              "[Enter, Accommodate] — Accommodate Under Commitment (2, -1): Accommodation under expanded capacity yields lower net return (-1) than fighting (0)."
            ],
            [
              "[Stay Out, High Capacity] — Entry Deterred (0, 4): Foreseeing certain price war upon entry, the entrant stays out (0 > -1). The incumbent secures monopoly profit minus commitment cost: 5 - 1 = 4.",
              "[Stay Out, Baseline] — Entry Deterred (0, 4): Baseline deterrent state yielding 4 to incumbent and 0 to entrant."
            ]
          ],
          prompt: "Part A — Model Diagnosis: Distinguish a pure sunk cost from a payoff-relevant strategic commitment, and state the four credibility pillars required to turn an empty Fight threat into deterrence.\nPart B — Quantitative Equilibrium Calculation: Solve both the baseline subgame (without K) and the post-commitment subgame (with K = 1) via backward induction, proving why net incumbent profit doubles from 2 to 4.\nPart C — Sensitivity & Boundary-Condition Audit: Find (i) the maximum upfront commitment cost K_max that remains strictly profitable, and (ii) the maximum irrational entry-mistake probability ε_max (at K = 1) before inflexible commitment underperforms baseline accommodation.",
          solution: {
            equilibrium: "Baseline SPE: (Enter, Accommodate) = (2, 2). Post-Commitment SPE (K = 1): (Commit, Stay Out) = (4, 0). Bounds: K_max < 3; irrational entry tolerance ε_max < 50%.",
            breakdown: "Part A (Credibility vs. Sunk Cost): A pure sunk cost subtracts K identically from every post-entry branch and cannot alter future decisions. A true commitment must be prior, observable, costly to reverse, and asymmetric across continuation branches (lowering marginal fighting cost relative to accommodation).\nPart B (Two-Stage Backward Induction): Baseline: at post-entry node, Incumbent prefers Accommodate (2 > −1), so threat to Fight is cheap talk; Entrant enters (2 > 0) → outcome (2, 2). With K = 1: dedicated capacity lifts post-entry Fight to net 1 − 1 = 0 while Accommodate falls to 0 − 1 = −1. Now Fight is strictly optimal (0 > −1); foreseeing −1 < 0, Entrant chooses Stay Out, giving Incumbent net monopoly payoff 5 − 1 = 4 > 2.\nPart C (Boundary Conditions): (i) Because K cancels out of (1 − K) > (0 − K), deterrence stays credible for all K, and remains net-profitable iff 5 − K > 2 ⟹ K < 3 (K_max = 3). (ii) If a misinformed rival enters anyway with probability ε (at K = 1), Incumbent's expected payoff under commitment is (1 − ε)(4) + ε(0) = 4(1 − ε), which beats baseline accommodation (2) only if 4(1 − ε) > 2 ⟹ ε < 50%.",
            managerialTakeaway: "Commitment trades flexibility for deterrence. Always verify that the upfront cost K stays below the deterrence surplus (K < π_M − π_D) and stress-test against demand downturns or irrational entrants who might trigger the costly war anyway."
          }
        }
      },
      {
        id: 6,
        title: "Repeated Games",
        chineseTitle: "重複博弈：合作、懲罰與未來的價值",
        status: "active",
        duration: "21 Core Slides + 11 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040215365813498301",
        recap: WEEK6_RECAP,
        coreConcepts: [
          "Stage Game vs. Repeated Game",
          "Finite-Horizon Unraveling via Backward Induction",
          "Finite, Indefinite, and Infinite Horizons",
          "Grim Trigger vs. Tit for Tat Strategies",
          "The Discount Factor δ & Geometric-Series Valuation",
          "Minimum Cooperation Threshold (δ ≥ 1/3 & General Formula)",
          "Asymmetric Dual Thresholds, Monitoring Noise & Recovery"
        ],
        businessCases: [
          "Repeated Price Competition (Maintain vs. Discount: δ ≥ 1/3)",
          "Application 1: Long-Term Buyer–Supplier Relationship",
          "Application 2: Asymmetric Buyer & Supplier Thresholds",
          "Optional Extension: Design a Repeated Business Relationship"
        ],
        slidePath: "./slides/week06.pdf",
        pageCount: 21,
        executiveSummary: [
          "Repetition Makes the Future Discipline the Present: A known final period unravels cooperation backward to period 1, whereas an ongoing indefinite horizon allows future rewards and punishments to sustain Maintain–Maintain (4, 4).",
          "Compare Discounted Cooperation Against One-Time Deviation: Under Grim Trigger, V_C = 4/(1 − δ) beats V_D = 5 + 2δ/(1 − δ) whenever δ ≥ 1/3 (and in general whenever δ ≥ (T − R)/(T − P)).",
          "Design for Asymmetry, Monitoring & Recovery: Asymmetric partners require two separate no-deviation checks, and under imperfect observation firms need clear attribution and forgiving recovery rules rather than accidental permanent punishment."
        ],
        caseAnalysis: {
          title: "Tacit Collusion & Grim Trigger in Duopoly Pricing & Shipping Alliances",
          subtitle: "Executive Dynamic Game Analysis • Folk Theorem & Tacit Cooperation",
          scenario: "Two competing firms in a duopoly face the choice between maintaining price margins (4, 4) and secretly discounting (5, 1). If both discount, a price war breaks out, driving payoffs to (2, 2). The firms interact repeatedly with discount factor delta. The firms consider a Grim Trigger punishment strategy to preserve margin cooperation.",
          matrix: {
            player1: "Your Firm",
            player2: "Rival Firm",
            actions: ["Maintain Price", "Secret Discount"],
            payoffs: [
              [["4", "4"], ["1", "5"]],
              [["5", "1"], ["2", "2"]]
            ]
          },
          cellLabels: [
            ["Cooperative High-Margin (4, 4)", "Sucker Payoff (1, 5)"],
            ["Temptation to Discount (5, 1)", "Price War Trap (2, 2)"]
          ],
          cellDescriptions: [
            [
              "[Maintain, Maintain] — Mutual Cooperation (4, 4): Both protect margin and share customer demand equally.",
              "[Maintain, Discount] — Rival Cheats (1, 5): The rival steals market share via secret discounts; maintainer loses demand."
            ],
            [
              "[Discount, Maintain] — You Cheat (5, 1): You capture unilateral windfall customers, earning temptation payoff 5.",
              "[Discount, Discount] — Punished Equilibrium (2, 2): Both firms fight a margin-destroying price war."
            ]
          ],
          prompt: "Part A — Model Diagnosis: Explain why an indefinite horizon (δ < 1) avoids finite-horizon backward-induction unraveling, and verify why Grim Trigger is subgame-perfect in this stage game.\nPart B — Quantitative Equilibrium Calculation: Using geometric-series continuation values V_C and V_D, solve for the minimum discount factor δ* required to sustain (Maintain, Maintain) under immediate detection.\nPart C — Sensitivity & Boundary-Condition Audit: Suppose secret B2B rebates create a 1-period detection lag so a defector enjoys T = 5 for TWO consecutive periods before Grim Trigger fires. Derive the new minimum discount factor δ_lag* and quantify the governance impact.",
          solution: {
            equilibrium: "Immediate Detection: δ* = (5 − 4)/(5 − 2) = 1/3 ≈ 0.333. With 1-Period Detection Lag: δ_lag* = √(1/3) ≈ 0.577 (+73% higher patience required).",
            breakdown: "Part A (Horizon & Subgame Perfection): In a known T-period game, both firms defect in period T and cooperation unravels back to period 1. Under an indefinite horizon with continuation factor δ, Grim Trigger is subgame-perfect because permanent (Discount, Discount) = (2, 2) is itself a stage-game Nash equilibrium—no firm regrets carrying out punishment.\nPart B (Baseline Derivation): V_C = 4/(1 − δ) and V_D = 5 + 2δ/(1 − δ). Cooperation holds iff 4/(1 − δ) ≥ 5 + 2δ/(1 − δ) ⟹ 4 ≥ 5(1 − δ) + 2δ = 5 − 3δ ⟹ 3δ ≥ 1 ⟹ δ ≥ 1/3 ≈ 0.333.\nPart C (1-Period Detection Lag): With a 1-period reporting lag, a cheater captures T = 5 in both t = 0 and t = 1 before punishment starts at t = 2: V_D(lag) = 5 + 5δ + 2δ²/(1 − δ). Setting V_C ≥ V_D(lag) and multiplying by (1 − δ): 4 ≥ (5 + 5δ)(1 − δ) + 2δ² = 5 − 5δ² + 2δ² = 5 − 3δ² ⟹ 3δ² ≥ 1 ⟹ δ ≥ √(1/3) ≈ 0.577. Slow market transparency nearly doubles the patience required to deter secret discounting.",
            managerialTakeaway: "Tacit discipline depends as much on observability speed as on patience. Reducing price-reporting lags (public rate cards, frequent indexation) lowers δ* dramatically, whereas noisy markets require forgiving finite punishments to avoid accidental permanent wars."
          }
        }
      },
      {
        id: 7,
        title: "Auctions I: Bidding, Information, and Auction Rules",
        chineseTitle: "拍賣與競價策略（上）：競價、資訊與拍賣規則",
        status: "active",
        duration: "28 Core Slides + 5 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040217851693609308",
        recap: WEEK7_RECAP,
        coreConcepts: [
          "Auctions as Allocation-and-Payment Mechanisms",
          "Private Values vs. Common Values",
          "Four Standard Formats (First-Price, Second-Price, English, Dutch)",
          "Second-Price Truthful Bidding (Weak Dominance & Cutoff vs. Payment)",
          "First-Price Bid-Shading Trade-off",
          "Revenue Equivalence Benchmark & Winner's Curse",
          "Proxy Bidding, Digital Ads, Spectrum Packages & Reverse Procurement"
        ],
        businessCases: [
          "Opening Decision: A Licence Worth HK$100,000 (Rule A vs. Rule B)",
          "Worked Checks: Underbidding (100 vs. 80) & Overbidding (100 vs. 110)",
          "Proxy Bidding, Digital Advertising & Spectrum Licences",
          "Reverse Auctions & Price–Quality Procurement Scoring",
          "Next-Class Application: HK$50/Click Digital Ad Opportunity"
        ],
        slidePath: "./slides/week07.pdf",
        pageCount: 28,
        executiveSummary: [
          "Read the Payment Rule First: Auctions pair an allocation rule with a payment rule. In a private-value second-price auction, your bid sets the winning cutoff while a rival's bid sets payment—making truthful bidding weakly dominant.",
          "Shade Strategically in First-Price Auctions & Beware the Winner's Curse: Paying your own bid requires balancing winning probability against surplus; in common-value auctions, winning itself signals an optimistic estimate.",
          "Real-World Design Goes Beyond Benchmark Equivalence: Revenue equivalence is a benchmark under risk neutrality, symmetry, and independent values—in practice, proxy increments, ad relevance, spectrum complementarity, and procurement quality scores shape performance."
        ],
        caseAnalysis: {
          title: "The Commercial License Allocation: Rule A (First-Price) vs. Rule B (Second-Price)",
          subtitle: "Strategic Bid Shading vs. Truthful Revelation in Government Concessions",
          scenario: "A municipal transport authority allocates one exclusive commercial operating license. Your firm values the license at HK$100,000 based on projected operational cash flows. A competing rival values the license based on their own proprietary fleet costs. Valuations are private and independently distributed over [HK$0, HK$100,000]. The authority considers two mechanism rules: Rule A (First-Price Sealed Bid, where the highest bid wins and pays their own bid) and Rule B (Second-Price Sealed Bid, where the highest bid wins and pays the highest losing bid).",
          prompt: "Part A — Model Diagnosis: Classify the valuation environment (IPV vs. common value) and explain how separating allocation from payment drives truthful weak dominance under Rule B.\nPart B — Quantitative Equilibrium Calculation: For n = 2 symmetric risk-neutral bidders on U[0, HK$100k] with your valuation v = HK$100,000, derive the optimal bid and expected bidder surplus under Rule A (FPA) vs. Rule B (SPA), confirming Revenue Equivalence.\nPart C — Sensitivity & Boundary-Condition Audit: Recalculate optimal bids and expected surplus if competition increases from n = 2 to n = 5 bidders, and state which assumption reversal makes Rule A generate strictly higher seller revenue than Rule B.",
          solution: {
            equilibrium: "n = 2: Rule A b* = HK$50,000 (surplus HK$50,000); Rule B b* = HK$100,000 (expected payment HK$50,000, surplus HK$50,000). n = 5: Rule A b* = HK$80,000, Rule B b* = HK$100,000 (expected surplus HK$20,000 each).",
            breakdown: "Part A (Mechanism Anatomy): Independent Private Values (fleet costs are firm-specific). Under Rule B (Vickrey/SPA), your bid affects only whether you win, never what you pay—underbidding risks losing profitable outcomes, while overbidding risks paying above HK$100k. Thus b*(v) = v is weakly dominant.\nPart B (Bayes-Nash & Revenue Equivalence at n = 2): Under Rule A (FPA) with symmetric rival shading b_2(v_2) = [(n − 1)/n]v_2 = v_2/2, your optimal bid is b*(100k) = (1/2)(HK$100,000) = HK$50,000. Because rival's equilibrium bid is at most HK$50,000, bidding HK$50,000 wins with 100% probability and nets HK$100,000 − HK$50,000 = HK$50,000 surplus. Under Rule B (SPA), bidding HK$100,000 wins with 100% probability and pays E[v_2] = HK$50,000, also netting HK$50,000 surplus—directly confirming Revenue Equivalence.\nPart C (Competition & Risk-Aversion Reversal): At n = 5, Rule A shading shrinks to b*(100k) = (4/5)(HK$100k) = HK$80,000 (netting HK$20,000 surplus); Rule B bid stays HK$100,000 while expected second-highest valuation rises to (4/5)(HK$100k) = HK$80,000 (also HK$20,000 surplus). If bidders are risk-averse instead of risk-neutral, bidders in Rule A bid more aggressively than [(n − 1)/n]v to insure against losing, while Rule B truthful bidding is unchanged—making Rule A strictly higher-revenue for the authority.",
            managerialTakeaway: "Never apply first-price shading instincts inside a second-price auction, and never bid full valuation in a first-price tender. As bidder count n grows, optimal shading shrinks rapidly toward (n − 1)/n."
          }
        }
      },
      {
        id: 8,
        title: "Auctions Part 2: Smart Auction Design",
        chineseTitle: "拍賣與機制設計（下）：賣方、買方與平台的智慧拍賣設計",
        status: "active",
        duration: "18 Core Slides + 10 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040235773405126877",
        recap: WEEK8_RECAP,
        coreConcepts: [
          "Designer Perspective: Objectives, Fallback Options & Constraints",
          "Posted Price vs. Auction & Mapping the Environment",
          "Format Choice: Open, Sealed-Bid, and Multi-Round",
          "Reserve Prices: Fewer Bidders vs. Stronger Selection",
          "Information Disclosure, Privacy & Repeated Platform Trust",
          "Participation, Market Packaging, Quality Scoring & Bid-Rigging Safeguards",
          "The Five-Part Design Canvas (Rule → Response → Outcome → Risk)"
        ],
        businessCases: [
          "Opening Decision: HK$60M Reserve vs. HK$40M & HK$50M Bids",
          "Platform Ad Auctions (Search, Maps, YouTube, TV & Display Slots)",
          "Building-Renovation Collusion & Bid-Rigging Patterns",
          "Next-Class Application: Redesigning a Public Tender"
        ],
        slidePath: "./slides/week08.pdf",
        pageCount: 18,
        executiveSummary: [
          "Start With Objective, Fallback & Environment: Auctions outperform posted prices when values shift rapidly or items are unique; match open, sealed, or multi-round formats to whether bidder learning outweighs privacy and collusion risks.",
          "Balance Reserves, Packaging & Non-Price Scoring: A reserve price protects fallback value and screens stronger entrants at the risk of fewer bidders; reward total buyer or platform value by combining price with predicted performance, quality, and compliance.",
          "Use the Five-Part Design Canvas: Recommend one coherent mechanism and trace the causal chain—rule → bidder response → outcome → risk and proportionate safeguard."
        ],
        caseAnalysis: {
          title: "Digital Search Keyword Advertising: Generalized Second Price (GSP)",
          subtitle: "Position Auctions, Click-Through Rates & Bid Saliency",
          scenario: "Three advertisers bid for two top search ad positions. Position 1 generates 200 clicks/hour; Position 2 generates 120 clicks/hour. Advertiser A values clicks at $10, Advertiser B at $8, and Advertiser C at $4. Under GSP, the winner of Slot 1 pays the per-click bid of Slot 2, and the winner of Slot 2 pays the bid of Slot 3.",
          prompt: "Part A — Model Diagnosis: Explain why Generalized Second Price (GSP) multi-slot auctions break the dominant-strategy truthfulness of single-item Vickrey auctions.\nPart B — Quantitative Equilibrium Calculation: Prove numerically why Advertiser A deviates from truthful bidding ($10, $8, $4), then derive the exact locally envy-free equilibrium band for Slot 2's bid b_2 (holding b_3 = $4) and verify that the lower bound matches the VCG externality payment.\nPart C — Sensitivity & Boundary-Condition Audit: Suppose mobile layout changes compress Slot 1's click volume from 200 to 150 clicks/hr (Slot 2 remains 120 clicks/hr). Compute the new envy-free band for b_2 and explain the platform revenue impact.",
          solution: {
            equilibrium: "Truthful bidding fails: A jumps from $400/hr (Slot 1) to $720/hr (Slot 2) by shading to $7. Locally envy-free band: b_2 ∈ [$5.60, $6.40] (lower bound $5.60 × 200 = $1,120/hr = exact VCG payment). Mobile shock band: b_2 ∈ [$4.80, $5.20].",
            breakdown: "Part A (Mechanism Failure): Unlike single-slot Vickrey, GSP links slot assignment and per-click price across multiple tiers—bidding lower can intentionally move you into a cheaper lower slot whose wider margin per click outweighs the click-volume drop.\nPart B (Deviation & Envy-Free Equilibrium): Under truthful bids ($10, $8, $4), A wins Slot 1 at $8/click → 200($10 − $8) = $400/hr; shading to $7 drops A to Slot 2 at $4/click → 120($10 − $4) = $720/hr > $400/hr. Locally envy-free conditions (with b_3 = $4): A does not envy Slot 2 iff 200(10 − b_2) ≥ 120(10 − 4) = 720 ⟹ b_2 ≤ $6.40; B does not envy Slot 1 iff 120(8 − 4) = 480 ≥ 200(8 − b_2) ⟹ b_2 ≥ $5.60. Check VCG externality imposed by A: without A, B gains 80 clicks ($640) and C gains 120 clicks ($480) = $1,120/hr = 200 × $5.60/click.\nPart C (Mobile CTR Compression): At 150 clicks/hr for Slot 1, B's no-envy floor falls to 480 ≥ 150(8 − b_2) ⟹ b_2 ≥ $4.80, and A's no-envy ceiling falls to 150(10 − b_2) ≥ 720 ⟹ b_2 ≤ $5.20. Flatter position decay intensifies bid shading and compresses platform CPC revenue.",
            managerialTakeaway: "In GSP ad auctions, naive truthful bidding destroys advertiser ROI. Both bidders and platform designers must model position click-decay ratios and rival bid spreads to locate the envy-free clearing band."
          }
        }
      },
      {
        id: 9,
        title: "Bargaining and Negotiation — Surplus, Patience, and Deal Structure",
        chineseTitle: "談判與協商：合作剩餘、耐心程度與協議結構",
        status: "active",
        duration: "19 Core Slides + 13 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040239801547579872",
        recap: WEEK9_RECAP,
        coreConcepts: [
          "Cooperative Surplus (X) & Feasible Agreements",
          "Static Nash Bargaining Benchmark (Symmetric 50–50 Split & Disagreement Payoffs)",
          "One-, Two-, and Three-Round Alternating Offers via Backward Induction",
          "Rubinstein Infinite-Horizon Limit: Patience (δ) & First-Mover Advantage",
          "Multi-Issue Package Trades Beyond the Single-Issue Fixed-Pie Trap",
          "The Five-Part Negotiation Canvas & Contract Safeguards",
          "BATNA, ZOPA, Graphical & Weighted Nash, and Unequal-Patience Rubinstein (Supplementary)"
        ],
        businessCases: [
          "Opening HK$100M Bilateral Surplus Split & Class 9 Public Tender Debrief",
          "Distribution Partnership Negotiation (Price, Launch Timing, Risk & Exclusivity)",
          "Next-Class Application: Hong Kong Fintech Startup (3-Month Runway) vs. Bank",
          "M&A Synergies, Buyer–Supplier Contracts, Venture Financing & Employment Deals"
        ],
        slidePath: "./slides/week09.pdf",
        pageCount: 19,
        executiveSummary: [
          "From Auctions to Bargaining: Auctions select among competing offers, whereas bargaining shapes the offer itself and divides jointly created cooperative surplus X.",
          "Static Nash Benchmark: Under zero disagreement payoffs and equal weight, Nash splits X equally 50–50—a clean baseline that abstracts from offer sequence and delay costs.",
          "Finite Backward Induction to Rubinstein Limit: Solving 1-, 2-, and 3-round offers reveals how last-offer leverage fades into the infinite-horizon split 1/(1+δ) vs. δ/(1+δ), where patience and proposal order govern shares.",
          "Beyond a Fixed Pie: Trading asymmetrically valued non-price terms—timing, financing, risk allocation, control, and contingent milestones—expands total cooperative surplus X.",
          "Five-Part Negotiation Canvas: Structure recommendations around the causal chain from cooperative surplus and Nash benchmark to Rubinstein process advantage, package trade, and safeguard."
        ],
        caseAnalysis: {
          title: "Fintech Startup vs. Regional Bank: Runway Impatience & Surplus Division",
          subtitle: "Rubinstein Alternating Offers, Cash Runways & Package Restructuring",
          scenario: "A Hong Kong fintech developer with an innovative AI risk-scoring engine negotiates a strategic equity and licensing deal with a commercial bank. Joint collaboration unlocks HK$100M in incremental surplus (F = HK$100M). If talks fail, both receive zero. However, the startup has only 3 months of operating cash runway remaining (δ_startup = 0.50), while the well-capitalized bank faces no liquidity pressure (δ_bank = 0.95).",
          prompt: "Part A — Model Diagnosis: Diagnose why static 50–50 Nash Bargaining fails to predict this negotiation outcome and identify which structural force governs surplus capture.\nPart B — Quantitative Equilibrium Calculation: Under Rubinstein alternating offers (δ_startup = 0.50, δ_bank = 0.95, F = HK$100M), calculate the startup's equilibrium payout if (i) the startup proposes first and (ii) the bank proposes first.\nPart C — Sensitivity & Boundary-Condition Audit: Quantify the exact dollar uplift if a HK$10M bridge loan extends startup runway to δ_startup = 0.90, and determine the minimum rival-bank outside offer (BATNA) required to bind and override the baseline Rubinstein outcome.",
          solution: {
            equilibrium: "Baseline Rubinstein: Startup captures HK$9.52M (9.52%) proposing first, or HK$4.76M (4.76%) proposing second. Bridge loan (δ_1 → 0.90) lifts first-mover payout to HK$34.48M (+HK$24.96M). Binding BATNA threshold: d_1 > HK$9.52M.",
            breakdown: "Part A (Diagnosis): Static symmetric Nash ignores delay costs and predicts HK$50M each. Because talks unfold in alternating rounds under severe asymmetric cash burn, Rubinstein's sequential patience model governs equilibrium shares.\nPart B (Rubinstein Shares): (i) Startup proposes first: x_1* = (1 − δ_2)/(1 − δ_1·δ_2) = (1 − 0.95)/(1 − 0.50 × 0.95) = 0.05/0.525 ≈ 9.52% (HK$9.52M), leaving Bank HK$90.48M. (ii) Bank proposes first: Bank captures (1 − 0.50)/0.525 ≈ 95.24% (HK$95.24M), leaving Startup just δ_1 × 9.52% = 4.76% (HK$4.76M).\nPart C (Runway Extension & Outside-Option Principle): Raising δ_1 from 0.50 to 0.90 via a HK$10M convertible bridge pushes Startup's first-mover share to (1 − 0.95)/(1 − 0.90 × 0.95) = 0.05/0.145 ≈ 34.48% (HK$34.48M)—an incremental gain of +HK$24.96M (2.5× ROI on the bridge). Alternatively, under the Outside-Option Principle, an outside offer binds only when it exceeds the endogenous Rubinstein share: any credible competing term sheet above HK$9.52M immediately establishes a higher payout floor.",
            managerialTakeaway: "Visible cash burn destroys bargaining leverage faster than weak technology. Lengthen runway or secure a binding outside option BEFORE entering core equity valuation talks, and bundle milestone earnouts to expand total surplus."
          }
        }
      },
      {
        id: 10,
        title: "Asymmetric Information — Adverse Selection, Moral Hazard, Signalling, and Screening",
        chineseTitle: "資訊不對稱：逆向選擇、道德風險、信號傳遞與甄別機制",
        status: "active",
        duration: "20 Core Slides + 9 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040243779912057131",
        recap: WEEK10_RECAP,
        coreConcepts: [
          "The Lemons Mechanism & Participation-Driven Quality Unraveling",
          "Adverse Selection (Hidden Type Before Agreement) vs. Moral Hazard (Hidden Action Afterward)",
          "Moral Hazard Remedies: Monitoring Inputs vs. Rewarding Outputs",
          "Costly Signalling (Informed Side) vs. Screening Menus (Uninformed Side)",
          "Pooling vs. Separating Outcomes & Imitation Credibility Tests",
          "Trust Institutions: Warranties, Reviews, Certification, Audits & Reputation",
          "The Six-Step Information-Problem Canvas & Unintended Consequences"
        ],
        businessCases: [
          "Class 10 Fintech Bargain Debrief & Unknown Used Device Market (HK$10,000 vs. HK$2,000)",
          "Product Warranties & Return Policies: Quality Signal vs. Customer Carelessness",
          "Lending Collateral Menus, Employment KPIs & Platform Reviews (OpenRice / E-Commerce)",
          "Next-Class Application: Rebuild Trust in the HK Phone"
        ],
        slidePath: "./slides/week10.pdf",
        pageCount: 20,
        executiveSummary: [
          "Price Changes Participation: In hidden-quality markets, buyers price expected quality, high-quality sellers exit, and average quality unravels downward.",
          "Diagnose Timing First: Separate Adverse Selection (hidden type or quality before agreement) from Moral Hazard (hidden action or effort after agreement).",
          "Signalling vs. Screening: Informed parties initiate costly signals; uninformed parties design tests or contract menus—both separate types only when weak types find imitation unattractive.",
          "Institutions Need Credibility: Warranties, reviews, certifications, audits, and reputation reduce frictions only when verification itself is trustworthy.",
          "Audit New Incentives: Solving one information friction can trigger carelessness, exclusion, or metric gaming—apply the six-step Diagnose & Design canvas to check unintended consequences."
        ],
        caseAnalysis: {
          title: "Rebuild Trust in the HK Phone: Costly Signalling Under Skeptical Buyers",
          subtitle: "Overcoming Legacy Quality Doubts Without Triggering Buyer Moral Hazard",
          scenario: "HK Phone has completely overhauled its engineering and manufacturing, raising true reliability so that hardware failure rates fell from 40% to just 5%. However, customers remember past defects and cannot observe current internal build quality before purchasing. High-quality phones are worth HK$6,000 to informed buyers, while low-reliability units are worth only HK$2,500. Without proof, buyers treat HK Phone as low-quality and refuse to pay premium prices.",
          prompt: "Part A — Model Diagnosis: Apply the 6-Step Information-Problem Canvas to distinguish the primary pre-purchase friction from the secondary post-purchase risk.\nPart B — Quantitative Equilibrium Calculation: Given ΔP = HK$6,000 − HK$2,500 = HK$3,500 and failure rates q_H = 5% vs. q_L = 40%, prove mathematically why a bare HK$4,000 replacement warranty FAILS to separate types, and solve for the minimum total failure liability W_eff* (replacement + express loaner + downtime credit) required to satisfy the Spence separating IC condition c_H ≤ ΔP ≤ c_L.\nPart C — Sensitivity & Boundary-Condition Audit: If zero-deductible coverage triggers buyer carelessness that raises HK Phone's claim rate from 5% to 20%, quantify the profit erosion and verify that pairing W_eff = HK$10,000 with a HK$500 deductible + impact exclusion preserves separation.",
          solution: {
            equilibrium: "Bare HK$4,000 warranty fails (c_L = HK$1,600 < HK$3,500). Separating threshold: W_eff* ≥ HK$8,750. With W_eff = HK$10,000 + HK$500 deductible: c_H = HK$475 ≤ HK$3,500 ≤ c_L = HK$3,800.",
            breakdown: "Part A (Timing Diagnosis): Primary failure is Ex-Ante Adverse Selection (unobservable reliability before purchase causes pooling at HK$2,500). Secondary risk is Ex-Post Buyer Moral Hazard (generous replacement induces careless handling after purchase).\nPart B (Spence Single-Crossing Proof): For separation, low-quality clones must find imitation unprofitable (0.40·W_eff ≥ HK$3,500) while HK Phone profits (0.05·W_eff ≤ HK$3,500). A bare HK$4,000 replacement gives c_L = 0.40 × HK$4,000 = HK$1,600 < HK$3,500—so clones happily copy the warranty and pooling persists! Solving 0.40·W_eff ≥ HK$3,500 yields W_eff* ≥ HK$8,750 (and upper bound W_eff ≤ HK$70,000). Backing a 2-year replacement with an express loaner and downtime rebate totaling W_eff = HK$10,000 makes c_H = HK$500 ≪ HK$3,500 < c_L = HK$4,000, cleanly locking in separation.\nPart C (Moral-Hazard Audit): If careless usage lifts claims from 5% to 20% at W_eff = HK$10,000, HK Phone's warranty cost quadruples from HK$500 to HK$2,000 (wiping out half its net signalling gain). Adding a HK$500 deductible + liquid/drop exclusion restores buyer care while keeping net claim liability at HK$9,500: c_H = 0.05 × HK$9,500 = HK$475 ≤ HK$3,500 ≤ c_L = 0.40 × HK$9,500 = HK$3,800.",
            managerialTakeaway: "An expensive warranty is NOT automatically a separating signal—always check the imitator's inequality c_L ≥ ΔP, and always pair signalling guarantees with deductibles or diagnostic exclusions to block ex-post buyer moral hazard."
          }
        }
      },
      {
        id: 11,
        title: "Course Conclusion and Executive Synthesis — Strategic Diagnosis, Mechanism Design, and Incentive Audits",
        chineseTitle: "課程總結與高階策略整合：策略診斷、機制設計與次生激勵審計",
        status: "active",
        duration: "16 Core Slides + 8 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040255996518703307",
        recap: WEEK11_RECAP,
        coreConcepts: [
          "The Three-Phase Strategic Architecture: Map (C2–C4), Shape (C5–C7), Design (C8–C11)",
          "Five-Gate Master Game-Selection Diagnostic Checklist (Timing, Horizon, Stability, Mechanism, Information)",
          "Five Cross-Course Integration Principles (Credibility, Patience δ, Selection, Collusion, Side Effects)",
          "The Second-Order Incentive Audit & Balancing Safeguards",
          "Multi-Stage Capstone Integration & The Five-Step Executive Decision Memo Standard",
          "Complete 10-Class Master Formula Ledger & Cross-Model Comparisons (Supplementary)"
        ],
        businessCases: [
          "Class 11 Debrief: Rebuilding Trust in the HK Phone (Warranty Signalling & Moral Hazard)",
          "Multi-Stage Capstone: ApexTel 5G SMRA Spectrum, CoreEquip OEM Trust, Runway Bargain & Retail Duopoly",
          "Cross-Course Strategic Lever Selection Across Pricing, Tenders, M&A, and Compensation",
          "Second-Order Incentive Audits for Capacity, Grim Trigger, Reserves, Warranties & Output Pay"
        ],
        slidePath: "",
        pageCount: 16,
        executiveSummary: [
          "Three-Phase Executive Progression: Phase I maps given incentives (C2–C4), Phase II reshapes expectations via mixing, commitment, and repeated play (C5–C7), and Phase III engineers auction, deal, and information rules (C8–C11).",
          "Diagnose Before Solving: Run the Five-Gate Master Checklist—Timing, Horizon, Stability, Allocation vs. Split, and Information—before selecting any model or formula.",
          "Unifying Cross-Course Forces: Credible commitment (C3+C6), patience δ (C7+C10), and selection/information feedback (C8+C9+C11) recur across every domain of business strategy.",
          "Second-Order Incentive Audit: Before approving any mechanism, check who exits, who games the metric, and who retaliates—and attach balancing safeguards.",
          "Executive Memo Cadence: Structure boardroom recommendations along one causal chain: strategic architecture → baseline failure → credible mechanism → second-order safeguard."
        ],
        caseAnalysis: {
          title: "Capstone Cross-Course Integration: Multi-Stage Telecom Spectrum, OEM Trust & Supply Bargaining",
          subtitle: "Synthesizing Auctions (C9), Asymmetric Information (C11), Bargaining (C10) & Repeated Competition (C6–C7)",
          scenario: "After winning regional 5G licenses in a Simultaneous Multi-Round Ascending (SMRA) spectrum auction, carrier ApexTel negotiates hardware supply with verified OEM CoreEquip. CoreEquip cut internal defect rates to 5% (vs. 40% among discount clones), yet skeptical buyers suspect legacy defects. Meanwhile, ApexTel holds strong financing runway (δ = 0.94 vs. CoreEquip's δ = 0.65) and enters a duopoly retail corridor with uncertain churn shocks afterward.",
          prompt: "Part A — Model Diagnosis: Map all four stages (spectrum assembly, OEM trust, supply bargaining, noisy retail duopoly) through the Five-Gate Master Diagnostic Checklist.\nPart B — Quantitative Equilibrium Calculation: Verify the three binding numerical thresholds: (i) minimum SLA penalty W* if CoreEquip seeks a $10M contract premium (5% vs. 40% failure rates), (ii) CoreEquip's first-mover Rubinstein share at δ_Core = 0.65 vs. after a milestone advance lifts δ_Core = 0.90 (against δ_Apex = 0.94), and (iii) the minimum δ for a forgiving 2-quarter price war (L = 2) when retail payoffs are R = 30, T = 44, P = 16.\nPart C — Sensitivity & Boundary-Condition Audit: Run a Second-Order Incentive Audit naming one unintended distortion and its contractual safeguard for each of the four stages.",
          solution: {
            equilibrium: "Thresholds: (i) SLA W* ≥ $25M; (ii) CoreEquip share rises from 15.4% → 39.0%; (iii) 2-quarter forgiving punishment holds for δ ≥ 0.618 (easily met at δ_Apex = 0.94).",
            breakdown: "Part A (Five-Gate Triage): Stage 1 = Multi-unit complementary auction → SMRA (C9); Stage 2 = Ex-ante hidden hardware type → Spence SLA Signalling (C11); Stage 3 = Bilateral surplus split under asymmetric liquidity → Rubinstein + Multi-Issue Package (C10); Stage 4 = Infinitely repeated retail pricing with churn noise → Forgiving Finite-Trigger Duopoly (C7).\nPart B (Cross-Course Calculations): (i) CoreEquip Separation (C11): 0.40W ≥ $10M ⟹ W* ≥ $25M (at W = $28M, c_H = $1.4M < $10M < c_L = $11.2M). (ii) Rubinstein Bargain (C10): At δ_Core = 0.65, CoreEquip first-mover share = (1 − 0.94)/(1 − 0.65 × 0.94) = 0.06/0.389 ≈ 15.4%; lifting δ_Core to 0.90 via milestone financing raises share to 0.06/(1 − 0.90 × 0.94) = 0.06/0.154 ≈ 39.0%. (iii) Forgiving Duopoly (C7): Standard Grim Trigger requires δ ≥ (44 − 30)/(44 − 16) = 0.50. A 2-quarter finite punishment (L = 2) deters defection iff T − R ≤ (δ + δ²)(R − P) ⟹ 14 ≤ 14(δ + δ²) ⟹ δ² + δ − 1 ≥ 0 ⟹ δ ≥ (√5 − 1)/2 ≈ 0.618, easily satisfied by ApexTel's δ = 0.94.\nPart C (Second-Order Audit): (1) SMRA click-box bid signalling → enforce anonymous rounds + activity rules; (2) $28M SLA triggers field-mishandling claims → restrict payouts to telemetry-verified hardware faults; (3) Upfront milestone cash induces vendor shirking → tie escrow tranches to independent lab acceptance; (4) Forgiving 2-quarter trigger invites stealth rival probing → audit market churn via third-party telecom indices.",
            managerialTakeaway: "Executive mastery is never isolated algebra—it is diagnosing which model governs each connected stage, verifying every binding inequality, and installing safeguards before second-order incentive distortions emerge."
          }
        }
      }
    ];

    // QUIZ_QUESTIONS imported from ./data/quizQuestions (96 illustrated cases, 8 per class C1-C12)

    // --- Strategic Competencies Checklist ---
    const STRATEGIC_COMPETENCIES = [
      { id: "comp_1", label: "Identify strictly dominant & dominated strategies in 2x2 business matrices", category: "Simultaneous Foundations" },
      { id: "comp_2", label: "Map extensive-form game trees & solve terminal nodes via backward induction", category: "Sequential Logic" },
      { id: "comp_3", label: "Diagnose Prisoner's Dilemma price-war traps and engineer de-escalation mechanisms", category: "Competitive Dynamics" },
      { id: "comp_4", label: "Differentiate non-credible cheap talk from irreversible capital commitments", category: "Credibility & Sunk Costs" },
      { id: "comp_5", label: "Evaluate first-mover preemption vs. fast-follower second-mover timing advantages", category: "Strategic Timing" },
      { id: "comp_6", label: "Distinguish an isolated 'action' from a complete contingent 'strategy'", category: "Extensive Form Fundamentals" },
      { id: "comp_7", label: "Analyze technology capex & coupon warfare via strategic interdependence", category: "Capital Allocation" },
      { id: "comp_8", label: "Assess repeated interaction mechanisms, monitoring, and cartel discipline", category: "Cooperation & Enforcement" },
      { id: "comp_9", label: "Calculate Mixed Strategy Nash Equilibria using the Indifference Principle (p*, q*)", category: "Algorithmic & Mixed Games" },
      { id: "comp_10", label: "Deploy algorithmic dynamic randomization to protect promotional and cybersecurity margins", category: "Managerial Randomization" },
      { id: "comp_11", label: "Structure credible commitments & irreversible capacity devices (K = 1, MFC clauses)", category: "Strategic Commitment (C6)" },
      { id: "comp_12", label: "Derive Grim Trigger discount factor thresholds δ* = (T - R)/(T - P) = 1/3 for duopoly pricing", category: "Repeated Games (C7)" },
      { id: "comp_13", label: "Calculate Tit-for-Tat alternating retaliation cycles and no-deviation conditions", category: "Dynamic Enforcement (C7)" },
      { id: "comp_14", label: "Solve asymmetric partnership thresholds δ ≥ max(δ₁*, δ₂*) and weakest-link risks", category: "Alliances & Asymmetry (C7)" },
      { id: "comp_15", label: "Decompose discount factors δ = p/(1+r) and leverage interaction frequency to stabilize cartels", category: "Executive Levers (C7)" },
      { id: "comp_16", label: "Design forgiveness conventions to prevent permanent price wars under noisy monitoring", category: "Monitoring & Recovery (C7)" },
      { id: "comp_17", label: "Distinguish First-Price, Second-Price, English, and Dutch canonical auction rules", category: "Auction Mechanisms (C8)" },
      { id: "comp_18", label: "Prove the weak dominance of truthful bidding (b = v) in Vickrey second-price auctions", category: "Mechanism Design (C8)" },
      { id: "comp_19", label: "Calculate optimal Bayesian Nash equilibrium bid shading b*(v) = [(n-1)/n] · v in first-price auctions", category: "Strategic Bidding (C8)" },
      { id: "comp_20", label: "Evaluate Revenue Equivalence benchmark conditions and identify when risk aversion breaks equivalence", category: "Revenue Equivalence (C8)" },
      { id: "comp_21", label: "Adjust bidding strategies for adverse selection to mitigate the Winner's Curse in common-value assets", category: "Common Values & Risk (C8)" },
      { id: "comp_22", label: "Structure two-dimensional price-quality scoring formulas in corporate reverse procurement auctions", category: "Enterprise Procurement (C8)" },
      { id: "comp_23", label: "Differentiate cartel stability in open ascending auctions versus defection collapse in sealed-bid formats", category: "Collusion & Cartels (C9)" },
      { id: "comp_24", label: "Derive Myerson optimal reserve prices r* = (V_max + v_0)/2 to balance revenue extraction against unsold inventory risk", category: "Reserve Optimization (C9)" },
      { id: "comp_25", label: "Prove why truthful bidding is not a dominant strategy in Generalized Second Price (GSP) search ad auctions", category: "Digital Position Auctions (C9)" },
      { id: "comp_26", label: "Apply the Milgrom-Weber Linkage Principle to mitigate the Winner's Curse via open information aggregation", category: "Information Aggregation (C9)" },
      { id: "comp_27", label: "Design Simultaneous Multi-Round Ascending (SMRA) auctions with activity rules to prevent exposure risk and sniping", category: "High-Stakes Mechanism Design (C9)" },
      { id: "comp_28", label: "Calculate symmetric and asymmetric Nash Bargaining solutions based on disagreement points (BATNA) and net surplus division", category: "Bargaining Foundations (C10)" },
      { id: "comp_29", label: "Apply backward induction to finite alternating-offer games to determine subgame perfect equilibrium proposals", category: "Finite Bargaining (C10)" },
      { id: "comp_30", label: "Solve Rubinstein infinite-horizon bargaining equilibria under asymmetric discount factors x₁* = (1-δ₂)/(1-δ₁δ₂)", category: "Rubinstein Dynamics (C10)" },
      { id: "comp_31", label: "Analyze first-mover proposal advantages and frictionless convergence to 50-50 Nash splits as δ → 1", category: "Equilibrium Limits (C10)" },
      { id: "comp_32", label: "Structure multi-attribute package deals (exclusivity, payment terms, earnouts) to expand cooperative surplus beyond fixed-pie impasses", category: "Deal Structuring (C10)" },
      { id: "comp_33", label: "Diagnose lemons market unraveling by recalculating expected pool quality after high-quality sellers exit", category: "Asymmetric Information (C11)" },
      { id: "comp_34", label: "Distinguish ex-ante Adverse Selection (hidden type before agreement) from ex-post Moral Hazard (hidden action after agreement)", category: "Information Timing (C11)" },
      { id: "comp_35", label: "Verify separating signalling conditions U_H(s) ≥ U_H(n) and U_L(n) ≥ U_L(s) to block weak-type imitation", category: "Signalling Credibility (C11)" },
      { id: "comp_36", label: "Design screening contract menus (rate vs. collateral) while auditing for asset-poor borrower exclusion", category: "Screening Menus (C11)" },
      { id: "comp_37", label: "Audit information remedies via the 6-Step Canvas to catch secondary moral hazard and metric-gaming distortions", category: "Mechanism Audit (C11)" },
      { id: "comp_38", label: "Classify unfamiliar executive dilemmas across timing, repetition, allocation rules, and information gates", category: "Course Synthesis (C12)" },
      { id: "comp_39", label: "Synthesize multi-stage business deals combining commitment, bidding mechanisms, Rubinstein patience, and signalling", category: "Course Synthesis (C12)" },
      { id: "comp_40", label: "Conduct second-order incentive audits to verify mechanism fixes do not trigger unintended distortions", category: "Course Synthesis (C12)" }
    ];

    // --- Curated Reference Tools & Mini-Games ---
    const REFERENCE_TOOLS = [
      {
        id: "gametikz",
        title: "GameTikzStudio: Game Tree, Payoff Matrix & Timeline Generator",
        type: "Interactive Tool & TikZ Export",
        url: "https://kochiuyu.github.io/GameTikzStudio/",
        description: "Official visual authoring studio. Interactively construct extensive-form game trees with information sets, normal-form payoff matrices, and sequential event timelines with instant LaTeX TikZ code generation.",
        badge: "Official Authoring Suite",
        isLab: true
      },
      {
        id: "strategic_sims",
        title: "Strategic Interactive Game Theory Simulations",
        type: "Interactive Tool",
        url: "https://kochiuyu.github.io/",
        description: "Interactive behavioral game theory simulator suite. Test real-time bargaining, beauty contests, and repeated dilemmas.",
        badge: "Curriculum Highlight",
        isLab: true
      },
      {
        id: "pd_video",
        title: "The Prisoner's Dilemma in Oligopolistic Markets",
        type: "Video Case",
        url: "https://www.youtube.com/results?search_query=Prisoner%27s+Dilemma+Business+Strategy+Game+Theory",
        description: "Managerial exploration of how duopolies destroy margin through simultaneous discounting, and structural fixes through brand and warranty design.",
        badge: "Core Video",
        isLab: false
      },
      {
        id: "bertrand_video",
        title: "Price Wars & Bertrand Paradox Escalation",
        type: "Video Case",
        url: "https://www.youtube.com/results?search_query=Bertrand+Paradox+Price+Wars+Game+Theory",
        description: "Why two identical firms competing on price can drive economic profits to zero, and how differentiated features restore pricing power.",
        badge: "Case Video",
        isLab: false
      },
      {
        id: "ultimatum_video",
        title: "Ultimatum Bargaining & Strategic BATNA",
        type: "Video Case",
        url: "https://www.youtube.com/results?search_query=Ultimatum+Game+Negotiation+BATNA+Strategy",
        description: "Executive negotiations: how emotional fairness thresholds, outside options, and delay costs shift surplus distribution in M&A deals.",
        badge: "Executive Seminar",
        isLab: false
      }
    ];

    // ==========================================
    // INTERACTIVE 2x2 MATRIX SIMULATOR COMPONENT
    // ==========================================
    // Matrix Solver and GameTikz Studio moved to src/components/PayoffMatrixSolver.tsx & GameTikzStudio.tsx

    const SIDEBAR_WEEK_GROUPS = [
      {
        label: "Foundations",
        items: [{ id: 0, shortTitle: "Strategic Diagnosis" }],
      },
      {
        label: "Phase I · Map the Game",
        items: [
          { id: 1, shortTitle: "Prisoner's Dilemma" },
          { id: 2, shortTitle: "Sequential Games" },
          { id: 3, shortTitle: "Nash Equilibrium" },
        ],
      },
      {
        label: "Phase II · Shape Behavior",
        items: [
          { id: 4, shortTitle: "Mixed Strategies" },
          { id: 5, shortTitle: "Strategic Commitment" },
          { id: 6, shortTitle: "Repeated Games" },
        ],
      },
      {
        label: "Phase III · Deals & Info",
        items: [
          { id: 7, shortTitle: "Auctions I: Rules" },
          { id: 8, shortTitle: "Auctions II: Design" },
          { id: 9, shortTitle: "Bargaining & Deals" },
          { id: 10, shortTitle: "Asymmetric Information" },
        ],
      },
      {
        label: "Capstone",
        items: [{ id: 11, shortTitle: "Course Synthesis" }],
      },
    ];

    const COMPLETED_WEEKS_STORAGE_KEY = "stgt_completed_weeks_v1";
    const QUIZ_ANSWERS_STORAGE_KEY = "stgt_quiz_answers_v1";
    const MISTAKE_BANK_STORAGE_KEY = "stgt_mistake_bank_v1";
    const EXAM_HISTORY_STORAGE_KEY = "stgt_exam_history_v1";
    const THEME_STORAGE_KEY = "stgt_theme_v1";
    const BADGE_HISTORY_STORAGE_KEY = "stgt_badge_history_v1";

    type MainTab = "overview" | "modules" | "tools" | "quizzes" | "visuals";
    type WeekSubTab = "notes" | "simulator" | "exercise";
    type ToolsSubTab = "matrix" | "oligopoly" | "tikz";

    interface ParsedHashState {
      activeTab: MainTab;
      selectedWeekId: number;
      weekSubTab: WeekSubTab;
      toolsSubTab: ToolsSubTab;
      quizMode: QuizMode;
      quizWeekFilter: number | "all";
      presentOnLoad?: boolean;
    }

    const parseHashRoute = (rawHash: string): Partial<ParsedHashState> => {
      const cleaned = rawHash.replace(/^#\/?/, "").trim();
      if (!cleaned) return {};
      const [pathPart, queryPart] = cleaned.split("?");
      const segments = pathPart.split("/").filter(Boolean);
      if (segments.length === 0) return {};

      const head = segments[0].toLowerCase();
      if (head === "overview") {
        return { activeTab: "overview", presentOnLoad: false };
      }
      if (head === "visuals" || head === "appendix-visuals") {
        return { activeTab: "visuals", presentOnLoad: false };
      }
      if (head === "week" || head === "modules") {
        const parsedWeek = Number(segments[1]);
        const validWeek = Number.isInteger(parsedWeek) && parsedWeek >= 0 && parsedWeek <= 11 ? parsedWeek : 4;
        const rawSub = (segments[2] || "").toLowerCase();
        if (rawSub === "present") {
          return {
            activeTab: "modules",
            selectedWeekId: validWeek,
            weekSubTab: "notes",
            presentOnLoad: true,
          };
        }
        const validSub: WeekSubTab =
          rawSub === "simulator" || rawSub === "exercise" || rawSub === "notes"
            ? (rawSub as WeekSubTab)
            : "notes";
        return {
          activeTab: "modules",
          selectedWeekId: validWeek,
          weekSubTab: validSub,
          presentOnLoad: false,
        };
      }
      if (head === "tools") {
        const rawTool = (segments[1] || "").toLowerCase();
        const validTool: ToolsSubTab =
          rawTool === "oligopoly" || rawTool === "tikz" || rawTool === "matrix"
            ? (rawTool as ToolsSubTab)
            : "matrix";
        return { activeTab: "tools", toolsSubTab: validTool, presentOnLoad: false };
      }
      if (head === "quizzes") {
        const rawMode = (segments[1] || "").toLowerCase();
        const validMode: QuizMode =
          rawMode === "exam" ||
          rawMode === "mistakes" ||
          rawMode === "practice" ||
          rawMode === "flashcards" ||
          rawMode === "formulas"
            ? (rawMode as QuizMode)
            : "practice";
        let weekFilter: number | "all" = "all";
        if (queryPart) {
          const params = new URLSearchParams(queryPart);
          const wParam = params.get("week");
          if (wParam && wParam !== "all") {
            const wNum = Number(wParam);
            if (Number.isInteger(wNum) && wNum >= 0 && wNum <= 11) {
              weekFilter = wNum;
            }
          }
        }
        return {
          activeTab: "quizzes",
          quizMode: validMode,
          quizWeekFilter: weekFilter,
          presentOnLoad: false,
        };
      }
      return {};
    };

    const buildHashRoute = (
      state: ParsedHashState & { presentingWeekId?: number | null }
    ): string => {
      if (state.presentingWeekId !== null && state.presentingWeekId !== undefined) {
        return `#/week/${state.presentingWeekId}/present`;
      }
      if (state.activeTab === "overview") return "#/overview";
      if (state.activeTab === "visuals") return "#/visuals";
      if (state.activeTab === "modules") return `#/week/${state.selectedWeekId}/${state.weekSubTab}`;
      if (state.activeTab === "tools") return `#/tools/${state.toolsSubTab}`;
      if (state.quizMode === "practice" && state.quizWeekFilter !== "all") {
        return `#/quizzes/practice?week=${state.quizWeekFilter}`;
      }
      return `#/quizzes/${state.quizMode}`;
    };

    function App() {
      const initialRoute = useMemo(() => {
        if (typeof window === "undefined") return {};
        return parseHashRoute(window.location.hash);
      }, []);

      const [activeTab, setActiveTab] = useState<MainTab>(initialRoute.activeTab ?? "overview");
      const [selectedWeekId, setSelectedWeekId] = useState<number>(initialRoute.selectedWeekId ?? 4);
      const [weekSubTab, setWeekSubTab] = useState<WeekSubTab>(initialRoute.weekSubTab ?? "notes");
      const [toolsSubTab, setToolsSubTab] = useState<ToolsSubTab>(initialRoute.toolsSubTab ?? "matrix");
      const [customTikzExport, setCustomTikzExport] = useState<TikzExportPayload | null>(null);
      const [quizMode, setQuizMode] = useState<QuizMode>(initialRoute.quizMode ?? "practice");
      const [presentingWeekId, setPresentingWeekId] = useState<number | null>(
        initialRoute.presentOnLoad ? (initialRoute.selectedWeekId ?? 4) : null
      );
      const [presentingLaunchOpts, setPresentingLaunchOpts] = useState<{
        section: "main" | "appendix";
        slideIndex: number;
        nonce: number;
      }>({ section: "main", slideIndex: 0, nonce: 0 });

      const openPresenterAt = (
        weekId: number,
        opts?: { section?: "main" | "appendix"; slideIndex?: number }
      ) => {
        setPresentingLaunchOpts((prev) => ({
          section: opts?.section ?? "main",
          slideIndex: opts?.slideIndex ?? 0,
          nonce: prev.nonce + 1,
        }));
        setPresentingWeekId(weekId);
      };
      const [themePreference, setThemePreference] = useState<ThemePreference>(() => {
        if (typeof window === "undefined") return "system";
        try {
          const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
          if (saved === "dark" || saved === "light") return saved;
        } catch {
          // ignore
        }
        return "system";
      });
      const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => {
        if (typeof window === "undefined" || !window.matchMedia) return "light";
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      });
      const theme: ResolvedTheme =
        themePreference === "system" ? systemTheme : themePreference;
      const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
        try {
          const raw = window.localStorage.getItem(QUIZ_ANSWERS_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : null;
          return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch {
          return {};
        }
      });
      const [completedWeeks, setCompletedWeeks] = useState<number[]>(() => {
        try {
          const raw = window.localStorage.getItem(COMPLETED_WEEKS_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : null;
          return Array.isArray(parsed)
            ? parsed.filter((id): id is number => typeof id === "number" && Number.isFinite(id))
            : [];
        } catch {
          return [];
        }
      });
      const [mistakeBank, setMistakeBank] = useState<Record<string, MistakeEntry>>(() => {
        try {
          const raw = window.localStorage.getItem(MISTAKE_BANK_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : null;
          return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch {
          return {};
        }
      });
      const [examHistory, setExamHistory] = useState<ExamAttemptRecord[]>(() => {
        try {
          const raw = window.localStorage.getItem(EXAM_HISTORY_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : null;
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      });
      const [badgeHistory, setBadgeHistory] = useState<Record<string, BadgeHistoryRecord>>(() => {
        try {
          const raw = window.localStorage.getItem(BADGE_HISTORY_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : null;
          return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch {
          return {};
        }
      });
      const [quizWeekFilter, setQuizWeekFilter] = useState<number | "all">(initialRoute.quizWeekFilter ?? "all");
      const [showExerciseSolution, setShowExerciseSolution] = useState<boolean>(false);
      const [mobileRailOpen, setMobileRailOpen] = useState<boolean>(false);
      const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
        try {
          return window.localStorage.getItem("stgt_sidebar_collapsed_v1") === "true";
        } catch {
          return false;
        }
      });
      const [flashcardProgress, setFlashcardProgress] = useState<
        Record<string, FlashcardProgressRecord>
      >(() => readFlashcardProgress());
      const [readingPreferences, setReadingPreferences] = useState<ReadingPreferences>(() =>
        readReadingPreferences()
      );
      const [shortcutsModalOpen, setShortcutsModalOpen] = useState<boolean>(false);
      const [searchOpen, setSearchOpen] = useState<boolean>(false);
      const [backupModalOpen, setBackupModalOpen] = useState<boolean>(false);
      const [progressAnnouncement, setProgressAnnouncement] = useState<string>("");
      const [copiedLink, setCopiedLink] = useState<boolean>(false);

      const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);

      useEffect(() => {
        try {
          window.localStorage.setItem("stgt_sidebar_collapsed_v1", String(sidebarCollapsed));
        } catch {
          // ignore storage quota errors
        }
      }, [sidebarCollapsed]);

      const selectedWeek = useMemo(() => {
        return CURRICULUM_DATA.find(w => w.id === selectedWeekId) || CURRICULUM_DATA[4];
      }, [selectedWeekId]);

      // Track live OS prefers-color-scheme changes (only takes effect when user hasn't manually overridden)
      useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return;
        const mql = window.matchMedia("(prefers-color-scheme: dark)");
        const handleSystemChange = (event: MediaQueryListEvent) => {
          setSystemTheme(event.matches ? "dark" : "light");
        };
        setSystemTheme(mql.matches ? "dark" : "light");
        if (typeof mql.addEventListener === "function") {
          mql.addEventListener("change", handleSystemChange);
          return () => mql.removeEventListener("change", handleSystemChange);
        }
        mql.addListener(handleSystemChange);
        return () => mql.removeListener(handleSystemChange);
      }, []);

      // Sync manual theme override across open tabs
      useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
          if (event.key !== THEME_STORAGE_KEY) return;
          if (event.newValue === "light" || event.newValue === "dark") {
            setThemePreference(event.newValue);
          } else {
            setThemePreference("system");
          }
        };
        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
      }, []);

      // Apply resolved theme to document root & persist only explicit manual overrides
      useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark", theme === "dark");
        root.style.colorScheme = theme;
        try {
          if (themePreference === "system") {
            window.localStorage.removeItem(THEME_STORAGE_KEY);
          } else {
            window.localStorage.setItem(THEME_STORAGE_KEY, themePreference);
          }
        } catch {
          // ignore storage errors
        }
      }, [theme, themePreference]);

      const selectThemePreference = (next: ThemePreference) => {
        setThemePreference(next);
        if (next === "system") {
          setProgressAnnouncement(`Theme synced with system preference (${systemTheme} mode).`);
        } else {
          setProgressAnnouncement(`Switched to ${next} appearance (overriding system preference).`);
        }
      };

      const toggleTheme = () => {
        const next: ResolvedTheme = theme === "dark" ? "light" : "dark";
        selectThemePreference(next);
      };

      const buildCurrentProgressSnapshot = (): ProgressSnapshotData => {
        const aux = readAuxiliaryLocalProgress();
        return {
          completedWeeks,
          quizAnswers,
          mistakeBank,
          examHistory,
          badgeHistory,
          solvedMilestoneCases: aux.solvedMilestoneCases,
          certificateProfile: aux.certificateProfile,
          themePreference,
          flashcardProgress,
          readingPreferences,
        };
      };

      const handleExportProgressBackup = () => {
        const envelope = buildProgressBackupEnvelope(buildCurrentProgressSnapshot());
        const filename = downloadProgressBackup(envelope);
        setProgressAnnouncement(`Progress backup downloaded (${filename}).`);
      };

      const handleRestoreProgressBackup = (
        envelope: ProgressBackupEnvelope,
        mode: ProgressRestoreMode
      ) => {
        const nextSnapshot =
          mode === "merge"
            ? mergeProgressSnapshots(buildCurrentProgressSnapshot(), envelope.data)
            : envelope.data;

        setCompletedWeeks(nextSnapshot.completedWeeks);
        setQuizAnswers(nextSnapshot.quizAnswers);
        setMistakeBank(nextSnapshot.mistakeBank);
        setExamHistory(nextSnapshot.examHistory);
        setBadgeHistory(nextSnapshot.badgeHistory);
        setThemePreference(nextSnapshot.themePreference);
        if (nextSnapshot.flashcardProgress) {
          setFlashcardProgress(nextSnapshot.flashcardProgress);
        } else if (mode === "replace") {
          setFlashcardProgress({});
        }
        if (nextSnapshot.readingPreferences) {
          setReadingPreferences(nextSnapshot.readingPreferences);
        } else if (mode === "replace") {
          setReadingPreferences({ ...DEFAULT_READING_PREFERENCES });
        }
        writeAuxiliaryLocalProgress(
          nextSnapshot.solvedMilestoneCases,
          nextSnapshot.certificateProfile
        );

        setProgressAnnouncement(
          mode === "merge"
            ? `Merged progress backup (${nextSnapshot.completedWeeks.length}/12 modules completed).`
            : `Restored progress backup (${nextSnapshot.completedWeeks.length}/12 modules completed).`
        );
      };

      useEffect(() => {
        try {
          window.localStorage.setItem(COMPLETED_WEEKS_STORAGE_KEY, JSON.stringify(completedWeeks));
        } catch {
          // ignore storage quota errors
        }
      }, [completedWeeks]);

      useEffect(() => {
        try {
          window.localStorage.setItem(QUIZ_ANSWERS_STORAGE_KEY, JSON.stringify(quizAnswers));
        } catch {
          // ignore storage quota errors
        }
      }, [quizAnswers]);

      useEffect(() => {
        try {
          window.localStorage.setItem(MISTAKE_BANK_STORAGE_KEY, JSON.stringify(mistakeBank));
        } catch {
          // ignore storage quota errors
        }
      }, [mistakeBank]);

      useEffect(() => {
        try {
          window.localStorage.setItem(EXAM_HISTORY_STORAGE_KEY, JSON.stringify(examHistory));
        } catch {
          // ignore storage quota errors
        }
      }, [examHistory]);

      useEffect(() => {
        try {
          window.localStorage.setItem(BADGE_HISTORY_STORAGE_KEY, JSON.stringify(badgeHistory));
        } catch {
          // ignore storage quota errors
        }
      }, [badgeHistory]);

      useEffect(() => {
        writeFlashcardProgress(flashcardProgress);
      }, [flashcardProgress]);

      useEffect(() => {
        applyReadingPreferencesToDom(readingPreferences);
        writeReadingPreferences(readingPreferences);
      }, [readingPreferences]);

      useEffect(() => {
        setShowExerciseSolution(false);
      }, [selectedWeekId]);

      // Bidirectional Hash Deep-Link Sync
      useEffect(() => {
        const nextHash = buildHashRoute({
          activeTab,
          selectedWeekId,
          weekSubTab,
          toolsSubTab,
          quizMode,
          quizWeekFilter,
          presentingWeekId,
        });
        if (window.location.hash !== nextHash) {
          window.location.hash = nextHash;
        }
      }, [activeTab, selectedWeekId, weekSubTab, toolsSubTab, quizMode, quizWeekFilter, presentingWeekId]);

      useEffect(() => {
        const onHashChange = () => {
          const parsed = parseHashRoute(window.location.hash);
          if (parsed.activeTab !== undefined) setActiveTab(parsed.activeTab);
          if (parsed.selectedWeekId !== undefined) setSelectedWeekId(parsed.selectedWeekId);
          if (parsed.weekSubTab !== undefined) setWeekSubTab(parsed.weekSubTab);
          if (parsed.toolsSubTab !== undefined) setToolsSubTab(parsed.toolsSubTab);
          if (parsed.quizMode !== undefined) setQuizMode(parsed.quizMode);
          if (parsed.quizWeekFilter !== undefined) setQuizWeekFilter(parsed.quizWeekFilter);
          if (parsed.presentOnLoad) {
            setPresentingWeekId(parsed.selectedWeekId ?? 4);
          } else if (parsed.presentOnLoad === false) {
            setPresentingWeekId(null);
          }
        };
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
      }, []);

      // Live page context, deep-link URL, and course-material coverage for the physical print 'Course Page' footer
      const printCoursePageInfo = useMemo(() => {
        const totalClasses = CURRICULUM_DATA.length;
        const singleClassPct = Math.round((1 / totalClasses) * 1000) / 10;

        const subTabLabel =
          weekSubTab === "notes"
            ? "Lecture Notes"
            : weekSubTab === "simulator"
              ? "Interactive Lab"
              : "Problem Set";

        const toolsLabel =
          toolsSubTab === "matrix"
            ? "Payoff Matrix Solver"
            : toolsSubTab === "oligopoly"
              ? "Oligopoly Simulator"
              : "Game Tree Studio";

        let pageLabel = "Course Overview";
        let documentCoveragePct = 100;
        let cumulativePct = 100;
        let sliceOffsetPct = 0;
        let coverageLabel = `100% of Course (${totalClasses}/${totalClasses} Classes)`;

        if (activeTab === "modules") {
          const classNum = getClassNumber(selectedWeek.id);
          pageLabel = `${formatClassLabel(selectedWeek.id)} · ${subTabLabel}`;
          documentCoveragePct = singleClassPct;
          cumulativePct = Math.round((classNum / totalClasses) * 1000) / 10;
          sliceOffsetPct = Math.round(((classNum - 1) / totalClasses) * 1000) / 10;
          coverageLabel = `${singleClassPct}% of Course · Class ${classNum}/${totalClasses} (${Math.round(cumulativePct)}% cumulative)`;
        } else if (activeTab === "tools") {
          pageLabel = `Strategy Labs · ${toolsLabel}`;
          documentCoveragePct = 33.3;
          cumulativePct = 33.3;
          sliceOffsetPct = 0;
          coverageLabel = "33.3% of Strategy Labs (1/3 Models)";
        } else if (activeTab === "quizzes") {
          if (quizMode === "flashcards") {
            pageLabel = "Exam Prep · Flashcards";
            documentCoveragePct = 100;
            cumulativePct = 100;
            sliceOffsetPct = 0;
            coverageLabel = `100% of Course (${totalClasses}/${totalClasses} Classes)`;
          } else if (quizMode === "formulas") {
            pageLabel = "Exam Prep · Formula Cheat Sheet";
            documentCoveragePct = 100;
            cumulativePct = 100;
            sliceOffsetPct = 0;
            coverageLabel = `100% of Course (${totalClasses}/${totalClasses} Classes)`;
          } else if (quizWeekFilter === "all") {
            pageLabel = "Quizzes & Practice Exams";
            documentCoveragePct = 100;
            cumulativePct = 100;
            sliceOffsetPct = 0;
            coverageLabel = `100% of Course (${totalClasses}/${totalClasses} Classes)`;
          } else {
            const qClassNum = getClassNumber(quizWeekFilter);
            pageLabel = `Quizzes · ${formatClassLabel(quizWeekFilter)}`;
            documentCoveragePct = singleClassPct;
            cumulativePct = Math.round((qClassNum / totalClasses) * 1000) / 10;
            sliceOffsetPct = Math.round(((qClassNum - 1) / totalClasses) * 1000) / 10;
            coverageLabel = `${singleClassPct}% of Course · Class ${qClassNum}/${totalClasses} (${Math.round(cumulativePct)}% cumulative)`;
          }
        } else if (activeTab === "visuals") {
          pageLabel = "Appendix Visuals · Diagram Reference Library";
          documentCoveragePct = 100;
          cumulativePct = 100;
          sliceOffsetPct = 0;
          coverageLabel = `100% of Course (${totalClasses}/${totalClasses} Classes)`;
        }

        const hash = buildHashRoute({
          activeTab,
          selectedWeekId,
          weekSubTab,
          toolsSubTab,
          quizMode,
          quizWeekFilter,
          presentingWeekId,
        });

        let url = hash;
        if (typeof window !== "undefined" && window.location) {
          url = `${window.location.origin}${window.location.pathname}${window.location.search}${hash}`;
        }

        return {
          pageLabel,
          url,
          documentCoveragePct,
          cumulativePct,
          sliceOffsetPct,
          coverageLabel,
        };
      }, [
        activeTab,
        selectedWeek.id,
        selectedWeekId,
        weekSubTab,
        toolsSubTab,
        quizMode,
        quizWeekFilter,
        presentingWeekId,
      ]);

      // Sync print progress bar CSS custom properties on root for @media print animation
      useEffect(() => {
        if (typeof document === "undefined") return;
        const root = document.documentElement;
        root.style.setProperty("--print-doc-coverage", `${printCoursePageInfo.documentCoveragePct}%`);
        root.style.setProperty("--print-syllabus-reach", `${printCoursePageInfo.cumulativePct}%`);
        root.style.setProperty("--print-doc-offset", `${printCoursePageInfo.sliceOffsetPct}%`);
      }, [
        printCoursePageInfo.documentCoveragePct,
        printCoursePageInfo.cumulativePct,
        printCoursePageInfo.sliceOffsetPct,
      ]);

      const copyShareableLink = async () => {
        const url = window.location.href;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(url);
          } else {
            throw new Error("Clipboard API unavailable");
          }
        } catch {
          const el = document.createElement("textarea");
          el.value = url;
          el.setAttribute("readonly", "");
          el.style.position = "absolute";
          el.style.left = "-9999px";
          document.body.appendChild(el);
          el.select();
          document.execCommand("copy");
          document.body.removeChild(el);
        }
        setCopiedLink(true);
        setProgressAnnouncement("Shareable link copied to clipboard.");
        window.setTimeout(() => setCopiedLink(false), 2000);
      };

      // Global keyboard shortcuts: Cmd/Ctrl+K or / search, ? shortcuts panel, [ / ] class step, Esc
      useEffect(() => {
        const onGlobalKeyDown = (e: KeyboardEvent) => {
          const target = e.target as HTMLElement | null;
          const isTypingTarget =
            target &&
            (target.tagName === "INPUT" ||
              target.tagName === "TEXTAREA" ||
              target.tagName === "SELECT" ||
              target.isContentEditable);

          if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            setSearchOpen(prev => !prev);
            return;
          }

          if (e.key === "Escape") {
            if (shortcutsModalOpen) {
              setShortcutsModalOpen(false);
            } else if (mobileRailOpen) {
              setMobileRailOpen(false);
            }
            return;
          }

          if (
            isTypingTarget ||
            e.metaKey ||
            e.ctrlKey ||
            e.altKey ||
            presentingWeekId !== null ||
            Boolean(document.querySelector('[data-glossary-overlay="true"]'))
          ) {
            return;
          }

          if (e.key === "?" && !searchOpen && !backupModalOpen) {
            e.preventDefault();
            setShortcutsModalOpen(prev => !prev);
            return;
          }

          if (e.key === "/" && !searchOpen && !backupModalOpen && !shortcutsModalOpen) {
            e.preventDefault();
            setSearchOpen(true);
            return;
          }

          if (
            (e.key === "[" || e.key === "]") &&
            !searchOpen &&
            !backupModalOpen &&
            !shortcutsModalOpen
          ) {
            e.preventDefault();
            const delta = e.key === "[" ? -1 : 1;
            const nextId = Math.max(0, Math.min(CURRICULUM_DATA.length - 1, selectedWeekId + delta));
            if (nextId !== selectedWeekId || activeTab !== "modules") {
              setSelectedWeekId(nextId);
              setActiveTab("modules");
              setProgressAnnouncement(`Navigated to ${formatClassLabel(nextId)}.`);
            }
          }
        };
        window.addEventListener("keydown", onGlobalKeyDown);
        return () => window.removeEventListener("keydown", onGlobalKeyDown);
      }, [
        mobileRailOpen,
        shortcutsModalOpen,
        searchOpen,
        backupModalOpen,
        presentingWeekId,
        selectedWeekId,
        activeTab,
      ]);

      useEffect(() => {
        if (mobileRailOpen) {
          const prevOverflow = document.body.style.overflow;
          document.body.style.overflow = "hidden";
          const t = window.setTimeout(() => mobileCloseBtnRef.current?.focus(), 10);
          return () => {
            document.body.style.overflow = prevOverflow;
            window.clearTimeout(t);
          };
        }
      }, [mobileRailOpen]);

      const toggleWeekCompleted = (weekId: number) => {
        setCompletedWeeks(prev => {
          const exists = prev.includes(weekId);
          const next = exists ? prev.filter(id => id !== weekId) : [...prev, weekId].sort((a, b) => a - b);
          setProgressAnnouncement(
            exists
              ? `${formatClassLabel(weekId)} marked as not completed.`
              : `${formatClassLabel(weekId)} marked as studied.`
          );
          return next;
        });
      };

      const recordMistake = (questionId: string, wrongIndex?: number, flagged?: boolean) => {
        setMistakeBank(prev => {
          const existing = prev[questionId];
          return {
            ...prev,
            [questionId]: {
              questionId,
              missedCount: (existing?.missedCount ?? 0) + 1,
              flagged: flagged !== undefined ? flagged : (existing?.flagged ?? false),
              resolved: false,
              lastWrongIndex: wrongIndex !== undefined ? wrongIndex : existing?.lastWrongIndex,
              updatedAt: new Date().toISOString(),
            },
          };
        });
      };

      const toggleQuestionFlag = (questionId: string) => {
        const now = new Date().toISOString();
        let nextFlagState = false;
        setMistakeBank(prev => {
          const existing = prev[questionId];
          const nextFlagged = !(existing?.flagged ?? false);
          nextFlagState = nextFlagged;
          if (!nextFlagged && (existing?.missedCount ?? 0) === 0) {
            const copy = { ...prev };
            delete copy[questionId];
            return copy;
          }
          return {
            ...prev,
            [questionId]: {
              questionId,
              missedCount: existing?.missedCount ?? 0,
              flagged: nextFlagged,
              resolved: nextFlagged ? false : (existing?.resolved ?? false),
              lastWrongIndex: existing?.lastWrongIndex,
              reviewNote: existing?.reviewNote,
              flaggedAt: nextFlagged ? now : existing?.flaggedAt,
              updatedAt: now,
            },
          };
        });
        setProgressAnnouncement(
          nextFlagState
            ? "Question added to your Review Later list."
            : "Question removed from your Review Later list."
        );
      };

      const updateQuestionReviewNote = (questionId: string, note: string) => {
        const trimmed = note.slice(0, 280);
        const now = new Date().toISOString();
        setMistakeBank(prev => {
          const existing = prev[questionId];
          return {
            ...prev,
            [questionId]: {
              questionId,
              missedCount: existing?.missedCount ?? 0,
              flagged: true,
              resolved: false,
              lastWrongIndex: existing?.lastWrongIndex,
              reviewNote: trimmed,
              flaggedAt: existing?.flaggedAt ?? now,
              updatedAt: now,
            },
          };
        });
      };

      const clearReviewLaterFlags = () => {
        const now = new Date().toISOString();
        setMistakeBank(prev => {
          const next: Record<string, MistakeEntry> = {};
          for (const [id, entry] of Object.entries(prev) as Array<[string, MistakeEntry]>) {
            if (entry.missedCount > 0) {
              next[id] = {
                ...entry,
                flagged: false,
                updatedAt: now,
              };
            }
          }
          return next;
        });
        setProgressAnnouncement("Review Later list cleared.");
      };

      const clearSinglePracticeAnswer = (questionId: string) => {
        setQuizAnswers(prev => {
          if (!(questionId in prev)) return prev;
          const copy = { ...prev };
          delete copy[questionId];
          return copy;
        });
        setProgressAnnouncement("Question answer cleared for retry.");
      };

      const resolveMistake = (questionId: string) => {
        setMistakeBank(prev => {
          const existing = prev[questionId];
          if (!existing) return prev;
          return {
            ...prev,
            [questionId]: {
              ...existing,
              resolved: true,
              flagged: false,
              updatedAt: new Date().toISOString(),
            },
          };
        });
      };

      const resetAllStudyProgress = () => {
        setCompletedWeeks([]);
        setQuizAnswers({});
        setMistakeBank({});
        setExamHistory([]);
        setProgressAnnouncement("All local study progress, quiz answers, exam history, and mistake records have been reset.");
      };

      const handleSearchNavigate = (dest: SearchDestination) => {
        if (dest.kind === "week") {
          setSelectedWeekId(dest.weekId);
          setActiveTab("modules");
          setWeekSubTab(dest.subTab);
        } else if (dest.kind === "cases") {
          setSelectedWeekId(dest.weekId);
          setActiveTab("modules");
          setWeekSubTab("exercise");
        } else if (dest.kind === "tools") {
          setActiveTab("tools");
          setToolsSubTab(dest.subTab);
        } else if (dest.kind === "quiz") {
          setActiveTab("quizzes");
          setQuizMode(dest.mode ?? "practice");
          setQuizWeekFilter(dest.weekId);
        }
        setMobileRailOpen(false);
      };

      const totalQuizAnswered = useMemo(
        () => QUIZ_QUESTIONS.filter((q) => quizAnswers[q.id] !== undefined).length,
        [quizAnswers]
      );
      const totalQuizCorrect = useMemo(() => {
        return QUIZ_QUESTIONS.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
      }, [quizAnswers]);

      const quizModuleBreakdown = useMemo(() => {
        const shortLabels: Record<number, string> = {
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
        const grouped = new Map<
          number,
          { weekId: number; shortLabel: string; answered: number; correct: number; total: number }
        >();
        for (const q of QUIZ_QUESTIONS) {
          let entry = grouped.get(q.weekId);
          if (!entry) {
            entry = {
              weekId: q.weekId,
              shortLabel: shortLabels[q.weekId] ?? formatClassLabel(q.weekId),
              answered: 0,
              correct: 0,
              total: 0,
            };
            grouped.set(q.weekId, entry);
          }
          entry.total += 1;
          const userAns = quizAnswers[q.id];
          if (userAns !== undefined) {
            entry.answered += 1;
            if (userAns === q.correctIndex) {
              entry.correct += 1;
            }
          }
        }
        return Array.from(grouped.values()).sort((a, b) => a.weekId - b.weekId);
      }, [quizAnswers]);

      const selectWeekFromRail = (weekId: number) => {
        setSelectedWeekId(weekId);
        setActiveTab("modules");
        setMobileRailOpen(false);
      };

      const searchableWeeks = useMemo(() => {
        return CURRICULUM_DATA.map((w) => ({
          id: w.id,
          title: w.title,
          chineseTitle: w.chineseTitle,
          duration: w.duration,
          coreConcepts: w.coreConcepts,
          businessCases: w.businessCases,
          takeaway: w.recap?.academicTakeaway,
        }));
      }, []);

      const searchableQuizzes = useMemo(() => {
        return QUIZ_QUESTIONS.map((q) => ({
          id: q.id,
          weekId: q.weekId,
          weekTag: q.weekTag,
          title: q.title,
          question: q.question,
        }));
      }, []);

      const completedCount = completedWeeks.length;
      const progressPct = Math.round((completedCount / CURRICULUM_DATA.length) * 100);

      const allLeaderboardBadges = useMemo(
        () =>
          evaluateAllLeaderboardBadges({
            completedWeeks,
            quizAnswers,
            questions: QUIZ_QUESTIONS,
            examHistory,
          }),
        [completedWeeks, quizAnswers, examHistory]
      );

      const competencyBadges = useMemo(
        () => allLeaderboardBadges.slice(0, 8),
        [allLeaderboardBadges]
      );

      const strategicRadarProfile = useMemo(
        () =>
          computeStrategicRadarProfile({
            completedWeeks,
            quizAnswers,
            questions: QUIZ_QUESTIONS,
          }),
        [completedWeeks, quizAnswers]
      );

      const [newlyEarnedBadge, setNewlyEarnedBadge] = useState<EvaluatedCompetencyBadge | null>(null);
      const prevEarnedIdsRef = useRef<Set<string> | null>(null);

      // Record exact ISO timestamps whenever any of the 40 competency badges is earned or mastered
      useEffect(() => {
        setBadgeHistory((prev) => {
          let changed = false;
          const next: Record<string, BadgeHistoryRecord> = { ...prev };
          const baseNow = Date.now();
          let offset = 0;

          for (const badge of allLeaderboardBadges) {
            const existing = next[badge.id];
            if (badge.earned) {
              if (!existing) {
                const stamp = new Date(baseNow + offset).toISOString();
                offset += 10;
                next[badge.id] = {
                  badgeId: badge.id,
                  earnedAt: stamp,
                  masteredAt: badge.mastered ? stamp : undefined,
                  unlockedVia: badge.unlockedVia,
                };
                changed = true;
              } else if (badge.mastered && !existing.masteredAt) {
                next[badge.id] = {
                  ...existing,
                  masteredAt: new Date(baseNow + offset).toISOString(),
                  unlockedVia: badge.unlockedVia,
                };
                offset += 10;
                changed = true;
              }
            } else if (existing) {
              delete next[badge.id];
              changed = true;
            }
          }

          return changed ? next : prev;
        });
      }, [allLeaderboardBadges]);

      useEffect(() => {
        const currentEarnedIds = new Set(
          competencyBadges.filter((b) => b.earned).map((b) => b.id)
        );
        if (prevEarnedIdsRef.current === null) {
          prevEarnedIdsRef.current = currentEarnedIds;
          return;
        }
        const unlocked = competencyBadges.find(
          (b) => b.earned && !prevEarnedIdsRef.current!.has(b.id)
        );
        prevEarnedIdsRef.current = currentEarnedIds;
        if (unlocked) {
          setNewlyEarnedBadge(unlocked);
        }
      }, [competencyBadges]);

      useEffect(() => {
        if (!newlyEarnedBadge) return;
        const timer = window.setTimeout(() => setNewlyEarnedBadge(null), 6000);
        return () => window.clearTimeout(timer);
      }, [newlyEarnedBadge]);

      const handleCompetencyAction = (action: {
        type: "week" | "quiz" | "exam";
        weekId?: number;
      }) => {
        setMobileRailOpen(false);
        if (action.type === "week" && action.weekId !== undefined) {
          setSelectedWeekId(action.weekId);
          setActiveTab("modules");
          setWeekSubTab("notes");
        } else if (action.type === "exam") {
          setActiveTab("quizzes");
          setQuizMode("exam");
        } else {
          setActiveTab("quizzes");
          setQuizMode("practice");
        }
      };

      const renderSidebarContent = (isDesktop = false) => (
        <div className="space-y-4">
          {isDesktop && (
            <div className="flex items-center justify-between gap-2 pb-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Course Syllabus
              </span>
              <button
                type="button"
                onClick={() => {
                  setSidebarCollapsed(true);
                  setProgressAnnouncement("Course syllabus sidebar hidden for focused reading.");
                }}
                aria-label="Hide syllabus sidebar"
                title="Hide syllabus for focused reading"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-stone-200/60 dark:hover:bg-slate-800/70 transition-colors cursor-pointer whitespace-nowrap"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M9 3v18" />
                  <path d="m15 15-3-3 3-3" />
                </svg>
                <span>Hide</span>
              </button>
            </div>
          )}

          {/* Global Search Trigger & Share Utility */}
          <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  setMobileRailOpen(false);
                  setSearchOpen(true);
                }}
                className="w-full px-3 py-2 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 hover:border-stone-300 dark:hover:border-slate-700 text-left text-xs text-slate-700 dark:text-slate-200 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                aria-label="Search course concepts, weeks, and business cases (Ctrl+K)"
              >
                <span className="flex items-center gap-2 truncate">
                  <svg
                    className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path strokeLinecap="round" d="m21 21-4.3-4.3" />
                  </svg>
                  <span className="truncate font-medium">Search course...</span>
                </span>
                <kbd className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400 bg-stone-100 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 px-1.5 py-0.5 rounded shrink-0">
                  ⌘K
                </kbd>
              </button>

            <SidebarGlossaryTrigger onBeforeOpen={() => setMobileRailOpen(false)} />

            <button
              type="button"
              onClick={copyShareableLink}
              aria-label="Copy shareable link to current view"
              className="w-full px-3 py-1.5 min-h-[34px] rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{copiedLink ? "✓ Link Copied" : "Copy Shareable Link"}</span>
            </button>
          </div>

          {/* Hairline-Separated Local Study Progress & Competency Summary */}
          <div className="pt-4 border-t border-stone-200/90 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">Study Progress</span>
              <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300 font-semibold">
                {completedCount}/{CURRICULUM_DATA.length}
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Course study progress: ${completedCount} of ${CURRICULUM_DATA.length} modules completed`}
              className="w-full h-1.5 bg-stone-200/90 dark:bg-slate-800 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-blue-800 dark:bg-blue-400 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="text-[11.5px] text-slate-600 dark:text-slate-400 tabular-nums">
              Quizzes: {totalQuizCorrect}/{totalQuizAnswered || 0} correct ({QUIZ_QUESTIONS.length} total)
            </div>
            <SidebarCompetencyPanel
              badges={competencyBadges}
              leaderboardBadges={allLeaderboardBadges}
              badgeHistory={badgeHistory}
              radarProfile={strategicRadarProfile}
              onTriggerAction={handleCompetencyAction}
            />
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={handleExportProgressBackup}
                aria-label="Export study progress as JSON backup"
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[34px] rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-800 text-[11.5px] font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700"
              >
                <Icon name="download" className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>Export</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileRailOpen(false);
                  setBackupModalOpen(true);
                }}
                aria-label="Import or manage study progress JSON backup"
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[34px] rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-800 text-[11.5px] font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700"
              >
                <Icon name="upload" className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>Import</span>
              </button>
            </div>
            <ReadingErgonomicsControl
              preferences={readingPreferences}
              onChange={(next) => {
                setReadingPreferences(next);
                setProgressAnnouncement("Updated reading ergonomics.");
              }}
              onOpenShortcuts={() => {
                setMobileRailOpen(false);
                setShortcutsModalOpen(true);
              }}
            />
            <PWAInstallButton />
          </div>

          {/* Hairline-Separated Grouped Syllabus Navigation */}
          <nav aria-label="Course Weeks" className="pt-4 border-t border-stone-200/90 dark:border-slate-800 space-y-5">
            {SIDEBAR_WEEK_GROUPS.map((group) => (
              <div key={group.label} className="space-y-1">
                <div className="px-2 text-[11px] font-semibold text-stone-500 dark:text-slate-400">
                  {group.label}
                </div>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = activeTab === "modules" && selectedWeekId === item.id;
                    const isDone = completedWeeks.includes(item.id);
                    return (
                      <button
                        type="button"
                        key={item.id}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => selectWeekFromRail(item.id)}
                        className={`w-full min-h-[38px] px-2.5 py-2 rounded-lg text-left text-[13px] transition-colors flex items-center justify-between gap-2 whitespace-nowrap cursor-pointer ${
                          isActive
                            ? "bg-stone-200/70 dark:bg-slate-800/90 text-slate-950 dark:text-white font-semibold"
                            : "text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-50 hover:bg-stone-200/40 dark:hover:bg-slate-800/50 font-medium"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`font-mono tabular-nums text-xs w-7 shrink-0 ${
                              isActive ? "text-blue-800 dark:text-blue-400 font-semibold" : "text-slate-500 dark:text-slate-400"
                            }`}
                          >
                            {formatClassShort(item.id)}
                          </span>
                          <span className="truncate">{item.shortTitle}</span>
                        </span>
                        {isDone && (
                          <span
                            className="text-emerald-700 dark:text-emerald-400 font-bold text-xs shrink-0"
                            aria-label="Completed"
                            title="Completed"
                          >
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="pt-3 border-t border-stone-200/80 dark:border-slate-800 space-y-1">
              <div className="px-2 text-[11px] font-semibold text-stone-500 dark:text-slate-400">
                Reference
              </div>
              <button
                type="button"
                aria-current={activeTab === "visuals" ? "page" : undefined}
                onClick={() => {
                  setActiveTab("visuals");
                  setMobileRailOpen(false);
                }}
                className={`w-full min-h-[38px] px-2.5 py-2 rounded-lg text-left text-[13px] transition-colors flex items-center justify-between gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === "visuals"
                    ? "bg-stone-200/70 dark:bg-slate-800/90 text-slate-950 dark:text-white font-semibold"
                    : "text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-50 hover:bg-stone-200/40 dark:hover:bg-slate-800/50 font-medium"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`font-mono tabular-nums text-xs w-7 shrink-0 ${
                      activeTab === "visuals"
                        ? "text-blue-800 dark:text-blue-400 font-semibold"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    FIG
                  </span>
                  <span className="truncate">Visual Library</span>
                </span>
                <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                  31
                </span>
              </button>
            </div>
          </nav>

          {/* Persistent Sticky Sidebar Appearance Toggle */}
          <div
            className={`sticky bottom-0 z-10 pt-3 border-t border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5]/95 dark:bg-[#0B1120]/95 backdrop-blur-sm ${
              isDesktop ? "pb-1" : "-mx-5 px-5 -mb-5 pb-5"
            }`}
          >
            <SidebarThemeToggle
              preference={themePreference}
              resolvedTheme={theme}
              onSelectTheme={selectThemePreference}
            />
          </div>
        </div>
      );

      return (
        <GlossaryDictionaryProvider
          onNavigateToWeek={(wId, subTab) => {
            setSelectedWeekId(wId);
            setActiveTab("modules");
            setWeekSubTab(subTab ?? "notes");
            setMobileRailOpen(false);
          }}
          onAnnouncement={setProgressAnnouncement}
        >
        <div className="min-h-screen bg-[#FBF9F5] dark:bg-[#0B1120] text-slate-800 dark:text-slate-200 flex flex-col font-sans selection:bg-blue-500/20 selection:text-blue-900 dark:selection:text-blue-200 transition-colors">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <div className="sr-only" aria-live="polite">
            {progressAnnouncement}
          </div>

          {/* Strict Three-Zone Executive Top Bar */}
          <header className="print-hide sticky top-0 z-40 bg-[#FBF9F5]/92 dark:bg-[#0B1120]/92 backdrop-blur-md border-b border-stone-200/90 dark:border-slate-800 px-4 sm:px-6 lg:px-8 h-14 flex items-center">
            <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-8">
              {/* Zone 1: Single-line Brand Title (+ mobile menu button) */}
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileRailOpen(true)}
                  aria-expanded={mobileRailOpen}
                  aria-controls="mobile-weeks-drawer"
                  className="lg:hidden p-2 -ml-1.5 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white rounded-md hover:bg-stone-200/60 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Open course classes menu"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className="font-serif text-[15px] sm:text-base font-semibold tracking-tight text-slate-950 dark:text-slate-50 whitespace-nowrap shrink-0 rounded cursor-pointer"
                >
                  Strategic Thinking: Game Theory
                </button>
              </div>

              {/* Zone 2: Clean Single-Line Nav Links */}
              <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-[13px] font-medium h-full">
                {(
                  [
                    { id: "overview", label: "Overview" },
                    { id: "modules", label: "Classes" },
                    { id: "tools", label: "Tools & Solvers" },
                    { id: "quizzes", label: "Quizzes" },
                    { id: "visuals", label: "Visuals" },
                  ] as const
                ).map((navItem) => {
                  const active = activeTab === navItem.id;
                  return (
                    <button
                      type="button"
                      key={navItem.id}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setActiveTab(navItem.id)}
                      className={`h-full inline-flex items-center whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
                        active
                          ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                          : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100"
                      }`}
                    >
                      {navItem.label}
                    </button>
                  );
                })}
              </nav>

              {/* Zone 3: Single Primary Contextual Action */}
              <div className="flex items-center shrink-0">
                {activeTab === "modules" ? (
                  <button
                    type="button"
                    onClick={() => setPresentingWeekId(selectedWeekId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[34px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    title={`Launch classroom Presenter Mode for ${formatClassLabel(selectedWeekId)}`}
                  >
                    <Icon name="present" className="w-3.5 h-3.5" aria-hidden="true" />
                    Present
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab("modules")}
                    className="px-3.5 py-1.5 min-h-[34px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open {formatClassLabel(selectedWeekId)}
                  </button>
                )}
              </div>
            </div>
          </header>

          {/* Mobile Secondary Nav Bar (clean single row when md:hidden) */}
          <nav aria-label="Mobile navigation" className="print-hide md:hidden border-b border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-[#0B1120] px-4 py-1.5 flex items-center justify-between gap-3 overflow-x-auto text-xs font-medium">
            <div className="flex items-center gap-3.5">
              {(
                [
                  { id: "overview", label: "Overview" },
                  { id: "modules", label: formatClassLabel(selectedWeekId) },
                  { id: "tools", label: "Solvers" },
                  { id: "quizzes", label: "Quizzes" },
                  { id: "visuals", label: "Visuals" },
                ] as const
              ).map((navItem) => (
                <button
                  type="button"
                  key={navItem.id}
                  aria-current={activeTab === navItem.id ? "page" : undefined}
                  onClick={() => setActiveTab(navItem.id)}
                  className={`whitespace-nowrap shrink-0 min-h-[34px] py-1 border-b-2 transition-colors cursor-pointer ${
                    activeTab === navItem.id
                      ? "border-blue-800 dark:border-blue-400 text-blue-800 dark:text-blue-400 font-semibold"
                      : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100"
                  }`}
                >
                  {navItem.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={theme === "dark"}
                className="min-h-[32px] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-[#F7F5F0] dark:bg-slate-800 border border-stone-200/90 dark:border-slate-700 rounded-md shrink-0 whitespace-nowrap cursor-pointer"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? "Light" : "Dark"}
              </button>
              <button
                type="button"
                onClick={copyShareableLink}
                className="min-h-[32px] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-[#F7F5F0] dark:bg-slate-800 border border-stone-200/90 dark:border-slate-700 rounded-md shrink-0 whitespace-nowrap cursor-pointer"
                aria-label="Copy shareable link to current view"
              >
                {copiedLink ? "✓" : "Link"}
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="min-h-[32px] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-[#F7F5F0] dark:bg-slate-800 border border-stone-200/90 dark:border-slate-700 rounded-md shrink-0 whitespace-nowrap cursor-pointer"
                aria-label="Search course"
              >
                Search
              </button>
            </div>
          </nav>

          {/* Mobile Slide-Out Week Drawer */}
          {mobileRailOpen && (
            <div
              id="mobile-weeks-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Course Modules Navigation"
              className="print-hide fixed inset-0 z-50 lg:hidden flex"
            >
              <div
                className="fixed inset-0 bg-slate-950/60"
                aria-hidden="true"
                onClick={() => setMobileRailOpen(false)}
              />
              <aside className="relative w-72 max-w-[85vw] bg-[#FBF9F5] dark:bg-[#0B1120] h-full overflow-y-auto p-5 border-r border-stone-200 dark:border-slate-800 shadow-xl space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-slate-800">
                  <span className="font-serif font-semibold text-sm text-slate-950 dark:text-slate-50">Course Modules</span>
                  <button
                    ref={mobileCloseBtnRef}
                    type="button"
                    onClick={() => setMobileRailOpen(false)}
                    className="p-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white rounded hover:bg-stone-200/60 dark:hover:bg-slate-800 cursor-pointer"
                    aria-label="Close modules menu"
                  >
                    <Icon name="x" className="w-4 h-4" />
                  </button>
                </div>
                {renderSidebarContent(false)}
              </aside>
            </div>
          )}

          {/* Main Workspace: Collapsible Left Syllabus Rail + Calm Archival Canvas */}
          <div className="app-workspace-shell flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
            {/* Desktop Left Week Sidebar Rail */}
            {!sidebarCollapsed && (
              <aside
                aria-label="Course Modules Sidebar"
                className="print-hide hidden lg:block w-60 shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-4 border-r border-stone-200/80 dark:border-slate-800/80"
              >
                {renderSidebarContent(true)}
              </aside>
            )}

            {/* Primary Content Canvas */}
            <main
              id="main-content"
              tabIndex={-1}
              className={`flex-1 min-w-0 w-full focus:outline-none ${
                sidebarCollapsed ? "max-w-5xl mx-auto" : ""
              }`}
            >
              {/* Quiet Desktop Sidebar Restore Strip (when collapsed for focused reading) */}
              {sidebarCollapsed && (
                <div className="print-hide hidden lg:flex items-center justify-between gap-3 mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarCollapsed(false);
                      setProgressAnnouncement("Course syllabus sidebar restored.");
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-stone-300 dark:hover:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <svg className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M9 3v18" />
                      <path d="m14 9 3 3-3 3" />
                    </svg>
                    <span>Show Syllabus</span>
                  </button>

                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setSearchOpen(true)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-stone-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                    >
                      <span>Search</span>
                      <kbd className="font-mono text-[10px] text-slate-400">⌘K</kbd>
                    </button>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      aria-pressed={theme === "dark"}
                      className="px-2.5 py-1.5 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-stone-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                    >
                      {theme === "dark" ? "Light" : "Dark"}
                    </button>
                  </div>
                </div>
              )}

              {/* VIEW 1: EXECUTIVE EDITORIAL OVERVIEW & VISUAL COURSE ROADMAP */}
              {activeTab === "overview" && (
                <OverviewRoadmapView
                  curriculum={CURRICULUM_DATA}
                  completedWeeks={completedWeeks}
                  totalQuizAnswered={totalQuizAnswered}
                  totalQuizCorrect={totalQuizCorrect}
                  totalQuizCount={QUIZ_QUESTIONS.length}
                  mistakeBank={mistakeBank}
                  examHistory={examHistory}
                  onToggleWeekCompleted={toggleWeekCompleted}
                  onResetAllProgress={resetAllStudyProgress}
                  onOpenWeek={(weekId, subTab) => {
                    setSelectedWeekId(weekId);
                    setActiveTab("modules");
                    setWeekSubTab(subTab ?? "notes");
                  }}
                  onPresentWeek={(weekId) => {
                    setSelectedWeekId(weekId);
                    openPresenterAt(weekId);
                  }}
                  onOpenTool={(tool) => {
                    setActiveTab("tools");
                    setToolsSubTab(tool);
                  }}
                  onOpenQuizMode={(mode, weekFilter) => {
                    setActiveTab("quizzes");
                    setQuizMode(mode);
                    if (weekFilter !== undefined) {
                      setQuizWeekFilter(weekFilter);
                    }
                  }}
                  onPresentSlide={(weekId, opts) => {
                    setSelectedWeekId(weekId);
                    openPresenterAt(weekId, opts);
                  }}
                  onOpenVisualLibrary={() => setActiveTab("visuals")}
                  onAnnouncement={(msg) => setProgressAnnouncement(msg)}
                  quizModuleBreakdown={quizModuleBreakdown}
                  competencyBadges={competencyBadges}
                  onTriggerCompetencyAction={handleCompetencyAction}
                />
              )}

              {/* VIEW 2: WEEKLY STUDY WORKSPACE (Refined Archival Monograph Sheet) */}
              {activeTab === "modules" && (
                <div className="app-module-sheet bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-6 sm:px-10 lg:px-14 py-7 sm:py-10 space-y-7 animate-fadeIn">
                  {/* Quiet Editorial Module Header */}
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
                          <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400 font-semibold">
                            Class {getClassNumber(selectedWeek.id)} of 12
                          </span>
                          <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">·</span>
                          <span>{selectedWeek.duration}</span>
                        </div>
                        <h1 className="font-serif text-2xl sm:text-[2rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-[1.18] text-balance">
                          {selectedWeek.title}
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                          {selectedWeek.chineseTitle}
                        </p>
                      </div>

                      {/* Completion Toggle + Primary Resource Action + Prev/Next */}
                      <div className="print-hide flex items-center gap-2 shrink-0 flex-wrap">
                        <button
                          type="button"
                          onClick={() => toggleWeekCompleted(selectedWeek.id)}
                          aria-pressed={completedWeeks.includes(selectedWeek.id)}
                          className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                            completedWeeks.includes(selectedWeek.id)
                              ? "bg-emerald-50/90 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          {completedWeeks.includes(selectedWeek.id) ? "✓ Studied" : "Mark Complete"}
                        </button>

                        <button
                          type="button"
                          onClick={() => setPresentingWeekId(selectedWeek.id)}
                          className="px-3.5 py-1.5 min-h-[34px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                          title="Launch fullscreen classroom presentation deck for this class"
                        >
                          <Icon name="present" className="w-3.5 h-3.5" aria-hidden="true" />
                          Present
                        </button>

                        <div className="flex items-center border border-stone-200 dark:border-slate-700 rounded-lg overflow-hidden text-xs">
                          <button
                            type="button"
                            disabled={selectedWeekId <= 0}
                            onClick={() => setSelectedWeekId(selectedWeekId - 1)}
                            className="px-2.5 py-1.5 min-h-[34px] text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                            aria-label="Previous week"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            disabled={selectedWeekId >= 11}
                            onClick={() => setSelectedWeekId(selectedWeekId + 1)}
                            className="px-2.5 py-1.5 min-h-[34px] border-l border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                            aria-label="Next week"
                          >
                            →
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Editorial Underline Workspace Tabs */}
                    <div
                      role="tablist"
                      aria-label="Module study views"
                      onKeyDown={(e) => {
                        const availableTabs: Array<"notes" | "simulator" | "exercise"> = [
                          "notes",
                          "simulator",
                          "exercise",
                        ];
                        const idx = availableTabs.indexOf(weekSubTab);
                        if (e.key === "ArrowRight") {
                          e.preventDefault();
                          setWeekSubTab(availableTabs[(idx + 1) % availableTabs.length]);
                        } else if (e.key === "ArrowLeft") {
                          e.preventDefault();
                          setWeekSubTab(availableTabs[(idx - 1 + availableTabs.length) % availableTabs.length]);
                        }
                      }}
                      className="print-hide flex items-center gap-6 border-b border-stone-200 dark:border-slate-800 overflow-x-auto text-[13px]"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={weekSubTab === "notes"}
                        onClick={() => setWeekSubTab("notes")}
                        className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          weekSubTab === "notes"
                            ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                            : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                        }`}
                      >
                        {selectedWeekId >= 0 && selectedWeekId <= 11
                          ? "Lecture Material"
                          : "Notes & Proofs"}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={weekSubTab === "simulator"}
                        onClick={() => setWeekSubTab("simulator")}
                        className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          weekSubTab === "simulator"
                            ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                            : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                        }`}
                      >
                        Interactive Lab
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={weekSubTab === "exercise"}
                        onClick={() => setWeekSubTab("exercise")}
                        className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          weekSubTab === "exercise"
                            ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                            : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                        }`}
                      >
                        Case Challenge
                      </button>
                    </div>
                  </div>

                  {/* SUBTAB 1: LECTURE NOTES & RECAP */}
                  {weekSubTab === "notes" && (
                    <LazyChunkBoundary variant="workspace" label="Loading Lecture Material...">
                      <LectureNotesView
                        selectedWeek={selectedWeek}
                        onSelectWeek={(id) => setSelectedWeekId(id)}
                        onNavigateToWeek={(wId, tab) => {
                          setSelectedWeekId(wId);
                          if (tab) setWeekSubTab(tab);
                        }}
                        onPresentWeek={openPresenterAt}
                      />
                    </LazyChunkBoundary>
                  )}

                  {/* SUBTAB 2: INTERACTIVE SIMULATOR */}
                  {weekSubTab === "simulator" && (
                    <div className="space-y-6">
                      {selectedWeekId === 3 && (
                        <div className="p-4 sm:p-5 bg-[#F7F5F0] dark:bg-slate-800/45 border border-stone-200/90 dark:border-slate-700/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-0.5 text-xs">
                            <div className="font-serif text-sm font-semibold text-slate-950 dark:text-slate-100">
                              Explore Class 4 Continuous Competition Models
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                              Analyze Cournot reaction curves, Stackelberg leadership, and differentiated Bertrand price competition in the interactive Oligopoly Solver.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab("tools");
                              setToolsSubTab("oligopoly");
                            }}
                            className="px-3.5 py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Open Oligopoly Solver →
                          </button>
                        </div>
                      )}
                      <LazyChunkBoundary variant="simulator" label="Loading Interactive Lab...">
                        {selectedWeekId === 11 ? (
                          <CourseSynthesisWorkbench
                            onNavigateToWeek={(wId, tab) => {
                              setSelectedWeekId(wId);
                              if (tab) setWeekSubTab(tab);
                            }}
                          />
                        ) : selectedWeekId === 10 ? (
                          <AsymmetricInfoSimulator />
                        ) : selectedWeekId === 9 ? (
                          <BargainingSimulator />
                        ) : selectedWeekId === 8 ? (
                          <MechanismDesignSimulator />
                        ) : selectedWeekId === 7 ? (
                          <AuctionSimulator />
                        ) : selectedWeekId === 6 ? (
                          <RepeatedGameSimulator />
                        ) : selectedWeekId === 5 ? (
                          <CommitmentGameTree initialK={1.0} />
                        ) : selectedWeekId === 4 ? (
                          <MixedStrategyVisualizer initialPresetId="coffee_chain" />
                        ) : selectedWeekId === 3 ? (
                          <DominanceSolvableMatrix initialPresetId="classic_3x3" />
                        ) : selectedWeekId === 2 ? (
                          <GameTreeDiagram initialPresetId="entry_deterrence" />
                        ) : (
                          <PayoffMatrixSolver
                            initialPresetId="coffee_chain"
                            onSendToTikz={(payload) => {
                              setCustomTikzExport(payload);
                              setActiveTab("tools");
                              setToolsSubTab("tikz");
                              setProgressAnnouncement(`Exported ${payload.title} to GameTikz Studio.`);
                            }}
                            onAnnouncement={setProgressAnnouncement}
                          />
                        )}
                      </LazyChunkBoundary>
                    </div>
                  )}

                  {/* SUBTAB 3: CASE CHALLENGE (Executive Editorial Brief) */}
                  {weekSubTab === "exercise" && (
                    <div className="space-y-8">
                      {selectedWeek?.caseAnalysis ? (
                        <div className="space-y-8 animate-fadeIn max-w-[820px]">
                          <div className="space-y-2 pb-5 border-b border-stone-200 dark:border-slate-800">
                            <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                              Executive Decision Brief · {formatClassLabel(selectedWeek.id)}
                            </div>
                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight text-balance">
                              {selectedWeek.caseAnalysis.title}
                            </h2>
                            {selectedWeek.caseAnalysis.subtitle && (
                              <p className="text-sm text-slate-600 dark:text-slate-400">
                                {selectedWeek.caseAnalysis.subtitle}
                              </p>
                            )}
                          </div>

                          {/* Executive Scenario */}
                          <div className="space-y-2 max-w-[68ch]">
                            <div className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                              Scenario Context
                            </div>
                            <p className="text-[15.5px] text-slate-800 dark:text-slate-200 leading-[1.72]">
                              {selectedWeek.caseAnalysis.scenario}
                            </p>
                          </div>

                          {/* Contextual Interactive Model */}
                          {selectedWeek.id >= 2 && selectedWeek.id <= 10 && (
                            <LazyChunkBoundary variant="simulator" label="Loading Interactive Model...">
                              {selectedWeek.id === 2 && <GameTreeDiagram initialPresetId="entry_deterrence" />}
                              {selectedWeek.id === 3 && <DominanceSolvableMatrix initialPresetId="classic_3x3" />}
                              {selectedWeek.id === 4 && <MixedStrategyVisualizer initialPresetId="coffee_chain" />}
                              {selectedWeek.id === 5 && <CommitmentGameTree initialK={1.0} />}
                              {selectedWeek.id === 6 && <RepeatedGameSimulator />}
                              {selectedWeek.id === 7 && <AuctionSimulator />}
                              {selectedWeek.id === 8 && <MechanismDesignSimulator initialTab="gsp" />}
                              {selectedWeek.id === 9 && <BargainingSimulator />}
                              {selectedWeek.id === 10 && <AsymmetricInfoSimulator />}
                            </LazyChunkBoundary>
                          )}

                          {/* Academic Booktabs Payoff Matrix if applicable */}
                          {selectedWeek.caseAnalysis.matrix && (
                            <div className="space-y-3">
                              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Payoff Matrix · {selectedWeek.caseAnalysis.matrix.player1} vs. {selectedWeek.caseAnalysis.matrix.player2}
                              </div>
                              <div className="overflow-x-auto">
                                <table className="w-full max-w-2xl text-sm text-center border-collapse">
                                  <thead>
                                    <tr className="border-t-2 border-b border-slate-800 dark:border-slate-300">
                                      <th className="py-3 px-3 text-left text-xs text-slate-500 dark:text-slate-400 font-semibold">
                                        {selectedWeek.caseAnalysis.matrix.player1} \ {selectedWeek.caseAnalysis.matrix.player2}
                                      </th>
                                      {selectedWeek.caseAnalysis.matrix.actions.map((act: string, aIdx: number) => (
                                        <th key={aIdx} className="py-3 px-4 font-semibold text-rose-800 dark:text-rose-300">
                                          {act}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-stone-200 dark:divide-slate-800 border-b-2 border-slate-800 dark:border-slate-300">
                                    {selectedWeek.caseAnalysis.matrix.actions.map((rowAct: string, rIdx: number) => (
                                      <tr key={rIdx}>
                                        <td className="py-3.5 px-3 text-left font-semibold text-blue-800 dark:text-blue-300 whitespace-nowrap">
                                          {rowAct}
                                        </td>
                                        {selectedWeek.caseAnalysis.matrix.payoffs[rIdx].map((payoff: [string, string], cIdx: number) => (
                                          <td key={cIdx} className="py-3.5 px-4 font-mono tabular-nums text-slate-900 dark:text-slate-100">
                                            <span className="text-blue-800 dark:text-blue-400 font-semibold">{payoff[0]}</span>,{" "}
                                            <span className="text-rose-700 dark:text-rose-400 font-semibold">{payoff[1]}</span>
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}

                          {/* Extensive Tree description */}
                          {selectedWeek.caseAnalysis.treeDescription && selectedWeek.id !== 2 && (
                            <div className="px-5 py-4 bg-[#F7F5F0]/80 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-1.5 max-w-[68ch]">
                              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                Extensive-Form Sequence
                              </div>
                              <p className="text-xs text-slate-700 dark:text-slate-300 font-mono leading-relaxed">
                                {selectedWeek.caseAnalysis.treeDescription}
                              </p>
                            </div>
                          )}

                          {/* Challenge Question */}
                          {selectedWeek.caseAnalysis.prompt && (
                            <div className="px-6 py-5 bg-amber-50/55 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/60 rounded-xl space-y-2 max-w-[68ch]">
                              <div className="text-xs font-semibold text-amber-900 dark:text-amber-300">
                                Boardroom Question
                              </div>
                              <p className="text-[15.5px] text-slate-950 dark:text-slate-100 leading-[1.68] font-medium whitespace-pre-line">
                                {selectedWeek.caseAnalysis.prompt}
                              </p>
                            </div>
                          )}

                          {/* Model Solution Toggle */}
                          {selectedWeek.caseAnalysis.solution && (
                            <div className="pt-4 border-t border-stone-200 dark:border-slate-800 space-y-4 max-w-[68ch]">
                              <button
                                type="button"
                                onClick={() => setShowExerciseSolution(!showExerciseSolution)}
                                className="px-4 py-2.5 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Icon name={showExerciseSolution ? "eyeOff" : "eye"} className="w-4 h-4" />
                                {showExerciseSolution ? "Hide Model Solution" : "Reveal Model Solution"}
                              </button>

                              {showExerciseSolution && (
                                <div className="px-6 py-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-4 animate-fadeIn text-sm">
                                  <div>
                                    <div className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                                      Equilibrium Solution
                                    </div>
                                    <p className="font-mono text-slate-950 dark:text-slate-100 mt-1 font-semibold">
                                      {selectedWeek.caseAnalysis.solution.equilibrium}
                                    </p>
                                  </div>
                                  <div>
                                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                      Derivation &amp; Best Responses
                                    </div>
                                    <p className="text-slate-700 dark:text-slate-300 leading-[1.7] mt-1 whitespace-pre-line">
                                      {selectedWeek.caseAnalysis.solution.breakdown}
                                    </p>
                                  </div>
                                  <div className="pt-3.5 border-t border-stone-200 dark:border-slate-800">
                                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                      Executive Takeaway
                                    </div>
                                    <p className="text-slate-950 dark:text-slate-100 leading-[1.7] mt-1 font-medium">
                                      {selectedWeek.caseAnalysis.solution.managerialTakeaway}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="py-12 text-center space-y-4">
                          <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50">
                            Executive Case Analysis · {formatClassLabel(selectedWeek.id)}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                            Explore the full lecture notes or jump directly to Class 2&apos;s pricing dilemma case.
                          </p>
                          <div className="flex items-center justify-center gap-3">
                            <button
                              type="button"
                              onClick={() => setWeekSubTab("notes")}
                              className="px-3.5 py-2 border border-stone-200 dark:border-slate-700 hover:bg-stone-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-lg transition-colors cursor-pointer"
                            >
                              Read Lecture Notes
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedWeekId(1)}
                              className="px-3.5 py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                            >
                              Try Class 2 Case
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* VIEW 3: TOOLS & SOLVERS */}
              {activeTab === "tools" && (
                <div className="bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-6 sm:px-10 lg:px-12 py-7 sm:py-10 space-y-8 animate-fadeIn">
                  <div className="space-y-6">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span>Quantitative Strategy Workbench</span>
                        <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                          ·
                        </span>
                        <span>3 Interactive Calculators &amp; LaTeX Export</span>
                      </div>
                      <h1 className="font-serif text-2xl sm:text-[2rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-[1.16] text-balance">
                        Tools &amp; Solvers
                      </h1>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-[64ch]">
                        Model custom strategic interactions, explore oligopoly equilibrium curves,
                        and export publication-ready LaTeX TikZ code directly from your solved games.
                      </p>
                    </div>

                    {/* 3-Column Tool Orientation Strip */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x md:divide-stone-200/90 dark:md:divide-slate-800 py-4 border-t border-b border-stone-200/90 dark:border-slate-800">
                      {(
                        [
                          {
                            id: "matrix" as const,
                            num: "01",
                            title: "2×2 Matrix Solver",
                            desc: "Editable payoffs & labels, dominance check, and live (p*, q*) best-response plot.",
                          },
                          {
                            id: "oligopoly" as const,
                            num: "02",
                            title: "Oligopoly Solver",
                            desc: "Cournot, Stackelberg & Bertrand reaction curves, welfare ledger, and KaTeX FOC proofs.",
                          },
                          {
                            id: "tikz" as const,
                            num: "03",
                            title: "GameTikz Studio",
                            desc: customTikzExport
                              ? `Custom export loaded (${customTikzExport.source === "matrix" ? "Matrix" : "Oligopoly"}) plus 4 LaTeX templates.`
                              : "Instant SVG preview, copyable .tex templates, and expandable external canvas.",
                          },
                        ] as const
                      ).map((tool, idx) => {
                        const isActive = toolsSubTab === tool.id;
                        return (
                          <button
                            key={tool.id}
                            type="button"
                            onClick={() => setToolsSubTab(tool.id)}
                            className={`text-left transition-colors cursor-pointer group ${
                              idx === 0
                                ? "md:pr-6"
                                : idx === 1
                                  ? "md:px-6"
                                  : "md:pl-6"
                            }`}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-mono text-[11px] font-semibold text-blue-800 dark:text-blue-400">
                                {tool.num}
                              </span>
                              {isActive && (
                                <span className="text-[11px] font-medium text-blue-800 dark:text-blue-400">
                                  Active
                                </span>
                              )}
                            </div>
                            <div
                              className={`font-serif text-[15px] font-semibold mt-1 transition-colors ${
                                isActive
                                  ? "text-slate-950 dark:text-white"
                                  : "text-slate-700 dark:text-slate-300 group-hover:text-slate-950 dark:group-hover:text-white"
                              }`}
                            >
                              {tool.title}
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                              {tool.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Editorial Underline Tablist */}
                    <div
                      role="tablist"
                      aria-label="Select strategic solver tool"
                      onKeyDown={(e) => {
                        const toolsOrder: ToolsSubTab[] = ["matrix", "oligopoly", "tikz"];
                        const idx = toolsOrder.indexOf(toolsSubTab);
                        if (e.key === "ArrowRight") {
                          e.preventDefault();
                          setToolsSubTab(toolsOrder[(idx + 1) % toolsOrder.length]);
                        } else if (e.key === "ArrowLeft") {
                          e.preventDefault();
                          setToolsSubTab(toolsOrder[(idx - 1 + toolsOrder.length) % toolsOrder.length]);
                        }
                      }}
                      className="flex items-center gap-6 border-b border-stone-200 dark:border-slate-800 overflow-x-auto text-[13px]"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={toolsSubTab === "matrix"}
                        onClick={() => setToolsSubTab("matrix")}
                        className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          toolsSubTab === "matrix"
                            ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                            : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                        }`}
                      >
                        2×2 Matrix Solver
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={toolsSubTab === "oligopoly"}
                        onClick={() => setToolsSubTab("oligopoly")}
                        className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          toolsSubTab === "oligopoly"
                            ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                            : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                        }`}
                      >
                        Oligopoly Solver
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={toolsSubTab === "tikz"}
                        onClick={() => setToolsSubTab("tikz")}
                        className={`pb-3 pt-1 min-h-[40px] border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          toolsSubTab === "tikz"
                            ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-white font-semibold"
                            : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                        }`}
                      >
                        GameTikz Studio
                        {customTikzExport && (
                          <span className="ml-1.5 font-mono text-[11px] text-blue-800 dark:text-blue-400">
                            · Export Ready
                          </span>
                        )}
                      </button>
                    </div>
                  </div>

                  <LazyChunkBoundary variant="simulator" label="Loading Interactive Solver...">
                    {toolsSubTab === "matrix" && (
                      <PayoffMatrixSolver
                        initialPresetId="coffee_chain"
                        onSendToTikz={(payload) => {
                          setCustomTikzExport(payload);
                          setToolsSubTab("tikz");
                          setProgressAnnouncement(`Exported ${payload.title} to GameTikz Studio.`);
                        }}
                        onAnnouncement={setProgressAnnouncement}
                      />
                    )}
                    {toolsSubTab === "oligopoly" && (
                      <OligopolySimulator
                        onSendToTikz={(payload) => {
                          setCustomTikzExport(payload);
                          setToolsSubTab("tikz");
                          setProgressAnnouncement(`Exported ${payload.title} to GameTikz Studio.`);
                        }}
                        onAnnouncement={setProgressAnnouncement}
                      />
                    )}
                    {toolsSubTab === "tikz" && (
                      <GameTikzStudio
                        customExport={customTikzExport}
                        onClearCustomExport={() => setCustomTikzExport(null)}
                        onJumpToSolver={(solver) => setToolsSubTab(solver)}
                        onAnnouncement={setProgressAnnouncement}
                      />
                    )}
                  </LazyChunkBoundary>
                </div>
              )}

              {/* VIEW 4: QUIZZES, MOCK EXAMS & MISTAKE REVIEW */}
              {activeTab === "quizzes" && (
                <LazyChunkBoundary variant="workspace" label="Loading Exam & Quiz Workbench...">
                  <ExamAndMistakeWorkbench
                    questions={QUIZ_QUESTIONS}
                    quizMode={quizMode}
                    onChangeQuizMode={setQuizMode}
                    practiceAnswers={quizAnswers}
                    onUpdatePracticeAnswer={(qId, optIdx) =>
                      setQuizAnswers(prev => ({ ...prev, [qId]: optIdx }))
                    }
                    onClearSinglePracticeAnswer={clearSinglePracticeAnswer}
                    onResetPracticeAnswers={() => {
                      setQuizAnswers({});
                      setProgressAnnouncement("Practice quiz responses cleared.");
                    }}
                    quizWeekFilter={quizWeekFilter}
                    onChangeQuizWeekFilter={setQuizWeekFilter}
                    mistakeBank={mistakeBank}
                    onRecordMistake={recordMistake}
                    onToggleFlag={toggleQuestionFlag}
                    onUpdateReviewNote={updateQuestionReviewNote}
                    onClearReviewLater={clearReviewLaterFlags}
                    onResolveMistake={resolveMistake}
                    onClearMistakeBank={() => {
                      setMistakeBank({});
                      setProgressAnnouncement("Mistake review queue cleared.");
                    }}
                    examHistory={examHistory}
                    onSaveExamAttempt={(attempt) =>
                      setExamHistory(prev => [attempt, ...prev].slice(0, 20))
                    }
                    onClearExamHistory={() => {
                      setExamHistory([]);
                      setProgressAnnouncement("Mock exam history cleared.");
                    }}
                    onNavigateToWeek={(wId, subTab) => {
                      setSelectedWeekId(wId);
                      setActiveTab("modules");
                      setWeekSubTab(subTab ?? "notes");
                    }}
                    onAnnouncement={(msg) => setProgressAnnouncement(msg)}
                    flashcardProgress={flashcardProgress}
                    onUpdateFlashcardProgress={setFlashcardProgress}
                  />
                </LazyChunkBoundary>
              )}

              {/* VIEW 5: APPENDIX VISUALS — SEARCHABLE TIKZ DIAGRAM LIBRARY */}
              {activeTab === "visuals" && (
                <LazyChunkBoundary variant="workspace" label="Loading Visual Reference Library...">
                  <AppendixVisuals
                    onOpenWeek={(wId, subTab) => {
                      setSelectedWeekId(wId);
                      setActiveTab("modules");
                      setWeekSubTab(subTab ?? "notes");
                    }}
                    onPresentSlide={(wId, opts) => {
                      setSelectedWeekId(wId);
                      openPresenterAt(wId, opts);
                    }}
                    onAnnouncement={(msg) => setProgressAnnouncement(msg)}
                  />
                </LazyChunkBoundary>
              )}
            </main>
          </div>

          {/* Global Command Search Dialog (loaded on demand) */}
          {searchOpen && (
            <LazyChunkBoundary variant="modal" label="Loading Course Search...">
              <GlobalSearchModal
                isOpen={searchOpen}
                onClose={() => setSearchOpen(false)}
                weeks={searchableWeeks}
                quizzes={searchableQuizzes}
                onNavigate={handleSearchNavigate}
              />
            </LazyChunkBoundary>
          )}

          {/* Progress Backup & Restore Dialog (loaded on demand) */}
          {backupModalOpen && (
            <LazyChunkBoundary variant="modal" label="Loading Backup Manager...">
              <ProgressBackupModal
                isOpen={backupModalOpen}
                onClose={() => setBackupModalOpen(false)}
                currentSummary={summarizeProgressSnapshot(buildCurrentProgressSnapshot())}
                onExportBackup={handleExportProgressBackup}
                onConfirmRestore={handleRestoreProgressBackup}
              />
            </LazyChunkBoundary>
          )}

          {/* Fullscreen Classroom Presenter Mode (loaded on demand) */}
          {presentingWeekId !== null && (
            <LazyChunkBoundary variant="modal" label="Loading Classroom Presenter...">
              <PresenterModeModal
                week={CURRICULUM_DATA.find((w) => w.id === presentingWeekId) ?? null}
                theme={theme}
                initialSection={presentingLaunchOpts.section}
                initialSlideIndex={presentingLaunchOpts.slideIndex}
                launchNonce={presentingLaunchOpts.nonce}
                onToggleTheme={toggleTheme}
                onClose={() => setPresentingWeekId(null)}
                onJumpToWeekLab={(wId) => {
                  setSelectedWeekId(wId);
                  setActiveTab("modules");
                  setWeekSubTab("simulator");
                }}
                onJumpToWeekQuiz={(wId) => {
                  setActiveTab("quizzes");
                  setQuizMode("practice");
                  setQuizWeekFilter(wId);
                }}
                onPresentAnotherWeek={(wId) => {
                  setSelectedWeekId(wId);
                  openPresenterAt(wId);
                }}
              />
            </LazyChunkBoundary>
          )}

          {/* Quiet Academic Footer */}
          <footer className="print-hide mt-auto border-t border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-[#0B1120] py-6 px-4 sm:px-6 lg:px-8 text-xs text-slate-500 dark:text-slate-400">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
              <span className="font-serif font-semibold text-slate-800 dark:text-slate-200">
                Strategic Thinking: Game Theory for Business Strategy
              </span>
              <span>Executive Strategic Decision Sciences · Classes 1–12</span>
            </div>
          </footer>

          {/* Running 'Course Page' Footer repeated on every physical print page via @media print in index.css */}
          <div className="print-course-page-footer" aria-hidden="true">
            <div className="print-course-progress-row">
              <span className="print-course-progress-label">Course Material Coverage</span>
              <div className="print-course-progress-track">
                <div className="print-course-progress-reach" />
                <div className="print-course-progress-fill" />
              </div>
              <span className="print-course-progress-value">
                {printCoursePageInfo.coverageLabel}
              </span>
            </div>
            <div className="print-course-page-footer-row">
              <span className="print-course-page-footer-brand">
                Strategic Thinking: Game Theory for Business Strategy
              </span>
              <span className="print-course-page-footer-meta">
                <span className="print-course-page-footer-page">
                  {printCoursePageInfo.pageLabel}
                </span>
                {printCoursePageInfo.url && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="print-course-page-footer-url">
                      {printCoursePageInfo.url}
                    </span>
                  </>
                )}
              </span>
            </div>
          </div>

          <KeyboardShortcutsModal
            isOpen={shortcutsModalOpen}
            onClose={() => setShortcutsModalOpen(false)}
          />

          <GlossaryKeyboardBridge
            disabled={
              searchOpen ||
              backupModalOpen ||
              shortcutsModalOpen ||
              presentingWeekId !== null
            }
          />
          <GlossaryDictionaryOverlay />

          <OfflineIndicator />

          <BadgeUnlockToast
            badge={newlyEarnedBadge}
            onDismiss={() => setNewlyEarnedBadge(null)}
          />
        </div>
        </GlossaryDictionaryProvider>
      );
    }

    export default App;
