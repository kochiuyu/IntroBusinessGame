import React, { useState } from "react";
import {
  DEFAULT_READING_PREFERENCES,
  type ReadingFontScale,
  type ReadingLineSpacing,
  type ReadingMeasure,
  type ReadingPreferences,
} from "../utils/studyToolsStorage";

interface ReadingErgonomicsControlProps {
  preferences: ReadingPreferences;
  onChange: (next: ReadingPreferences) => void;
  onOpenShortcuts: () => void;
}

export const ReadingErgonomicsControl: React.FC<ReadingErgonomicsControlProps> = ({
  preferences,
  onChange,
  onOpenShortcuts,
}) => {
  const [open, setOpen] = useState(false);

  const isCustomized =
    preferences.fontScale !== DEFAULT_READING_PREFERENCES.fontScale ||
    preferences.lineSpacing !== DEFAULT_READING_PREFERENCES.lineSpacing ||
    preferences.measure !== DEFAULT_READING_PREFERENCES.measure;

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[34px] rounded-lg border text-[11.5px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
            open || isCustomized
              ? "border-blue-300 dark:border-blue-700 bg-blue-50/70 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200"
              : "border-stone-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
          }`}
        >
          <span className="font-serif font-semibold text-xs" aria-hidden="true">
            Aa
          </span>
          <span>Reading</span>
        </button>

        <button
          type="button"
          onClick={onOpenShortcuts}
          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[34px] rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-800 text-[11.5px] font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700"
          title="View keyboard shortcuts (?)"
        >
          <kbd className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400">?</kbd>
          <span>Shortcuts</span>
        </button>
      </div>

      {open && (
        <div className="p-3 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3 text-xs animate-fadeIn">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              Reading Ergonomics
            </span>
            {isCustomized && (
              <button
                type="button"
                onClick={() => onChange({ ...DEFAULT_READING_PREFERENCES })}
                className="text-[11px] font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
              >
                Reset
              </button>
            )}
          </div>

          {/* Text Size */}
          <div className="space-y-1">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              Text Size
            </span>
            <div
              role="group"
              aria-label="Reading text size"
              className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-[#F7F5F0] dark:bg-slate-950 border border-stone-200/90 dark:border-slate-800"
            >
              {(
                [
                  { id: "compact", label: "Small" },
                  { id: "standard", label: "Medium" },
                  { id: "comfortable", label: "Large" },
                ] as Array<{ id: ReadingFontScale; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={preferences.fontScale === opt.id}
                  onClick={() => onChange({ ...preferences, fontScale: opt.id })}
                  className={`py-1 px-1.5 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    preferences.fontScale === opt.id
                      ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Line Spacing */}
          <div className="space-y-1">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              Line Spacing
            </span>
            <div
              role="group"
              aria-label="Reading line spacing"
              className="grid grid-cols-2 gap-1 p-0.5 rounded-lg bg-[#F7F5F0] dark:bg-slate-950 border border-stone-200/90 dark:border-slate-800"
            >
              {(
                [
                  { id: "standard", label: "Standard" },
                  { id: "relaxed", label: "Relaxed" },
                ] as Array<{ id: ReadingLineSpacing; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={preferences.lineSpacing === opt.id}
                  onClick={() => onChange({ ...preferences, lineSpacing: opt.id })}
                  className={`py-1 px-2 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    preferences.lineSpacing === opt.id
                      ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Line Width */}
          <div className="space-y-1">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              Reading Width
            </span>
            <div
              role="group"
              aria-label="Reading column width"
              className="grid grid-cols-2 gap-1 p-0.5 rounded-lg bg-[#F7F5F0] dark:bg-slate-950 border border-stone-200/90 dark:border-slate-800"
            >
              {(
                [
                  { id: "focused", label: "Focused" },
                  { id: "wide", label: "Wide" },
                ] as Array<{ id: ReadingMeasure; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={preferences.measure === opt.id}
                  onClick={() => onChange({ ...preferences, measure: opt.id })}
                  className={`py-1 px-2 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    preferences.measure === opt.id
                      ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
