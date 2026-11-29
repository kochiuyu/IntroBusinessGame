import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { BUSINESS_CASES_DATA } from "../data/businessCasesData";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";

export interface SearchableWeekItem {
  id: number;
  title: string;
  chineseTitle: string;
  duration: string;
  coreConcepts: string[];
  businessCases: string[];
  takeaway?: string;
}

export interface SearchableQuizItem {
  id: string;
  weekId: number;
  weekTag: string;
  title?: string;
  question: string;
}

export type SearchDestination =
  | { kind: "week"; weekId: number; subTab: "notes" | "simulator" | "exercise" }
  | { kind: "cases"; weekId: number }
  | { kind: "quiz"; weekId: number | "all"; mode?: "practice" | "exam" | "mistakes" }
  | { kind: "tools"; subTab: "matrix" | "oligopoly" | "tikz" };

interface SearchEntry {
  id: string;
  category: "Module" | "Concept & Formula" | "Business Case" | "Practice Quiz" | "Tool & Exam";
  title: string;
  subtitle: string;
  keywords: string;
  weekLabel: string;
  destination: SearchDestination;
}

const CORE_GLOSSARY_INDEX: Array<{
  term: string;
  weekId: number;
  summary: string;
  formula?: string;
}> = [
  {
    term: "Nash Equilibrium",
    weekId: 3,
    summary: "Strategy profile where no player can profitably deviate unilaterally.",
    formula: "u_i(s_i*, s_{-i}*) >= u_i(s_i, s_{-i}*)",
  },
  {
    term: "Prisoner's Dilemma & Dominant Strategy",
    weekId: 1,
    summary: "Individual best responses lead to a Pareto-inferior collective outcome.",
  },
  {
    term: "Backward Induction & Subgame Perfection (SPNE)",
    weekId: 2,
    summary: "Solve sequential extensive-form trees from terminal nodes backward to eliminate non-credible threats.",
  },
  {
    term: "IESDS (Iterated Elimination of Strictly Dominated Strategies)",
    weekId: 3,
    summary: "Iteratively prune strategies that always pay strictly less than another strategy.",
  },
  {
    term: "Mixed Strategy & Indifference Principle",
    weekId: 4,
    summary: "Randomize actions so your rival earns identical expected payoffs across pure counter-moves.",
  },
  {
    term: "Strategic Commitment & Sunk Cost Cancellation",
    weekId: 5,
    summary: "Irreversible upfront moves that alter marginal continuation incentives (Cortés burning ships).",
  },
  {
    term: "Grim Trigger & Folk Theorem (Repeated Games)",
    weekId: 6,
    summary: "Sustaining cooperation in repeated rivalry when patience δ meets (T - R)/(T - P).",
  },
  {
    term: "First-Price vs. Second-Price (Vickrey) Auctions",
    weekId: 7,
    summary: "Truthful bidding is weakly dominant in Vickrey auctions; bid shading in first-price auctions.",
  },
  {
    term: "Revenue Equivalence, Winner's Curse & GSP Ad Auctions",
    weekId: 8,
    summary: "Myerson optimal reserve pricing, common-value bid shading, and Google keyword auctions.",
  },
  {
    term: "Nash Bargaining vs. Rubinstein Alternating Offers",
    weekId: 9,
    summary: "Threat points, bargaining power α, and patience ratios δ₁, δ₂ governing surplus splits.",
  },
  {
    term: "Adverse Selection, Moral Hazard & Signaling",
    weekId: 10,
    summary: "Akerlof lemons unraveling, Spence warranty signaling, screening menus, and principal-agent incentives.",
  },
  {
    term: "Master Diagnostic Flowchart & 10-Class Synthesis",
    weekId: 11,
    summary: "End-to-end decision tree mapping strategic situations to the exact equilibrium framework.",
  },
];

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  weeks: SearchableWeekItem[];
  quizzes: SearchableQuizItem[];
  onNavigate: (dest: SearchDestination) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  weeks,
  quizzes,
  onNavigate,
}) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const listId = useId();

  const indexEntries = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];

    for (const w of weeks) {
      entries.push({
        id: `week-${w.id}`,
        category: "Module",
        title: `${formatClassLabel(w.id)}: ${w.title}`,
        subtitle: `${w.chineseTitle} · ${w.coreConcepts.slice(0, 3).join(" · ")}`,
        keywords: `${formatClassLabel(w.id)} ${formatClassShort(w.id)} ${w.title} ${w.chineseTitle} ${w.coreConcepts.join(" ")} ${w.businessCases.join(" ")} ${w.takeaway || ""}`.toLowerCase(),
        weekLabel: formatClassShort(w.id),
        destination: { kind: "week", weekId: w.id, subTab: w.id === 11 ? "simulator" : "notes" },
      });
    }

    for (const item of CORE_GLOSSARY_INDEX) {
      entries.push({
        id: `concept-${item.weekId}-${item.term}`,
        category: "Concept & Formula",
        title: item.term,
        subtitle: item.summary,
        keywords: `${item.term} ${item.summary} ${item.formula || ""} ${formatClassLabel(item.weekId)} ${formatClassShort(item.weekId)}`.toLowerCase(),
        weekLabel: formatClassShort(item.weekId),
        destination: { kind: "week", weekId: item.weekId, subTab: "notes" },
      });
    }

    for (const c of BUSINESS_CASES_DATA) {
      entries.push({
        id: `case-${c.id}`,
        category: "Business Case",
        title: c.title,
        subtitle: `${c.industry} · ${c.gameModelMapping.modelType}`,
        keywords: `${c.title} ${c.subtitle} ${c.industry} ${c.players.join(" ")} ${c.gameModelMapping.modelType} ${c.gameModelMapping.equilibriumConcept} ${formatClassLabel(c.weekId)} ${formatClassShort(c.weekId)}`.toLowerCase(),
        weekLabel: formatClassShort(c.weekId),
        destination: { kind: "cases", weekId: c.weekId },
      });
    }

    entries.push(
      {
        id: "tool-oligopoly",
        category: "Tool & Exam",
        title: "Cournot, Stackelberg & Bertrand Oligopoly Solver",
        subtitle: "Interactive best-response curves, welfare ledger, and Bertrand Paradox escape slider",
        keywords: "cournot stackelberg bertrand oligopoly reaction curve best response duopoly price competition quantity solver",
        weekLabel: "C4 · Tool",
        destination: { kind: "tools", subTab: "oligopoly" },
      },
      {
        id: "exam-mock",
        category: "Tool & Exam",
        title: "Timed Mock Exam & Weak-Area Diagnostic",
        subtitle: "Configurable closed-book exam timer across Classes 2–12 with module accuracy breakdown",
        keywords: "mock exam timed test review midterm final diagnostic score",
        weekLabel: "Exam",
        destination: { kind: "quiz", weekId: "all", mode: "exam" },
      },
      {
        id: "exam-mistakes",
        category: "Tool & Exam",
        title: "Mistake Review & Weak-Area Re-Test",
        subtitle: "Drill missed or flagged scenario questions until resolved",
        keywords: "mistake review weak areas flagged retest wrong answers",
        weekLabel: "Review",
        destination: { kind: "quiz", weekId: "all", mode: "mistakes" },
      }
    );

    for (const q of quizzes) {
      entries.push({
        id: `quiz-${q.id}`,
        category: "Practice Quiz",
        title: q.title || q.question,
        subtitle: q.question,
        keywords: `${q.title || ""} ${q.question} ${q.weekTag} ${formatClassLabel(q.weekId)} ${formatClassShort(q.weekId)}`.toLowerCase(),
        weekLabel: formatClassShort(q.weekId),
        destination: { kind: "quiz", weekId: q.weekId, mode: "practice" },
      });
    }

    return entries;
  }, [weeks, quizzes]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return indexEntries.slice(0, 14);
    }
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return indexEntries
      .filter((entry) => {
        const haystack = `${entry.title} ${entry.subtitle} ${entry.keywords}`.toLowerCase();
        return tokens.every((tok) => haystack.includes(tok));
      })
      .slice(0, 24);
  }, [query, indexEntries]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelect = (entry: SearchEntry) => {
    onNavigate(entry.destination);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-start justify-center pt-12 sm:pt-20 px-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onKeyDown={handleKeyDown}
    >
      <div
        className="fixed inset-0"
        aria-hidden="true"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl border border-stone-200/90 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col max-h-[82vh]">
        {/* Header & Input */}
        <div className="p-4 sm:p-5 border-b border-stone-200/90 dark:border-slate-800 space-y-2.5 bg-[#FBF9F5] dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3">
            <h2 id={titleId} className="font-serif text-base font-semibold text-slate-950 dark:text-slate-50">
              Search Curriculum, Concepts &amp; Cases
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-[#F7F5F0] dark:hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
              aria-label="Close search dialog"
            >
              Esc to close
            </button>
          </div>
          <div className="relative">
            <svg
              className="w-4 h-4 text-stone-500 dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path strokeLinecap="round" d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Nash, Grim Trigger, Vickrey, TSMC, Rubinstein, Lemons..."
              aria-label="Search curriculum modules, concepts, formulas, cases, and quizzes"
              aria-controls={listId}
              aria-activedescendant={results[activeIndex] ? `${listId}-opt-${activeIndex}` : undefined}
              className="w-full pl-9 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 bg-white dark:bg-slate-950 border border-stone-300/90 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 dark:focus:ring-blue-400"
            />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between" aria-live="polite">
            <span className="tabular-nums">
              {query.trim()
                ? `${results.length} matching result${results.length === 1 ? "" : "s"}`
                : "Showing modules and core frameworks"}
            </span>
            <span className="hidden sm:inline text-slate-500 dark:text-slate-400">
              Use ↑ / ↓ and Enter to open
            </span>
          </div>
        </div>

        {/* Results */}
        <ul
          id={listId}
          role="listbox"
          aria-label="Search results"
          className="overflow-y-auto divide-y divide-stone-200/80 dark:divide-slate-800 p-2 bg-white dark:bg-slate-900"
        >
          {results.length === 0 ? (
            <li className="py-10 text-center text-sm text-slate-600 dark:text-slate-400">
              No matching concepts, cases, or modules found for “{query}”.
            </li>
          ) : (
            results.map((entry, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <li
                  key={entry.id}
                  id={`${listId}-opt-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(entry)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl transition-colors flex items-start justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? "bg-blue-50/90 dark:bg-blue-950/55 text-slate-950 dark:text-slate-50"
                        : "hover:bg-[#F7F5F0]/85 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                        {entry.category} · {entry.weekLabel}
                      </div>
                      <div className="text-sm font-semibold text-slate-950 dark:text-slate-50 truncate">
                        {entry.title}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                        {entry.subtitle}
                      </div>
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0 mt-1">
                      Open →
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
};
