import React, { useState, useMemo, useEffect } from "react";
import { MathTex } from "./MathTex";

export interface MixedStrategyPreset {
  id: string;
  name: string;
  badge: string;
  player1: string;
  player2: string;
  p1Action1: string;
  p1Action2: string;
  p2Action1: string;
  p2Action2: string;
  // payoffs: [row][col] = [u1, u2]
  // row 0: Action 1, row 1: Action 2
  // col 0: Action 1, col 1: Action 2
  payoffs: [ [number, number], [number, number] ][];
  unit: string;
  description: string;
  puzzleNote: string;
  intuitiveReason: string;
}

const MIXED_PRESETS: MixedStrategyPreset[] = [
  {
    id: "coffee_chain",
    name: "Coffee Chain Promotion Timing (Monday vs. Wednesday)",
    badge: "Official Lecture Case",
    player1: "Coffee Chain",
    player2: "Rival Chain",
    p1Action1: "Promote Monday",
    p1Action2: "Promote Wednesday",
    p2Action1: "Defend Monday",
    p2Action2: "Defend Wednesday",
    payoffs: [
      [[3, 3], [6, 0]],
      [[5, 1], [3, 2]]
    ],
    unit: "$M Profit",
    description: "Monday has double the foot-traffic, but preparing a defense is fixed and costly. If the rival defends Monday, promoting Wednesday yields uncountered sales.",
    puzzleNote: "Why promote on Wednesday 75% of the time when Monday has vastly more customers?",
    intuitiveReason: "Because Monday is high-value, the rival guards it 60% of the time. Running into a defended Monday yields lower net payoff; exploiting the undefended Wednesday flank 75% of the time maximizes expected profit!"
  },
  {
    id: "penalty_kick",
    name: "Soccer Penalty Kick (Striker vs. Goalkeeper)",
    badge: "Sports Economics",
    player1: "Striker",
    player2: "Goalkeeper",
    p1Action1: "Kick Left",
    p1Action2: "Kick Right",
    p2Action1: "Dive Left",
    p2Action2: "Dive Right",
    payoffs: [
      [[55, 45], [90, 10]],
      [[95, 5], [60, 40]]
    ],
    unit: "% Score Prob",
    description: "The striker kicks Left or Right; the goalkeeper dives Left or Right. If the goalie guesses correctly, save probability jumps dramatically.",
    puzzleNote: "Why don't professional strikers always kick to their stronger natural side?",
    intuitiveReason: "If a right-footed striker kicks Left 100% of the time, the goalkeeper dives Left 100% of the time. Mixing creates strategic uncertainty, keeping the goalie guessing."
  },
  {
    id: "tax_audit",
    name: "Tax Compliance & Corporate Audit Game",
    badge: "Regulatory Enforcement",
    player1: "Taxpayer / Corp",
    player2: "Tax Authority",
    p1Action1: "Declare Honestly",
    p1Action2: "Under-report / Evade",
    p2Action1: "Conduct Deep Audit",
    p2Action2: "No Audit",
    payoffs: [
      [[10, -2], [10, 0]],
      [[-5, 8], [15, -1]]
    ],
    unit: "$k Net Utility",
    description: "A corporation decides whether to declare honestly or evade taxes. Auditing requires expensive investigator resources; if nobody evades, audits waste budget.",
    puzzleNote: "Why cannot tax authorities either audit everyone or audit nobody?",
    intuitiveReason: "If audits are guaranteed (q=1), all firms comply. But if all firms comply, audits waste money, so audits drop to 0. But if audits drop to 0, everyone evades! Strategic randomization is the only resting state."
  },
  {
    id: "matching_pennies",
    name: "Matching Pennies (Zero-Sum Antagonism)",
    badge: "Game Theory Classic",
    player1: "Player 1 (Matcher)",
    player2: "Player 2 (Mismatcher)",
    p1Action1: "Heads",
    p1Action2: "Tails",
    p2Action1: "Heads",
    p2Action2: "Tails",
    payoffs: [
      [[1, -1], [-1, 1]],
      [[-1, 1], [1, -1]]
    ],
    unit: "Payoff Points",
    description: "Player 1 wins if coins match; Player 2 wins if coins differ. Pure conflict with zero overlap of interests.",
    puzzleNote: "Pure symmetric conflict where any predictability guarantees defeat.",
    intuitiveReason: "Both players must randomize exactly 50/50. Any slight bias toward Heads or Tails is instantly exploited by the opponent."
  }
];

export const MixedStrategyVisualizer: React.FC<{
  initialPresetId?: string;
}> = ({ initialPresetId = "coffee_chain" }) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPresetId);
  const [activeTab, setActiveTab] = useState<"visualizer" | "indifference_proof">("visualizer");
  const [showTikzModal, setShowTikzModal] = useState<boolean>(false);
  const [copiedTikz, setCopiedTikz] = useState<boolean>(false);

  useEffect(() => {
    if (!showTikzModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowTikzModal(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showTikzModal]);

  const preset = MIXED_PRESETS.find(p => p.id === selectedPresetId) || MIXED_PRESETS[0];

  // Payoff constants
  // Player 1 payoffs:
  // a11: u1(A1, B1), a12: u1(A1, B2)
  // a21: u1(A2, B1), a22: u1(A2, B2)
  const a11 = preset.payoffs[0][0][0];
  const a12 = preset.payoffs[0][1][0];
  const a21 = preset.payoffs[1][0][0];
  const a22 = preset.payoffs[1][1][0];

  // Player 2 payoffs:
  // b11: u2(A1, B1), b12: u2(A1, B2)
  // b21: u2(A2, B1), b22: u2(A2, B2)
  const b11 = preset.payoffs[0][0][1];
  const b12 = preset.payoffs[0][1][1];
  const b21 = preset.payoffs[1][0][1];
  const b22 = preset.payoffs[1][1][1];

  // Equilibrium probabilities calculation
  // Player 1 chooses p to make Player 2 indifferent:
  // E[u2(B1)] = p*b11 + (1-p)*b21
  // E[u2(B2)] = p*b12 + (1-p)*b22
  // p*(b11 - b12) + (1-p)*(b21 - b22) = 0
  // p*(b11 - b12 - b21 + b22) = b22 - b21
  // p* = (b22 - b21) / [ (b11 - b12) - (b21 - b22) ]
  const denomP = (b11 - b12) - (b21 - b22);
  const pStar = denomP !== 0 ? Math.max(0, Math.min(1, (b22 - b21) / denomP)) : 0.5;

  // Player 2 chooses q to make Player 1 indifferent:
  // E[u1(A1)] = q*a11 + (1-q)*a12
  // E[u1(A2)] = q*a21 + (1-q)*a22
  // q*(a11 - a21) + (1-q)*(a12 - a22) = 0
  // q* = (a22 - a12) / [ (a11 - a21) - (a12 - a22) ]
  const denomQ = (a11 - a21) - (a12 - a22);
  const qStar = denomQ !== 0 ? Math.max(0, Math.min(1, (a22 - a12) / denomQ)) : 0.5;

  // Sliders state
  const [sliderP, setSliderP] = useState<number>(pStar);
  const [sliderQ, setSliderQ] = useState<number>(qStar);

  // Sync sliders when preset changes
  const handleSelectPreset = (newId: string) => {
    setSelectedPresetId(newId);
    const newPreset = MIXED_PRESETS.find(p => p.id === newId) || MIXED_PRESETS[0];
    const n_a11 = newPreset.payoffs[0][0][0];
    const n_a12 = newPreset.payoffs[0][1][0];
    const n_a21 = newPreset.payoffs[1][0][0];
    const n_a22 = newPreset.payoffs[1][1][0];
    const n_b11 = newPreset.payoffs[0][0][1];
    const n_b12 = newPreset.payoffs[0][1][1];
    const n_b21 = newPreset.payoffs[1][0][1];
    const n_b22 = newPreset.payoffs[1][1][1];
    const dP = (n_b11 - n_b12) - (n_b21 - n_b22);
    const nP = dP !== 0 ? Math.max(0, Math.min(1, (n_b22 - n_b21) / dP)) : 0.5;
    const dQ = (n_a11 - n_a21) - (n_a12 - n_a22);
    const nQ = dQ !== 0 ? Math.max(0, Math.min(1, (n_a22 - n_a12) / dQ)) : 0.5;
    setSliderP(nP);
    setSliderQ(nQ);
  };

  // Expected payoffs given current slider values
  const p = sliderP;
  const q = sliderQ;

  // Expected payoff of Player 1 from playing Action 1 vs Action 2 given q
  const expU1_A1 = q * a11 + (1 - q) * a12;
  const expU1_A2 = q * a21 + (1 - q) * a22;
  const expU1_Total = p * expU1_A1 + (1 - p) * expU1_A2;

  // Expected payoff of Player 2 from playing Action 1 vs Action 2 given p
  const expU2_B1 = p * b11 + (1 - p) * b21;
  const expU2_B2 = p * b12 + (1 - p) * b22;
  const expU2_Total = q * expU2_B1 + (1 - q) * expU2_B2;

  // Is at equilibrium within tolerance?
  const isAtEquilibrium = Math.abs(sliderP - pStar) < 0.03 && Math.abs(sliderQ - qStar) < 0.03;

  // Equilibrium expected payoffs
  const eqU1 = qStar * a11 + (1 - qStar) * a12;
  const eqU2 = pStar * b11 + (1 - pStar) * b21;

  const tikzCode = `% LaTeX TikZ Mixed Strategy Best-Response Graph
% ${preset.name}
\\documentclass{standalone}
\\usepackage{tikz}

\\begin{document}
\\begin{tikzpicture}[scale=4]
  % Axes: q (horizontal, [0, 1]) and p (vertical, [0, 1])
  \\draw[->, thick] (0, 0) -- (1.1, 0) node[right] {$q$ (Rival Prob)};
  \\draw[->, thick] (0, 0) -- (0, 1.1) node[above] {$p$ (Chain Prob)};

  % Equilibrium intersection point
  \\coordinate (MSNE) at (${qStar.toFixed(2)}, ${pStar.toFixed(2)});

  % Player 1 Best Response Correspondence
  \\draw[blue!80, line width=1.5pt] (0, 1) -- (${qStar.toFixed(2)}, 1) -- (${qStar.toFixed(2)}, 0) -- (1, 0);

  % Player 2 Best Response Correspondence
  \\draw[emerald!80!black, line width=1.5pt] (0, 0) -- (0, ${pStar.toFixed(2)}) -- (1, ${pStar.toFixed(2)}) -- (1, 1);

  % Nash Equilibrium marker
  \\fill[red] (MSNE) circle (0.02) node[above right] {MSNE ($q^*=${qStar.toFixed(2)}, $p^*=${pStar.toFixed(2)})};
\\end{tikzpicture}
\\end{document}`;

  const copyTikz = () => {
    navigator.clipboard.writeText(tikzCode);
    setCopiedTikz(true);
    setTimeout(() => setCopiedTikz(false), 2500);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-2xl overflow-hidden space-y-0">
      {/* Archival Header Bar */}
      <div className="bg-[#F7F5F0]/90 dark:bg-slate-950/65 border-b border-stone-200/90 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-stone-500 dark:text-slate-400">
            <span className="text-blue-800 dark:text-blue-400 font-semibold">Mixed Strategy Indifference Engine</span>
            <span aria-hidden="true">·</span>
            <span>{preset.badge}</span>
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-950 dark:text-slate-50 leading-snug">
            {preset.name}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            {preset.description}
          </p>
        </div>

        {/* Preset Selector & LaTeX */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0 flex-wrap">
          <select
            aria-label="Select mixed strategy game scenario"
            value={selectedPresetId}
            onChange={(e) => handleSelectPreset(e.target.value)}
            className="text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-stone-300/90 dark:border-slate-700 rounded-lg px-2.5 py-1.5 min-h-[34px] focus:outline-none focus:ring-2 focus:ring-blue-700 font-medium cursor-pointer"
          >
            {MIXED_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowTikzModal(true)}
            className="text-xs bg-white dark:bg-slate-900 hover:bg-[#FBF9F5] dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-stone-200/90 dark:border-slate-700 px-3 py-1.5 min-h-[34px] rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap"
            title="View LaTeX code"
          >
            LaTeX Code
          </button>
        </div>
      </div>

      {/* Mode Tabs & Action Bar */}
      <div className="bg-white dark:bg-slate-900 border-b border-stone-200/90 dark:border-slate-800 p-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Mixed strategy analysis view"
          className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 text-xs font-medium"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "visualizer"}
            onClick={() => setActiveTab("visualizer")}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === "visualizer"
                ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
            }`}
          >
            1. Probability Sliders
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "indifference_proof"}
            onClick={() => setActiveTab("indifference_proof")}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === "indifference_proof"
                ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
            }`}
          >
            2. Indifference Proof
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setSliderP(pStar);
            setSliderQ(qStar);
          }}
          className="text-xs px-3.5 py-1.5 min-h-[34px] rounded-lg font-semibold bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
        >
          Snap to MSNE (<MathTex math={`p^*=${pStar.toFixed(2)},\\ q^*=${qStar.toFixed(2)}`} />)
        </button>
      </div>

      {activeTab === "visualizer" ? (
        <div className="p-4 sm:p-6 space-y-6">
          {/* Top: 2x2 Matrix with Best Response Cycling Overlays */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Payoff Matrix Display (Theme-Aware Archival) */}
            <div className="lg:col-span-6 bg-[#F7F5F0]/85 dark:bg-slate-950/60 p-4 sm:p-5 rounded-xl border border-stone-200/90 dark:border-slate-800 space-y-3">
              <div className="text-center text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                Column Player · {preset.player2}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-center border-collapse bg-white dark:bg-slate-900 rounded-lg overflow-hidden border border-stone-200/90 dark:border-slate-800" aria-label={`${preset.name} mixed strategy matrix`}>
                  <thead>
                    <tr>
                      <th scope="col" className="p-2.5 text-left text-xs text-stone-600 dark:text-slate-400 border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/70 w-36 font-medium">
                        <span className="text-blue-800 dark:text-blue-400 font-semibold">{preset.player1.split(" ")[0]}</span> ↓ \ <span className="text-emerald-800 dark:text-emerald-400 font-semibold">{preset.player2.split(" ")[0]}</span> →
                      </th>
                      <th scope="col" className="p-2.5 text-xs font-semibold text-slate-900 dark:text-slate-100 border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/80 dark:bg-slate-900">
                        {preset.p2Action1}
                        <div className="text-xs text-emerald-800 dark:text-emerald-300 font-mono tabular-nums mt-0.5">q = {(q * 100).toFixed(0)}%</div>
                      </th>
                      <th scope="col" className="p-2.5 text-xs font-semibold text-slate-900 dark:text-slate-100 border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/80 dark:bg-slate-900">
                        {preset.p2Action2}
                        <div className="text-xs text-stone-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">1−q = {((1 - q) * 100).toFixed(0)}%</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" className="p-2.5 text-xs font-semibold text-slate-900 dark:text-slate-100 border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/80 dark:bg-slate-900 text-left">
                        <div>{preset.p1Action1}</div>
                        <div className="text-xs text-blue-800 dark:text-blue-400 font-mono tabular-nums">p = {(p * 100).toFixed(0)}%</div>
                      </th>
                      <td className="p-3 border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono text-sm tabular-nums">
                        <span className="text-blue-800 dark:text-blue-300 font-bold">{a11}</span>, <span className="text-emerald-800 dark:text-emerald-300 font-bold">{b11}</span>
                      </td>
                      <td className="p-3 border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono text-sm tabular-nums">
                        <span className="text-blue-800 dark:text-blue-300 font-bold">{a12}</span>, <span className="text-emerald-800 dark:text-emerald-300 font-bold">{b12}</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-2.5 text-xs font-semibold text-slate-900 dark:text-slate-100 border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/80 dark:bg-slate-900 text-left">
                        <div>{preset.p1Action2}</div>
                        <div className="text-xs text-stone-500 dark:text-slate-400 font-mono tabular-nums">1−p = {((1 - p) * 100).toFixed(0)}%</div>
                      </th>
                      <td className="p-3 border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono text-sm tabular-nums">
                        <span className="text-blue-800 dark:text-blue-300 font-bold">{a21}</span>, <span className="text-emerald-800 dark:text-emerald-300 font-bold">{b21}</span>
                      </td>
                      <td className="p-3 border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono text-sm tabular-nums">
                        <span className="text-blue-800 dark:text-blue-300 font-bold">{a22}</span>, <span className="text-emerald-800 dark:text-emerald-300 font-bold">{b22}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Best Response Cycling Explainer */}
              <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-stone-200/90 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <div className="font-semibold text-amber-800 dark:text-amber-300">
                  Pure Strategy Cycling
                </div>
                <div className="font-mono text-slate-900 dark:text-slate-100">
                  [{preset.p1Action1.split(" ")[1] || preset.p1Action1}, {preset.p2Action1.split(" ")[1] || preset.p2Action1}] ➔ [{preset.p1Action2.split(" ")[1] || preset.p1Action2}, {preset.p2Action1.split(" ")[1] || preset.p2Action1}] ➔ [{preset.p1Action2.split(" ")[1] || preset.p1Action2}, {preset.p2Action2.split(" ")[1] || preset.p2Action2}] ➔ [{preset.p1Action1.split(" ")[1] || preset.p1Action1}, {preset.p2Action2.split(" ")[1] || preset.p2Action2}] ➔ ↺
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  Every predictable choice gives the rival an uncountered attack. Strategic randomization breaks the cycle.
                </div>
              </div>
            </div>

            {/* Sliders & Real-Time Expected Utility Dashboard */}
            <div className="lg:col-span-6 space-y-4">
              {/* Slider 1: Player 1 Mix (p) */}
              <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-950 dark:text-slate-100">
                  <label htmlFor="msv-slider-p">
                    1. {preset.player1}&apos;s Mix (<MathTex math="p" />)
                  </label>
                  <span className="font-mono tabular-nums bg-blue-800 dark:bg-blue-600 text-white px-2 py-0.5 rounded text-xs">
                    p = {p.toFixed(2)} ({(p * 100).toFixed(0)}% {preset.p1Action1.split(" ")[1] || preset.p1Action1})
                  </span>
                </div>
                <input
                  id="msv-slider-p"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={sliderP}
                  onChange={(e) => setSliderP(parseFloat(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-stone-600 dark:text-slate-400 font-medium tabular-nums">
                  <span>0% ({preset.p1Action2.split(" ")[1] || preset.p1Action2})</span>
                  <span className="text-blue-800 dark:text-blue-300 font-semibold font-mono">p* = {pStar.toFixed(2)}</span>
                  <span>100% ({preset.p1Action1.split(" ")[1] || preset.p1Action1})</span>
                </div>
                {/* Indifference check for Rival */}
                <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-stone-200/90 dark:border-slate-800 text-xs space-y-1" aria-live="polite">
                  <div className="text-stone-500 dark:text-slate-400 font-medium">Impact on Rival&apos;s Expected Payoffs</div>
                  <div className="font-mono tabular-nums flex flex-wrap justify-between gap-2 text-slate-900 dark:text-slate-100">
                    <span>E[Rival({preset.p2Action1.split(" ")[1] || preset.p2Action1})] = <strong>{expU2_B1.toFixed(2)}</strong></span>
                    <span>E[Rival({preset.p2Action2.split(" ")[1] || preset.p2Action2})] = <strong>{expU2_B2.toFixed(2)}</strong></span>
                  </div>
                  <div className="pt-1 text-xs font-semibold">
                    {Math.abs(expU2_B1 - expU2_B2) < 0.05 ? (
                      <span className="text-emerald-800 dark:text-emerald-300">✓ Rival is indifferent (both options yield identical expected return)</span>
                    ) : expU2_B1 > expU2_B2 ? (
                      <span className="text-amber-800 dark:text-amber-300">Rival strictly prefers {preset.p2Action1.split(" ")[1] || preset.p2Action1} ({expU2_B1.toFixed(2)} &gt; {expU2_B2.toFixed(2)})</span>
                    ) : (
                      <span className="text-amber-800 dark:text-amber-300">Rival strictly prefers {preset.p2Action2.split(" ")[1] || preset.p2Action2} ({expU2_B2.toFixed(2)} &gt; {expU2_B1.toFixed(2)})</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Slider 2: Player 2 Mix (q) */}
              <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-950 dark:text-slate-100">
                  <label htmlFor="msv-slider-q">
                    2. {preset.player2}&apos;s Mix (<MathTex math="q" />)
                  </label>
                  <span className="font-mono tabular-nums bg-emerald-700 dark:bg-emerald-600 text-white px-2 py-0.5 rounded text-xs">
                    q = {q.toFixed(2)} ({(q * 100).toFixed(0)}% {preset.p2Action1.split(" ")[1] || preset.p2Action1})
                  </span>
                </div>
                <input
                  id="msv-slider-q"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={sliderQ}
                  onChange={(e) => setSliderQ(parseFloat(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-stone-600 dark:text-slate-400 font-medium tabular-nums">
                  <span>0% ({preset.p2Action2.split(" ")[1] || preset.p2Action2})</span>
                  <span className="text-emerald-800 dark:text-emerald-300 font-semibold font-mono">q* = {qStar.toFixed(2)}</span>
                  <span>100% ({preset.p2Action1.split(" ")[1] || preset.p2Action1})</span>
                </div>
                {/* Indifference check for Chain */}
                <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-stone-200/90 dark:border-slate-800 text-xs space-y-1" aria-live="polite">
                  <div className="text-stone-500 dark:text-slate-400 font-medium">Impact on {preset.player1.split(" ")[0]}&apos;s Expected Payoffs</div>
                  <div className="font-mono tabular-nums flex flex-wrap justify-between gap-2 text-slate-900 dark:text-slate-100">
                    <span>E[{preset.player1.split(" ")[0]}({preset.p1Action1.split(" ")[1] || preset.p1Action1})] = <strong>{expU1_A1.toFixed(2)}</strong></span>
                    <span>E[{preset.player1.split(" ")[0]}({preset.p1Action2.split(" ")[1] || preset.p1Action2})] = <strong>{expU1_A2.toFixed(2)}</strong></span>
                  </div>
                  <div className="pt-1 text-xs font-semibold">
                    {Math.abs(expU1_A1 - expU1_A2) < 0.05 ? (
                      <span className="text-emerald-800 dark:text-emerald-300">✓ {preset.player1.split(" ")[0]} is indifferent (both options yield identical expected return)</span>
                    ) : expU1_A1 > expU1_A2 ? (
                      <span className="text-amber-800 dark:text-amber-300">{preset.player1.split(" ")[0]} strictly prefers {preset.p1Action1.split(" ")[1] || preset.p1Action1} ({expU1_A1.toFixed(2)} &gt; {expU1_A2.toFixed(2)})</span>
                    ) : (
                      <span className="text-amber-800 dark:text-amber-300">{preset.player1.split(" ")[0]} strictly prefers {preset.p1Action2.split(" ")[1] || preset.p1Action2} ({expU1_A2.toFixed(2)} &gt; {expU1_A1.toFixed(2)})</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Equilibrium Status & Expected Payoff Banner */}
          <div
            role="status"
            aria-live="polite"
            className={`p-4 rounded-xl border transition-all text-xs sm:text-sm ${
              isAtEquilibrium
                ? "bg-emerald-50/75 dark:bg-emerald-950/35 border-emerald-200/90 dark:border-emerald-900/60 text-emerald-950 dark:text-emerald-100"
                : "bg-[#F7F5F0]/85 dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 text-slate-800 dark:text-slate-200"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200/80 dark:border-slate-800/80 pb-2 mb-2">
              <div className="font-semibold">
                {isAtEquilibrium
                  ? "★ Mixed Strategy Nash Equilibrium (MSNE) Reached"
                  : "Off-Equilibrium State · Vulnerable to Counter-Exploitation"}
              </div>
              <div className="font-mono font-semibold text-xs flex gap-3 tabular-nums">
                <span className="text-blue-800 dark:text-blue-300">E[u₁] = {expU1_Total.toFixed(2)} {preset.unit}</span>
                <span className="text-emerald-800 dark:text-emerald-300">E[u₂] = {expU2_Total.toFixed(2)} {preset.unit}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                <strong>The Indifference Axiom: </strong>
                In mixed strategy equilibrium, a player randomizes with the exact probability distribution required to make their <strong>opponent indifferent</strong> between opposing pure actions.
              </p>
              {isAtEquilibrium && (
                <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-emerald-200/90 dark:border-emerald-900/60 font-medium text-slate-900 dark:text-slate-100 text-xs">
                  Equilibrium Outcome: <strong>{preset.player1}</strong> randomizes with <MathTex math={`p^* = ${pStar.toFixed(2)}`} /> and earns expected return <strong>{eqU1.toFixed(2)} {preset.unit}</strong>. <strong>{preset.player2}</strong> randomizes with <MathTex math={`q^* = ${qStar.toFixed(2)}`} /> and earns expected return <strong>{eqU2.toFixed(2)} {preset.unit}</strong>.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Tab 2: Step-by-Step Indifference Proof */
        <div className="p-4 sm:p-6 space-y-4 text-xs sm:text-sm">
          <div className="border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 bg-white dark:bg-slate-900 space-y-4">
            <div>
              <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                Mathematical Indifference Principle Proof
              </div>
              <h4 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-100 mt-1">
                Deriving the Exact Equilibrium Mixing Probabilities (<MathTex math="p^*, q^*" />)
              </h4>
            </div>

            {/* Step 1: Solving p* */}
            <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-2">
              <div className="font-semibold text-blue-900 dark:text-blue-300 text-sm">
                Step 1: Solve {preset.player1}&apos;s Probability Mix (<MathTex math="p^*" />) to Make Rival Indifferent
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-xs">
                Let p = Pr({preset.p1Action1}) and (1 − p) = Pr({preset.p1Action2}). {preset.player2}&apos;s expected payoffs from each action are:
              </p>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-stone-200/90 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 space-y-1 tabular-nums">
                <div>E[u₂({preset.p2Action1})] = {b11}·p + {b21}·(1 − p) = {b21} + {b11 - b21}p</div>
                <div>E[u₂({preset.p2Action2})] = {b12}·p + {b22}·(1 − p) = {b22} + {b12 - b22}p</div>
                <div className="pt-1.5 border-t border-stone-200/90 dark:border-slate-800 font-semibold text-blue-900 dark:text-blue-300">
                  Equate: E[u₂({preset.p2Action1})] = E[u₂({preset.p2Action2})]
                </div>
                <div>{b21} + {b11 - b21}p = {b22} + {b12 - b22}p</div>
                <div className="text-emerald-800 dark:text-emerald-300 font-bold text-sm pt-1">
                  ⟹ p* = {pStar.toFixed(2)} ({(pStar * 100).toFixed(0)}% {preset.p1Action1}, {((1 - pStar) * 100).toFixed(0)}% {preset.p1Action2})
                </div>
              </div>
            </div>

            {/* Step 2: Solving q* */}
            <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-2">
              <div className="font-semibold text-emerald-900 dark:text-emerald-300 text-sm">
                Step 2: Solve {preset.player2}&apos;s Probability Mix (<MathTex math="q^*" />) to Make {preset.player1.split(" ")[0]} Indifferent
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-xs">
                Let q = Pr({preset.p2Action1}) and (1 − q) = Pr({preset.p2Action2}). {preset.player1}&apos;s expected payoffs from each action are:
              </p>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-stone-200/90 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 space-y-1 tabular-nums">
                <div>E[u₁({preset.p1Action1})] = {a11}·q + {a12}·(1 − q) = {a12} + {a11 - a12}q</div>
                <div>E[u₁({preset.p1Action2})] = {a21}·q + {a22}·(1 − q) = {a22} + {a21 - a22}q</div>
                <div className="pt-1.5 border-t border-stone-200/90 dark:border-slate-800 font-semibold text-emerald-900 dark:text-emerald-300">
                  Equate: E[u₁({preset.p1Action1})] = E[u₁({preset.p1Action2})]
                </div>
                <div>{a12} + {a11 - a12}q = {a22} + {a21 - a22}q</div>
                <div className="text-blue-800 dark:text-blue-300 font-bold text-sm pt-1">
                  ⟹ q* = {qStar.toFixed(2)} ({(qStar * 100).toFixed(0)}% {preset.p2Action1}, {((1 - qStar) * 100).toFixed(0)}% {preset.p2Action2})
                </div>
              </div>
            </div>

            {/* Step 3: Managerial Intuition */}
            <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-1.5 text-xs">
              <div className="font-semibold text-slate-950 dark:text-slate-100 text-sm">
                Step 3: Executive Strategic Takeaway
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong>Why the asymmetric mixing? </strong>{preset.intuitiveReason}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* LaTeX Modal */}
      {showTikzModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="msv-tikz-modal-title"
        >
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full border border-stone-200/90 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-5 py-4 bg-[#FBF9F5] dark:bg-slate-900 border-b border-stone-200/90 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h4 id="msv-tikz-modal-title" className="font-serif font-semibold text-base text-slate-950 dark:text-slate-50">
                  LaTeX Best Response Graph Generator
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">Copy &amp; compile directly in Overleaf or LaTeX Beamer</p>
              </div>
              <button
                type="button"
                onClick={() => setShowTikzModal(false)}
                aria-label="Close LaTeX modal"
                className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white text-sm font-semibold px-2.5 py-1.5 rounded-lg hover:bg-stone-200/60 dark:hover:bg-slate-800 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 font-mono text-xs bg-slate-950 text-slate-100">
              <pre className="whitespace-pre-wrap">{tikzCode}</pre>
            </div>

            <div className="px-5 py-3.5 bg-[#F7F5F0]/90 dark:bg-slate-900 border-t border-stone-200/90 dark:border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs text-stone-600 dark:text-slate-400 font-sans">
                {copiedTikz ? "Copied to clipboard" : "Ready to paste into LaTeX document"}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={copyTikz}
                  className="px-4 py-1.5 min-h-[36px] bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copiedTikz ? "Copied" : "Copy LaTeX"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowTikzModal(false)}
                  className="px-3.5 py-1.5 min-h-[36px] bg-white dark:bg-slate-800 hover:bg-stone-100 dark:hover:bg-slate-700 border border-stone-200/90 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-medium cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

