import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface SvgLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  caption?: string;
  footer?: React.ReactNode;
  contentMode?: "svg" | "table";
  renderContent?: (zoom: number) => React.ReactNode;
  children?: React.ReactNode;
}

const SVG_ZOOM_STEPS = [1, 1.35, 1.75, 2.25] as const;
const TABLE_ZOOM_STEPS = [1, 1.2, 1.4, 1.65] as const;

/**
 * Full-viewport lightbox modal for inspecting slide SVGs, tables, and payoff matrices at high clarity.
 * Renders via portal above Presenter Mode (z-[120]) and intercepts Escape/+/-/0 in capture phase.
 */
export const SvgLightboxModal: React.FC<SvgLightboxModalProps> = ({
  isOpen,
  onClose,
  title,
  caption,
  footer,
  contentMode = "svg",
  renderContent,
  children,
}) => {
  const [zoomIdx, setZoomIdx] = useState(0);
  const zoomSteps = contentMode === "table" ? TABLE_ZOOM_STEPS : SVG_ZOOM_STEPS;

  useEffect(() => {
    if (!isOpen) return;
    setZoomIdx(0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        onClose();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        setZoomIdx((prev) => Math.min(zoomSteps.length - 1, prev + 1));
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        setZoomIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === "0") {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        setZoomIdx(0);
      } else if (
        e.key === "ArrowRight" ||
        e.key === "ArrowLeft" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === " " ||
        e.key === "Home" ||
        e.key === "End"
      ) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      } else if (
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        /^[1-9gGosSnNlLtTfFpPxXrR?]$/.test(e.key)
      ) {
        e.stopPropagation();
        e.stopImmediatePropagation();
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, zoomSteps.length]);

  if (!isOpen || typeof document === "undefined") return null;

  const isTable = contentMode === "table";
  const zoom = zoomSteps[Math.min(zoomIdx, zoomSteps.length - 1)];
  const zoomPct = Math.round(zoom * 100);
  const bodyContent = renderContent ? renderContent(zoom) : children;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${isTable ? "Enlarged table" : "Enlarged diagram"}: ${title}`}
      className="print-hide fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-fadeIn"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div
        className={`relative w-full ${
          isTable ? "max-w-6xl" : "max-w-5xl"
        } max-h-[90vh] flex flex-col rounded-2xl border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/70">
          <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
            {caption || title}
          </p>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setZoomIdx((prev) => Math.max(0, prev - 1))}
              disabled={zoomIdx === 0}
              aria-label="Zoom out"
              className="w-7 h-7 inline-flex items-center justify-center rounded-md border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold cursor-pointer"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setZoomIdx(0)}
              title="Reset zoom (0)"
              className="px-2 h-7 inline-flex items-center justify-center rounded-md border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-700 font-mono tabular-nums text-[11px] font-medium cursor-pointer"
            >
              {zoomPct}%
            </button>
            <button
              type="button"
              onClick={() =>
                setZoomIdx((prev) => Math.min(zoomSteps.length - 1, prev + 1))
              }
              disabled={zoomIdx === zoomSteps.length - 1}
              aria-label="Zoom in"
              className="w-7 h-7 inline-flex items-center justify-center rounded-md border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold cursor-pointer"
            >
              +
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={isTable ? "Close enlarged table" : "Close enlarged diagram"}
              className="ml-1.5 w-8 h-8 inline-flex items-center justify-center rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Enlarged Viewport (Vector width scaling for SVGs; true typographic scaling for tables) */}
        <div className="flex-1 overflow-auto p-5 sm:p-7 bg-white dark:bg-slate-900 flex">
          <div
            className="m-auto shrink-0 transition-[width,font-size] duration-150 ease-out"
            style={
              isTable
                ? {
                    width:
                      zoom === 1
                        ? "min(100%, 960px)"
                        : `${Math.round(zoom * 960)}px`,
                    fontSize: `${Math.round(17 * zoom)}px`,
                  }
                : {
                    width:
                      zoom === 1
                        ? "min(100%, 820px)"
                        : `${Math.round(zoom * 820)}px`,
                  }
            }
          >
            {bodyContent}
          </div>
        </div>

        {caption && (
          <div className="px-5 py-2.5 border-t border-stone-200/80 dark:border-slate-800 bg-[#FBF9F5]/80 dark:bg-slate-950/60 text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 text-center italic">
            {caption}
          </div>
        )}
        {footer && (
          <div className="max-h-[34vh] overflow-y-auto px-5 sm:px-6 py-3 border-t border-stone-200/80 dark:border-slate-800 bg-[#FBF9F5]/90 dark:bg-slate-950/75">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
