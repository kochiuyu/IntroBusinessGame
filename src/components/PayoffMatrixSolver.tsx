import React, { useEffect, useMemo, useState } from "react";
import { MathTex } from "./MathTex";
import { buildMatrixTikzPayload, type TikzExportPayload } from "../utils/tikzExport";

interface MatrixPreset {
  id: string;
  name: string;
  shortTag: string;
  p1Name: string;
  p2Name: string;
  rowActions: [string, string];
  colActions: [string, string];
  payoffs: [[[number, number], [number, number]], [[number, number], [number, number]]];
  description: string;
}

const MATRIX_PRESETS: MatrixPreset[] = [
  {
    id: "coffee_chain",
    name: "Coffee Chain Promotion",
    shortTag: "Mixed NE · C5",
    p1Name: "Coffee Chain",
    p2Name: "Rival Chain",
    rowActions: ["Promote Mon", "Promote Wed"],
    colActions: ["Defend Mon", "Defend Wed"],
    payoffs: [
      [
        [3, 3],
        [6, 0],
      ],
      [
        [5, 1],
        [3, 2],
      ],
    ],
    description:
      "Simultaneous promotion scheduling duel (C5 Slides 5–13). No pure Nash equilibrium exists: Chain promotes Monday with p* = 0.25 while Rival defends Monday with q* = 0.60, yielding E[Chain] = 4.2 and E[Rival] = 1.5.",
  },
  {
    id: "prisoners_dilemma",
    name: "Prisoner's Dilemma",
    shortTag: "Dominance · C2",
    p1Name: "Firm A (Coke)",
    p2Name: "Firm B (Pepsi)",
    rowActions: ["Maintain Price", "Discount Price"],
    colActions: ["Maintain Price", "Discount Price"],
    payoffs: [
      [
        [20, 20],
        [4, 28],
      ],
      [
        [28, 4],
        [10, 10],
      ],
    ],
    description:
      "Classic competitive trap: both firms maximize joint profit at (20, 20), yet discounting is strictly dominant for both, pulling the market into the Pareto-inferior Nash equilibrium (10, 10).",
  },
  {
    id: "entry_deterrence",
    name: "Entry Deterrence",
    shortTag: "Commitment · C6",
    p1Name: "Entrant",
    p2Name: "Incumbent",
    rowActions: ["Enter Market", "Stay Out"],
    colActions: ["Fight (K=1)", "Accommodate"],
    payoffs: [
      [
        [-1, 0],
        [2, -1],
      ],
      [
        [0, 4],
        [0, 4],
      ],
    ],
    description:
      "Class 6 Slides 11–13: After irreversible capacity commitment K = 1, Fighting beats Accommodating (0 > −1) upon entry, credibly deterring entry so the incumbent captures 4.",
  },
  {
    id: "coordination_stag",
    name: "Tech Standards (Stag Hunt)",
    shortTag: "Coordination · C4",
    p1Name: "Platform Alpha",
    p2Name: "Platform Beta",
    rowActions: ["Open Standard", "Proprietary"],
    colActions: ["Open Standard", "Proprietary"],
    payoffs: [
      [
        [25, 25],
        [0, 12],
      ],
      [
        [12, 0],
        [15, 15],
      ],
    ],
    description:
      "Multiple equilibria: (Open, Open) delivers highest returns (25, 25), but requires mutual confidence above the mixed threshold (q* = 0.54) to prevent retreat into the safer (15, 15) equilibrium.",
  },
  {
    id: "hawk_dove",
    name: "Capacity War (Chicken)",
    shortTag: "Anti-Coord · C4",
    p1Name: "Boeing",
    p2Name: "Airbus",
    rowActions: ["Expand Capacity", "Restrain"],
    colActions: ["Expand Capacity", "Restrain"],
    payoffs: [
      [
        [-20, -20],
        [30, 8],
      ],
      [
        [8, 30],
        [15, 15],
      ],
    ],
    description:
      "Anti-coordination game: mutual mega-expansion destroys capital (−20, −20), producing two asymmetric pure equilibria plus an interior mixed equilibrium with positive crash probability.",
  },
  {
    id: "battle_sexes",
    name: "Battle of the Sexes",
    shortTag: "Standards · C4",
    p1Name: "Hardware OEM",
    p2Name: "Software Devs",
    rowActions: ["Cloud-First", "Edge-AI"],
    colActions: ["Cloud-First", "Edge-AI"],
    payoffs: [
      [
        [22, 14],
        [3, 3],
      ],
      [
        [1, 1],
        [14, 22],
      ],
    ],
    description:
      "Complementarity with distribution tension: both ecosystems gain from matching standards, yet Hardware prefers Cloud-First while Software prefers Edge-AI.",
  },
  {
    id: "flash_sales",
    name: "E-Commerce Flash Sales",
    shortTag: "Mixed NE · C5",
    p1Name: "Amazon",
    p2Name: "Walmart",
    rowActions: ["Flash Discount", "Regular Price"],
    colActions: ["Flash Discount", "Regular Price"],
    payoffs: [
      [
        [3, 3],
        [7, 1],
      ],
      [
        [1, 7],
        [5, 5],
      ],
    ],
    description:
      "Retail promotional cycle with zero pure equilibria. Mixing at p* = 0.50 and q* = 0.50 keeps the rival indifferent and prevents systematic margin exploitation.",
  },
  {
    id: "tax_audit",
    name: "Tax Compliance & Audit",
    shortTag: "Inspection · C5",
    p1Name: "Tax Authority",
    p2Name: "Corporation",
    rowActions: ["Audit Account", "No Audit"],
    colActions: ["Evade Tax", "Comply"],
    payoffs: [
      [
        [2, -10],
        [-1, 0],
      ],
      [
        [0, 4],
        [0, 0],
      ],
    ],
    description:
      "Auditing Paradox (C5 Slide 16): harsher evasion penalties do not lower equilibrium evasion directly—instead they reduce the regulator's required equilibrium audit frequency p*.",
  },
  {
    id: "matching_pennies",
    name: "Inspection Duel",
    shortTag: "Zero-Sum · C5",
    p1Name: "Auditor",
    p2Name: "Division Mgr",
    rowActions: ["Strict Audit", "Spot Check"],
    colActions: ["Cut Corners", "Full Compliance"],
    payoffs: [
      [
        [12, -8],
        [-4, 10],
      ],
      [
        [-8, 8],
        [4, -4],
      ],
    ],
    description:
      "Adversarial compliance tension with no pure equilibrium: every predictable inspection schedule can be gamed, requiring randomized oversight.",
  },
];

interface PayoffMatrixSolverProps {
  initialPresetId?: string;
  onSendToTikz?: (payload: TikzExportPayload) => void;
  onAnnouncement?: (message: string) => void;
}

type Segment = { x1: number; y1: number; x2: number; y2: number };

const fmtVal = (n: number, digits = 2): string => {
  if (!Number.isFinite(n)) return "0";
  if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n));
  return Number(n.toFixed(digits)).toString();
};

export const PayoffMatrixSolver: React.FC<PayoffMatrixSolverProps> = ({
  initialPresetId = "coffee_chain",
  onSendToTikz,
  onAnnouncement,
}) => {
  const initialPreset =
    MATRIX_PRESETS.find((p) => p.id === initialPresetId) ?? MATRIX_PRESETS[0];

  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPreset.id);
  const [p1Name, setP1Name] = useState<string>(initialPreset.p1Name);
  const [p2Name, setP2Name] = useState<string>(initialPreset.p2Name);
  const [rowActions, setRowActions] = useState<[string, string]>(initialPreset.rowActions);
  const [colActions, setColActions] = useState<[string, string]>(initialPreset.colActions);
  const [payoffs, setPayoffs] = useState<
    [[[number, number], [number, number]], [[number, number], [number, number]]]
  >(initialPreset.payoffs);
  const [editingLabels, setEditingLabels] = useState<boolean>(false);
  const [copiedTikz, setCopiedTikz] = useState<boolean>(false);

  const activePreset = useMemo(
    () => MATRIX_PRESETS.find((p) => p.id === selectedPresetId) ?? null,
    [selectedPresetId]
  );

  useEffect(() => {
    const found = MATRIX_PRESETS.find((p) => p.id === initialPresetId);
    if (found) {
      setSelectedPresetId(found.id);
      setP1Name(found.p1Name);
      setP2Name(found.p2Name);
      setRowActions(found.rowActions);
      setColActions(found.colActions);
      setPayoffs([
        [[...found.payoffs[0][0]] as [number, number], [...found.payoffs[0][1]] as [number, number]],
        [[...found.payoffs[1][0]] as [number, number], [...found.payoffs[1][1]] as [number, number]],
      ]);
    }
  }, [initialPresetId]);

  const applyPreset = (preset: MatrixPreset) => {
    setSelectedPresetId(preset.id);
    setP1Name(preset.p1Name);
    setP2Name(preset.p2Name);
    setRowActions([...preset.rowActions] as [string, string]);
    setColActions([...preset.colActions] as [string, string]);
    setPayoffs([
      [[...preset.payoffs[0][0]] as [number, number], [...preset.payoffs[0][1]] as [number, number]],
      [[...preset.payoffs[1][0]] as [number, number], [...preset.payoffs[1][1]] as [number, number]],
    ]);
  };

  const handlePayoffChange = (row: 0 | 1, col: 0 | 1, playerIndex: 0 | 1, raw: string) => {
    const num = parseFloat(raw);
    const next: [[[number, number], [number, number]], [[number, number], [number, number]]] = [
      [[...payoffs[0][0]] as [number, number], [...payoffs[0][1]] as [number, number]],
      [[...payoffs[1][0]] as [number, number], [...payoffs[1][1]] as [number, number]],
    ];
    next[row][col][playerIndex] = Number.isNaN(num) ? 0 : num;
    setPayoffs(next);
    setSelectedPresetId("custom");
  };

  const handleSwapPlayers = () => {
    setP1Name(p2Name);
    setP2Name(p1Name);
    setRowActions(colActions);
    setColActions(rowActions);
    // Transpose matrix and swap payoff order (u1, u2) -> (u2, u1)
    setPayoffs([
      [
        [payoffs[0][0][1], payoffs[0][0][0]],
        [payoffs[1][0][1], payoffs[1][0][0]],
      ],
      [
        [payoffs[0][1][1], payoffs[0][1][0]],
        [payoffs[1][1][1], payoffs[1][1][0]],
      ],
    ]);
    setSelectedPresetId("custom");
    onAnnouncement?.("Swapped Row and Column players.");
  };

  // Full normal-form game solver + Dominance + Pareto + Piecewise BR correspondence
  const solution = useMemo(() => {
    const p = payoffs;
    const r11 = p[0][0][0],
      r12 = p[0][1][0],
      r21 = p[1][0][0],
      r22 = p[1][1][0];
    const c11 = p[0][0][1],
      c12 = p[0][1][1],
      c21 = p[1][0][1],
      c22 = p[1][1][1];

    const col0Max = Math.max(r11, r21);
    const col1Max = Math.max(r12, r22);
    const row0Max = Math.max(c11, c12);
    const row1Max = Math.max(c21, c22);

    const br1 = [
      [r11 === col0Max, r12 === col1Max],
      [r21 === col0Max, r22 === col1Max],
    ];
    const br2 = [
      [c11 === row0Max, c12 === row0Max],
      [c21 === row1Max, c22 === row1Max],
    ];

    const equilibria: Array<[number, number]> = [];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        if (br1[r][c] && br2[r][c]) {
          equilibria.push([r, c]);
        }
      }
    }

    // Dominance analysis
    const classifyDominance = (a0: number, a1: number, b0: number, b1: number, actA: string, actB: string) => {
      if (a0 > b0 && a1 > b1) return `${actA} (Strictly Dominant)`;
      if (b0 > a0 && b1 > a1) return `${actB} (Strictly Dominant)`;
      if (a0 >= b0 && a1 >= b1 && (a0 > b0 || a1 > b1)) return `${actA} (Weakly Dominant)`;
      if (b0 >= a0 && b1 >= a1 && (b0 > a0 || b1 > a1)) return `${actB} (Weakly Dominant)`;
      return "No dominant strategy";
    };

    const rowDominance = classifyDominance(r11, r12, r21, r22, rowActions[0], rowActions[1]);
    const colDominance = classifyDominance(c11, c21, c12, c22, colActions[0], colActions[1]);

    // Pareto optimal cells
    const allCells: Array<{ r: number; c: number; u1: number; u2: number }> = [
      { r: 0, c: 0, u1: r11, u2: c11 },
      { r: 0, c: 1, u1: r12, u2: c12 },
      { r: 1, c: 0, u1: r21, u2: c21 },
      { r: 1, c: 1, u1: r22, u2: c22 },
    ];
    const paretoCells = allCells.filter(
      (cell) =>
        !allCells.some(
          (other) =>
            other.u1 >= cell.u1 &&
            other.u2 >= cell.u2 &&
            (other.u1 > cell.u1 || other.u2 > cell.u2)
        )
    );

    // Mixed Strategy Indifference Calculation
    // Row plays R1 with prob p; Col plays C1 with prob q.
    const d1At0 = r12 - r22; // E[u1(R1)] - E[u1(R2)] at q=0
    const d1At1 = r11 - r21; // at q=1
    const denomQ = d1At1 - d1At0;
    let mixedQ: number | null = null;
    if (Math.abs(denomQ) > 1e-9) {
      const qVal = -d1At0 / denomQ;
      if (qVal > 1e-6 && qVal < 1 - 1e-6) mixedQ = qVal;
    }

    const d2At0 = c21 - c22; // E[u2(C1)] - E[u2(C2)] at p=0
    const d2At1 = c11 - c12; // at p=1
    const denomP = d2At1 - d2At0;
    let mixedP: number | null = null;
    if (Math.abs(denomP) > 1e-9) {
      const pVal = -d2At0 / denomP;
      if (pVal > 1e-6 && pVal < 1 - 1e-6) mixedP = pVal;
    }

    const hasInteriorMixed = mixedP !== null && mixedQ !== null;
    const mixedExpRow = hasInteriorMixed ? mixedQ! * r11 + (1 - mixedQ!) * r12 : null;
    const mixedExpCol = hasInteriorMixed ? mixedP! * c11 + (1 - mixedP!) * c21 : null;

    // Build exact piecewise segments for BR1(q) in (q=x, p=y) space
    const br1Segments: Segment[] = [];
    if (Math.abs(d1At0) < 1e-9 && Math.abs(d1At1) < 1e-9) {
      // Everywhere indifferent — draw midpoint reference border
      br1Segments.push({ x1: 0, y1: 0, x2: 1, y2: 0 }, { x1: 0, y1: 1, x2: 1, y2: 1 });
    } else if (mixedQ !== null) {
      const leftY = d1At0 > 0 ? 1 : 0;
      const rightY = d1At1 > 0 ? 1 : 0;
      br1Segments.push(
        { x1: 0, y1: leftY, x2: mixedQ, y2: leftY },
        { x1: mixedQ, y1: 0, x2: mixedQ, y2: 1 },
        { x1: mixedQ, y1: rightY, x2: 1, y2: rightY }
      );
    } else {
      const midVal = 0.5 * (d1At0 + d1At1);
      const yConst = midVal > 0 ? 1 : 0;
      br1Segments.push({ x1: 0, y1: yConst, x2: 1, y2: yConst });
      if (Math.abs(d1At0) < 1e-9) br1Segments.push({ x1: 0, y1: 0, x2: 0, y2: 1 });
      if (Math.abs(d1At1) < 1e-9) br1Segments.push({ x1: 1, y1: 0, x2: 1, y2: 1 });
    }

    // Build exact piecewise segments for BR2(p) in (q=x, p=y) space
    const br2Segments: Segment[] = [];
    if (Math.abs(d2At0) < 1e-9 && Math.abs(d2At1) < 1e-9) {
      br2Segments.push({ x1: 0, y1: 0, x2: 0, y2: 1 }, { x1: 1, y1: 0, x2: 1, y2: 1 });
    } else if (mixedP !== null) {
      const botX = d2At0 > 0 ? 1 : 0;
      const topX = d2At1 > 0 ? 1 : 0;
      br2Segments.push(
        { x1: botX, y1: 0, x2: botX, y2: mixedP },
        { x1: 0, y1: mixedP, x2: 1, y2: mixedP },
        { x1: topX, y1: mixedP, x2: topX, y2: 1 }
      );
    } else {
      const midVal = 0.5 * (d2At0 + d2At1);
      const xConst = midVal > 0 ? 1 : 0;
      br2Segments.push({ x1: xConst, y1: 0, x2: xConst, y2: 1 });
      if (Math.abs(d2At0) < 1e-9) br2Segments.push({ x1: 0, y1: 0, x2: 1, y2: 0 });
      if (Math.abs(d2At1) < 1e-9) br2Segments.push({ x1: 0, y1: 1, x2: 1, y2: 1 });
    }

    return {
      br1,
      br2,
      equilibria,
      rowDominance,
      colDominance,
      paretoCells,
      mixedP,
      mixedQ,
      hasInteriorMixed,
      mixedExpRow,
      mixedExpCol,
      br1Segments,
      br2Segments,
    };
  }, [payoffs, rowActions, colActions]);

  const currentTikzPayload = useMemo(
    () =>
      buildMatrixTikzPayload({
        title: activePreset ? activePreset.name : `${p1Name} vs. ${p2Name}`,
        p1Name,
        p2Name,
        rowActions,
        colActions,
        payoffs,
        br1: solution.br1,
        br2: solution.br2,
        equilibria: solution.equilibria,
        mixedP: solution.mixedP,
        mixedQ: solution.mixedQ,
        mixedExpRow: solution.mixedExpRow,
        mixedExpCol: solution.mixedExpCol,
      }),
    [activePreset, p1Name, p2Name, rowActions, colActions, payoffs, solution]
  );

  const handleCopyTikz = () => {
    try {
      navigator.clipboard.writeText(currentTikzPayload.code);
      setCopiedTikz(true);
      onAnnouncement?.("LaTeX TikZ matrix code copied to clipboard.");
      window.setTimeout(() => setCopiedTikz(false), 2000);
    } catch {
      onAnnouncement?.("Could not copy automatically. Open GameTikz Studio to view code.");
    }
  };

  // Best-Response Plot SVG coordinates (x = q in [0,1], y = p in [0,1])
  const svgW = 340;
  const svgH = 264;
  const padL = 46;
  const padR = 24;
  const padT = 22;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const mapX = (q: number) => padL + q * plotW;
  const mapY = (p: number) => padT + (1 - p) * plotH;

  return (
    <div className="space-y-7">
      {/* Header + Action Toolbar */}
      <div className="flex flex-col gap-4 pb-5 border-b border-stone-200/90 dark:border-slate-800">
        <div className="space-y-1.5 max-w-2xl min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>2×2 Normal Form</span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span>Pure &amp; Mixed Equilibria</span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400">
              {solution.equilibria.length} Pure NE
              {solution.hasInteriorMixed ? " + 1 Mixed NE" : ""}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-[1.45rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight text-balance">
            Payoff Matrix &amp; Best-Response Solver
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Edit any payoff cell or customize player and action labels to solve dominance, pure Nash
            equilibria, and the exact <MathTex math="(p^*, q^*)" /> best-response geometry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={editingLabels}
            onClick={() => setEditingLabels((prev) => !prev)}
            className={`px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              editingLabels
                ? "bg-blue-50 dark:bg-blue-950/50 border-blue-700 dark:border-blue-500 text-blue-950 dark:text-blue-200 font-semibold"
                : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-[#FAF8F4] dark:hover:bg-slate-800"
            }`}
          >
            {editingLabels ? "Done Editing Labels" : "Customize Labels"}
          </button>
          <button
            type="button"
            onClick={handleSwapPlayers}
            className="px-3.5 py-2 min-h-[40px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#FAF8F4] dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
          >
            Swap Players
          </button>
          <button
            type="button"
            onClick={handleCopyTikz}
            className="px-3.5 py-2 min-h-[40px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#FAF8F4] dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
          >
            {copiedTikz ? "Copied TikZ ✓" : "Copy TikZ"}
          </button>
          {onSendToTikz && (
            <button
              type="button"
              onClick={() => onSendToTikz(currentTikzPayload)}
              className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              Export to GameTikz →
            </button>
          )}
        </div>
      </div>

      {/* Lecture Scenario Presets Grid */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-slate-600 dark:text-slate-400">
            Lecture Scenarios &amp; Strategic Archetypes
          </span>
          {selectedPresetId === "custom" && (
            <button
              type="button"
              onClick={() => applyPreset(MATRIX_PRESETS[0])}
              className="text-blue-800 dark:text-blue-400 hover:underline font-medium cursor-pointer"
            >
              Reset to Baseline Preset
            </button>
          )}
        </div>
        <div
          role="group"
          aria-label="Lecture matrix presets"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
        >
          {MATRIX_PRESETS.map((preset) => {
            const active = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => applyPreset(preset)}
                className={`text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                  active
                    ? "bg-blue-50/80 dark:bg-blue-950/50 border-blue-700 dark:border-blue-500 text-slate-950 dark:text-slate-50"
                    : "bg-[#F7F5F0]/80 dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-stone-300 dark:hover:border-slate-700"
                }`}
              >
                <div className="text-xs font-semibold text-slate-950 dark:text-slate-100 truncate">
                  {preset.name}
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {preset.shortTag}
                </div>
              </button>
            );
          })}
        </div>

        {activePreset && (
          <div className="px-4 py-3 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <span className="font-semibold text-slate-950 dark:text-slate-100">
              Scenario Context:{" "}
            </span>
            {activePreset.description}
          </div>
        )}
      </div>

      {/* Collapsible Inline Label Editor */}
      {editingLabels && (
        <div className="p-4 sm:p-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between text-xs">
            <span className="font-serif text-sm font-semibold text-slate-950 dark:text-slate-100">
              Customize Players &amp; Action Labels
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              Updates matrix, plot axes, and LaTeX TikZ output live
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-medium text-blue-800 dark:text-blue-400">Row Player</span>
              <input
                type="text"
                value={p1Name}
                onChange={(e) => {
                  setP1Name(e.target.value);
                  setSelectedPresetId("custom");
                }}
                className="w-full px-3 py-2 min-h-[38px] rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-blue-700 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-blue-800 dark:text-blue-400">
                Row Action 1 (prob p)
              </span>
              <input
                type="text"
                value={rowActions[0]}
                onChange={(e) => {
                  setRowActions([e.target.value, rowActions[1]]);
                  setSelectedPresetId("custom");
                }}
                className="w-full px-3 py-2 min-h-[38px] rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-blue-700 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-blue-800 dark:text-blue-400">
                Row Action 2 (prob 1−p)
              </span>
              <input
                type="text"
                value={rowActions[1]}
                onChange={(e) => {
                  setRowActions([rowActions[0], e.target.value]);
                  setSelectedPresetId("custom");
                }}
                className="w-full px-3 py-2 min-h-[38px] rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-blue-700 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                Column Player
              </span>
              <input
                type="text"
                value={p2Name}
                onChange={(e) => {
                  setP2Name(e.target.value);
                  setSelectedPresetId("custom");
                }}
                className="w-full px-3 py-2 min-h-[38px] rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-emerald-700 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                Column Action 1 (prob q)
              </span>
              <input
                type="text"
                value={colActions[0]}
                onChange={(e) => {
                  setColActions([e.target.value, colActions[1]]);
                  setSelectedPresetId("custom");
                }}
                className="w-full px-3 py-2 min-h-[38px] rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-emerald-700 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                Column Action 2 (prob 1−q)
              </span>
              <input
                type="text"
                value={colActions[1]}
                onChange={(e) => {
                  setColActions([colActions[0], e.target.value]);
                  setSelectedPresetId("custom");
                }}
                className="w-full px-3 py-2 min-h-[38px] rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-emerald-700 focus:outline-none"
              />
            </label>
          </div>
        </div>
      )}

      {/* Two-Zone Sandbox Split: Interactive Matrix (7 cols) + Equilibrium & BR Plot (5 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Stage: Interactive Matrix & Dominance/Pareto Strip */}
        <div className="xl:col-span-7 space-y-5">
          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-serif text-[14.5px] font-semibold text-slate-950 dark:text-slate-100">
                Interactive Payoff Matrix
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-medium text-blue-800 dark:text-blue-400">
                  ■ {p1Name || "Row"} (First)
                </span>
                <span className="font-medium text-emerald-700 dark:text-emerald-400">
                  ◆ {p2Name || "Col"} (Second)
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-center bg-white dark:bg-slate-900 rounded-lg overflow-hidden border border-stone-200/90 dark:border-slate-800">
                <thead>
                  <tr className="bg-[#FBF9F5] dark:bg-slate-950/90">
                    <th
                      scope="col"
                      className="p-3 border-b border-r border-stone-200/90 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400 w-[28%] text-left"
                    >
                      <span className="text-blue-800 dark:text-blue-400 font-semibold">
                        {p1Name}
                      </span>{" "}
                      \{" "}
                      <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                        {p2Name}
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="p-3 border-b border-r border-stone-200/90 dark:border-slate-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 w-[36%]"
                    >
                      <div>{colActions[0]}</div>
                      <div className="font-mono text-[10.5px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                        prob q
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="p-3 border-b border-stone-200/90 dark:border-slate-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 w-[36%]"
                    >
                      <div>{colActions[1]}</div>
                      <div className="font-mono text-[10.5px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                        prob 1 − q
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {([0, 1] as const).map((r) => (
                    <tr
                      key={r}
                      className={r === 0 ? "border-b border-stone-200/90 dark:border-slate-800" : ""}
                    >
                      <th
                        scope="row"
                        className="p-3 border-r border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/80 text-xs font-semibold text-blue-900 dark:text-blue-300 text-left align-middle"
                      >
                        <div>{rowActions[r]}</div>
                        <div className="font-mono text-[10.5px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                          {r === 0 ? "prob p" : "prob 1 − p"}
                        </div>
                      </th>
                      {([0, 1] as const).map((c) => {
                        const isNash = solution.equilibria.some(([er, ec]) => er === r && ec === c);
                        const isPareto = solution.paretoCells.some(
                          (cell) => cell.r === r && cell.c === c
                        );
                        return (
                          <td
                            key={c}
                            className={`p-3.5 align-top transition-colors ${
                              c === 0 ? "border-r border-stone-200/90 dark:border-slate-800" : ""
                            } ${
                              isNash
                                ? "bg-emerald-50/75 dark:bg-emerald-950/35"
                                : "bg-white dark:bg-slate-900 hover:bg-[#FAF8F4]/70 dark:hover:bg-slate-800/40"
                            }`}
                          >
                            <div className="flex items-start justify-center gap-2">
                              <div className="flex flex-col items-center">
                                <input
                                  type="number"
                                  step="any"
                                  aria-label={`${p1Name} payoff when ${p1Name} plays ${rowActions[r]} and ${p2Name} plays ${colActions[c]}`}
                                  value={payoffs[r][c][0]}
                                  onChange={(e) => handlePayoffChange(r, c, 0, e.target.value)}
                                  className={`w-16 px-1.5 py-1.5 min-h-[40px] text-center bg-white dark:bg-slate-950 border rounded-lg font-mono tabular-nums font-bold text-sm text-blue-800 dark:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-700/40 ${
                                    solution.br1[r][c]
                                      ? "border-blue-600 dark:border-blue-400"
                                      : "border-stone-300 dark:border-slate-700"
                                  }`}
                                />
                                <span
                                  className={`mt-1 text-[10.5px] font-mono font-semibold h-4 ${
                                    solution.br1[r][c]
                                      ? "text-blue-800 dark:text-blue-400"
                                      : "text-transparent select-none"
                                  }`}
                                  title="Best response for Row Player"
                                >
                                  ★ BR₁
                                </span>
                              </div>

                              <span
                                className="pt-2.5 text-stone-400 dark:text-slate-600 font-mono font-bold"
                                aria-hidden="true"
                              >
                                ,
                              </span>

                              <div className="flex flex-col items-center">
                                <input
                                  type="number"
                                  step="any"
                                  aria-label={`${p2Name} payoff when ${p1Name} plays ${rowActions[r]} and ${p2Name} plays ${colActions[c]}`}
                                  value={payoffs[r][c][1]}
                                  onChange={(e) => handlePayoffChange(r, c, 1, e.target.value)}
                                  className={`w-16 px-1.5 py-1.5 min-h-[40px] text-center bg-white dark:bg-slate-950 border rounded-lg font-mono tabular-nums font-bold text-sm text-emerald-700 dark:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-700/40 ${
                                    solution.br2[r][c]
                                      ? "border-emerald-600 dark:border-emerald-400"
                                      : "border-stone-300 dark:border-slate-700"
                                  }`}
                                />
                                <span
                                  className={`mt-1 text-[10.5px] font-mono font-semibold h-4 ${
                                    solution.br2[r][c]
                                      ? "text-emerald-700 dark:text-emerald-400"
                                      : "text-transparent select-none"
                                  }`}
                                  title="Best response for Column Player"
                                >
                                  ★ BR₂
                                </span>
                              </div>
                            </div>

                            <div className="mt-1.5 min-h-[18px] flex items-center justify-center gap-2 text-[11px]">
                              {isNash && (
                                <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                                  ★ Nash Eq
                                </span>
                              )}
                              {isNash && isPareto && (
                                <span
                                  className="text-stone-300 dark:text-slate-700"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                              )}
                              {isPareto && (
                                <span className="text-slate-500 dark:text-slate-400">Pareto</span>
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-[11.5px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span>Click any payoff number to test custom scenarios immediately.</span>
              <span className="font-mono">★ BR = Best Response</span>
            </div>
          </div>

          {/* Hairline 3-Column Strategic Structure Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-stone-200/90 dark:sm:divide-slate-800 py-4 px-1 border-t border-b border-stone-200/90 dark:border-slate-800 text-xs">
            <div className="sm:pr-4 space-y-1">
              <div className="text-slate-500 dark:text-slate-400 font-medium">
                {p1Name} Dominance
              </div>
              <div className="font-semibold text-slate-950 dark:text-slate-100">
                {solution.rowDominance}
              </div>
            </div>
            <div className="sm:px-4 space-y-1">
              <div className="text-slate-500 dark:text-slate-400 font-medium">
                {p2Name} Dominance
              </div>
              <div className="font-semibold text-slate-950 dark:text-slate-100">
                {solution.colDominance}
              </div>
            </div>
            <div className="sm:pl-4 space-y-1">
              <div className="text-slate-500 dark:text-slate-400 font-medium">
                Pareto Frontier ({solution.paretoCells.length})
              </div>
              <div className="font-mono tabular-nums font-medium text-slate-800 dark:text-slate-200">
                {solution.paretoCells.map((c) => `(${fmtVal(c.u1)}, ${fmtVal(c.u2)})`).join(" · ")}
              </div>
            </div>
          </div>
        </div>

        {/* Right Deck: Equilibrium Diagnostic + Live 2D Best-Response Plot */}
        <div className="xl:col-span-5 space-y-5" aria-live="polite">
          {/* Live 2D Best-Response Correspondence SVG */}
          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <h3 className="font-serif text-[14.5px] font-semibold text-slate-950 dark:text-slate-100">
                  Best-Response Correspondence Plot
                </h3>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400">
                  Intersections of <MathTex math="BR_1(q)" /> and <MathTex math="BR_2(p)" /> mark
                  all Nash equilibria.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg p-2">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                role="img"
                aria-label={`Best response correspondence plot for ${p1Name} and ${p2Name}`}
                className="w-full h-auto"
              >
                {/* Unit Square Grid */}
                {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                  <g key={t}>
                    <line
                      x1={mapX(t)}
                      y1={padT}
                      x2={mapX(t)}
                      y2={padT + plotH}
                      className="stroke-stone-200/80 dark:stroke-slate-800"
                      strokeDasharray={t === 0 || t === 1 ? undefined : "3 3"}
                    />
                    <line
                      x1={padL}
                      y1={mapY(t)}
                      x2={padL + plotW}
                      y2={mapY(t)}
                      className="stroke-stone-200/80 dark:stroke-slate-800"
                      strokeDasharray={t === 0 || t === 1 ? undefined : "3 3"}
                    />
                    {(t === 0 || t === 0.5 || t === 1) && (
                      <>
                        <text
                          x={mapX(t)}
                          y={padT + plotH + 15}
                          textAnchor="middle"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                          className="fill-slate-500 dark:fill-slate-400"
                        >
                          {t.toFixed(t === 0.5 ? 1 : 0)}
                        </text>
                        <text
                          x={padL - 8}
                          y={mapY(t) + 3.5}
                          textAnchor="end"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                          className="fill-slate-500 dark:fill-slate-400"
                        >
                          {t.toFixed(t === 0.5 ? 1 : 0)}
                        </text>
                      </>
                    )}
                  </g>
                ))}

                {/* Axes Frame */}
                <rect
                  x={padL}
                  y={padT}
                  width={plotW}
                  height={plotH}
                  fill="none"
                  className="stroke-slate-400 dark:stroke-slate-600"
                  strokeWidth="1.25"
                />

                {/* Axis Titles */}
                <text
                  x={padL + plotW / 2}
                  y={svgH - 8}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  className="fill-emerald-800 dark:fill-emerald-300"
                >
                  q = P({colActions[0].slice(0, 16)})
                </text>
                <text
                  x={14}
                  y={padT + plotH / 2}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  className="fill-blue-900 dark:fill-blue-300"
                  transform={`rotate(-90 14 ${padT + plotH / 2})`}
                >
                  p = P({rowActions[0].slice(0, 14)})
                </text>

                {/* BR1(q) — Row Player Best Response (Blue) */}
                {solution.br1Segments.map((seg, i) => (
                  <line
                    key={`br1-${i}`}
                    x1={mapX(seg.x1)}
                    y1={mapY(seg.y1)}
                    x2={mapX(seg.x2)}
                    y2={mapY(seg.y2)}
                    className="stroke-blue-800 dark:stroke-blue-400"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                ))}

                {/* BR2(p) — Column Player Best Response (Emerald) */}
                {solution.br2Segments.map((seg, i) => (
                  <line
                    key={`br2-${i}`}
                    x1={mapX(seg.x1)}
                    y1={mapY(seg.y1)}
                    x2={mapX(seg.x2)}
                    y2={mapY(seg.y2)}
                    className="stroke-emerald-700 dark:stroke-emerald-400"
                    strokeWidth="2.4"
                    strokeDasharray="6 3"
                    strokeLinecap="round"
                  />
                ))}

                {/* Pure Nash Equilibrium Corner Markers */}
                {solution.equilibria.map(([r, c], idx) => {
                  const qPos = c === 0 ? 1 : 0;
                  const pPos = r === 0 ? 1 : 0;
                  return (
                    <g key={`pne-${idx}`} transform={`translate(${mapX(qPos)}, ${mapY(pPos)})`}>
                      <circle
                        r="6.5"
                        className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-900"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}

                {/* Interior Mixed Strategy Nash Equilibrium Marker */}
                {solution.hasInteriorMixed &&
                  solution.mixedQ !== null &&
                  solution.mixedP !== null && (
                    <g>
                      <line
                        x1={mapX(solution.mixedQ)}
                        y1={mapY(solution.mixedP)}
                        x2={mapX(solution.mixedQ)}
                        y2={padT + plotH}
                        className="stroke-amber-600/70 dark:stroke-amber-400/70"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                      <line
                        x1={padL}
                        y1={mapY(solution.mixedP)}
                        x2={mapX(solution.mixedQ)}
                        y2={mapY(solution.mixedP)}
                        className="stroke-amber-600/70 dark:stroke-amber-400/70"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                      <circle
                        cx={mapX(solution.mixedQ)}
                        cy={mapY(solution.mixedP)}
                        r="6"
                        className="fill-amber-600 dark:fill-amber-400 stroke-white dark:stroke-slate-900"
                        strokeWidth="2"
                      />
                      <text
                        x={
                          solution.mixedQ > 0.62
                            ? mapX(solution.mixedQ) - 10
                            : mapX(solution.mixedQ) + 10
                        }
                        y={
                          solution.mixedP > 0.8
                            ? mapY(solution.mixedP) + 15
                            : mapY(solution.mixedP) - 9
                        }
                        textAnchor={solution.mixedQ > 0.62 ? "end" : "start"}
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        className="fill-amber-800 dark:fill-amber-300"
                      >
                        ({solution.mixedQ.toFixed(2)}, {solution.mixedP.toFixed(2)})
                      </text>
                    </g>
                  )}
              </svg>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-0.5 bg-blue-800 dark:bg-blue-400 inline-block" />
                BR₁(q)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-0.5 border-t-2 border-dashed border-emerald-700 dark:border-emerald-400 inline-block" />
                BR₂(p)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">●</span>
                Pure NE
              </span>
              {solution.hasInteriorMixed && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="text-amber-700 dark:text-amber-400 font-bold">●</span>
                  Mixed NE (q*, p*)
                </span>
              )}
            </div>
          </div>

          {/* Equilibrium Solutions Ledger */}
          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200/90 dark:border-slate-800 pb-2.5">
              <h3 className="font-serif text-[14.5px] font-semibold text-slate-950 dark:text-slate-100">
                Equilibrium Solutions
              </h3>
              <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                {solution.equilibria.length + (solution.hasInteriorMixed ? 1 : 0)} total
              </span>
            </div>

            {/* Pure Strategy NE */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Pure Strategy Nash Equilibria
              </div>
              {solution.equilibria.length === 0 ? (
                <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                  None — best responses cycle without a corner fixed point. Players must randomize
                  using the Mixed Strategy equilibrium below.
                </p>
              ) : (
                <div className="space-y-2">
                  {solution.equilibria.map(([r, c], idx) => (
                    <div
                      key={idx}
                      className="px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="font-semibold text-slate-950 dark:text-slate-100">
                          ({rowActions[r]}, {colActions[c]})
                        </div>
                        <div className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                          <span className="text-blue-800 dark:text-blue-400 font-semibold">
                            {fmtVal(payoffs[r][c][0])}
                          </span>{" "}
                          ({p1Name}) ·{" "}
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            {fmtVal(payoffs[r][c][1])}
                          </span>{" "}
                          ({p2Name})
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                        ✓ Stable
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Interior Mixed Strategy NE (shown whenever an interior crossing exists!) */}
            {solution.hasInteriorMixed && solution.mixedP !== null && solution.mixedQ !== null && (
              <div className="pt-3 border-t border-stone-200/90 dark:border-slate-800 space-y-2">
                <div className="text-xs font-medium text-amber-800 dark:text-amber-300">
                  Mixed Strategy Nash Equilibrium (Indifference Crossing)
                </div>
                <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-2 text-xs font-mono tabular-nums">
                  <div className="flex justify-between gap-2 text-slate-800 dark:text-slate-200">
                    <span className="font-sans">
                      {p1Name} (<MathTex math="p^*" />)
                    </span>
                    <span className="text-blue-800 dark:text-blue-400 font-bold">
                      {(solution.mixedP * 100).toFixed(1)}% {rowActions[0]}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 text-slate-800 dark:text-slate-200">
                    <span className="font-sans">
                      {p2Name} (<MathTex math="q^*" />)
                    </span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                      {(solution.mixedQ * 100).toFixed(1)}% {colActions[0]}
                    </span>
                  </div>
                  {solution.mixedExpRow !== null && solution.mixedExpCol !== null && (
                    <div className="pt-2 border-t border-stone-200/80 dark:border-slate-800 flex flex-wrap justify-between gap-2 text-slate-600 dark:text-slate-400">
                      <span>
                        E[u₁] ={" "}
                        <strong className="text-blue-800 dark:text-blue-400">
                          {solution.mixedExpRow.toFixed(2)}
                        </strong>
                      </span>
                      <span>
                        E[u₂] ={" "}
                        <strong className="text-emerald-700 dark:text-emerald-400">
                          {solution.mixedExpCol.toFixed(2)}
                        </strong>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
