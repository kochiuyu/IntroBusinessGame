import React from "react";

export interface MatrixVisualSpec {
  kind: "matrix";
  title: string;
  caption?: string;
  rowPlayer: string;
  colPlayer: string;
  rows: string[];
  cols: string[];
  cells: Array<Array<[string, string]>>;
}

export interface TreeBranchChild {
  action: string;
  payoff: [string, string];
  note?: string;
}

export interface TreeBranch {
  action: string;
  payoff?: [string, string];
  nextPlayer?: string;
  children?: [TreeBranchChild, TreeBranchChild];
}

export interface TreeVisualSpec {
  kind: "tree";
  title: string;
  caption?: string;
  rootPlayer: string;
  p1Label: string;
  p2Label: string;
  branches: [TreeBranch, TreeBranch];
}

export interface CurveSeries {
  label: string;
  points: Array<[number, number]>; // normalized 0..100 for x, 0..100 for y
  tone: "primary" | "secondary" | "accent";
  dashed?: boolean;
}

export interface CurveMarker {
  x: number; // 0..100
  y: number; // 0..100
  label: string;
  align?: "left" | "right" | "top";
}

export interface CurveVisualSpec {
  kind: "curve";
  title: string;
  caption?: string;
  xAxisLabel: string;
  yAxisLabel: string;
  series: CurveSeries[];
  thresholdX?: { x: number; label: string };
  thresholdY?: { y: number; label: string };
  markers?: CurveMarker[];
}

export interface AuctionVisualSpec {
  kind: "auction";
  title: string;
  caption?: string;
  mode: "scale" | "compare";
  // For "scale": ordered markers along a horizontal value/bid line
  axisLabel?: string;
  scalePoints?: Array<{
    pos: number; // 0..100
    label: string;
    sublabel?: string;
    tone?: "primary" | "muted" | "accent" | "danger";
  }>;
  highlightBand?: { from: number; to: number; label: string };
  // For "compare": two parallel mechanism lanes
  lanes?: [
    { heading: string; rule: string; detail: string; arrow?: "up" | "down" | "sealed" },
    { heading: string; rule: string; detail: string; arrow?: "up" | "down" | "sealed" },
  ];
  formulaNote?: string;
}

export interface BargainingVisualSpec {
  kind: "bargaining";
  title: string;
  caption?: string;
  totalLabel: string;
  segments: Array<{
    label: string;
    valueLabel: string;
    pct: number; // sum to 100
    tone: "primary" | "secondary" | "neutral" | "accent";
  }>;
  rounds?: Array<{ label: string; value: string }>;
  formulaNote?: string;
}

export interface SignalingVisualSpec {
  kind: "signaling";
  title: string;
  caption?: string;
  originLabel: string;
  types: [
    {
      name: string;
      share: string;
      actionLabel: string;
      outcome: string;
      tone: "emerald" | "primary" | "amber" | "rose";
    },
    {
      name: string;
      share: string;
      actionLabel: string;
      outcome: string;
      tone: "emerald" | "primary" | "amber" | "rose";
    },
  ];
  verdictNote?: string;
}

export type QuizVisualSpec =
  | MatrixVisualSpec
  | TreeVisualSpec
  | CurveVisualSpec
  | AuctionVisualSpec
  | BargainingVisualSpec
  | SignalingVisualSpec;

interface QuizVisualDiagramProps {
  spec: QuizVisualSpec;
}

export const QuizVisualDiagram: React.FC<QuizVisualDiagramProps> = ({ spec }) => {
  return (
    <figure className="bg-[#FAF8F4] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <span className="font-serif text-[13.5px] font-semibold text-slate-950 dark:text-slate-100">
          {spec.title}
        </span>
        {spec.caption && (
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {spec.caption}
          </span>
        )}
      </figcaption>

      {/* 1. NORMAL-FORM PAYOFF MATRIX */}
      {spec.kind === "matrix" && (
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="flex items-center justify-between gap-3 text-[11px] mb-2">
              <span className="font-semibold text-blue-800 dark:text-blue-400">
                Row: {spec.rowPlayer}
              </span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Column: {spec.colPlayer}
              </span>
            </div>
            <table className="w-full border-collapse text-xs font-mono tabular-nums">
              <thead>
                <tr>
                  <th className="p-2.5 text-left font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400 border border-stone-200/90 dark:border-slate-800 bg-[#F4F1EA]/70 dark:bg-slate-900/80">
                    {spec.rowPlayer} \ {spec.colPlayer}
                  </th>
                  {spec.cols.map((col, cIdx) => (
                    <th
                      key={cIdx}
                      className="p-2.5 text-center font-sans text-xs font-semibold text-slate-800 dark:text-slate-200 border border-stone-200/90 dark:border-slate-800 bg-[#F4F1EA]/70 dark:bg-slate-900/80"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {spec.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    <th className="p-2.5 text-left font-sans text-xs font-semibold text-blue-900 dark:text-blue-300 border border-stone-200/90 dark:border-slate-800 bg-[#F4F1EA]/50 dark:bg-slate-900/50 whitespace-nowrap">
                      {row}
                    </th>
                    {spec.cells[rIdx]?.map(([p1, p2], cIdx) => (
                      <td
                        key={cIdx}
                        className="p-3 text-center border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 whitespace-nowrap"
                      >
                        <span className="font-semibold text-blue-800 dark:text-blue-400">
                          {p1}
                        </span>
                        <span className="text-slate-400 dark:text-slate-600 mx-1">,</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {p2}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
              Payoffs shown as{" "}
              <span className="font-mono">
                (<span className="text-blue-800 dark:text-blue-400 font-semibold">{spec.rowPlayer}</span>,{" "}
                <span className="text-slate-800 dark:text-slate-200 font-semibold">{spec.colPlayer}</span>)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 2. EXTENSIVE-FORM SEQUENTIAL GAME TREE */}
      {spec.kind === "tree" && (
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 460 198"
            role="img"
            aria-label={`${spec.title}: Sequential game tree starting with ${spec.rootPlayer}`}
            className="w-full h-auto min-w-[340px]"
          >
            {/* Legend */}
            <text
              x="12"
              y="16"
              fontSize="10"
              fontFamily="Plus Jakarta Sans, sans-serif"
              className="fill-slate-500 dark:fill-slate-400"
            >
              Payoffs: ({spec.p1Label}, {spec.p2Label})
            </text>

            {/* Root Node */}
            <circle
              cx="56"
              cy="106"
              r="14"
              className="fill-blue-800 dark:fill-blue-500"
            />
            <text
              x="56"
              y="110"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              className="fill-white"
            >
              P1
            </text>
            <text
              x="56"
              y="135"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
              className="fill-blue-900 dark:fill-blue-300"
            >
              {spec.rootPlayer}
            </text>

            {/* Two Primary Branches */}
            {spec.branches.map((branch, idx) => {
              const isTop = idx === 0;
              const midX = 212;
              const midY = isTop ? 58 : 154;

              return (
                <g key={idx}>
                  <line
                    x1="70"
                    y1={isTop ? 99 : 113}
                    x2={midX - 14}
                    y2={midY}
                    strokeWidth="1.8"
                    className="stroke-slate-400 dark:stroke-slate-600"
                  />
                  <text
                    x="136"
                    y={isTop ? 67 : 154}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-slate-800 dark:fill-slate-200"
                  >
                    {branch.action}
                  </text>

                  {branch.children ? (
                    <g>
                      <circle
                        cx={midX}
                        cy={midY}
                        r="13"
                        className="fill-slate-800 dark:fill-slate-200"
                      />
                      <text
                        x={midX}
                        y={midY + 3.5}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        className="fill-white dark:fill-slate-950"
                      >
                        P2
                      </text>
                      {branch.nextPlayer && (
                        <text
                          x={midX}
                          y={isTop ? midY - 19 : midY + 26}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="600"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          className="fill-slate-600 dark:fill-slate-400"
                        >
                          {branch.nextPlayer}
                        </text>
                      )}

                      {branch.children.map((child, cIdx) => {
                        const leafY = isTop
                          ? cIdx === 0
                            ? 34
                            : 84
                          : cIdx === 0
                            ? 128
                            : 178;
                        return (
                          <g key={cIdx}>
                            <line
                              x1={midX + 13}
                              y1={midY}
                              x2="348"
                              y2={leafY}
                              strokeWidth="1.6"
                              className="stroke-slate-400 dark:stroke-slate-600"
                            />
                            <text
                              x="284"
                              y={cIdx === 0 ? leafY + 2 : leafY + 12}
                              textAnchor="middle"
                              fontSize="10"
                              fontWeight="500"
                              fontFamily="Plus Jakarta Sans, sans-serif"
                              className="fill-slate-700 dark:fill-slate-300"
                            >
                              {child.action}
                            </text>
                            <circle
                              cx="352"
                              cy={leafY}
                              r="3.5"
                              className="fill-blue-800 dark:fill-blue-400"
                            />
                            <text
                              x="362"
                              y={leafY + 4}
                              fontSize="10.5"
                              fontWeight="700"
                              fontFamily="JetBrains Mono, monospace"
                              className="fill-slate-950 dark:fill-slate-100"
                            >
                              ({child.payoff[0]}, {child.payoff[1]})
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  ) : (
                    <g>
                      <circle
                        cx={midX}
                        cy={midY}
                        r="4"
                        className="fill-slate-500 dark:fill-slate-400"
                      />
                      {branch.payoff && (
                        <text
                          x={midX + 12}
                          y={midY + 4}
                          fontSize="11"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                          className="fill-slate-950 dark:fill-slate-100"
                        >
                          ({branch.payoff[0]}, {branch.payoff[1]})
                        </text>
                      )}
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* 3. ANALYTICAL COORDINATE CURVE PLOT */}
      {spec.kind === "curve" && (
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 440 206"
            role="img"
            aria-label={`${spec.title}: Graph plotting ${spec.yAxisLabel} versus ${spec.xAxisLabel}`}
            className="w-full h-auto min-w-[320px]"
          >
            {/* Plot Area: x in [58, 398] (w=340), y in [22, 162] (h=140) */}
            <line
              x1="58"
              y1="22"
              x2="58"
              y2="162"
              strokeWidth="1.5"
              className="stroke-slate-400 dark:stroke-slate-600"
            />
            <line
              x1="58"
              y1="162"
              x2="404"
              y2="162"
              strokeWidth="1.5"
              className="stroke-slate-400 dark:stroke-slate-600"
            />

            {/* Light Grid Guides */}
            {[25, 50, 75].map((pct) => {
              const gx = 58 + (pct / 100) * 340;
              const gy = 162 - (pct / 100) * 140;
              return (
                <g key={pct}>
                  <line
                    x1="58"
                    y1={gy}
                    x2="398"
                    y2={gy}
                    strokeWidth="1"
                    strokeDasharray="3 4"
                    className="stroke-stone-200 dark:stroke-slate-800"
                  />
                  <line
                    x1={gx}
                    y1="22"
                    x2={gx}
                    y2="162"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                    className="stroke-stone-200 dark:stroke-slate-800"
                  />
                </g>
              );
            })}

            {/* Axis Titles */}
            <text
              x="228"
              y="186"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
              className="fill-slate-600 dark:fill-slate-400"
            >
              {spec.xAxisLabel}
            </text>
            <text
              x="18"
              y="92"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
              transform="rotate(-90 18 92)"
              className="fill-slate-600 dark:fill-slate-400"
            >
              {spec.yAxisLabel}
            </text>

            {/* Optional Threshold Lines */}
            {spec.thresholdX && (() => {
              const tx = 58 + (spec.thresholdX.x / 100) * 340;
              return (
                <g>
                  <line
                    x1={tx}
                    y1="22"
                    x2={tx}
                    y2="162"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    className="stroke-amber-600 dark:stroke-amber-400"
                  />
                  <text
                    x={tx + 5}
                    y="34"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    className="fill-amber-700 dark:fill-amber-400"
                  >
                    {spec.thresholdX.label}
                  </text>
                </g>
              );
            })()}

            {spec.thresholdY && (() => {
              const ty = 162 - (spec.thresholdY.y / 100) * 140;
              return (
                <g>
                  <line
                    x1="58"
                    y1={ty}
                    x2="398"
                    y2={ty}
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    className="stroke-amber-600 dark:stroke-amber-400"
                  />
                  <text
                    x="394"
                    y={ty - 5}
                    textAnchor="end"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    className="fill-amber-700 dark:fill-amber-400"
                  >
                    {spec.thresholdY.label}
                  </text>
                </g>
              );
            })()}

            {/* Series Curves */}
            {spec.series.map((s, sIdx) => {
              const pathD = s.points
                .map(([px, py], i) => {
                  const sx = 58 + (px / 100) * 340;
                  const sy = 162 - (py / 100) * 140;
                  return `${i === 0 ? "M" : "L"} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
                })
                .join(" ");
              const strokeCls =
                s.tone === "primary"
                  ? "stroke-blue-800 dark:stroke-blue-400"
                  : s.tone === "accent"
                    ? "stroke-emerald-700 dark:stroke-emerald-400"
                    : "stroke-slate-700 dark:stroke-slate-300";

              return (
                <path
                  key={sIdx}
                  d={pathD}
                  fill="none"
                  strokeWidth="2.4"
                  strokeDasharray={s.dashed ? "5 4" : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={strokeCls}
                />
              );
            })}

            {/* Highlighted Markers */}
            {spec.markers?.map((m, mIdx) => {
              const mx = 58 + (m.x / 100) * 340;
              const my = 162 - (m.y / 100) * 140;
              const anchor = m.align === "right" ? "end" : m.align === "top" ? "middle" : "start";
              const dx = m.align === "right" ? -8 : m.align === "top" ? 0 : 8;
              const dy = m.align === "top" ? -10 : 4;
              return (
                <g key={mIdx}>
                  <circle
                    cx={mx}
                    cy={my}
                    r="4.5"
                    className="fill-blue-800 dark:fill-blue-400 stroke-white dark:stroke-slate-950"
                    strokeWidth="2"
                  />
                  <text
                    x={mx + dx}
                    y={my + dy}
                    textAnchor={anchor}
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    className="fill-slate-950 dark:fill-slate-100"
                  >
                    {m.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Clean Unboxed Series Legend */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] pt-1">
            {spec.series.map((s, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                <span
                  aria-hidden="true"
                  className={`inline-block w-4 h-0.5 ${
                    s.tone === "primary"
                      ? "bg-blue-800 dark:bg-blue-400"
                      : s.tone === "accent"
                        ? "bg-emerald-700 dark:bg-emerald-400"
                        : "bg-slate-700 dark:bg-slate-300"
                  }`}
                />
                {s.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 4. AUCTION & MECHANISM FLOW */}
      {spec.kind === "auction" && (
        <div className="space-y-3">
          {spec.mode === "scale" && spec.scalePoints && (
            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 440 116"
                role="img"
                aria-label={`${spec.title}: Auction valuation and bid axis`}
                className="w-full h-auto min-w-[320px]"
              >
                {/* Baseline Axis */}
                <line
                  x1="34"
                  y1="56"
                  x2="406"
                  y2="56"
                  strokeWidth="2"
                  className="stroke-stone-300 dark:stroke-slate-700"
                />

                {/* Optional Shading / Risk Band */}
                {spec.highlightBand && (() => {
                  const x1 = 34 + (spec.highlightBand.from / 100) * 372;
                  const x2 = 34 + (spec.highlightBand.to / 100) * 372;
                  return (
                    <g>
                      <rect
                        x={Math.min(x1, x2)}
                        y="46"
                        width={Math.abs(x2 - x1)}
                        height="20"
                        rx="4"
                        className="fill-blue-600/15 dark:fill-blue-400/20 stroke-blue-700/40 dark:stroke-blue-400/40"
                        strokeWidth="1"
                      />
                      <text
                        x={(x1 + x2) / 2}
                        y="36"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        className="fill-blue-900 dark:fill-blue-300"
                      >
                        {spec.highlightBand.label}
                      </text>
                    </g>
                  );
                })()}

                {/* Ordered Value / Bid Markers */}
                {spec.scalePoints.map((pt, idx) => {
                  const px = 34 + (pt.pos / 100) * 372;
                  const fillCls =
                    pt.tone === "primary"
                      ? "fill-blue-800 dark:fill-blue-400"
                      : pt.tone === "accent"
                        ? "fill-emerald-700 dark:fill-emerald-400"
                        : pt.tone === "danger"
                          ? "fill-rose-700 dark:fill-rose-400"
                          : "fill-slate-600 dark:fill-slate-400";
                  return (
                    <g key={idx}>
                      <circle
                        cx={px}
                        cy="56"
                        r="5.5"
                        className={`${fillCls} stroke-white dark:stroke-slate-950`}
                        strokeWidth="2"
                      />
                      <text
                        x={px}
                        y="80"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        className="fill-slate-950 dark:fill-slate-100"
                      >
                        {pt.label}
                      </text>
                      {pt.sublabel && (
                        <text
                          x={px}
                          y="95"
                          textAnchor="middle"
                          fontSize="9"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          className="fill-slate-500 dark:fill-slate-400"
                        >
                          {pt.sublabel}
                        </text>
                      )}
                    </g>
                  );
                })}

                {spec.axisLabel && (
                  <text
                    x="220"
                    y="112"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-slate-500 dark:fill-slate-400"
                  >
                    {spec.axisLabel}
                  </text>
                )}
              </svg>
            </div>
          )}

          {spec.mode === "compare" && spec.lanes && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {spec.lanes.map((lane, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-950 dark:text-slate-100">
                      {lane.heading}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-blue-800 dark:text-blue-400">
                      {lane.arrow === "up"
                        ? "↑ Ascending"
                        : lane.arrow === "down"
                          ? "↓ Descending"
                          : "Sealed"}
                    </span>
                  </div>
                  <div className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {lane.rule}
                  </div>
                  <p className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lane.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          {spec.formulaNote && (
            <div className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300 pt-2 border-t border-stone-200/80 dark:border-slate-800">
              {spec.formulaNote}
            </div>
          )}
        </div>
      )}

      {/* 5. BARGAINING SURPLUS & TIMELINE */}
      {spec.kind === "bargaining" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">
              Cooperative Pie / Surplus Decomposition
            </span>
            <span className="font-mono tabular-nums font-semibold text-slate-950 dark:text-slate-100">
              {spec.totalLabel}
            </span>
          </div>

          {/* Proportional Surplus Bar */}
          <div
            role="img"
            aria-label={`${spec.title}: ${spec.segments.map((s) => `${s.label} ${s.valueLabel}`).join(", ")}`}
            className="w-full h-9 rounded-lg overflow-hidden flex border border-stone-200/90 dark:border-slate-800"
          >
            {spec.segments.map((seg, idx) => {
              const toneCls =
                seg.tone === "primary"
                  ? "bg-blue-800 dark:bg-blue-500 text-white"
                  : seg.tone === "accent"
                    ? "bg-emerald-700 dark:bg-emerald-500 text-white"
                    : seg.tone === "secondary"
                      ? "bg-slate-700 dark:bg-slate-300 text-white dark:text-slate-950"
                      : "bg-[#EAE5DC] dark:bg-slate-800 text-slate-900 dark:text-slate-200";
              return (
                <div
                  key={idx}
                  style={{ width: `${seg.pct}%` }}
                  className={`${toneCls} flex items-center justify-center px-2 text-[11px] font-mono tabular-nums font-semibold truncate border-r last:border-r-0 border-white/20 dark:border-slate-950/30`}
                >
                  {seg.valueLabel}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px]">
            {spec.segments.map((seg, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                <span
                  aria-hidden="true"
                  className={`w-2.5 h-2.5 rounded-xs ${
                    seg.tone === "primary"
                      ? "bg-blue-800 dark:bg-blue-500"
                      : seg.tone === "accent"
                        ? "bg-emerald-700 dark:bg-emerald-500"
                        : seg.tone === "secondary"
                          ? "bg-slate-700 dark:bg-slate-300"
                          : "bg-[#EAE5DC] dark:bg-slate-800 border border-stone-300 dark:border-slate-700"
                  }`}
                />
                <span>
                  {seg.label}: <strong className="font-mono text-slate-800 dark:text-slate-200">{seg.valueLabel}</strong>
                </span>
              </span>
            ))}
          </div>

          {spec.rounds && spec.rounds.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-stone-200/80 dark:border-slate-800">
              {spec.rounds.map((r, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-xs"
                >
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{r.label}</div>
                  <div className="font-mono tabular-nums font-semibold text-slate-950 dark:text-slate-100 mt-0.5">
                    {r.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {spec.formulaNote && (
            <div className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300 pt-2 border-t border-stone-200/80 dark:border-slate-800">
              {spec.formulaNote}
            </div>
          )}
        </div>
      )}

      {/* 6. ASYMMETRIC INFORMATION & SIGNALING FLOW */}
      {spec.kind === "signaling" && (
        <div className="space-y-3">
          <div className="text-[11.5px] font-medium text-slate-600 dark:text-slate-400">
            {spec.originLabel}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {spec.types.map((t, idx) => {
              const accentText =
                t.tone === "emerald"
                  ? "text-emerald-700 dark:text-emerald-400"
                  : t.tone === "primary"
                    ? "text-blue-800 dark:text-blue-400"
                    : t.tone === "rose"
                      ? "text-rose-700 dark:text-rose-400"
                      : "text-amber-700 dark:text-amber-400";
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className={`font-semibold ${accentText}`}>{t.name}</span>
                    <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                      {t.share}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-slate-900 dark:text-slate-100">
                    {t.actionLabel}
                  </div>
                  <div className="text-[11.5px] font-mono tabular-nums text-slate-600 dark:text-slate-400">
                    → {t.outcome}
                  </div>
                </div>
              );
            })}
          </div>
          {spec.verdictNote && (
            <div className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300 pt-2 border-t border-stone-200/80 dark:border-slate-800">
              {spec.verdictNote}
            </div>
          )}
        </div>
      )}
    </figure>
  );
};
