import React, { useEffect, useState } from "react";

interface EditorialSectionProps {
  title: string;
  summary?: string;
  meta?: string;
  defaultOpen?: boolean;
  /** Increment/toggle signal from parent Expand All / Collapse All buttons */
  expandSignal?: { mode: "expand" | "collapse"; seq: number } | null;
  children: React.ReactNode;
}

export const EditorialSection: React.FC<EditorialSectionProps> = ({
  title,
  summary,
  meta,
  defaultOpen = false,
  expandSignal,
  children,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  useEffect(() => {
    if (!expandSignal) return;
    setIsOpen(expandSignal.mode === "expand");
  }, [expandSignal]);

  return (
    <section className="border-t border-slate-200 first:border-t-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full py-4 sm:py-5 flex items-start justify-between gap-4 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-lg"
      >
        <div className="min-w-0 space-y-1">
          {meta && (
            <div className="text-xs font-medium text-slate-500">
              {meta}
            </div>
          )}
          <h3 className="text-[15px] sm:text-base font-semibold text-slate-900 group-hover:text-blue-800 transition-colors leading-snug">
            {title}
          </h3>
          {summary && (
            <p className="text-[13px] text-slate-600 leading-relaxed max-w-3xl">
              {summary}
            </p>
          )}
        </div>

        <span
          className="mt-1 shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 group-hover:text-slate-900 transition-colors"
          aria-hidden="true"
        >
          <span className="hidden sm:inline">{isOpen ? "Hide" : "Read"}</span>
          <svg
            className={`w-4 h-4 transition-transform duration-150 ${
              isOpen ? "rotate-180 text-slate-900" : "text-slate-400"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className="pb-6 pt-1 space-y-4 animate-fadeIn">
          {children}
        </div>
      )}
    </section>
  );
};
