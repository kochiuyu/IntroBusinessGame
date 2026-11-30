import React, { useMemo } from "react";
import type { TikzDiagramId } from "../data/curatedDecks/types";
import { generateTikzDiagramLegend } from "../utils/tikzLegendGenerator";
import type { TikzTone } from "../utils/tikzSlideDiagrams";

interface TikzAutoLegendProps {
  diagramId: TikzDiagramId;
  /** Compact density for gallery cards; relaxed density inside lightbox or study list */
  density?: "compact" | "relaxed";
}

const STROKE_SWATCH: Record<TikzTone, string> = {
  ink: "stroke-slate-900 dark:stroke-slate-100",
  axis: "stroke-slate-700 dark:stroke-slate-300",
  muted: "stroke-slate-500 dark:stroke-slate-400",
  border: "stroke-slate-400 dark:stroke-slate-500",
  paper: "stroke-slate-400 dark:stroke-slate-500",
  tint: "stroke-slate-400 dark:stroke-slate-500",
  blue: "stroke-blue-700 dark:stroke-blue-400",
  blueSoft: "stroke-blue-300 dark:stroke-blue-700",
  rose: "stroke-rose-700 dark:stroke-rose-400",
  roseSoft: "stroke-rose-300 dark:stroke-rose-700",
  emerald: "stroke-emerald-700 dark:stroke-emerald-400",
  emeraldSoft: "stroke-emerald-300 dark:stroke-emerald-700",
  amber: "stroke-amber-700 dark:stroke-amber-400",
  amberSoft: "stroke-amber-300 dark:stroke-amber-700",
};

const FILL_SWATCH: Record<TikzTone, string> = {
  ink: "fill-slate-900 dark:fill-slate-100",
  axis: "fill-slate-700 dark:fill-slate-300",
  muted: "fill-slate-500 dark:fill-slate-400",
  border: "fill-slate-300 dark:fill-slate-600",
  paper: "fill-white dark:fill-slate-900",
  tint: "fill-slate-100 dark:fill-slate-800",
  blue: "fill-blue-700 dark:fill-blue-400",
  blueSoft: "fill-blue-100 dark:fill-blue-950/80",
  rose: "fill-rose-700 dark:fill-rose-400",
  roseSoft: "fill-rose-100 dark:fill-rose-950/75",
  emerald: "fill-emerald-700 dark:fill-emerald-400",
  emeraldSoft: "fill-emerald-100 dark:fill-emerald-950/75",
  amber: "fill-amber-700 dark:fill-amber-400",
  amberSoft: "fill-amber-100 dark:fill-amber-950/70",
};

const AxisGlyph: React.FC<{ orientation: "horizontal" | "vertical" }> = ({ orientation }) => (
  <svg
    className="w-4 h-3.5 shrink-0 mt-0.5"
    viewBox="0 0 16 14"
    fill="none"
    aria-hidden="true"
  >
    {orientation === "horizontal" ? (
      <path
        d="M 1.5 7 L 13.5 7 M 10.5 4 L 13.8 7 L 10.5 10"
        className="stroke-slate-600 dark:stroke-slate-300"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <path
        d="M 8 12.5 L 8 2 M 5 5 L 8 1.7 L 11 5"
        className="stroke-slate-600 dark:stroke-slate-300"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </svg>
);

const LineGlyph: React.FC<{ tone: TikzTone; dashed?: boolean }> = ({ tone, dashed }) => (
  <svg
    className="w-4.5 h-3.5 shrink-0 mt-0.5"
    viewBox="0 0 18 14"
    fill="none"
    aria-hidden="true"
  >
    <line
      x1="1.5"
      y1="7"
      x2="16.5"
      y2="7"
      className={STROKE_SWATCH[tone]}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeDasharray={dashed ? "4 3" : undefined}
    />
  </svg>
);

const DotGlyph: React.FC<{ tone: TikzTone }> = ({ tone }) => (
  <svg
    className="w-4 h-3.5 shrink-0 mt-0.5"
    viewBox="0 0 16 14"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="8"
      cy="7"
      r="4.2"
      className={`${FILL_SWATCH[tone]} stroke-white dark:stroke-slate-900`}
      strokeWidth="1.4"
    />
  </svg>
);

const RegionGlyph: React.FC<{ fillTone: TikzTone; strokeTone: TikzTone }> = ({
  fillTone,
  strokeTone,
}) => (
  <svg
    className="w-4 h-3.5 shrink-0 mt-0.5"
    viewBox="0 0 16 14"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="2"
      y="2.5"
      width="12"
      height="9"
      rx="2"
      className={`${FILL_SWATCH[fillTone]} ${STROKE_SWATCH[strokeTone]}`}
      strokeWidth="1.3"
    />
  </svg>
);

/**
 * Standardized self-study visual legend automatically derived for TikZ
 * equilibrium-curve and coordinate-plot diagrams. Clarifies axes, curves,
 * equilibrium/intersection points, and shaded regions without pill clutter.
 */
export const TikzAutoLegend: React.FC<TikzAutoLegendProps> = ({
  diagramId,
  density = "compact",
}) => {
  const legend = useMemo(() => generateTikzDiagramLegend(diagramId), [diagramId]);
  if (!legend) return null;

  const isRelaxed = density === "relaxed";

  return (
    <div
      aria-label="Diagram visual legend"
      className={`border-t border-stone-200/80 dark:border-slate-800 ${
        isRelaxed ? "pt-4 space-y-3.5" : "pt-3 space-y-2.5"
      }`}
    >
      {/* Standardized Section Header */}
      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        <span>Diagram Reading Key</span>
        <span className="font-mono tabular-nums text-[10.5px] text-slate-400 dark:text-slate-500">
          {legend.axes.length > 0 ? `${legend.axes.length} ${legend.axes.length === 1 ? "axis" : "axes"}` : ""}
          {legend.intersections.length > 0
            ? ` · ${legend.intersections.length} ${legend.intersections.length === 1 ? "key point" : "key points"}`
            : ""}
          {legend.regions.length > 0
            ? ` · ${legend.regions.length} ${legend.regions.length === 1 ? "region" : "regions"}`
            : ""}
        </span>
      </div>

      {/* 1. Axes Row */}
      {legend.axes.length > 0 && (
        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
            Axes
          </div>
          <div
            className={`grid gap-x-4 gap-y-1 ${
              legend.axes.length > 1 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {legend.axes.map((axis, idx) => (
              <div key={idx} className="flex items-start gap-2 text-[12px] leading-snug">
                <AxisGlyph orientation={axis.orientation} />
                <span className="text-slate-700 dark:text-slate-300">
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                    {axis.symbol}
                  </span>
                  <span className="text-slate-400 dark:text-slate-500 mx-1">·</span>
                  {axis.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Curves & Key Lines */}
      {legend.curves.length > 0 && (
        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
            Curves &amp; Reference Lines
          </div>
          <ul className="space-y-1">
            {legend.curves.map((curve, idx) => (
              <li key={idx} className="flex items-start gap-2 text-[12px] leading-snug">
                <LineGlyph tone={curve.tone} dashed={curve.dashed} />
                <span className="text-slate-700 dark:text-slate-300">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    {curve.label}
                  </strong>
                  <span className="text-slate-400 dark:text-slate-500 mx-1">—</span>
                  {curve.meaning}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 3. Intersection & Equilibrium Points */}
      {legend.intersections.length > 0 && (
        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
            Intersections &amp; Equilibrium Points
          </div>
          <ul className="space-y-1">
            {legend.intersections.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2 text-[12px] leading-snug">
                <DotGlyph tone={pt.tone} />
                <span className="text-slate-700 dark:text-slate-300">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    {pt.label}
                  </strong>
                  <span className="text-slate-400 dark:text-slate-500 mx-1">—</span>
                  {pt.meaning}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 4. Shaded Regions */}
      {legend.regions.length > 0 && (
        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
            Shaded Regions
          </div>
          <ul className="space-y-1">
            {legend.regions.map((reg, idx) => (
              <li key={idx} className="flex items-start gap-2 text-[12px] leading-snug">
                <RegionGlyph fillTone={reg.fillTone} strokeTone={reg.strokeTone} />
                <span className="text-slate-700 dark:text-slate-300">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    {reg.label}
                  </strong>
                  <span className="text-slate-400 dark:text-slate-500 mx-1">—</span>
                  {reg.meaning}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
