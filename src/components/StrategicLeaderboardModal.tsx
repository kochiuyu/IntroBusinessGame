import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import type {
  BadgeCategory,
  BadgeHistoryRecord,
  EvaluatedCompetencyBadge,
} from "../data/competencyBadges";
import { CompetencyEmblem } from "./SidebarCompetencyPanel";
import {
  buildCredentialId,
  downloadStrategicCompetencyCertificatePdf,
} from "../utils/competencyCertificatePdf";
import {
  CERT_RECIPIENT_NAME_KEY,
  CERT_RECIPIENT_ROLE_KEY,
  PROGRESS_BACKUP_SYNC_EVENT,
} from "../utils/progressBackup";

interface StrategicLeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  badges: EvaluatedCompetencyBadge[];
  badgeHistory?: Record<string, BadgeHistoryRecord>;
  onTriggerAction: (action: { type: "week" | "quiz" | "exam"; weekId?: number }) => void;
}

type ModalTab = "catalog" | "history";
type StatusFilter = "all" | "unlocked" | "locked";
type CategoryFilter = "All" | BadgeCategory;
type HistorySortOrder = "newest" | "oldest";

interface ExecutiveRankTier {
  label: string;
  minEarned: number;
  summary: string;
}

const EXECUTIVE_RANK_TIERS: ExecutiveRankTier[] = [
  {
    label: "Apprentice",
    minEarned: 0,
    summary: "Beginning strategic diagnosis across modules and quizzes.",
  },
  {
    label: "Tactical Analyst",
    minEarned: 5,
    summary: "Solves static dominance, trees, and foundational quiz sets.",
  },
  {
    label: "Equilibrium Strategist",
    minEarned: 14,
    summary: "Commands dynamic games, mixed strategies, and repeated competition.",
  },
  {
    label: "Mechanism Architect",
    minEarned: 26,
    summary: "Masters auctions, bargaining, signaling, and high-precision quizzes.",
  },
  {
    label: "Grand Strategist",
    minEarned: 36,
    summary: "Near-complete or full mastery across all 40 Strategic Competencies.",
  },
];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Core Pillars",
  "Weekly Milestones",
  "Quiz Mastery",
  "Exam & Phase Honors",
];

function computeBadgePoints(badge: EvaluatedCompetencyBadge): number {
  if (badge.earned) return badge.category === "Core Pillars" && badge.mastered ? 125 : 100;
  return Math.round((badge.progressPct / 100) * 50);
}

function getCurrentRank(earnedCount: number): {
  current: ExecutiveRankTier;
  next: ExecutiveRankTier | null;
  tierIndex: number;
} {
  let tierIndex = 0;
  for (let i = 0; i < EXECUTIVE_RANK_TIERS.length; i++) {
    if (earnedCount >= EXECUTIVE_RANK_TIERS[i].minEarned) {
      tierIndex = i;
    }
  }
  return {
    current: EXECUTIVE_RANK_TIERS[tierIndex],
    next: EXECUTIVE_RANK_TIERS[tierIndex + 1] ?? null,
    tierIndex,
  };
}

function accentSurfaceClass(badge: EvaluatedCompetencyBadge): string {
  if (!badge.earned) {
    return "border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0] dark:bg-slate-900/60";
  }
  switch (badge.accent) {
    case "emerald":
      return "border-emerald-300/90 dark:border-emerald-700/80 bg-emerald-50/85 dark:bg-emerald-950/50";
    case "amber":
      return "border-amber-300/90 dark:border-amber-700/80 bg-amber-50/85 dark:bg-amber-950/50";
    case "indigo":
      return "border-indigo-300/90 dark:border-indigo-700/80 bg-indigo-50/85 dark:bg-indigo-950/50";
    default:
      return "border-blue-300/90 dark:border-blue-700/80 bg-blue-50/85 dark:bg-blue-950/50";
  }
}

function accentRingClass(badge: EvaluatedCompetencyBadge): string {
  if (!badge.earned && badge.progressPct === 0) return "text-stone-200 dark:text-slate-800";
  switch (badge.accent) {
    case "emerald":
      return "text-emerald-600 dark:text-emerald-400";
    case "amber":
      return "text-amber-600 dark:text-amber-400";
    case "indigo":
      return "text-indigo-600 dark:text-indigo-400";
    default:
      return "text-blue-600 dark:text-blue-400";
  }
}

function formatFullTimestamp(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return "Recorded";
  return dt.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatShortTime(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatRelativeDuration(ms: number): string {
  const abs = Math.max(0, ms);
  const sec = Math.floor(abs / 1000);
  if (sec < 45) return "Just now";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hrs = Math.floor(min / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function formatDeltaSpan(ms: number): string {
  if (ms < 1500) return "Same milestone burst";
  const sec = Math.floor(ms / 1000);
  if (sec < 60) return `+${sec}s later`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `+${min}m later`;
  const hrs = Math.floor(min / 60);
  const remMin = min % 60;
  if (hrs < 24) return remMin > 0 ? `+${hrs}h ${remMin}m later` : `+${hrs}h later`;
  const days = Math.floor(hrs / 24);
  return `+${days}d later`;
}

interface TimelineEntry {
  badge: EvaluatedCompetencyBadge;
  earnedAt: string;
  earnedMs: number;
  masteredAt?: string;
  unlockedVia?: "modules" | "quiz" | "both" | null;
  sequenceNumber: number;
  deltaFromPrevMs: number | null;
}

export const StrategicLeaderboardModal: React.FC<StrategicLeaderboardModalProps> = ({
  isOpen,
  onClose,
  badges,
  badgeHistory = {},
  onTriggerAction,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>("catalog");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const [historySort, setHistorySort] = useState<HistorySortOrder>("newest");
  const [showCertModal, setShowCertModal] = useState(false);
  const [recipientName, setRecipientName] = useState<string>(() => {
    try {
      return window.localStorage.getItem("gtbs_certificate_recipient_name") ?? "";
    } catch {
      return "";
    }
  });
  const [recipientRole, setRecipientRole] = useState<string>(() => {
    try {
      window.localStorage.removeItem("gtbs_certificate_recipient_role");
      return (
        window.localStorage.getItem("gtbs_certificate_recipient_role_v2") ??
        "Executive Participant · Strategic Thinking Platform"
      );
    } catch {
      return "Executive Participant · Strategic Thinking Platform";
    }
  });
  const [certStatusMsg, setCertStatusMsg] = useState<string | null>(null);
  const [copiedLinkedIn, setCopiedLinkedIn] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem("gtbs_certificate_recipient_name", recipientName);
    } catch {
      // Ignore storage errors
    }
  }, [recipientName]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CERT_RECIPIENT_ROLE_KEY, recipientRole);
    } catch {
      // Ignore storage errors
    }
  }, [recipientRole]);

  useEffect(() => {
    const handleSync = () => {
      try {
        setRecipientName(window.localStorage.getItem(CERT_RECIPIENT_NAME_KEY) ?? "");
        setRecipientRole(
          window.localStorage.getItem(CERT_RECIPIENT_ROLE_KEY) ??
            "Executive Participant · Strategic Thinking Platform"
        );
      } catch {
        // Ignore storage errors
      }
    };
    window.addEventListener(PROGRESS_BACKUP_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(PROGRESS_BACKUP_SYNC_EVENT, handleSync);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showCertModal) {
          setShowCertModal(false);
        } else {
          onClose();
        }
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, showCertModal, onClose]);

  const stats = useMemo(() => {
    const earnedCount = badges.filter((b) => b.earned).length;
    const lockedBadges = badges.filter((b) => !b.earned);
    const totalPoints = badges.reduce((sum, b) => sum + computeBadgePoints(b), 0);
    const maxPoints = badges.reduce(
      (sum, b) => sum + (b.category === "Core Pillars" ? 125 : 100),
      0
    );
    const completionPct = badges.length > 0 ? Math.round((earnedCount / badges.length) * 100) : 0;
    const rank = getCurrentRank(earnedCount);

    const categoryCounts: Record<CategoryFilter, { total: number; earned: number }> = {
      All: { total: badges.length, earned: earnedCount },
      "Core Pillars": { total: 0, earned: 0 },
      "Weekly Milestones": { total: 0, earned: 0 },
      "Quiz Mastery": { total: 0, earned: 0 },
      "Exam & Phase Honors": { total: 0, earned: 0 },
    };

    for (const b of badges) {
      categoryCounts[b.category].total += 1;
      if (b.earned) categoryCounts[b.category].earned += 1;
    }

    return {
      earnedCount,
      lockedCount: lockedBadges.length,
      lockedIds: lockedBadges.map((b) => b.id),
      totalPoints,
      maxPoints,
      completionPct,
      rank,
      categoryCounts,
    };
  }, [badges]);

  // Chronological Badge History timeline & acceleration metrics
  const historyAnalysis = useMemo(() => {
    const nowIso = new Date().toISOString();
    const earnedBadges = badges.filter((b) => b.earned);

    const chronological = earnedBadges
      .map((badge, idx) => {
        const record = badgeHistory[badge.id];
        const earnedAt = record?.earnedAt ?? nowIso;
        const parsedMs = Date.parse(earnedAt);
        return {
          badge,
          earnedAt,
          earnedMs: Number.isNaN(parsedMs) ? Date.now() + idx : parsedMs,
          masteredAt: record?.masteredAt,
          unlockedVia: record?.unlockedVia ?? badge.unlockedVia,
        };
      })
      .sort((a, b) => a.earnedMs - b.earnedMs);

    const entries: TimelineEntry[] = chronological.map((item, idx) => ({
      ...item,
      sequenceNumber: idx + 1,
      deltaFromPrevMs: idx > 0 ? item.earnedMs - chronological[idx - 1].earnedMs : null,
    }));

    const firstEntry = entries[0] ?? null;
    const latestEntry = entries[entries.length - 1] ?? null;

    // Count unlocks in the last 24 hours
    const nowMs = Date.now();
    const unlockedLast24h = entries.filter((e) => nowMs - e.earnedMs <= 86_400_000).length;

    // Average pace between unlocks when >= 2 badges exist
    let paceLabel = "Unlock a 2nd badge to measure pace";
    if (entries.length >= 2 && firstEntry && latestEntry) {
      const spanMs = Math.max(0, latestEntry.earnedMs - firstEntry.earnedMs);
      const avgGapMs = spanMs / (entries.length - 1);
      if (avgGapMs < 60_000) {
        paceLabel = `Rapid sprint (${entries.length} in <1 min)`;
      } else if (avgGapMs < 3_600_000) {
        paceLabel = `~1 badge every ${Math.round(avgGapMs / 60_000)}m`;
      } else if (avgGapMs < 86_400_000) {
        paceLabel = `~1 badge every ${(avgGapMs / 3_600_000).toFixed(1)}h`;
      } else {
        paceLabel = `~1 badge every ${(avgGapMs / 86_400_000).toFixed(1)}d`;
      }
    } else if (entries.length === 1) {
      paceLabel = "First milestone achieved";
    }

    // Top accelerating category
    const catTally: Record<string, number> = {};
    for (const e of entries) {
      catTally[e.badge.category] = (catTally[e.badge.category] || 0) + 1;
    }
    const topCategory = Object.entries(catTally).sort((a, b) => b[1] - a[1])[0] ?? null;

    // Sparkline curve coordinates (0..100 normalized time vs cumulative unlocks)
    const sparkPoints = (() => {
      if (entries.length === 0) return [];
      const minMs = entries[0].earnedMs;
      const maxMs = entries[entries.length - 1].earnedMs;
      const span = maxMs - minMs;
      return entries.map((e, i) => {
        const xRatio =
          entries.length === 1
            ? 1
            : span > 1000
            ? (e.earnedMs - minMs) / span
            : i / (entries.length - 1);
        const yRatio = e.sequenceNumber / Math.max(entries.length, 4);
        return {
          x: 16 + xRatio * 348,
          y: 54 - yRatio * 42,
          entry: e,
        };
      });
    })();

    return {
      entries,
      firstEntry,
      latestEntry,
      unlockedLast24h,
      paceLabel,
      topCategory,
      sparkPoints,
    };
  }, [badges, badgeHistory]);

  const displayedHistory = useMemo(() => {
    if (historySort === "oldest") return historyAnalysis.entries;
    return [...historyAnalysis.entries].reverse();
  }, [historyAnalysis.entries, historySort]);

  const filteredBadges = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return badges.filter((badge) => {
      if (statusFilter === "unlocked" && !badge.earned) return false;
      if (statusFilter === "locked" && badge.earned) return false;
      if (categoryFilter !== "All" && badge.category !== categoryFilter) return false;
      if (q) {
        const haystack =
          `${badge.title} ${badge.domain} ${badge.category} ${badge.description} ${badge.achievementRequirement}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [badges, statusFilter, categoryFilter, searchQuery]);

  const visibleLockedIds = useMemo(
    () => filteredBadges.filter((b) => !b.earned).map((b) => b.id),
    [filteredBadges]
  );

  const allVisibleLockedRevealed =
    visibleLockedIds.length > 0 && visibleLockedIds.every((id) => revealedIds.has(id));

  const toggleRevealSingle = (badgeId: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(badgeId)) next.delete(badgeId);
      else next.add(badgeId);
      return next;
    });
  };

  const toggleRevealAll = () => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleLockedRevealed) {
        for (const id of visibleLockedIds) next.delete(id);
      } else {
        for (const id of visibleLockedIds) next.add(id);
      }
      return next;
    });
  };

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="strategic-leaderboard-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#FBF9F5] dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 sm:py-5 bg-white dark:bg-slate-900 border-b border-stone-200/90 dark:border-slate-800 flex flex-wrap items-start justify-between gap-4 shrink-0">
          <div className="space-y-1 min-w-0 flex-1">
            <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
              Complete {badges.length}-Badge Competency Dossier
            </div>
            <h2
              id="strategic-leaderboard-title"
              className="font-serif text-xl sm:text-2xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight"
            >
              Strategic Leaderboard
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Explore all {badges.length} Strategic Competency badges, reveal hidden requirements, and inspect your timestamped Badge History to measure curriculum acceleration.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setCertStatusMsg(null);
                setCopiedLinkedIn(false);
                setShowCertModal(true);
              }}
              title="Download earned Strategic Competency badges as a high-resolution PDF certificate for LinkedIn"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <svg
                className="w-3.5 h-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="5" />
                <path d="M20 21a8 8 0 0 0-16 0" />
                <path d="M12 13v8" />
                <path d="m9 18 3 3 3-3" />
              </svg>
              <span>Download PDF Certificate</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Strategic Leaderboard"
              className="w-9 h-9 rounded-lg border border-stone-200/90 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Standing & Executive Rank Summary */}
        <div className="px-5 sm:px-6 py-3.5 bg-[#F7F5F0]/90 dark:bg-slate-950/55 border-b border-stone-200/90 dark:border-slate-800 space-y-3.5 shrink-0">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl p-3 flex items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Executive Standing
                </div>
                <div className="font-serif text-base font-semibold text-slate-950 dark:text-slate-50 truncate">
                  {stats.rank.current.label}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                  {stats.rank.next
                    ? `Unlock ${stats.rank.next.minEarned - stats.earnedCount} more ${
                        stats.rank.next.minEarned - stats.earnedCount === 1 ? "badge" : "badges"
                      } for ${stats.rank.next.label}`
                    : "Top executive tier achieved"}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono tabular-nums text-lg font-bold text-blue-800 dark:text-blue-400">
                  {stats.totalPoints.toLocaleString()}
                </div>
                <div className="font-mono tabular-nums text-[10.5px] text-slate-500 dark:text-slate-400">
                  / {stats.maxPoints.toLocaleString()} pts
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl p-3 flex flex-col justify-center">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Badges Unlocked</div>
              <div className="font-mono tabular-nums text-lg font-bold text-emerald-700 dark:text-emerald-400">
                {stats.earnedCount} / {badges.length}
              </div>
              <div className="text-[10.5px] text-slate-500 dark:text-slate-400 tabular-nums">
                {stats.lockedCount} locked remaining
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl p-3 flex flex-col justify-center">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Completion</div>
              <div className="font-mono tabular-nums text-lg font-bold text-slate-950 dark:text-slate-100">
                {stats.completionPct}%
              </div>
              <div className="h-1.5 mt-1.5 w-full rounded-full bg-stone-200/80 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-blue-800 dark:bg-blue-400 transition-all duration-300"
                  style={{ width: `${stats.completionPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* 5-Tier Executive Rank Ladder */}
          <div className="grid grid-cols-5 gap-1.5" aria-label="Executive rank progression">
            {EXECUTIVE_RANK_TIERS.map((tier, idx) => {
              const reached = idx <= stats.rank.tierIndex;
              const isCurrent = idx === stats.rank.tierIndex;
              return (
                <div key={tier.label} className="space-y-1">
                  <div
                    className={`h-1.5 rounded-full transition-colors ${
                      reached
                        ? isCurrent
                          ? "bg-blue-800 dark:bg-blue-400"
                          : "bg-emerald-600 dark:bg-emerald-500"
                        : "bg-stone-200 dark:bg-slate-800"
                    }`}
                  />
                  <div
                    className={`text-[10px] truncate ${
                      isCurrent
                        ? "font-semibold text-slate-900 dark:text-slate-100"
                        : reached
                        ? "font-medium text-slate-700 dark:text-slate-300"
                        : "text-stone-400 dark:text-slate-500"
                    }`}
                    title={`${tier.label} (${tier.minEarned}+ badges): ${tier.summary}`}
                  >
                    {tier.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Primary Modal Navigation Tabs: All 40 Badges vs Badge History */}
        <div
          role="tablist"
          aria-label="Strategic Leaderboard views"
          className="px-5 sm:px-6 border-b border-stone-200/90 dark:border-slate-800 flex items-center gap-6 bg-white dark:bg-slate-900 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "catalog"}
            onClick={() => setActiveTab("catalog")}
            className={`py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === "catalog"
                ? "border-blue-800 dark:border-blue-400 text-slate-950 dark:text-slate-50"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <span>All {badges.length} Badges</span>
            <span className="font-mono tabular-nums text-[11px] text-slate-400 dark:text-slate-500">
              {stats.earnedCount}/{badges.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "history"}
            onClick={() => setActiveTab("history")}
            className={`py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === "history"
                ? "border-blue-700 dark:border-blue-400 text-slate-900 dark:text-slate-50"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>Badge History</span>
            <span className="font-mono tabular-nums text-[11px] text-emerald-700 dark:text-emerald-400">
              {historyAnalysis.entries.length}
            </span>
          </button>
        </div>

        {/* TAB 1: ALL 40 BADGES CATALOG */}
        {activeTab === "catalog" && (
          <>
            {/* Filter Bar: Categories, Status, Search & Reveal All */}
            <div className="px-5 sm:px-6 py-3 border-b border-stone-200/90 dark:border-slate-800 space-y-2.5 shrink-0 bg-white dark:bg-slate-900">
              {/* Category Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {CATEGORIES.map((cat) => {
                  const counts = stats.categoryCounts[cat];
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border tabular-nums shrink-0 ${
                        active
                          ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                          : "bg-[#F7F5F0]/80 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-stone-200/90 dark:border-slate-700/80 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                      }`}
                    >
                      {cat}{" "}
                      <span className={active ? "opacity-80" : "text-slate-400 dark:text-slate-500"}>
                        ({counts.earned}/{counts.total})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Second Row: Status Toggle + Search + Reveal All */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center rounded-lg border border-stone-200/90 dark:border-slate-700 p-0.5 bg-[#F7F5F0] dark:bg-slate-950/60 text-xs">
                    {(
                      [
                        { id: "all", label: `All (${badges.length})` },
                        { id: "unlocked", label: `Unlocked (${stats.earnedCount})` },
                        { id: "locked", label: `Locked (${stats.lockedCount})` },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setStatusFilter(tab.id)}
                        className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                          statusFilter === tab.id
                            ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-100 border border-stone-200/80 dark:border-slate-700"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search 40 badges..."
                      aria-label="Search competency badges"
                      className="w-44 sm:w-56 pl-7 pr-2.5 py-1.5 text-xs rounded-lg border border-stone-200/90 dark:border-slate-700 bg-[#FBF9F5] dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 dark:focus:ring-blue-400"
                    />
                    <svg
                      className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  </div>
                </div>

                {visibleLockedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={toggleRevealAll}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {allVisibleLockedRevealed ? (
                        <>
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </>
                      ) : (
                        <>
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </>
                      )}
                    </svg>
                    {allVisibleLockedRevealed
                      ? "Hide Locked Requirements"
                      : `Reveal All Requirements (${visibleLockedIds.length})`}
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable 40-Badge Ledger */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-2.5">
              {filteredBadges.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                  No badges match your current filter. Try clearing the search or switching categories.
                </div>
              ) : (
                filteredBadges.map((badge) => {
                  const badgeIndex = badges.findIndex((b) => b.id === badge.id) + 1;
                  const badgePoints = computeBadgePoints(badge);
                  const maxBadgePoints = badge.category === "Core Pillars" ? 125 : 100;
                  const isRevealed = badge.earned || revealedIds.has(badge.id);
                  const earnedRecord = badgeHistory[badge.id];
                  const radius = 19;
                  const circumference = 2 * Math.PI * radius;
                  const dashOffset = circumference * (1 - badge.progressPct / 100);

                  return (
                    <article
                      key={badge.id}
                      className={`rounded-xl border p-3.5 sm:p-4 transition-colors ${
                        badge.earned
                          ? "border-stone-300/90 dark:border-slate-700 bg-[#F7F5F0]/80 dark:bg-slate-800/45"
                          : "border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start gap-3.5">
                        {/* Rank # + Visual Medallion */}
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-400 dark:text-slate-500 w-6">
                            #{String(badgeIndex).padStart(2, "0")}
                          </span>
                          <div
                            className={`relative w-11 h-11 rounded-full border flex items-center justify-center shrink-0 ${accentSurfaceClass(
                              badge
                            )}`}
                          >
                            <svg
                              className="absolute -inset-[3px] w-[calc(100%+6px)] h-[calc(100%+6px)] -rotate-90 pointer-events-none"
                              viewBox="0 0 44 44"
                              aria-hidden="true"
                            >
                              <circle
                                cx="22"
                                cy="22"
                                r={radius}
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={1.6}
                                strokeDasharray={badge.earned ? undefined : "2.5 2.5"}
                                className="text-slate-200 dark:text-slate-800"
                              />
                              {badge.progressPct > 0 && (
                                <circle
                                  cx="22"
                                  cy="22"
                                  r={radius}
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeDasharray={circumference}
                                  strokeDashoffset={dashOffset}
                                  className={accentRingClass(badge)}
                                />
                              )}
                            </svg>
                            <CompetencyEmblem
                              emblem={badge.emblem}
                              earned={badge.earned}
                              accent={badge.accent}
                              size="md"
                            />
                            {!badge.earned && (
                              <span
                                aria-hidden="true"
                                className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 ring-2 ring-white dark:ring-slate-900 flex items-center justify-center"
                              >
                                <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                                  <rect x="5" y="11" width="14" height="10" rx="2" />
                                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                </svg>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                {badge.category} · {badge.domain}
                              </div>
                              <h3 className="font-serif text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                                {badge.title}
                              </h3>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                +{badgePoints}/{maxBadgePoints} pts
                              </span>
                              <span
                                className={`font-mono tabular-nums text-xs font-semibold ${
                                  badge.mastered && badge.category === "Core Pillars"
                                    ? "text-amber-700 dark:text-amber-400"
                                    : badge.earned
                                    ? "text-emerald-700 dark:text-emerald-400"
                                    : "text-slate-500 dark:text-slate-400"
                                }`}
                              >
                                {badge.mastered && badge.category === "Core Pillars"
                                  ? "★ Mastered"
                                  : badge.earned
                                  ? "✓ Unlocked"
                                  : `Locked · ${badge.progressPct}%`}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            {badge.description}
                          </p>

                          {/* Progress Bar */}
                          <div className="flex items-center gap-2.5">
                            <div className="flex-1 h-1.5 rounded-full bg-stone-200/80 dark:bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full transition-all duration-300 ${
                                  badge.mastered && badge.category === "Core Pillars"
                                    ? "bg-amber-600 dark:bg-amber-400"
                                    : badge.earned
                                    ? "bg-emerald-600 dark:bg-emerald-400"
                                    : "bg-blue-800 dark:bg-blue-400"
                                }`}
                                style={{ width: `${badge.progressPct}%` }}
                              />
                            </div>
                            <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                              {badge.progressPct}%
                            </span>
                          </div>

                          {/* Achievement Requirement Disclosure */}
                          {isRevealed ? (
                            <div className="rounded-lg bg-[#F7F5F0]/85 dark:bg-slate-950/55 border border-stone-200/85 dark:border-slate-800 p-3 space-y-2 animate-fadeIn">
                              <div className="flex items-start justify-between gap-2">
                                <div className="space-y-0.5 min-w-0">
                                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                                    Achievement requirement
                                  </div>
                                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                                    {badge.achievementRequirement}
                                  </div>
                                </div>
                                {!badge.earned && (
                                  <button
                                    type="button"
                                    onClick={() => toggleRevealSingle(badge.id)}
                                    className="text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer shrink-0"
                                  >
                                    Hide
                                  </button>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-stone-200/80 dark:border-slate-800 text-[11px]">
                                <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                                  {badge.earned ? "✓ " : "○ "}
                                  {badge.liveProgressDetail}
                                  {badge.earned && earnedRecord?.earnedAt
                                    ? ` · Earned ${formatShortTime(earnedRecord.earnedAt)}`
                                    : ""}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onTriggerAction(badge.nextStepAction);
                                    onClose();
                                  }}
                                  className="text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                                >
                                  {badge.nextStepLabel}
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="rounded-lg border border-dashed border-stone-300 dark:border-slate-700 bg-[#F7F5F0]/70 dark:bg-slate-950/40 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                                <svg className="w-3.5 h-3.5 text-stone-400 dark:text-slate-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <rect x="5" y="11" width="14" height="10" rx="2" />
                                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                </svg>
                                <span>
                                  Locked achievement requirement{" "}
                                  {badge.progressPct > 0 ? (
                                    <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400 font-medium">
                                      ({badge.progressPct}% complete)
                                    </span>
                                  ) : (
                                    "— click to inspect milestone"
                                  )}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleRevealSingle(badge.id)}
                                className="text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                              >
                                Reveal Requirement →
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* TAB 2: BADGE HISTORY & ACCELERATION TIMELINE */}
        {activeTab === "history" && (
          <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-5">
            {historyAnalysis.entries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-950/40 p-8 text-center space-y-3">
                <div className="w-11 h-11 mx-auto rounded-full border border-stone-200 dark:border-slate-700 bg-[#F7F5F0] dark:bg-slate-900 flex items-center justify-center text-stone-400 dark:text-slate-500">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h3 className="font-serif text-base font-semibold text-slate-900 dark:text-slate-100">
                    Your Competency Timeline Begins Here
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Every Strategic Competency badge you unlock is automatically timestamped here so you can track your study velocity and acceleration across all 12 modules.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onTriggerAction({ type: "week", weekId: 0 });
                      onClose();
                    }}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Start Week 0 →
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onTriggerAction({ type: "quiz" });
                      onClose();
                    }}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-stone-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Practice Quizzes →
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Acceleration Metrics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-0.5">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Unlock Velocity
                    </div>
                    <div className="font-serif text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {historyAnalysis.paceLabel}
                    </div>
                    <div className="font-mono tabular-nums text-[10.5px] text-emerald-700 dark:text-emerald-400">
                      {historyAnalysis.unlockedLast24h} unlocked in last 24h
                    </div>
                  </div>

                  <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-0.5">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Latest Competency Earned
                    </div>
                    <div className="font-serif text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {historyAnalysis.latestEntry?.badge.title}
                    </div>
                    <div className="font-mono tabular-nums text-[10.5px] text-slate-500 dark:text-slate-400">
                      {historyAnalysis.latestEntry
                        ? `${formatRelativeDuration(
                            Date.now() - historyAnalysis.latestEntry.earnedMs
                          )} · ${formatShortTime(historyAnalysis.latestEntry.earnedAt)}`
                        : "—"}
                    </div>
                  </div>

                  <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-0.5">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Fastest Momentum Area
                    </div>
                    <div className="font-serif text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {historyAnalysis.topCategory ? historyAnalysis.topCategory[0] : "—"}
                    </div>
                    <div className="font-mono tabular-nums text-[10.5px] text-blue-800 dark:text-blue-400">
                      {historyAnalysis.topCategory
                        ? `${historyAnalysis.topCategory[1]} ${
                            historyAnalysis.topCategory[1] === 1 ? "badge" : "badges"
                          } earned`
                        : "—"}
                    </div>
                  </div>
                </div>

                {/* Cumulative Curriculum Acceleration Curve (Pure SVG) */}
                {historyAnalysis.sparkPoints.length > 0 && (
                  <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-950/40 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Cumulative Unlock Trajectory
                      </span>
                      <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                        {historyAnalysis.firstEntry
                          ? `${formatShortTime(historyAnalysis.firstEntry.earnedAt)} → ${
                              historyAnalysis.latestEntry
                                ? formatShortTime(historyAnalysis.latestEntry.earnedAt)
                                : ""
                            }`
                          : ""}
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 380 68"
                      className="w-full h-16 overflow-visible"
                      role="img"
                      aria-label={`Cumulative unlock curve showing ${historyAnalysis.entries.length} badges earned over time`}
                    >
                      <line
                        x1="16"
                        y1="56"
                        x2="364"
                        y2="56"
                        stroke="currentColor"
                        strokeWidth={1}
                        className="text-slate-200 dark:text-slate-800"
                      />
                      <line
                        x1="16"
                        y1="34"
                        x2="364"
                        y2="34"
                        stroke="currentColor"
                        strokeWidth={0.75}
                        strokeDasharray="3 3"
                        className="text-slate-200 dark:text-slate-800"
                      />
                      {historyAnalysis.sparkPoints.length > 1 && (
                        <>
                          <polygon
                            points={`16,56 ${historyAnalysis.sparkPoints
                              .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
                              .join(" ")} ${historyAnalysis.sparkPoints[
                              historyAnalysis.sparkPoints.length - 1
                            ].x.toFixed(1)},56`}
                            fill="currentColor"
                            fillOpacity={0.12}
                            className="text-blue-600 dark:text-blue-400"
                          />
                          <polyline
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={historyAnalysis.sparkPoints
                              .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
                              .join(" ")}
                            className="text-blue-700 dark:text-blue-400"
                          />
                        </>
                      )}
                      {historyAnalysis.sparkPoints.map((pt) => (
                        <g key={pt.entry.badge.id}>
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={3.2}
                            className="fill-emerald-600 dark:fill-emerald-400 stroke-white dark:stroke-slate-900"
                            strokeWidth={1.3}
                          >
                            <title>
                              #{pt.entry.sequenceNumber} {pt.entry.badge.title} —{" "}
                              {formatFullTimestamp(pt.entry.earnedAt)}
                            </title>
                          </circle>
                        </g>
                      ))}
                    </svg>
                  </div>
                )}

                {/* Sort Controls */}
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Chronological Unlock Log ({historyAnalysis.entries.length})
                  </div>
                  <div className="inline-flex items-center rounded-lg border border-stone-200/90 dark:border-slate-700 p-0.5 bg-[#F7F5F0] dark:bg-slate-950/60 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setHistorySort("newest")}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                        historySort === "newest"
                          ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-stone-200/80 dark:border-slate-700"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent"
                      }`}
                    >
                      Newest First
                    </button>
                    <button
                      type="button"
                      onClick={() => setHistorySort("oldest")}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                        historySort === "oldest"
                          ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-stone-200/80 dark:border-slate-700"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent"
                      }`}
                    >
                      Oldest First
                    </button>
                  </div>
                </div>

                {/* Vertical Timestamped Timeline */}
                <ol className="relative border-l border-stone-200 dark:border-slate-800 ml-3 space-y-4 pb-2">
                  {displayedHistory.map((entry) => {
                    const { badge } = entry;
                    return (
                      <li key={badge.id} className="pl-6 relative">
                        {/* Timeline Node Marker */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[7px] top-4 w-3.5 h-3.5 rounded-full ring-4 ring-[#FBF9F5] dark:ring-slate-900 ${
                            badge.mastered && badge.category === "Core Pillars"
                              ? "bg-amber-600 dark:bg-amber-400"
                              : "bg-emerald-600 dark:bg-emerald-400"
                          }`}
                        />

                        <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 space-y-2.5">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3 min-w-0">
                              <span
                                className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 ${accentSurfaceClass(
                                  badge
                                )}`}
                              >
                                <CompetencyEmblem
                                  emblem={badge.emblem}
                                  earned
                                  accent={badge.accent}
                                  size="md"
                                />
                              </span>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-[10.5px] text-slate-500 dark:text-slate-400">
                                  <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                                    Unlock #{entry.sequenceNumber}
                                  </span>
                                  <span>·</span>
                                  <span>{badge.category}</span>
                                  <span>·</span>
                                  <span>{badge.domain}</span>
                                </div>
                                <h3 className="font-serif text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                                  {badge.title}
                                </h3>
                              </div>
                            </div>

                            {/* Exact Timestamp & Acceleration Delta */}
                            <div className="text-left sm:text-right shrink-0 space-y-0.5">
                              <div className="font-mono tabular-nums text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                                {formatFullTimestamp(entry.earnedAt)}
                              </div>
                              <div className="font-mono tabular-nums text-[10.5px] text-slate-500 dark:text-slate-400">
                                {formatRelativeDuration(Date.now() - entry.earnedMs)}
                                {entry.deltaFromPrevMs !== null
                                  ? ` · ${formatDeltaSpan(entry.deltaFromPrevMs)}`
                                  : " · Starting milestone"}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                            <div className="text-slate-600 dark:text-slate-400">
                              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                ✓ Earned
                              </span>{" "}
                              — {badge.achievementRequirement}
                              {entry.masteredAt && badge.category === "Core Pillars" && (
                                <span className="ml-2 font-mono tabular-nums text-amber-700 dark:text-amber-400">
                                  · ★ Mastered {formatShortTime(entry.masteredAt)}
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                onTriggerAction(badge.nextStepAction);
                                onClose();
                              }}
                              className="font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                            >
                              {badge.nextStepLabel}
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </>
            )}
          </div>
        )}
        {/* High-Resolution LinkedIn PDF Certificate Export Dialog */}
        {showCertModal && (() => {
          const earnedIds = badges.filter((b) => b.earned).map((b) => b.id);
          const previewName = recipientName.trim() || "Executive Participant";
          const previewCredId = buildCredentialId(previewName, earnedIds, new Date());
          const handleDownloadPdf = async () => {
            setCertStatusMsg("Generating vector PDF certificate...");
            try {
              const result = await downloadStrategicCompetencyCertificatePdf({
                recipientName: previewName,
                recipientSubtitle: recipientRole.trim() || undefined,
                rankLabel: stats.rank.current.label,
                rankSummary: stats.rank.current.summary,
                totalPoints: stats.totalPoints,
                maxPoints: stats.maxPoints,
                completionPct: stats.completionPct,
                badges,
                badgeHistory,
              });
              setCertStatusMsg(
                `Saved ${result.filename} (${result.pageCount} ${result.pageCount === 1 ? "page" : "pages"} · Vector PDF)`
              );
            } catch {
              setCertStatusMsg("Unable to generate PDF right now. Please try again.");
            }
          };

          const handleCopyLinkedInPost = async () => {
            const caption =
              stats.earnedCount > 0
                ? `Pleased to share my Certificate of Strategic Competency in Game Theory for Business Strategy — achieving ${stats.rank.current.label} standing with ${stats.earnedCount}/${badges.length} Strategic Competency badges earned (${stats.totalPoints.toLocaleString()} pts · Credential ID: ${previewCredId}). #GameTheory #BusinessStrategy`
                : `Exploring Strategic Diagnosis, Mechanism Design, Bargaining, and Asymmetric Information in Game Theory for Business Strategy (Credential ID: ${previewCredId}). #GameTheory #BusinessStrategy`;
            try {
              await navigator.clipboard.writeText(caption);
              setCopiedLinkedIn(true);
              window.setTimeout(() => setCopiedLinkedIn(false), 2600);
            } catch {
              setCopiedLinkedIn(false);
            }
          };

          return (
            <div
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn"
              onClick={() => setShowCertModal(false)}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Download Strategic Competency PDF Certificate"
                className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 shadow-xl p-5 sm:p-6 space-y-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                      LinkedIn-Ready Vector Credential
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-950 dark:text-slate-50 mt-0.5">
                      Download Strategic Competency Certificate
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCertModal(false)}
                    aria-label="Close certificate download dialog"
                    className="w-8 h-8 rounded-lg border border-stone-200/90 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
                  >
                    ×
                  </button>
                </div>

                {/* Live Mini Certificate Preview */}
                <div className="rounded-xl border border-stone-300 dark:border-slate-700 bg-[#FBF9F5] dark:bg-slate-950 p-4 space-y-2.5 text-center relative overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-slate-900 dark:bg-blue-700" />
                  <div className="text-[10.5px] font-medium text-blue-800 dark:text-blue-400 pt-1">
                    Game Theory for Business Strategy
                  </div>
                  <div className="font-serif text-base font-bold text-slate-950 dark:text-slate-50">
                    Certificate of Strategic Competency
                  </div>
                  <div className="font-serif text-lg font-semibold text-slate-950 dark:text-white border-b border-amber-600/50 pb-1.5 mx-6 truncate">
                    {previewName}
                  </div>
                  {recipientRole.trim() && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {recipientRole.trim()}
                    </div>
                  )}
                  <div className="grid grid-cols-3 gap-2 pt-1 text-[10.5px]">
                    <div className="rounded-lg bg-[#F7F5F0] dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 py-1.5 px-2">
                      <div className="text-[10px] text-stone-500 dark:text-slate-400">Rank</div>
                      <div className="font-semibold text-blue-800 dark:text-blue-400 truncate">
                        {stats.rank.current.label}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#F7F5F0] dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 py-1.5 px-2">
                      <div className="text-[10px] text-stone-500 dark:text-slate-400">Badges</div>
                      <div className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                        {stats.earnedCount} / {badges.length}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#F7F5F0] dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 py-1.5 px-2">
                      <div className="text-[10px] text-stone-500 dark:text-slate-400">ID</div>
                      <div className="font-mono text-[9.5px] font-semibold text-slate-700 dark:text-slate-300 truncate">
                        {previewCredId}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Personalization Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="cert-recipient-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Recipient Full Name
                    </label>
                    <input
                      id="cert-recipient-name"
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="e.g., Alex Chan"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="cert-recipient-role"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Program / Headline (Optional)
                    </label>
                    <input
                      id="cert-recipient-role"
                      type="text"
                      value={recipientRole}
                      onChange={(e) => setRecipientRole(e.target.value)}
                      placeholder="e.g., Executive Participant · MBA"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                {stats.earnedCount === 0 ? (
                  <p className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 rounded-lg px-3 py-2 leading-relaxed">
                    You have not unlocked any Strategic Competency badges yet. You can still download a starter enrollment certificate now, or complete any module/quiz to populate it with verified badges.
                  </p>
                ) : (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    Generates a crisp high-resolution <strong>Landscape A4 Vector PDF</strong> featuring your executive seal, rank, Credential ID, and{" "}
                    {stats.earnedCount > 12
                      ? `top 12 showcase badges on Page 1 plus your complete ${stats.earnedCount}-badge verified transcript on Page 2`
                      : `all ${stats.earnedCount} earned Strategic Competency ${stats.earnedCount === 1 ? "badge" : "badges"}`}
                    —ready to attach to LinkedIn Posts or Licenses &amp; Certifications.
                  </p>
                )}

                {certStatusMsg && (
                  <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 rounded-lg px-3 py-2">
                    ✓ {certStatusMsg}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void handleCopyLinkedInPost()}
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    {copiedLinkedIn ? "✓ LinkedIn Caption Copied" : "Copy LinkedIn Caption"}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowCertModal(false)}
                      className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Close
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      className="px-4 py-2 rounded-lg bg-blue-700 dark:bg-blue-500 text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Download High-Res PDF →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>,
    document.body
  );
};
