import React, { useEffect, useId, useState } from "react";

interface EditorialSectionProps {
  id?: string;
  title: string;
  summary?: string;
  meta?: string;
  defaultOpen?: boolean;
  /** Increment/toggle signal from parent Expand All / Collapse All buttons */
  expandSignal?: { mode: "expand" | "collapse"; seq: number } | null;
  children: React.ReactNode;
}

function slugifyTitle(text: string): string {
  return (
    "sec-" +
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48)
  );
}

export const EditorialSection: React.FC<EditorialSectionProps> = ({
  id,
  title,
  summary,
  meta,
  defaultOpen = false,
  expandSignal,
  children,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);
  const baseId = useId();
  const anchorId = id ?? `${slugifyTitle(title)}-${baseId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const buttonId = `${baseId}-btn`;
  const panelId = `${baseId}-panel`;

  useEffect(() => {
    if (!expandSignal) return;
    setIsOpen(expandSignal.mode === "expand");
  }, [expandSignal]);

  useEffect(() => {
    const handleOpenRequest = (ev: Event) => {
      const customEv = ev as CustomEvent<{ id?: string }>;
      if (customEv.detail?.id === anchorId) {
        setIsOpen(true);
      }
    };
    window.addEventListener("editorial-section-open", handleOpenRequest);
    return () => window.removeEventListener("editorial-section-open", handleOpenRequest);
  }, [anchorId]);

  return (
    <section
      id={anchorId}
      data-outline-item="true"
      data-outline-title={title}
      className="border-t border-stone-200/90 dark:border-slate-800 first:border-t-0 scroll-mt-24"
    >
      <button
        id={buttonId}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="print-preserve-heading w-full min-h-[44px] py-4 sm:py-5 flex items-start justify-between gap-4 text-left group rounded-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
      >
        <div className="min-w-0 space-y-1">
          {meta && (
            <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
              {meta}
            </div>
          )}
          <h3 className="font-serif text-[17px] sm:text-lg font-semibold text-slate-950 dark:text-slate-50 group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors leading-snug">
            {title}
          </h3>
          {summary && (
            <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-prose">
              {summary}
            </p>
          )}
        </div>

        <span
          className="print-hide mt-1 shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors"
          aria-hidden="true"
        >
          <span className="hidden sm:inline">{isOpen ? "Hide" : "Read"}</span>
          <svg
            className={`w-4 h-4 transition-transform duration-150 ${
              isOpen ? "rotate-180 text-slate-900 dark:text-slate-100" : "text-stone-500 dark:text-slate-400"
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
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="pb-6 pt-1 space-y-4 animate-fadeIn editorial-prose-body"
        >
          {children}
        </div>
      )}
    </section>
  );
};
