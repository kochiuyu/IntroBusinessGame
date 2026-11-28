import React from "react";

/* ============================================================================
 * WEEK 6: REPEATED GAME DISCOUNTED PAYOFF CROSSOVER CURVE
 * ============================================================================ */

interface RepeatedGamePayoffChartProps {
  R: number;
  T: number;
  P: number;
  effectiveDelta: number;
  deltaStarGrim: number;
  deltaStarTFT: number;
}

export const RepeatedGamePayoffChart: React.FC<RepeatedGamePayoffChartProps> = ({
  R,
  T,
  P,
  effectiveDelta,
  deltaStarGrim,
}) => {
  const minD = 0.1;
  const maxD = 0.9;
  const clampD = (d: number) => Math.min(maxD, Math.max(minD, d));
  const samples = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.78, 0.85, 0.9];

  const coopVal = (d: number) => R / Math.max(0.08, 1 - d);
  const defectVal = (d: number) => T + (d * P) / Math.max(0.08, 1 - d);

  const allVals = samples.flatMap((d) => [coopVal(d), defectVal(d)]);
  const minY = Math.min(0, ...allVals);
  const maxY = Math.max(10, ...allVals) * 1.08;

  const xMap = (d: number) => 56 + ((clampD(d) - minD) / (maxD - minD)) * 490;
  const yMap = (v: number) =>
    176 - ((Math.min(maxY, Math.max(minY, v)) - minY) / Math.max(1, maxY - minY)) * 144;

  const coopPath = samples
    .map((d, idx) => `${idx === 0 ? "M" : "L"} ${xMap(d).toFixed(1)} ${yMap(coopVal(d)).toFixed(1)}`)
    .join(" ");
  const defectPath = samples
    .map((d, idx) => `${idx === 0 ? "M" : "L"} ${xMap(d).toFixed(1)} ${yMap(defectVal(d)).toFixed(1)}`)
    .join(" ");

  const curD = clampD(effectiveDelta);
  const curX = xMap(curD);
  const starValid = deltaStarGrim >= minD && deltaStarGrim <= maxD;
  const starX = xMap(deltaStarGrim);
  const isCoopSustainable = effectiveDelta >= deltaStarGrim;

  return (
    <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Present-Value Payoff Crossover: Cooperate Forever vs. One-Shot Deviation
        </span>
        <span
          className={`font-mono tabular-nums font-semibold ${
            isCoopSustainable
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-rose-700 dark:text-rose-400"
          }`}
        >
          δ = {effectiveDelta.toFixed(2)} {isCoopSustainable ? "≥" : "<"} δ* ={" "}
          {Number.isFinite(deltaStarGrim) ? deltaStarGrim.toFixed(2) : "—"}
        </span>
      </div>

      <svg
        viewBox="0 0 580 212"
        role="img"
        aria-label={`Discounted payoff curves showing cooperation versus defection across patience levels with critical threshold ${deltaStarGrim.toFixed(2)}`}
        className="w-full h-auto block"
      >
        {/* Self-Enforcing Cooperation Zone */}
        {starValid && (
          <rect
            x={starX}
            y="26"
            width={546 - starX}
            height="150"
            className="fill-emerald-500/8 dark:fill-emerald-400/10"
          />
        )}

        {/* Horizontal Gridlines */}
        {[0.25, 0.5, 0.75, 1].map((frac) => {
          const val = minY + frac * (maxY - minY);
          const y = yMap(val);
          return (
            <g key={frac}>
              <line
                x1="56"
                y1={y}
                x2="546"
                y2={y}
                className="stroke-stone-200 dark:stroke-slate-800"
                strokeWidth="1"
              />
              <text
                x="48"
                y={y + 3.5}
                textAnchor="end"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                className="fill-stone-500 dark:fill-slate-500"
              >
                {val.toFixed(0)}
              </text>
            </g>
          );
        })}

        {/* Axes */}
        <line x1="56" y1="176" x2="552" y2="176" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
        <line x1="56" y1="24" x2="56" y2="176" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />

        {/* Critical Threshold Line */}
        {starValid && (
          <>
            <line
              x1={starX}
              y1="26"
              x2={starX}
              y2="176"
              className="stroke-amber-600 dark:stroke-amber-400"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
            <text
              x={Math.min(480, starX + 6)}
              y="38"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              className="fill-amber-700 dark:fill-amber-400"
            >
              δ* = {deltaStarGrim.toFixed(2)}
            </text>
          </>
        )}

        {/* Curves */}
        <path
          d={coopPath}
          fill="none"
          className="stroke-emerald-700 dark:stroke-emerald-400"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d={defectPath}
          fill="none"
          className="stroke-rose-600 dark:stroke-rose-400"
          strokeWidth="2.2"
          strokeDasharray="5 3"
          strokeLinecap="round"
        />

        {/* Current Patience Marker */}
        <line
          x1={curX}
          y1="26"
          x2={curX}
          y2="176"
          className="stroke-blue-800/60 dark:stroke-blue-400/65"
          strokeWidth="1.4"
        />
        <circle
          cx={curX}
          cy={yMap(coopVal(curD))}
          r="5"
          className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950"
          strokeWidth="1.8"
        />
        <circle
          cx={curX}
          cy={yMap(defectVal(curD))}
          r="4.5"
          className="fill-rose-600 dark:fill-rose-400 stroke-white dark:stroke-slate-950"
          strokeWidth="1.8"
        />

        {/* Legend & Axis Labels */}
        <text x="456" y="42" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-800 dark:fill-emerald-300">
          Cooperate R/(1−δ)
        </text>
        <text x="444" y="92" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-rose-700 dark:fill-rose-400">
          Defect T + δP/(1−δ)
        </text>
        <text x="56" y="192" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0.10</text>
        <text x="301" y="192" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0.50</text>
        <text x="546" y="192" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0.90</text>
        <text x="301" y="206" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400">
          Effective Discount Factor (δ)
        </text>
      </svg>
    </div>
  );
};

/* ============================================================================
 * WEEK 8: MYERSON RESERVE REVENUE CURVE & GSP SLOT CASCADE
 * ============================================================================ */

interface MyersonReserveCurveChartProps {
  curveData: Array<{ r: number; expectedRevenue: number; saleProbability: number }>;
  selectedReservePrice: number;
  optimalReserve: number;
  buyerMaxVal: number;
}

export const MyersonReserveCurveChart: React.FC<MyersonReserveCurveChartProps> = ({
  curveData,
  selectedReservePrice,
  optimalReserve,
  buyerMaxVal,
}) => {
  if (!curveData || curveData.length === 0) return null;

  const maxRev = Math.max(10, ...curveData.map((d) => d.expectedRevenue)) * 1.12;
  const xMap = (r: number) => 54 + (Math.min(buyerMaxVal, Math.max(0, r)) / Math.max(1, buyerMaxVal)) * 490;
  const yMap = (rev: number) => 172 - (Math.max(0, rev) / maxRev) * 140;

  const pathD = curveData
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${xMap(pt.r).toFixed(1)} ${yMap(pt.expectedRevenue).toFixed(1)}`)
    .join(" ");

  const optPoint =
    curveData.reduce((best, pt) => (pt.expectedRevenue > best.expectedRevenue ? pt : best), curveData[0]);
  const curPoint =
    curveData.reduce(
      (closest, pt) =>
        Math.abs(pt.r - selectedReservePrice) < Math.abs(closest.r - selectedReservePrice)
          ? pt
          : closest,
      curveData[0]
    );

  return (
    <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Myerson Expected Seller Revenue Curve R(r)
        </span>
        <span className="font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
          Optimal r* = ${optimalReserve.toFixed(0)} · Current r = ${selectedReservePrice}
        </span>
      </div>

      <svg
        viewBox="0 0 580 206"
        role="img"
        aria-label={`Expected seller revenue curve peaking at optimal reserve price ${optimalReserve.toFixed(0)}`}
        className="w-full h-auto block"
      >
        <line x1="54" y1="172" x2="550" y2="172" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
        <line x1="54" y1="24" x2="54" y2="172" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />

        {/* Optimal r* Reference Line */}
        <line
          x1={xMap(optimalReserve)}
          y1="28"
          x2={xMap(optimalReserve)}
          y2="172"
          className="stroke-emerald-600/80 dark:stroke-emerald-400/80"
          strokeDasharray="4 3"
          strokeWidth="1.5"
        />
        <text
          x={xMap(optimalReserve)}
          y="22"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          className="fill-emerald-800 dark:fill-emerald-300"
        >
          Peak r* = ${optimalReserve.toFixed(0)}
        </text>

        {/* Revenue Curve */}
        <path
          d={pathD}
          fill="none"
          className="stroke-blue-800 dark:stroke-blue-400"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Optimal Peak Marker */}
        <circle
          cx={xMap(optPoint.r)}
          cy={yMap(optPoint.expectedRevenue)}
          r="5"
          className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950"
          strokeWidth="1.8"
        />

        {/* Current Selected Reserve Marker */}
        <line
          x1={xMap(curPoint.r)}
          y1={yMap(curPoint.expectedRevenue)}
          x2={xMap(curPoint.r)}
          y2="172"
          className="stroke-amber-600/75 dark:stroke-amber-400/75"
          strokeWidth="1.5"
        />
        <circle
          cx={xMap(curPoint.r)}
          cy={yMap(curPoint.expectedRevenue)}
          r="5.5"
          className="fill-amber-600 dark:fill-amber-400 stroke-white dark:stroke-slate-950"
          strokeWidth="2"
        />
        <text
          x={Math.min(486, Math.max(76, xMap(curPoint.r) + 8))}
          y={Math.max(42, yMap(curPoint.expectedRevenue) - 8)}
          fontSize="9.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          className="fill-amber-800 dark:fill-amber-300"
        >
          ${curPoint.expectedRevenue.toFixed(1)}
        </text>

        <text x="54" y="188" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">$0</text>
        <text x="299" y="188" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">${Math.round(buyerMaxVal / 2)}</text>
        <text x="544" y="188" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">${buyerMaxVal}</text>
        <text x="299" y="201" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400">
          Reserve Price (r)
        </text>
      </svg>
    </div>
  );
};

interface GspSlotCascadeChartProps {
  slots: Array<{
    name: string;
    bid: number;
    val: number;
    clicks: number;
    cpc: number;
    profit: number;
  }>;
  maxClicks: number;
}

export const GspSlotCascadeChart: React.FC<GspSlotCascadeChartProps> = ({ slots, maxClicks }) => {
  return (
    <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          GSP Ad Slot Traffic &amp; Margin Cascade
        </span>
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          Price paid = next bidder&apos;s bid
        </span>
      </div>

      <svg
        viewBox="0 0 560 124"
        role="img"
        aria-label="Visual cascade comparing click-through volume, bid, cost-per-click, and profit across GSP search ad slots"
        className="w-full h-auto block"
      >
        {slots.slice(0, 2).map((s, idx) => {
          const y = 16 + idx * 54;
          const barW = Math.max(40, (s.clicks / Math.max(1, maxClicks)) * 280);
          return (
            <g key={`${s.name}-${idx}`}>
              <text x="12" y={y + 16} fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-blue-800 dark:fill-blue-400">
                Slot {idx + 1}
              </text>
              <text x="12" y={y + 32} fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-800 dark:fill-slate-200">
                {s.name}
              </text>
              <rect x="116" y={y + 4} width="280" height="28" rx="6" className="fill-stone-200/80 dark:fill-slate-800" />
              <rect
                x="116"
                y={y + 4}
                width={barW}
                height="28"
                rx="6"
                className={
                  idx === 0
                    ? "fill-blue-800 dark:fill-blue-500"
                    : "fill-emerald-700 dark:fill-emerald-500"
                }
              />
              <text x="126" y={y + 22} fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-white">
                {s.clicks} clicks · CPC ${s.cpc.toFixed(1)}
              </text>
              <text x="410" y={y + 22} fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-slate-900 dark:fill-slate-100">
                Profit: ${s.profit.toFixed(0)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* ============================================================================
 * WEEK 9: NASH BARGAINING PARETO FRONTIER & RUBINSTEIN SHARE CURVE
 * ============================================================================ */

interface NashBargainingFrontierChartProps {
  totalSurplusF: number;
  d1: number;
  d2: number;
  x1: number;
  x2: number;
  hasZopa: boolean;
}

export const NashBargainingFrontierChart: React.FC<NashBargainingFrontierChartProps> = ({
  totalSurplusF,
  d1,
  d2,
  x1,
  x2,
  hasZopa,
}) => {
  const maxAxis = Math.max(totalSurplusF, d1 + d2, 100) * 1.1;
  const xMap = (u1: number) => 58 + (Math.max(0, u1) / maxAxis) * 440;
  const yMap = (u2: number) => 176 - (Math.max(0, u2) / maxAxis) * 144;

  const fTopY = yMap(totalSurplusF);
  const fRightX = xMap(totalSurplusF);
  const threatX = xMap(d1);
  const threatY = yMap(d2);

  return (
    <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Nash Bargaining Pareto Frontier &amp; Threat Point (d₁, d₂)
        </span>
        <span className="font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
          {hasZopa
            ? `Solution: ($${x1.toFixed(1)}, $${x2.toFixed(1)})`
            : "Empty ZOPA (d₁ + d₂ > F)"}
        </span>
      </div>

      <svg
        viewBox="0 0 560 208"
        role="img"
        aria-label={`Nash bargaining utility frontier for total surplus ${totalSurplusF} with threat point ${d1}, ${d2}`}
        className="w-full h-auto block"
      >
        {/* Feasible Payoff Set */}
        <polygon
          points={`58,176 58,${fTopY.toFixed(1)} ${fRightX.toFixed(1)},176`}
          className="fill-blue-500/8 dark:fill-blue-400/10"
        />

        {/* Pareto Frontier Line u1 + u2 = F */}
        <line
          x1="58"
          y1={fTopY}
          x2={fRightX}
          y2="176"
          className="stroke-blue-800 dark:stroke-blue-400"
          strokeWidth="2.4"
        />

        {/* Axes */}
        <line x1="58" y1="176" x2="518" y2="176" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
        <line x1="58" y1="24" x2="58" y2="176" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />

        {/* Individually Rational ZOPA Cone from Threat Point */}
        {hasZopa && (
          <>
            <polygon
              points={`${threatX.toFixed(1)},${threatY.toFixed(1)} ${threatX.toFixed(1)},${yMap(totalSurplusF - d1).toFixed(1)} ${xMap(totalSurplusF - d2).toFixed(1)},${threatY.toFixed(1)}`}
              className="fill-emerald-500/20 dark:fill-emerald-400/20"
            />
            <line
              x1={threatX}
              y1={threatY}
              x2={xMap(x1)}
              y2={yMap(x2)}
              className="stroke-emerald-700 dark:stroke-emerald-400"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <circle
              cx={xMap(x1)}
              cy={yMap(x2)}
              r="6"
              className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950"
              strokeWidth="2"
            />
            <text
              x={Math.min(440, xMap(x1) + 10)}
              y={Math.max(36, yMap(x2) - 6)}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              className="fill-emerald-800 dark:fill-emerald-300"
            >
              Nash ({x1.toFixed(0)}, {x2.toFixed(0)})
            </text>
          </>
        )}

        {/* Threat Point (d1, d2) */}
        <circle
          cx={threatX}
          cy={threatY}
          r="5"
          className={
            hasZopa
              ? "fill-amber-600 dark:fill-amber-400 stroke-white dark:stroke-slate-950"
              : "fill-rose-600 dark:fill-rose-400 stroke-white dark:stroke-slate-950"
          }
          strokeWidth="1.8"
        />
        <text
          x={Math.min(460, threatX + 8)}
          y={Math.min(170, threatY + 14)}
          fontSize="9.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          className={hasZopa ? "fill-amber-800 dark:fill-amber-300" : "fill-rose-700 dark:fill-rose-400"}
        >
          BATNA ({d1}, {d2})
        </text>

        <text x="52" y={fTopY + 3} textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">
          {totalSurplusF}
        </text>
        <text x={fRightX} y="191" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">
          {totalSurplusF}
        </text>
        <text x="288" y="203" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400">
          Player 1 Payoff (u₁) · Pareto Frontier u₁ + u₂ = {totalSurplusF}
        </text>
      </svg>
    </div>
  );
};

interface RubinsteinShareChartProps {
  deltaP1: number;
  deltaP2: number;
  p1SharePct: number;
}

export const RubinsteinShareChart: React.FC<RubinsteinShareChartProps> = ({
  deltaP1,
  deltaP2,
  p1SharePct,
}) => {
  const minD = 0.1;
  const maxD = 0.99;
  const xMap = (d: number) => 56 + ((Math.min(maxD, Math.max(minD, d)) - minD) / (maxD - minD)) * 484;
  const yMap = (pct: number) => 168 - (Math.min(100, Math.max(0, pct)) / 100) * 136;

  const samples = [0.1, 0.25, 0.4, 0.55, 0.7, 0.8, 0.88, 0.94, 0.99];
  const curveD = samples
    .map((d, idx) => {
      const share = ((1 - deltaP2) / Math.max(0.001, 1 - d * deltaP2)) * 100;
      return `${idx === 0 ? "M" : "L"} ${xMap(d).toFixed(1)} ${yMap(share).toFixed(1)}`;
    })
    .join(" ");

  const curX = xMap(deltaP1);
  const curY = yMap(p1SharePct);

  return (
    <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Rubinstein Patience Curve: Player 1 Share vs. δ₁ (holding δ₂ = {deltaP2.toFixed(2)})
        </span>
        <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
          x₁* = {p1SharePct.toFixed(1)}%
        </span>
      </div>

      <svg
        viewBox="0 0 580 198"
        role="img"
        aria-label={`Rubinstein surplus share curve with current Player 1 share ${p1SharePct.toFixed(1)} percent`}
        className="w-full h-auto block"
      >
        <line x1="56" y1={yMap(50)} x2="540" y2={yMap(50)} className="stroke-stone-300 dark:stroke-slate-700" strokeDasharray="4 3" strokeWidth="1.2" />
        <text x="62" y={yMap(50) - 4} fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">50% Equal Split</text>

        <line x1="56" y1="168" x2="546" y2="168" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
        <line x1="56" y1="24" x2="56" y2="168" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />

        <path d={curveD} fill="none" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="2.6" strokeLinecap="round" />

        <line x1={curX} y1={curY} x2={curX} y2="168" className="stroke-emerald-600/70 dark:stroke-emerald-400/70" strokeDasharray="3 3" strokeWidth="1.4" />
        <circle cx={curX} cy={curY} r="5.5" className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950" strokeWidth="2" />
        <text x={Math.min(480, curX + 9)} y={Math.max(38, curY - 7)} fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-300">
          {p1SharePct.toFixed(1)}%
        </text>

        <text x="56" y="184" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0.10</text>
        <text x="298" y="184" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0.55</text>
        <text x="540" y="184" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0.99</text>
        <text x="298" y="195" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400">
          Player 1 Patience (δ₁)
        </text>
      </svg>
    </div>
  );
};

/* ============================================================================
 * WEEK 10: LEMONS UNRAVELING & SIGNALLING SINGLE-CROSSING CHARTS
 * ============================================================================ */

interface LemonsUnravelingChartProps {
  mode: "discrete" | "continuous";
  poolingPrice: number;
  resHigh: number;
  valHigh: number;
  highSurvives: boolean;
  contSteps?: Array<{ round: number; qMax: number; avgPrice: number }>;
}

export const LemonsUnravelingChart: React.FC<LemonsUnravelingChartProps> = ({
  mode,
  poolingPrice,
  resHigh,
  valHigh,
  highSurvives,
  contSteps = [],
}) => {
  if (mode === "continuous" && contSteps.length > 0) {
    const shown = contSteps.slice(0, 7);
    const barW = Math.min(54, 420 / shown.length - 10);
    return (
      <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Iterative Quality Truncation Across Rounds (U[0, 100])
          </span>
          <span className="font-mono text-[11px] text-rose-700 dark:text-rose-400 font-semibold">
            Upper Quality Cutoff q_max
          </span>
        </div>
        <svg viewBox="0 0 560 166" role="img" aria-label="Bar chart showing iterative market unraveling of upper quality cutoff" className="w-full h-auto block">
          <line x1="48" y1="134" x2="532" y2="134" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.2" />
          {shown.map((st, idx) => {
            const x = 66 + idx * (barW + 14);
            const h = Math.max(3, (st.qMax / 100) * 106);
            return (
              <g key={st.round}>
                <rect
                  x={x}
                  y={134 - h}
                  width={barW}
                  height={h}
                  rx="4"
                  className={
                    st.qMax > 50
                      ? "fill-blue-800 dark:fill-blue-500"
                      : "fill-rose-600/85 dark:fill-rose-500/85"
                  }
                />
                <text x={x + barW / 2} y={128 - h} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-slate-800 dark:fill-slate-200">
                  {st.qMax.toFixed(0)}
                </text>
                <text x={x + barW / 2} y="150" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">
                  R{st.round}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  const maxScale = Math.max(valHigh, resHigh, poolingPrice, 1000) * 1.1;
  const xMap = (v: number) => 48 + (Math.max(0, v) / maxScale) * 468;

  return (
    <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Pooling Willingness-to-Pay vs. High-Quality Seller Reservation
        </span>
        <span
          className={`font-mono tabular-nums font-semibold ${
            highSurvives
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-rose-700 dark:text-rose-400"
          }`}
        >
          {highSurvives ? "Pooling Survives (P ≥ r_H)" : "High Quality Exits (P < r_H)"}
        </span>
      </div>

      <svg viewBox="0 0 560 116" role="img" aria-label="Comparison of buyer pooling price against high quality seller reservation threshold" className="w-full h-auto block">
        <rect x="48" y="34" width="468" height="22" rx="6" className="fill-stone-200/80 dark:fill-slate-800" />
        <rect
          x="48"
          y="34"
          width={Math.max(10, xMap(poolingPrice) - 48)}
          height="22"
          rx="6"
          className={
            highSurvives
              ? "fill-emerald-700 dark:fill-emerald-500"
              : "fill-rose-600 dark:fill-rose-500"
          }
        />
        {/* High-Type Reservation Threshold Marker */}
        <line x1={xMap(resHigh)} y1="20" x2={xMap(resHigh)} y2="74" className="stroke-slate-950 dark:stroke-white" strokeWidth="2.2" strokeDasharray="3 2" />
        <text x={xMap(resHigh)} y="14" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-slate-900 dark:fill-slate-100">
          Seller r_H = ${resHigh.toLocaleString()}
        </text>
        <text x={Math.min(480, Math.max(96, xMap(poolingPrice)))} y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className={highSurvives ? "fill-emerald-800 dark:fill-emerald-300" : "fill-rose-700 dark:fill-rose-400"}>
          Buyer Pool Offer = ${Math.round(poolingPrice).toLocaleString()}
        </text>
      </svg>
    </div>
  );
};

interface SignallingSingleCrossingChartProps {
  costHigh: number;
  costLow: number;
  priceGap: number;
  isSeparating: boolean;
}

export const SignallingSingleCrossingChart: React.FC<SignallingSingleCrossingChartProps> = ({
  costHigh,
  costLow,
  priceGap,
  isSeparating,
}) => {
  const maxVal = Math.max(costHigh, costLow, priceGap, 1000) * 1.18;
  const xMap = (v: number) => 116 + (Math.max(0, v) / maxVal) * 400;

  return (
    <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Separating Incentive Compatibility Window (c_H ≤ Δp ≤ c_L)
        </span>
        <span
          className={`font-mono tabular-nums font-semibold ${
            isSeparating
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-amber-700 dark:text-amber-400"
          }`}
        >
          {isSeparating ? "Clean Separation" : "Separation Fails"}
        </span>
      </div>

      <svg viewBox="0 0 560 132" role="img" aria-label="Single crossing signalling cost comparison showing high type cost, price premium, and low type cost" className="w-full h-auto block">
        {/* Shaded Separating Window between c_H and c_L */}
        {costLow > costHigh && (
          <rect
            x={xMap(costHigh)}
            y="18"
            width={xMap(costLow) - xMap(costHigh)}
            height="92"
            className="fill-emerald-500/12 dark:fill-emerald-400/12"
          />
        )}

        {/* High-Type Cost Bar */}
        <text x="106" y="42" textAnchor="end" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-800 dark:fill-emerald-300">
          High Cost (c_H)
        </text>
        <rect x="116" y="28" width={Math.max(8, xMap(costHigh) - 116)} height="20" rx="5" className="fill-emerald-700 dark:fill-emerald-500" />
        <text x={Math.min(520, xMap(costHigh) + 8)} y="42" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-300">
          ${Math.round(costHigh).toLocaleString()}
        </text>

        {/* Low-Type Cost Bar */}
        <text x="106" y="88" textAnchor="end" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-rose-700 dark:fill-rose-400">
          Low Cost (c_L)
        </text>
        <rect x="116" y="74" width={Math.max(8, xMap(costLow) - 116)} height="20" rx="5" className="fill-rose-600 dark:fill-rose-500" />
        <text x={Math.min(520, xMap(costLow) + 8)} y="88" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-rose-700 dark:fill-rose-400">
          ${Math.round(costLow).toLocaleString()}
        </text>

        {/* Vertical Price Premium Line Delta p */}
        <line x1={xMap(priceGap)} y1="14" x2={xMap(priceGap)} y2="112" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="2.2" strokeDasharray="4 2" />
        <text x={xMap(priceGap)} y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-blue-800 dark:fill-blue-400">
          Price Premium Δp = ${Math.round(priceGap).toLocaleString()}
        </text>
      </svg>
    </div>
  );
};
