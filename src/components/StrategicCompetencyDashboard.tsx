import React, { useMemo, useState } from "react";
import type {
  ModuleCompetencyScore,
  RadarAxisMetric,
  StrategicRadarProfile,
} from "../data/competencyBadges";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";

interface StrategicCompetencyDashboardProps {
  profile: StrategicRadarProfile;
  onTriggerAction: (action: { type: "week" | "quiz" | "exam"; weekId?: number }) => void;
}

type RadarMode = "domains" | "modules";

interface RadarPlotPoint {
  id: string;
  axisLabel: string;
  fullLabel: string;
  scorePct: number;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  textAnchor: "start" | "middle" | "end";
  weekId: number;
  metaText: string;
  detailText: string;
}

const CX = 130;
const CY = 104;
const RADIUS = 62;
const GRID_LEVELS = [0.25, 0.5, 0.75, 1];

function polarPoint(angleRad: number, r: number): { x: number; y: number } {
  return {
    x: CX + r * Math.cos(angleRad),
    y: CY + r * Math.sin(angleRad),
  };
}

function polygonPointsAttr(count: number, scale: number): string {
  const pts: string[] = [];
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / count;
    const { x, y } = polarPoint(angle, RADIUS * scale);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export const StrategicCompetencyDashboard: React.FC<StrategicCompetencyDashboardProps> = ({
  profile,
  onTriggerAction,
}) => {
  const [mode, setMode] = useState<RadarMode>("domains");
  const [activePointId, setActivePointId] = useState<string | null>(null);

  const plotPoints = useMemo<RadarPlotPoint[]>(() => {
    if (mode === "domains") {
      const count = profile.domainAxes.length;
      return profile.domainAxes.map((axis: RadarAxisMetric, i: number) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / count;
        // Render a minimal 6% floor radius when 0% so the polygon remains cleanly visible at the center
        const visualRatio = axis.scorePct > 0 ? Math.max(0.12, axis.scorePct / 100) : 0.06;
        const pt = polarPoint(angle, RADIUS * visualRatio);
        const labelDist = RADIUS + 18;
        const lbl = polarPoint(angle, labelDist);
        const cos = Math.cos(angle);
        const textAnchor: "start" | "middle" | "end" =
          Math.abs(cos) < 0.25 ? "middle" : cos > 0 ? "start" : "end";

        const weekTag = axis.weekIds.map((w) => formatClassShort(w)).join(", ");
        const quizTag =
          axis.quizTotal > 0 ? ` · Quiz ${axis.quizCorrect}/${axis.quizTotal}` : "";

        return {
          id: axis.id,
          axisLabel: axis.shortLabel,
          fullLabel: axis.label,
          scorePct: axis.scorePct,
          x: pt.x,
          y: pt.y,
          labelX: lbl.x,
          labelY: lbl.y + (Math.sin(angle) > 0.6 ? 4 : Math.sin(angle) < -0.6 ? -2 : 2),
          textAnchor,
          weekId: axis.recommendedWeekId,
          metaText: `${weekTag} (${axis.completedModules}/${axis.totalModules} done)${quizTag}`,
          detailText: axis.summary,
        };
      });
    }

    const count = profile.moduleScores.length;
    return profile.moduleScores.map((mod: ModuleCompetencyScore, i: number) => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / count;
      const visualRatio = mod.scorePct > 0 ? Math.max(0.12, mod.scorePct / 100) : 0.06;
      const pt = polarPoint(angle, RADIUS * visualRatio);
      const lbl = polarPoint(angle, RADIUS + 15);
      const cos = Math.cos(angle);
      const textAnchor: "start" | "middle" | "end" =
        Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end";

      const quizTag =
        mod.quizTotal > 0 ? ` · Quiz ${mod.quizCorrect}/${mod.quizTotal}` : " · Setup module";

      return {
        id: `week-${mod.weekId}`,
        axisLabel: mod.shortLabel,
        fullLabel: `${formatClassLabel(mod.weekId)}: ${mod.title}`,
        scorePct: mod.scorePct,
        x: pt.x,
        y: pt.y,
        labelX: lbl.x,
        labelY: lbl.y + 3,
        textAnchor,
        weekId: mod.weekId,
        metaText: `${mod.completed ? "Module completed" : "Module pending"}${quizTag}`,
        detailText: mod.title,
      };
    });
  }, [mode, profile]);

  const activePoint =
    plotPoints.find((p) => p.id === activePointId) ?? null;

  const dataPolygonPoints = plotPoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  const axisCount = plotPoints.length;

  return (
    <div className="pt-2.5 mt-1 border-t border-stone-200/85 dark:border-slate-800 space-y-2">
      {/* Header + 6 Domains / 12 Modules Toggle */}
      <div className="flex items-center justify-between gap-1.5 text-[11px]">
        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
          Competency Dashboard
        </span>
        <div
          className="inline-flex items-center rounded-md border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0] dark:bg-slate-950/60 p-0.5 text-[9.5px] shrink-0"
          role="group"
          aria-label="Radar chart granularity"
        >
          <button
            type="button"
            onClick={() => {
              setMode("domains");
              setActivePointId(null);
            }}
            className={`px-1.5 py-0.5 rounded-xs font-medium transition-colors cursor-pointer ${
              mode === "domains"
                ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-stone-200/80 dark:border-slate-700"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-transparent"
            }`}
          >
            6 Areas
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("modules");
              setActivePointId(null);
            }}
            className={`px-1.5 py-0.5 rounded-xs font-medium transition-colors cursor-pointer ${
              mode === "modules"
                ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-stone-200/80 dark:border-slate-700"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-transparent"
            }`}
          >
            12 Cls
          </button>
        </div>
      </div>

      {/* Interactive SVG Radar Chart */}
      <div className="rounded-lg bg-[#F7F5F0]/80 dark:bg-slate-950/55 border border-stone-200/80 dark:border-slate-800 px-1 py-1.5">
        <svg
          viewBox="0 0 260 208"
          className="w-full h-auto overflow-visible select-none"
          role="img"
          aria-label={`Strategic Competency radar chart showing ${profile.overallScorePct}% overall mastery across all 12 modules`}
        >
          {/* Concentric Grid Polygons */}
          {GRID_LEVELS.map((lvl) => (
            <polygon
              key={lvl}
              points={polygonPointsAttr(axisCount, lvl)}
              fill={lvl === 1 ? "currentColor" : "none"}
              fillOpacity={lvl === 1 ? 0.025 : 0}
              stroke="currentColor"
              strokeWidth={lvl === 1 ? 1 : 0.75}
              strokeDasharray={lvl === 1 ? undefined : "2 2"}
              className="text-stone-300 dark:text-slate-700"
            />
          ))}

          {/* Radial Spokes */}
          {plotPoints.map((_, i) => {
            const angle = -Math.PI / 2 + (i * 2 * Math.PI) / axisCount;
            const edge = polarPoint(angle, RADIUS);
            return (
              <line
                key={`spoke-${i}`}
                x1={CX}
                y1={CY}
                x2={edge.x}
                y2={edge.y}
                stroke="currentColor"
                strokeWidth={0.75}
                className="text-stone-200 dark:text-slate-800"
              />
            );
          })}

          {/* Student Performance Polygon */}
          <polygon
            points={dataPolygonPoints}
            className="text-blue-700 dark:text-blue-400 transition-all duration-300"
            fill="currentColor"
            fillOpacity={0.2}
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinejoin="round"
          />

          {/* Center Score Reference */}
          <text
            x={CX}
            y={CY + 3.5}
            textAnchor="middle"
            className="fill-slate-500 dark:fill-slate-400 font-mono text-[9px] font-semibold"
          >
            {profile.overallScorePct}%
          </text>

          {/* Interactive Vertex Nodes & Axis Labels */}
          {plotPoints.map((pt) => {
            const isSelected = activePointId === pt.id;
            return (
              <g
                key={pt.id}
                onMouseEnter={() => setActivePointId(pt.id)}
                onClick={() => setActivePointId((prev) => (prev === pt.id ? null : pt.id))}
                className="cursor-pointer group"
              >
                {/* Invisible generous hit target for crisp hover & click */}
                <circle cx={pt.x} cy={pt.y} r={10} fill="transparent" />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 4.5 : pt.scorePct > 0 ? 3.2 : 2.3}
                  className={`transition-all duration-200 ${
                    isSelected
                      ? "fill-blue-700 dark:fill-blue-300 stroke-white dark:stroke-slate-900"
                      : pt.scorePct >= 75
                      ? "fill-emerald-600 dark:fill-emerald-400 stroke-white dark:stroke-slate-900"
                      : pt.scorePct > 0
                      ? "fill-blue-700 dark:fill-blue-400 stroke-white dark:stroke-slate-900"
                      : "fill-slate-400 dark:fill-slate-600 stroke-white dark:stroke-slate-900"
                  }`}
                  strokeWidth={1.2}
                />
                <text
                  x={pt.labelX}
                  y={pt.labelY}
                  textAnchor={pt.textAnchor}
                  className={`transition-colors ${
                    mode === "modules" ? "font-mono text-[8.5px]" : "font-sans text-[9.25px]"
                  } ${
                    isSelected
                      ? "fill-blue-800 dark:fill-blue-300 font-bold"
                      : "fill-slate-600 dark:fill-slate-400 font-medium group-hover:fill-slate-900 dark:group-hover:fill-slate-100"
                  }`}
                >
                  {pt.axisLabel}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Active Axis Inspector or Concise Strength/Focus Readout */}
        <div className="px-2 pt-1.5 pb-1 border-t border-stone-200/80 dark:border-slate-800 text-[10.5px]">
          {activePoint ? (
            <div className="space-y-1 animate-fadeIn">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {activePoint.fullLabel}
                </span>
                <span
                  className={`font-mono tabular-nums font-bold shrink-0 ${
                    activePoint.scorePct >= 75
                      ? "text-emerald-700 dark:text-emerald-400"
                      : activePoint.scorePct > 0
                      ? "text-blue-700 dark:text-blue-400"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {activePoint.scorePct}%
                </span>
              </div>
              <div className="font-mono tabular-nums text-[10px] text-slate-500 dark:text-slate-400">
                {activePoint.metaText}
              </div>
              <button
                type="button"
                onClick={() => onTriggerAction({ type: "week", weekId: activePoint.weekId })}
                className="text-[10.5px] font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Open {formatClassLabel(activePoint.weekId)} →
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 text-[10px] text-slate-500 dark:text-slate-400">
              <span className="truncate">
                {profile.strongestDomain ? (
                  <>
                    Top:{" "}
                    <strong className="text-slate-800 dark:text-slate-200 font-semibold">
                      {profile.strongestDomain.shortLabel}
                    </strong>{" "}
                    <span className="font-mono tabular-nums">
                      ({profile.strongestDomain.scorePct}%)
                    </span>
                  </>
                ) : (
                  "Hover any radar axis to inspect"
                )}
              </span>
              {profile.focusDomain && (
                <button
                  type="button"
                  onClick={() =>
                    onTriggerAction({
                      type: "week",
                      weekId: profile.focusDomain!.recommendedWeekId,
                    })
                  }
                  className="font-semibold text-blue-700 dark:text-blue-400 hover:underline shrink-0 cursor-pointer"
                  title={`Next focus area: ${profile.focusDomain.label}`}
                >
                  Focus: {formatClassShort(profile.focusDomain.recommendedWeekId)} →
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 12-Module Mastery Micro-Strip (C1–C12) */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
          <span>All 12 Modules (C1–C12)</span>
          <span className="font-mono tabular-nums">
            {profile.moduleScores.filter((m) => m.scorePct > 0).length}/12 active
          </span>
        </div>
        <div
          className="grid grid-cols-12 gap-1 items-end h-5"
          role="group"
          aria-label="Mastery bars for Classes 1 through 12"
        >
          {profile.moduleScores.map((mod) => {
            const barHeight = Math.max(20, mod.scorePct);
            const isHighlighted = activePointId === `week-${mod.weekId}`;
            return (
              <button
                key={mod.weekId}
                type="button"
                onClick={() => onTriggerAction({ type: "week", weekId: mod.weekId })}
                onMouseEnter={() => {
                  if (mode === "modules") setActivePointId(`week-${mod.weekId}`);
                  else setActivePointId(mod.domainId);
                }}
                aria-label={`${formatClassLabel(mod.weekId)} ${mod.title}: ${mod.scorePct}% mastery`}
                title={`${formatClassShort(mod.weekId)} · ${mod.title} (${mod.scorePct}%)`}
                className="h-full flex items-end cursor-pointer group focus:outline-none"
              >
                <span
                  style={{ height: `${barHeight}%` }}
                  className={`w-full rounded-[2px] transition-all duration-200 ${
                    mod.scorePct >= 75
                      ? "bg-emerald-600 dark:bg-emerald-400"
                      : mod.scorePct > 0
                      ? "bg-blue-800 dark:bg-blue-400"
                      : "bg-stone-200 dark:bg-slate-800 group-hover:bg-stone-300 dark:group-hover:bg-slate-700"
                  } ${isHighlighted ? "ring-1 ring-slate-900 dark:ring-slate-100" : ""}`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
