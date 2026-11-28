import React, { useEffect, useMemo, useRef, useState } from "react";
import * as d3 from "d3";
import { useReducedMotion } from "motion/react";

export type CurriculumProgressFilter = "all" | "completed" | "remaining";

type SliceId = "completed" | "remaining";

interface SliceDatum {
  id: SliceId;
  label: string;
  value: number;
}

interface StoredArcState {
  startAngle: number;
  endAngle: number;
  padAngle: number;
  outerRadius: number;
}

interface CurriculumProgressPieChartProps {
  completedCount: number;
  totalCount: number;
  activeFilter?: CurriculumProgressFilter;
  onSelectFilter?: (filter: CurriculumProgressFilter) => void;
}

const SVG_SIZE = 108;
const CENTER = SVG_SIZE / 2;
const INNER_RADIUS = 29;
const OUTER_RADIUS = 45;
const HOVER_OUTER_RADIUS = 48;
const ACTIVE_OUTER_RADIUS = 50;

export const CurriculumProgressPieChart: React.FC<CurriculumProgressPieChartProps> = ({
  completedCount,
  totalCount,
  activeFilter = "all",
  onSelectFilter,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const groupRef = useRef<SVGGElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);
  const prevPctRef = useRef<number>(0);
  const prevStateRef = useRef<Record<SliceId, StoredArcState>>({
    completed: { startAngle: 0, endAngle: 0, padAngle: 0, outerRadius: OUTER_RADIUS },
    remaining: { startAngle: 0, endAngle: Math.PI * 2, padAngle: 0, outerRadius: OUTER_RADIUS },
  });
  const [hoveredSlice, setHoveredSlice] = useState<SliceId | null>(null);

  const isInteractive = typeof onSelectFilter === "function";

  const handleToggleSlice = (sliceId: SliceId) => {
    if (!onSelectFilter) return;
    onSelectFilter(activeFilter === sliceId ? "all" : sliceId);
  };

  // Keep D3 event handlers fresh without tearing down SVG elements
  const toggleSliceRef = useRef(handleToggleSlice);
  toggleSliceRef.current = handleToggleSlice;

  const safeTotal = Math.max(1, totalCount);
  const clampedCompleted = Math.max(0, Math.min(completedCount, safeTotal));
  const remainingCount = Math.max(0, safeTotal - clampedCompleted);
  const completedPct = Math.round((clampedCompleted / safeTotal) * 100);
  const remainingPct = 100 - completedPct;

  const pieData = useMemo<d3.PieArcDatum<SliceDatum>[]>(() => {
    const dataset: SliceDatum[] = [
      { id: "completed", label: "Completed", value: clampedCompleted },
      { id: "remaining", label: "Remaining", value: remainingCount },
    ];
    const hasSplit = clampedCompleted > 0 && remainingCount > 0;
    const pieGen = d3
      .pie<SliceDatum>()
      .sort(null)
      .padAngle(hasSplit ? 0.04 : 0)
      .value((d) => d.value);
    return pieGen(dataset);
  }, [clampedCompleted, remainingCount]);

  // Animate D3 arc sweeps, padAngle separation, radial pop-out on hover/select, and bind click/keyboard interactions
  useEffect(() => {
    const groupEl = groupRef.current;
    if (!groupEl) return;

    const svgGroup = d3.select(groupEl);
    const hasSplit = clampedCompleted > 0 && remainingCount > 0;
    const cornerR = hasSplit ? 3 : 0;

    const arcGenerator = d3
      .arc<StoredArcState>()
      .innerRadius(INNER_RADIUS)
      .outerRadius((d) => d.outerRadius)
      .cornerRadius(cornerR);

    const paths = svgGroup
      .selectAll<SVGPathElement, d3.PieArcDatum<SliceDatum>>("path.d3-progress-slice")
      .data<d3.PieArcDatum<SliceDatum>>(pieData, (d) => d.data.id);

    const enterPaths = paths
      .enter()
      .append("path")
      .attr("tabindex", 0)
      .on("mouseenter", (_event, d) => setHoveredSlice(d.data.id))
      .on("mouseleave", () => setHoveredSlice(null))
      .on("focus", (_event, d) => setHoveredSlice(d.data.id))
      .on("blur", () => setHoveredSlice(null));

    const merged = enterPaths.merge(paths);

    merged
      .attr("class", (d) => {
        const isSelected = activeFilter === d.data.id;
        const fillClass =
          d.data.id === "completed"
            ? "fill-emerald-700 dark:fill-emerald-400"
            : "fill-stone-300/95 dark:fill-slate-700";
        const strokeClass = isSelected
          ? d.data.id === "completed"
            ? "stroke-emerald-950/35 dark:stroke-emerald-200/80"
            : "stroke-slate-700/45 dark:stroke-slate-300/75"
          : "stroke-transparent";
        return `d3-progress-slice ${isInteractive ? "cursor-pointer" : "cursor-default"} transition-opacity duration-150 focus:outline-none focus-visible:stroke-blue-700 dark:focus-visible:stroke-blue-400 ${fillClass} ${strokeClass}`;
      })
      .attr("stroke-width", (d) => (activeFilter === d.data.id ? 1.5 : 0))
      .attr("role", isInteractive ? "button" : "img")
      .attr("aria-pressed", (d) =>
        isInteractive ? String(activeFilter === d.data.id) : null
      )
      .attr("aria-label", (d) => {
        const pct = d.data.id === "completed" ? completedPct : remainingPct;
        const base = `${d.data.label}: ${d.data.value} of ${safeTotal} modules (${pct}%)`;
        if (!isInteractive) return base;
        return activeFilter === d.data.id
          ? `${base}. Active filter — click to show all modules.`
          : `${base}. Click to filter curriculum to ${d.data.label.toLowerCase()} modules.`;
      })
      .attr("opacity", (d) => {
        if (activeFilter !== "all") {
          return activeFilter === d.data.id || hoveredSlice === d.data.id ? 1 : 0.4;
        }
        return hoveredSlice && hoveredSlice !== d.data.id ? 0.6 : 1;
      })
      .on("click", (event: MouseEvent, d) => {
        if (!isInteractive) return;
        event.stopPropagation();
        toggleSliceRef.current(d.data.id);
      })
      .on("keydown", (event: KeyboardEvent, d) => {
        if (!isInteractive) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleSliceRef.current(d.data.id);
        }
      });

    merged.each(function (datum) {
      const id = datum.data.id;
      const isSelected = activeFilter === id;
      const targetRadius = isSelected
        ? ACTIVE_OUTER_RADIUS
        : hoveredSlice === id
          ? HOVER_OUTER_RADIUS
          : OUTER_RADIUS;

      const targetState: StoredArcState = {
        startAngle: datum.startAngle,
        endAngle: datum.endAngle,
        padAngle: datum.padAngle,
        outerRadius: targetRadius,
      };
      const prevState = prevStateRef.current[id] ?? targetState;
      const anglesChanged =
        Math.abs(prevState.startAngle - targetState.startAngle) > 0.001 ||
        Math.abs(prevState.endAngle - targetState.endAngle) > 0.001;

      const duration = prefersReducedMotion ? 0 : anglesChanged ? 540 : 200;
      const sel = d3.select<SVGPathElement, d3.PieArcDatum<SliceDatum>>(this);

      if (duration === 0) {
        sel.attr("d", arcGenerator(targetState) ?? "");
        prevStateRef.current[id] = targetState;
      } else {
        sel
          .transition(`arc-sweep-${id}`)
          .duration(duration)
          .ease(d3.easeCubicOut)
          .attrTween("d", () => {
            const interp = d3.interpolate(prevState, targetState);
            return (t: number) => {
              const current = interp(t);
              prevStateRef.current[id] = current;
              return arcGenerator(current) ?? "";
            };
          });
      }
    });

    paths.exit().remove();
  }, [
    pieData,
    clampedCompleted,
    remainingCount,
    completedPct,
    remainingPct,
    safeTotal,
    hoveredSlice,
    activeFilter,
    isInteractive,
    prefersReducedMotion,
  ]);

  const focusedSlice: SliceId | null =
    hoveredSlice ?? (activeFilter !== "all" ? activeFilter : null);
  const activePct = focusedSlice === "remaining" ? remainingPct : completedPct;
  const activeCaption =
    focusedSlice === "remaining"
      ? "Remaining"
      : focusedSlice === "completed"
        ? "Completed"
        : clampedCompleted >= safeTotal
          ? "Complete"
          : "Completed";

  // Smoothly tween the center percentage readout in sync with D3 arc updates
  useEffect(() => {
    const textEl = pctTextRef.current;
    if (!textEl) return;

    const fromPct = prevPctRef.current;
    if (prefersReducedMotion || fromPct === activePct) {
      textEl.textContent = `${activePct}%`;
      prevPctRef.current = activePct;
      return;
    }

    const interp = d3.interpolateNumber(fromPct, activePct);
    const sel = d3.select(textEl);
    sel
      .transition("pct-count")
      .duration(420)
      .ease(d3.easeCubicOut)
      .tween("text", () => (t: number) => {
        const val = Math.round(interp(t));
        prevPctRef.current = val;
        textEl.textContent = `${val}%`;
      });
  }, [activePct, prefersReducedMotion]);

  return (
    <div
      className="flex items-center gap-3.5 shrink-0"
      aria-label={`Curriculum completion pie chart: ${completedPct}% completed, ${remainingPct}% remaining`}
    >
      {/* Compact Interactive D3 Animated Donut / Pie SVG */}
      <div className="relative w-[100px] h-[100px] shrink-0">
        <svg
          viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
          role="group"
          aria-label={`Curriculum completion chart: ${clampedCompleted} of ${safeTotal} modules completed (${completedPct}%), ${remainingCount} remaining (${remainingPct}%)`}
          className="w-full h-full block overflow-visible"
        >
          {/* Subtle inner guide ring */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={INNER_RADIUS - 2}
            fill="none"
            className="stroke-stone-200/80 dark:stroke-slate-800/90"
            strokeWidth="1"
          />
          <g ref={groupRef} transform={`translate(${CENTER}, ${CENTER})`} />
        </svg>

        {/* Live Animated Center Percentage Readout */}
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <span
            ref={pctTextRef}
            className={`font-mono tabular-nums text-[17px] font-bold leading-none transition-colors duration-150 ${
              focusedSlice === "remaining"
                ? "text-slate-800 dark:text-slate-200"
                : clampedCompleted > 0 || focusedSlice === "completed"
                  ? "text-emerald-800 dark:text-emerald-300"
                  : "text-slate-900 dark:text-slate-100"
            }`}
          >
            {activePct}%
          </span>
          <span className="text-[9.5px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 leading-none">
            {activeCaption}
          </span>
        </div>
      </div>

      {/* Dual-Coded Interactive Breakdown & Filter Legend */}
      <div className="space-y-1 text-xs min-w-[152px]">
        <button
          type="button"
          disabled={!isInteractive}
          aria-pressed={isInteractive ? activeFilter === "completed" : undefined}
          onClick={() => handleToggleSlice("completed")}
          onMouseEnter={() => setHoveredSlice("completed")}
          onMouseLeave={() => setHoveredSlice(null)}
          className={`w-full flex items-center justify-between gap-2.5 rounded-md px-2 py-1 -mx-1 border transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
            isInteractive ? "cursor-pointer" : "cursor-default"
          } ${
            activeFilter === "completed"
              ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300/90 dark:border-emerald-700/80"
              : hoveredSlice === "completed"
                ? "bg-emerald-50/70 dark:bg-emerald-950/35 border-transparent"
                : "border-transparent hover:bg-stone-100/80 dark:hover:bg-slate-800/60"
          }`}
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
            <span
              className="w-2 h-2 rounded-[2px] bg-emerald-700 dark:bg-emerald-400 shrink-0"
              aria-hidden="true"
            />
            Completed
          </span>
          <span className="font-mono tabular-nums font-semibold text-emerald-800 dark:text-emerald-300">
            {clampedCompleted} ({completedPct}%)
          </span>
        </button>

        <button
          type="button"
          disabled={!isInteractive}
          aria-pressed={isInteractive ? activeFilter === "remaining" : undefined}
          onClick={() => handleToggleSlice("remaining")}
          onMouseEnter={() => setHoveredSlice("remaining")}
          onMouseLeave={() => setHoveredSlice(null)}
          className={`w-full flex items-center justify-between gap-2.5 rounded-md px-2 py-1 -mx-1 border transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
            isInteractive ? "cursor-pointer" : "cursor-default"
          } ${
            activeFilter === "remaining"
              ? "bg-stone-200/85 dark:bg-slate-800 border-stone-300 dark:border-slate-600"
              : hoveredSlice === "remaining"
                ? "bg-stone-200/55 dark:bg-slate-800/60 border-transparent"
                : "border-transparent hover:bg-stone-100/80 dark:hover:bg-slate-800/60"
          }`}
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-400">
            <span
              className="w-2 h-2 rounded-[2px] bg-stone-300 dark:bg-slate-600 shrink-0"
              aria-hidden="true"
            />
            Remaining
          </span>
          <span className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-300">
            {remainingCount} ({remainingPct}%)
          </span>
        </button>

        {isInteractive && (
          <div className="flex items-center justify-between gap-2 pt-0.5 px-1 text-[11px] leading-tight">
            {activeFilter !== "all" ? (
              <>
                <span className="text-slate-600 dark:text-slate-400 font-medium">
                  Showing {activeFilter === "completed" ? "completed" : "remaining"}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectFilter?.("all")}
                  className="text-blue-800 dark:text-blue-400 hover:underline font-semibold cursor-pointer whitespace-nowrap"
                >
                  Clear
                </button>
              </>
            ) : (
              <span className="text-slate-500 dark:text-slate-400">
                Click a segment to filter
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
