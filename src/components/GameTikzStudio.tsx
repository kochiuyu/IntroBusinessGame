import React, { useEffect, useState } from "react";
import { QuizVisualDiagram, type QuizVisualSpec } from "./QuizVisualDiagram";
import { downloadTexFile, type TikzExportPayload } from "../utils/tikzExport";

type BuiltinTemplateId = "tree" | "matrix" | "mixed" | "timeline";
type ActiveTemplateId = "custom" | BuiltinTemplateId;

interface BuiltinTikzTemplate {
  id: BuiltinTemplateId;
  shortLabel: string;
  title: string;
  description: string;
  filename: string;
  code: string;
  previewSpec?: QuizVisualSpec;
}

const BUILTIN_TIKZ_TEMPLATES: Record<BuiltinTemplateId, BuiltinTikzTemplate> = {
  tree: {
    id: "tree",
    shortLabel: "Extensive Form Tree",
    title: "Extensive Form Game Tree (SPE)",
    description:
      "Subgame perfect equilibrium in an Entrant vs. Incumbent sequential entry game with backward-induction path highlight.",
    filename: "extensive-form-tree.tex",
    code: `% Requires \\usepackage{tikz} in your LaTeX preamble
\\begin{tikzpicture}[
  level distance=2.5cm,
  sibling distance=1.8cm,
  node/.style={circle, draw, fill=black, inner sep=2pt},
  payoff/.style={font=\\footnotesize}
]
  % Initial Node (Player 1: Entrant)
  \\node[node, label=above:{\\textbf{Entrant}}] (root) at (0, 0) {};

  % Decision Branches
  \\node[node, label=above:{\\textbf{Incumbent}}] (incumbent) at (2.5, 1) {};
  \\node[payoff, label=right:{$(0, 10)$}] (stay_out) at (2.5, -1) {};

  % Terminal Nodes
  \\node[payoff, label=right:{$(2, 3)$}] (accommodate) at (5, 1.8) {};
  \\node[payoff, label=right:{$(-1, -1)$}] (fight) at (5, 0.2) {};

  % Edges with Action Labels
  \\draw[thick, ->] (root) -- (incumbent) node[midway, above left] {Enter};
  \\draw[thick, ->] (root) -- (stay_out) node[midway, below left] {Stay Out};

  % Highlighted Subgame Perfect Path
  \\draw[very thick, red, ->] (incumbent) -- (accommodate) node[midway, above left, text=red] {Accommodate*};
  \\draw[thick, dashed, ->] (incumbent) -- (fight) node[midway, below left] {Price War};
\\end{tikzpicture}`,
    previewSpec: {
      kind: "tree",
      title: "Entrant vs. Incumbent Entry Game",
      caption: "Subgame Perfect Path: Enter → Accommodate (2, 3)",
      rootPlayer: "Entrant",
      p1Label: "Entrant",
      p2Label: "Incumbent",
      branches: [
        {
          action: "Enter",
          nextPlayer: "Incumbent",
          children: [
            { action: "Accommodate*", payoff: ["2", "3"], note: "SPE" },
            { action: "Price War", payoff: ["-1", "-1"] },
          ],
        },
        {
          action: "Stay Out",
          payoff: ["0", "10"],
        },
      ],
    },
  },
  matrix: {
    id: "matrix",
    shortLabel: "Normal Form Matrix",
    title: "2×2 Normal Form Payoff Matrix",
    description:
      "Oligopoly pricing dilemma formatted as a clean TikZ bimatrix with underlined best responses and equilibrium asterisk.",
    filename: "normal-form-matrix.tex",
    code: `% Requires \\usepackage{tikz} in your LaTeX preamble
\\begin{tikzpicture}[scale=1.2]
  % Matrix grid & border
  \\draw[thick] (0,0) grid[step=2] (4,4);

  % Player Labels
  \\node[above] at (2, 4.35) {\\textbf{Firm B (Column Player)}};
  \\node[left, rotate=90, anchor=south] at (-1.35, 2) {\\textbf{Firm A (Row Player)}};

  % Action Labels
  \\node[above] at (1, 4) {Maintain High Price};
  \\node[above] at (3, 4) {Discount / Cut};
  \\node[left] at (0, 3) {High Price};
  \\node[left] at (0, 1) {Discount};

  % Payoff Cells (Firm A, Firm B)
  \\node at (1, 3) {$(10, 10)$};
  \\node at (3, 3) {$(-2, \\underline{15})$};
  \\node at (1, 1) {$(\\underline{15}, -2)$};
  \\node at (3, 1) {\\textbf{$(\\underline{2}, \\underline{2})^*$}};
\\end{tikzpicture}`,
    previewSpec: {
      kind: "matrix",
      title: "Oligopoly Pricing Dilemma",
      caption: "Underlined best responses intersect at (Discount, Discount)*",
      rowPlayer: "Firm A",
      colPlayer: "Firm B",
      rows: ["High Price", "Discount"],
      cols: ["High Price", "Discount"],
      cells: [
        [
          ["10", "10"],
          ["-2", "15★"],
        ],
        [
          ["15★", "-2"],
          ["2★", "2★"],
        ],
      ],
    },
  },
  mixed: {
    id: "mixed",
    shortLabel: "Mixed Strategy Matrix",
    title: "Mixed Strategy Matrix with Probabilities",
    description:
      "2×2 normal-form game annotated with randomization weights (p, 1−p, q, 1−q) and indifference equation caption.",
    filename: "mixed-strategy-matrix.tex",
    code: `% Requires \\usepackage{tikz} and \\usepackage{amsmath} in your LaTeX preamble
\\begin{tikzpicture}[scale=1.2]
  % Matrix grid & border
  \\draw[thick] (0,0) grid[step=2] (4,4);

  % Player & Probability Labels
  \\node[above] at (2, 4.6) {\\textbf{Player 2 (Goalkeeper / Competitor)}};
  \\node[left, rotate=90, anchor=south] at (-1.4, 2) {\\textbf{Player 1 (Kicker / Firm)}};

  % Action Labels with Probabilities
  \\node[above] at (1, 4.1) {Left ($q$)};
  \\node[above] at (3, 4.1) {Right ($1-q$)};
  \\node[left] at (-0.1, 3) {Left ($p$)};
  \\node[left] at (-0.1, 1) {Right ($1-p$)};

  % Payoff Cells (Row, Column)
  \\node at (1, 3) {$(1, -1)$};
  \\node at (3, 3) {$(-1, 1)$};
  \\node at (1, 1) {$(-1, 1)$};
  \\node at (3, 1) {$(1, -1)$};

  % Equilibrium annotation
  \\node[below, font=\\small, align=center] at (2, -0.3) {
    \\textbf{Mixed Strategy Nash Equilibrium:} $p^* = \\frac{1}{2},\\; q^* = \\frac{1}{2}$ \\\\[2pt]
    \\textit{Indifference:} $E[u_2(\\text{Left})] = E[u_2(\\text{Right})] = 0$
  };
\\end{tikzpicture}`,
    previewSpec: {
      kind: "matrix",
      title: "Zero-Sum Mixed Strategy Matrix",
      caption: "MSNE: p* = 0.50, q* = 0.50 · E[u₁] = E[u₂] = 0",
      rowPlayer: "Player 1 (p)",
      colPlayer: "Player 2 (q)",
      rows: ["Left (p)", "Right (1−p)"],
      cols: ["Left (q)", "Right (1−q)"],
      cells: [
        [
          ["+1", "-1"],
          ["-1", "+1"],
        ],
        [
          ["-1", "+1"],
          ["+1", "-1"],
        ],
      ],
    },
  },
  timeline: {
    id: "timeline",
    shortLabel: "Sequential Timeline",
    title: "Strategic Event Timeline",
    description:
      "Three-stage commitment timeline separating sunk capex investment, demand shock revelation, and simultaneous pricing.",
    filename: "strategic-timeline.tex",
    code: `% Requires \\usepackage{tikz} in your LaTeX preamble
\\begin{tikzpicture}[xscale=2.2, font=\\small]
  % Horizontal timeline axis
  \\draw[thick, ->] (0,0) -- (4.5,0) node[right] {\\textbf{Time $t$}};

  % Stage ticks & nodes
  \\foreach \\x/\\t/\\label in {
    0.5/t=0/Irreversible Capex Investment,
    2.0/t=1/Market Demand Shock Revealed,
    3.5/t=2/Simultaneous Price Competition
  } {
    \\draw[thick] (\\x, 0.15) -- (\\x, -0.15);
    \\node[below=5pt, align=center] at (\\x, 0) {\\textbf{\\t} \\\\[2pt] \\footnotesize \\label};
  }

  % Stage Horizon Annotations
  \\draw[<->, dashed, blue] (0.5, 0.8) -- (2.0, 0.8) node[midway, above] {Commitment Horizon};
  \\draw[<->, dashed, violet] (2.0, 0.8) -- (3.5, 0.8) node[midway, above] {Information State};
\\end{tikzpicture}`,
  },
};

const TimelineSchematicPreview: React.FC = () => (
  <figure className="bg-[#FAF8F4] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
    <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200/80 dark:border-slate-800 pb-2.5">
      <span className="font-serif text-[13.5px] font-semibold text-slate-950 dark:text-slate-100">
        Multi-Stage Commitment Timeline
      </span>
      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
        t = 0 → t = 1 → t = 2
      </span>
    </figcaption>
    <svg
      viewBox="0 0 460 156"
      role="img"
      aria-label="Three-stage strategic event timeline from t=0 capex investment to t=1 demand shock to t=2 price competition"
      className="w-full h-auto"
    >
      {/* Horizon Brackets */}
      <line
        x1="62"
        y1="32"
        x2="215"
        y2="32"
        className="stroke-blue-800 dark:stroke-blue-400"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <text
        x="138"
        y="22"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        className="fill-blue-800 dark:fill-blue-400"
      >
        Commitment Horizon
      </text>

      <line
        x1="225"
        y1="32"
        x2="378"
        y2="32"
        className="stroke-emerald-700 dark:stroke-emerald-400"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <text
        x="302"
        y="22"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        Information State
      </text>

      {/* Main Axis */}
      <line
        x1="24"
        y1="72"
        x2="430"
        y2="72"
        className="stroke-slate-700 dark:stroke-slate-400"
        strokeWidth="2"
      />
      <polygon points="436,72 426,67 426,77" className="fill-slate-700 dark:fill-slate-400" />
      <text
        x="438"
        y="88"
        textAnchor="end"
        fontSize="10.5"
        fontWeight="700"
        className="fill-slate-800 dark:fill-slate-200"
      >
        Time t
      </text>

      {/* Three Stage Nodes */}
      {[
        { x: 62, t: "t = 0", l1: "Irreversible", l2: "Capex Investment" },
        { x: 220, t: "t = 1", l1: "Demand Shock", l2: "Revealed" },
        { x: 378, t: "t = 2", l1: "Simultaneous", l2: "Price Competition" },
      ].map((stage) => (
        <g key={stage.t}>
          <circle
            cx={stage.x}
            cy="72"
            r="5.5"
            className="fill-slate-900 dark:fill-slate-100 stroke-white dark:stroke-slate-950"
            strokeWidth="2"
          />
          <text
            x={stage.x}
            y="100"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            className="fill-slate-950 dark:fill-slate-100"
          >
            {stage.t}
          </text>
          <text
            x={stage.x}
            y="118"
            textAnchor="middle"
            fontSize="10"
            className="fill-slate-600 dark:fill-slate-400"
          >
            {stage.l1}
          </text>
          <text
            x={stage.x}
            y="132"
            textAnchor="middle"
            fontSize="10"
            className="fill-slate-600 dark:fill-slate-400"
          >
            {stage.l2}
          </text>
        </g>
      ))}
    </svg>
  </figure>
);

interface GameTikzStudioProps {
  customExport: TikzExportPayload | null;
  onClearCustomExport?: () => void;
  onJumpToSolver?: (solver: "matrix" | "oligopoly") => void;
  onAnnouncement?: (message: string) => void;
}

export const GameTikzStudio: React.FC<GameTikzStudioProps> = ({
  customExport,
  onClearCustomExport,
  onJumpToSolver,
  onAnnouncement,
}) => {
  const [activeId, setActiveId] = useState<ActiveTemplateId>(customExport ? "custom" : "tree");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [externalCanvasOpen, setExternalCanvasOpen] = useState<boolean>(false);
  const [canvasHeight, setCanvasHeight] = useState<"compact" | "tall">("compact");

  useEffect(() => {
    if (customExport) {
      setActiveId("custom");
    }
  }, [customExport?.id]);

  const effectiveId: ActiveTemplateId =
    activeId === "custom" && !customExport ? "tree" : activeId;

  const activeItem =
    effectiveId === "custom" && customExport
      ? {
          key: customExport.id,
          title: customExport.title,
          description: customExport.description,
          filename: customExport.filename,
          code: customExport.code,
          previewSpec: customExport.previewSpec,
          isTimeline: false,
          source: customExport.source,
        }
      : {
          key: effectiveId,
          title: BUILTIN_TIKZ_TEMPLATES[effectiveId as BuiltinTemplateId].title,
          description: BUILTIN_TIKZ_TEMPLATES[effectiveId as BuiltinTemplateId].description,
          filename: BUILTIN_TIKZ_TEMPLATES[effectiveId as BuiltinTemplateId].filename,
          code: BUILTIN_TIKZ_TEMPLATES[effectiveId as BuiltinTemplateId].code,
          previewSpec: BUILTIN_TIKZ_TEMPLATES[effectiveId as BuiltinTemplateId].previewSpec,
          isTimeline: effectiveId === "timeline",
          source: null as "matrix" | "oligopoly" | null,
        };

  const lineCount = activeItem.code.split("\n").length;

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(activeItem.code);
      setCopiedKey(activeItem.key);
      onAnnouncement?.(`Copied ${activeItem.title} LaTeX code.`);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      onAnnouncement?.("Clipboard copy failed. Select the code block manually.");
    }
  };

  return (
    <div className="space-y-7">
      {/* Editorial Header */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 pb-5 border-b border-stone-200/90 dark:border-slate-800">
        <div className="space-y-1.5 max-w-2xl min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Publication &amp; Presentation Visuals</span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span>LaTeX / Beamer Ready</span>
          </div>
          <h2 className="font-serif text-xl sm:text-[1.45rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight text-balance">
            GameTikz Studio — LaTeX TikZ Diagram Workbench
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Preview publication-ready game trees, normal-form bimatrices, and exported solver plots
            locally, copy or download <code className="font-mono text-xs">.tex</code> code, or
            expand the external visual editor on demand.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onJumpToSolver && (
            <button
              type="button"
              onClick={() => onJumpToSolver(activeItem.source ?? "matrix")}
              className="px-3.5 py-2 min-h-[40px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#FAF8F4] dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              {activeItem.source === "oligopoly"
                ? "← Back to Oligopoly Solver"
                : "← Edit in 2×2 Matrix Solver"}
            </button>
          )}
          <a
            href="https://kochiuyu.github.io/GameTikzStudio/"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Open Standalone Studio ↗</span>
          </a>
        </div>
      </div>

      {/* Template Switcher Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="LaTeX TikZ diagram templates"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800"
        >
          {customExport && (
            <button
              type="button"
              role="tab"
              aria-selected={effectiveId === "custom"}
              onClick={() => setActiveId("custom")}
              className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                effectiveId === "custom"
                  ? "bg-blue-800 dark:bg-blue-500 text-white font-semibold"
                  : "text-blue-800 dark:text-blue-400 hover:bg-white/70 dark:hover:bg-slate-800 font-medium"
              }`}
            >
              ★ Live Solver Export
            </button>
          )}
          {(Object.values(BUILTIN_TIKZ_TEMPLATES) as BuiltinTikzTemplate[]).map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              role="tab"
              aria-selected={effectiveId === tpl.id}
              onClick={() => setActiveId(tpl.id)}
              className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                effectiveId === tpl.id
                  ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold border border-stone-200/90 dark:border-slate-700"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 font-medium border border-transparent"
              }`}
            >
              {tpl.shortLabel}
            </button>
          ))}
        </div>

        {customExport && effectiveId === "custom" && onClearCustomExport && (
          <button
            type="button"
            onClick={() => {
              onClearCustomExport();
              setActiveId("tree");
            }}
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 underline cursor-pointer"
          >
            Dismiss Export
          </button>
        )}
      </div>

      {/* Two-Column Split Studio: Local Visual Preview (5 cols) + LaTeX Code Sheet (7 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Instant Local SVG Visual Preview */}
        <div className="xl:col-span-5 space-y-3">
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="font-serif text-[14.5px] font-semibold text-slate-950 dark:text-slate-100">
              Local Schematic Preview
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Instant SVG
            </span>
          </div>

          {activeItem.isTimeline ? (
            <TimelineSchematicPreview />
          ) : activeItem.previewSpec ? (
            <QuizVisualDiagram spec={activeItem.previewSpec} />
          ) : null}

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {activeItem.description}
          </p>
        </div>

        {/* Right: Clean LaTeX TikZ Code Viewer */}
        <div className="xl:col-span-7 bg-[#111827] dark:bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-100 truncate">
                {activeItem.title}
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-400">
                {activeItem.filename} · {lineCount} lines · \usepackage&#123;tikz&#125;
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  downloadTexFile(activeItem.filename, activeItem.code);
                  onAnnouncement?.(`Downloaded ${activeItem.filename}.`);
                }}
                className="px-3 py-1.5 min-h-[34px] rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                Download .tex
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3.5 py-1.5 min-h-[34px] rounded-lg bg-blue-700 hover:bg-blue-600 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span aria-live="polite">
                  {copiedKey === activeItem.key ? "Copied ✓" : "Copy LaTeX"}
                </span>
              </button>
            </div>
          </div>

          <pre className="p-4 sm:p-5 font-mono text-[12px] text-slate-200 leading-[1.65] overflow-x-auto max-h-[420px]">
            <code>{activeItem.code}</code>
          </pre>
        </div>
      </div>

      {/* Expandable On-Demand External GameTikz Studio Canvas */}
      <div className="border border-stone-200/90 dark:border-slate-800 rounded-xl overflow-hidden bg-[#F7F5F0]/80 dark:bg-slate-950/60">
        <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="font-serif text-[14.5px] font-semibold text-slate-950 dark:text-slate-100">
              External Visual Canvas — GameTikzStudio
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Load the drag-and-drop web authoring tool (kochiuyu.github.io/GameTikzStudio) inline
              when you need custom multi-branch trees or information sets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {externalCanvasOpen && (
              <div
                role="group"
                aria-label="External canvas height"
                className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-[11px]"
              >
                <button
                  type="button"
                  aria-pressed={canvasHeight === "compact"}
                  onClick={() => setCanvasHeight("compact")}
                  className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                    canvasHeight === "compact"
                      ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  Compact
                </button>
                <button
                  type="button"
                  aria-pressed={canvasHeight === "tall"}
                  onClick={() => setCanvasHeight("tall")}
                  className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                    canvasHeight === "tall"
                      ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  Full Height
                </button>
              </div>
            )}

            <button
              type="button"
              aria-expanded={externalCanvasOpen}
              onClick={() => setExternalCanvasOpen((prev) => !prev)}
              className={`px-4 py-2 min-h-[40px] rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                externalCanvasOpen
                  ? "bg-white dark:bg-slate-900 border-stone-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800"
                  : "bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white"
              }`}
            >
              {externalCanvasOpen ? "Collapse External Canvas" : "Expand External Canvas"}
            </button>
          </div>
        </div>

        {externalCanvasOpen && (
          <div className="border-t border-stone-200/90 dark:border-slate-800 bg-white animate-fadeIn">
            <iframe
              src="https://kochiuyu.github.io/GameTikzStudio/"
              title="GameTikzStudio Visual Editor"
              className={`w-full border-0 bg-white transition-all ${
                canvasHeight === "tall" ? "h-[760px]" : "h-[540px]"
              }`}
            />
          </div>
        )}
      </div>
    </div>
  );
};
