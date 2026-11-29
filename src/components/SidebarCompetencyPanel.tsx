import React, { lazy, useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type {
  BadgeEmblemKey,
  BadgeHistoryRecord,
  EvaluatedCompetencyBadge,
  StrategicRadarProfile,
} from "../data/competencyBadges";
import { LazyChunkBoundary } from "./LazyChunkBoundary";
import { StrategicCompetencyDashboard } from "./StrategicCompetencyDashboard";
import {
  isBadgeChimeMuted,
  playBadgeUnlockChime,
  setBadgeChimeMuted,
} from "../utils/badgeChime";

const StrategicLeaderboardModal = lazy(() =>
  import("./StrategicLeaderboardModal").then((m) => ({ default: m.StrategicLeaderboardModal }))
);

interface CompetencyEmblemProps {
  emblem: BadgeEmblemKey;
  earned: boolean;
  accent: EvaluatedCompetencyBadge["accent"];
  size?: "sm" | "md";
}

export const CompetencyEmblem: React.FC<CompetencyEmblemProps> = ({
  emblem,
  earned,
  accent,
  size = "sm",
}) => {
  const dim = size === "md" ? "w-5 h-5" : "w-4 h-4";
  const colorClass = !earned
    ? "text-slate-400 dark:text-slate-600"
    : accent === "emerald"
    ? "text-emerald-700 dark:text-emerald-300"
    : accent === "amber"
    ? "text-amber-700 dark:text-amber-300"
    : accent === "indigo"
    ? "text-indigo-700 dark:text-indigo-300"
    : "text-blue-700 dark:text-blue-300";

  switch (emblem) {
    case "compass":
      return (
        <svg className={`${dim} ${colorClass} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" fill={earned ? "currentColor" : "none"} fillOpacity={0.26} />
        </svg>
      );
    case "crown-matrix":
      return (
        <svg className={`${dim} ${colorClass} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <line x1="12" y1="4" x2="12" y2="20" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <rect x="12" y="12" width="8" height="8" fill={earned ? "currentColor" : "none"} fillOpacity={0.32} />
        </svg>
      );
    case "branch-tree":
      return (
        <svg className={`${dim} ${colorClass} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} aria-hidden="true">
          <circle cx="5" cy="12" r="2.2" fill={earned ? "currentColor" : "none"} />
          <circle cx="18" cy="6" r="2.2" />
          <circle cx="18" cy="18" r="2.2" fill={earned ? "currentColor" : "none"} />
          <path strokeLinecap="round" d="M7.2 11 15.8 6.8M7.2 13 15.8 17.2" />
        </svg>
      );
    case "equilibrium-wave":
      return (
        <svg className={`${dim} ${colorClass} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} aria-hidden="true">
          <path strokeLinecap="round" d="M4 18 20 6M4 7 20 17" />
          <circle cx="12" cy="12" r="2.7" fill={earned ? "currentColor" : "none"} />
        </svg>
      );
    case "gavel-grid":
      return (
        <svg className={`${dim} ${colorClass} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M7 19V11l5-5 5 5v8" />
          <path strokeLinecap="round" d="M12 6v13" />
        </svg>
      );
    case "scales":
      return (
        <svg className={`${dim} ${colorClass} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16M7 20h10M5 8h14" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 8l-2.5 5h5L5 8ZM19 8l-2.5 5h5L19 8Z" fill={earned ? "currentColor" : "none"} fillOpacity={0.24} />
        </svg>
      );
    case "signal-prism":
      return (
        <svg className={`${dim} ${colorClass} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} aria-hidden="true">
          <polygon points="12,4 20,18 4,18" fill={earned ? "currentColor" : "none"} fillOpacity={0.22} strokeLinejoin="round" />
          <line x1="12" y1="9" x2="12" y2="18" />
        </svg>
      );
    case "laurel-star":
    default:
      return (
        <svg className={`${dim} ${colorClass} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} aria-hidden="true">
          <polygon
            points="12,3.5 14.5,8.8 20.3,9.5 16,13.5 17.1,19.3 12,16.4 6.9,19.3 8,13.5 3.7,9.5 9.5,8.8"
            strokeLinejoin="round"
            fill={earned ? "currentColor" : "none"}
            fillOpacity={0.28}
          />
        </svg>
      );
  }
};

function badgeSurfaceClasses(badge: EvaluatedCompetencyBadge, isSelected: boolean): string {
  if (badge.earned) {
    const accentSurface =
      badge.accent === "emerald"
        ? "border-emerald-300/90 dark:border-emerald-700/80 bg-emerald-50/85 dark:bg-emerald-950/55"
        : badge.accent === "amber"
        ? "border-amber-300/90 dark:border-amber-700/80 bg-amber-50/85 dark:bg-amber-950/55"
        : badge.accent === "indigo"
        ? "border-indigo-300/90 dark:border-indigo-700/80 bg-indigo-50/85 dark:bg-indigo-950/55"
        : "border-blue-300/90 dark:border-blue-700/80 bg-blue-50/85 dark:bg-blue-950/55";
    return `${accentSurface} ${
      isSelected
        ? "ring-2 ring-slate-900 dark:ring-slate-100 ring-offset-1 dark:ring-offset-slate-900"
        : "hover:brightness-[0.98] dark:hover:brightness-110"
    }`;
  }
  return `border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/90 dark:bg-slate-900/60 opacity-85 hover:opacity-100 ${
    isSelected ? "ring-2 ring-blue-800 dark:ring-blue-400 ring-offset-1 dark:ring-offset-slate-900 opacity-100" : ""
  }`;
}

function ringStrokeClass(badge: EvaluatedCompetencyBadge): string {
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

function cornerSealBgClass(badge: EvaluatedCompetencyBadge): string {
  if (badge.mastered) {
    return "bg-amber-600 dark:bg-amber-400 text-white dark:text-slate-950";
  }
  switch (badge.accent) {
    case "emerald":
      return "bg-emerald-600 dark:bg-emerald-400 text-white dark:text-slate-950";
    case "amber":
      return "bg-amber-600 dark:bg-amber-400 text-white dark:text-slate-950";
    case "indigo":
      return "bg-indigo-600 dark:bg-indigo-400 text-white dark:text-slate-950";
    default:
      return "bg-blue-700 dark:bg-blue-400 text-white dark:text-slate-950";
  }
}

function unlockGlowStyle(badge: EvaluatedCompetencyBadge): React.CSSProperties {
  const glowColor = badge.mastered
    ? "rgba(217, 119, 6, 0.45)"
    : badge.accent === "emerald"
    ? "rgba(5, 150, 105, 0.44)"
    : badge.accent === "amber"
    ? "rgba(217, 119, 6, 0.44)"
    : badge.accent === "indigo"
    ? "rgba(79, 70, 229, 0.44)"
    : "rgba(37, 99, 235, 0.44)";

  return { "--badge-glow-color": glowColor } as React.CSSProperties;
}

function haloBorderClass(badge: EvaluatedCompetencyBadge): string {
  if (badge.mastered) return "border-amber-500/80 dark:border-amber-400/80";
  switch (badge.accent) {
    case "emerald":
      return "border-emerald-500/80 dark:border-emerald-400/80";
    case "amber":
      return "border-amber-500/80 dark:border-amber-400/80";
    case "indigo":
      return "border-indigo-500/80 dark:border-indigo-400/80";
    default:
      return "border-blue-600/80 dark:border-blue-400/80";
  }
}

interface TooltipCoords {
  top: number;
  left: number;
  placement: "right" | "top";
}

function computeTooltipCoords(anchorRect: DOMRect): TooltipCoords {
  const tooltipWidth = 288; // w-72
  const approxHeight = 235;
  const margin = 12;

  // Prefer placing to the right of the sidebar medallion on desktop when space permits
  if (anchorRect.right + tooltipWidth + margin * 2 <= window.innerWidth) {
    const rawTop = anchorRect.top + anchorRect.height / 2 - approxHeight / 2;
    const clampedTop = Math.max(
      margin,
      Math.min(rawTop, window.innerHeight - approxHeight - margin)
    );
    return {
      top: clampedTop,
      left: anchorRect.right + margin,
      placement: "right",
    };
  }

  // Fallback for narrow viewports / mobile drawers: float above (or below if near top) horizontally clamped
  const rawLeft = anchorRect.left + anchorRect.width / 2 - tooltipWidth / 2;
  const clampedLeft = Math.max(
    margin,
    Math.min(rawLeft, window.innerWidth - tooltipWidth - margin)
  );
  const preferAboveTop = anchorRect.top - approxHeight - 10;
  const top =
    preferAboveTop >= margin
      ? preferAboveTop
      : Math.min(anchorRect.bottom + 10, window.innerHeight - approxHeight - margin);

  return {
    top: Math.max(margin, top),
    left: clampedLeft,
    placement: "top",
  };
}

/** Interactive portal-backed tooltip so hover cards never clip inside the scrollable sidebar */
const BadgeInteractiveTooltip: React.FC<{
  badge: EvaluatedCompetencyBadge;
  tooltipId: string;
  coords: TooltipCoords;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onTriggerAction: (action: { type: "week" | "quiz" | "exam"; weekId?: number }) => void;
  onClose: () => void;
}> = ({
  badge,
  tooltipId,
  coords,
  onMouseEnter,
  onMouseLeave,
  onTriggerAction,
  onClose,
}) => {
  if (typeof document === "undefined") return null;

  const isExamBadge = Boolean(badge.minExamScorePct);
  const milestoneHeading = isExamBadge ? "Exam / Quiz Milestone" : "Quiz Milestone";

  return createPortal(
    <div
      id={tooltipId}
      role="tooltip"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ top: coords.top, left: coords.left }}
      className="fixed z-50 w-72 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-700 shadow-lg text-left text-xs text-slate-700 dark:text-slate-300 space-y-2.5 animate-fadeIn"
    >
      {/* Header: emblem + title + earned/locked state */}
      <div className="flex items-start justify-between gap-2 pb-2 border-b border-stone-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 ${badgeSurfaceClasses(
              badge,
              false
            )}`}
          >
            <CompetencyEmblem
              emblem={badge.emblem}
              earned={badge.earned}
              accent={badge.accent}
              size="sm"
            />
          </span>
          <div className="min-w-0">
            <div className="font-serif font-semibold text-[13px] text-slate-900 dark:text-slate-100 leading-snug truncate">
              {badge.title}
            </div>
            <div className="text-[10.5px] text-slate-500 dark:text-slate-400">
              {badge.domain}
            </div>
          </div>
        </div>
        <span
          className={`font-mono tabular-nums text-[10.5px] font-semibold shrink-0 whitespace-nowrap ${
            badge.mastered
              ? "text-amber-700 dark:text-amber-400"
              : badge.earned
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {badge.mastered ? "★ Mastered" : badge.earned ? "✓ Earned" : `Locked · ${badge.progressPct}%`}
        </span>
      </div>

      {/* Explicit Completion Requirements */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
          Completion requirements
        </div>

        <div className="space-y-1.5 text-[11px] bg-[#F7F5F0]/90 dark:bg-slate-950/60 border border-stone-200/80 dark:border-slate-800 rounded-lg p-2.5">
          <div className="flex items-start gap-2">
            <span
              aria-hidden="true"
              className={`font-mono font-bold shrink-0 ${
                badge.weeksMet
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            >
              {badge.weeksMet ? "✓" : "○"}
            </span>
            <div className="leading-snug">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Module Milestone:{" "}
              </span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                {badge.moduleMilestoneText.replace(/^Modules\s+/i, "")}
              </span>
            </div>
          </div>

          {badge.quizMilestoneText && (
            <div className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className={`font-mono font-bold shrink-0 ${
                  badge.quizMet
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {badge.quizMet ? "✓" : "○"}
              </span>
              <div className="leading-snug">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {milestoneHeading}:{" "}
                </span>
                <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                  {badge.quizMilestoneText}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full rounded-full bg-stone-200/80 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-200 ${
              badge.mastered
                ? "bg-amber-600 dark:bg-amber-400"
                : badge.earned
                ? "bg-emerald-600 dark:bg-emerald-400"
                : "bg-blue-800 dark:bg-blue-400"
            }`}
            style={{ width: `${badge.progressPct}%` }}
          />
        </div>

        <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-snug">
          {badge.mastered
            ? "All module and quiz milestones mastered."
            : badge.earned
            ? `Unlocked via ${
                badge.unlockedVia === "modules" ? "module completion" : "quiz milestone"
              }. Finish the other path to Master.`
            : "Complete either milestone to unlock this badge."}
        </p>
      </div>

      {/* Interactive Action Footer */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-200/80 dark:border-slate-800">
        <button
          type="button"
          onClick={() => {
            onTriggerAction(badge.nextStepAction);
            onClose();
          }}
          className="text-[11px] font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
        >
          {badge.nextStepLabel}
        </button>
        <span className="text-[10px] text-stone-400 dark:text-slate-500">
          Click badge to pin
        </span>
      </div>
    </div>,
    document.body
  );
};

/** Circular visual medallion icon with radial progress ring, earned/mastered corner seal, and unlock animation */
const BadgeIconMedallion: React.FC<{
  badge: EvaluatedCompetencyBadge;
  isSelected: boolean;
  isHovered: boolean;
  isJustUnlocked: boolean;
  tooltipId?: string;
  onClick: () => void;
  onHoverStart: (el: HTMLButtonElement) => void;
  onHoverEnd: () => void;
}> = ({
  badge,
  isSelected,
  isHovered,
  isJustUnlocked,
  tooltipId,
  onClick,
  onHoverStart,
  onHoverEnd,
}) => {
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - badge.progressPct / 100);
  const statusLabel = badge.mastered
    ? "Mastered"
    : badge.earned
    ? "Earned"
    : `${badge.progressPct}% progress`;

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={(e) => onHoverStart(e.currentTarget)}
      onMouseLeave={onHoverEnd}
      onFocus={(e) => onHoverStart(e.currentTarget)}
      onBlur={onHoverEnd}
      aria-pressed={isSelected}
      aria-describedby={isHovered && tooltipId ? tooltipId : undefined}
      aria-label={`${badge.title} — ${statusLabel}. Requirement: ${badge.requirementLine}`}
      style={isJustUnlocked ? unlockGlowStyle(badge) : undefined}
      className={`group relative flex items-center justify-center w-11 h-11 mx-auto rounded-full border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-1 dark:focus-visible:ring-offset-slate-900 ${badgeSurfaceClasses(
        badge,
        isSelected
      )} ${isJustUnlocked ? "animate-badge-unlock" : isHovered && !isSelected ? "scale-[1.04]" : ""}`}
    >
      {/* Single-shot concentric halo ring that expands gently on unlock */}
      {isJustUnlocked && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1 rounded-full border-2 animate-badge-halo ${haloBorderClass(
            badge
          )}`}
        />
      )}

      {/* Radial SVG Progress Ring for in-progress or mastered visual feedback */}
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
          strokeWidth={badge.earned ? 1.5 : 1.75}
          strokeDasharray={badge.earned ? undefined : "2.5 2.5"}
          className="text-stone-200 dark:text-slate-800"
        />
        {badge.progressPct > 0 && (
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={badge.mastered ? 2.25 : 1.9}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className={`transition-all duration-300 ${ringStrokeClass(badge)}`}
          />
        )}
      </svg>

      <CompetencyEmblem
        emblem={badge.emblem}
        earned={badge.earned}
        accent={badge.accent}
        size="md"
      />

      {/* Non-color-only earned/mastered corner seal */}
      {badge.earned && (
        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white dark:ring-slate-900 ${cornerSealBgClass(
            badge
          )} ${isJustUnlocked ? "animate-badge-seal" : ""}`}
        >
          {badge.mastered ? (
            <svg className="w-2.5 h-2.5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 2.5l2.3 4.7 5.2.7-3.8 3.6.9 5.2L10 14.2l-4.6 2.5.9-5.2-3.8-3.6 5.2-.7L10 2.5z" />
            </svg>
          ) : (
            <svg className="w-2.5 h-2.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 10.5l3.5 3.5 7.5-8" />
            </svg>
          )}
        </span>
      )}
    </button>
  );
};

interface SidebarCompetencyPanelProps {
  badges: EvaluatedCompetencyBadge[];
  leaderboardBadges?: EvaluatedCompetencyBadge[];
  badgeHistory?: Record<string, BadgeHistoryRecord>;
  radarProfile?: StrategicRadarProfile;
  onTriggerAction: (action: { type: "week" | "quiz" | "exam"; weekId?: number }) => void;
}

export const SidebarCompetencyPanel: React.FC<SidebarCompetencyPanelProps> = ({
  badges,
  leaderboardBadges,
  badgeHistory,
  radarProfile,
  onTriggerAction,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showEarnedOnly, setShowEarnedOnly] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [recentlyUnlockedIds, setRecentlyUnlockedIds] = useState<string[]>([]);
  const [hoveredState, setHoveredState] = useState<{
    badgeId: string;
    coords: TooltipCoords;
  } | null>(null);

  const prevStateRef = useRef<Map<string, { earned: boolean; mastered: boolean }> | null>(null);
  const unlockTimersRef = useRef<Map<string, number>>(new Map());
  const closeTimerRef = useRef<number | null>(null);
  const tooltipId = useId();

  // Detect dynamic transitions from locked -> earned (or earned -> mastered) after initial mount
  useEffect(() => {
    if (prevStateRef.current === null) {
      prevStateRef.current = new Map(
        badges.map((b) => [b.id, { earned: b.earned, mastered: b.mastered }])
      );
      return;
    }

    const newlyTriggered: string[] = [];
    for (const badge of badges) {
      const prev = prevStateRef.current.get(badge.id);
      const becameEarned = badge.earned && (!prev || !prev.earned);
      const becameMastered = badge.mastered && (!prev || !prev.mastered);
      if (becameEarned || becameMastered) {
        newlyTriggered.push(badge.id);
      }
    }

    prevStateRef.current = new Map(
      badges.map((b) => [b.id, { earned: b.earned, mastered: b.mastered }])
    );

    if (newlyTriggered.length > 0) {
      setRecentlyUnlockedIds((prev) => {
        const next = new Set(prev);
        for (const id of newlyTriggered) next.add(id);
        return Array.from(next);
      });

      for (const id of newlyTriggered) {
        const existingTimer = unlockTimersRef.current.get(id);
        if (existingTimer !== undefined) {
          window.clearTimeout(existingTimer);
        }
        const timerId = window.setTimeout(() => {
          setRecentlyUnlockedIds((prev) => prev.filter((item) => item !== id));
          unlockTimersRef.current.delete(id);
        }, 1700);
        unlockTimersRef.current.set(id, timerId);
      }
    }
  }, [badges]);

  useEffect(() => {
    const timers = unlockTimersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeTooltipImmediately = useCallback(() => {
    clearCloseTimer();
    setHoveredState(null);
  }, [clearCloseTimer]);

  const scheduleTooltipClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHoveredState(null);
    }, 130);
  }, [clearCloseTimer]);

  const handleHoverStart = useCallback(
    (badgeId: string, anchorEl: HTMLButtonElement) => {
      clearCloseTimer();
      const coords = computeTooltipCoords(anchorEl.getBoundingClientRect());
      setHoveredState({ badgeId, coords });
    },
    [clearCloseTimer]
  );

  // Dismiss floating tooltip on Escape, window resize, or scroll so it never drifts away from its badge
  useEffect(() => {
    if (!hoveredState) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeTooltipImmediately();
    };
    const handleRepositionDismiss = () => closeTooltipImmediately();
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleRepositionDismiss);
    window.addEventListener("scroll", handleRepositionDismiss, true);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleRepositionDismiss);
      window.removeEventListener("scroll", handleRepositionDismiss, true);
    };
  }, [hoveredState, closeTooltipImmediately]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  const earnedBadges = badges.filter((b) => b.earned);
  const earnedCount = earnedBadges.length;
  const displayedBadges = showEarnedOnly && earnedCount > 0 ? earnedBadges : badges;
  const activeBadge = badges.find((b) => b.id === selectedId) ?? null;
  const hoveredBadge = hoveredState
    ? badges.find((b) => b.id === hoveredState.badgeId) ?? null
    : null;
  const hasRecentUnlock = recentlyUnlockedIds.length > 0;

  return (
    <div className="pt-2.5 mt-1 border-t border-stone-200/85 dark:border-slate-800 space-y-2.5">
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-slate-800 dark:text-slate-200">
          Strategic Competencies
        </span>
        <div className="flex items-center gap-2">
          {earnedCount > 0 && (
            <button
              type="button"
              onClick={() => setShowEarnedOnly((prev) => !prev)}
              className="text-[10.5px] font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
            >
              {showEarnedOnly ? "Show all" : "Earned"}
            </button>
          )}
          <span
            className={`font-mono tabular-nums font-semibold transition-transform duration-300 ${
              hasRecentUnlock ? "scale-110" : ""
            } ${
              earnedCount > 0
                ? "text-emerald-700 dark:text-emerald-400"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {earnedCount}/{badges.length}
          </span>
        </div>
      </div>

      {/* Visual Medallion Icon Grid (4×2) */}
      <div
        className="grid grid-cols-4 gap-y-2.5 gap-x-1.5 py-0.5"
        role="group"
        aria-label="Strategic Competency badge icons"
      >
        {displayedBadges.map((badge) => (
          <BadgeIconMedallion
            key={badge.id}
            badge={badge}
            isSelected={selectedId === badge.id}
            isHovered={hoveredState?.badgeId === badge.id}
            isJustUnlocked={recentlyUnlockedIds.includes(badge.id)}
            tooltipId={tooltipId}
            onClick={() => {
              closeTooltipImmediately();
              setSelectedId((prev) => (prev === badge.id ? null : badge.id));
            }}
            onHoverStart={(el) => handleHoverStart(badge.id, el)}
            onHoverEnd={scheduleTooltipClose}
          />
        ))}
      </div>

      {/* Portal-backed interactive hover tooltip */}
      {hoveredBadge && hoveredState && (
        <BadgeInteractiveTooltip
          badge={hoveredBadge}
          tooltipId={tooltipId}
          coords={hoveredState.coords}
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleTooltipClose}
          onTriggerAction={onTriggerAction}
          onClose={closeTooltipImmediately}
        />
      )}

      {/* Inline Competency Inspector or Concise Earned Summary */}
      {activeBadge ? (
        <div className="pt-2.5 border-t border-stone-200/80 dark:border-slate-800 space-y-2 text-[11px] animate-fadeIn">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="font-serif font-semibold text-xs text-slate-900 dark:text-slate-100 leading-snug">
                {activeBadge.title}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {activeBadge.domain}
              </div>
            </div>
            <span
              className={`font-mono tabular-nums text-[10px] font-semibold shrink-0 ${
                activeBadge.mastered
                  ? "text-amber-700 dark:text-amber-400"
                  : activeBadge.earned
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {activeBadge.mastered
                ? "★ Mastered"
                : activeBadge.earned
                ? "✓ Earned"
                : `${activeBadge.progressPct}%`}
            </span>
          </div>

          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            {activeBadge.description}
          </p>

          {/* Dynamic Unlock Checklist: Module OR Quiz Milestone */}
          <div className="space-y-1 pt-0.5 text-[10.5px]">
            <div className="flex items-start gap-1.5">
              <span
                aria-hidden="true"
                className={`font-mono font-bold shrink-0 ${
                  activeBadge.weeksMet
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {activeBadge.weeksMet ? "✓" : "○"}
              </span>
              <span
                className={`font-mono tabular-nums ${
                  activeBadge.weeksMet
                    ? "text-slate-900 dark:text-slate-100 font-medium"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {activeBadge.moduleMilestoneText}
              </span>
            </div>
            {activeBadge.quizMilestoneText && (
              <div className="flex items-start gap-1.5">
                <span
                  aria-hidden="true"
                  className={`font-mono font-bold shrink-0 ${
                    activeBadge.quizMet
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {activeBadge.quizMet ? "✓" : "○"}
                </span>
                <span
                  className={`font-mono tabular-nums ${
                    activeBadge.quizMet
                      ? "text-slate-900 dark:text-slate-100 font-medium"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {activeBadge.quizMilestoneText}
                </span>
              </div>
            )}
            {!activeBadge.mastered && activeBadge.quizMilestoneText && (
              <div className="text-[10px] text-slate-500 dark:text-slate-400 pt-0.5">
                {activeBadge.earned
                  ? "Complete the remaining milestone to achieve Mastery."
                  : "Complete either milestone to unlock this badge."}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => onTriggerAction(activeBadge.nextStepAction)}
              className="text-[11px] font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
            >
              {activeBadge.nextStepLabel}
            </button>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="text-[10.5px] text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      ) : (
        <div className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-snug">
          {earnedCount === 0 ? (
            "Hover any badge to view unlock requirements, or click to pin."
          ) : (
            <span>
              <span className="font-medium text-slate-700 dark:text-slate-300">Earned:</span>{" "}
              {earnedBadges
                .slice(0, 2)
                .map((b) => b.shortTitle)
                .join(", ")}
              {earnedCount > 2 ? ` +${earnedCount - 2} more` : ""} · Hover for requirements.
            </span>
          )}
        </div>
      )}
      {/* Strategic Competency Dashboard (12-Module Radar Chart) */}
      {radarProfile && (
        <StrategicCompetencyDashboard
          profile={radarProfile}
          onTriggerAction={onTriggerAction}
        />
      )}

      {/* Strategic Leaderboard Trigger (All 40 Badges) */}
      {(() => {
        const allBadges = leaderboardBadges ?? badges;
        const totalUnlocked = allBadges.filter((b) => b.earned).length;
        return (
          <>
            <button
              type="button"
              onClick={() => {
                closeTooltipImmediately();
                setIsLeaderboardOpen(true);
              }}
              className="w-full mt-1 py-2 px-2.5 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-900/70 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 text-[11px] font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <svg
                  className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
                <span className="truncate">Strategic Leaderboard</span>
              </span>
              <span className="font-mono tabular-nums text-[10.5px] text-slate-500 dark:text-slate-400 shrink-0">
                {totalUnlocked}/{allBadges.length} →
              </span>
            </button>

            {isLeaderboardOpen && (
              <LazyChunkBoundary variant="modal" label="Loading Strategic Leaderboard...">
                <StrategicLeaderboardModal
                  isOpen={isLeaderboardOpen}
                  onClose={() => setIsLeaderboardOpen(false)}
                  badges={allBadges}
                  badgeHistory={badgeHistory}
                  onTriggerAction={onTriggerAction}
                />
              </LazyChunkBoundary>
            )}
          </>
        );
      })()}
    </div>
  );
};

interface OverviewCompetencyStripProps {
  badges: EvaluatedCompetencyBadge[];
  onTriggerAction: (action: { type: "week" | "quiz" | "exam"; weekId?: number }) => void;
}

export const OverviewCompetencyStrip: React.FC<OverviewCompetencyStripProps> = ({
  badges,
  onTriggerAction,
}) => {
  const earnedCount = badges.filter((b) => b.earned).length;
  const masteredCount = badges.filter((b) => b.mastered).length;

  return (
    <section
      aria-labelledby="strategic-competencies-heading"
      className="bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-5 sm:px-8 lg:px-10 py-6 sm:py-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-stone-200/90 dark:border-slate-800">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Executive Mastery Credentials · Unlock via Modules or Quiz Milestones
          </div>
          <h2
            id="strategic-competencies-heading"
            className="font-serif text-xl sm:text-2xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight"
          >
            Strategic Competency Badges
          </h2>
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300 font-semibold">
          {earnedCount} of {badges.length} Earned
          {masteredCount > 0 ? ` · ${masteredCount} Mastered` : ""}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`p-4 rounded-xl border flex flex-col justify-between gap-3 transition-colors ${
              badge.earned
                ? "border-stone-300/90 dark:border-slate-700 bg-[#F7F5F0]/80 dark:bg-slate-800/50"
                : "border-stone-200/85 dark:border-slate-800 bg-white dark:bg-slate-900"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div
                  className={`relative w-10 h-10 rounded-full border flex items-center justify-center shrink-0 ${badgeSurfaceClasses(
                    badge,
                    false
                  )}`}
                >
                  <CompetencyEmblem
                    emblem={badge.emblem}
                    earned={badge.earned}
                    accent={badge.accent}
                    size="md"
                  />
                  {badge.earned && (
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center ring-2 ring-white dark:ring-slate-900 ${cornerSealBgClass(
                        badge
                      )}`}
                    >
                      <svg className="w-2 h-2" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                      </svg>
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11px] font-mono tabular-nums font-semibold ${
                    badge.mastered
                      ? "text-amber-700 dark:text-amber-400"
                      : badge.earned
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {badge.mastered
                    ? "★ Mastered"
                    : badge.earned
                    ? "✓ Earned"
                    : `${badge.progressPct}%`}
                </span>
              </div>

              <div className="space-y-0.5">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {badge.domain}
                </div>
                <h3 className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-100 leading-snug">
                  {badge.title}
                </h3>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {badge.description}
              </p>
            </div>

            <div className="space-y-2 pt-2.5 border-t border-stone-200/75 dark:border-slate-800">
              <div className="h-1 w-full rounded-full bg-stone-200/80 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-200 ${
                    badge.mastered
                      ? "bg-amber-600 dark:bg-amber-400"
                      : badge.earned
                      ? "bg-emerald-600 dark:bg-emerald-400"
                      : "bg-blue-800 dark:bg-blue-400"
                  }`}
                  style={{ width: `${badge.progressPct}%` }}
                />
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-400 truncate">
                {badge.requirementLine}
              </div>
              <button
                type="button"
                onClick={() => onTriggerAction(badge.nextStepAction)}
                className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                {badge.nextStepLabel}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

interface BadgeUnlockToastProps {
  badge: EvaluatedCompetencyBadge | null;
  onDismiss: () => void;
}

export const BadgeUnlockToast: React.FC<BadgeUnlockToastProps> = ({ badge, onDismiss }) => {
  const [muted, setMuted] = useState<boolean>(() => isBadgeChimeMuted());
  const lastPlayedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!badge) {
      lastPlayedKeyRef.current = null;
      return;
    }
    const revealKey = `${badge.id}:${badge.mastered ? "mastered" : "earned"}`;
    if (lastPlayedKeyRef.current === revealKey) return;
    lastPlayedKeyRef.current = revealKey;

    if (!muted) {
      void playBadgeUnlockChime({ mastered: badge.mastered });
    }
  }, [badge, muted]);

  if (!badge) return null;

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    setBadgeChimeMuted(nextMuted);
    if (!nextMuted) {
      void playBadgeUnlockChime({ mastered: badge.mastered, ignoreMute: true });
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm bg-white dark:bg-slate-900 border border-stone-300/90 dark:border-slate-700 shadow-lg rounded-xl p-4 flex items-start gap-3 animate-fadeIn"
    >
      <div
        style={unlockGlowStyle(badge)}
        className={`relative w-10 h-10 rounded-full border flex items-center justify-center shrink-0 animate-badge-unlock ${badgeSurfaceClasses(
          badge,
          false
        )}`}
      >
        <CompetencyEmblem emblem={badge.emblem} earned accent={badge.accent} size="md" />
        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center ring-2 ring-white dark:ring-slate-900 animate-badge-seal ${cornerSealBgClass(
            badge
          )}`}
        >
          <svg className="w-2 h-2" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 10.5l3.5 3.5 7.5-8" />
          </svg>
        </span>
      </div>
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
          {badge.mastered ? "Strategic Competency Mastered" : "Strategic Competency Earned"}
        </div>
        <div className="font-serif text-sm font-semibold text-slate-900 dark:text-slate-100">
          {badge.title}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
          {badge.unlockedVia === "modules"
            ? `Unlocked via ${badge.moduleMilestoneText}`
            : badge.unlockedVia === "quiz"
            ? `Unlocked via ${badge.quizMilestoneText}`
            : badge.requirementLine}
        </p>
      </div>
      <div className="flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute badge unlock chime" : "Mute badge unlock chime"}
          title={muted ? "Unmute chime" : "Mute chime"}
          className="text-slate-400 dark:text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 p-1 rounded transition-colors cursor-pointer"
        >
          {muted ? (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <line x1="22" y1="9" x2="16" y2="15" />
              <line x1="16" y1="9" x2="22" y2="15" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss competency notification"
          className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 text-xs px-1.5 py-0.5 rounded cursor-pointer"
        >
          ×
        </button>
      </div>
    </div>
  );
};
