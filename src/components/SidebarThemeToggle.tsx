import React from "react";
import { Moon, Sun } from "lucide-react";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

interface SidebarThemeToggleProps {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  onSelectTheme: (next: ThemePreference) => void;
}

export const SidebarThemeToggle: React.FC<SidebarThemeToggleProps> = ({
  preference,
  resolvedTheme,
  onSelectTheme,
}) => {
  const isManualOverride = preference !== "system";
  const isLightActive = resolvedTheme === "light";
  const isDarkActive = resolvedTheme === "dark";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-[11.5px]">
        <span className="font-medium text-slate-600 dark:text-slate-400">
          Appearance
        </span>
        {isManualOverride ? (
          <button
            type="button"
            onClick={() => onSelectTheme("system")}
            className="text-[11px] font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            title="Clear manual theme override and follow your device setting"
          >
            Use System
          </button>
        ) : (
          <span className="text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            System
          </span>
        )}
      </div>

      <div
        role="group"
        aria-label="Switch color theme between light and dark mode"
        className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#F1EEE7] dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800"
      >
        <button
          type="button"
          onClick={() => onSelectTheme("light")}
          aria-pressed={isLightActive}
          className={`min-h-[34px] px-2.5 py-1.5 rounded-md text-xs flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
            isLightActive
              ? "bg-white text-slate-950 border border-stone-200/95 font-semibold"
              : "border border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium"
          }`}
        >
          <Sun
            className={`w-3.5 h-3.5 shrink-0 ${
              isLightActive ? "text-amber-600" : "text-slate-500 dark:text-slate-400"
            }`}
            aria-hidden="true"
          />
          <span>Light</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTheme("dark")}
          aria-pressed={isDarkActive}
          className={`min-h-[34px] px-2.5 py-1.5 rounded-md text-xs flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
            isDarkActive
              ? "bg-slate-800 text-white border border-slate-700 font-semibold"
              : "border border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium"
          }`}
        >
          <Moon
            className={`w-3.5 h-3.5 shrink-0 ${
              isDarkActive ? "text-blue-300" : "text-slate-500 dark:text-slate-400"
            }`}
            aria-hidden="true"
          />
          <span>Dark</span>
        </button>
      </div>
    </div>
  );
};
