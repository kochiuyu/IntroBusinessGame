import React, { useEffect, useRef, useState } from "react";

export type DeferredSectionVariant = "chart" | "roadmap" | "timeline" | "metrics";

interface UseInViewportOptions {
  rootMargin?: string;
  threshold?: number;
  forceVisible?: boolean;
}

/**
 * Latched IntersectionObserver hook that marks a section visible once it
 * enters (or approaches within rootMargin of) the viewport, then disconnects
 * the observer so interactive state inside heavy charts/simulations is never lost.
 */
export function useInViewport({
  rootMargin = "140px 0px",
  threshold = 0.01,
  forceVisible = false,
}: UseInViewportOptions = {}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState<boolean>(() => {
    if (forceVisible) return true;
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (forceVisible && !hasEntered) {
      setHasEntered(true);
    }
  }, [forceVisible, hasEntered]);

  useEffect(() => {
    if (hasEntered) return;

    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      return;
    }

    const target = ref.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [hasEntered, rootMargin, threshold]);

  return { ref, hasEntered };
}

interface DeferredSectionPlaceholderProps {
  variant: DeferredSectionVariant;
  minHeightClass?: string;
  title?: string;
}

const DEFAULT_MIN_HEIGHT: Record<DeferredSectionVariant, string> = {
  roadmap: "min-h-[300px]",
  timeline: "min-h-[420px]",
  chart: "min-h-[440px]",
  metrics: "min-h-[260px]",
};

export const DeferredSectionPlaceholder: React.FC<DeferredSectionPlaceholderProps> = ({
  variant,
  minHeightClass,
  title,
}) => {
  const heightClass = minHeightClass ?? DEFAULT_MIN_HEIGHT[variant];

  if (variant === "roadmap") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label={title ? `Preparing ${title}` : "Preparing visual journey map"}
        className={`${heightClass} rounded-xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F5F0]/75 dark:bg-slate-950/55 p-5 sm:p-6 flex flex-col justify-between gap-5`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <div className="h-3 w-32 rounded bg-stone-200/90 dark:bg-slate-800 motion-safe:animate-pulse" />
            <div className="h-4 w-56 rounded bg-stone-200/70 dark:bg-slate-800/80 motion-safe:animate-pulse" />
          </div>
          <div className="h-7 w-28 rounded-lg bg-stone-200/75 dark:bg-slate-800/80 motion-safe:animate-pulse" />
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2.5 py-4">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="h-14 rounded-lg border border-stone-200/70 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 motion-safe:animate-pulse"
            />
          ))}
        </div>

        <div className="h-20 rounded-xl border border-stone-200/70 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 motion-safe:animate-pulse" />
      </div>
    );
  }

  if (variant === "timeline") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label={title ? `Preparing ${title}` : "Preparing progression timeline"}
        className={`${heightClass} rounded-xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F5F0]/60 dark:bg-slate-950/45 p-5 sm:p-6 space-y-4`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-3">
            <div className="h-28 rounded-xl border border-stone-200/70 dark:border-slate-800 bg-white/85 dark:bg-slate-900/80 motion-safe:animate-pulse" />
            <div className="h-36 rounded-xl border border-stone-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-900/70 motion-safe:animate-pulse" />
          </div>
          <div className="lg:col-span-8 space-y-3">
            <div className="h-24 rounded-xl border border-stone-200/70 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 motion-safe:animate-pulse" />
            <div className="h-24 rounded-xl border border-stone-200/70 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 motion-safe:animate-pulse" />
            <div className="h-24 rounded-xl border border-stone-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-900/75 motion-safe:animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "metrics") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label={title ? `Preparing ${title}` : "Preparing quiz progress analytics"}
        className={`${heightClass} rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-5 sm:p-7 space-y-5`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="h-3 w-36 rounded bg-stone-200/80 dark:bg-slate-800 motion-safe:animate-pulse" />
            <div className="h-5 w-60 rounded bg-stone-200/90 dark:bg-slate-800 motion-safe:animate-pulse" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-9 w-28 rounded-lg bg-stone-200/75 dark:bg-slate-800 motion-safe:animate-pulse" />
            <div className="h-9 w-28 rounded-lg bg-stone-200/65 dark:bg-slate-800/80 motion-safe:animate-pulse" />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-20 rounded-xl border border-stone-200/75 dark:border-slate-800 bg-[#F7F5F0]/80 dark:bg-slate-950/60 motion-safe:animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  // Default: "chart" (Strategic Milestones D3 Pie Chart + Interactive Case Simulations)
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={title ? `Preparing ${title}` : "Preparing strategic milestones visualization"}
      className={`${heightClass} rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-5 sm:p-7 lg:p-8 space-y-6`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-5 border-b border-stone-200/80 dark:border-slate-800">
        <div className="space-y-2.5 max-w-xl">
          <div className="h-3 w-40 rounded bg-stone-200/85 dark:bg-slate-800 motion-safe:animate-pulse" />
          <div className="h-6 w-72 max-w-full rounded bg-stone-200/90 dark:bg-slate-800 motion-safe:animate-pulse" />
          <div className="h-3.5 w-full rounded bg-stone-200/65 dark:bg-slate-800/75 motion-safe:animate-pulse" />
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="w-28 h-28 rounded-full border-[14px] border-stone-200/80 dark:border-slate-800 motion-safe:animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 w-24 rounded bg-stone-200/80 dark:bg-slate-800 motion-safe:animate-pulse" />
            <div className="h-3.5 w-20 rounded bg-stone-200/65 dark:bg-slate-800/80 motion-safe:animate-pulse" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-32 rounded-xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F5F0]/75 dark:bg-slate-950/60 motion-safe:animate-pulse"
          />
        ))}
      </div>
    </div>
  );
};

interface ViewportDeferredSectionProps {
  children: React.ReactNode;
  variant?: DeferredSectionVariant;
  minHeightClass?: string;
  rootMargin?: string;
  threshold?: number;
  forceMount?: boolean;
  title?: string;
  sectionId?: string;
  className?: string;
}

/**
 * Defers mounting of heavy interactive visualizations, D3 charts, and case
 * simulations until the container enters the viewport (via IntersectionObserver),
 * preserving layout height with a matching editorial placeholder.
 */
export const ViewportDeferredSection: React.FC<ViewportDeferredSectionProps> = ({
  children,
  variant = "chart",
  minHeightClass,
  rootMargin = "140px 0px",
  threshold = 0.01,
  forceMount = false,
  title,
  sectionId,
  className = "",
}) => {
  const { ref, hasEntered } = useInViewport({
    rootMargin,
    threshold,
    forceVisible: forceMount,
  });

  return (
    <div
      ref={ref}
      data-viewport-section={sectionId}
      data-viewport-mounted={hasEntered ? "true" : "false"}
      className={className}
    >
      {hasEntered ? (
        children
      ) : (
        <DeferredSectionPlaceholder
          variant={variant}
          minHeightClass={minHeightClass}
          title={title}
        />
      )}
    </div>
  );
};
