import React, { useState } from "react";
import type { CaseDossier } from "../data/businessCasesData";

/* ============================================================================
 * PART 1: LIVE REACTIVE SVG DIAGRAMS FOR STRATEGIC MILESTONE CASE STUDIES
 * ============================================================================ */

interface MilestoneLiveDiagramProps {
  caseId: string;
  sliderValue: number;
  selectedOptionId: string | null;
}

export const MilestoneLiveDiagram: React.FC<MilestoneLiveDiagramProps> = ({
  caseId,
  sliderValue,
  selectedOptionId,
}) => {
  /* MILESTONE 01: AeroAsia vs. Pacific Air — Live 2-Stage Entry Deterrence Tree */
  if (caseId === "milestone-entry-equilibrium") {
    const k = sliderValue;
    const netDeter = 42 - k;
    const deterOptimal = netDeter > 24;
    const isPreemptChosen = selectedOptionId === "preempt";
    const isThreatChosen = selectedOptionId === "threat";
    const isAccommChosen = selectedOptionId === "accommodate";

    return (
      <div className="rounded-xl bg-[#F7F5F0]/90 dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            Live Subgame Equilibrium Tree
          </span>
          <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400 font-semibold">
            K = ${k}M · Net Deter = ${netDeter}M
          </span>
        </div>
        <svg
          viewBox="0 0 460 218"
          role="img"
          aria-label={`Interactive entry deterrence game tree with commitment cost ${k} million dollars`}
          className="w-full h-auto block"
        >
          {/* Root Node: AeroAsia Pre-Commitment */}
          {/* Upper Branch: Commit K ($kM) */}
          <path
            d="M 54 112 L 166 56"
            fill="none"
            className={
              isPreemptChosen || deterOptimal
                ? "stroke-emerald-700 dark:stroke-emerald-400"
                : "stroke-stone-400 dark:stroke-slate-600"
            }
            strokeWidth={isPreemptChosen || deterOptimal ? "2.6" : "1.75"}
          />
          {/* Lower Branch: No Commitment (Cheap Talk / Share) */}
          <path
            d="M 54 112 L 166 158"
            fill="none"
            className={
              isThreatChosen || isAccommChosen || !deterOptimal
                ? "stroke-blue-800 dark:stroke-blue-400"
                : "stroke-stone-300 dark:stroke-slate-700"
            }
            strokeWidth={isThreatChosen || isAccommChosen || !deterOptimal ? "2.4" : "1.6"}
          />

          {/* From Commit K -> Pacific Air: Stay Out (SPE when K < 18) vs Enter */}
          <path
            d="M 166 56 L 326 32"
            fill="none"
            className={
              deterOptimal
                ? "stroke-emerald-700 dark:stroke-emerald-400"
                : "stroke-amber-600 dark:stroke-amber-400"
            }
            strokeWidth={deterOptimal ? "2.6" : "1.8"}
          />
          <path
            d="M 166 56 L 326 78"
            fill="none"
            className="stroke-stone-300 dark:stroke-slate-700"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* From No Commit -> Pacific Air Enters -> Accommodate vs Fight */}
          <path
            d="M 166 158 L 266 158"
            fill="none"
            className={
              isThreatChosen || isAccommChosen || !deterOptimal
                ? "stroke-blue-800 dark:stroke-blue-400"
                : "stroke-stone-300 dark:stroke-slate-700"
            }
            strokeWidth="2.2"
          />
          <path
            d="M 266 158 L 348 130"
            fill="none"
            className={
              isAccommChosen || !deterOptimal
                ? "stroke-emerald-700 dark:stroke-emerald-400"
                : "stroke-blue-700/80 dark:stroke-blue-400/80"
            }
            strokeWidth="2.2"
          />
          <path
            d="M 266 158 L 348 186"
            fill="none"
            className={
              isThreatChosen
                ? "stroke-rose-600 dark:stroke-rose-400"
                : "stroke-stone-300 dark:stroke-slate-700"
            }
            strokeWidth={isThreatChosen ? "2.2" : "1.5"}
            strokeDasharray="4 3"
          />

          {/* Pruning Marks on Non-Credible Fight Branch */}
          <line
            x1="300"
            y1="168"
            x2="312"
            y2="180"
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth="1.8"
          />
          <line
            x1="312"
            y1="168"
            x2="300"
            y2="180"
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth="1.8"
          />

          {/* Decision Nodes */}
          <circle
            cx="54"
            cy="112"
            r="15"
            className="fill-blue-800 dark:fill-blue-500 stroke-white dark:stroke-slate-950"
            strokeWidth="2"
          />
          <text
            x="54"
            y="116"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            className="fill-white"
          >
            A1
          </text>

          <circle
            cx="166"
            cy="56"
            r="13"
            className="fill-white dark:fill-slate-900 stroke-emerald-700 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          <text
            x="166"
            y="60"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            className="fill-emerald-800 dark:fill-emerald-300"
          >
            P2
          </text>

          <circle
            cx="166"
            cy="158"
            r="13"
            className="fill-white dark:fill-slate-900 stroke-blue-800 dark:stroke-blue-400"
            strokeWidth="2"
          />
          <text
            x="166"
            y="162"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            className="fill-blue-900 dark:fill-blue-300"
          >
            P2
          </text>

          <circle
            cx="266"
            cy="158"
            r="12"
            className="fill-white dark:fill-slate-900 stroke-stone-400 dark:stroke-slate-600"
            strokeWidth="1.8"
          />
          <text
            x="266"
            y="161.5"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            className="fill-slate-700 dark:fill-slate-300"
          >
            A1
          </text>

          {/* Branch Labels */}
          <text
            x="104"
            y="72"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
            className="fill-emerald-800 dark:fill-emerald-400"
          >
            Commit K=${k}M
          </text>
          <text
            x="102"
            y="150"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="500"
            fontFamily="Plus Jakarta Sans, sans-serif"
            className="fill-slate-600 dark:fill-slate-400"
          >
            No Commit
          </text>
          <text
            x="244"
            y="34"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
            className="fill-emerald-800 dark:fill-emerald-400"
          >
            Stay Out
          </text>
          <text
            x="244"
            y="82"
            textAnchor="middle"
            fontSize="9"
            fontFamily="Plus Jakarta Sans, sans-serif"
            className="fill-stone-500 dark:fill-slate-500"
          >
            Enter (Credible Fight)
          </text>
          <text
            x="216"
            y="150"
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
            className="fill-blue-800 dark:fill-blue-400"
          >
            Enters
          </text>
          <text
            x="308"
            y="133"
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
            className="fill-slate-700 dark:fill-slate-300"
          >
            Share
          </text>
          <text
            x="312"
            y="196"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            className="fill-rose-700 dark:fill-rose-400"
          >
            Bluff Fight
          </text>

          {/* Terminal Payoff Readouts */}
          <rect
            x="332"
            y="18"
            width="116"
            height="26"
            rx="6"
            className={
              deterOptimal
                ? "fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-600 dark:stroke-emerald-500"
                : "fill-amber-50 dark:fill-amber-950/60 stroke-amber-500 dark:stroke-amber-600"
            }
            strokeWidth="1.4"
          />
          <text
            x="390"
            y="34.5"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            className={
              deterOptimal
                ? "fill-emerald-900 dark:fill-emerald-300"
                : "fill-amber-900 dark:fill-amber-300"
            }
          >
            (${netDeter}M, $0) {deterOptimal ? "★" : ""}
          </text>

          <text
            x="334"
            y="81"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
            className="fill-stone-500 dark:fill-slate-500"
          >
            (${20 - k}M, -$6M)
          </text>

          <rect
            x="352"
            y="116"
            width="96"
            height="24"
            rx="6"
            className={
              !deterOptimal
                ? "fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-600 dark:stroke-emerald-500"
                : "fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700"
            }
            strokeWidth="1.3"
          />
          <text
            x="400"
            y="131.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            className={
              !deterOptimal
                ? "fill-emerald-900 dark:fill-emerald-300"
                : "fill-slate-800 dark:fill-slate-200"
            }
          >
            ($24M, $12M){!deterOptimal ? " ★" : ""}
          </text>

          <text
            x="354"
            y="190"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
            className="fill-rose-700 dark:fill-rose-400"
          >
            ($10M, -$6M)
          </text>
        </svg>
      </div>
    );
  }

  /* MILESTONE 02: CloudScale vs. Nimbus — Live NPV(delta) Crossover Curve */
  if (caseId === "milestone-dynamic-leverage") {
    const delta = sliderValue;
    const minD = 0.35;
    const maxD = 0.9;
    const xMap = (d: number) => 48 + ((Math.min(maxD, Math.max(minD, d)) - minD) / (maxD - minD)) * 372;
    const maxV = 540;
    const yMap = (v: number) => 170 - (Math.min(maxV, Math.max(60, v)) - 60) / (maxV - 60) * 136;

    const samples = [0.35, 0.42, 0.5, 0.56, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9];
    const coopPath = samples
      .map((d, idx) => `${idx === 0 ? "M" : "L"} ${xMap(d).toFixed(1)} ${yMap(50 / (1 - d)).toFixed(1)}`)
      .join(" ");
    const defectPath = samples
      .map(
        (d, idx) =>
          `${idx === 0 ? "M" : "L"} ${xMap(d).toFixed(1)} ${yMap(74 + (d * 34) / (1 - d)).toFixed(1)}`
      )
      .join(" ");

    const curD = Math.min(maxD, delta);
    const curX = xMap(curD);
    const curCoopY = yMap(50 / (1 - curD));
    const curDefY = yMap(74 + (curD * 34) / (1 - curD));
    const starX = xMap(0.6);
    const isStable = delta >= 0.6;

    return (
      <div className="rounded-xl bg-[#F7F5F0]/90 dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            Live Discounted Payoff Crossover (δ* = 0.60)
          </span>
          <span className="font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
            δ = {delta.toFixed(2)} {isStable ? "≥ δ*" : "< δ*"}
          </span>
        </div>
        <svg
          viewBox="0 0 460 206"
          role="img"
          aria-label={`Discounted payoff curves crossing at critical patience 0.60 with current patience ${delta.toFixed(2)}`}
          className="w-full h-auto block"
        >
          {/* Cooperation Stable Zone Shaded Right of delta* */}
          <rect
            x={starX}
            y="26"
            width={420 - starX}
            height="144"
            className="fill-emerald-500/8 dark:fill-emerald-400/10"
          />

          {/* Axes */}
          <line x1="48" y1="170" x2="424" y2="170" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.2" />
          <line x1="48" y1="26" x2="48" y2="170" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.2" />

          {/* Threshold Line at delta* = 0.60 */}
          <line
            x1={starX}
            y1="26"
            x2={starX}
            y2="170"
            className="stroke-amber-600 dark:stroke-amber-400"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text
            x={starX + 4}
            y="38"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            className="fill-amber-700 dark:fill-amber-400"
          >
            δ* = 0.60
          </text>

          {/* Curves */}
          <path d={coopPath} fill="none" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.6" strokeLinecap="round" />
          <path d={defectPath} fill="none" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.2" strokeDasharray="5 3" strokeLinecap="round" />

          {/* Active Delta Marker Line */}
          <line
            x1={curX}
            y1="26"
            x2={curX}
            y2="170"
            className="stroke-blue-700/60 dark:stroke-blue-400/60"
            strokeWidth="1.4"
          />
          <circle cx={curX} cy={curCoopY} r="5" className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950" strokeWidth="1.8" />
          <circle cx={curX} cy={curDefY} r="4.5" className="fill-rose-600 dark:fill-rose-400 stroke-white dark:stroke-slate-950" strokeWidth="1.8" />

          {/* Curve Labels */}
          <text x="352" y="48" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-800 dark:fill-emerald-300">
            Cooperate NPV
          </text>
          <text x="342" y="96" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-rose-700 dark:fill-rose-400">
            Defect &amp; War
          </text>

          {/* X-axis ticks */}
          <text x="48" y="186" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0.35</text>
          <text x={starX} y="186" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-amber-700 dark:fill-amber-400">0.60</text>
          <text x="420" y="186" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0.90+</text>
          <text x="236" y="200" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400">
            Quarterly Patience Factor (δ) {selectedOptionId === "transparent_tft" ? "· Active Strategy: Transparent TFT" : ""}
          </text>
        </svg>
      </div>
    );
  }

  /* MILESTONE 03: PayBridge Fintech — Live Rubinstein Surplus Share Curve & Split */
  if (caseId === "milestone-deals-information") {
    const d1 = sliderValue;
    const d2 = 0.92;
    const sharePct = ((1 - d2) / (1 - d1 * d2)) * 100;
    const xMap = (d: number) => 48 + ((d - 0.4) / 0.55) * 372;
    const yMap = (pct: number) => 152 - (Math.min(75, Math.max(0, pct)) / 75) * 120;

    const pts = [0.4, 0.48, 0.55, 0.62, 0.7, 0.78, 0.85, 0.9, 0.95];
    const curvePath = pts
      .map((d, idx) => {
        const s = ((1 - d2) / (1 - d * d2)) * 100;
        return `${idx === 0 ? "M" : "L"} ${xMap(d).toFixed(1)} ${yMap(s).toFixed(1)}`;
      })
      .join(" ");

    const curX = xMap(d1);
    const curY = yMap(sharePct);

    return (
      <div className="rounded-xl bg-[#F7F5F0]/90 dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            Rubinstein Share Curve &amp; $100M Split
          </span>
          <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
            Startup {Math.round(sharePct)}% / Bank {Math.round(100 - sharePct)}%
          </span>
        </div>
        <svg
          viewBox="0 0 460 202"
          role="img"
          aria-label={`Rubinstein bargaining curve showing startup share of ${Math.round(sharePct)} percent at patience ${d1.toFixed(2)}`}
          className="w-full h-auto block"
        >
          {/* 50% Equal Split Reference */}
          <line x1="48" y1={yMap(50)} x2="420" y2={yMap(50)} className="stroke-stone-300 dark:stroke-slate-700" strokeDasharray="4 3" strokeWidth="1.2" />
          <text x="54" y={yMap(50) - 4} fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">
            50% Parity Line
          </text>

          {/* Axes */}
          <line x1="48" y1="152" x2="424" y2="152" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.2" />
          <line x1="48" y1="26" x2="48" y2="152" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.2" />

          {/* Curve */}
          <path d={curvePath} fill="none" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="2.6" strokeLinecap="round" />

          {/* Current Point */}
          <line x1={curX} y1={curY} x2={curX} y2="152" className="stroke-emerald-600/60 dark:stroke-emerald-400/60" strokeDasharray="3 3" strokeWidth="1.3" />
          <circle cx={curX} cy={curY} r="5.5" className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950" strokeWidth="2" />
          <text
            x={Math.min(378, curX + 10)}
            y={Math.max(38, curY - 8)}
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            className="fill-emerald-800 dark:fill-emerald-300"
          >
            ${Math.round(sharePct)}M
          </text>

          {/* Bottom Split Visual Bar ($100M Pie) */}
          <rect x="48" y="170" width="372" height="16" rx="4" className="fill-stone-200 dark:fill-slate-800" />
          <rect
            x="48"
            y="170"
            width={Math.max(12, (sharePct / 100) * 372)}
            height="16"
            rx="4"
            className={
              selectedOptionId === "bridge_earnout" || sharePct >= 35
                ? "fill-emerald-700 dark:fill-emerald-500"
                : "fill-blue-800 dark:fill-blue-500"
            }
          />
          <text x="54" y="181.5" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-white">
            PayBridge ${Math.round(sharePct)}M
          </text>
          <text x="414" y="181.5" textAnchor="end" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace" className="fill-slate-700 dark:fill-slate-300">
            Apex Bank ${Math.round(100 - sharePct)}M
          </text>
        </svg>
      </div>
    );
  }

  /* MILESTONE 04: VoltGrid Motors — Live 3-Arena Alignment + Reserve Cap Gauge */
  const cap = sliderValue;
  const inOptimalZone = cap >= 80 && cap <= 92;
  const isIntegrated = selectedOptionId === "integrated";
  const isSiloed = selectedOptionId === "siloed";
  const markerX = 48 + ((cap - 70) / 35) * 364;

  return (
    <div className="rounded-xl bg-[#F7F5F0]/90 dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 p-3.5 space-y-2">
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-slate-800 dark:text-slate-200">
          3-Arena Alignment &amp; Reserve Cap Zone
        </span>
        <span className="font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
          Cap = {cap}% {inOptimalZone ? "· Optimal" : cap < 80 ? "· Exclusion Risk" : "· Slack"}
        </span>
      </div>
      <svg
        viewBox="0 0 460 190"
        role="img"
        aria-label={`Three-arena strategic architecture diagram with procurement reserve cap at ${cap} percent`}
        className="w-full h-auto block"
      >
        {/* Three Connected Strategic Arenas */}
        {[
          { x: 24, title: "01. Standard", sub: isIntegrated ? "Open NACS Lock-In" : isSiloed ? "Proprietary Trap" : "Open Network", ok: !isSiloed },
          { x: 168, title: "02. Tender", sub: isIntegrated ? "Sealed + Reserve" : isSiloed ? "Open Ring Risk" : "Sole Hold-Up", ok: isIntegrated && inOptimalZone },
          { x: 312, title: "03. Resale", sub: isIntegrated ? "8-Yr Cert. Signal" : isSiloed ? "Lemons Haircut" : "Cheap Talk", ok: isIntegrated },
        ].map((arena, idx) => (
          <g key={arena.title}>
            {idx < 2 && (
              <line
                x1={arena.x + 124}
                y1="44"
                x2={arena.x + 144}
                y2="44"
                className="stroke-stone-400 dark:stroke-slate-600"
                strokeWidth="1.6"
                strokeDasharray="3 2"
              />
            )}
            <rect
              x={arena.x}
              y="18"
              width="124"
              height="52"
              rx="8"
              className={
                arena.ok
                  ? "fill-emerald-50/90 dark:fill-emerald-950/50 stroke-emerald-600 dark:stroke-emerald-500"
                  : isSiloed
                    ? "fill-rose-50/90 dark:fill-rose-950/45 stroke-rose-500 dark:stroke-rose-600"
                    : "fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700"
              }
              strokeWidth="1.4"
            />
            <text x={arena.x + 62} y="38" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-slate-900 dark:fill-slate-100">
              {arena.title}
            </text>
            <text x={arena.x + 62} y="56" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className={arena.ok ? "fill-emerald-800 dark:fill-emerald-300" : "fill-slate-600 dark:fill-slate-400"}>
              {arena.sub}
            </text>
          </g>
        ))}

        {/* Reserve Cap Zone Spectrum (70% -> 105%) */}
        <text x="48" y="108" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-700 dark:fill-slate-300">
          Sealed-Bid Myerson Reserve Cap Calibration
        </text>
        <rect x="48" y="118" width="104" height="18" rx="4" className="fill-rose-200/80 dark:fill-rose-950/70" />
        <rect x="152" y="118" width="125" height="18" className="fill-emerald-200/90 dark:fill-emerald-900/70" />
        <rect x="277" y="118" width="135" height="18" rx="4" className="fill-amber-200/80 dark:fill-amber-950/70" />

        {/* Live Slider Marker */}
        <line x1={markerX} y1="112" x2={markerX} y2="146" className="stroke-slate-950 dark:stroke-white" strokeWidth="2.4" />
        <circle cx={markerX} cy="127" r="5" className="fill-blue-800 dark:fill-blue-400 stroke-white dark:stroke-slate-950" strokeWidth="1.8" />

        <text x="100" y="156" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-rose-700 dark:fill-rose-400">
          70–79% Exclusion
        </text>
        <text x="214" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-300">
          80–92% Optimal r*
        </text>
        <text x="344" y="156" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-amber-800 dark:fill-amber-400">
          93–105% Slack
        </text>
      </svg>
    </div>
  );
};

/* ============================================================================
 * PART 2: PARAMETRIC STRATEGIC ARCHITECTURE DIAGRAM FOR BUSINESS CASE DOSSIERS
 * ============================================================================ */

type CaseArchetype =
  | "matrix"
  | "sequential"
  | "commitment"
  | "auction"
  | "bargaining"
  | "information";

function detectCaseArchetype(dossier: CaseDossier): CaseArchetype {
  const text = `${dossier.gameModelMapping.modelType} ${dossier.gameModelMapping.equilibriumConcept}`.toLowerCase();
  if (dossier.weekId === 2 || text.includes("sequential") || text.includes("backward induction") || text.includes("stackelberg")) {
    return "sequential";
  }
  if (dossier.weekId === 5 || dossier.weekId === 6 || text.includes("commitment") || text.includes("repeated") || text.includes("trigger")) {
    return "commitment";
  }
  if (dossier.weekId === 7 || dossier.weekId === 8 || text.includes("auction") || text.includes("gsp") || text.includes("reserve") || text.includes("winner")) {
    return "auction";
  }
  if (dossier.weekId === 9 || text.includes("bargain") || text.includes("rubinstein") || text.includes("nash bargaining") || text.includes("zopa")) {
    return "bargaining";
  }
  if (dossier.weekId === 10 || text.includes("lemon") || text.includes("signal") || text.includes("screen") || text.includes("moral hazard") || text.includes("asymmetric")) {
    return "information";
  }
  return "matrix";
}

function truncateLabel(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - 1).trimEnd() + "…";
}

export const BusinessCaseDiagram: React.FC<{ dossier: CaseDossier }> = ({ dossier }) => {
  const archetype = detectCaseArchetype(dossier);
  const p1 = truncateLabel(dossier.players[0] ?? "Firm A", 20);
  const p2 = truncateLabel(dossier.players[1] ?? "Rival B", 20);
  const eqShort = truncateLabel(dossier.gameModelMapping.equilibriumConcept, 42);
  const modelShort = truncateLabel(dossier.gameModelMapping.modelType, 44);

  const [schematicTip, setSchematicTip] = useState<{
    xPct: number;
    yPct: number;
    title: string;
    detail: string;
    meta?: string;
  } | null>(null);

  const showTip = (x: number, y: number, title: string, detail: string, meta?: string) => {
    setSchematicTip({
      xPct: (x / 600) * 100,
      yPct: (y / 184) * 100,
      title,
      detail,
      meta,
    });
  };

  return (
    <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Strategic Model Schematic
        </span>
        <span className="font-mono text-[11px] text-blue-800 dark:text-blue-400 font-medium">
          {modelShort}
        </span>
      </div>

      <div className="relative" onMouseLeave={() => setSchematicTip(null)}>
        <svg
          viewBox="0 0 600 184"
          role="img"
          aria-label={`Strategic diagram for ${dossier.title} illustrating ${dossier.gameModelMapping.modelType}`}
          className="w-full h-auto block"
        >
          {archetype === "sequential" && (
            <g>
              {/* Extensive-Form Sequential Entry / Commitment Schematic */}
              <path d="M 88 94 L 246 48" fill="none" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="2.4" />
              <path d="M 88 94 L 246 140" fill="none" className="stroke-stone-400 dark:stroke-slate-600" strokeWidth="1.8" strokeDasharray="4 3" />
              <path d="M 246 48 L 434 30" fill="none" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.4" />
              <path d="M 246 48 L 434 74" fill="none" className="stroke-rose-600/75 dark:stroke-rose-400/75" strokeWidth="1.6" strokeDasharray="4 3" />
              <path d="M 246 140 L 434 140" fill="none" className="stroke-stone-400 dark:stroke-slate-600" strokeWidth="1.6" />

              <g
                tabIndex={0}
                role="button"
                aria-label={`First mover ${dossier.players[0] ?? "Player 1"}`}
                onMouseEnter={() =>
                  showTip(88, 94, `First Mover · ${dossier.players[0] ?? "Player 1"}`, dossier.gameModelMapping.actionSpaces, dossier.timeframe)
                }
                onFocus={() =>
                  showTip(88, 94, `First Mover · ${dossier.players[0] ?? "Player 1"}`, dossier.gameModelMapping.actionSpaces, dossier.timeframe)
                }
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx="88" cy="94" r="22" fill="transparent" />
                <circle cx="88" cy="94" r="18" className="fill-blue-800 dark:fill-blue-500 stroke-white dark:stroke-slate-950" strokeWidth="2" />
                <text x="88" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-white pointer-events-none">P1</text>
                <text x="88" y="128" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-800 dark:fill-slate-200 pointer-events-none">{p1}</text>
              </g>

              <g
                tabIndex={0}
                role="button"
                aria-label={`Follower ${dossier.players[1] ?? "Player 2"}`}
                onMouseEnter={() =>
                  showTip(246, 48, `Follower Node · ${dossier.players[1] ?? "Player 2"}`, dossier.gameModelMapping.informationStructure, "Observes Stage 1 move")
                }
                onFocus={() =>
                  showTip(246, 48, `Follower Node · ${dossier.players[1] ?? "Player 2"}`, dossier.gameModelMapping.informationStructure, "Observes Stage 1 move")
                }
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx="246" cy="48" r="22" fill="transparent" />
                <circle cx="246" cy="48" r="16" className="fill-white dark:fill-slate-900 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2" />
                <text x="246" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-300 pointer-events-none">P2</text>
                <text x="246" y="80" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-700 dark:fill-slate-300 pointer-events-none">{p2}</text>
              </g>

              <text x="166" y="58" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-blue-800 dark:fill-blue-400">First Move</text>
              <text x="166" y="132" textAnchor="middle" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-stone-500 dark:fill-slate-400">Status Quo</text>
              <text x="342" y="32" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-800 dark:fill-emerald-400">Best Response</text>
              <text x="342" y="74" textAnchor="middle" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-rose-700 dark:fill-rose-400">Pruned Threat</text>

              <g
                tabIndex={0}
                role="button"
                aria-label="Subgame perfect equilibrium outcome"
                onMouseEnter={() =>
                  showTip(512, 31, "Subgame Perfect Equilibrium ★", dossier.gameModelMapping.strategicLogic, dossier.stakes)
                }
                onFocus={() =>
                  showTip(512, 31, "Subgame Perfect Equilibrium ★", dossier.gameModelMapping.strategicLogic, dossier.stakes)
                }
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="440" y="16" width="144" height="30" rx="7" className="fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-600 dark:stroke-emerald-500 hover:stroke-emerald-800 dark:hover:stroke-emerald-300 transition-colors" strokeWidth="1.4" />
                <text x="512" y="35" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-900 dark:fill-emerald-300 pointer-events-none">Subgame Perfect ★</text>
              </g>

              <g
                tabIndex={0}
                role="button"
                aria-label="Baseline status quo outcome"
                onMouseEnter={() =>
                  showTip(512, 139, "Status Quo Benchmark", dossier.strategicDilemma, dossier.gameModelMapping.equilibriumConcept)
                }
                onFocus={() =>
                  showTip(512, 139, "Status Quo Benchmark", dossier.strategicDilemma, dossier.gameModelMapping.equilibriumConcept)
                }
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="440" y="124" width="144" height="30" rx="7" className="fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700 hover:stroke-blue-600 dark:hover:stroke-blue-400 transition-colors" strokeWidth="1.2" />
                <text x="512" y="143" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400 pointer-events-none">Baseline Outcome</text>
              </g>
            </g>
          )}

          {archetype === "commitment" && (
            <g>
              {/* Dynamic Horizon / Commitment Stage Flow */}
              <line x1="68" y1="82" x2="532" y2="82" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="2.2" strokeDasharray="4 4" />
              <line x1="68" y1="82" x2="380" y2="82" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.8" />
              {[
                {
                  x: 96,
                  tag: "Stage 1",
                  title: "Binding Move / Trigger",
                  detail: p1,
                  active: true,
                  tipDetail: dossier.gameModelMapping.actionSpaces,
                  tipMeta: dossier.timeframe,
                },
                {
                  x: 300,
                  tag: "Stage 2",
                  title: "Payoff Realignment",
                  detail: "Alters Best Response",
                  active: true,
                  tipDetail: dossier.gameModelMapping.strategicLogic,
                  tipMeta: dossier.gameModelMapping.informationStructure,
                },
                {
                  x: 504,
                  tag: "Horizon",
                  title: "Sustained Equilibrium",
                  detail: p2,
                  active: false,
                  tipDetail: dossier.gameModelMapping.equilibriumConcept,
                  tipMeta: dossier.stakes,
                },
              ].map((node) => (
                <g
                  key={node.tag}
                  tabIndex={0}
                  role="button"
                  aria-label={`${node.tag}: ${node.title}`}
                  onMouseEnter={() => showTip(node.x, 82, `${node.tag} · ${node.title}`, node.tipDetail, node.tipMeta)}
                  onFocus={() => showTip(node.x, 82, `${node.tag} · ${node.title}`, node.tipDetail, node.tipMeta)}
                  onBlur={() => setSchematicTip(null)}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={node.x - 76}
                    y="34"
                    width="152"
                    height="96"
                    rx="10"
                    className={`transition-colors ${
                      node.active
                        ? "fill-white dark:fill-slate-900 stroke-emerald-600/80 dark:stroke-emerald-500/80 hover:fill-emerald-50/50 dark:hover:fill-emerald-950/30"
                        : "fill-white dark:fill-slate-900 stroke-blue-700/80 dark:stroke-blue-400/80 hover:fill-blue-50/50 dark:hover:fill-blue-950/30"
                    }`}
                    strokeWidth="1.5"
                  />
                  <text x={node.x} y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-blue-800 dark:fill-blue-400 pointer-events-none">
                    {node.tag}
                  </text>
                  <text x={node.x} y="79" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-900 dark:fill-slate-100 pointer-events-none">
                    {node.title}
                  </text>
                  <text x={node.x} y="102" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400 pointer-events-none">
                    {node.detail}
                  </text>
                </g>
              ))}
            </g>
          )}

          {archetype === "auction" && (
            <g>
              {/* Mechanism Design / Auction Rules Flow */}
              <g
                tabIndex={0}
                role="button"
                aria-label="Private signals and bidders"
                onMouseEnter={() =>
                  showTip(99, 83, "Private Signals & Bidders", dossier.gameModelMapping.players, dossier.gameModelMapping.informationStructure)
                }
                onFocus={() =>
                  showTip(99, 83, "Private Signals & Bidders", dossier.gameModelMapping.players, dossier.gameModelMapping.informationStructure)
                }
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="24" y="30" width="150" height="106" rx="10" className="fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700 hover:stroke-blue-600 dark:hover:stroke-blue-400 transition-colors" strokeWidth="1.3" />
                <text x="99" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-blue-800 dark:fill-blue-400 pointer-events-none">Private Signals</text>
                <text x="99" y="78" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-900 dark:fill-slate-100 pointer-events-none">{p1}</text>
                <text x="99" y="98" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-500 dark:fill-slate-400 pointer-events-none">vs. {p2}</text>
                <text x="99" y="120" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-500 pointer-events-none">v₁, v₂, …, vₙ</text>
              </g>

              <path d="M 178 83 L 220 83" fill="none" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="2.2" />
              <polygon points="224,83 216,78 216,88" className="fill-blue-800 dark:fill-blue-400" />

              <g
                tabIndex={0}
                role="button"
                aria-label="Auction mechanism rules"
                onMouseEnter={() =>
                  showTip(300, 83, "Auction Rules & Bid Space", dossier.gameModelMapping.actionSpaces, dossier.gameModelMapping.modelType)
                }
                onFocus={() =>
                  showTip(300, 83, "Auction Rules & Bid Space", dossier.gameModelMapping.actionSpaces, dossier.gameModelMapping.modelType)
                }
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="228" y="24" width="144" height="118" rx="10" className="fill-blue-50/75 dark:fill-blue-950/45 stroke-blue-700 dark:stroke-blue-500 hover:fill-blue-100/75 dark:hover:fill-blue-950/70 transition-colors" strokeWidth="1.5" />
                <text x="300" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-blue-800 dark:fill-blue-300 pointer-events-none">Auction Mechanism</text>
                <text x="300" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-950 dark:fill-slate-50 pointer-events-none">Allocation &amp; Pricing</text>
                <text x="300" y="98" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-700 dark:fill-slate-300 pointer-events-none">Shading · Reserve · CTR</text>
                <text x="300" y="122" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-emerald-700 dark:fill-emerald-400 pointer-events-none">IC &amp; Revenue Rules</text>
              </g>

              <path d="M 376 83 L 418 83" fill="none" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.2" />
              <polygon points="422,83 414,78 414,88" className="fill-emerald-700 dark:fill-emerald-400" />

              <g
                tabIndex={0}
                role="button"
                aria-label="Equilibrium clearing outcome"
                onMouseEnter={() =>
                  showTip(501, 83, "Market Clearing Equilibrium", dossier.gameModelMapping.strategicLogic, dossier.stakes)
                }
                onFocus={() =>
                  showTip(501, 83, "Market Clearing Equilibrium", dossier.gameModelMapping.strategicLogic, dossier.stakes)
                }
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="426" y="30" width="150" height="106" rx="10" className="fill-emerald-50/80 dark:fill-emerald-950/45 stroke-emerald-600 dark:stroke-emerald-500 hover:fill-emerald-100/80 dark:hover:fill-emerald-950/70 transition-colors" strokeWidth="1.4" />
                <text x="501" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-300 pointer-events-none">Market Outcome</text>
                <text x="501" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-950 dark:fill-slate-50 pointer-events-none">Equilibrium Clearing</text>
                <text x="501" y="104" textAnchor="middle" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-700 dark:fill-slate-300 pointer-events-none">{truncateLabel(dossier.stakes, 24)}</text>
              </g>
            </g>
          )}

          {archetype === "bargaining" && (
            <g>
              {/* Bargaining ZOPA & Surplus Frontier */}
              <rect x="42" y="42" width="516" height="44" rx="8" className="fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
              <g
                tabIndex={0}
                role="button"
                aria-label={`Player 1 outside option ${p1}`}
                onMouseEnter={() => showTip(97, 64, `BATNA d₁ · ${dossier.players[0] ?? "Party 1"}`, dossier.gameModelMapping.players, dossier.timeframe)}
                onFocus={() => showTip(97, 64, `BATNA d₁ · ${dossier.players[0] ?? "Party 1"}`, dossier.gameModelMapping.players, dossier.timeframe)}
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="42" y="42" width="110" height="44" rx="8" className="fill-stone-200/80 dark:fill-slate-800 hover:fill-stone-300/80 dark:hover:fill-slate-700 transition-colors" />
                <text x="97" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-slate-700 dark:fill-slate-300 pointer-events-none">BATNA d₁</text>
                <text x="97" y="76" textAnchor="middle" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-500 dark:fill-slate-400 pointer-events-none">{truncateLabel(p1, 14)}</text>
              </g>

              <g
                tabIndex={0}
                role="button"
                aria-label="Zone of Possible Agreement"
                onMouseEnter={() => showTip(300, 64, "Zone of Possible Agreement (ZOPA)", dossier.gameModelMapping.strategicLogic, dossier.stakes)}
                onFocus={() => showTip(300, 64, "Zone of Possible Agreement (ZOPA)", dossier.gameModelMapping.strategicLogic, dossier.stakes)}
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="152" y="42" width="296" height="44" className="fill-emerald-500/18 dark:fill-emerald-400/18 hover:fill-emerald-500/28 dark:hover:fill-emerald-400/28 transition-colors" />
                <text x="300" y="61" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-900 dark:fill-emerald-300 pointer-events-none">Zone of Possible Agreement (ZOPA)</text>
                <text x="300" y="76" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-400 pointer-events-none">Surplus Split governed by δ₁ vs. δ₂</text>
              </g>

              <g
                tabIndex={0}
                role="button"
                aria-label={`Player 2 outside option ${p2}`}
                onMouseEnter={() => showTip(503, 64, `BATNA d₂ · ${dossier.players[1] ?? "Party 2"}`, dossier.gameModelMapping.actionSpaces, dossier.gameModelMapping.equilibriumConcept)}
                onFocus={() => showTip(503, 64, `BATNA d₂ · ${dossier.players[1] ?? "Party 2"}`, dossier.gameModelMapping.actionSpaces, dossier.gameModelMapping.equilibriumConcept)}
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="448" y="42" width="110" height="44" rx="8" className="fill-stone-200/80 dark:fill-slate-800 hover:fill-stone-300/80 dark:hover:fill-slate-700 transition-colors" />
                <text x="503" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-slate-700 dark:fill-slate-300 pointer-events-none">BATNA d₂</text>
                <text x="503" y="76" textAnchor="middle" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-500 dark:fill-slate-400 pointer-events-none">{truncateLabel(p2, 14)}</text>
              </g>

              <circle cx="300" cy="126" r="6" className="fill-blue-800 dark:fill-blue-400" />
              <line x1="300" y1="86" x2="300" y2="120" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="1.8" strokeDasharray="3 2" />
              <text x="300" y="144" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-800 dark:fill-slate-200">
                Negotiated Deal Structure &amp; Safeguards
              </text>
            </g>
          )}

          {archetype === "information" && (
            <g>
              {/* Asymmetric Information Signalling / Screening Filter */}
              <g
                tabIndex={0}
                role="button"
                aria-label="High quality type signal cost"
                onMouseEnter={() => showTip(100, 50, "High-Quality Type (Low Signal Cost)", dossier.gameModelMapping.actionSpaces, "Single-crossing: c_H < Δp")}
                onFocus={() => showTip(100, 50, "High-Quality Type (Low Signal Cost)", dossier.gameModelMapping.actionSpaces, "Single-crossing: c_H < Δp")}
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="28" y="24" width="144" height="52" rx="8" className="fill-emerald-50/90 dark:fill-emerald-950/50 stroke-emerald-600 dark:stroke-emerald-500 hover:fill-emerald-100/90 dark:hover:fill-emerald-950/75 transition-colors" strokeWidth="1.4" />
                <text x="100" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-900 dark:fill-emerald-300 pointer-events-none">High Quality Type</text>
                <text x="100" y="63" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-emerald-700 dark:fill-emerald-400 pointer-events-none">Low Signal Cost (c_H)</text>
              </g>

              <g
                tabIndex={0}
                role="button"
                aria-label="Low quality type signal cost"
                onMouseEnter={() => showTip(100, 118, "Low-Quality / High-Risk Type", dossier.gameModelMapping.informationStructure, "Single-crossing: c_L > Δp deters mimicry")}
                onFocus={() => showTip(100, 118, "Low-Quality / High-Risk Type", dossier.gameModelMapping.informationStructure, "Single-crossing: c_L > Δp deters mimicry")}
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="28" y="92" width="144" height="52" rx="8" className="fill-rose-50/90 dark:fill-rose-950/45 stroke-rose-500 dark:stroke-rose-600 hover:fill-rose-100/90 dark:hover:fill-rose-950/70 transition-colors" strokeWidth="1.4" />
                <text x="100" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-rose-900 dark:fill-rose-300 pointer-events-none">Low Quality / Risk</text>
                <text x="100" y="131" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-rose-700 dark:fill-rose-400 pointer-events-none">High Signal Cost (c_L)</text>
              </g>

              <path d="M 174 50 L 236 84" fill="none" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.2" />
              <path d="M 174 118 L 236 84" fill="none" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.8" strokeDasharray="4 3" />

              <g
                tabIndex={0}
                role="button"
                aria-label="Incentive compatibility filter"
                onMouseEnter={() => showTip(300, 84, "Incentive Compatibility Filter", dossier.gameModelMapping.strategicLogic, dossier.gameModelMapping.equilibriumConcept)}
                onFocus={() => showTip(300, 84, "Incentive Compatibility Filter", dossier.gameModelMapping.strategicLogic, dossier.gameModelMapping.equilibriumConcept)}
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <polygon points="300,26 364,84 300,142 236,84" className="fill-white dark:fill-slate-900 stroke-blue-800 dark:stroke-blue-400 hover:fill-blue-50/60 dark:hover:fill-blue-950/40 transition-colors" strokeWidth="1.8" />
                <text x="300" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-blue-800 dark:fill-blue-300 pointer-events-none">Signal / Screen</text>
                <text x="300" y="96" textAnchor="middle" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400 pointer-events-none">IC Filter</text>
              </g>

              <path d="M 364 84 L 424 54" fill="none" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.2" />
              <path d="M 364 84 L 424 118" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.8" strokeDasharray="4 3" />

              <g
                tabIndex={0}
                role="button"
                aria-label="Separating contract outcome"
                onMouseEnter={() => showTip(501, 52, "Separating Equilibrium", dossier.executiveTakeaway, dossier.stakes)}
                onFocus={() => showTip(501, 52, "Separating Equilibrium", dossier.executiveTakeaway, dossier.stakes)}
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="428" y="28" width="146" height="48" rx="8" className="fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-600 dark:stroke-emerald-500 hover:fill-emerald-100/80 dark:hover:fill-emerald-950/80 transition-colors" strokeWidth="1.4" />
                <text x="501" y="49" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-900 dark:fill-emerald-300 pointer-events-none">Separating Contract</text>
                <text x="501" y="64" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-emerald-700 dark:fill-emerald-400 pointer-events-none">Premium / Verified</text>
              </g>

              <g
                tabIndex={0}
                role="button"
                aria-label="Discounted or pooling exit outcome"
                onMouseEnter={() => showTip(501, 120, "Unverified / Lemons Pool", dossier.strategicDilemma, "Low types reveal or exit")}
                onFocus={() => showTip(501, 120, "Unverified / Lemons Pool", dossier.strategicDilemma, "Low types reveal or exit")}
                onBlur={() => setSchematicTip(null)}
                className="cursor-pointer focus:outline-none"
              >
                <rect x="428" y="96" width="146" height="48" rx="8" className="fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700 hover:stroke-amber-600 dark:hover:stroke-amber-400 transition-colors" strokeWidth="1.2" />
                <text x="501" y="117" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-800 dark:fill-slate-200 pointer-events-none">Discounted / Exit</text>
                <text x="501" y="132" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400 pointer-events-none">Pooling Avoided</text>
              </g>
            </g>
          )}

          {archetype === "matrix" && (
            <g>
              {/* Simultaneous 2x2 Strategic Tension Schematic */}
              <text x="342" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-blue-800 dark:fill-blue-400">
                {p2}
              </text>
              <text x="272" y="38" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-slate-600 dark:fill-slate-400">Restrain / Standard A</text>
              <text x="412" y="38" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-slate-600 dark:fill-slate-400">Compete / Standard B</text>

              <text x="116" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-900 dark:fill-slate-100">
                {p1}
              </text>
              <text x="192" y="76" textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-slate-600 dark:fill-slate-400">Hold</text>
              <text x="192" y="124" textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-slate-600 dark:fill-slate-400">Aggress</text>

              {/* Interactive 2x2 Archetype Cells */}
              {[
                {
                  x: 204,
                  y: 46,
                  title: "Mutual Surplus",
                  sub: "(High, High)",
                  tipTitle: "Cooperative / Coordinated Outcome",
                  tipDetail: dossier.strategicDilemma,
                  highlight: false,
                },
                {
                  x: 344,
                  y: 46,
                  title: "Rival Temptation",
                  sub: "(Sucker, Windfall)",
                  tipTitle: "Unilateral Rival Defection",
                  tipDetail: dossier.gameModelMapping.actionSpaces,
                  highlight: false,
                },
                {
                  x: 204,
                  y: 98,
                  title: "Own Temptation",
                  sub: "(Windfall, Sucker)",
                  tipTitle: "Unilateral Own Defection",
                  tipDetail: dossier.gameModelMapping.informationStructure,
                  highlight: false,
                },
                {
                  x: 344,
                  y: 98,
                  title: "Nash Equilibrium ★",
                  sub: "Best-Response Lock",
                  tipTitle: "Equilibrium Prediction ★",
                  tipDetail: dossier.gameModelMapping.strategicLogic,
                  highlight: true,
                },
              ].map((cell) => (
                <g
                  key={cell.title}
                  tabIndex={0}
                  role="button"
                  aria-label={`${cell.title}: ${cell.sub}`}
                  onMouseEnter={() =>
                    showTip(cell.x + 68, cell.y + 24, cell.tipTitle, cell.tipDetail, dossier.stakes)
                  }
                  onFocus={() =>
                    showTip(cell.x + 68, cell.y + 24, cell.tipTitle, cell.tipDetail, dossier.stakes)
                  }
                  onBlur={() => setSchematicTip(null)}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={cell.x}
                    y={cell.y}
                    width="136"
                    height="48"
                    rx="6"
                    className={`transition-colors ${
                      cell.highlight
                        ? "fill-blue-50/85 dark:fill-blue-950/55 stroke-blue-700 dark:stroke-blue-400 hover:fill-blue-100/85 dark:hover:fill-blue-950/75"
                        : "fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700 hover:stroke-blue-600 dark:hover:stroke-blue-400"
                    }`}
                    strokeWidth={cell.highlight ? "1.6" : "1.2"}
                  />
                  <text
                    x={cell.x + 68}
                    y={cell.y + 21}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight={cell.highlight ? "700" : "600"}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className={`pointer-events-none ${
                      cell.highlight
                        ? "fill-blue-900 dark:fill-blue-300"
                        : cell.title === "Mutual Surplus"
                          ? "fill-emerald-800 dark:fill-emerald-400"
                          : "fill-slate-700 dark:fill-slate-300"
                    }`}
                  >
                    {cell.title}
                  </text>
                  <text
                    x={cell.x + 68}
                    y={cell.y + 37}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                    className={`pointer-events-none ${
                      cell.highlight
                        ? "fill-blue-800 dark:fill-blue-400"
                        : "fill-stone-500 dark:fill-slate-400"
                    }`}
                  >
                    {cell.sub}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* Bottom Equilibrium Concept Caption */}
          <line x1="24" y1="160" x2="576" y2="160" className="stroke-stone-200 dark:stroke-slate-800" strokeWidth="1" />
          <text x="300" y="176" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace" className="fill-slate-600 dark:fill-slate-400">
            Equilibrium Concept: {eqShort} · Hover nodes to inspect
          </text>
        </svg>

        {/* Floating High-Contrast Schematic Tooltip */}
        {schematicTip && (
          <div
            role="tooltip"
            style={{
              left: `${Math.min(74, Math.max(26, schematicTip.xPct))}%`,
              top: schematicTip.yPct > 55 ? undefined : `${Math.min(72, schematicTip.yPct + 12)}%`,
              bottom: schematicTip.yPct > 55 ? `${Math.min(74, 100 - schematicTip.yPct + 12)}%` : undefined,
            }}
            className="pointer-events-none absolute z-30 -translate-x-1/2 w-72 max-w-[92%] rounded-lg bg-slate-950/95 dark:bg-slate-900/98 text-stone-100 border border-slate-700/90 shadow-lg px-3 py-2.5 text-[11px] space-y-1"
          >
            <div className="font-semibold text-white leading-snug">{schematicTip.title}</div>
            <p className="text-[10.5px] text-slate-200 leading-relaxed line-clamp-3">
              {schematicTip.detail}
            </p>
            {schematicTip.meta && (
              <div className="pt-1 border-t border-slate-800 font-mono text-[10px] text-blue-300 truncate">
                {schematicTip.meta}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
