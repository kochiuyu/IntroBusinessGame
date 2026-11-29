import React, { useState, useEffect } from "react";
import { MathTex } from "./MathTex";

export interface GameTreePreset {
  id: string;
  name: string;
  badge: string;
  player1: string; // Root player
  player2: string; // Subsequent player
  node1ActionA: string; // Leads to Node 2 (e.g., "Enter")
  node1ActionB: string; // Terminal (e.g., "Stay Out")
  node2ActionA: string; // e.g., "Accommodate"
  node2ActionB: string; // e.g., "Fight"
  payoffNode1B: [number, number]; // Payoffs if Node 1 takes Action B (e.g., Stay Out: (0, 5))
  payoffNode2A: [number, number]; // Payoffs if Node 2 takes Action A (e.g., Accommodate: (2, 2))
  payoffNode2B: [number, number]; // Payoffs if Node 2 takes Action B (e.g., Fight: (-1, -1))
  unit: string;
  description: string;
  executiveTakeaway: string;
}

const PRESETS: GameTreePreset[] = [
  {
    id: "entry_deterrence",
    name: "Classic Market Entry Game (Class 3 Baseline)",
    badge: "Core Lecture Model",
    player1: "Entrant (E)",
    player2: "Incumbent (I)",
    node1ActionA: "Enter Market",
    node1ActionB: "Stay Out",
    node2ActionA: "Accommodate (Share)",
    node2ActionB: "Fight (Price War)",
    payoffNode1B: [0, 5],
    payoffNode2A: [2, 2],
    payoffNode2B: [-1, -1],
    unit: "$M Profit",
    description: "An Entrant decides whether to challenge a monopolistic Incumbent. The Incumbent threatens an aggressive price war if entry occurs.",
    executiveTakeaway: "Because 2 > -1, Incumbent will rationally Accommodate once entry occurs. Incumbent's threat to Fight is non-credible cheap talk. Rational Entrant anticipates this and Enters."
  },
  {
    id: "acquisition_bluff",
    name: "Startup Acquisition Bluff (Class 3 Case)",
    badge: "Tech M&A Case",
    player1: "Startup Founder",
    player2: "Tech Acquirer",
    node1ActionA: "Demand $8M (Counter-offer)",
    node1ActionB: "Accept $5M Offer",
    node2ActionA: "Concede & Pay $8M",
    node2ActionB: "Refuse & Call Bluff",
    payoffNode1B: [5, 10],
    payoffNode2A: [8, 7],
    payoffNode2B: [0, 6],
    unit: "$M Value",
    description: "A startup founder threatens to walk away into bankruptcy if the tech giant doesn't raise its offer from $5M to $8M.",
    executiveTakeaway: "When Acquirer refuses the $8M demand, Startup founder earns $0 if walking away vs taking $5M when cornered. Acquirer backward-induces that founder cannot credibly walk away."
  },
  {
    id: "commitment_capacity",
    name: "Credible Entry Deterrence with Sunk Capital",
    badge: "Dixit Commitment",
    player1: "Entrant (E)",
    player2: "Incumbent (I)",
    node1ActionA: "Enter Market",
    node1ActionB: "Stay Out",
    node2ActionA: "Accommodate",
    node2ActionB: "Fight (Pre-built Capacity)",
    payoffNode1B: [0, 6],
    payoffNode2A: [1, 2],
    payoffNode2B: [-2, 3],
    unit: "$M Profit",
    description: "Incumbent spent $2B in irreversible capital beforehand. With zero marginal cost, Fighting yields +3 while Accommodating yields only 2.",
    executiveTakeaway: "With commitment, Fighting becomes the Incumbent's dominant choice (3 > 2). Entrant sees that entry yields -2 < 0 (Stay Out), so deterrence succeeds!"
  }
];

export const GameTreeDiagram: React.FC<{
  initialPresetId?: string;
  showTikzExport?: boolean;
}> = ({ initialPresetId = "entry_deterrence", showTikzExport = true }) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPresetId);
  const [step, setStep] = useState<number>(3); // 0: unpruned, 1: solve Node 2, 2: solve Node 1, 3: full SPNE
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

  const preset = PRESETS.find(p => p.id === selectedPresetId) || PRESETS[0];

  // Mathematical Backward Induction calculations
  const incumbentOptimalAction = preset.payoffNode2A[1] >= preset.payoffNode2B[1] ? "A" : "B";
  const node2ContinuationPayoff = incumbentOptimalAction === "A" ? preset.payoffNode2A : preset.payoffNode2B;

  const entrantPayoffIfActionA = node2ContinuationPayoff[0];
  const entrantPayoffIfActionB = preset.payoffNode1B[0];
  const entrantOptimalAction = entrantPayoffIfActionA >= entrantPayoffIfActionB ? "A" : "B";

  // Step state flags
  const isNode2Solved = step >= 1;
  const isNode1Solved = step >= 2;
  const isSpneHighlighted = step >= 3;

  // Pruning states
  const isNode2PrunedB = isNode2Solved && incumbentOptimalAction === "A"; // Fight pruned
  const isNode2PrunedA = isNode2Solved && incumbentOptimalAction === "B"; // Accommodate pruned

  const isNode1PrunedB = isNode1Solved && entrantOptimalAction === "A"; // Stay Out pruned
  const isNode1PrunedA = isNode1Solved && entrantOptimalAction === "B"; // Enter pruned

  // Generate TikZ Code
  const tikzCode = `% LaTeX TikZ Extensive Form Game Tree
% Generated for ${preset.name}
\\documentclass{standalone}
\\usepackage{tikz}
\\usetikzlibrary{calc,trees}

\\begin{document}
\\begin{tikzpicture}[
  scale=1.5,
  decision node/.style={circle, fill=blue!10, draw=blue!80, line width=1.2pt, minimum size=1.1cm, font=\\small\\bfseries},
  subgame node/.style={circle, fill=indigo!10, draw=indigo!80, line width=1.2pt, minimum size=1.1cm, font=\\small\\bfseries},
  terminal/.style={rectangle, rounded corners=3pt, fill=slate!10, draw=slate!40, inner sep=4pt, font=\\footnotesize},
  spne branch/.style={draw=emerald!80!black, line width=2.4pt},
  pruned branch/.style={draw=red!70, dashed, line width=1pt},
  normal branch/.style={draw=slate!70, line width=1.2pt}
]

  % Coordinates
  \\coordinate (N1) at (0, 0);
  \\coordinate (N2) at (3.5, 1.2);
  \\coordinate (T_StayOut) at (3.5, -1.2);
  \\coordinate (T_Acc) at (7, 2.0);
  \\coordinate (T_Fight) at (7, 0.4);

  % Branches from Node 1
  \\draw[${entrantOptimalAction === "A" ? "spne branch" : "pruned branch"}] 
    (N1) -- node[above left, font=\\small] {${preset.node1ActionA}} (N2);
  \\draw[${entrantOptimalAction === "B" ? "spne branch" : "pruned branch"}] 
    (N1) -- node[below left, font=\\small] {${preset.node1ActionB}} (T_StayOut);

  % Branches from Node 2
  \\draw[${incumbentOptimalAction === "A" ? "spne branch" : "pruned branch"}] 
    (N2) -- node[above left, font=\\small] {${preset.node2ActionA}} (T_Acc);
  \\draw[${incumbentOptimalAction === "B" ? "spne branch" : "pruned branch"}] 
    (N2) -- node[below left, font=\\small] {${preset.node2ActionB}} (T_Fight);

  % Decision Nodes
  \\node[decision node] at (N1) {${preset.player1.split(" ")[0]}};
  \\node[subgame node] at (N2) {${preset.player2.split(" ")[0]}};

  % Terminal Nodes & Payoffs
  \\node[terminal, right] at (T_StayOut) {(${preset.payoffNode1B[0]}, ${preset.payoffNode1B[1]})};
  \\node[terminal, right] at (T_Acc) {(${preset.payoffNode2A[0]}, ${preset.payoffNode2A[1]}) ${incumbentOptimalAction === "A" ? "\\textbf{[SPNE]}" : ""}};
  \\node[terminal, right] at (T_Fight) {(${preset.payoffNode2B[0]}, ${preset.payoffNode2B[1]}) ${incumbentOptimalAction === "B" ? "\\textbf{[SPNE]}" : ""}};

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
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Extensive-Form Game Tree</span>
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

        {/* Action Controls & Presets */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0 flex-wrap">
          <select
            aria-label="Select extensive-form game tree scenario"
            value={selectedPresetId}
            onChange={(e) => {
              setSelectedPresetId(e.target.value);
              setStep(3);
            }}
            className="text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-stone-300/90 dark:border-slate-700 rounded-lg px-2.5 py-1.5 min-h-[34px] focus:outline-none focus:ring-2 focus:ring-blue-700 font-medium cursor-pointer"
          >
            {PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {showTikzExport && (
            <button
              type="button"
              onClick={() => setShowTikzModal(true)}
              className="text-xs bg-white dark:bg-slate-900 hover:bg-[#FBF9F5] dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-stone-200/90 dark:border-slate-700 px-3 py-1.5 min-h-[34px] rounded-lg font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              title="View LaTeX TikZ code for this game tree"
            >
              TikZ Code
            </button>
          )}
        </div>
      </div>

      {/* Stepper Toolbar */}
      <div className="bg-white dark:bg-slate-900 border-b border-stone-200/90 dark:border-slate-800 p-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        {/* Step Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
          <span className="text-stone-500 dark:text-slate-400 mr-1 text-xs font-medium">Solve step:</span>
          <button
            type="button"
            aria-pressed={step === 0}
            onClick={() => setStep(0)}
            className={`px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              step === 0
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                : "bg-[#F7F5F0]/80 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
            }`}
          >
            0. Unsolved Tree
          </button>
          <button
            type="button"
            aria-pressed={step === 1}
            onClick={() => setStep(1)}
            className={`px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              step === 1
                ? "bg-blue-800 dark:bg-blue-600 text-white font-semibold"
                : "bg-[#F7F5F0]/80 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
            }`}
          >
            1. Prune Node 2 ({preset.player2.split(" ")[0]})
          </button>
          <button
            type="button"
            aria-pressed={step === 2}
            onClick={() => setStep(2)}
            className={`px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              step === 2
                ? "bg-blue-800 dark:bg-blue-600 text-white font-semibold"
                : "bg-[#F7F5F0]/80 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
            }`}
          >
            2. Fold Back to Node 1 ({preset.player1.split(" ")[0]})
          </button>
          <button
            type="button"
            aria-pressed={step === 3}
            onClick={() => setStep(3)}
            className={`px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              step === 3
                ? "bg-emerald-700 dark:bg-emerald-600 text-white font-semibold"
                : "bg-[#F7F5F0]/80 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
            }`}
          >
            3. Full SPNE Outcome
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-700 dark:text-slate-300 ml-auto">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-blue-600" aria-hidden="true"></span>
            <span>{preset.player1} (<MathTex math="u_1" />)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600" aria-hidden="true"></span>
            <span>{preset.player2} (<MathTex math="u_2" />)</span>
          </div>
        </div>
      </div>

      {/* Main Vector SVG Game Tree Diagram */}
      <div className="p-4 sm:p-6 bg-slate-900/95 overflow-x-auto flex justify-center items-center">
        <svg
          viewBox="0 0 760 380"
          className="w-full max-w-3xl select-none"
          style={{ minWidth: "620px" }}
          role="img"
          aria-label={`${preset.name} extensive-form game tree diagram`}
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="node1Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="node2Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
            <linearGradient id="spneBranchGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <filter id="dropShadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.4" />
            </filter>
            <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background grid dots for blueprint aesthetic */}
          <pattern id="bgGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#334155" opacity="0.4" />
          </pattern>
          <rect width="760" height="380" fill="url(#bgGrid)" rx="12" />

          {/* ========================================================
              BRANCH LINES
             ======================================================== */}

          {/* Branch 1A: Node 1 -> Node 2 (Enter Market) */}
          <g>
            <path
              d="M 110 180 C 180 180, 220 100, 310 100"
              fill="none"
              stroke={
                isNode1Solved && entrantOptimalAction === "A"
                  ? "#10b981"
                  : isNode1PrunedA
                  ? "#ef4444"
                  : "#64748b"
              }
              strokeWidth={isNode1Solved && entrantOptimalAction === "A" ? 5 : 2.5}
              strokeDasharray={isNode1PrunedA ? "4,4" : undefined}
              opacity={isNode1PrunedA ? 0.35 : 1}
              filter={isNode1Solved && entrantOptimalAction === "A" ? "url(#glowGreen)" : undefined}
            />
            {/* Action Label */}
            <rect
              x="170"
              y="118"
              width="100"
              height="24"
              rx="6"
              fill="#0f172a"
              stroke={
                isNode1Solved && entrantOptimalAction === "A"
                  ? "#10b981"
                  : isNode1PrunedA
                  ? "#ef4444"
                  : "#334155"
              }
              strokeWidth="1.2"
              opacity={isNode1PrunedA ? 0.4 : 1}
            />
            <text
              x="220"
              y="134"
              textAnchor="middle"
              fill={isNode1Solved && entrantOptimalAction === "A" ? "#34d399" : "#f1f5f9"}
              fontSize="11"
              fontWeight="bold"
            >
              {preset.node1ActionA}
            </text>
            {/* Pruning Cross Mark */}
            {isNode1PrunedA && (
              <g transform="translate(220, 130)">
                <line x1="-12" y1="-8" x2="12" y2="8" stroke="#ef4444" strokeWidth="3" />
                <line x1="-12" y1="8" x2="12" y2="-8" stroke="#ef4444" strokeWidth="3" />
              </g>
            )}
          </g>

          {/* Branch 1B: Node 1 -> Terminal Stay Out */}
          <g>
            <path
              d="M 110 180 C 180 180, 220 270, 310 270 L 510 270"
              fill="none"
              stroke={
                isNode1Solved && entrantOptimalAction === "B"
                  ? "#10b981"
                  : isNode1PrunedB
                  ? "#ef4444"
                  : "#64748b"
              }
              strokeWidth={isNode1Solved && entrantOptimalAction === "B" ? 5 : 2.5}
              strokeDasharray={isNode1PrunedB ? "4,4" : undefined}
              opacity={isNode1PrunedB ? 0.35 : 1}
            />
            {/* Action Label */}
            <rect
              x="170"
              y="218"
              width="90"
              height="24"
              rx="6"
              fill="#0f172a"
              stroke={
                isNode1Solved && entrantOptimalAction === "B"
                  ? "#10b981"
                  : isNode1PrunedB
                  ? "#ef4444"
                  : "#334155"
              }
              strokeWidth="1.2"
              opacity={isNode1PrunedB ? 0.4 : 1}
            />
            <text
              x="215"
              y="234"
              textAnchor="middle"
              fill={isNode1Solved && entrantOptimalAction === "B" ? "#34d399" : "#f1f5f9"}
              fontSize="11"
              fontWeight="bold"
            >
              {preset.node1ActionB}
            </text>
            {/* Pruning Slash Marks if Pruned */}
            {isNode1PrunedB && (
              <g transform="translate(260, 255)">
                <line x1="-10" y1="-10" x2="10" y2="10" stroke="#ef4444" strokeWidth="3.5" />
                <line x1="-4" y1="-10" x2="16" y2="10" stroke="#ef4444" strokeWidth="3.5" />
                <text x="18" y="4" fill="#fca5a5" fontSize="11" fontWeight="bold">
                  Pruned ({entrantPayoffIfActionB} &lt; {entrantPayoffIfActionA})
                </text>
              </g>
            )}
          </g>

          {/* Branch 2A: Node 2 -> Terminal Accommodate */}
          <g>
            <path
              d="M 330 100 C 400 100, 440 50, 520 50"
              fill="none"
              stroke={
                isNode2Solved && incumbentOptimalAction === "A"
                  ? "#10b981"
                  : isNode2PrunedA
                  ? "#ef4444"
                  : "#64748b"
              }
              strokeWidth={isNode2Solved && incumbentOptimalAction === "A" ? 5 : 2.5}
              strokeDasharray={isNode2PrunedA ? "4,4" : undefined}
              opacity={isNode2PrunedA ? 0.35 : 1}
              filter={isNode2Solved && incumbentOptimalAction === "A" ? "url(#glowGreen)" : undefined}
            />
            {/* Action Label */}
            <rect
              x="385"
              y="55"
              width="105"
              height="24"
              rx="6"
              fill="#0f172a"
              stroke={
                isNode2Solved && incumbentOptimalAction === "A"
                  ? "#10b981"
                  : isNode2PrunedA
                  ? "#ef4444"
                  : "#334155"
              }
              strokeWidth="1.2"
              opacity={isNode2PrunedA ? 0.4 : 1}
            />
            <text
              x="437"
              y="71"
              textAnchor="middle"
              fill={isNode2Solved && incumbentOptimalAction === "A" ? "#34d399" : "#f1f5f9"}
              fontSize="11"
              fontWeight="bold"
            >
              {preset.node2ActionA}
            </text>
            {/* Pruning if A is pruned */}
            {isNode2PrunedA && (
              <g transform="translate(437, 67)">
                <line x1="-10" y1="-8" x2="10" y2="8" stroke="#ef4444" strokeWidth="3" />
                <line x1="-10" y1="8" x2="10" y2="-8" stroke="#ef4444" strokeWidth="3" />
              </g>
            )}
          </g>

          {/* Branch 2B: Node 2 -> Terminal Fight */}
          <g>
            <path
              d="M 330 100 C 400 100, 440 150, 520 150"
              fill="none"
              stroke={
                isNode2Solved && incumbentOptimalAction === "B"
                  ? "#10b981"
                  : isNode2PrunedB
                  ? "#ef4444"
                  : "#64748b"
              }
              strokeWidth={isNode2Solved && incumbentOptimalAction === "B" ? 5 : 2.5}
              strokeDasharray={isNode2PrunedB ? "4,4" : undefined}
              opacity={isNode2PrunedB ? 0.35 : 1}
            />
            {/* Action Label */}
            <rect
              x="385"
              y="115"
              width="105"
              height="24"
              rx="6"
              fill="#0f172a"
              stroke={
                isNode2Solved && incumbentOptimalAction === "B"
                  ? "#10b981"
                  : isNode2PrunedB
                  ? "#ef4444"
                  : "#334155"
              }
              strokeWidth="1.2"
              opacity={isNode2PrunedB ? 0.4 : 1}
            />
            <text
              x="437"
              y="131"
              textAnchor="middle"
              fill={isNode2Solved && incumbentOptimalAction === "B" ? "#34d399" : "#f1f5f9"}
              fontSize="11"
              fontWeight="bold"
            >
              {preset.node2ActionB}
            </text>
            {/* Pruning Double Slashes if Fight is Pruned */}
            {isNode2PrunedB && (
              <g transform="translate(470, 142)">
                <line x1="-8" y1="-10" x2="8" y2="10" stroke="#ef4444" strokeWidth="3.5" />
                <line x1="-2" y1="-10" x2="14" y2="10" stroke="#ef4444" strokeWidth="3.5" />
                <text x="18" y="4" fill="#fca5a5" fontSize="11" fontWeight="bold">
                  Pruned ({preset.payoffNode2B[1]} &lt; {preset.payoffNode2A[1]})
                </text>
              </g>
            )}
          </g>

          {/* ========================================================
              DECISION NODES
             ======================================================== */}

          {/* Node 1: Entrant */}
          <g transform="translate(100, 180)" filter="url(#dropShadow)">
            <circle
              r="24"
              fill="url(#node1Gradient)"
              stroke="#60a5fa"
              strokeWidth="2.5"
            />
            <text
              textAnchor="middle"
              y="-32"
              fill="#93c5fd"
              fontSize="11"
              fontWeight="bold"
            >
              Node 1
            </text>
            <text
              textAnchor="middle"
              y="-18"
              fill="#ffffff"
              fontSize="11"
              fontWeight="extrabold"
            >
              {preset.player1.split(" ")[0]}
            </text>
            <text
              textAnchor="middle"
              y="5"
              fill="#ffffff"
              fontSize="13"
              fontWeight="bold"
            >
              N₁
            </text>
          </g>

          {/* Node 2: Incumbent */}
          <g transform="translate(325, 100)" filter="url(#dropShadow)">
            <circle
              r="24"
              fill="url(#node2Gradient)"
              stroke="#a5b4fc"
              strokeWidth="2.5"
            />
            <text
              textAnchor="middle"
              y="-32"
              fill="#c7d2fe"
              fontSize="11"
              fontWeight="bold"
            >
              Node 2 (Subgame)
            </text>
            <text
              textAnchor="middle"
              y="-18"
              fill="#ffffff"
              fontSize="11"
              fontWeight="extrabold"
            >
              {preset.player2.split(" ")[0]}
            </text>
            <text
              textAnchor="middle"
              y="5"
              fill="#ffffff"
              fontSize="13"
              fontWeight="bold"
            >
              N₂
            </text>

            {/* Continuation Value Bubble when Step >= 1 */}
            {isNode2Solved && (
              <g transform="translate(0, 36)">
                <rect
                  x="-64"
                  y="0"
                  width="128"
                  height="22"
                  rx="5"
                  fill="#1e1b4b"
                  stroke="#818cf8"
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="15"
                  textAnchor="middle"
                  fill="#e0e7ff"
                  fontSize="10.5"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  Continuation: ({node2ContinuationPayoff[0]}, {node2ContinuationPayoff[1]})
                </text>
              </g>
            )}
          </g>

          {/* ========================================================
              TERMINAL NODES & PAYOFF BOXES
             ======================================================== */}

          {/* Terminal 1: Accommodate Outcome */}
          <g transform="translate(530, 34)" filter="url(#dropShadow)">
            {/* SPNE Highlight Ring */}
            {isSpneHighlighted && incumbentOptimalAction === "A" && entrantOptimalAction === "A" && (
              <rect
                x="-8"
                y="-6"
                width="206"
                height="50"
                rx="10"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                filter="url(#glowGreen)"
              />
            )}
            <rect
              x="-4"
              y="-2"
              width="198"
              height="42"
              rx="8"
              fill="#0f172a"
              stroke={
                isSpneHighlighted && incumbentOptimalAction === "A" && entrantOptimalAction === "A"
                  ? "#10b981"
                  : "#334155"
              }
              strokeWidth="1.5"
            />
            {/* Terminal Bullet */}
            <circle cx="-16" cy="18" r="5" fill="#10b981" />

            {/* Payoff Numbers */}
            <text x="8" y="16" fill="#cbd5e1" fontSize="11" fontWeight="bold">
              Payoff:
            </text>
            <text x="58" y="16" fill="#93c5fd" fontSize="12" fontWeight="extrabold" fontFamily="monospace">
              u₁ = {preset.payoffNode2A[0]}
            </text>
            <text x="108" y="16" fill="#cbd5e1" fontSize="11">
              ,
            </text>
            <text x="118" y="16" fill="#6ee7b7" fontSize="12" fontWeight="extrabold" fontFamily="monospace">
              u₂ = {preset.payoffNode2A[1]}
            </text>

            {/* SPNE Tag */}
            {incumbentOptimalAction === "A" && entrantOptimalAction === "A" && (
              <text x="8" y="33" fill="#6ee7b7" fontSize="10.5" fontWeight="bold">
                ★ Unique SPNE Equilibrium
              </text>
            )}
          </g>

          {/* Terminal 2: Fight Outcome */}
          <g transform="translate(530, 134)" filter="url(#dropShadow)">
            <rect
              x="-4"
              y="-2"
              width="198"
              height="42"
              rx="8"
              fill="#0f172a"
              stroke={isNode2PrunedB ? "#ef4444" : "#334155"}
              strokeWidth="1.5"
              opacity={isNode2PrunedB ? 0.5 : 1}
            />
            <circle cx="-16" cy="18" r="5" fill={isNode2PrunedB ? "#ef4444" : "#64748b"} />

            <text x="8" y="16" fill="#cbd5e1" fontSize="11" fontWeight="bold">
              Payoff:
            </text>
            <text x="58" y="16" fill="#93c5fd" fontSize="12" fontWeight="extrabold" fontFamily="monospace">
              u₁ = {preset.payoffNode2B[0]}
            </text>
            <text x="108" y="16" fill="#cbd5e1" fontSize="11">
              ,
            </text>
            <text x="118" y="16" fill="#6ee7b7" fontSize="12" fontWeight="extrabold" fontFamily="monospace">
              u₂ = {preset.payoffNode2B[1]}
            </text>

            <text x="8" y="33" fill="#fca5a5" fontSize="10.5" fontWeight="semibold">
              {isNode2PrunedB ? "Pruned: Non-credible threat" : "Price War Outcome"}
            </text>
          </g>

          {/* Terminal 3: Stay Out Outcome */}
          <g transform="translate(530, 254)" filter="url(#dropShadow)">
            {/* SPNE Highlight Ring if Stay Out is equilibrium */}
            {isSpneHighlighted && entrantOptimalAction === "B" && (
              <rect
                x="-8"
                y="-6"
                width="206"
                height="50"
                rx="10"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                filter="url(#glowGreen)"
              />
            )}
            <rect
              x="-4"
              y="-2"
              width="198"
              height="42"
              rx="8"
              fill="#0f172a"
              stroke={isNode1PrunedB ? "#ef4444" : "#334155"}
              strokeWidth="1.5"
              opacity={isNode1PrunedB ? 0.5 : 1}
            />
            <circle cx="-16" cy="18" r="5" fill={isNode1PrunedB ? "#ef4444" : "#64748b"} />

            <text x="8" y="16" fill="#cbd5e1" fontSize="11" fontWeight="bold">
              Payoff:
            </text>
            <text x="58" y="16" fill="#93c5fd" fontSize="12" fontWeight="extrabold" fontFamily="monospace">
              u₁ = {preset.payoffNode1B[0]}
            </text>
            <text x="108" y="16" fill="#cbd5e1" fontSize="11">
              ,
            </text>
            <text x="118" y="16" fill="#6ee7b7" fontSize="12" fontWeight="extrabold" fontFamily="monospace">
              u₂ = {preset.payoffNode1B[1]}
            </text>

            <text x="8" y="33" fill="#cbd5e1" fontSize="10.5" fontWeight="medium">
              Monopoly Preserved (No Entry)
            </text>
          </g>
        </svg>
      </div>

      {/* Step Explanation & Backward Induction Breakdown Card */}
      <div className="p-4 sm:p-5 bg-[#F7F5F0]/85 dark:bg-slate-950/55 border-t border-stone-200/90 dark:border-slate-800 space-y-3" aria-live="polite">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200/90 dark:border-slate-800 pb-2.5">
          <div className="text-xs font-semibold text-slate-950 dark:text-slate-100 flex items-center gap-2">
            <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400">
              0{step}
            </span>
            <span aria-hidden="true" className="text-stone-300 dark:text-slate-700">·</span>
            <span>
              {step === 0 && "Initial Extensive-Form Game Tree (Forward Direction)"}
              {step === 1 && "Solve Incumbent's Subgame at Node 2 (Backward Reasoning)"}
              {step === 2 && "Fold Continuation Value to Entrant at Node 1"}
              {step === 3 && "Unique Subgame Perfect Nash Equilibrium (SPNE)"}
            </span>
          </div>

          <div className="flex items-center gap-1.5 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg bg-white dark:bg-slate-900 border border-stone-300/90 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#FBF9F5] dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => setStep(Math.min(3, step + 1))}
              disabled={step === 3}
              className="px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
          {step === 0 && (
            <p>
              In sequential games, moves occur chronologically: <strong>{preset.player1}</strong> chooses first between <em>{preset.node1ActionA}</em> and <em>{preset.node1ActionB}</em>. If <em>{preset.node1ActionA}</em> is chosen, <strong>{preset.player2}</strong> observes this and selects between <em>{preset.node2ActionA}</em> and <em>{preset.node2ActionB}</em>.
            </p>
          )}

          {step === 1 && (
            <div className="space-y-2">
              <p>
                <strong>Backward Induction Rule 1:</strong> Always solve the terminal decision node first. At Node 2, {preset.player2} compares their own payoffs:
              </p>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-stone-200/90 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 space-y-1 tabular-nums">
                <div>• u₂({preset.node2ActionA}) = <strong>{preset.payoffNode2A[1]}</strong></div>
                <div>• u₂({preset.node2ActionB}) = <strong>{preset.payoffNode2B[1]}</strong></div>
                <div className="text-emerald-800 dark:text-emerald-300 font-semibold pt-1">
                  {preset.payoffNode2A[1] > preset.payoffNode2B[1] ? (
                    `⇒ ${preset.payoffNode2A[1]} > ${preset.payoffNode2B[1]}: Rational choice is ${preset.node2ActionA}. Prune ${preset.node2ActionB}.`
                  ) : (
                    `⇒ ${preset.payoffNode2B[1]} > ${preset.payoffNode2A[1]}: Rational choice is ${preset.node2ActionB}. Prune ${preset.node2ActionA}.`
                  )}
                </div>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Any pre-play threat to choose the pruned branch is <em>dynamically inconsistent</em> (cheap talk), because when the decision actually arrives, carrying out the threat harms the player.
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-2">
              <p>
                <strong>Backward Induction Rule 2:</strong> Fold back the continuation payoff. {preset.player1} looks forward and knows that choosing <em>{preset.node1ActionA}</em> will trigger <em>{incumbentOptimalAction === "A" ? preset.node2ActionA : preset.node2ActionB}</em>, resulting in continuation payoff <strong>{entrantPayoffIfActionA}</strong>.
              </p>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-stone-200/90 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 space-y-1 tabular-nums">
                <div>• If {preset.node1ActionA}: u₁ = <strong>{entrantPayoffIfActionA}</strong> (anticipating Node 2 subgame reaction)</div>
                <div>• If {preset.node1ActionB}: u₁ = <strong>{entrantPayoffIfActionB}</strong></div>
                <div className="text-blue-800 dark:text-blue-300 font-semibold pt-1">
                  {entrantPayoffIfActionA >= entrantPayoffIfActionB ? (
                    `⇒ ${entrantPayoffIfActionA} > ${entrantPayoffIfActionB}: Rational choice is ${preset.node1ActionA}. Prune ${preset.node1ActionB}.`
                  ) : (
                    `⇒ ${entrantPayoffIfActionB} > ${entrantPayoffIfActionA}: Rational choice is ${preset.node1ActionB}. Prune ${preset.node1ActionA}.`
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-2.5">
              <div className="p-3.5 bg-emerald-50/75 dark:bg-emerald-950/40 border border-emerald-200/90 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100 text-xs sm:text-sm">
                <strong>Subgame Perfect Nash Equilibrium (SPNE): </strong>
                <span className="font-mono font-bold">
                  ({entrantOptimalAction === "A" ? preset.node1ActionA : preset.node1ActionB}, {incumbentOptimalAction === "A" ? preset.node2ActionA : preset.node2ActionB})
                </span>
                <span className="ml-2 font-mono tabular-nums text-emerald-900 dark:text-emerald-200">
                  yielding Payoffs ({entrantOptimalAction === "A" ? (incumbentOptimalAction === "A" ? preset.payoffNode2A[0] : preset.payoffNode2B[0]) : preset.payoffNode1B[0]}, {entrantOptimalAction === "A" ? (incumbentOptimalAction === "A" ? preset.payoffNode2A[1] : preset.payoffNode2B[1]) : preset.payoffNode1B[1]}) {preset.unit}
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium bg-white dark:bg-slate-900 p-3 rounded-lg border border-stone-200/90 dark:border-slate-800">
                <strong>Executive Takeaway: </strong>{preset.executiveTakeaway}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* TikZ Code Modal */}
      {showTikzModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gametree-tikz-modal-title"
        >
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full border border-stone-200/90 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-5 py-4 bg-[#FBF9F5] dark:bg-slate-900 border-b border-stone-200/90 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h4 id="gametree-tikz-modal-title" className="font-serif font-semibold text-base text-slate-950 dark:text-slate-50">
                  LaTeX TikZ Game Tree Generator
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
                  {copiedTikz ? "Copied" : "Copy TikZ Code"}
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

