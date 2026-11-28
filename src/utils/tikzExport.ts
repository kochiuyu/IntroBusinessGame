import type { QuizVisualSpec } from "../components/QuizVisualDiagram";

export interface TikzExportPayload {
  id: string;
  source: "matrix" | "oligopoly";
  title: string;
  description: string;
  filename: string;
  code: string;
  previewSpec: QuizVisualSpec;
}

export const escapeLatex = (raw: string): string => {
  return raw
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/&/g, "\\&")
    .replace(/%/g, "\\%")
    .replace(/\$/g, "\\$")
    .replace(/#/g, "\\#")
    .replace(/_/g, "\\_")
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}");
};

const fmtNum = (n: number, digits = 2): string => {
  if (!Number.isFinite(n)) return "0";
  if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n));
  return Number(n.toFixed(digits)).toString();
};

export interface MatrixTikzInput {
  title: string;
  p1Name: string;
  p2Name: string;
  rowActions: [string, string];
  colActions: [string, string];
  payoffs: [[[number, number], [number, number]], [[number, number], [number, number]]];
  br1: boolean[][];
  br2: boolean[][];
  equilibria: Array<[number, number]>;
  mixedP: number | null;
  mixedQ: number | null;
  mixedExpRow: number | null;
  mixedExpCol: number | null;
}

export const buildMatrixTikzPayload = (input: MatrixTikzInput): TikzExportPayload => {
  const {
    title,
    p1Name,
    p2Name,
    rowActions,
    colActions,
    payoffs,
    br1,
    br2,
    equilibria,
    mixedP,
    mixedQ,
    mixedExpRow,
    mixedExpCol,
  } = input;

  const isEq = (r: number, c: number) => equilibria.some(([er, ec]) => er === r && ec === c);
  const formatCellTex = (r: number, c: number) => {
    const [u1, u2] = payoffs[r][c];
    const p1Str = br1[r][c] ? `\\underline{${fmtNum(u1)}}` : fmtNum(u1);
    const p2Str = br2[r][c] ? `\\underline{${fmtNum(u2)}}` : fmtNum(u2);
    const pair = `(${p1Str},\\, ${p2Str})`;
    return isEq(r, c) ? `\\textbf{$${pair}^*$}` : `$${pair}$`;
  };

  const hasMixed =
    mixedP !== null && mixedQ !== null && mixedP > 0 && mixedP < 1 && mixedQ > 0 && mixedQ < 1;

  const eqSummaryLines: string[] = [];
  if (equilibria.length > 0) {
    const list = equilibria
      .map(([r, c]) => `(\\text{${escapeLatex(rowActions[r])}},\\, \\text{${escapeLatex(colActions[c])}})`)
      .join(",\\; ");
    eqSummaryLines.push(`\\textbf{Pure Nash Eq.:} $${list}$`);
  } else {
    eqSummaryLines.push(`\\textbf{Pure Nash Eq.:} None`);
  }

  if (hasMixed && mixedP !== null && mixedQ !== null) {
    const expPart =
      mixedExpRow !== null && mixedExpCol !== null
        ? `\\quad E[u_1] = ${fmtNum(mixedExpRow)},\\; E[u_2] = ${fmtNum(mixedExpCol)}`
        : "";
    eqSummaryLines.push(
      `\\textbf{Mixed NE:} $p^* = ${fmtNum(mixedP, 3)},\\; q^* = ${fmtNum(mixedQ, 3)}${expPart ? `\\; (${expPart.trim()})` : ""}`
    );
  }

  const code = `% Requires \\usepackage{tikz} and \\usepackage{amsmath} in your LaTeX preamble
\\begin{tikzpicture}[scale=1.25, font=\\small]
  % 2x2 Payoff Matrix Grid
  \\draw[thick] (0,0) grid[step=2] (4,4);

  % Player Labels
  \\node[above] at (2, 4.55) {\\textbf{${escapeLatex(p2Name || "Column Player")}}};
  \\node[left, rotate=90, anchor=south] at (-1.55, 2) {\\textbf{${escapeLatex(p1Name || "Row Player")}}};

  % Action Labels
  \\node[above] at (1, 4.05) {${escapeLatex(colActions[0])}${hasMixed ? " ($q$)" : ""}};
  \\node[above] at (3, 4.05) {${escapeLatex(colActions[1])}${hasMixed ? " ($1-q$)" : ""}};
  \\node[left, align=right] at (-0.1, 3) {${escapeLatex(rowActions[0])}${hasMixed ? " ($p$)" : ""}};
  \\node[left, align=right] at (-0.1, 1) {${escapeLatex(rowActions[1])}${hasMixed ? " ($1-p$)" : ""}};

  % Payoff Cells (Row Player, Column Player) — underlined = best response, * = pure NE
  \\node at (1, 3) {${formatCellTex(0, 0)}};
  \\node at (3, 3) {${formatCellTex(0, 1)}};
  \\node at (1, 1) {${formatCellTex(1, 0)}};
  \\node at (3, 1) {${formatCellTex(1, 1)}};

  % Equilibrium Annotation
  \\node[below, align=center, font=\\footnotesize] at (2, -0.25) {
    ${eqSummaryLines.join(" \\\\[2pt]\n    ")}
  };
\\end{tikzpicture}`;

  const previewSpec: QuizVisualSpec = {
    kind: "matrix",
    title: `${title} — Exported Matrix`,
    caption:
      equilibria.length > 0
        ? `${equilibria.length} Pure NE${hasMixed ? ` · Mixed (p*=${fmtNum(mixedP!, 2)}, q*=${fmtNum(mixedQ!, 2)})` : ""}`
        : hasMixed
          ? `Unique Mixed NE: p* = ${fmtNum(mixedP!, 2)}, q* = ${fmtNum(mixedQ!, 2)}`
          : "Custom 2×2 Normal-Form Game",
    rowPlayer: p1Name || "Row Player",
    colPlayer: p2Name || "Column Player",
    rows: [rowActions[0], rowActions[1]],
    cols: [colActions[0], colActions[1]],
    cells: [
      [
        [
          `${fmtNum(payoffs[0][0][0])}${br1[0][0] ? "★" : ""}`,
          `${fmtNum(payoffs[0][0][1])}${br2[0][0] ? "★" : ""}`,
        ],
        [
          `${fmtNum(payoffs[0][1][0])}${br1[0][1] ? "★" : ""}`,
          `${fmtNum(payoffs[0][1][1])}${br2[0][1] ? "★" : ""}`,
        ],
      ],
      [
        [
          `${fmtNum(payoffs[1][0][0])}${br1[1][0] ? "★" : ""}`,
          `${fmtNum(payoffs[1][0][1])}${br2[1][0] ? "★" : ""}`,
        ],
        [
          `${fmtNum(payoffs[1][1][0])}${br1[1][1] ? "★" : ""}`,
          `${fmtNum(payoffs[1][1][1])}${br2[1][1] ? "★" : ""}`,
        ],
      ],
    ],
  };

  return {
    id: `matrix_${Date.now()}`,
    source: "matrix",
    title: `Matrix Export: ${title}`,
    description: `${p1Name} vs. ${p2Name} with underlined best responses and equilibrium annotations.`,
    filename: "payoff-matrix-tikz.tex",
    code,
    previewSpec,
  };
};

export interface OligopolyTikzInput {
  presetName: string;
  firm1Name: string;
  firm2Name: string;
  a: number;
  b: number;
  c1: number;
  c2: number;
  gamma: number;
  mode: "quantity" | "bertrand";
  cournot: { q1: number; q2: number; p1: number };
  stackelberg: { q1: number; q2: number; p1: number };
  cartel: { q1: number; q2: number; totalQ: number };
  bertrand: { p1: number; p2: number };
  br1Q1Int: number;
  br1Q2Int: number;
  br2Q1Int: number;
  br2Q2Int: number;
  maxPlotQ: number;
}

export const buildOligopolyTikzPayload = (input: OligopolyTikzInput): TikzExportPayload => {
  const {
    presetName,
    firm1Name,
    firm2Name,
    a,
    b,
    c1,
    c2,
    gamma,
    mode,
    cournot,
    stackelberg,
    cartel,
    bertrand,
    br1Q1Int,
    br1Q2Int,
    br2Q1Int,
    br2Q2Int,
    maxPlotQ,
  } = input;

  if (mode === "bertrand") {
    const maxP = a * 1.05;
    const effG = Math.min(gamma, 0.99);
    const p1At0 = (a * (1 - effG) + c1) / 2;
    const p1AtMax = (a * (1 - effG) + c1 + effG * maxP) / 2;
    const p2At0 = (a * (1 - effG) + c2) / 2;
    const p2AtMax = (a * (1 - effG) + c2 + effG * maxP) / 2;
    const scale = (v: number) => fmtNum((Math.max(0, Math.min(maxP, v)) / maxP) * 5, 2);

    const code = `% Requires \\usepackage{tikz} and \\usepackage{amsmath} in your LaTeX preamble
\\begin{tikzpicture}[scale=1.15, font=\\small]
  % Axes (scaled to [0, ${fmtNum(maxP, 0)}])
  \\draw[thick, ->] (0,0) -- (5.5,0) node[right] {$p_1$ (${escapeLatex(firm1Name)})};
  \\draw[thick, ->] (0,0) -- (0,5.5) node[above] {$p_2$ (${escapeLatex(firm2Name)})};

  % 45-degree symmetry line
  \\draw[dashed, gray] (0,0) -- (5,5);

  % Price Reaction Functions (gamma = ${gamma.toFixed(2)})
  \\draw[very thick, blue!70!black] (${scale(p1At0)}, 0) -- (${scale(p1AtMax)}, 5) node[above right] {$p_1^*(p_2)$};
  \\draw[very thick, green!55!black] (0, ${scale(p2At0)}) -- (5, ${scale(p2AtMax)}) node[right] {$p_2^*(p_1)$};

  % Bertrand Equilibrium
  \\filldraw[black] (${scale(bertrand.p1)}, ${scale(bertrand.p2)}) circle (2.6pt)
    node[above left] {\\textbf{Bertrand} $(${fmtNum(bertrand.p1, 1)},\\, ${fmtNum(bertrand.p2, 1)})$};

  % Parameter Caption
  \\node[below, font=\\footnotesize] at (2.5, -0.55) {
    $a=${a},\\; b=${fmtNum(b)},\\; c_1=${c1},\\; c_2=${c2},\\; \\gamma=${gamma.toFixed(2)}$
  };
\\end{tikzpicture}`;

    const norm = (v: number) => Math.max(0, Math.min(100, (v / maxP) * 100));
    const previewSpec: QuizVisualSpec = {
      kind: "curve",
      title: `${presetName} — Bertrand Price Reaction Curves`,
      caption: `a = ${a}, c₁ = ${c1}, c₂ = ${c2}, γ = ${gamma.toFixed(2)}`,
      xAxisLabel: `${firm1Name} Price p₁`,
      yAxisLabel: `${firm2Name} Price p₂`,
      series: [
        {
          label: "p₁*(p₂)",
          tone: "primary",
          points: [
            [norm(p1At0), 0],
            [norm(p1AtMax), 100],
          ],
        },
        {
          label: "p₂*(p₁)",
          tone: "accent",
          points: [
            [0, norm(p2At0)],
            [100, norm(p2AtMax)],
          ],
        },
      ],
      markers: [
        {
          x: norm(bertrand.p1),
          y: norm(bertrand.p2),
          label: `p* (${fmtNum(bertrand.p1, 1)}, ${fmtNum(bertrand.p2, 1)})`,
          align: "right",
        },
      ],
    };

    return {
      id: `oligo_bertrand_${Date.now()}`,
      source: "oligopoly",
      title: `Oligopoly Export: Bertrand (${presetName})`,
      description: `Price best-response functions for γ = ${gamma.toFixed(2)} and equilibrium (${fmtNum(bertrand.p1, 1)}, ${fmtNum(bertrand.p2, 1)}).`,
      filename: "bertrand-reaction-curves.tex",
      code,
      previewSpec,
    };
  }

  // Quantity space (Cournot / Stackelberg / Cartel)
  const scale = (v: number) => fmtNum((Math.max(0, Math.min(maxPlotQ, v)) / maxPlotQ) * 5, 2);
  const norm = (v: number) => Math.max(0, Math.min(100, (v / maxPlotQ) * 100));

  const code = `% Requires \\usepackage{tikz} and \\usepackage{amsmath} in your LaTeX preamble
\\begin{tikzpicture}[scale=1.15, font=\\small]
  % Axes (scaled to [0, ${fmtNum(maxPlotQ, 0)}])
  \\draw[thick, ->] (0,0) -- (5.5,0) node[right] {$q_1$ (${escapeLatex(firm1Name)})};
  \\draw[thick, ->] (0,0) -- (0,5.5) node[above] {$q_2$ (${escapeLatex(firm2Name)})};

  % Cartel Joint-Output Frontier
  \\draw[dashed, orange!80!black, thick] (0, ${scale(cartel.totalQ)}) -- (${scale(cartel.totalQ)}, 0);

  % Best-Response Functions
  \\draw[very thick, blue!70!black] (${scale(br1Q1Int)}, 0) -- (0, ${scale(br1Q2Int)}) node[above right] {$BR_1(q_2)$};
  \\draw[very thick, green!55!black] (0, ${scale(br2Q2Int)}) -- (${scale(br2Q1Int)}, 0) node[above right] {$BR_2(q_1)$};

  % Equilibria
  \\filldraw[black] (${scale(cournot.q1)}, ${scale(cournot.q2)}) circle (2.5pt)
    node[above right] {\\textbf{Cournot} $(${fmtNum(cournot.q1, 1)},\\, ${fmtNum(cournot.q2, 1)})$};
  \\filldraw[violet] (${scale(stackelberg.q1)}, ${scale(stackelberg.q2)}) circle (2.5pt)
    node[below right] {\\textbf{Stackelberg} $(${fmtNum(stackelberg.q1, 1)},\\, ${fmtNum(stackelberg.q2, 1)})$};
  \\filldraw[orange!85!black] (${scale(cartel.q1)}, ${scale(cartel.q2)}) circle (2.3pt)
    node[above left] {Cartel $(${fmtNum(cartel.q1, 1)},\\, ${fmtNum(cartel.q2, 1)})$};

  % Parameter Caption
  \\node[below, font=\\footnotesize] at (2.5, -0.55) {
    $P = ${a} - ${fmtNum(b)}(q_1 + q_2),\\quad c_1 = ${c1},\\; c_2 = ${c2}$
  };
\\end{tikzpicture}`;

  const previewSpec: QuizVisualSpec = {
    kind: "curve",
    title: `${presetName} — Quantity Reaction Curves`,
    caption: `P = ${a} − ${fmtNum(b)}(q₁ + q₂) · c₁ = ${c1}, c₂ = ${c2}`,
    xAxisLabel: `${firm1Name} Output q₁`,
    yAxisLabel: `${firm2Name} Output q₂`,
    series: [
      {
        label: "BR₁(q₂)",
        tone: "primary",
        points: [
          [0, norm(br1Q2Int)],
          [norm(br1Q1Int), 0],
        ],
      },
      {
        label: "BR₂(q₁)",
        tone: "accent",
        points: [
          [0, norm(br2Q2Int)],
          [norm(br2Q1Int), 0],
        ],
      },
      {
        label: "Cartel Frontier",
        tone: "secondary",
        dashed: true,
        points: [
          [0, norm(cartel.totalQ)],
          [norm(cartel.totalQ), 0],
        ],
      },
    ],
    markers: [
      {
        x: norm(cournot.q1),
        y: norm(cournot.q2),
        label: `Cournot (${fmtNum(cournot.q1, 1)}, ${fmtNum(cournot.q2, 1)})`,
        align: "right",
      },
      {
        x: norm(stackelberg.q1),
        y: norm(stackelberg.q2),
        label: `Stackelberg (${fmtNum(stackelberg.q1, 1)}, ${fmtNum(stackelberg.q2, 1)})`,
        align: "right",
      },
    ],
  };

  return {
    id: `oligo_qty_${Date.now()}`,
    source: "oligopoly",
    title: `Oligopoly Export: Cournot & Stackelberg (${presetName})`,
    description: `Quantity best-response curves for P = ${a} − ${fmtNum(b)}(q₁ + q₂) with Cournot, Stackelberg, and Cartel equilibria.`,
    filename: "oligopoly-reaction-curves.tex",
    code,
    previewSpec,
  };
};

export const downloadTexFile = (filename: string, code: string): void => {
  try {
    const blob = new Blob([code + "\n"], { type: "application/x-tex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 500);
  } catch (err) {
    console.warn("Unable to download .tex file", err);
  }
};
