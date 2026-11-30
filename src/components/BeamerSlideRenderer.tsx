import React, { useId, useState } from "react";
import type {
  BeamerContentBlock,
  BeamerFrameSlide,
  BeamerGameTreeBranch,
  BeamerGameTreeDecision,
  BeamerGameTreeTerminal,
  BeamerListItem,
  BeamerMatrixCell,
} from "../data/curatedDecks";
import { MathTex } from "./MathTex";
import { AnnotatedProse } from "./GlossaryTerm";
import { BeamerTikzDiagram } from "./BeamerTikzDiagram";
import { SvgLightboxModal } from "./SvgLightboxModal";

interface BeamerSlideRendererProps {
  slide: BeamerFrameSlide;
  revealStep: number;
  onChangeRevealStep?: (step: number) => void;
  isPrintMode?: boolean;
  /** Hide bottom step-reveal toolbar (used in default full-state web reading mode until user enters Step-by-Step) */
  hideRevealBar?: boolean;
  /** Calm editorial textbook typography & flattened tonal blocks for normal web reading view (disabled in Presenter Mode & Print/PPTX) */
  editorialWebMode?: boolean;
  /** Optional CTA shown cleanly at the end of a main deck when an appendix exists */
  appendixCta?: {
    count: number;
    onOpenAppendix: () => void;
  };
  returnToMainCta?: {
    onReturnToMain: () => void;
  };
}

/** Renders dual-coded (Row = Blue, Column = Red) payoff cell with bold/underline best-response marks and highlight boxes */
const PayoffMatrixCellView: React.FC<{
  cell: BeamerMatrixCell;
  effectiveStep: number;
}> = ({ cell, effectiveStep }) => {
  const showRowBR =
    Boolean(cell.rowBestResponse) &&
    (cell.revealAtStep?.rowBR === undefined || effectiveStep >= cell.revealAtStep.rowBR);
  const showColBR =
    Boolean(cell.colBestResponse) &&
    (cell.revealAtStep?.colBR === undefined || effectiveStep >= cell.revealAtStep.colBR);
  const showHighlight =
    Boolean(cell.highlight) &&
    (cell.revealAtStep?.highlight === undefined || effectiveStep >= cell.revealAtStep.highlight);

  const highlightClass = showHighlight
    ? cell.highlight === "equilibrium"
      ? "bg-emerald-50/95 dark:bg-emerald-950/50 ring-2 ring-emerald-600/80 dark:ring-emerald-400/75"
      : "bg-blue-50/95 dark:bg-blue-950/45 ring-2 ring-blue-600/75 dark:ring-blue-400/75"
    : "";

  return (
    <span
      className={`inline-flex items-baseline justify-center gap-0.5 px-3 py-1 rounded-lg font-mono tabular-nums text-lg sm:text-xl transition-all duration-200 ${highlightClass}`}
    >
      <span className="text-slate-400 dark:text-slate-500">(</span>
      <span
        className={`text-blue-700 dark:text-blue-400 transition-all duration-150 ${
          showRowBR
            ? "font-extrabold underline decoration-2 underline-offset-4"
            : "font-semibold"
        }`}
      >
        {cell.row}
      </span>
      <span className="text-slate-400 dark:text-slate-500">,</span>
      <span
        className={`text-rose-700 dark:text-rose-400 transition-all duration-150 ${
          showColBR
            ? "font-extrabold underline decoration-2 underline-offset-4"
            : "font-semibold"
        }`}
      >
        {cell.col}
      </span>
      <span className="text-slate-400 dark:text-slate-500">)</span>
    </span>
  );
};

interface TreePositionedNode {
  x: number;
  y: number;
  depth: number;
  node: BeamerGameTreeDecision | BeamerGameTreeTerminal;
  side: "root" | "left" | "right";
  children: Array<{
    branch: BeamerGameTreeBranch;
    child: TreePositionedNode;
    side: "left" | "right";
  }>;
}

function measureTreeStats(node: BeamerGameTreeDecision | BeamerGameTreeTerminal): {
  leaves: number;
  maxDepth: number;
} {
  if (node.kind === "terminal") return { leaves: 1, maxDepth: 0 };
  const left = measureTreeStats(node.branches[0].child);
  const right = measureTreeStats(node.branches[1].child);
  return {
    leaves: left.leaves + right.leaves,
    maxDepth: 1 + Math.max(left.maxDepth, right.maxDepth),
  };
}

const DiagramExpandCue: React.FC = () => (
  <span
    aria-hidden="true"
    className="print-hide pointer-events-none absolute top-2 right-2 w-6 h-6 rounded-md bg-white/90 dark:bg-slate-900/90 border border-stone-200/90 dark:border-slate-700 text-slate-500 dark:text-slate-400 inline-flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-xs"
  >
    <svg
      className="w-3.5 h-3.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="m21 3-7 7" />
      <path d="m3 21 7-7" />
    </svg>
  </span>
);

/** Dual-coded SVG game tree matching Beamer TikZ trees with backward-induction step highlights */
const GameTreeBlockView: React.FC<{
  root: BeamerGameTreeDecision;
  compact?: boolean;
  legend?: { p1Legend: string; p2Legend: string };
  caption?: string;
  effectiveStep: number;
  isPrintMode?: boolean;
}> = ({ root, compact = false, legend, caption, effectiveStep, isPrintMode = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { leaves, maxDepth } = measureTreeStats(root);
  const isDeep = maxDepth >= 3;
  const isWideTree = leaves >= 5;
  const width = isWideTree ? 660 : isDeep ? 520 : 460;
  const topPad = 42;
  const levelGap = isWideTree ? 74 : isDeep ? 72 : 76;
  const bottomPad = 38;
  const height = topPad + maxDepth * levelGap + bottomPad;
  const padX = isWideTree ? 54 : isDeep ? 74 : 82;
  const usableWidth = width - padX * 2;

  let nextLeafIndex = 0;
  const buildLayout = (
    node: BeamerGameTreeDecision | BeamerGameTreeTerminal,
    depth: number,
    side: "root" | "left" | "right"
  ): TreePositionedNode => {
    const y = topPad + depth * levelGap;
    if (node.kind === "terminal") {
      const x =
        leaves <= 1
          ? width / 2
          : padX + (nextLeafIndex / (leaves - 1)) * usableWidth;
      nextLeafIndex += 1;
      return { x, y, depth, node, side, children: [] };
    }

    const leftChild = buildLayout(node.branches[0].child, depth + 1, "left");
    const rightChild = buildLayout(node.branches[1].child, depth + 1, "right");
    const x = (leftChild.x + rightChild.x) / 2;

    return {
      x,
      y,
      depth,
      node,
      side,
      children: [
        { branch: node.branches[0], child: leftChild, side: "left" },
        { branch: node.branches[1], child: rightChild, side: "right" },
      ],
    };
  };

  const laidOut = buildLayout(root, 0, "root");

  const edges: Array<{
    key: string;
    from: TreePositionedNode;
    to: TreePositionedNode;
    branch: BeamerGameTreeBranch;
    side: "left" | "right";
  }> = [];
  const nodes: Array<{ key: string; item: TreePositionedNode }> = [];

  const collect = (item: TreePositionedNode, pathKey: string) => {
    nodes.push({ key: pathKey, item });
    item.children.forEach((edge, idx) => {
      edges.push({
        key: `${pathKey}-e${idx}`,
        from: item,
        to: edge.child,
        branch: edge.branch,
        side: edge.side,
      });
      collect(edge.child, `${pathKey}-${idx}`);
    });
  };
  collect(laidOut, "n");

  const nodeRadius = isDeep ? 14 : 16;

  const treeSvg = (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`Sequential game tree starting with ${root.label}`}
      className="w-full h-auto overflow-visible select-none"
    >
          {/* Layer 1: Branch lines */}
          {edges.map(({ key, from, to, branch }) => {
            const isHighlighted =
              branch.highlight === "equilibrium" &&
              (branch.revealHighlightAtStep === undefined ||
                effectiveStep >= branch.revealHighlightAtStep);

            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const dist = Math.hypot(dx, dy) || 1;
            const startX = from.x + (dx / dist) * nodeRadius;
            const startY = from.y + (dy / dist) * nodeRadius;
            const endOffset = to.node.kind === "decision" ? nodeRadius : 16;
            const endX = to.x - (dx / dist) * endOffset;
            const endY = to.y - (dy / dist) * endOffset;

            return (
              <line
                key={`${key}-line`}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                strokeWidth={isHighlighted ? 3 : 1.6}
                strokeLinecap="round"
                className={
                  isHighlighted
                    ? "stroke-emerald-600 dark:stroke-emerald-400 transition-all duration-200"
                    : "stroke-slate-400 dark:stroke-slate-600 transition-all duration-200"
                }
              />
            );
          })}

          {/* Layer 2: Decision circles & terminal highlight boxes */}
          {nodes.map(({ key, item }) => {
            if (item.node.kind === "decision") {
              const isP1 = item.node.player === "p1";
              return (
                <circle
                  key={`${key}-shape`}
                  cx={item.x}
                  cy={item.y}
                  r={nodeRadius}
                  strokeWidth="2"
                  className={
                    isP1
                      ? "fill-blue-50 dark:fill-blue-950/80 stroke-blue-700 dark:stroke-blue-400"
                      : "fill-rose-50 dark:fill-rose-950/80 stroke-rose-700 dark:stroke-rose-400"
                  }
                />
              );
            }

            const term = item.node;
            const showHighlight =
              term.highlight === "equilibrium" &&
              (term.revealHighlightAtStep === undefined ||
                effectiveStep >= term.revealHighlightAtStep);
            const boxWidth = term.p1.length > 1 || term.p2.length > 1 ? 64 : 56;

            return showHighlight ? (
              <rect
                key={`${key}-box`}
                x={item.x - boxWidth / 2}
                y={item.y - 14}
                width={boxWidth}
                height={28}
                rx={7}
                strokeWidth="2"
                className="fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-600 dark:stroke-emerald-400 transition-all duration-200"
              />
            ) : null;
          })}

          {/* Layer 3: All action, node, and payoff text labels on top */}
          {edges.map(({ key, from, to, branch, side }) => {
            const isHighlighted =
              branch.highlight === "equilibrium" &&
              (branch.revealHighlightAtStep === undefined ||
                effectiveStep >= branch.revealHighlightAtStep);

            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const dist = Math.hypot(dx, dy) || 1;
            const startX = from.x + (dx / dist) * nodeRadius;
            const startY = from.y + (dy / dist) * nodeRadius;
            const endOffset = to.node.kind === "decision" ? nodeRadius : 16;
            const endX = to.x - (dx / dist) * endOffset;
            const endY = to.y - (dy / dist) * endOffset;

            const midX = (startX + endX) / 2;
            const midY = (startY + endY) / 2;
            const labelX = side === "left" ? midX - 10 : midX + 10;
            const labelAnchor = side === "left" ? "end" : "start";

            return (
              <text
                key={`${key}-label`}
                x={labelX}
                y={midY + 3}
                textAnchor={labelAnchor}
                className={`text-[12px] transition-colors duration-200 ${
                  isHighlighted
                    ? "fill-emerald-700 dark:fill-emerald-400 font-bold"
                    : "fill-slate-700 dark:fill-slate-300 font-medium"
                }`}
              >
                {branch.actionLabel}
              </text>
            );
          })}

          {nodes.map(({ key, item }) => {
            if (item.node.kind === "decision") {
              const isP1 = item.node.player === "p1";
              const isRoot = item.side === "root";
              return (
                <g key={`${key}-labels`}>
                  <text
                    x={item.x}
                    y={item.y + 4.5}
                    textAnchor="middle"
                    className={`text-[12.5px] font-bold ${
                      isP1
                        ? "fill-blue-800 dark:fill-blue-300"
                        : "fill-rose-800 dark:fill-rose-300"
                    }`}
                  >
                    {item.node.symbol}
                  </text>
                  <text
                    x={
                      isRoot
                        ? item.x
                        : item.side === "right"
                          ? item.x + nodeRadius + 8
                          : item.x - nodeRadius - 8
                    }
                    y={isRoot ? item.y - nodeRadius - 8 : item.y + 4}
                    textAnchor={
                      isRoot ? "middle" : item.side === "right" ? "start" : "end"
                    }
                    className={`text-[11.5px] font-semibold ${
                      isP1
                        ? "fill-blue-700 dark:fill-blue-400"
                        : "fill-rose-700 dark:fill-rose-400"
                    }`}
                  >
                    {item.node.label}
                  </text>
                </g>
              );
            }

            const term = item.node;
            return (
              <text
                key={`${key}-payoff`}
                x={item.x}
                y={item.y + 5}
                textAnchor="middle"
                className="font-mono text-[13.5px] font-bold"
              >
                <tspan className="fill-slate-400 dark:fill-slate-500">(</tspan>
                <tspan className="fill-blue-700 dark:fill-blue-400">{term.p1}</tspan>
                <tspan className="fill-slate-400 dark:fill-slate-500">, </tspan>
                <tspan className="fill-rose-700 dark:fill-rose-400">{term.p2}</tspan>
                <tspan className="fill-slate-400 dark:fill-slate-500">)</tspan>
              </text>
            );
          })}
    </svg>
  );

  const openExpanded = (e: React.SyntheticEvent) => {
    if (isPrintMode) return;
    e.stopPropagation();
    setIsExpanded(true);
  };

  return (
    <div className="space-y-2 flex flex-col items-center">
      <div
        role={isPrintMode ? undefined : "button"}
        tabIndex={isPrintMode ? undefined : 0}
        onClick={isPrintMode ? undefined : openExpanded}
        onKeyDown={
          isPrintMode
            ? undefined
            : (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openExpanded(e);
                }
              }
        }
        aria-label={
          isPrintMode
            ? undefined
            : `Enlarge game tree: ${caption || `Sequential game tree starting with ${root.label}`}`
        }
        title={isPrintMode ? undefined : "Click to enlarge diagram"}
        className={`group relative w-full rounded-xl transition-colors ${
          compact ? "max-w-md" : isWideTree ? "max-w-2xl" : "max-w-xl"
        } ${
          isPrintMode
            ? ""
            : "cursor-zoom-in hover:bg-stone-50/70 dark:hover:bg-slate-800/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/60"
        }`}
      >
        {treeSvg}
        {!isPrintMode && <DiagramExpandCue />}
      </div>

      {legend && (
        <div className="w-full max-w-xl flex flex-wrap items-center justify-between gap-2 text-xs pt-0.5">
          <span className="font-medium text-blue-700 dark:text-blue-400">
            {legend.p1Legend}
          </span>
          <span className="font-medium text-rose-700 dark:text-rose-400">
            {legend.p2Legend}
          </span>
        </div>
      )}

      {caption && (
        <p className="text-xs text-slate-500 dark:text-slate-400 text-center pt-0.5">
          {caption}
        </p>
      )}

      {!isPrintMode && (
        <SvgLightboxModal
          isOpen={isExpanded}
          onClose={() => setIsExpanded(false)}
          title={`Sequential game tree starting with ${root.label}`}
          caption={caption}
        >
          {treeSvg}
        </SvgLightboxModal>
      )}
    </div>
  );
};

/** Crisp responsive SVG matching Beamer TikZ ZOPA number line */
const ZopaDiagramView: React.FC<{
  sellerLabel?: string;
  buyerLabel?: string;
  zopaLabel?: string;
  caption?: string;
  isPrintMode?: boolean;
}> = ({
  sellerLabel = "Seller's minimum",
  buyerLabel = "Buyer's maximum",
  zopaLabel = "ZOPA",
  caption,
  isPrintMode = false,
}) => {
  const rawId = useId();
  const baseId = `zopa-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [isExpanded, setIsExpanded] = useState(false);
  const sellerLines = sellerLabel.split("\n");
  const buyerLines = buyerLabel.split("\n");

  const renderSvg = (markerId: string) => (
    <svg
      viewBox="0 0 560 128"
      role="img"
      aria-label="Zone of Possible Agreement number line between seller's minimum and buyer's maximum"
      className="w-full max-w-full h-auto overflow-hidden select-none"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path
            d="M 0 1.5 L 10 5 L 0 8.5 z"
            className="fill-slate-800 dark:fill-slate-200"
          />
        </marker>
      </defs>

      {/* Layer 1: Axis, ZOPA interval, and boundary ticks */}
      <line
        x1="28"
        y1="56"
        x2="528"
        y2="56"
        strokeWidth="2.8"
        markerEnd={`url(#${markerId})`}
        className="stroke-slate-800 dark:stroke-slate-200"
      />
          <line
            x1="180"
            y1="56"
            x2="416"
            y2="56"
            strokeWidth="10"
            strokeLinecap="round"
            className="stroke-emerald-600 dark:stroke-emerald-400"
          />
          <line
            x1="178"
            y1="42"
            x2="178"
            y2="70"
            strokeWidth="2.4"
            className="stroke-blue-700 dark:stroke-blue-400"
          />
          <line
            x1="418"
            y1="42"
            x2="418"
            y2="70"
            strokeWidth="2.4"
            className="stroke-rose-700 dark:stroke-rose-400"
          />

          {/* Layer 2: All labels rendered on top */}
          <text
            x="298"
            y="34"
            textAnchor="middle"
            className="text-[15px] font-bold tracking-wide fill-emerald-700 dark:fill-emerald-400"
          >
            {zopaLabel}
          </text>
          <text
            x="178"
            y="92"
            textAnchor="middle"
            className="text-[13px] font-semibold fill-blue-700 dark:fill-blue-400"
          >
            {sellerLines.map((line, i) => (
              <tspan key={i} x="178" dy={i === 0 ? 0 : 16}>
                {line}
              </tspan>
            ))}
          </text>
          <text
            x="418"
            y="92"
            textAnchor="middle"
            className="text-[13px] font-semibold fill-rose-700 dark:fill-rose-400"
          >
            {buyerLines.map((line, i) => (
              <tspan key={i} x="418" dy={i === 0 ? 0 : 16}>
                {line}
              </tspan>
            ))}
          </text>
      </svg>
  );

  const openExpanded = (e: React.SyntheticEvent) => {
    if (isPrintMode) return;
    e.stopPropagation();
    setIsExpanded(true);
  };

  return (
    <div className="beamer-tikz-wrapper space-y-2 flex flex-col items-center py-2 w-full min-w-0 max-w-full overflow-hidden">
      <div
        role={isPrintMode ? undefined : "button"}
        tabIndex={isPrintMode ? undefined : 0}
        onClick={isPrintMode ? undefined : openExpanded}
        onKeyDown={
          isPrintMode
            ? undefined
            : (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openExpanded(e);
                }
              }
        }
        aria-label={isPrintMode ? undefined : `Enlarge diagram: ${caption || zopaLabel}`}
        title={isPrintMode ? undefined : "Click to enlarge diagram"}
        className={`beamer-tikz-frame group relative w-full min-w-0 max-w-xl overflow-hidden rounded-xl transition-colors ${
          isPrintMode
            ? ""
            : "cursor-zoom-in hover:bg-stone-50/70 dark:hover:bg-slate-800/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/60"
        }`}
      >
        {renderSvg(`${baseId}-inline`)}
        {!isPrintMode && <DiagramExpandCue />}
      </div>
      {caption && (
        <p
          title={caption}
          className="beamer-tikz-caption w-full min-w-0 max-w-xl text-xs text-slate-500 dark:text-slate-400 text-center break-words [overflow-wrap:anywhere] line-clamp-2 print:line-clamp-none"
        >
          {caption}
        </p>
      )}
      {!isPrintMode && (
        <SvgLightboxModal
          isOpen={isExpanded}
          onClose={() => setIsExpanded(false)}
          title={zopaLabel}
          caption={caption}
        >
          {renderSvg(`${baseId}-modal`)}
        </SvgLightboxModal>
      )}
    </div>
  );
};

/** Crisp responsive SVG matching Beamer TikZ Graphical Nash Bargaining diagram */
const NashBargainingDiagramView: React.FC<{
  caption?: string;
  isPrintMode?: boolean;
}> = ({ caption, isPrintMode = false }) => {
  const rawId = useId();
  const baseId = `nash-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [isExpanded, setIsExpanded] = useState(false);

  // Coordinate transform matching TikZ domain x in [0, 8.2], y in [0, 6.0]
  const ox = 56;
  const oy = 290;
  const sx = 54;
  const sy = 44;
  const px = (x: number) => ox + x * sx;
  const py = (y: number) => oy - y * sy;

  const sampleCurve = (
    fn: (x: number) => number,
    xStart: number,
    xEnd: number,
    steps: number
  ) => {
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const x = xStart + ((xEnd - xStart) * i) / steps;
      const y = fn(x);
      pts.push(`${i === 0 ? "M" : "L"} ${px(x).toFixed(1)} ${py(y).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const frontierFn = (x: number) => 5.2 - 0.25 * Math.pow(x - 1.5, 2);
  const lowerContourFn = (x: number) => 1.2 + 3.0 / (x - 1.5);
  const tangentContourFn = (x: number) => 1.2 + 6.155 / (x - 1.5);

  // Shaded feasible bargaining set: x in [1.5, 5.5], y >= 1.2 below frontier
  const shadedPath = [
    `M ${px(1.5).toFixed(1)} ${py(1.2).toFixed(1)}`,
    `L ${px(1.5).toFixed(1)} ${py(5.2).toFixed(1)}`,
    ...Array.from({ length: 40 }, (_, i) => {
      const x = 1.5 + (4.0 * (i + 1)) / 40;
      return `L ${px(x).toFixed(1)} ${py(frontierFn(x)).toFixed(1)}`;
    }),
    `L ${px(5.5).toFixed(1)} ${py(1.2).toFixed(1)}`,
    "Z",
  ].join(" ");

  const frontierPath = sampleCurve(frontierFn, 0.8, 5.8, 50);
  const lowerContourPath = sampleCurve(lowerContourFn, 2.25, 5.3, 40);
  const tangentContourPath = sampleCurve(tangentContourFn, 2.62, 5.8, 45);

  const renderSvg = (markerId: string) => (
    <svg
      viewBox="0 0 560 325"
      role="img"
      aria-label="Graphical Nash Bargaining showing feasible bargaining set, disagreement point d, efficient frontier, and tangent Nash-product contour"
      className="w-full max-w-full h-auto overflow-hidden select-none"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 0 1.5 L 10 5 L 0 8.5 z"
            className="fill-slate-700 dark:fill-slate-300"
          />
        </marker>
      </defs>

      {/* Layer 1: Shaded feasible bargaining set */}
      <path
        d={shadedPath}
        className="fill-slate-200/70 dark:fill-slate-800/75"
      />

      {/* Layer 2: Axes, disagreement guides, frontier, and contours */}
      <line
        x1={px(0)}
        y1={py(0)}
        x2={px(8.0)}
        y2={py(0)}
        strokeWidth="1.8"
        markerEnd={`url(#${markerId})`}
        className="stroke-slate-700 dark:stroke-slate-300"
      />
      <line
        x1={px(0)}
        y1={py(0)}
        x2={px(0)}
        y2={py(5.9)}
        strokeWidth="1.8"
        markerEnd={`url(#${markerId})`}
        className="stroke-slate-700 dark:stroke-slate-300"
      />
          <line
            x1={px(1.5)}
            y1={py(0)}
            x2={px(1.5)}
            y2={py(5.5)}
            strokeWidth="1.4"
            strokeDasharray="5 4"
            className="stroke-slate-400 dark:stroke-slate-500"
          />
          <line
            x1={px(0)}
            y1={py(1.2)}
            x2={px(6.2)}
            y2={py(1.2)}
            strokeWidth="1.4"
            strokeDasharray="5 4"
            className="stroke-slate-400 dark:stroke-slate-500"
          />
          <path
            d={frontierPath}
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            className="stroke-blue-800 dark:stroke-blue-400"
          />
          <path
            d={lowerContourPath}
            fill="none"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            className="stroke-emerald-500/70 dark:stroke-emerald-400/60"
          />
          <path
            d={tangentContourPath}
            fill="none"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="stroke-emerald-600 dark:stroke-emerald-400"
          />

          {/* Layer 3: Key points */}
          <circle
            cx={px(1.5)}
            cy={py(1.2)}
            r="4.2"
            className="fill-slate-900 dark:fill-slate-100"
          />
          <circle
            cx={px(3.81)}
            cy={py(3.87)}
            r="5"
            className="fill-emerald-600 dark:fill-emerald-400"
          />

          {/* Layer 4: All text labels on top in clear open space */}
          <text
            x={px(8.18)}
            y={py(0) + 4}
            className="text-[13px] font-serif italic font-semibold fill-slate-800 dark:fill-slate-200"
          >
            x₁
          </text>
          <text
            x={px(0)}
            y={py(6.1)}
            textAnchor="middle"
            className="text-[13px] font-serif italic font-semibold fill-slate-800 dark:fill-slate-200"
          >
            x₂
          </text>
          <text
            x={px(1.5)}
            y={py(0) + 18}
            textAnchor="middle"
            className="text-[12.5px] font-serif italic fill-slate-800 dark:fill-slate-200"
          >
            d₁
          </text>
          <text
            x={px(0) - 10}
            y={py(1.2) + 4}
            textAnchor="end"
            className="text-[12.5px] font-serif italic fill-slate-800 dark:fill-slate-200"
          >
            d₂
          </text>
          <text
            x={px(5.58)}
            y={py(1.68)}
            className="text-[12px] font-semibold fill-blue-800 dark:fill-blue-400"
          >
            efficient frontier
          </text>
          <text
            x={px(5.88)}
            y={py(2.7)}
            className="text-[11.5px] font-medium fill-emerald-700 dark:fill-emerald-400"
          >
            (x₁ − d₁)(x₂ − d₂) = c*
          </text>
          <text
            x={px(1.68)}
            y={py(0.8)}
            textAnchor="start"
            className="text-[11.5px] font-medium fill-slate-800 dark:fill-slate-200"
          >
            d = (d₁, d₂)
          </text>
          <text
            x={px(3.96)}
            y={py(4.02)}
            className="text-[12.5px] font-bold fill-emerald-700 dark:fill-emerald-400"
          >
            Nash solution
          </text>
        </svg>
  );

  const openExpanded = (e: React.SyntheticEvent) => {
    if (isPrintMode) return;
    e.stopPropagation();
    setIsExpanded(true);
  };

  return (
    <div className="beamer-tikz-wrapper space-y-1.5 flex flex-col items-center w-full min-w-0 max-w-full overflow-hidden">
      <div
        role={isPrintMode ? undefined : "button"}
        tabIndex={isPrintMode ? undefined : 0}
        onClick={isPrintMode ? undefined : openExpanded}
        onKeyDown={
          isPrintMode
            ? undefined
            : (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openExpanded(e);
                }
              }
        }
        aria-label={
          isPrintMode
            ? undefined
            : `Enlarge diagram: ${caption || "Graphical Nash Bargaining"}`
        }
        title={isPrintMode ? undefined : "Click to enlarge diagram"}
        className={`beamer-tikz-frame group relative w-full min-w-0 max-w-xl overflow-hidden rounded-xl transition-colors ${
          isPrintMode
            ? ""
            : "cursor-zoom-in hover:bg-stone-50/70 dark:hover:bg-slate-800/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/60"
        }`}
      >
        {renderSvg(`${baseId}-inline`)}
        {!isPrintMode && <DiagramExpandCue />}
      </div>
      {caption && (
        <p
          title={caption}
          className="beamer-tikz-caption w-full min-w-0 max-w-xl text-xs text-slate-500 dark:text-slate-400 text-center break-words [overflow-wrap:anywhere] line-clamp-2 print:line-clamp-none"
        >
          {caption}
        </p>
      )}
      {!isPrintMode && (
        <SvgLightboxModal
          isOpen={isExpanded}
          onClose={() => setIsExpanded(false)}
          title="Graphical Nash Bargaining"
          caption={caption}
        >
          {renderSvg(`${baseId}-modal`)}
        </SvgLightboxModal>
      )}
    </div>
  );
};

const BeamerListItemView: React.FC<{
  item: string | BeamerListItem;
  enableGlossary?: boolean;
}> = ({ item, enableGlossary = false }) => {
  const renderText = (text: string, maxTerms = 3) =>
    enableGlossary ? <AnnotatedProse text={text} maxTerms={maxTerms} /> : text;

  if (typeof item === "string") {
    return <span>{renderText(item, 4)}</span>;
  }
  return (
    <span>
      {item.lead && (
        <strong className="font-semibold text-slate-900 dark:text-slate-50 mr-1.5">
          {renderText(item.lead, 2)}
        </strong>
      )}
      {renderText(item.text, 4)}
      {item.accent && (
        <>
          <span
            className={
              item.accent.role === "row"
                ? "font-semibold text-blue-700 dark:text-blue-400"
                : item.accent.role === "col"
                  ? "font-semibold text-rose-700 dark:text-rose-400"
                  : "font-semibold text-slate-900 dark:text-slate-50"
            }
          >
            {item.accent.value}
          </span>
          {item.accent.after ? renderText(item.accent.after, 2) : null}
        </>
      )}
      {item.payoffPair && (
        <>
          <span className="inline-flex items-baseline font-mono tabular-nums font-semibold">
            <span className="text-slate-400 dark:text-slate-500">(</span>
            <span className="text-blue-700 dark:text-blue-400">{item.payoffPair.row}</span>
            <span className="text-slate-400 dark:text-slate-500">, </span>
            <span className="text-rose-700 dark:text-rose-400">{item.payoffPair.col}</span>
            <span className="text-slate-400 dark:text-slate-500">)</span>
          </span>
          {item.payoffPair.after ? renderText(item.payoffPair.after, 2) : null}
        </>
      )}
      {item.math && (
        <span className="ml-1.5">
          <MathTex tex={item.math} />
        </span>
      )}
    </span>
  );
};

const BeamerBlockView: React.FC<{
  block: BeamerContentBlock;
  effectiveStep: number;
  editorialWebMode?: boolean;
  enableGlossary?: boolean;
  isPrintMode?: boolean;
  stretchHeight?: boolean;
}> = ({
  block,
  effectiveStep,
  editorialWebMode = false,
  enableGlossary = false,
  isPrintMode = false,
  stretchHeight = false,
}) => {
  const renderText = (text: string, maxTerms = 4) =>
    enableGlossary ? <AnnotatedProse text={text} maxTerms={maxTerms} /> : text;

  switch (block.kind) {
    case "beamer-title":
      return (
        <div
          className={`flex flex-col justify-center items-center text-center max-w-3xl mx-auto ${
            editorialWebMode ? "py-4 sm:py-6 space-y-5" : "h-full py-8 sm:py-12 space-y-6"
          }`}
        >
          <div className="text-xs font-medium text-blue-800 dark:text-blue-400 tracking-wide">
            {block.institute && (
              <>
                <span>{block.institute}</span>
                <span className="mx-2 text-stone-300 dark:text-slate-700" aria-hidden="true">
                  ·
                </span>
              </>
            )}
            <span>{block.term}</span>
          </div>

          <div className="space-y-3">
            <h1
              className={`font-serif font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-[1.14] text-balance ${
                editorialWebMode ? "text-2xl sm:text-4xl" : "text-3xl sm:text-5xl"
              }`}
            >
              {block.courseTitle}
            </h1>
            <p
              className={`text-slate-600 dark:text-slate-300 font-medium text-balance ${
                editorialWebMode ? "text-base sm:text-lg" : "text-base sm:text-xl"
              }`}
            >
              {block.subtitle}
            </p>
          </div>

          <div className="w-16 h-px bg-stone-300 dark:bg-slate-700" aria-hidden="true" />

          <p
            className={`font-serif italic text-slate-800 dark:text-slate-200 leading-snug text-balance max-w-2xl ${
              editorialWebMode ? "text-base sm:text-xl" : "text-lg sm:text-2xl"
            }`}
          >
            {block.hook}
          </p>

          <div className="pt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            {block.author}
          </div>
        </div>
      );

    case "separator":
      return (
        <div
          className={`flex flex-col justify-center items-center text-center max-w-2xl mx-auto ${
            editorialWebMode ? "py-4 sm:py-6 space-y-4" : "h-full py-12 space-y-5"
          }`}
        >
          <div className="text-xs font-medium text-amber-800 dark:text-amber-300">
            Appendix · Independent Revision Material
          </div>
          <h2
            className={`font-serif font-semibold text-slate-950 dark:text-slate-50 tracking-tight text-balance ${
              editorialWebMode ? "text-2xl sm:text-3xl" : "text-3xl sm:text-5xl"
            }`}
          >
            {block.title}
          </h2>
          <p
            className={`text-slate-700 dark:text-slate-300 leading-relaxed text-balance ${
              editorialWebMode ? "text-sm sm:text-base" : "text-base sm:text-xl"
            }`}
          >
            {block.subtitle}
          </p>
          <div className="w-14 h-px bg-stone-300 dark:bg-slate-700" aria-hidden="true" />
          <p className="text-sm text-slate-500 dark:text-slate-400">{block.note}</p>
        </div>
      );

    case "block": {
      const hidden =
        block.revealAtStep !== undefined && effectiveStep < block.revealAtStep;
      const isAlert = block.tone === "alert";

      const containerTone = editorialWebMode
        ? isAlert
          ? "border-amber-200/80 dark:border-amber-800/60 bg-amber-50/55 dark:bg-amber-950/25"
          : "border-stone-200/80 dark:border-slate-800/80 bg-[#F7F5F0]/80 dark:bg-slate-800/35"
        : isAlert
          ? "border-amber-200/90 dark:border-amber-800/70 bg-amber-50/75 dark:bg-amber-950/30"
          : "border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-800/45";
      const headerTone = isAlert
        ? "text-amber-900 dark:text-amber-200 border-amber-200/70 dark:border-amber-800/60"
        : "text-blue-950 dark:text-blue-300 border-stone-200/80 dark:border-slate-700/60";
      const proseMeasure = editorialWebMode
        ? "text-[15px] sm:text-[15.5px] text-slate-800 dark:text-slate-200 leading-[1.72]"
        : "text-[15px] sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed";

      const paragraphs = block.paragraphs ?? [];
      const mathLines = block.mathLines ?? [];
      const interleave =
        mathLines.length > 0 && paragraphs.length === mathLines.length + 1;

      return (
        <div
          aria-hidden={hidden || undefined}
          className={`rounded-xl border ${
            editorialWebMode ? "px-5 py-4 sm:px-6 sm:py-5 space-y-3" : "p-4 sm:p-5 space-y-2.5"
          } ${stretchHeight ? "h-full" : ""} transition-all duration-200 ${containerTone} ${
            hidden
              ? "opacity-0 translate-y-1 pointer-events-none select-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          {block.title && (
            <div
              className={`font-serif text-base sm:text-[17px] font-semibold pb-2 border-b ${headerTone}`}
            >
              {block.title}
            </div>
          )}

          {interleave ? (
            <div className={`space-y-2.5 ${proseMeasure}`}>
              {paragraphs.map((p, idx) => (
                <React.Fragment key={idx}>
                  <p>{renderText(p, 4)}</p>
                  {mathLines[idx] && (
                    <div className="py-1.5 text-center text-slate-950 dark:text-slate-50 font-medium">
                      <MathTex tex={mathLines[idx]} display />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          ) : block.mathPosition === "after" ? (
            <>
              {paragraphs.length > 0 && (
                <div className={`space-y-2.5 ${proseMeasure}`}>
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{renderText(p, 4)}</p>
                  ))}
                </div>
              )}
              {mathLines.length > 0 && (
                <div className="py-1.5 text-center text-slate-950 dark:text-slate-50 font-medium space-y-1">
                  {mathLines.map((m, idx) => (
                    <MathTex key={idx} tex={m} display />
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              {mathLines.length > 0 && (
                <div className="py-1.5 text-center text-slate-950 dark:text-slate-50 font-medium space-y-1">
                  {mathLines.map((m, idx) => (
                    <MathTex key={idx} tex={m} display />
                  ))}
                </div>
              )}
              {paragraphs.length > 0 && (
                <div className={`space-y-2.5 ${proseMeasure}`}>
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{renderText(p, 4)}</p>
                  ))}
                </div>
              )}
            </>
          )}

          {block.example && (
            <p className="text-sm italic text-slate-600 dark:text-slate-400 leading-relaxed pt-0.5">
              {renderText(block.example, 3)}
            </p>
          )}

          {block.list && (
            block.list.ordered ? (
              <ol className={`space-y-2 ${proseMeasure} list-decimal pl-5 marker:font-mono marker:font-semibold marker:text-blue-800 dark:marker:text-blue-400`}>
                {block.list.items.map((item, idx) => (
                  <li key={idx}>
                    <BeamerListItemView item={item} enableGlossary={enableGlossary} />
                  </li>
                ))}
              </ol>
            ) : (
              <ul className={`space-y-1.5 ${proseMeasure} list-disc pl-5 marker:text-stone-400 dark:marker:text-slate-500`}>
                {block.list.items.map((item, idx) => (
                  <li key={idx}>
                    <BeamerListItemView item={item} enableGlossary={enableGlossary} />
                  </li>
                ))}
              </ul>
            )
          )}

          {block.callout && (
            <div className="pt-2 text-center font-serif font-semibold text-lg sm:text-xl text-slate-950 dark:text-slate-50 text-balance">
              {renderText(block.callout, 3)}
            </div>
          )}
        </div>
      );
    }

    case "columns":
      return (
        <div
          className={`grid grid-cols-1 ${editorialWebMode ? "gap-5 sm:gap-6" : "gap-5"} items-stretch ${
            block.middle ? "md:grid-cols-3" : "md:grid-cols-2"
          }`}
        >
          <div className="space-y-4 min-w-0">
            {block.left.map((child, idx) => (
              <BeamerBlockView
                key={idx}
                block={child}
                effectiveStep={effectiveStep}
                editorialWebMode={editorialWebMode}
                enableGlossary={enableGlossary}
                isPrintMode={isPrintMode}
                stretchHeight={block.left.length === 1}
              />
            ))}
          </div>
          {block.middle && (
            <div className="space-y-4 min-w-0">
              {block.middle.map((child, idx) => (
                <BeamerBlockView
                  key={idx}
                  block={child}
                  effectiveStep={effectiveStep}
                  editorialWebMode={editorialWebMode}
                  enableGlossary={enableGlossary}
                  isPrintMode={isPrintMode}
                  stretchHeight={block.middle?.length === 1}
                />
              ))}
            </div>
          )}
          <div className="space-y-4 min-w-0">
            {block.right.map((child, idx) => (
              <BeamerBlockView
                key={idx}
                block={child}
                effectiveStep={effectiveStep}
                editorialWebMode={editorialWebMode}
                enableGlossary={enableGlossary}
                isPrintMode={isPrintMode}
                stretchHeight={block.right.length === 1}
              />
            ))}
          </div>
        </div>
      );

    case "matrix": {
      const isWide = block.colHeaders.length >= 3;
      return (
        <div className="space-y-2.5 flex flex-col items-center">
          <div
            className={`w-full overflow-x-auto ${
              block.compact ? "max-w-md" : isWide ? "max-w-2xl" : "max-w-xl"
            }`}
          >
            <table className="w-full border-collapse text-sm sm:text-base">
              <thead>
                <tr className="border-t-2 border-b border-slate-800 dark:border-slate-300">
                  <th className="py-3 px-3 text-left font-medium text-slate-500 dark:text-slate-400">
                    {block.cornerLabel ?? ""}
                  </th>
                  {block.colHeaders.map((colLabel, cIdx) => {
                    const colElimStep = block.eliminatedColAtStep?.[cIdx];
                    const isColEliminated =
                      colElimStep !== undefined && effectiveStep >= colElimStep;
                    return (
                      <th
                        key={cIdx}
                        className={`py-3 px-4 text-center font-semibold transition-all duration-200 ${
                          isColEliminated
                            ? "text-slate-400 dark:text-slate-600 line-through decoration-rose-500/70"
                            : "text-rose-800 dark:text-rose-300"
                        }`}
                      >
                        {colLabel}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 border-b-2 border-slate-800 dark:border-slate-300">
                {block.rowHeaders.map((rowLabel, rIdx) => {
                  const rowElimStep = block.eliminatedRowAtStep?.[rIdx];
                  const isRowEliminated =
                    rowElimStep !== undefined && effectiveStep >= rowElimStep;
                  return (
                    <tr key={rIdx}>
                      <th
                        scope="row"
                        className={`py-3.5 px-3 text-left font-semibold whitespace-nowrap transition-all duration-200 ${
                          isRowEliminated
                            ? "text-slate-400 dark:text-slate-600 line-through decoration-blue-500/70"
                            : "text-blue-800 dark:text-blue-300"
                        }`}
                      >
                        {rowLabel}
                      </th>
                      {block.cells[rIdx].map((cell, cIdx) => {
                        const colElimStep = block.eliminatedColAtStep?.[cIdx];
                        const isColEliminated =
                          colElimStep !== undefined && effectiveStep >= colElimStep;
                        const isEliminatedCell = isRowEliminated || isColEliminated;
                        return (
                          <td
                            key={cIdx}
                            className={`py-3.5 px-3 sm:px-4 text-center transition-opacity duration-200 ${
                              isEliminatedCell
                                ? "opacity-30 line-through decoration-slate-400 dark:decoration-slate-500"
                                : "opacity-100"
                            }`}
                          >
                            <PayoffMatrixCellView
                              cell={cell}
                              effectiveStep={effectiveStep}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {block.legend && (
            <div className="w-full max-w-xl flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
              <span className="font-medium text-blue-700 dark:text-blue-400">
                {block.legend.rowLegend}
              </span>
              <span className="font-medium text-rose-700 dark:text-rose-400">
                {block.legend.colLegend}
              </span>
            </div>
          )}

          {block.caption && (
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center pt-0.5">
              {block.caption}
            </p>
          )}
        </div>
      );
    }

    case "game-tree":
      return (
        <GameTreeBlockView
          root={block.root}
          compact={block.compact}
          legend={block.legend}
          caption={block.caption}
          effectiveStep={effectiveStep}
          isPrintMode={isPrintMode}
        />
      );

    case "list": {
      const hidden =
        block.revealAtStep !== undefined && effectiveStep < block.revealAtStep;
      return (
        <div
          aria-hidden={hidden || undefined}
          className={`space-y-2.5 transition-all duration-200 ${
            hidden
              ? "opacity-0 translate-y-1 pointer-events-none select-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          {block.heading && (
            <div className="font-semibold text-base text-slate-900 dark:text-slate-100">
              {block.heading}
            </div>
          )}
          {block.ordered ? (
            <ol className="space-y-2.5 text-[15px] sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed list-decimal pl-5 marker:font-mono marker:font-semibold marker:text-blue-700 dark:marker:text-blue-400">
              {block.items.map((item, idx) => {
                const itemHidden =
                  typeof item !== "string" &&
                  item.revealAtStep !== undefined &&
                  effectiveStep < item.revealAtStep;
                return (
                  <li
                    key={idx}
                    aria-hidden={itemHidden || undefined}
                    className={`transition-all duration-200 ${
                      itemHidden
                        ? "opacity-0 translate-y-0.5 pointer-events-none select-none"
                        : "opacity-100 translate-y-0"
                    }`}
                  >
                    <BeamerListItemView item={item} enableGlossary={enableGlossary} />
                  </li>
                );
              })}
            </ol>
          ) : (
            <ul className="space-y-2 text-[15px] sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed list-disc pl-5 marker:text-slate-400 dark:marker:text-slate-500">
              {block.items.map((item, idx) => {
                const itemHidden =
                  typeof item !== "string" &&
                  item.revealAtStep !== undefined &&
                  effectiveStep < item.revealAtStep;
                return (
                  <li
                    key={idx}
                    aria-hidden={itemHidden || undefined}
                    className={`transition-all duration-200 ${
                      itemHidden
                        ? "opacity-0 translate-y-0.5 pointer-events-none select-none"
                        : "opacity-100 translate-y-0"
                    }`}
                  >
                    <BeamerListItemView item={item} enableGlossary={enableGlossary} />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      );
    }

    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm sm:text-[15px]">
            <thead>
              <tr className="border-t-2 border-b border-slate-800 dark:border-slate-300">
                {block.headers.map((header, idx) => (
                  <th
                    key={idx}
                    className={`py-2.5 px-3 font-semibold text-slate-900 dark:text-slate-100 ${
                      block.numericLastCol && idx === block.headers.length - 1
                        ? "text-right"
                        : "text-left"
                    }`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 border-b-2 border-slate-800 dark:border-slate-300">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => {
                    const isNumericCol = block.numericLastCol && cIdx === row.length - 1;
                    return (
                      <td
                        key={cIdx}
                        className={`py-3 px-3 align-top leading-relaxed ${
                          cIdx === 0
                            ? "font-semibold text-slate-900 dark:text-slate-100 sm:w-52"
                            : isNumericCol
                              ? "text-right font-mono tabular-nums font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap"
                              : "text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {isNumericCol ? cell : renderText(cell, 2)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "math": {
      const hidden =
        block.revealAtStep !== undefined && effectiveStep < block.revealAtStep;
      return (
        <div
          aria-hidden={hidden || undefined}
          className={`py-2 text-center space-y-1.5 transition-all duration-200 ${
            hidden
              ? "opacity-0 translate-y-1 pointer-events-none select-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          <div className="text-lg sm:text-xl text-slate-900 dark:text-slate-50 font-medium">
            <MathTex tex={block.tex} display />
          </div>
          {block.caption && (
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300 text-balance">
              {renderText(block.caption, 3)}
            </p>
          )}
        </div>
      );
    }

    case "callout-line": {
      const hidden =
        block.revealAtStep !== undefined && effectiveStep < block.revealAtStep;
      return (
        <div
          aria-hidden={hidden || undefined}
          className={`pt-2 text-center space-y-1 transition-all duration-200 ${
            hidden
              ? "opacity-0 translate-y-1 pointer-events-none select-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          <div
            className={`font-serif font-semibold text-slate-900 dark:text-slate-50 text-balance ${
              block.size === "xl" ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
            }`}
          >
            {renderText(block.text, 3)}
          </div>
          {block.subtext && (
            <div className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300 text-balance">
              {renderText(block.subtext, 3)}
            </div>
          )}
        </div>
      );
    }

    case "zopa-diagram":
      return (
        <ZopaDiagramView
          sellerLabel={block.sellerLabel}
          buyerLabel={block.buyerLabel}
          zopaLabel={block.zopaLabel}
          caption={block.caption}
          isPrintMode={isPrintMode}
        />
      );

    case "nash-bargaining-diagram":
      return (
        <NashBargainingDiagramView
          caption={block.caption}
          isPrintMode={isPrintMode}
        />
      );

    case "tikz-diagram": {
      const hidden =
        !isPrintMode &&
        block.revealAtStep !== undefined &&
        effectiveStep < block.revealAtStep;
      return (
        <div
          aria-hidden={hidden || undefined}
          className={`w-full min-w-0 max-w-full overflow-hidden transition-opacity duration-200 motion-reduce:transition-none ${
            hidden ? "opacity-0 pointer-events-none select-none" : "opacity-100"
          }`}
        >
          <BeamerTikzDiagram
            diagramId={block.diagramId}
            caption={block.caption}
            compact={block.compact}
            effectiveStep={effectiveStep}
            isPrintMode={isPrintMode}
          />
        </div>
      );
    }

    case "footnote":
      return (
        <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/70 dark:border-slate-800">
          {renderText(block.text, 3)}
        </p>
      );
  }
};

export const BeamerSlideRenderer: React.FC<BeamerSlideRendererProps> = ({
  slide,
  revealStep,
  onChangeRevealStep,
  isPrintMode = false,
  hideRevealBar = false,
  editorialWebMode = false,
  appendixCta,
  returnToMainCta,
}) => {
  const maxStep = slide.revealStages ? slide.revealStages.length - 1 : 0;
  const effectiveStep = isPrintMode ? maxStep : revealStep;
  const enableGlossary = editorialWebMode && !isPrintMode;
  const isStandaloneTitle =
    slide.blocks.length === 1 &&
    (slide.blocks[0].kind === "beamer-title" || slide.blocks[0].kind === "separator");

  if (isStandaloneTitle) {
    return (
      <div className={editorialWebMode ? "flex flex-col justify-center" : "flex flex-col justify-center h-full"}>
        <BeamerBlockView
          block={slide.blocks[0]}
          effectiveStep={effectiveStep}
          editorialWebMode={editorialWebMode}
          enableGlossary={enableGlossary}
          isPrintMode={isPrintMode}
        />
      </div>
    );
  }

  return (
    <div className={`flex flex-col justify-between ${editorialWebMode ? "gap-6" : "h-full gap-5"}`}>
      <div className={editorialWebMode ? "space-y-6" : "space-y-5"}>
        {/* Clean Editorial Slide Header (Zero-Pill) */}
        {editorialWebMode ? (
          <div className="space-y-1">
            <h3 className="font-serif text-[1.4rem] sm:text-[1.68rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-[1.24] text-balance">
              {slide.title}
            </h3>
          </div>
        ) : (
          <div className="pb-3 border-b border-stone-200/90 dark:border-slate-800 space-y-1">
            <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
              {slide.sectionTag}
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-snug text-balance">
              {slide.title}
            </h2>
          </div>
        )}

        {/* Faithful Beamer Content Flow */}
        <div className={editorialWebMode ? "space-y-6" : "space-y-5"}>
          {slide.blocks.map((block, idx) => (
            <BeamerBlockView
              key={idx}
              block={block}
              effectiveStep={effectiveStep}
              editorialWebMode={editorialWebMode}
              enableGlossary={enableGlossary}
              isPrintMode={isPrintMode}
            />
          ))}
        </div>
      </div>

      {/* Optional Interactive Step-Reveal Bar (Hidden in Print Mode or calm Web Reading Mode) */}
      {!isPrintMode &&
        !hideRevealBar &&
        slide.revealStages &&
        slide.revealStages.length > 1 &&
        onChangeRevealStep && (
        <div className="print-hide pt-3 border-t border-stone-200/85 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            {slide.revealStages.map((stage, idx) => {
              const active = idx === revealStep;
              const completed = idx < revealStep;
              return (
                <button
                  key={stage.label}
                  type="button"
                  onClick={() => onChangeRevealStep(idx)}
                  title={stage.hint}
                  className={`px-2.5 py-1 rounded-md border font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                      : completed
                        ? "bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                        : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-stone-200/90 dark:border-slate-700 hover:text-slate-900 dark:hover:text-slate-100"
                  }`}
                >
                  <span className="font-mono tabular-nums mr-1">{idx + 1}.</span>
                  {stage.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {revealStep < maxStep ? (
              <>
                <button
                  type="button"
                  onClick={() => onChangeRevealStep(Math.min(maxStep, revealStep + 1))}
                  className="px-3 py-1 rounded-md bg-blue-800 dark:bg-blue-500 text-white font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  Reveal Next →
                </button>
                <button
                  type="button"
                  onClick={() => onChangeRevealStep(maxStep)}
                  className="px-2.5 py-1 rounded-md border border-stone-200/90 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Show All
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onChangeRevealStep(0)}
                className="px-2.5 py-1 rounded-md border border-stone-200/90 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                ↺ Reset Reveal
              </button>
            )}
          </div>
        </div>
      )}

      {/* Optional Clean Deck-End Transition to/from Appendix */}
      {!isPrintMode && appendixCta && (
        <div className="print-hide pt-3 border-t border-stone-200/85 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            End of main lesson · {appendixCta.count} optional supplementary slides available
          </span>
          <button
            type="button"
            onClick={appendixCta.onOpenAppendix}
            className="px-3 py-1.5 rounded-md border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 font-semibold hover:bg-blue-100/70 dark:hover:bg-blue-900/50 transition-colors cursor-pointer whitespace-nowrap"
          >
            Open Optional Appendix ({appendixCta.count}) →
          </button>
        </div>
      )}

      {!isPrintMode && returnToMainCta && (
        <div className="print-hide pt-3 border-t border-stone-200/85 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            End of optional supplementary slides
          </span>
          <button
            type="button"
            onClick={returnToMainCta.onReturnToMain}
            className="px-3 py-1.5 rounded-md border border-stone-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            ← Return to Main Deck
          </button>
        </div>
      )}
    </div>
  );
};
