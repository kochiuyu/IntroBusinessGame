import React, { useState, useMemo, useEffect } from "react";
import { MathTex } from "./MathTex";

export interface MatrixPreset {
  id: string;
  name: string;
  badge: string;
  isDominanceSolvable: boolean;
  player1: string;
  player2: string;
  p1Actions: string[];
  p2Actions: string[];
  // payoffs[row][col] = [u1, u2]
  payoffs: [number, number][][];
  unit: string;
  description: string;
  // Step-by-step elimination sequence
  eliminationSteps: {
    target: "row" | "col";
    index: number;
    actionName: string;
    dominatedBy: string;
    explanation: string;
  }[];
  equilibriumExplanation: string;
}

const MATRIX_PRESETS: MatrixPreset[] = [
  {
    id: "classic_3x3",
    name: "Classic 3×3 Dominance Solvable Competition",
    badge: "Core Lecture Model",
    isDominanceSolvable: true,
    player1: "Alpha Corp (Row)",
    player2: "Beta Tech (Column)",
    p1Actions: ["High R&D (Top)", "Med R&D (Mid)", "Low R&D (Low)"],
    p2Actions: ["Aggressive (L)", "Balanced (C)", "Passive (R)"],
    unit: "$M Net Profit",
    description: "Both firms decide annual strategic R&D and market posture simultaneously. Through iterated elimination, unviable options vanish until a single equilibrium emerges.",
    payoffs: [
      // Top: High R&D
      [[7, 3], [8, 7], [10, 4]],
      // Mid: Med R&D
      [[5, 4], [6, 5], [9, 2]],
      // Low: Low R&D
      [[2, 5], [3, 6], [4, 1]]
    ],
    eliminationSteps: [
      {
        target: "row",
        index: 2,
        actionName: "Low R&D (Low)",
        dominatedBy: "High R&D (Top)",
        explanation: "Round 1 (Player 1): Compare 'Low R&D' to 'High R&D'. Against Aggressive: 2 < 7; against Balanced: 3 < 8; against Passive: 4 < 10. 'Low R&D' is strictly dominated across every possible move of Beta Tech and is eliminated!"
      },
      {
        target: "col",
        index: 2,
        actionName: "Passive (R)",
        dominatedBy: "Balanced (C)",
        explanation: "Round 2 (Player 2): Knowing rational Alpha will never play Low R&D, Beta evaluates remaining rows [Top, Mid]. Compare Passive to Balanced: on Top, 4 < 7; on Mid, 2 < 5. 'Passive' is strictly dominated and eliminated!"
      },
      {
        target: "row",
        index: 1,
        actionName: "Med R&D (Mid)",
        dominatedBy: "High R&D (Top)",
        explanation: "Round 3 (Player 1): On remaining columns [Aggressive, Balanced], compare Med R&D to High R&D: against Aggressive, 5 < 7; against Balanced, 6 < 8. 'Med R&D' is strictly dominated and eliminated!"
      },
      {
        target: "col",
        index: 0,
        actionName: "Aggressive (L)",
        dominatedBy: "Balanced (C)",
        explanation: "Round 4 (Player 2): Only Row 'High R&D' survives. Beta compares Aggressive (payoff 3) vs. Balanced (payoff 7). Since 3 < 7, 'Aggressive' is eliminated!"
      }
    ],
    equilibriumExplanation: "The game is Dominance Solvable! Iterated Elimination of Strictly Dominated Strategies (IESDS) reduces the strategy space to the unique profile (High R&D, Balanced) with payoffs ($8M, $7M). Neither player needs to guess or coordinate—rationality alone guarantees this outcome."
  },
  {
    id: "keynote_dates",
    name: "The Secret Keynote Dates (Class 4 Story)",
    badge: "Anti-Coordination Game",
    isDominanceSolvable: false,
    player1: "Alpha Phone",
    player2: "Beta Mobile",
    p1Actions: ["September Launch", "October Launch"],
    p2Actions: ["September Launch", "October Launch"],
    unit: "$M Ad Revenue",
    description: "Two smartphone makers schedule flagship launch events without knowing the rival's secret date. Launching in the same month splits media attention; launching in different months lets the solo firm own the news cycle.",
    payoffs: [
      [[40, 40], [80, 50]],
      [[50, 80], [35, 35]]
    ],
    eliminationSteps: [],
    equilibriumExplanation: "Notice that NO strategy is dominated: If Beta picks September, Alpha prefers October (80 > 40); if Beta picks October, Alpha prefers September (80 > 35). This game is NOT dominance solvable. Instead, it possesses TWO Pure Strategy Nash Equilibria: (September, October) and (October, September)."
  },
  {
    id: "advertising_arms_race",
    name: "Advertising Budget War (Prisoner's Dilemma)",
    badge: "Dominant Strategy Game",
    isDominanceSolvable: true,
    player1: "Brand 1",
    player2: "Brand 2",
    p1Actions: ["Heavy Advertising", "Moderate Advertising"],
    p2Actions: ["Heavy Advertising", "Moderate Advertising"],
    unit: "$M Net Margin",
    description: "Both brands decide advertising budgets. Heavy advertising steals market share from a moderate rival, but when both advertise heavily, expensive ad spend erodes profits.",
    payoffs: [
      [[25, 25], [70, 10]],
      [[10, 70], [50, 50]]
    ],
    eliminationSteps: [
      {
        target: "row",
        index: 1,
        actionName: "Moderate Advertising",
        dominatedBy: "Heavy Advertising",
        explanation: "Round 1 (Player 1): 'Heavy Advertising' is strictly dominant! If Brand 2 advertises heavily, 25 > 10 (+15). If Brand 2 advertises moderately, 70 > 50 (+20). 'Moderate Advertising' is strictly dominated and eliminated!"
      },
      {
        target: "col",
        index: 1,
        actionName: "Moderate Advertising",
        dominatedBy: "Heavy Advertising",
        explanation: "Round 1 (Player 2): Symmetric dominance! For Brand 2, 'Heavy Advertising' strictly dominates 'Moderate Advertising' (25 > 10 and 70 > 50). 'Moderate Advertising' is eliminated!"
      }
    ],
    equilibriumExplanation: "The game is strictly dominance solvable in a single round! Both firms have a strictly dominant strategy to advertise heavily. The unique Nash equilibrium is (Heavy, Heavy) yielding ($25M, $25M), even though both would prefer (Moderate, Moderate) yielding ($50M, $50M)."
  },
  {
    id: "product_positioning",
    name: "Product Positioning Duopoly (Hotelling)",
    badge: "Spatial Competition",
    isDominanceSolvable: true,
    player1: "Firm A (Design)",
    player2: "Firm B (Design)",
    p1Actions: ["Budget Tier (Left)", "Mainstream (Center)", "Luxury Tier (Right)"],
    p2Actions: ["Budget Tier (Left)", "Mainstream (Center)", "Luxury Tier (Right)"],
    unit: "% Market Share",
    description: "Two consumer brands position product specifications along a customer preference spectrum. Centering captures broad middle appeal while flanking risks losing the opposite flank.",
    payoffs: [
      [[50, 50], [25, 75], [30, 70]],
      [[75, 25], [50, 50], [75, 25]],
      [[70, 30], [25, 75], [50, 50]]
    ],
    eliminationSteps: [
      {
        target: "row",
        index: 0,
        actionName: "Budget Tier (Left)",
        dominatedBy: "Mainstream (Center)",
        explanation: "Round 1: For Firm A, 'Budget Tier' is strictly dominated by 'Mainstream' (25 < 75 vs. Budget, 25 < 50 vs. Center, 30 < 75 vs. Luxury)."
      },
      {
        target: "row",
        index: 2,
        actionName: "Luxury Tier (Right)",
        dominatedBy: "Mainstream (Center)",
        explanation: "Round 1: Similarly, 'Luxury Tier' is strictly dominated by 'Mainstream' (70 < 75, 25 < 50, 50 < 75). Eliminated!"
      },
      {
        target: "col",
        index: 0,
        actionName: "Budget Tier (Left)",
        dominatedBy: "Mainstream (Center)",
        explanation: "Round 2: For Firm B, facing Mainstream only, choosing Budget gives 25 vs. Center gives 50. Eliminated!"
      },
      {
        target: "col",
        index: 2,
        actionName: "Luxury Tier (Right)",
        dominatedBy: "Mainstream (Center)",
        explanation: "Round 2: Choosing Luxury gives 25 vs. Center gives 50. Eliminated!"
      }
    ],
    equilibriumExplanation: "Dominance Solvable! Survives only (Mainstream, Mainstream) with 50-50 market share. This explains why competing brands often gravitate to virtually identical middle-of-the-road product designs (Hotelling's Law)."
  }
];

export const DominanceSolvableMatrix: React.FC<{
  initialPresetId?: string;
}> = ({ initialPresetId = "classic_3x3" }) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPresetId);
  const [eliminationStep, setEliminationStep] = useState<number>(0);
  const [analysisMode, setAnalysisMode] = useState<"iesds" | "best_response">("iesds");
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

  const preset = MATRIX_PRESETS.find(p => p.id === selectedPresetId) || MATRIX_PRESETS[0];

  // Which rows and columns are currently eliminated in IESDS mode
  const { eliminatedRows, eliminatedCols } = useMemo(() => {
    const rows = new Set<number>();
    const cols = new Set<number>();

    for (let i = 0; i < eliminationStep && i < preset.eliminationSteps.length; i++) {
      const stepInfo = preset.eliminationSteps[i];
      if (stepInfo.target === "row") {
        rows.add(stepInfo.index);
      } else {
        cols.add(stepInfo.index);
      }
    }

    return { eliminatedRows: rows, eliminatedCols: cols };
  }, [eliminationStep, preset]);

  // Best responses calculation across all active cells
  const bestResponses = useMemo(() => {
    const numRows = preset.p1Actions.length;
    const numCols = preset.p2Actions.length;

    // br1[row][col]: is row Player 1's best response to this col?
    const br1: boolean[][] = Array.from({ length: numRows }, () => Array(numCols).fill(false));
    // br2[row][col]: is col Player 2's best response to this row?
    const br2: boolean[][] = Array.from({ length: numRows }, () => Array(numCols).fill(false));

    // For each column, find max Player 1 payoff among non-eliminated rows
    for (let c = 0; c < numCols; c++) {
      let maxP1 = -Infinity;
      for (let r = 0; r < numRows; r++) {
        if (!eliminatedRows.has(r)) {
          if (preset.payoffs[r][c][0] > maxP1) {
            maxP1 = preset.payoffs[r][c][0];
          }
        }
      }
      for (let r = 0; r < numRows; r++) {
        if (!eliminatedRows.has(r) && preset.payoffs[r][c][0] === maxP1) {
          br1[r][c] = true;
        }
      }
    }

    // For each row, find max Player 2 payoff among non-eliminated cols
    for (let r = 0; r < numRows; r++) {
      let maxP2 = -Infinity;
      for (let c = 0; c < numCols; c++) {
        if (!eliminatedCols.has(c)) {
          if (preset.payoffs[r][c][1] > maxP2) {
            maxP2 = preset.payoffs[r][c][1];
          }
        }
      }
      for (let c = 0; c < numCols; c++) {
        if (!eliminatedCols.has(c) && preset.payoffs[r][c][1] === maxP2) {
          br2[r][c] = true;
        }
      }
    }

    // Find pure strategy Nash equilibria: cells where both br1 and br2 are true
    const nashEquilibria: [number, number][] = [];
    for (let r = 0; r < numRows; r++) {
      for (let c = 0; c < numCols; c++) {
        if (!eliminatedRows.has(r) && !eliminatedCols.has(c)) {
          if (br1[r][c] && br2[r][c]) {
            nashEquilibria.push([r, c]);
          }
        }
      }
    }

    return { br1, br2, nashEquilibria };
  }, [preset, eliminatedRows, eliminatedCols]);

  const isFullySolved = eliminationStep >= preset.eliminationSteps.length;
  const currentStepNote = preset.eliminationSteps[eliminationStep - 1];

  // Generate TikZ / LaTeX Code
  const tikzCode = `% LaTeX TikZ Normal Form Payoff Matrix
% ${preset.name}
\\documentclass{standalone}
\\usepackage{tikz}
\\usepackage{xcolor}

\\begin{document}
\\begin{tikzpicture}
  % Matrix definition for ${preset.player1} vs ${preset.player2}
  \\matrix [matrix of nodes, nodes in empty cells,
    column 1/.style={nodes={align=right, font=\\small\\bfseries}},
    row 1/.style={nodes={align=center, font=\\small\\bfseries}}
  ] (M) {
    & ${preset.p2Actions.join(" & ")} \\\\
${preset.p1Actions.map((rowName, r) => 
  `    ${rowName} & ${preset.p2Actions.map((_, c) => 
    `\\textcolor{blue}{${preset.payoffs[r][c][0]}}, \\textcolor{teal}{${preset.payoffs[r][c][1]}}`
  ).join(" & ")} \\\\`
).join("\n")}
  };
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
            <span className="text-blue-800 dark:text-blue-400 font-semibold">Normal-Form Payoff Matrix</span>
            <span aria-hidden="true">·</span>
            <span>{preset.badge}</span>
            {preset.isDominanceSolvable && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Dominance Solvable</span>
              </>
            )}
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-950 dark:text-slate-50 leading-snug">
            {preset.name}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            {preset.description}
          </p>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0 flex-wrap">
          <select
            aria-label="Select payoff matrix scenario"
            value={selectedPresetId}
            onChange={(e) => {
              setSelectedPresetId(e.target.value);
              setEliminationStep(0);
            }}
            className="text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-stone-300/90 dark:border-slate-700 rounded-lg px-2.5 py-1.5 min-h-[34px] focus:outline-none focus:ring-2 focus:ring-blue-700 font-medium cursor-pointer"
          >
            {MATRIX_PRESETS.map((p) => (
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

      {/* Mode Selector & Action Toolbar */}
      <div className="bg-white dark:bg-slate-900 border-b border-stone-200/90 dark:border-slate-800 p-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        {/* Method Mode Selector */}
        <div
          role="tablist"
          aria-label="Matrix solution method"
          className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 text-xs font-medium"
        >
          <button
            type="button"
            role="tab"
            aria-selected={analysisMode === "iesds"}
            onClick={() => setAnalysisMode("iesds")}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              analysisMode === "iesds"
                ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
            }`}
          >
            1. Iterated Elimination (IESDS)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={analysisMode === "best_response"}
            onClick={() => setAnalysisMode("best_response")}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              analysisMode === "best_response"
                ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
            }`}
          >
            2. Best-Response (Nash)
          </button>
        </div>

        {/* IESDS Stepper Controls */}
        {analysisMode === "iesds" && preset.eliminationSteps.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => setEliminationStep(0)}
              disabled={eliminationStep === 0}
              className="px-2.5 py-1.5 min-h-[34px] rounded-lg bg-white dark:bg-slate-900 border border-stone-300/90 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => setEliminationStep(Math.max(0, eliminationStep - 1))}
              disabled={eliminationStep === 0}
              className="px-2.5 py-1.5 min-h-[34px] rounded-lg bg-white dark:bg-slate-900 border border-stone-300/90 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => setEliminationStep(Math.min(preset.eliminationSteps.length, eliminationStep + 1))}
              disabled={isFullySolved}
              className="px-3 py-1.5 min-h-[34px] rounded-lg bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap tabular-nums"
            >
              {isFullySolved ? "All Dominated Eliminated" : `Eliminate (${eliminationStep + 1}/${preset.eliminationSteps.length}) →`}
            </button>
            <button
              type="button"
              onClick={() => setEliminationStep(preset.eliminationSteps.length)}
              disabled={isFullySolved}
              className="px-3 py-1.5 min-h-[34px] rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              Auto-Solve
            </button>
          </div>
        )}

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-700 dark:text-slate-300 ml-auto">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-blue-700 dark:bg-blue-400" aria-hidden="true"></span>
            <span>{preset.player1} (<MathTex math="u_1" />)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-700 dark:bg-emerald-400" aria-hidden="true"></span>
            <span>{preset.player2} (<MathTex math="u_2" />)</span>
          </div>
        </div>
      </div>

      {/* Main Matrix Visualizer (Theme-Aware Archival Table) */}
      <div className="p-4 sm:p-6 bg-[#FBF9F5] dark:bg-slate-950/65 overflow-x-auto flex flex-col items-center justify-center">
        <div className="inline-block min-w-[520px] max-w-2xl w-full space-y-2.5">
          {/* Column Player Label */}
          <div className="text-center text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            Column Player · {preset.player2}
          </div>

          <table className="w-full border-collapse select-none bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-stone-200/90 dark:border-slate-800" aria-label={`${preset.name} payoff matrix`}>
            <thead>
              <tr>
                {/* Top-Left Diagonal Header */}
                <th scope="col" className="p-3 w-40 bg-[#F7F5F0] dark:bg-slate-950/80 border border-stone-200/90 dark:border-slate-800 text-left align-bottom">
                  <div className="text-xs text-stone-600 dark:text-slate-400 font-medium">
                    <span className="text-blue-800 dark:text-blue-400 font-semibold">{preset.player1.split(" ")[0]}</span> ↓ \ <span className="text-emerald-800 dark:text-emerald-400 font-semibold">{preset.player2.split(" ")[0]}</span> →
                  </div>
                </th>
                {preset.p2Actions.map((colName, colIdx) => {
                  const isColEliminated = eliminatedCols.has(colIdx);
                  return (
                    <th
                      key={colIdx}
                      scope="col"
                      className={`p-3 text-center border border-stone-200/90 dark:border-slate-800 font-semibold text-xs transition-all relative ${
                        isColEliminated
                          ? "bg-stone-100/80 dark:bg-slate-950 text-stone-400 dark:text-slate-500 line-through"
                          : "bg-[#F7F5F0]/90 dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      }`}
                    >
                      <div>{colName}</div>
                      {isColEliminated && (
                        <div className="mt-1 text-[11px] font-medium text-rose-700 dark:text-rose-400 no-underline">
                          Eliminated
                        </div>
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {preset.p1Actions.map((rowName, rowIdx) => {
                const isRowEliminated = eliminatedRows.has(rowIdx);

                return (
                  <tr key={rowIdx}>
                    {/* Row Header */}
                    <th
                      scope="row"
                      className={`p-3 border border-stone-200/90 dark:border-slate-800 font-semibold text-xs text-left transition-all relative ${
                        isRowEliminated
                          ? "bg-stone-100/80 dark:bg-slate-950 text-stone-400 dark:text-slate-500 line-through"
                          : "bg-[#F7F5F0]/90 dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span>{rowName}</span>
                        {isRowEliminated && (
                          <span className="text-[11px] font-medium text-rose-700 dark:text-rose-400">
                            Eliminated
                          </span>
                        )}
                      </div>
                    </th>

                    {/* Payoff Cells */}
                    {preset.p2Actions.map((_, colIdx) => {
                      const isColEliminated = eliminatedCols.has(colIdx);
                      const isCellEliminated = isRowEliminated || isColEliminated;
                      const isNash = bestResponses.nashEquilibria.some(([r, c]) => r === rowIdx && c === colIdx);
                      const isP1Best = bestResponses.br1[rowIdx][colIdx];
                      const isP2Best = bestResponses.br2[rowIdx][colIdx];

                      const [u1, u2] = preset.payoffs[rowIdx][colIdx];

                      return (
                        <td
                          key={colIdx}
                          className={`p-4 border text-center transition-all relative ${
                            isCellEliminated
                              ? "bg-stone-100/70 dark:bg-slate-950/90 border-stone-200/80 dark:border-slate-800 opacity-45"
                              : isNash
                              ? "bg-emerald-50/75 dark:bg-emerald-950/40 border-emerald-500/80 dark:border-emerald-500/70 ring-1 ring-inset ring-emerald-500/40"
                              : "bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-800 hover:bg-[#FBF9F5] dark:hover:bg-slate-800/60"
                          }`}
                        >
                          {/* Strikethrough line if cell eliminated */}
                          {isCellEliminated && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
                              <div className="w-full border-t-2 border-rose-500/60 rotate-[-12deg]"></div>
                            </div>
                          )}

                          {/* Payoff Numbers */}
                          <div className="flex items-center justify-center gap-1.5 font-mono text-sm sm:text-base font-bold tabular-nums">
                            {/* Player 1 Payoff */}
                            <span
                              className={`relative px-1 py-0.5 rounded ${
                                isP1Best && analysisMode === "best_response" && !isCellEliminated
                                  ? "bg-blue-100/90 dark:bg-blue-900/70 text-blue-900 dark:text-blue-200 underline decoration-blue-600 dark:decoration-blue-300 decoration-2"
                                  : "text-blue-800 dark:text-blue-300"
                              }`}
                            >
                              {u1}
                              {isP1Best && analysisMode === "best_response" && !isCellEliminated && (
                                <span className="text-xs ml-0.5 text-blue-700 dark:text-blue-300" title="Player 1 Best Response" aria-label="Player 1 best response">★</span>
                              )}
                            </span>

                            <span className="text-stone-400 dark:text-slate-500">,</span>

                            {/* Player 2 Payoff */}
                            <span
                              className={`relative px-1 py-0.5 rounded ${
                                isP2Best && analysisMode === "best_response" && !isCellEliminated
                                  ? "bg-emerald-100/90 dark:bg-emerald-900/70 text-emerald-900 dark:text-emerald-200 underline decoration-emerald-600 dark:decoration-emerald-300 decoration-2"
                                  : "text-emerald-800 dark:text-emerald-300"
                              }`}
                            >
                              {u2}
                              {isP2Best && analysisMode === "best_response" && !isCellEliminated && (
                                <span className="text-xs ml-0.5 text-emerald-700 dark:text-emerald-300" title="Player 2 Best Response" aria-label="Player 2 best response">★</span>
                              )}
                            </span>
                          </div>

                          {/* Unit */}
                          <div className="text-[11px] text-stone-500 dark:text-slate-400 mt-1">
                            {preset.unit}
                          </div>

                          {/* Nash Equilibrium Indicator */}
                          {isNash && !isCellEliminated && (
                            <div className="mt-1.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                              ★ Nash Equilibrium
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Row Player Label */}
          <div className="text-left text-xs font-semibold text-blue-800 dark:text-blue-300">
            Row Player · {preset.player1}
          </div>
        </div>
      </div>

      {/* Narrative & Step Explanation Panel */}
      <div className="p-4 sm:p-5 bg-[#F7F5F0]/85 dark:bg-slate-950/55 border-t border-stone-200/90 dark:border-slate-800 space-y-3" aria-live="polite">
        {analysisMode === "iesds" ? (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/90 dark:border-slate-800 pb-2 mb-2.5">
              <div className="text-xs font-semibold text-slate-950 dark:text-slate-100 flex items-center gap-2">
                <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400">
                  0{eliminationStep}
                </span>
                <span aria-hidden="true" className="text-stone-300 dark:text-slate-700">·</span>
                <span>
                  {eliminationStep === 0
                    ? "Initial Matrix (No Eliminations Yet)"
                    : `Elimination Round ${eliminationStep}: Pruning ${currentStepNote?.actionName}`}
                </span>
              </div>
              <span className="text-xs font-medium text-stone-500 dark:text-slate-400 font-mono tabular-nums">
                {eliminationStep} of {preset.eliminationSteps.length} rounds
              </span>
            </div>

            {eliminationStep === 0 ? (
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Select <strong>Eliminate</strong> to step through iterated elimination of strictly dominated strategies (IESDS) and observe how inferior options drop out.
              </p>
            ) : (
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1">
                  <div className="font-semibold text-slate-950 dark:text-slate-100">
                    {currentStepNote?.explanation}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    Strict Dominance Axiom: A rational player never chooses an action that yields strictly lower payoff than another action across all opposing moves.
                  </div>
                </div>

                {isFullySolved && (
                  <div className="p-3.5 bg-emerald-50/75 dark:bg-emerald-950/40 border border-emerald-200/90 dark:border-emerald-900/60 rounded-lg text-emerald-950 dark:text-emerald-100">
                    <strong className="block text-emerald-900 dark:text-emerald-200 font-semibold mb-1">
                      Dominance Solvability Reached
                    </strong>
                    <p className="text-xs leading-relaxed">
                      {preset.equilibriumExplanation}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/90 dark:border-slate-800 pb-2">
              <div className="text-xs font-semibold text-slate-950 dark:text-slate-100">
                Best-Response Underline Analysis (Nash&apos;s Method)
              </div>
              <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 tabular-nums">
                {bestResponses.nashEquilibria.length} Pure Strategy Nash Equilibria
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              In simultaneous-move games, mark each player&apos;s highest payoff in each row or column:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-stone-200/90 dark:border-slate-800 space-y-1">
                <strong className="text-blue-900 dark:text-blue-300 block">Row Player ({preset.player1})</strong>
                <p className="text-slate-700 dark:text-slate-300 text-xs">
                  For each column, find the row player&apos;s highest blue payoff (marked with ★).
                </p>
              </div>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-stone-200/90 dark:border-slate-800 space-y-1">
                <strong className="text-emerald-900 dark:text-emerald-300 block">Column Player ({preset.player2})</strong>
                <p className="text-slate-700 dark:text-slate-300 text-xs">
                  For each row, find the column player&apos;s highest emerald payoff (marked with ★).
                </p>
              </div>
            </div>

            <div className="p-3 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-lg text-xs">
              <strong>Equilibrium Rule: </strong>
              Any cell where both payoffs are best responses (both marked ★) is a <strong>Pure Strategy Nash Equilibrium</strong>. Neither player has an incentive to unilaterally deviate.
            </div>
          </div>
        )}
      </div>

      {/* LaTeX TikZ Modal */}
      {showTikzModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dominance-tikz-modal-title"
        >
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full border border-stone-200/90 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-5 py-4 bg-[#FBF9F5] dark:bg-slate-900 border-b border-stone-200/90 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h4 id="dominance-tikz-modal-title" className="font-serif font-semibold text-base text-slate-950 dark:text-slate-50">
                  LaTeX Payoff Matrix Generator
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

