import React, { Component, Suspense } from "react";

interface LazyChunkBoundaryProps {
  children: React.ReactNode;
  variant?: "workspace" | "simulator" | "modal";
  label?: string;
  fallback?: React.ReactNode;
}

interface LazyChunkBoundaryState {
  hasError: boolean;
  retryKey: number;
}

export const ChunkLoadingSkeleton: React.FC<{
  variant?: "workspace" | "simulator" | "modal";
  label?: string;
}> = ({ variant = "workspace", label = "Loading module..." }) => {
  if (variant === "modal") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-xs"
      >
        <div className="w-full max-w-md rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="h-5 w-44 rounded-md bg-stone-200/80 dark:bg-slate-800 motion-safe:animate-pulse" />
          <div className="space-y-2.5">
            <div className="h-3.5 w-full rounded bg-stone-200/60 dark:bg-slate-800/80 motion-safe:animate-pulse" />
            <div className="h-3.5 w-5/6 rounded bg-stone-200/60 dark:bg-slate-800/80 motion-safe:animate-pulse" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
        </div>
      </div>
    );
  }

  const minHeight = variant === "simulator" ? "min-h-[380px]" : "min-h-[460px]";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`${minHeight} rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-6 sm:p-8 space-y-6`}
    >
      <div className="space-y-2.5 max-w-xl">
        <div className="h-3 w-28 rounded bg-stone-200/80 dark:bg-slate-800 motion-safe:animate-pulse" />
        <div className="h-6 w-3/4 rounded-md bg-stone-200/90 dark:bg-slate-800 motion-safe:animate-pulse" />
        <div className="h-3.5 w-full rounded bg-stone-200/60 dark:bg-slate-800/75 motion-safe:animate-pulse" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        <div className="lg:col-span-7 h-56 rounded-xl bg-[#F7F5F0] dark:bg-slate-950/60 border border-stone-200/70 dark:border-slate-800/80 motion-safe:animate-pulse" />
        <div className="lg:col-span-5 space-y-3">
          <div className="h-12 rounded-xl bg-[#F7F5F0] dark:bg-slate-950/60 border border-stone-200/70 dark:border-slate-800/80 motion-safe:animate-pulse" />
          <div className="h-12 rounded-xl bg-[#F7F5F0] dark:bg-slate-950/60 border border-stone-200/70 dark:border-slate-800/80 motion-safe:animate-pulse" />
          <div className="h-24 rounded-xl bg-[#F7F5F0] dark:bg-slate-950/60 border border-stone-200/70 dark:border-slate-800/80 motion-safe:animate-pulse" />
        </div>
      </div>

      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
};

export class LazyChunkBoundary extends Component<
  LazyChunkBoundaryProps,
  LazyChunkBoundaryState
> {
  declare props: Readonly<LazyChunkBoundaryProps>;
  declare setState: (
    updater:
      | Partial<LazyChunkBoundaryState>
      | ((prev: Readonly<LazyChunkBoundaryState>) => Partial<LazyChunkBoundaryState>)
  ) => void;
  state: LazyChunkBoundaryState = { hasError: false, retryKey: 0 };

  static getDerivedStateFromError(): Partial<LazyChunkBoundaryState> {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    if (typeof console !== "undefined") {
      console.error("Failed to load deferred module:", error);
    }
  }

  handleRetry = () => {
    this.setState((prev) => ({
      hasError: false,
      retryKey: prev.retryKey + 1,
    }));
  };

  render() {
    const { variant = "workspace", label, fallback, children } = this.props;

    if (this.state.hasError) {
      const containerClass =
        variant === "modal"
          ? "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs"
          : "";

      return (
        <div className={containerClass}>
          <div className="w-full max-w-lg mx-auto rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h3 className="font-serif text-base font-semibold text-slate-950 dark:text-slate-50">
              Could not load this module
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Your connection may have been interrupted while fetching this view. Retry to load it
              without losing your saved progress.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={this.handleRetry}
                className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Retry Load
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 min-h-[40px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <Suspense
        key={this.state.retryKey}
        fallback={fallback ?? <ChunkLoadingSkeleton variant={variant} label={label} />}
      >
        {children}
      </Suspense>
    );
  }
}
