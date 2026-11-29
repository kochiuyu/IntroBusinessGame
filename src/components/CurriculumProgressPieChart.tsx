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

interface TooltipState {
  sliceId: SliceId;
  x: number;
  y: number;
}

interface CurriculumProgressPieChartProps {
  completedCount: number;
  totalCount: number;
  activeFilter?: CurriculumProgressFilter;
  onSelectFilter?: (filter: CurriculumProgressFilter) => void;
}

const SVG_SIZE = 112;
const CENTER = SVG_SIZE / 2;
const INNER_RADIUS = 29;
const OUTER_RADIUS = 45;
const HOVER_OUTER_RADIUS = 48.5;
const ACTIVE_OUTER_RADIUS = 50.5;
const HALO_INNER_RADIUS = 46;
const HALO_OUTER_RADIUS = 53.5;

export const CurriculumProgressPieChart: React.FC<CurriculumProgressPieChartProps> = ({
  completedCount,
  totalCount,
  activeFilter = "all",
  onSelectFilter,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const chartBoxRef = useRef<HTMLDivElement | null>(null);
  const haloGroupRef = useRef<SVGGElement | null>(null);
  const groupRef = useRef<SVGGElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);
  const prevPctRef = useRef<number>(0);
  const prevStateRef = useRef<Record<SliceId, StoredArcState>>({
    completed: { startAngle: 0, endAngle: 0, padAngle: 0, outerRadius: OUTER_RADIUS },
    remaining: { startAngle: 0, endAngle: Math.PI * 2, padAngle: 0, outerRadius: OUTER_RADIUS },
  });
  const [hoveredSlice, setHoveredSlice] = useState<SliceId | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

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

  // Compute chart-local anchor coordinates from a D3 arc centroid (for keyboard focus & legend hover)
  const getCentroidPosition = (datum: d3.PieArcDatum<SliceDatum>): { x: number; y: number } => {
    const centroidArc = d3
      .arc<d3.PieArcDatum<SliceDatum>>()
      .innerRadius(INNER_RADIUS)
      .outerRadius(OUTER_RADIUS);
    const [cx, cy] = centroidArc.centroid(datum);
    const box = chartBoxRef.current;
    const scale = box ? box.clientWidth / SVG_SIZE : 1;
    const safeCx = Number.isFinite(cx) ? cx : 0;
    const safeCy = Number.isFinite(cy) ? cy : -OUTER_RADIUS * 0.7;
    return {
      x: (CENTER + safeCx) * scale,
      y: (CENTER + safeCy) * scale,
    };
  };

  // Animate D3 arc sweeps, subtle highlight halo on active/hovered segment, and bind hover/click/keyboard tooltip interactions
  useEffect(() => {
    const groupEl = groupRef.current;
    const haloGroupEl = haloGroupRef.current;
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
      .attr("tabindex", 0);

    const merged = enterPaths.merge(paths);

    merged
      .attr("class", (d) => {
        const isSelected = activeFilter === d.data.id;
        const isHovered = hoveredSlice === d.data.id;
        const fillClass =
          d.data.id === "completed"
            ? isSelected || isHovered
              ? "fill-emerald-600 dark:fill-emerald-300"
              : "fill-emerald-700 dark:fill-emerald-400"
            : isSelected || isHovered
              ? "fill-stone-400/90 dark:fill-slate-600"
              : "fill-stone-300/95 dark:fill-slate-700";
        const strokeClass = isSelected
          ? d.data.id === "completed"
            ? "stroke-emerald-950/35 dark:stroke-emerald-100/80"
            : "stroke-slate-700/50 dark:stroke-slate-200/75"
          : isHovered
            ? "stroke-white/80 dark:stroke-slate-950/80"
            : "stroke-transparent";
        return `d3-progress-slice ${isInteractive ? "cursor-pointer" : "cursor-default"} transition-[fill,opacity] duration-150 focus:outline-none focus-visible:stroke-blue-700 dark:focus-visible:stroke-blue-400 ${fillClass} ${strokeClass}`;
      })
      .attr("stroke-width", (d) =>
        activeFilter === d.data.id ? 1.5 : hoveredSlice === d.data.id ? 1 : 0
      )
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
        return hoveredSlice && hoveredSlice !== d.data.id ? 0.58 : 1;
      })
      .on("mouseenter", (event: MouseEvent, d) => {
        setHoveredSlice(d.data.id);
        const box = chartBoxRef.current;
        if (box) {
          const [px, py] = d3.pointer(event, box);
          setTooltip({ sliceId: d.data.id, x: px, y: py });
        } else {
          const pos = getCentroidPosition(d);
          setTooltip({ sliceId: d.data.id, x: pos.x, y: pos.y });
        }
      })
      .on("mousemove", (event: MouseEvent, d) => {
        const box = chartBoxRef.current;
        if (!box) return;
        const [px, py] = d3.pointer(event, box);
        setTooltip({ sliceId: d.data.id, x: px, y: py });
      })
      .on("mouseleave", () => {
        setHoveredSlice(null);
        setTooltip(null);
      })
      .on("focus", (_event: FocusEvent, d) => {
        setHoveredSlice(d.data.id);
        const pos = getCentroidPosition(d);
        setTooltip({ sliceId: d.data.id, x: pos.x, y: pos.y });
      })
      .on("blur", () => {
        setHoveredSlice(null);
        setTooltip(null);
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

    const activeTimers: d3.Timer[] = [];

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
        // Set initial frame immediately so paths always have valid geometry before rAF ticks
        sel.attr("d", arcGenerator(prevState) ?? "");
        const interp = d3.interpolate(prevState, targetState);
        const timer = d3.timer((elapsed) => {
          const rawT = Math.min(1, elapsed / duration);
          const easedT = d3.easeCubicOut(rawT);
          const current = interp(easedT);
          prevStateRef.current[id] = current;
          sel.attr("d", arcGenerator(current) ?? "");
          if (rawT >= 1) {
            timer.stop();
          }
        });
        activeTimers.push(timer);
      }
    });

    paths.exit().remove();

    // Subtle outer highlight halo behind the hovered or active-filtered segment
    if (haloGroupEl) {
      const highlightId: SliceId | null =
        hoveredSlice ?? (activeFilter !== "all" ? activeFilter : null);
      const highlightDatum = highlightId
        ? pieData.find((d) => d.data.id === highlightId && d.value > 0) ?? null
        : null;

      const haloArc = d3
        .arc<d3.PieArcDatum<SliceDatum>>()
        .innerRadius(HALO_INNER_RADIUS)
        .outerRadius(HALO_OUTER_RADIUS)
        .cornerRadius(hasSplit ? 3.5 : 0);

      const haloPaths = d3
        .select(haloGroupEl)
        .selectAll<SVGPathElement, d3.PieArcDatum<SliceDatum>>("path.d3-active-halo")
        .data<d3.PieArcDatum<SliceDatum>>(
          highlightDatum ? [highlightDatum] : [],
          (d) => d.data.id
        );

      const haloEnter = haloPaths
        .enter()
        .append("path")
        .attr("class", "d3-active-halo pointer-events-none")
        .attr("opacity", 0);

      const haloMerged = haloEnter.merge(haloPaths);
      haloMerged
        .attr("class", (d) =>
          `d3-active-halo pointer-events-none ${
            d.data.id === "completed"
              ? "fill-emerald-500/22 dark:fill-emerald-400/22"
              : "fill-slate-400/22 dark:fill-slate-400/20"
          }`
        )
        .attr("d", (d) => haloArc(d) ?? "");

      const exitingHalos = haloPaths.exit<d3.PieArcDatum<SliceDatum>>();

      if (prefersReducedMotion) {
        haloMerged.attr("opacity", 1);
        exitingHalos.remove();
      } else {
        haloMerged.each(function () {
          const el = this;
          const startOpacity = Number(el.getAttribute("opacity") ?? 0);
          const safeStart = Number.isFinite(startOpacity) ? startOpacity : 0;
          const interpOpacity = d3.interpolateNumber(safeStart, 1);
          const timer = d3.timer((elapsed) => {
            const rawT = Math.min(1, elapsed / 180);
            el.setAttribute("opacity", String(interpOpacity(d3.easeCubicOut(rawT))));
            if (rawT >= 1) {
              timer.stop();
            }
          });
          activeTimers.push(timer);
        });

        const exitingNodes: SVGPathElement[] = [];
        exitingHalos.each(function () {
          const el = this;
          exitingNodes.push(el);
          const startOpacity = Number(el.getAttribute("opacity") ?? 1);
          const safeStart = Number.isFinite(startOpacity) ? startOpacity : 1;
          const interpOpacity = d3.interpolateNumber(safeStart, 0);
          const timer = d3.timer((elapsed) => {
            const rawT = Math.min(1, elapsed / 150);
            el.setAttribute("opacity", String(interpOpacity(rawT)));
            if (rawT >= 1) {
              timer.stop();
              el.remove();
            }
          });
          activeTimers.push(timer);
        });

        return () => {
          for (const timer of activeTimers) {
            timer.stop();
          }
          for (const el of exitingNodes) {
            el.remove();
          }
        };
      }
    }

    return () => {
      for (const timer of activeTimers) {
        timer.stop();
      }
    };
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
    const timer = d3.timer((elapsed) => {
      const rawT = Math.min(1, elapsed / 420);
      const val = Math.round(interp(d3.easeCubicOut(rawT)));
      prevPctRef.current = val;
      textEl.textContent = `${val}%`;
      if (rawT >= 1) {
        timer.stop();
      }
    });

    return () => {
      timer.stop();
    };
  }, [activePct, prefersReducedMotion]);

  const handleLegendHover = (sliceId: SliceId | null) => {
    setHoveredSlice(sliceId);
    if (!sliceId) {
      setTooltip(null);
      return;
    }
    const datum = pieData.find((d) => d.data.id === sliceId);
    if (datum) {
      const pos = getCentroidPosition(datum);
      setTooltip({ sliceId, x: pos.x, y: pos.y });
    }
  };

  const tooltipCount = tooltip
    ? tooltip.sliceId === "completed"
      ? clampedCompleted
      : remainingCount
    : 0;
  const tooltipPct = tooltip
    ? tooltip.sliceId === "completed"
      ? completedPct
      : remainingPct
    : 0;

  return (
    <div
      className="flex items-center gap-3.5 shrink-0"
      aria-label={`Curriculum completion pie chart: ${completedPct}% completed, ${remainingPct}% remaining`}
    >
      {/* Compact Interactive D3 Animated Donut / Pie SVG + Floating Tooltip */}
      <div ref={chartBoxRef} className="relative w-[104px] h-[104px] shrink-0">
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
          {/* Subtle D3 active/hover highlight halo layer */}
          <g ref={haloGroupRef} transform={`translate(${CENTER}, ${CENTER})`} />
          {/* Primary D3 interactive pie slices */}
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

        {/* D3 Pointer / Centroid Anchored Floating Tooltip */}
        {tooltip && (
          <div
            role="tooltip"
            style={{
              left: `${Math.max(10, Math.min(94, tooltip.x))}px`,
              top: `${Math.max(4, tooltip.y - 12)}px`,
            }}
            className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-stone-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-2.5 py-1.5 shadow-md backdrop-blur-xs"
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-950 dark:text-slate-50">
              <span
                className={`w-2 h-2 rounded-[2px] shrink-0 ${
                  tooltip.sliceId === "completed"
                    ? "bg-emerald-700 dark:bg-emerald-400"
                    : "bg-stone-400 dark:bg-slate-500"
                }`}
                aria-hidden="true"
              />
              <span>
                {tooltip.sliceId === "completed" ? "Completed Modules" : "Remaining Curriculum"}
              </span>
            </div>
            <div className="mt-0.5 flex items-baseline justify-between gap-3 font-mono tabular-nums text-[11px]">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {tooltipCount} of {safeTotal} modules
              </span>
              <span
                className={
                  tooltip.sliceId === "completed"
                    ? "font-bold text-emerald-800 dark:text-emerald-300"
                    : "font-semibold text-slate-600 dark:text-slate-400"
                }
              >
                {tooltipPct}%
              </span>
            </div>
            {isInteractive && (
              <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                {activeFilter === tooltip.sliceId
                  ? "Active filter · Click to show all"
                  : `Click to filter ${tooltip.sliceId}`}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Dual-Coded Interactive Breakdown & Filter Legend */}
      <div className="space-y-1 text-xs min-w-[152px]">
        <button
          type="button"
          disabled={!isInteractive}
          aria-pressed={isInteractive ? activeFilter === "completed" : undefined}
          onClick={() => handleToggleSlice("completed")}
          onMouseEnter={() => handleLegendHover("completed")}
          onMouseLeave={() => handleLegendHover(null)}
          onFocus={() => handleLegendHover("completed")}
          onBlur={() => handleLegendHover(null)}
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
          onMouseEnter={() => handleLegendHover("remaining")}
          onMouseLeave={() => handleLegendHover(null)}
          onFocus={() => handleLegendHover("remaining")}
          onBlur={() => handleLegendHover(null)}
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
                Hover for counts · Click to filter
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
