import React from "react";
import { formatClassLabel } from "../utils/classLabeling";

interface WorkedDerivationDiagramProps {
  weekId: number;
  visibleSteps: number;
  totalSteps: number;
}

/**
 * Step-synchronized archival SVG visual companion rendered inside WorkedDerivationPlayer.
 * Progressively highlights geometric objects, pruned branches, intersections, or thresholds
 * as the learner reveals Step 1 -> Step N.
 */
export const WorkedDerivationDiagram: React.FC<WorkedDerivationDiagramProps> = ({
  weekId,
  visibleSteps,
  totalSteps,
}) => {
  const s2 = visibleSteps >= 2;
  const s3 = visibleSteps >= 3;
  const s4 = visibleSteps >= totalSteps;

  const captionByWeek: Record<number, string> = {
    0: "5-Step Structural Diagnosis Pipeline",
    1: "2×2 Dominant Strategy Best-Response Elimination",
    2: "Backward Induction & Non-Credible Branch Pruning",
    3: "Iterated Dominance & Nash Intersection Geometry",
    4: "Mixed-Strategy Indifference Expected Payoff Crossing",
    5: "Three-Stage Irreversible Commitment Payoff Shift",
    6: "Infinite Geometric Series Continuation vs. Defection",
    7: "First-Price Auction Bid-Shading Optimization Curve",
    8: "Myerson Optimal Reserve Revenue Curve (Peak at r*)",
    9: "Nash Bargaining Pareto Frontier & Threat Point (d₁, d₂)",
    10: "Costly Signalling Single-Crossing Separating Window",
    11: "Master Strategic Game-Selection Synthesis Tree",
  };

  return (
    <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Visual Derivation Plate · {captionByWeek[weekId] ?? "Geometric Intuition"}
        </span>
        <span className="font-mono tabular-nums text-[11px] text-blue-800 dark:text-blue-400 font-semibold">
          Layer {visibleSteps}/{totalSteps} Active
        </span>
      </div>

      <svg
        viewBox="0 0 620 186"
        role="img"
        aria-label={`Step-synchronized derivation illustration for ${formatClassLabel(weekId)}, showing step ${visibleSteps} of ${totalSteps}`}
        className="w-full h-auto block"
      >
        {/* WEEK 0: 5-Step Structural Diagnosis Pipeline */}
        {weekId === 0 && (
          <g>
            {[
              { x: 64, label: "1. Decision", active: true },
              { x: 186, label: "2. Players", active: s2 },
              { x: 310, label: "3. Structure", active: s2 },
              { x: 434, label: "4. Equilibrium", active: s3 },
              { x: 556, label: "5. Audit", active: s4 },
            ].map((item, idx) => (
              <g key={item.label}>
                {idx < 4 && (
                  <line
                    x1={item.x + 48}
                    y1="92"
                    x2={item.x + 74}
                    y2="92"
                    className={
                      item.active
                        ? "stroke-blue-800 dark:stroke-blue-400"
                        : "stroke-stone-300 dark:stroke-slate-700"
                    }
                    strokeWidth="2"
                    strokeDasharray={item.active ? undefined : "4 3"}
                  />
                )}
                <rect
                  x={item.x - 48}
                  y="62"
                  width="96"
                  height="60"
                  rx="10"
                  className={
                    item.active
                      ? idx === 4 && s4
                        ? "fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-600 dark:stroke-emerald-500"
                        : "fill-white dark:fill-slate-900 stroke-blue-800 dark:stroke-blue-400"
                      : "fill-white/60 dark:fill-slate-900/50 stroke-stone-300 dark:stroke-slate-700 opacity-50"
                  }
                  strokeWidth={item.active ? "1.8" : "1.2"}
                />
                <text
                  x={item.x}
                  y="96"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  className={
                    item.active
                      ? "fill-slate-950 dark:fill-slate-50"
                      : "fill-stone-400 dark:fill-slate-500"
                  }
                >
                  {item.label}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* WEEK 1 & WEEK 3: 2x2 Matrix Best-Response & Elimination */}
        {(weekId === 1 || weekId === 3) && (
          <g>
            <text x="310" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-700 dark:fill-slate-300">
              Rival (Player 2): {s2 ? "Best responses marked" : "Evaluate column payoffs"}
            </text>
            {/* Grid */}
            <rect x="176" y="38" width="130" height="58" rx="6" className={`stroke-stone-300 dark:stroke-slate-700 ${s3 ? "fill-stone-100/80 dark:fill-slate-900/40 opacity-55" : "fill-white dark:fill-slate-900"}`} strokeWidth="1.2" />
            <rect x="314" y="38" width="130" height="58" rx="6" className="fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.2" />
            <rect x="176" y="102" width="130" height="58" rx="6" className="fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.2" />
            <rect
              x="314"
              y="102"
              width="130"
              height="58"
              rx="6"
              className={
                s4
                  ? "fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-600 dark:stroke-emerald-500"
                  : "fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700"
              }
              strokeWidth={s4 ? "2" : "1.2"}
            />

            <text x="241" y="72" textAnchor="middle" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace" className="fill-slate-700 dark:fill-slate-300">(R, R)</text>
            <text x="379" y="72" textAnchor="middle" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace" className="fill-slate-700 dark:fill-slate-300">(S, {s2 ? "T̲" : "T"})</text>
            <text x="241" y="136" textAnchor="middle" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace" className="fill-slate-700 dark:fill-slate-300">({s2 ? "T̲" : "T"}, S)</text>
            <text x="379" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace" className={s4 ? "fill-emerald-800 dark:fill-emerald-300" : "fill-slate-900 dark:fill-slate-100"}>
              ({s3 ? "P̲" : "P"}, {s3 ? "P̲" : "P"}) {s4 ? "★" : ""}
            </text>

            {/* Step 3 Elimination Strike on Dominated Row */}
            {s3 && (
              <line x1="168" y1="67" x2="452" y2="67" className="stroke-rose-500/75 dark:stroke-rose-400/75" strokeWidth="1.8" strokeDasharray="5 3" />
            )}

            <text x="158" y="71" textAnchor="end" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-500 dark:fill-slate-400">Hold</text>
            <text x="158" y="135" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-blue-800 dark:fill-blue-400">Cut / BR</text>
            <text x="310" y="178" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" className="fill-slate-600 dark:fill-slate-400">
              {s4 ? "Unique Nash Equilibrium Locked via Mutual Best Responses" : s3 ? "Step 3: Dominated Strategy Eliminated" : s2 ? "Step 2: Underline Best Responses" : "Step 1: Set Up Strategic Form Payoffs"}
            </text>
          </g>
        )}

        {/* WEEK 2 & WEEK 5: Sequential Backward Induction / Commitment Tree */}
        {(weekId === 2 || weekId === 5) && (
          <g>
            <path d="M 88 94 L 252 48" fill="none" className={s3 ? "stroke-emerald-700 dark:stroke-emerald-400" : "stroke-blue-800 dark:stroke-blue-400"} strokeWidth="2.4" />
            <path d="M 88 94 L 252 140" fill="none" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.8" />
            <path d="M 252 48 L 430 28" fill="none" className={s2 ? "stroke-emerald-700 dark:stroke-emerald-400" : "stroke-stone-400 dark:stroke-slate-600"} strokeWidth={s2 ? "2.4" : "1.8"} />
            <path d="M 252 48 L 430 76" fill="none" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.6" strokeDasharray="4 3" />

            {/* Step 2 Backward Induction Prune */}
            {s2 && (
              <g className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2">
                <line x1="336" y1="54" x2="348" y2="68" />
                <line x1="348" y1="54" x2="336" y2="68" />
              </g>
            )}

            <circle cx="88" cy="94" r="16" className="fill-blue-800 dark:fill-blue-500 stroke-white dark:stroke-slate-950" strokeWidth="2" />
            <text x="88" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-white">P1</text>

            <circle cx="252" cy="48" r="15" className="fill-white dark:fill-slate-900 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2" />
            <text x="252" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-300">P2</text>

            <rect x="438" y="14" width="150" height="28" rx="6" className={s4 ? "fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-600 dark:stroke-emerald-500" : "fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700"} strokeWidth="1.5" />
            <text x="513" y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className={s4 ? "fill-emerald-800 dark:fill-emerald-300" : "fill-slate-700 dark:fill-slate-300"}>
              {s4 ? "SPE Outcome ★" : "Subgame Payoff A"}
            </text>
            <text x="440" y="80" fontSize="9.5" fontFamily="JetBrains Mono, monospace" className="fill-rose-700 dark:fill-rose-400">
              {s2 ? "Pruned Non-Credible Move" : "Subgame Payoff B"}
            </text>
            <text x="264" y="144" fontSize="9.5" fontFamily="JetBrains Mono, monospace" className="fill-slate-500 dark:fill-slate-400">
              Outside Option / Wait
            </text>
            <text x="310" y="176" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" className="fill-slate-600 dark:fill-slate-400">
              {s4 ? "Rollback Complete → Unique Subgame Perfect Path" : s2 ? "Fold Backward: Eliminate Irrational Second-Stage Branch" : "Map Sequential Move Order & Terminal Payoffs"}
            </text>
          </g>
        )}

        {/* WEEK 4: Mixed Strategy Indifference Crossing */}
        {weekId === 4 && (
          <g>
            <line x1="88" y1="150" x2="532" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            <line x1="88" y1="26" x2="88" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            <line x1="88" y1="44" x2="532" y2="136" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="2.4" />
            {s2 && (
              <line x1="88" y1="126" x2="532" y2="48" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.4" />
            )}
            {s3 && (
              <>
                <line x1="322" y1="92" x2="322" y2="150" className="stroke-amber-600 dark:stroke-amber-400" strokeDasharray="4 3" strokeWidth="1.5" />
                <circle cx="322" cy="92" r="6" className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950" strokeWidth="2" />
                <text x="322" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-amber-700 dark:fill-amber-400">
                  p* (Indifference)
                </text>
              </>
            )}
            <text x="104" y="42" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-blue-800 dark:fill-blue-400">E[Payoff | Action 1]</text>
            {s2 && <text x="412" y="44" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-800 dark:fill-emerald-400">E[Payoff | Action 2]</text>}
            <text x="88" y="166" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500">p = 0</text>
            <text x="532" y="166" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500">p = 1</text>
          </g>
        )}

        {/* WEEK 6: Geometric Series & Discount Factor Crossover */}
        {weekId === 6 && (
          <g>
            <line x1="82" y1="150" x2="540" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            <line x1="82" y1="24" x2="82" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            {s3 && <rect x="332" y="24" width="208" height="126" className="fill-emerald-500/10 dark:fill-emerald-400/10" />}
            <path d="M 82 128 Q 260 110 536 32" fill="none" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.6" />
            {s2 && <path d="M 82 88 Q 280 86 536 76" fill="none" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.2" strokeDasharray="5 3" />}
            {s3 && (
              <>
                <line x1="332" y1="24" x2="332" y2="150" className="stroke-amber-600 dark:stroke-amber-400" strokeDasharray="4 3" strokeWidth="1.6" />
                <circle cx="332" cy="84" r="5.5" className="fill-amber-600 dark:fill-amber-400 stroke-white dark:stroke-slate-950" strokeWidth="2" />
                <text x="332" y="168" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-amber-700 dark:fill-amber-400">
                  δ* = (T−R)/(T−P)
                </text>
              </>
            )}
            <text x="410" y="42" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-800 dark:fill-emerald-300">Cooperate R/(1−δ)</text>
            {s2 && <text x="410" y="96" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-rose-700 dark:fill-rose-400">Defect T + δP/(1−δ)</text>}
          </g>
        )}

        {/* WEEK 7: First-Price Bid Shading Curve */}
        {weekId === 7 && (
          <g>
            <line x1="88" y1="150" x2="532" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            <line x1="88" y1="24" x2="88" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            {/* 45-degree truthful bidding line */}
            <line x1="88" y1="150" x2="500" y2="30" className="stroke-stone-400 dark:stroke-slate-600" strokeDasharray="4 3" strokeWidth="1.6" />
            <text x="488" y="26" textAnchor="end" fontSize="9.5" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">Truthful b = v</text>
            {/* Shaded bid line b*(v) = ((n-1)/n)v */}
            {s2 && (
              <>
                <line x1="88" y1="150" x2="500" y2="68" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="2.6" />
                <text x="502" y="72" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-blue-800 dark:fill-blue-400">b*(v)</text>
              </>
            )}
            {s3 && (
              <>
                <line x1="360" y1="71" x2="360" y2="96" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.2" />
                <circle cx="360" cy="96" r="5" className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950" strokeWidth="1.8" />
                <text x="372" y="88" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-800 dark:fill-emerald-300">Optimal Shade = v/n</text>
              </>
            )}
            <text x="310" y="172" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400">Private Valuation (v)</text>
          </g>
        )}

        {/* WEEK 8: Myerson Reserve Revenue Parabola */}
        {weekId === 8 && (
          <g>
            <line x1="82" y1="150" x2="540" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            <line x1="82" y1="24" x2="82" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            <path d="M 82 146 Q 312 6 536 146" fill="none" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="2.6" />
            {s2 && (
              <line x1="310" y1="76" x2="310" y2="150" className="stroke-emerald-700 dark:stroke-emerald-400" strokeDasharray="4 3" strokeWidth="1.6" />
            )}
            {s3 && (
              <>
                <circle cx="310" cy="76" r="6" className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950" strokeWidth="2" />
                <text x="310" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-300">
                  Max Revenue at r* = (V_max + v₀)/2
                </text>
              </>
            )}
            <text x="150" y="138" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-amber-700 dark:fill-amber-400">Too Low (Slack)</text>
            <text x="414" y="138" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-rose-700 dark:fill-rose-400">Too High (Unsold)</text>
            <text x="310" y="172" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400">Reserve Price (r)</text>
          </g>
        )}

        {/* WEEK 9: Nash Bargaining Frontier */}
        {weekId === 9 && (
          <g>
            <line x1="120" y1="150" x2="500" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            <line x1="120" y1="24" x2="120" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            {/* Feasible Triangle & Pareto Frontier */}
            <polygon points="120,150 120,36 460,150" className="fill-blue-500/8 dark:fill-blue-400/10" />
            <line x1="120" y1="36" x2="460" y2="150" className="stroke-blue-800 dark:stroke-blue-400" strokeWidth="2.4" />
            {/* Threat point (d1, d2) */}
            <circle cx="192" cy="118" r="5" className="fill-amber-600 dark:fill-amber-400" />
            <text x="192" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-amber-700 dark:fill-amber-400">(d₁, d₂)</text>
            {s2 && (
              <>
                <line x1="192" y1="118" x2="192" y2="60" className="stroke-stone-400 dark:stroke-slate-600" strokeDasharray="3 3" />
                <line x1="192" y1="118" x2="364" y2="118" className="stroke-stone-400 dark:stroke-slate-600" strokeDasharray="3 3" />
              </>
            )}
            {s3 && (
              <>
                <line x1="192" y1="118" x2="278" y2="89" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2" />
                <circle cx="278" cy="89" r="6" className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950" strokeWidth="2" />
                <text x="292" y="84" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-300">
                  Nash Solution (x₁*, x₂*)
                </text>
              </>
            )}
            <text x="310" y="172" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400">Player 1 Utility (u₁)</text>
          </g>
        )}

        {/* WEEK 10: Costly Signalling Single-Crossing Window */}
        {weekId === 10 && (
          <g>
            <line x1="88" y1="150" x2="532" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            <line x1="88" y1="24" x2="88" y2="150" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.3" />
            {/* Separating Window */}
            {s3 && <rect x="236" y="26" width="166" height="124" className="fill-emerald-500/12 dark:fill-emerald-400/12" />}
            {/* Price Premium Delta p */}
            <line x1="88" y1="88" x2="532" y2="88" className="stroke-blue-800 dark:stroke-blue-400" strokeDasharray="5 3" strokeWidth="1.8" />
            <text x="526" y="82" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-blue-800 dark:fill-blue-400">Price Premium Δp</text>
            {/* Low Type Steep Cost Line c_L(w) */}
            <line x1="88" y1="150" x2="360" y2="28" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.3" />
            <text x="366" y="34" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-rose-700 dark:fill-rose-400">c_L(w)</text>
            {/* High Type Flat Cost Line c_H(w) */}
            {s2 && (
              <>
                <line x1="88" y1="150" x2="520" y2="68" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.5" />
                <text x="522" y="64" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" className="fill-emerald-800 dark:fill-emerald-300">c_H(w)</text>
              </>
            )}
            {s3 && (
              <text x="319" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-800 dark:fill-emerald-300">
                Separating Window (c_H ≤ Δp ≤ c_L)
              </text>
            )}
            <text x="310" y="172" textAnchor="middle" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-600 dark:fill-slate-400">Signal Intensity / Warranty Duration (w)</text>
          </g>
        )}

        {/* WEEK 11: Master Diagnostic Synthesis Flowchart */}
        {weekId === 11 && (
          <g>
            {[
              { x: 96, title: "Timing?", sub: "Seq vs Sim", active: true },
              { x: 244, title: "Repeated?", sub: "δ vs δ*", active: s2 },
              { x: 392, title: "Hidden Info?", sub: "Auction / Signal", active: s3 },
              { x: 530, title: "Equilibrium", sub: "Boardroom Action", active: s4 },
            ].map((step, idx) => (
              <g key={step.title}>
                {idx < 3 && (
                  <line x1={step.x + 56} y1="90" x2={step.x + 88} y2="90" className={step.active ? "stroke-blue-800 dark:stroke-blue-400" : "stroke-stone-300 dark:stroke-slate-700"} strokeWidth="2" />
                )}
                <rect
                  x={step.x - 56}
                  y="56"
                  width="112"
                  height="68"
                  rx="10"
                  className={
                    step.active
                      ? idx === 3 && s4
                        ? "fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-600 dark:stroke-emerald-500"
                        : "fill-white dark:fill-slate-900 stroke-blue-800 dark:stroke-blue-400"
                      : "fill-white/60 dark:fill-slate-900/50 stroke-stone-300 dark:stroke-slate-700 opacity-50"
                  }
                  strokeWidth={step.active ? "1.8" : "1.2"}
                />
                <text x={step.x} y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-slate-950 dark:fill-slate-50">
                  {step.title}
                </text>
                <text x={step.x} y="104" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" className="fill-slate-600 dark:fill-slate-400">
                  {step.sub}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};
