import type { TikzDiagramId } from "../data/curatedDecks/types";
import { getAppendixTikzDiagramScene } from "./tikzAppendixDiagrams";

export type TikzTone =
  | "ink"
  | "axis"
  | "muted"
  | "border"
  | "paper"
  | "tint"
  | "blue"
  | "blueSoft"
  | "rose"
  | "roseSoft"
  | "emerald"
  | "emeraldSoft"
  | "amber"
  | "amberSoft";

export type TikzArrowTone = "axis" | "blue" | "rose" | "emerald" | "amber" | "muted";

export type TikzPrimitive =
  | {
      type: "line";
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      stroke: TikzTone;
      strokeWidth?: number;
      dash?: string;
      opacity?: number;
      arrowEnd?: TikzArrowTone;
      arrowStart?: TikzArrowTone;
      stage?: number;
    }
  | {
      type: "path";
      d: string;
      stroke?: TikzTone;
      fill?: TikzTone | "none";
      strokeWidth?: number;
      dash?: string;
      opacity?: number;
      arrowEnd?: TikzArrowTone;
      arrowStart?: TikzArrowTone;
      stage?: number;
    }
  | {
      type: "rect";
      x: number;
      y: number;
      w: number;
      h: number;
      rx?: number;
      fill?: TikzTone | "none";
      stroke?: TikzTone | "none";
      strokeWidth?: number;
      dash?: string;
      opacity?: number;
      stage?: number;
    }
  | {
      type: "circle";
      cx: number;
      cy: number;
      r: number;
      fill?: TikzTone | "none";
      stroke?: TikzTone | "none";
      strokeWidth?: number;
      opacity?: number;
      stage?: number;
    }
  | {
      type: "polygon";
      points: string;
      fill?: TikzTone | "none";
      stroke?: TikzTone | "none";
      strokeWidth?: number;
      opacity?: number;
      stage?: number;
    }
  | {
      type: "text";
      x: number;
      y: number;
      text: string;
      tone: TikzTone;
      size?: number;
      weight?: "normal" | "medium" | "semibold" | "bold";
      family?: "sans" | "serif" | "mono";
      italic?: boolean;
      anchor?: "start" | "middle" | "end";
      opacity?: number;
      stage?: number;
      /** Optional explicit max width in SVG units before wrapping or truncating with ellipsis */
      maxWidth?: number;
      /** Maximum wrapped lines allowed inside the designated textbox area (defaults to 1 in tight boxes, 2 when space permits) */
      maxLines?: number;
      /** Overflow strategy when a label exceeds its designated textbox width */
      overflow?: "wrap" | "ellipsis";
    };

export type TikzTextPrimitive = Extract<TikzPrimitive, { type: "text" }>;

export interface TikzSceneSpec {
  id: TikzDiagramId;
  width: number;
  height: number;
  ariaLabel: string;
  primitives: TikzPrimitive[];
}

export interface TikzTextRun {
  text: string;
  script?: "sub" | "sup";
}

/**
 * Parses lightweight TeX-style subscripts (`R_M`, `u_{Rival}`) and superscripts (`p^*`, `q^{M}`)
 * into structured runs so SVG <text> renders genuine mathematical subscripts instead of raw underscores.
 */
export function parseTikzMathRuns(input: string): TikzTextRun[] {
  const runs: TikzTextRun[] = [];
  const pattern = /_\{([^}]+)\}|_([A-Za-z0-9])|\^\{([^}]+)\}|\^([*A-Za-z0-9+-])/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      runs.push({ text: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined || match[2] !== undefined) {
      runs.push({ text: match[1] ?? match[2], script: "sub" });
    } else if (match[3] !== undefined || match[4] !== undefined) {
      runs.push({ text: match[3] ?? match[4], script: "sup" });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    runs.push({ text: input.slice(lastIndex) });
  }

  return runs.length > 0 ? runs : [{ text: input }];
}

export interface TikzLaidOutText {
  lines: TikzTextRun[][];
  lineHeight: number;
  truncated: boolean;
  fullText: string;
}

function estimateMathTextWidth(
  text: string,
  size: number,
  family?: "sans" | "serif" | "mono",
  weight?: "normal" | "medium" | "semibold" | "bold"
): number {
  const familyFactor = family === "mono" ? 0.61 : family === "serif" ? 0.52 : 0.54;
  const weightFactor = weight === "bold" ? 1.05 : weight === "semibold" ? 1.03 : 1;
  const baseCharW = size * familyFactor * weightFactor;
  const runs = parseTikzMathRuns(text);
  let total = 0;

  for (const run of runs) {
    const scale = run.script ? 0.74 : 1;
    for (const ch of run.text) {
      let mult = 1;
      if (ch === " ") mult = 0.48;
      else if ("iIl1.,:;|'()[]!·".includes(ch)) mult = 0.56;
      else if ("rtfj-−".includes(ch)) mult = 0.78;
      else if ("WMmw@%&—…→≥≤".includes(ch)) mult = 1.28;
      total += baseCharW * scale * mult;
    }
  }
  return total;
}

function truncateTextWithEllipsis(
  text: string,
  budget: number,
  size: number,
  family?: "sans" | "serif" | "mono",
  weight?: "normal" | "medium" | "semibold" | "bold"
): string {
  const ellipsis = "…";
  const ellipsisW = estimateMathTextWidth(ellipsis, size, family, weight);
  if (budget <= ellipsisW) return ellipsis;

  // Avoid cutting inside a _{...} or ^{...} token by walking token-aware segments
  const tokens = text.match(/_\{[^}]+\}|_[A-Za-z0-9]|\^\{[^}]+\}|\^[*A-Za-z0-9+-]|./g) ?? [];
  let acc = "";
  for (const tok of tokens) {
    const candidate = acc + tok;
    if (estimateMathTextWidth(candidate, size, family, weight) + ellipsisW > budget) {
      break;
    }
    acc = candidate;
  }
  return `${acc.trimEnd()}${ellipsis}`;
}

/**
 * Resolves the designated textbox bounds for an SVG text label and wraps or truncates
 * long labels with an ellipsis so text never overflows its enclosing box or SVG viewport.
 */
export function layoutTikzText(
  p: TikzTextPrimitive,
  scene: TikzSceneSpec
): TikzLaidOutText {
  const baseSize = p.size ?? 11;
  const lineHeight = Number((baseSize * 1.24).toFixed(1));
  const anchor = p.anchor ?? "start";

  // 1. Detect tightest designated textbox <rect> containing this text label
  let enclosingRect: Extract<TikzPrimitive, { type: "rect" }> | undefined;
  let smallestArea = Number.POSITIVE_INFINITY;
  for (const prim of scene.primitives) {
    if (prim.type !== "rect") continue;
    const isTextbox =
      (prim.stroke !== undefined && prim.stroke !== "none") ||
      prim.opacity === undefined ||
      prim.opacity >= 0.8;
    if (!isTextbox) continue;
    const insideX = p.x >= prim.x && p.x <= prim.x + prim.w;
    const insideY = p.y >= prim.y + 4 && p.y <= prim.y + prim.h + 2;
    if (insideX && insideY) {
      const area = prim.w * prim.h;
      if (area < smallestArea) {
        smallestArea = area;
        enclosingRect = prim;
      }
    }
  }

  // 2. Compute horizontal width budget in SVG units
  let budget: number;
  if (p.maxWidth !== undefined) {
    budget = p.maxWidth;
  } else if (enclosingRect) {
    const pad = 6;
    if (anchor === "middle") {
      budget = 2 * Math.min(p.x - (enclosingRect.x + pad), enclosingRect.x + enclosingRect.w - pad - p.x);
    } else if (anchor === "end") {
      budget = p.x - (enclosingRect.x + pad);
    } else {
      budget = enclosingRect.x + enclosingRect.w - pad - p.x;
    }
  } else {
    const pad = 8;
    if (anchor === "middle") {
      budget = 2 * Math.min(p.x - pad, scene.width - pad - p.x);
    } else if (anchor === "end") {
      budget = p.x - pad;
    } else {
      budget = scene.width - pad - p.x;
    }
  }
  budget = Math.max(24, budget);

  const estWidth = estimateMathTextWidth(p.text, baseSize, p.family, p.weight);
  if (estWidth <= budget * 1.04) {
    return {
      lines: [parseTikzMathRuns(p.text)],
      lineHeight,
      truncated: false,
      fullText: p.text,
    };
  }

  // 3. Determine whether wrapping or single-line ellipsis is safer vertically
  const hasSiblingBelow = scene.primitives.some(
    (other) =>
      other.type === "text" &&
      other !== p &&
      other.y > p.y &&
      other.y - p.y <= lineHeight * 1.65 &&
      Math.abs(other.x - p.x) < budget * 0.85
  );
  const tightBox =
    enclosingRect !== undefined &&
    (enclosingRect.h < lineHeight * 2.5 || p.y + lineHeight > enclosingRect.y + enclosingRect.h - 3);

  const maxLines =
    p.maxLines ?? (p.overflow === "ellipsis" || hasSiblingBelow || tightBox ? 1 : 2);
  const mode = p.overflow ?? (maxLines <= 1 ? "ellipsis" : "wrap");

  if (mode === "ellipsis" || maxLines <= 1) {
    const clipped = truncateTextWithEllipsis(p.text, budget, baseSize, p.family, p.weight);
    return {
      lines: [parseTikzMathRuns(clipped)],
      lineHeight,
      truncated: true,
      fullText: p.text,
    };
  }

  // 4. Word-wrap into up to `maxLines` lines, with ellipsis fallback on final line
  const words = p.text.split(/\s+/).filter(Boolean);
  const wrapped: string[] = [];
  let current = "";
  let truncated = false;

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (estimateMathTextWidth(candidate, baseSize, p.family, p.weight) <= budget) {
      current = candidate;
    } else if (!current) {
      wrapped.push(truncateTextWithEllipsis(word, budget, baseSize, p.family, p.weight));
      truncated = true;
      if (wrapped.length >= maxLines) break;
    } else {
      if (wrapped.length === maxLines - 1) {
        const rest = [current, ...words.slice(i)].join(" ");
        wrapped.push(truncateTextWithEllipsis(rest, budget, baseSize, p.family, p.weight));
        current = "";
        truncated = true;
        break;
      }
      wrapped.push(current);
      current = word;
    }
  }
  if (current && wrapped.length < maxLines) {
    wrapped.push(current);
  }

  return {
    lines: wrapped.map((line) => parseTikzMathRuns(line)),
    lineHeight,
    truncated,
    fullText: p.text,
  };
}

/**
 * Deterministic z-order layering so SVG overlays always stack cleanly:
 * 0: Translucent background region tints
 * 1: Structural boxes & polygons
 * 2: Axes, curves, arrows & guide lines
 * 3: Decision nodes & equilibrium dots
 * 4: Text labels (always on top, never occluded by strokes/shapes)
 */
export function orderTikzPrimitivesForOverlay(primitives: TikzPrimitive[]): TikzPrimitive[] {
  const layerOf = (p: TikzPrimitive): number => {
    if (p.type === "text") return 4;
    if (p.type === "circle") return 3;
    if (p.type === "line") return 2;
    if (p.type === "path") {
      return !p.stroke && p.fill && p.fill !== "none" ? 0 : 2;
    }
    if (p.type === "rect" || p.type === "polygon") {
      const isSoftTint =
        (p.stroke === undefined || p.stroke === "none") &&
        p.opacity !== undefined &&
        p.opacity < 0.75;
      return isSoftTint ? 0 : 1;
    }
    return 1;
  };
  return primitives
    .map((p, idx) => ({ p, idx, layer: layerOf(p) }))
    .sort((a, b) => a.layer - b.layer || a.idx - b.idx)
    .map((item) => item.p);
}

/** Light-paper Beamer/TikZ hex palette used for Print mode and PowerPoint rasterization */
export const TIKZ_LIGHT_HEX: Record<TikzTone, string> = {
  ink: "#0f172a",
  axis: "#334155",
  muted: "#64748b",
  border: "#cbd5e1",
  paper: "#ffffff",
  tint: "#f8fafc",
  blue: "#1d4ed8",
  blueSoft: "#dbeafe",
  rose: "#be123c",
  roseSoft: "#ffe4e6",
  emerald: "#047857",
  emeraldSoft: "#d1fae5",
  amber: "#b45309",
  amberSoft: "#fef3c7",
};

/** Helper to sample a smooth mathematical curve into an SVG polyline path */
function sampleCurvePath(
  xMin: number,
  xMax: number,
  steps: number,
  mapPoint: (x: number) => [number, number]
): string {
  const cmds: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const x = xMin + (xMax - xMin) * t;
    const [px, py] = mapPoint(x);
    cmds.push(`${i === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return cmds.join(" ");
}

/** 1. Class 1 (w0-f02): Decision Theory vs Game Theory */
function buildDecisionVsGameScene(): TikzSceneSpec {
  return {
    id: "decision-vs-game",
    width: 600,
    height: 186,
    ariaLabel:
      "Comparison schematic contrasting one-way decision theory against mutual strategic feedback in game theory",
    primitives: [
      // Left panel — Stage 0: Decision Theory
      {
        type: "text",
        x: 146,
        y: 22,
        text: "DECISION THEORY · FIXED WORLD",
        tone: "muted",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "rect",
        x: 20,
        y: 64,
        w: 104,
        h: 46,
        rx: 7,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 72,
        y: 84,
        text: "You",
        tone: "blue",
        size: 13,
        weight: "bold",
        family: "serif",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 72,
        y: 100,
        text: "Action a",
        tone: "axis",
        size: 11,
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "line",
        x1: 126,
        y1: 87,
        x2: 162,
        y2: 87,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "rect",
        x: 166,
        y: 64,
        w: 108,
        h: 46,
        rx: 7,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.5,
        stage: 0,
      },
      {
        type: "text",
        x: 220,
        y: 84,
        text: "Environment",
        tone: "ink",
        size: 12.5,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 220,
        y: 100,
        text: "passive / fixed",
        tone: "muted",
        size: 10.5,
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 146,
        y: 142,
        text: "Payoff u(a) depends only on your choice",
        tone: "axis",
        size: 11.5,
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 146,
        y: 162,
        text: "No strategic reaction",
        tone: "muted",
        size: 10.5,
        anchor: "middle",
        stage: 0,
      },

      // Vertical separator
      {
        type: "line",
        x1: 294,
        y1: 14,
        x2: 294,
        y2: 172,
        stroke: "border",
        strokeWidth: 1.2,
        dash: "4 4",
        stage: 0,
      },

      // Right panel — Stage 1: Game Theory
      {
        type: "text",
        x: 448,
        y: 22,
        text: "GAME THEORY · MUTUAL FEEDBACK",
        tone: "emerald",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "rect",
        x: 312,
        y: 64,
        w: 94,
        h: 46,
        rx: 7,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.6,
        stage: 1,
      },
      {
        type: "text",
        x: 359,
        y: 84,
        text: "Player 1",
        tone: "blue",
        size: 13,
        weight: "bold",
        family: "serif",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 359,
        y: 100,
        text: "Strategy s₁",
        tone: "axis",
        size: 11,
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 1,
      },
      {
        type: "rect",
        x: 490,
        y: 64,
        w: 94,
        h: 46,
        rx: 7,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.6,
        stage: 1,
      },
      {
        type: "text",
        x: 537,
        y: 84,
        text: "Player 2",
        tone: "rose",
        size: 13,
        weight: "bold",
        family: "serif",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 537,
        y: 100,
        text: "Strategy s₂",
        tone: "axis",
        size: 11,
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 1,
      },
      // Top mutual anticipation arc
      {
        type: "path",
        d: "M 382 60 Q 448 36 514 60",
        fill: "none",
        stroke: "blue",
        strokeWidth: 1.8,
        arrowEnd: "blue",
        stage: 1,
      },
      {
        type: "text",
        x: 448,
        y: 35,
        text: "anticipates rival",
        tone: "blue",
        size: 10.5,
        weight: "medium",
        anchor: "middle",
        stage: 1,
      },
      // Bottom best-response arc
      {
        type: "path",
        d: "M 514 114 Q 448 138 382 114",
        fill: "none",
        stroke: "rose",
        strokeWidth: 1.8,
        arrowEnd: "rose",
        stage: 1,
      },
      {
        type: "text",
        x: 448,
        y: 147,
        text: "best-responds back",
        tone: "rose",
        size: 10.5,
        weight: "medium",
        anchor: "middle",
        stage: 1,
      },
      // Center coupled payoff
      {
        type: "text",
        x: 448,
        y: 91,
        text: "uᵢ(s₁, s₂)",
        tone: "emerald",
        size: 11.5,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 448,
        y: 168,
        text: "Optimal choice depends on rival's choice",
        tone: "emerald",
        size: 10.5,
        weight: "medium",
        anchor: "middle",
        stage: 1,
      },
    ],
  };
}

/** 2. Class 1 (w0-f07): Normal Form Matrix vs Extensive Form Game Tree */
function buildMatrixVsTreeScene(): TikzSceneSpec {
  return {
    id: "matrix-vs-tree",
    width: 600,
    height: 186,
    ariaLabel:
      "Side-by-side schematic comparing a simultaneous 2-by-2 normal-form payoff matrix with a sequential extensive-form game tree",
    primitives: [
      // Left panel — Stage 0: Normal Form Matrix
      {
        type: "text",
        x: 148,
        y: 20,
        text: "NORMAL FORM · SIMULTANEOUS MATRIX",
        tone: "blue",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 174,
        y: 39,
        text: "Player 2",
        tone: "rose",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 136,
        y: 54,
        text: "L",
        tone: "rose",
        size: 11,
        weight: "semibold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 212,
        y: 54,
        text: "R",
        tone: "rose",
        size: 11,
        weight: "semibold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 46,
        y: 106,
        text: "Player 1",
        tone: "blue",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 84,
        y: 86,
        text: "U",
        tone: "blue",
        size: 11,
        weight: "semibold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 84,
        y: 127,
        text: "D",
        tone: "blue",
        size: 11,
        weight: "semibold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      // Matrix grid
      {
        type: "rect",
        x: 98,
        y: 60,
        w: 152,
        h: 82,
        rx: 5,
        fill: "paper",
        stroke: "axis",
        strokeWidth: 1.5,
        stage: 0,
      },
      // Highlighted NE cell (bottom-right)
      {
        type: "rect",
        x: 175,
        y: 102,
        w: 74,
        h: 39,
        rx: 3,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "line",
        x1: 174,
        y1: 60,
        x2: 174,
        y2: 142,
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "line",
        x1: 98,
        y1: 101,
        x2: 250,
        y2: 101,
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 136,
        y: 85,
        text: "(3, 3)",
        tone: "ink",
        size: 11.5,
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 212,
        y: 85,
        text: "(0, 5)",
        tone: "ink",
        size: 11.5,
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 136,
        y: 126,
        text: "(5, 0)",
        tone: "ink",
        size: 11.5,
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 212,
        y: 126,
        text: "(1, 1)*",
        tone: "emerald",
        size: 11.5,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 148,
        y: 168,
        text: "Hidden moves · Solve via mutual best responses",
        tone: "muted",
        size: 10.5,
        anchor: "middle",
        stage: 0,
      },

      // Vertical divider
      {
        type: "line",
        x1: 298,
        y1: 14,
        x2: 298,
        y2: 172,
        stroke: "border",
        strokeWidth: 1.2,
        dash: "4 4",
        stage: 0,
      },

      // Right panel — Stage 1: Extensive Form Game Tree
      {
        type: "text",
        x: 450,
        y: 20,
        text: "EXTENSIVE FORM · SEQUENTIAL TREE",
        tone: "emerald",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 1,
      },
      // Branches from P1
      {
        type: "line",
        x1: 348,
        y1: 96,
        x2: 432,
        y2: 64,
        stroke: "emerald",
        strokeWidth: 2.2,
        stage: 1,
      },
      {
        type: "line",
        x1: 348,
        y1: 96,
        x2: 436,
        y2: 126,
        stroke: "muted",
        strokeWidth: 1.4,
        dash: "4 3",
        stage: 1,
      },
      // Branches from P2
      {
        type: "line",
        x1: 444,
        y1: 64,
        x2: 526,
        y2: 46,
        stroke: "emerald",
        strokeWidth: 2.2,
        stage: 1,
      },
      {
        type: "line",
        x1: 444,
        y1: 64,
        x2: 526,
        y2: 90,
        stroke: "muted",
        strokeWidth: 1.4,
        dash: "4 3",
        stage: 1,
      },
      // Decision nodes
      {
        type: "circle",
        cx: 344,
        cy: 96,
        r: 12,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.8,
        stage: 1,
      },
      {
        type: "text",
        x: 344,
        y: 100,
        text: "P1",
        tone: "blue",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "circle",
        cx: 438,
        cy: 64,
        r: 12,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.8,
        stage: 1,
      },
      {
        type: "text",
        x: 438,
        y: 68,
        text: "P2",
        tone: "rose",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
      // Edge labels (cleanly offset from branch segments)
      {
        type: "text",
        x: 382,
        y: 68,
        text: "Enter",
        tone: "emerald",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 378,
        y: 132,
        text: "Stay Out",
        tone: "muted",
        size: 10,
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 484,
        y: 41,
        text: "Accomm.",
        tone: "emerald",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 484,
        y: 98,
        text: "Fight",
        tone: "muted",
        size: 10,
        anchor: "middle",
        stage: 1,
      },
      // Terminal payoffs
      {
        type: "text",
        x: 534,
        y: 50,
        text: "(3, 3)*",
        tone: "emerald",
        size: 11.5,
        weight: "bold",
        family: "mono",
        anchor: "start",
        stage: 1,
      },
      {
        type: "text",
        x: 534,
        y: 94,
        text: "(-1, -1)",
        tone: "muted",
        size: 11,
        family: "mono",
        anchor: "start",
        stage: 1,
      },
      {
        type: "text",
        x: 444,
        y: 130,
        text: "(0, 5)",
        tone: "muted",
        size: 11,
        family: "mono",
        anchor: "start",
        stage: 1,
      },
      // Backward induction arrow
      {
        type: "line",
        x1: 554,
        y1: 150,
        x2: 348,
        y2: 150,
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "4 3",
        arrowEnd: "emerald",
        stage: 1,
      },
      {
        type: "text",
        x: 451,
        y: 169,
        text: "Observed order · Solve via backward induction",
        tone: "emerald",
        size: 10.5,
        weight: "medium",
        anchor: "middle",
        stage: 1,
      },
    ],
  };
}

/** 3. Class 4 (w3-f06): Cournot Best-Response Crossing Diagram */
function buildCournotBrScene(): TikzSceneSpec {
  // q1 in [0, 120] -> sx(q) = 68 + q * 2.55; q2 in [0, 120] -> sy(q) = 266 - q * 1.8
  // BR1(q2): q1 = 60 - 0.5*q2  => (0, 120) -> (68, 50) to (60, 0) -> (221, 266)
  // BR2(q1): q2 = 60 - 0.5*q1  => (0, 60) -> (68, 158) to (120, 0) -> (374, 266)
  // Intersection (NE): (40, 40) -> (170, 194)
  return {
    id: "cournot-br",
    width: 460,
    height: 312,
    ariaLabel:
      "Best-response crossing diagram showing Player 1 and Player 2 reaction curves intersecting at the mutual best-response Nash equilibrium",
    primitives: [
      // Stage 0: Coordinate Axes & BR1
      {
        type: "line",
        x1: 68,
        y1: 266,
        x2: 416,
        y2: 266,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "line",
        x1: 68,
        y1: 266,
        x2: 68,
        y2: 32,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "text",
        x: 422,
        y: 270,
        text: "q₁",
        tone: "blue",
        size: 14,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 56,
        y: 36,
        text: "q₂",
        tone: "rose",
        size: 14,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "end",
        stage: 0,
      },
      {
        type: "text",
        x: 58,
        y: 280,
        text: "0",
        tone: "muted",
        size: 11,
        family: "mono",
        anchor: "end",
        stage: 0,
      },
      // BR1 line
      {
        type: "line",
        x1: 68,
        y1: 50,
        x2: 221,
        y2: 266,
        stroke: "blue",
        strokeWidth: 2.5,
        stage: 0,
      },
      {
        type: "text",
        x: 118,
        y: 78,
        text: "BR₁(q₂)",
        tone: "blue",
        size: 13,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 118,
        y: 94,
        text: "Player 1 best response",
        tone: "muted",
        size: 10.5,
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 221,
        y: 284,
        text: "q₁ᴹ",
        tone: "blue",
        size: 11,
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },

      // Stage 1: BR2 line
      {
        type: "line",
        x1: 68,
        y1: 158,
        x2: 374,
        y2: 266,
        stroke: "rose",
        strokeWidth: 2.5,
        stage: 1,
      },
      {
        type: "text",
        x: 320,
        y: 224,
        text: "BR₂(q₁)",
        tone: "rose",
        size: 13,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "start",
        stage: 1,
      },
      {
        type: "text",
        x: 320,
        y: 240,
        text: "Player 2 best response",
        tone: "muted",
        size: 10.5,
        anchor: "start",
        stage: 1,
      },
      {
        type: "text",
        x: 56,
        y: 162,
        text: "q₂ᴹ",
        tone: "rose",
        size: 11,
        family: "serif",
        italic: true,
        anchor: "end",
        stage: 1,
      },

      // Stage 2: Nash Equilibrium & Convergence Arrows
      // Cobweb adjustment arrows starting at (q1=90, q2=15) -> (297.5, 239)
      // Step 1: P1 best responds left to BR1(15)=52.5 -> (201.9, 239)
      {
        type: "line",
        x1: 292,
        y1: 239,
        x2: 207,
        y2: 239,
        stroke: "blue",
        strokeWidth: 1.5,
        dash: "3 2",
        arrowEnd: "blue",
        stage: 2,
      },
      // Step 2: P2 best responds up to BR2(52.5)=33.75 -> (201.9, 205.3)
      {
        type: "line",
        x1: 202,
        y1: 236,
        x2: 202,
        y2: 210,
        stroke: "rose",
        strokeWidth: 1.5,
        dash: "3 2",
        arrowEnd: "rose",
        stage: 2,
      },
      // Projection dashes to axes
      {
        type: "line",
        x1: 170,
        y1: 194,
        x2: 170,
        y2: 266,
        stroke: "emerald",
        strokeWidth: 1.4,
        dash: "4 3",
        stage: 2,
      },
      {
        type: "line",
        x1: 68,
        y1: 194,
        x2: 170,
        y2: 194,
        stroke: "emerald",
        strokeWidth: 1.4,
        dash: "4 3",
        stage: 2,
      },
      {
        type: "text",
        x: 170,
        y: 284,
        text: "q₁*",
        tone: "emerald",
        size: 12.5,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 56,
        y: 198,
        text: "q₂*",
        tone: "emerald",
        size: 12.5,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "end",
        stage: 2,
      },
      // Equilibrium point & callout
      {
        type: "circle",
        cx: 170,
        cy: 194,
        r: 9,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.6,
        stage: 2,
      },
      {
        type: "circle",
        cx: 170,
        cy: 194,
        r: 4,
        fill: "emerald",
        stage: 2,
      },
      {
        type: "line",
        x1: 180,
        y1: 186,
        x2: 230,
        y2: 144,
        stroke: "emerald",
        strokeWidth: 1.3,
        stage: 2,
      },
      {
        type: "text",
        x: 236,
        y: 140,
        text: "Nash Equilibrium (q₁*, q₂*)",
        tone: "emerald",
        size: 12,
        weight: "bold",
        anchor: "start",
        stage: 2,
      },
      {
        type: "text",
        x: 238,
        y: 158,
        text: "Mutual best response (no solo gain)",
        tone: "axis",
        size: 10,
        anchor: "start",
        stage: 2,
      },
    ],
  };
}

/** 4. Class 5 (w4-f10): Mixed-Strategy Indifference Condition (Matches w4-f11 exact numbers!) */
function buildMixedIndifferenceScene(): TikzSceneSpec {
  // E(R_M) = 1 + 2p, E(R_W) = 2 - 2p over p in [0, 1], crossing at p* = 0.25, EU* = 1.5
  // sx(p) = 60 + p * 336  => p=0: 60, p=0.25: 144, p=0.5: 228, p=1.0: 396
  // sy(u) = 256 - u * 62  => u=0: 256, u=1: 194, u=1.5: 163, u=2: 132, u=3: 70
  return {
    id: "mixed-indifference",
    width: 460,
    height: 312,
    ariaLabel:
      "Expected payoff lines for the rival's two pure strategies crossing at the chain's mixing probability p star equals 0.25 where the rival is indifferent",
    primitives: [
      // Stage 0: Axes + E(R_M) = 1 + 2p
      {
        type: "line",
        x1: 60,
        y1: 256,
        x2: 424,
        y2: 256,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "line",
        x1: 60,
        y1: 256,
        x2: 60,
        y2: 32,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      // Right boundary guide at p = 1
      {
        type: "line",
        x1: 396,
        y1: 64,
        x2: 396,
        y2: 256,
        stroke: "border",
        strokeWidth: 1.1,
        dash: "3 3",
        stage: 0,
      },
      // Axis labels
      {
        type: "text",
        x: 232,
        y: 298,
        text: "Chain's mixing probability p = Pr(Promote Mon)",
        tone: "axis",
        size: 11,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 60,
        y: 22,
        text: "E[u_{Rival}]",
        tone: "axis",
        size: 11.5,
        weight: "semibold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      // X ticks
      { type: "text", x: 60, y: 274, text: "0", tone: "muted", size: 10.5, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 228, y: 274, text: "0.5", tone: "muted", size: 10.5, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 396, y: 274, text: "1.0", tone: "muted", size: 10.5, family: "mono", anchor: "middle", stage: 0 },
      // Y ticks
      { type: "text", x: 50, y: 198, text: "1", tone: "muted", size: 10.5, family: "mono", anchor: "end", stage: 0 },
      { type: "text", x: 50, y: 136, text: "2", tone: "muted", size: 10.5, family: "mono", anchor: "end", stage: 0 },
      { type: "text", x: 50, y: 74, text: "3", tone: "muted", size: 10.5, family: "mono", anchor: "end", stage: 0 },

      // Line 1: E(R_M) = 1 + 2p
      {
        type: "line",
        x1: 60,
        y1: 194,
        x2: 396,
        y2: 70,
        stroke: "blue",
        strokeWidth: 2.5,
        stage: 0,
      },
      {
        type: "text",
        x: 392,
        y: 54,
        text: "E(R_M) = 1 + 2p",
        tone: "blue",
        size: 12,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "end",
        stage: 0,
      },

      // Stage 1: Line 2: E(R_W) = 2 - 2p + Dominance annotations in clear open whitespace
      {
        type: "line",
        x1: 60,
        y1: 132,
        x2: 396,
        y2: 256,
        stroke: "rose",
        strokeWidth: 2.5,
        stage: 1,
      },
      {
        type: "text",
        x: 390,
        y: 202,
        text: "E(R_W) = 2 − 2p",
        tone: "rose",
        size: 11.5,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "end",
        stage: 1,
      },
      {
        type: "text",
        x: 102,
        y: 108,
        text: "R_W > R_M",
        tone: "rose",
        size: 10.5,
        weight: "semibold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 236,
        y: 104,
        text: "R_M > R_W",
        tone: "blue",
        size: 10.5,
        weight: "semibold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 1,
      },

      // Stage 2: Indifference Crossing at p* = 0.25, EU* = 1.5 (contained cleanly inside open wedge, left of x=396)
      {
        type: "line",
        x1: 144,
        y1: 163,
        x2: 144,
        y2: 256,
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "4 3",
        stage: 2,
      },
      {
        type: "line",
        x1: 60,
        y1: 163,
        x2: 144,
        y2: 163,
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "4 3",
        stage: 2,
      },
      {
        type: "text",
        x: 144,
        y: 274,
        text: "p^* = 0.25",
        tone: "emerald",
        size: 11.5,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 50,
        y: 167,
        text: "1.5",
        tone: "emerald",
        size: 11,
        weight: "bold",
        family: "mono",
        anchor: "end",
        stage: 2,
      },
      {
        type: "circle",
        cx: 144,
        cy: 163,
        r: 9,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.6,
        stage: 2,
      },
      {
        type: "circle",
        cx: 144,
        cy: 163,
        r: 4,
        fill: "emerald",
        stage: 2,
      },
      {
        type: "line",
        x1: 154,
        y1: 163,
        x2: 198,
        y2: 163,
        stroke: "emerald",
        strokeWidth: 1.4,
        stage: 2,
      },
      {
        type: "text",
        x: 204,
        y: 158,
        text: "E(R_M) = E(R_W) = 1.5",
        tone: "emerald",
        size: 11,
        weight: "bold",
        anchor: "start",
        stage: 2,
      },
      {
        type: "text",
        x: 204,
        y: 174,
        text: "Indifferent at p^* = 0.25 → mixes",
        tone: "axis",
        size: 10,
        anchor: "start",
        stage: 2,
      },
    ],
  };
}

/** 5. Class 7 (w6-f12): Grim Trigger Discount Factor Threshold (V_C vs V_D, delta* = 1/3) */
function buildGrimDeltaScene(): TikzSceneSpec {
  // V_C(d) = 4 / (1 - d); V_D(d) = 5 + 2d / (1 - d) over d in [0, 0.70]
  // Crossing at d* = 1/3, V = 6.0
  // sx(d) = 64 + (d / 0.70) * 344   => d=0: 64, d=1/3: 227.8, d=0.5: 309.7, d=0.70: 408
  // sy(v) = 262 - (v / 14.5) * 212  => v=0: 262, v=4: 203.5, v=5: 188.9, v=6: 174.3, v=10: 115.8, v=13.33: 67.1
  const sx = (d: number) => 64 + (d / 0.7) * 344;
  const sy = (v: number) => 262 - (v / 14.5) * 212;

  const vcPath = sampleCurvePath(0, 0.7, 24, (d) => [sx(d), sy(4 / (1 - d))]);
  const vdPath = sampleCurvePath(0, 0.7, 24, (d) => [sx(d), sy(5 + (2 * d) / (1 - d))]);

  const xStar = Number(sx(1 / 3).toFixed(1));
  const yStar = Number(sy(6).toFixed(1));

  return {
    id: "grim-delta",
    width: 460,
    height: 310,
    ariaLabel:
      "Grim Trigger present-value curves showing cooperation value crossing above defection value at critical discount factor delta star equals one third",
    primitives: [
      // Stage 2 background region tints (drawn first so curves remain sharp above them)
      {
        type: "rect",
        x: 64,
        y: 44,
        w: xStar - 64,
        h: 218,
        fill: "roseSoft",
        opacity: 0.36,
        stage: 2,
      },
      {
        type: "rect",
        x: xStar,
        y: 44,
        w: 408 - xStar,
        h: 218,
        fill: "emeraldSoft",
        opacity: 0.36,
        stage: 2,
      },

      // Stage 0: Axes + V_C and V_D curves
      {
        type: "line",
        x1: 64,
        y1: 262,
        x2: 424,
        y2: 262,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "line",
        x1: 64,
        y1: 262,
        x2: 64,
        y2: 32,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "text",
        x: 242,
        y: 298,
        text: "Discount factor δ (patience)",
        tone: "axis",
        size: 11,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 56,
        y: 24,
        text: "Present Value",
        tone: "axis",
        size: 11,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // Axis ticks
      { type: "text", x: 64, y: 278, text: "0", tone: "muted", size: 10.5, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 310, y: 278, text: "0.5", tone: "muted", size: 10.5, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 408, y: 278, text: "0.7", tone: "muted", size: 10.5, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 54, y: 207, text: "4", tone: "blue", size: 10.5, family: "mono", anchor: "end", stage: 0 },
      { type: "text", x: 54, y: 192, text: "5", tone: "rose", size: 10.5, family: "mono", anchor: "end", stage: 0 },
      { type: "text", x: 54, y: 119, text: "10", tone: "muted", size: 10.5, family: "mono", anchor: "end", stage: 0 },

      // V_C(delta) solid cobalt curve
      {
        type: "path",
        d: vcPath,
        fill: "none",
        stroke: "blue",
        strokeWidth: 2.6,
        stage: 0,
      },
      // V_D(delta) dashed crimson curve
      {
        type: "path",
        d: vdPath,
        fill: "none",
        stroke: "rose",
        strokeWidth: 2.3,
        dash: "6 3",
        stage: 0,
      },
      {
        type: "text",
        x: 398,
        y: 56,
        text: "V_C = 4 / (1 − δ)",
        tone: "blue",
        size: 11.5,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "end",
        stage: 0,
      },
      {
        type: "text",
        x: 408,
        y: 186,
        text: "V_D = 5 + 2δ/(1−δ)",
        tone: "rose",
        size: 11,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "end",
        stage: 0,
      },

      // Stage 1: Critical Threshold delta* = 1/3
      {
        type: "line",
        x1: xStar,
        y1: 44,
        x2: xStar,
        y2: 262,
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "4 3",
        stage: 1,
      },
      {
        type: "line",
        x1: 64,
        y1: yStar,
        x2: xStar,
        y2: yStar,
        stroke: "emerald",
        strokeWidth: 1.3,
        dash: "4 3",
        stage: 1,
      },
      {
        type: "circle",
        cx: xStar,
        cy: yStar,
        r: 8.5,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.6,
        stage: 1,
      },
      {
        type: "circle",
        cx: xStar,
        cy: yStar,
        r: 3.8,
        fill: "emerald",
        stage: 1,
      },
      {
        type: "text",
        x: xStar,
        y: 279,
        text: "δ* = 1/3",
        tone: "emerald",
        size: 11.5,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 54,
        y: yStar + 4,
        text: "6",
        tone: "emerald",
        size: 10.5,
        weight: "bold",
        family: "mono",
        anchor: "end",
        stage: 1,
      },

      // Stage 2: Region labels
      {
        type: "text",
        x: 145,
        y: 74,
        text: "Defect (V_D > V_C)",
        tone: "rose",
        size: 11.5,
        weight: "bold",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 145,
        y: 90,
        text: "Impatient: temptation wins",
        tone: "axis",
        size: 10,
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 320,
        y: 214,
        text: "Cooperation Sustained",
        tone: "emerald",
        size: 11.5,
        weight: "bold",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 320,
        y: 230,
        text: "δ ≥ 1/3 · V_C ≥ V_D",
        tone: "emerald",
        size: 10.5,
        family: "mono",
        anchor: "middle",
        stage: 2,
      },
    ],
  };
}

/** 6. Class 8 (w7-f10): Second-Price Auction Dominant Strategy Regions (v_i = 100) */
function buildSecondPriceRegionsScene(): TikzSceneSpec {
  // Rival bid b_-i from 40 to 150 -> sx(b) = 40 + ((b - 40) / 110) * 516
  // b=70 -> 181, b=80 -> 228, b=100 -> 322, b=110 -> 368, b=120 -> 415
  const sx = (b: number) => Number((40 + ((b - 40) / 110) * 516).toFixed(1));
  const x70 = sx(70);
  const x80 = sx(80);
  const x100 = sx(100);
  const x110 = sx(110);
  const x120 = sx(120);

  return {
    id: "second-price-regions",
    width: 600,
    height: 178,
    ariaLabel:
      "Number line showing why bidding true valuation 100 is weakly dominant in a second-price auction, highlighting underbidding missed wins and overbidding loss zones",
    primitives: [
      // Stage 1 underbid zone (behind line)
      {
        type: "rect",
        x: x70,
        y: 62,
        w: x100 - x70,
        h: 36,
        rx: 4,
        fill: "amberSoft",
        stroke: "amber",
        strokeWidth: 1.3,
        dash: "4 2",
        stage: 1,
      },
      // Stage 2 overbid zone (behind line)
      {
        type: "rect",
        x: x100,
        y: 62,
        w: x120 - x100,
        h: 36,
        rx: 4,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.3,
        dash: "4 2",
        stage: 2,
      },

      // Stage 0: Number line + true valuation anchor v_i = 100
      {
        type: "line",
        x1: 36,
        y1: 98,
        x2: 568,
        y2: 98,
        stroke: "axis",
        strokeWidth: 2,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "text",
        x: 566,
        y: 86,
        text: "Rival's highest bid b₋ᵢ",
        tone: "axis",
        size: 10.5,
        weight: "medium",
        anchor: "end",
        stage: 0,
      },
      {
        type: "line",
        x1: x100,
        y1: 34,
        x2: x100,
        y2: 132,
        stroke: "emerald",
        strokeWidth: 2.4,
        stage: 0,
      },
      {
        type: "circle",
        cx: x100,
        cy: 98,
        r: 5,
        fill: "emerald",
        stage: 0,
      },
      {
        type: "text",
        x: x100,
        y: 22,
        text: "True Value vᵢ = 100 (Dominant Bid)",
        tone: "emerald",
        size: 12,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: x100,
        y: 146,
        text: "100",
        tone: "emerald",
        size: 11,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 162,
        y: 164,
        text: "Win & earn (100 − b₋ᵢ) > 0",
        tone: "blue",
        size: 10.5,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 454,
        y: 164,
        text: "Lose & earn 0 (avoid overpaying)",
        tone: "muted",
        size: 10.5,
        anchor: "middle",
        stage: 0,
      },

      // Stage 1: Underbid at 70 vs rival at 80
      {
        type: "line",
        x1: x70,
        y1: 90,
        x2: x70,
        y2: 108,
        stroke: "amber",
        strokeWidth: 2,
        stage: 1,
      },
      {
        type: "text",
        x: x70,
        y: 122,
        text: "bᵢ = 70",
        tone: "amber",
        size: 10.5,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "circle",
        cx: x80,
        cy: 98,
        r: 4,
        fill: "amber",
        stage: 1,
      },
      {
        type: "text",
        x: x80,
        y: 84,
        text: "b₋ᵢ=80",
        tone: "amber",
        size: 10,
        family: "mono",
        weight: "semibold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 166,
        y: 52,
        text: "Underbid Zone: miss +20 profit",
        tone: "amber",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },

      // Stage 2: Overbid at 120 vs rival at 110
      {
        type: "line",
        x1: x120,
        y1: 90,
        x2: x120,
        y2: 108,
        stroke: "rose",
        strokeWidth: 2,
        stage: 2,
      },
      {
        type: "text",
        x: x120,
        y: 122,
        text: "bᵢ = 120",
        tone: "rose",
        size: 10.5,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "circle",
        cx: x110,
        cy: 98,
        r: 4,
        fill: "rose",
        stage: 2,
      },
      {
        type: "text",
        x: x110,
        y: 84,
        text: "b₋ᵢ=110",
        tone: "rose",
        size: 10,
        family: "mono",
        weight: "semibold",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 454,
        y: 52,
        text: "Overbid Zone: win at −10 loss",
        tone: "rose",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 2,
      },
    ],
  };
}

/** 7. Class 8 (w7-f13): First-Price Auction Bid-Shading Trade-off */
function buildFirstPriceShadingScene(): TikzSceneSpec {
  // Normalized bid t = b / v_i in [0, 1]
  // sx(t) = 64 + t * 340  => t=0: 64, t=0.5: 234, t=1.0: 404
  // sy(y) = 250 - y * 176 => y=0: 250, y=1.0: 74
  // Expected surplus parabola: y = 4 * t * (1 - t) * 0.72 -> peaks at (234, 123.3)
  const sx = (t: number) => 64 + t * 340;
  const sy = (y: number) => 250 - y * 176;

  const parabolaPath = sampleCurvePath(0, 1, 28, (t) => [sx(t), sy(4 * t * (1 - t) * 0.72)]);
  const areaPath = `${parabolaPath} L 404.0 250.0 L 64.0 250.0 Z`;

  return {
    id: "first-price-shading",
    width: 460,
    height: 312,
    ariaLabel:
      "First-price auction bid-shading curve showing declining margin, rising win probability, and expected surplus peaking at an optimal shaded bid strictly below true valuation",
    primitives: [
      // Stage 1 soft fill under expected surplus
      {
        type: "path",
        d: areaPath,
        fill: "emeraldSoft",
        opacity: 0.35,
        stage: 1,
      },

      // Stage 0: Axes + Margin (down) & Win Probability (up)
      {
        type: "line",
        x1: 64,
        y1: 250,
        x2: 424,
        y2: 250,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "line",
        x1: 64,
        y1: 250,
        x2: 64,
        y2: 34,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "text",
        x: 432,
        y: 254,
        text: "b",
        tone: "axis",
        size: 13,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 64,
        y: 268,
        text: "0",
        tone: "muted",
        size: 10.5,
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 404,
        y: 268,
        text: "vᵢ (Value)",
        tone: "ink",
        size: 11,
        weight: "semibold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      // Margin if Win (v_i - b) sloping down
      {
        type: "line",
        x1: 64,
        y1: 74,
        x2: 404,
        y2: 250,
        stroke: "blue",
        strokeWidth: 2,
        dash: "5 3",
        stage: 0,
      },
      {
        type: "text",
        x: 74,
        y: 62,
        text: "Margin (vᵢ − b)",
        tone: "blue",
        size: 11,
        weight: "semibold",
        anchor: "start",
        stage: 0,
      },
      // Win probability P(win | b) sloping up
      {
        type: "line",
        x1: 64,
        y1: 250,
        x2: 404,
        y2: 74,
        stroke: "rose",
        strokeWidth: 2,
        dash: "5 3",
        stage: 0,
      },
      {
        type: "text",
        x: 404,
        y: 62,
        text: "Win Prob. P(win)",
        tone: "rose",
        size: 11,
        weight: "semibold",
        anchor: "end",
        stage: 0,
      },

      // Stage 1: Expected Surplus parabola
      {
        type: "path",
        d: parabolaPath,
        fill: "none",
        stroke: "emerald",
        strokeWidth: 2.8,
        stage: 1,
      },
      {
        type: "text",
        x: 234,
        y: 96,
        text: "Expected Surplus E[π(b)]",
        tone: "emerald",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },

      // Stage 2: Optimal shaded bid b* & shading bracket below axis (zero line crossings)
      {
        type: "line",
        x1: 234,
        y1: 123,
        x2: 234,
        y2: 250,
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "4 3",
        stage: 2,
      },
      {
        type: "circle",
        cx: 234,
        cy: 123,
        r: 8.5,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.6,
        stage: 2,
      },
      {
        type: "circle",
        cx: 234,
        cy: 123,
        r: 3.8,
        fill: "emerald",
        stage: 2,
      },
      {
        type: "text",
        x: 234,
        y: 268,
        text: "b* < vᵢ",
        tone: "emerald",
        size: 12,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 2,
      },
      // Bid shade double arrow neatly placed below x-axis between b* and v_i
      {
        type: "line",
        x1: 238,
        y1: 282,
        x2: 400,
        y2: 282,
        stroke: "amber",
        strokeWidth: 1.8,
        arrowStart: "amber",
        arrowEnd: "amber",
        stage: 2,
      },
      {
        type: "text",
        x: 319,
        y: 300,
        text: "Optimal Bid Shade (vᵢ − b*)",
        tone: "amber",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 2,
      },
    ],
  };
}

/** 8. Class 9 (w8-f09): Reserve Price Revenue Trade-off */
function buildReserveTradeoffScene(): TikzSceneSpec {
  // Exact 2-bidder Uniform[0, 1] second-price seller expected revenue:
  // E[R(r)] = (1/3) + r^2 - (4/3)*r^3, peaking at r* = 0.5 with E[R(0.5)] = 5/12 = 0.4167 vs E[R(0)] = 1/3 = 0.3333!
  // Let's map r in [0, 1] -> sx(r) = 56 + r * 316 (56..372)
  // Map R in [0, 0.48] -> sy(R) = 160 - (R / 0.48) * 124 (160..36)
  // r=0: R=0.333 -> y=73.9; r=0.5: R=0.417 -> y=52.4; r=0.85: R=0.237 -> y=98.8; r=1.0: R=0 -> y=160
  const sx = (r: number) => 56 + r * 316;
  const sy = (R: number) => 160 - (R / 0.48) * 124;
  const rev = (r: number) => 1 / 3 + r * r - (4 / 3) * r * r * r;

  const curvePath = sampleCurvePath(0, 1, 32, (r) => [sx(r), sy(rev(r))]);
  const xOpt = Number(sx(0.5).toFixed(1));
  const yOpt = Number(sy(rev(0.5)).toFixed(1));
  const yBase = Number(sy(1 / 3).toFixed(1));

  return {
    id: "reserve-tradeoff",
    width: 600,
    height: 202,
    ariaLabel:
      "Expected seller revenue curve as a function of reserve price showing initial price-floor lift up to optimal reserve r star followed by steep revenue drop from unsold risk",
    primitives: [
      // Stage 1: Subtle zone shading
      {
        type: "rect",
        x: 56,
        y: 34,
        w: xOpt - 56,
        h: 126,
        fill: "emeraldSoft",
        opacity: 0.32,
        stage: 1,
      },
      {
        type: "rect",
        x: xOpt,
        y: 34,
        w: 372 - xOpt,
        h: 126,
        fill: "roseSoft",
        opacity: 0.28,
        stage: 1,
      },

      // Stage 0: Axes + No-Reserve baseline
      {
        type: "line",
        x1: 56,
        y1: 160,
        x2: 386,
        y2: 160,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "line",
        x1: 56,
        y1: 160,
        x2: 56,
        y2: 24,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "text",
        x: 222,
        y: 193,
        text: "Reserve Price r",
        tone: "axis",
        size: 11,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 56,
        y: 16,
        text: "Expected Revenue",
        tone: "axis",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "line",
        x1: 56,
        y1: yBase,
        x2: 372,
        y2: yBase,
        stroke: "muted",
        strokeWidth: 1.2,
        dash: "4 3",
        stage: 0,
      },
      {
        type: "circle",
        cx: 56,
        cy: yBase,
        r: 3.5,
        fill: "muted",
        stage: 0,
      },
      {
        type: "text",
        x: 56,
        y: 175,
        text: "0",
        tone: "muted",
        size: 10,
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 372,
        y: 175,
        text: "v̄",
        tone: "muted",
        size: 11,
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 48,
        y: yBase + 4,
        text: "R(0)",
        tone: "muted",
        size: 10,
        family: "mono",
        anchor: "end",
        stage: 0,
      },

      // Stage 1: Exact Revenue Curve + Two Effects labels
      {
        type: "path",
        d: curvePath,
        fill: "none",
        stroke: "blue",
        strokeWidth: 2.5,
        stage: 1,
      },
      {
        type: "text",
        x: 132,
        y: 124,
        text: "Price-Floor Lift",
        tone: "emerald",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 132,
        y: 138,
        text: "lifts price if v₂ < r",
        tone: "axis",
        size: 9.5,
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 278,
        y: 118,
        text: "No-Sale Risk",
        tone: "rose",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 278,
        y: 132,
        text: "unsold if v₁ < r",
        tone: "axis",
        size: 9.5,
        anchor: "middle",
        stage: 1,
      },

      // Stage 2: Optimal Reserve r* + Right-hand decision summary cards
      {
        type: "line",
        x1: xOpt,
        y1: yOpt,
        x2: xOpt,
        y2: 160,
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "4 3",
        stage: 2,
      },
      {
        type: "circle",
        cx: xOpt,
        cy: yOpt,
        r: 7.5,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.6,
        stage: 2,
      },
      {
        type: "circle",
        cx: xOpt,
        cy: yOpt,
        r: 3.5,
        fill: "emerald",
        stage: 2,
      },
      {
        type: "text",
        x: xOpt,
        y: 26,
        text: "Optimal Reserve r*",
        tone: "emerald",
        size: 11.5,
        weight: "bold",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: xOpt,
        y: 175,
        text: "r*",
        tone: "emerald",
        size: 11.5,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 2,
      },

      // Right-hand outcome breakdown (x: 406..588)
      {
        type: "rect",
        x: 406,
        y: 34,
        w: 182,
        h: 56,
        rx: 7,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.3,
        stage: 1,
      },
      {
        type: "text",
        x: 418,
        y: 54,
        text: "When v₁ ≥ r > v₂",
        tone: "emerald",
        size: 11,
        weight: "bold",
        anchor: "start",
        stage: 1,
      },
      {
        type: "text",
        x: 418,
        y: 72,
        text: "Price rises from v₂ → r",
        tone: "ink",
        size: 10.5,
        anchor: "start",
        stage: 1,
      },

      {
        type: "rect",
        x: 406,
        y: 104,
        w: 182,
        h: 56,
        rx: 7,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.3,
        stage: 2,
      },
      {
        type: "text",
        x: 418,
        y: 124,
        text: "When r > v₁ (too high)",
        tone: "rose",
        size: 11,
        weight: "bold",
        anchor: "start",
        stage: 2,
      },
      {
        type: "text",
        x: 418,
        y: 142,
        text: "Unsold → Revenue = 0",
        tone: "ink",
        size: 10.5,
        anchor: "start",
        stage: 2,
      },
    ],
  };
}

/** 9. Class 11 (w10-f07): Akerlof Lemons Market Unraveling Waterfall */
function buildLemonsUnravelingScene(): TikzSceneSpec {
  // Grounded in the lecture's exact numbers: High = HK$10k, Low = HK$2k, Initial Offer = HK$6k
  return {
    id: "lemons-unraveling",
    width: 460,
    height: 312,
    ariaLabel:
      "Three-stage adverse selection waterfall showing how a pooled offer of HK$6,000 drives HK$10,000 high-quality sellers out until only HK$2,000 lemons remain",
    primitives: [
      // Reference lines for HK$10k and HK$2k
      {
        type: "line",
        x1: 68,
        y1: 72,
        x2: 432,
        y2: 72,
        stroke: "blue",
        strokeWidth: 1.1,
        dash: "4 3",
        opacity: 0.65,
        stage: 0,
      },
      {
        type: "text",
        x: 62,
        y: 76,
        text: "$10k",
        tone: "blue",
        size: 10.5,
        weight: "semibold",
        family: "mono",
        anchor: "end",
        stage: 0,
      },
      {
        type: "line",
        x1: 68,
        y1: 214,
        x2: 432,
        y2: 214,
        stroke: "rose",
        strokeWidth: 1.1,
        dash: "4 3",
        opacity: 0.65,
        stage: 0,
      },
      {
        type: "text",
        x: 62,
        y: 218,
        text: "$2k",
        tone: "rose",
        size: 10.5,
        weight: "semibold",
        family: "mono",
        anchor: "end",
        stage: 0,
      },
      {
        type: "text",
        x: 62,
        y: 147,
        text: "$6k",
        tone: "amber",
        size: 10.5,
        weight: "bold",
        family: "mono",
        anchor: "end",
        stage: 0,
      },

      // Stage 0 — Column 1: Pooled Market (50% High / 50% Low)
      {
        type: "rect",
        x: 84,
        y: 72,
        w: 66,
        h: 71,
        rx: 3,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.5,
        stage: 0,
      },
      {
        type: "text",
        x: 117,
        y: 111,
        text: "50% High",
        tone: "blue",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "rect",
        x: 84,
        y: 143,
        w: 66,
        h: 71,
        rx: 3,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.5,
        stage: 0,
      },
      {
        type: "text",
        x: 117,
        y: 183,
        text: "50% Low",
        tone: "rose",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      // Pooled price bar
      {
        type: "line",
        x1: 76,
        y1: 143,
        x2: 158,
        y2: 143,
        stroke: "amber",
        strokeWidth: 2.6,
        stage: 0,
      },
      {
        type: "text",
        x: 117,
        y: 238,
        text: "1. Pooled Offer",
        tone: "ink",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 117,
        y: 253,
        text: "Avg. bid = HK$6k",
        tone: "amber",
        size: 10,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },

      // Stage 1 — Column 2: High Quality Exits
      {
        type: "path",
        d: "M 154 92 Q 198 52 242 66",
        fill: "none",
        stroke: "blue",
        strokeWidth: 1.8,
        dash: "4 3",
        arrowEnd: "blue",
        stage: 1,
      },
      {
        type: "text",
        x: 246,
        y: 36,
        text: "High exits ($6k < $10k)",
        tone: "blue",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
      // Thinning bar
      {
        type: "rect",
        x: 214,
        y: 122,
        w: 66,
        h: 22,
        rx: 3,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.2,
        dash: "3 2",
        opacity: 0.55,
        stage: 1,
      },
      {
        type: "rect",
        x: 214,
        y: 144,
        w: 66,
        h: 70,
        rx: 3,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.5,
        stage: 1,
      },
      {
        type: "text",
        x: 247,
        y: 168,
        text: "Mostly Low",
        tone: "rose",
        size: 10,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "line",
        x1: 206,
        y1: 188,
        x2: 288,
        y2: 188,
        stroke: "amber",
        strokeWidth: 2.6,
        stage: 1,
      },
      {
        type: "text",
        x: 247,
        y: 238,
        text: "2. Quality Drops",
        tone: "ink",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 247,
        y: 253,
        text: "Buyers revise down",
        tone: "amber",
        size: 10,
        weight: "medium",
        anchor: "middle",
        stage: 1,
      },

      // Stage 2 — Column 3: Market Collapse (Lemons Only)
      {
        type: "rect",
        x: 344,
        y: 144,
        w: 66,
        h: 70,
        rx: 3,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.8,
        stage: 2,
      },
      {
        type: "text",
        x: 377,
        y: 183,
        text: "100% Low",
        tone: "rose",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "line",
        x1: 336,
        y1: 214,
        x2: 418,
        y2: 214,
        stroke: "rose",
        strokeWidth: 2.6,
        stage: 2,
      },
      // Price collapse trajectory arrow across the 3 stages
      {
        type: "path",
        d: "M 156 146 L 208 186 M 286 190 L 336 211",
        fill: "none",
        stroke: "rose",
        strokeWidth: 1.8,
        arrowEnd: "rose",
        stage: 2,
      },
      {
        type: "text",
        x: 377,
        y: 132,
        text: "Lemons Only",
        tone: "rose",
        size: 11.5,
        weight: "bold",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 377,
        y: 238,
        text: "3. Unraveling",
        tone: "rose",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 377,
        y: 253,
        text: "Price → HK$2k",
        tone: "rose",
        size: 10,
        weight: "semibold",
        anchor: "middle",
        stage: 2,
      },
      // Footer synthesis
      {
        type: "text",
        x: 230,
        y: 290,
        text: "Good types exit first → profitable High-quality trade vanishes",
        tone: "muted",
        size: 9.5,
        italic: true,
        anchor: "middle",
        stage: 2,
      },
    ],
  };
}

/** 10. Class 11 (w10-f11): Spence Single-Crossing Signalling Diagram */
function buildSpenceSignalingScene(): TikzSceneSpec {
  // Exact single-crossing geometry:
  // Origin (66, 254); x-axis (signal level e) -> 418; y-axis (Wage / Cost) -> 34
  // C_L(e) steep rose: (66, 254) -> (256, 62) [slope = 192 / 190 = 1.0105]
  // C_H(e) flat blue:  (66, 254) -> (396, 112) [slope = 142 / 330 = 0.4303]
  // Wage step: w_L at y=210 (height 44), w_H at y=114 (height 140) => Delta w = 96px
  // C_L(e) = 96px at x = 66 + 95 = 161 (e_min); C_H(e) = 96px at x = 66 + 223 = 289 (e_max)
  // Choose separating equilibrium e* at x = 222 (strictly inside (161, 289)!):
  //   C_H(e*) = (222 - 66) * 0.4303 = 67.1px => y = 186.9 (well below Delta w = 96px!)
  //   C_L(e*) = (222 - 66) * 1.0105 = 157.6px => y = 96.4 (well above Delta w = 96px!)
  return {
    id: "spence-signaling",
    width: 460,
    height: 310,
    ariaLabel:
      "Spence single-crossing signalling diagram showing steeper cost curve for low types and flatter cost curve for high types so a separating signal e star is profitable only for high types",
    primitives: [
      // Stage 2: Separating zone tint (x: 161..289)
      {
        type: "rect",
        x: 161,
        y: 114,
        w: 128,
        h: 140,
        fill: "emeraldSoft",
        opacity: 0.34,
        stage: 2,
      },

      // Stage 0: Axes + Single-Crossing Cost Curves
      {
        type: "line",
        x1: 66,
        y1: 254,
        x2: 422,
        y2: 254,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "line",
        x1: 66,
        y1: 254,
        x2: 66,
        y2: 32,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "text",
        x: 244,
        y: 296,
        text: "Signal Level e (credential / warranty)",
        tone: "axis",
        size: 11,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 58,
        y: 24,
        text: "Wage / Cost",
        tone: "axis",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // Low-type cost curve (steep rose)
      {
        type: "line",
        x1: 66,
        y1: 254,
        x2: 256,
        y2: 62,
        stroke: "rose",
        strokeWidth: 2.5,
        stage: 0,
      },
      {
        type: "text",
        x: 260,
        y: 58,
        text: "C_L(e) · Low type (steep)",
        tone: "rose",
        size: 10.5,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      // High-type cost curve (flatter blue)
      {
        type: "line",
        x1: 66,
        y1: 254,
        x2: 396,
        y2: 112,
        stroke: "blue",
        strokeWidth: 2.5,
        stage: 0,
      },
      {
        type: "text",
        x: 396,
        y: 102,
        text: "C_H(e) · High type",
        tone: "blue",
        size: 11,
        weight: "bold",
        anchor: "end",
        stage: 0,
      },

      // Stage 1: Market Wage Step Function (w_L -> w_H) + Wage Premium Delta w
      {
        type: "line",
        x1: 66,
        y1: 210,
        x2: 222,
        y2: 210,
        stroke: "emerald",
        strokeWidth: 2.2,
        stage: 1,
      },
      {
        type: "line",
        x1: 222,
        y1: 210,
        x2: 222,
        y2: 114,
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "4 3",
        stage: 1,
      },
      {
        type: "line",
        x1: 222,
        y1: 114,
        x2: 404,
        y2: 114,
        stroke: "emerald",
        strokeWidth: 2.2,
        stage: 1,
      },
      {
        type: "text",
        x: 56,
        y: 214,
        text: "w_L",
        tone: "muted",
        size: 11,
        weight: "semibold",
        family: "serif",
        italic: true,
        anchor: "end",
        stage: 1,
      },
      {
        type: "text",
        x: 56,
        y: 118,
        text: "w_H",
        tone: "emerald",
        size: 11,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "end",
        stage: 1,
      },
      // Delta w bracket at x=94
      {
        type: "line",
        x1: 94,
        y1: 118,
        x2: 94,
        y2: 206,
        stroke: "amber",
        strokeWidth: 1.5,
        arrowStart: "amber",
        arrowEnd: "amber",
        stage: 1,
      },
      {
        type: "text",
        x: 102,
        y: 165,
        text: "Δw",
        tone: "amber",
        size: 11.5,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "start",
        stage: 1,
      },

      // Stage 2: Separating threshold e* & Incentive Compatibility check
      {
        type: "line",
        x1: 222,
        y1: 210,
        x2: 222,
        y2: 254,
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "4 3",
        stage: 2,
      },
      {
        type: "circle",
        cx: 222,
        cy: 187,
        r: 5,
        fill: "blue",
        stroke: "paper",
        strokeWidth: 1.5,
        stage: 2,
      },
      {
        type: "circle",
        cx: 222,
        cy: 96,
        r: 5,
        fill: "rose",
        stroke: "paper",
        strokeWidth: 1.5,
        stage: 2,
      },
      {
        type: "text",
        x: 222,
        y: 272,
        text: "e*",
        tone: "emerald",
        size: 12.5,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 230,
        y: 134,
        text: "Separating Zone",
        tone: "emerald",
        size: 10.5,
        weight: "bold",
        anchor: "start",
        stage: 2,
      },
      {
        type: "text",
        x: 344,
        y: 224,
        text: "C_H(e*) < Δw < C_L(e*)",
        tone: "emerald",
        size: 11,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 2,
      },
      {
        type: "text",
        x: 344,
        y: 240,
        text: "Only High type profits from e*",
        tone: "axis",
        size: 10,
        anchor: "middle",
        stage: 2,
      },
    ],
  };
}

/** 11. Class 12 (w11-f09): Five-Gate Master Game-Selection Diagnostic Pipeline */
function buildFiveGateTreeScene(): TikzSceneSpec {
  const gates: Array<{
    num: string;
    title: string;
    question: string;
    route: string;
    tone: TikzTone;
    soft: TikzTone;
    stage: number;
  }> = [
    {
      num: "GATE 1",
      title: "Timing",
      question: "Simult. vs Seq.",
      route: "C2/C4 · C3/C6",
      tone: "blue",
      soft: "blueSoft",
      stage: 0,
    },
    {
      num: "GATE 2",
      title: "Horizon",
      question: "One-Shot vs Rep.",
      route: "C7 (δ ≥ δ*)",
      tone: "blue",
      soft: "blueSoft",
      stage: 0,
    },
    {
      num: "GATE 3",
      title: "Stability",
      question: "Pure vs Mixed",
      route: "C5 (Indiff.)",
      tone: "amber",
      soft: "amberSoft",
      stage: 0,
    },
    {
      num: "GATE 4",
      title: "Allocation",
      question: "Auction vs Split",
      route: "C8–9 · C10",
      tone: "emerald",
      soft: "emeraldSoft",
      stage: 1,
    },
    {
      num: "GATE 5",
      title: "Information",
      question: "Hidden Type/Act.",
      route: "C11 (Signal)",
      tone: "rose",
      soft: "roseSoft",
      stage: 1,
    },
  ];

  const primitives: TikzPrimitive[] = [];
  const boxW = 104;
  const gap = 14;
  const startX = 12;
  const boxY = 26;
  const boxH = 74;

  gates.forEach((g, idx) => {
    const x = startX + idx * (boxW + gap);
    const cx = x + boxW / 2;

    primitives.push(
      {
        type: "rect",
        x,
        y: boxY,
        w: boxW,
        h: boxH,
        rx: 7,
        fill: g.soft,
        stroke: g.tone,
        strokeWidth: 1.5,
        stage: g.stage,
      },
      {
        type: "text",
        x: cx,
        y: boxY + 16,
        text: g.num,
        tone: g.tone,
        size: 9.2,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: g.stage,
      },
      {
        type: "text",
        x: cx,
        y: boxY + 35,
        text: g.title,
        tone: "ink",
        size: 12.5,
        weight: "bold",
        family: "serif",
        anchor: "middle",
        stage: g.stage,
      },
      {
        type: "text",
        x: cx,
        y: boxY + 53,
        text: g.question,
        tone: "axis",
        size: 10,
        anchor: "middle",
        stage: g.stage,
      },
      // Vertical connector down to route label
      {
        type: "line",
        x1: cx,
        y1: boxY + boxH,
        x2: cx,
        y2: boxY + boxH + 18,
        stroke: g.tone,
        strokeWidth: 1.3,
        dash: "3 2",
        stage: g.stage,
      },
      {
        type: "text",
        x: cx,
        y: boxY + boxH + 31,
        text: g.route,
        tone: g.tone,
        size: 10,
        weight: "semibold",
        family: "mono",
        anchor: "middle",
        stage: g.stage,
      }
    );

    if (idx < gates.length - 1) {
      const arrowStage = gates[idx + 1].stage;
      primitives.push({
        type: "line",
        x1: x + boxW + 2,
        y1: boxY + boxH / 2,
        x2: x + boxW + gap - 2,
        y2: boxY + boxH / 2,
        stroke: "axis",
        strokeWidth: 1.6,
        arrowEnd: "axis",
        stage: arrowStage,
      });
    }
  });

  // Stage 2: Convergence synthesis bracket
  primitives.push(
    {
      type: "path",
      d: "M 64 144 L 64 154 L 536 154 L 536 144 M 300 154 L 300 165",
      fill: "none",
      stroke: "emerald",
      strokeWidth: 1.6,
      stage: 2,
    },
    {
      type: "rect",
      x: 34,
      y: 166,
      w: 532,
      h: 28,
      rx: 6,
      fill: "tint",
      stroke: "emerald",
      strokeWidth: 1.4,
      stage: 2,
    },
    {
      type: "text",
      x: 300,
      y: 184,
      text: "Diagnose Structure → Pick Equilibrium → Stress-Test Incentives",
      tone: "ink",
      size: 10.5,
      weight: "semibold",
      anchor: "middle",
      stage: 2,
    }
  );

  return {
    id: "five-gate-tree",
    width: 600,
    height: 204,
    ariaLabel:
      "Five-gate strategic diagnostic pipeline flowing from timing, horizon, stability, allocation, and information gates to equilibrium selection",
    primitives,
  };
}

/** 12. Class 2 (w1-f10): Prisoner's Dilemma Payoff Space & Pareto Frontier */
function buildPdParetoSpaceScene(): TikzSceneSpec {
  // Exact Class 2 payoffs from w1-f09: (4,4) Cut-Cut NE, (8,8) Maintain-Maintain, (2,12), (12,2)
  // sx(u) = 64 + u * 26  => 0:64, 2:116, 4:168, 8:272, 12:376, 14:428
  // sy(u) = 240 - u * 14 => 0:240, 2:212, 4:184, 8:128, 12:72, 14:44
  return {
    id: "pd-pareto-space",
    width: 480,
    height: 288,
    ariaLabel:
      "Prisoner's Dilemma payoff space plotting mutual price cutting at (4,4) strictly inside the Pareto frontier formed by (2,12), (8,8), and (12,2)",
    primitives: [
      // Stage 0: Feasible convex hull polygon
      {
        type: "polygon",
        points: "116,72 272,128 376,212 168,184",
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.1,
        opacity: 0.72,
        stage: 0,
      },
      // Stage 1: Pareto-improvement wedge northeast of (4,4) inside feasible hull
      {
        type: "polygon",
        points: "168,184 168,90.7 272,128 326.8,184",
        fill: "emeraldSoft",
        opacity: 0.36,
        stage: 1,
      },

      // Stage 0: Axes
      {
        type: "line",
        x1: 64,
        y1: 240,
        x2: 438,
        y2: 240,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "line",
        x1: 64,
        y1: 240,
        x2: 64,
        y2: 32,
        stroke: "axis",
        strokeWidth: 1.8,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "text",
        x: 252,
        y: 274,
        text: "Your Payoff u₁",
        tone: "blue",
        size: 11,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 64,
        y: 22,
        text: "Rival Payoff u₂",
        tone: "rose",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // Axis ticks
      { type: "text", x: 168, y: 256, text: "4", tone: "muted", size: 10, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 272, y: 256, text: "8", tone: "muted", size: 10, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 376, y: 256, text: "12", tone: "muted", size: 10, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 54, y: 188, text: "4", tone: "muted", size: 10, family: "mono", anchor: "end", stage: 0 },
      { type: "text", x: 54, y: 132, text: "8", tone: "muted", size: 10, family: "mono", anchor: "end", stage: 0 },
      { type: "text", x: 54, y: 76, text: "12", tone: "muted", size: 10, family: "mono", anchor: "end", stage: 0 },

      // Asymmetric corner outcomes
      { type: "circle", cx: 116, cy: 72, r: 4.5, fill: "muted", stage: 0 },
      { type: "text", x: 126, y: 66, text: "(2, 12)", tone: "muted", size: 10, family: "mono", weight: "semibold", anchor: "start", stage: 0 },
      { type: "circle", cx: 376, cy: 212, r: 4.5, fill: "muted", stage: 0 },
      { type: "text", x: 386, y: 216, text: "(12, 2)", tone: "muted", size: 10, family: "mono", weight: "semibold", anchor: "start", stage: 0 },

      // Nash Equilibrium (4,4)
      { type: "circle", cx: 168, cy: 184, r: 8, fill: "roseSoft", stroke: "rose", strokeWidth: 1.6, stage: 0 },
      { type: "circle", cx: 168, cy: 184, r: 4, fill: "rose", stage: 0 },
      { type: "text", x: 168, y: 207, text: "Nash Eq (4, 4)", tone: "rose", size: 10.5, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 168, y: 221, text: "(Cut, Cut)", tone: "muted", size: 9.5, anchor: "middle", stage: 0 },

      // Stage 1: Pareto Frontier + Mutual Maintain (8,8) + Pareto Gain Arrow
      {
        type: "path",
        d: "M 116 72 L 272 128 L 376 212",
        fill: "none",
        stroke: "emerald",
        strokeWidth: 2.6,
        stage: 1,
      },
      {
        type: "line",
        x1: 175,
        y1: 178,
        x2: 263,
        y2: 133,
        stroke: "emerald",
        strokeWidth: 1.8,
        dash: "4 3",
        arrowEnd: "emerald",
        stage: 1,
      },
      { type: "circle", cx: 272, cy: 128, r: 8, fill: "emeraldSoft", stroke: "emerald", strokeWidth: 1.6, stage: 1 },
      { type: "circle", cx: 272, cy: 128, r: 4, fill: "emerald", stage: 1 },
      { type: "text", x: 286, y: 112, text: "Mutual Maintain (8, 8)", tone: "emerald", size: 11, weight: "bold", anchor: "start", stage: 1 },
      { type: "text", x: 286, y: 128, text: "Both earn +4 more", tone: "axis", size: 9.5, anchor: "start", stage: 1 },
      { type: "text", x: 356, y: 164, text: "Pareto Frontier", tone: "emerald", size: 10.5, weight: "semibold", anchor: "start", stage: 1 },
    ],
  };
}

/** 13. Class 5 (w4-f13): Mixed-Strategy Best-Response Correspondence Square */
function buildMixedBrSquareScene(): TikzSceneSpec {
  // Exact Class 5 equilibrium from w4-f11 / w4-f12: p* = 0.25, q* = 0.60
  // sx(p) = 76 + p * 252  => 0:76, 0.25:139, 1:328
  // sy(q) = 244 - q * 188 => 0:244, 0.60:131.2, 1:56
  return {
    id: "mixed-br-square",
    width: 460,
    height: 298,
    ariaLabel:
      "Best-response correspondence step functions for the chain and rival crossing uniquely at p star equals 0.25 and q star equals 0.60 inside the unit mixing square",
    primitives: [
      // Unit square boundary
      {
        type: "rect",
        x: 76,
        y: 56,
        w: 252,
        h: 188,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.2,
        opacity: 0.45,
        stage: 0,
      },
      // Axes
      { type: "line", x1: 76, y1: 244, x2: 352, y2: 244, stroke: "axis", strokeWidth: 1.7, arrowEnd: "axis", stage: 0 },
      { type: "line", x1: 76, y1: 244, x2: 76, y2: 34, stroke: "axis", strokeWidth: 1.7, arrowEnd: "axis", stage: 0 },
      { type: "text", x: 202, y: 284, text: "Chain Mix p = Pr(Promote Mon)", tone: "blue", size: 10.5, weight: "semibold", anchor: "middle", stage: 0 },
      { type: "text", x: 76, y: 24, text: "Rival Mix q", tone: "rose", size: 10.5, weight: "semibold", anchor: "middle", stage: 0 },
      // Ticks
      { type: "text", x: 76, y: 262, text: "0", tone: "muted", size: 10, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 328, y: 262, text: "1", tone: "muted", size: 10, family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 66, y: 248, text: "0", tone: "muted", size: 10, family: "mono", anchor: "end", stage: 0 },
      { type: "text", x: 66, y: 60, text: "1", tone: "muted", size: 10, family: "mono", anchor: "end", stage: 0 },

      // Stage 0: Chain's Best-Response step function BR_Chain(q) (blue)
      // q < 0.6 => p = 1; q = 0.6 => p in [0,1]; q > 0.6 => p = 0
      {
        type: "path",
        d: "M 328 244 L 328 131.2 L 76 131.2 L 76 56",
        fill: "none",
        stroke: "blue",
        strokeWidth: 2.8,
        stage: 0,
      },
      {
        type: "text",
        x: 342,
        y: 135,
        text: "BR_{Chain}(q)",
        tone: "blue",
        size: 11,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "start",
        stage: 0,
      },

      // Stage 0: Rival's Best-Response step function BR_Rival(p) (rose dashed)
      // p < 0.25 => q = 0; p = 0.25 => q in [0,1]; p > 0.25 => q = 1
      {
        type: "path",
        d: "M 76 244 L 139 244 L 139 56 L 328 56",
        fill: "none",
        stroke: "rose",
        strokeWidth: 2.6,
        dash: "7 3",
        stage: 0,
      },
      {
        type: "text",
        x: 146,
        y: 44,
        text: "BR_{Rival}(p)",
        tone: "rose",
        size: 11,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "start",
        stage: 0,
      },

      // Stage 1: Unique Mixed-Strategy Nash Equilibrium (p* = 0.25, q* = 0.60)
      { type: "circle", cx: 139, cy: 131.2, r: 8.5, fill: "emeraldSoft", stroke: "emerald", strokeWidth: 1.8, stage: 1 },
      { type: "circle", cx: 139, cy: 131.2, r: 4, fill: "emerald", stage: 1 },
      { type: "text", x: 139, y: 262, text: "0.25", tone: "emerald", size: 10, family: "mono", weight: "bold", anchor: "middle", stage: 1 },
      { type: "text", x: 66, y: 135, text: "0.60", tone: "emerald", size: 10, family: "mono", weight: "bold", anchor: "end", stage: 1 },
      { type: "line", x1: 146, y1: 138, x2: 184, y2: 170, stroke: "emerald", strokeWidth: 1.4, stage: 1 },
      { type: "text", x: 234, y: 182, text: "Mixed NE (p*, q*)", tone: "emerald", size: 11, weight: "bold", anchor: "middle", stage: 1 },
      { type: "text", x: 234, y: 198, text: "p* = 0.25, q* = 0.60", tone: "axis", size: 10, family: "mono", anchor: "middle", stage: 1 },
      { type: "text", x: 234, y: 214, text: "No corner crossing", tone: "muted", size: 9.5, italic: true, anchor: "middle", stage: 1 },
    ],
  };
}

/** 14. Class 7 (w6-f06): Finite-Horizon Backward Unraveling Timeline */
function buildFiniteUnravelingScene(): TikzSceneSpec {
  return {
    id: "finite-unraveling",
    width: 600,
    height: 198,
    ariaLabel:
      "Finite-horizon timeline showing defection starting in the known final period T and unraveling backward step by step to period 1",
    primitives: [
      // Stage 1 header above backward arcs
      {
        type: "text",
        x: 300,
        y: 18,
        text: "Backward Induction: Defection Unravels Step by Step",
        tone: "rose",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },

      // Stage 1: Backward-induction curved arrows (right -> left)
      { type: "path", d: "M 516 58 Q 452 28 388 58", fill: "none", stroke: "rose", strokeWidth: 1.9, arrowEnd: "rose", stage: 1 },
      { type: "path", d: "M 376 58 Q 312 28 248 58", fill: "none", stroke: "rose", strokeWidth: 1.9, arrowEnd: "rose", stage: 1 },
      { type: "path", d: "M 234 58 Q 154 26 78 58", fill: "none", stroke: "rose", strokeWidth: 1.9, dash: "5 3", arrowEnd: "rose", stage: 1 },

      // Period 1 card (Stage 0 neutral outline, Stage 1 filled rose result)
      { type: "rect", x: 18, y: 64, w: 112, h: 66, rx: 8, fill: "tint", stroke: "border", strokeWidth: 1.4, stage: 0 },
      { type: "rect", x: 18, y: 64, w: 112, h: 66, rx: 8, fill: "roseSoft", stroke: "rose", strokeWidth: 1.5, opacity: 0.45, stage: 1 },
      { type: "text", x: 74, y: 84, text: "Period 1", tone: "ink", size: 11.5, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 74, y: 102, text: "Both Discount", tone: "rose", size: 10, weight: "semibold", anchor: "middle", stage: 1 },
      { type: "text", x: 74, y: 118, text: "No trust left", tone: "muted", size: 9, anchor: "middle", stage: 1 },

      // Ellipsis dots between Period 1 and Period T-2
      { type: "text", x: 158, y: 100, text: "· · ·", tone: "muted", size: 13, weight: "bold", anchor: "middle", stage: 0 },

      // Period T-2 card
      { type: "rect", x: 186, y: 64, w: 112, h: 66, rx: 8, fill: "tint", stroke: "border", strokeWidth: 1.4, stage: 0 },
      { type: "rect", x: 186, y: 64, w: 112, h: 66, rx: 8, fill: "roseSoft", stroke: "rose", strokeWidth: 1.5, opacity: 0.55, stage: 1 },
      { type: "text", x: 242, y: 84, text: "Period T − 2", tone: "ink", size: 11.5, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 242, y: 102, text: "Both Discount", tone: "rose", size: 10, weight: "semibold", anchor: "middle", stage: 1 },
      { type: "text", x: 242, y: 118, text: "T−1 already lost", tone: "muted", size: 9, anchor: "middle", stage: 1 },

      // Period T-1 card
      { type: "rect", x: 326, y: 64, w: 112, h: 66, rx: 8, fill: "tint", stroke: "border", strokeWidth: 1.4, stage: 0 },
      { type: "rect", x: 326, y: 64, w: 112, h: 66, rx: 8, fill: "roseSoft", stroke: "rose", strokeWidth: 1.6, opacity: 0.7, stage: 1 },
      { type: "text", x: 382, y: 84, text: "Period T − 1", tone: "ink", size: 11.5, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 382, y: 102, text: "Both Discount", tone: "rose", size: 10, weight: "semibold", anchor: "middle", stage: 1 },
      { type: "text", x: 382, y: 118, text: "T is already lost", tone: "muted", size: 9, anchor: "middle", stage: 1 },

      // Period T (Final) card — Stage 0 immediate anchor!
      { type: "rect", x: 466, y: 64, w: 116, h: 66, rx: 8, fill: "roseSoft", stroke: "rose", strokeWidth: 2, stage: 0 },
      { type: "text", x: 524, y: 84, text: "Period T (Final)", tone: "rose", size: 11, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 524, y: 102, text: "Both Discount", tone: "rose", size: 10, weight: "semibold", anchor: "middle", stage: 0 },
      { type: "text", x: 524, y: 118, text: "No future punish", tone: "axis", size: 9, anchor: "middle", stage: 0 },

      // Stage 2: Synthesis Banner
      { type: "rect", x: 32, y: 152, w: 536, h: 30, rx: 6, fill: "tint", stroke: "rose", strokeWidth: 1.4, stage: 2 },
      {
        type: "text",
        x: 300,
        y: 171,
        text: "Known Final Period T ⇒ One-Shot (Discount, Discount) Repeats Every Period",
        tone: "ink",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 2,
      },
    ],
  };
}

/** 15. Class 8 (w7-f17): Winner's Curse Common-Value Estimate Distribution */
function buildWinnersCurseScene(): TikzSceneSpec {
  // Gaussian bell curve centered at xV = 236, sigma = 64, baseline y = 166, height = 92
  const xV = 236;
  const sigma = 64;
  const baseY = 166;
  const gaussY = (x: number) =>
    baseY - 92 * Math.exp(-0.5 * Math.pow((x - xV) / sigma, 2));

  const bellPath = sampleCurvePath(72, 400, 48, (x) => [x, gaussY(x)]);
  const fullFillPath = `${bellPath} L 400 ${baseY} L 72 ${baseY} Z`;
  const tailCurve = sampleCurvePath(322, 400, 20, (x) => [x, gaussY(x)]);
  const tailFillPath = `${tailCurve} L 400 ${baseY} L 322 ${baseY} Z`;

  return {
    id: "winners-curse",
    width: 560,
    height: 226,
    ariaLabel:
      "Bell curve of noisy private estimates around the true common value V showing why the highest winning estimate s max systematically overshoots V",
    primitives: [
      // Stage 0: Full bell-curve soft fill
      { type: "path", d: fullFillPath, fill: "blueSoft", opacity: 0.34, stage: 0 },
      // Stage 1: Rose upper-tail shading
      { type: "path", d: tailFillPath, fill: "roseSoft", opacity: 0.62, stage: 1 },

      // Stage 0: Baseline axis + Gaussian curve
      { type: "line", x1: 42, y1: baseY, x2: 432, y2: baseY, stroke: "axis", strokeWidth: 1.7, arrowEnd: "axis", stage: 0 },
      { type: "path", d: bellPath, fill: "none", stroke: "blue", strokeWidth: 2.3, stage: 0 },

      // Vertical dashed guide at True Value V
      { type: "line", x1: xV, y1: 42, x2: xV, y2: baseY, stroke: "blue", strokeWidth: 1.6, dash: "4 3", stage: 0 },
      { type: "text", x: xV, y: 30, text: "True Value V", tone: "blue", size: 11, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: xV, y: 184, text: "V", tone: "blue", size: 11, weight: "bold", family: "serif", italic: true, anchor: "middle", stage: 0 },
      { type: "text", x: 236, y: 210, text: "Bidders' Noisy Private Estimates s_i", tone: "axis", size: 10.5, weight: "medium", anchor: "middle", stage: 0 },

      // Sample losing bidder estimates scattered symmetrically around V
      { type: "circle", cx: 148, cy: baseY, r: 3.8, fill: "muted", stage: 0 },
      { type: "circle", cx: 194, cy: baseY, r: 3.8, fill: "muted", stage: 0 },
      { type: "circle", cx: 228, cy: baseY, r: 3.8, fill: "muted", stage: 0 },
      { type: "circle", cx: 278, cy: baseY, r: 3.8, fill: "muted", stage: 0 },
      { type: "text", x: 158, y: 184, text: "Lower signals", tone: "muted", size: 9.5, anchor: "middle", stage: 0 },

      // Stage 1: Winning highest estimate s_max + Overpayment Gap + Right Callout Card
      { type: "line", x1: 348, y1: 54, x2: 348, y2: baseY, stroke: "rose", strokeWidth: 1.6, dash: "4 3", stage: 1 },
      { type: "circle", cx: 348, cy: baseY, r: 7, fill: "roseSoft", stroke: "rose", strokeWidth: 1.6, stage: 1 },
      { type: "circle", cx: 348, cy: baseY, r: 3.8, fill: "rose", stage: 1 },
      { type: "text", x: 348, y: 184, text: "s_{max}", tone: "rose", size: 11, weight: "bold", family: "serif", italic: true, anchor: "middle", stage: 1 },

      // Double-headed gap arrow between V and s_max
      { type: "line", x1: 244, y1: 58, x2: 340, y2: 58, stroke: "rose", strokeWidth: 1.6, arrowStart: "rose", arrowEnd: "rose", stage: 1 },
      { type: "text", x: 356, y: 46, text: "Overpayment Gap", tone: "rose", size: 10.5, weight: "bold", anchor: "start", stage: 1 },

      // Right-hand structured takeaway card (clear of bell curve!)
      { type: "rect", x: 410, y: 68, w: 138, h: 86, rx: 8, fill: "tint", stroke: "rose", strokeWidth: 1.4, stage: 1 },
      { type: "text", x: 479, y: 88, text: "Winner's Curse", tone: "rose", size: 10.5, weight: "bold", anchor: "middle", stage: 1 },
      { type: "text", x: 479, y: 106, text: "Win ⇒ highest s_i", tone: "axis", size: 9.5, anchor: "middle", stage: 1 },
      { type: "text", x: 479, y: 122, text: "E[V | win] < s_{max}", tone: "ink", size: 9.5, weight: "semibold", family: "serif", italic: true, anchor: "middle", stage: 1 },
      { type: "text", x: 479, y: 140, text: "← Shade bid down", tone: "emerald", size: 9.5, weight: "bold", anchor: "middle", stage: 1 },
    ],
  };
}

/** 16. Class 10 (w9-f12): Rubinstein Shrinking-Pie Alternating Offers */
function buildRubinsteinShrinkingPieScene(): TikzSceneSpec {
  // Matches exact δ = 0.9 example from w9-f11 / w9-f12:
  // Round 1 bar width = 330 (x: 136..466); P1 share = 52.6% (174px), P2 share = 47.4% (156px)
  // Round 2 bar width = 297 (0.9 * 330), lost delay slice = 33px
  // Round 3 bar width = 267 (0.81 * 330), lost delay slice = 63px
  return {
    id: "rubinstein-shrinking-pie",
    width: 580,
    height: 220,
    ariaLabel:
      "Shrinking-pie alternating-offers timeline showing total surplus shrinking from 1 to delta to delta squared across rounds and converging to immediate Round 1 Rubinstein shares",
    primitives: [
      // Title
      {
        type: "text",
        x: 290,
        y: 22,
        text: "Shrinking Surplus Under Delay (δ = 0.9 Example)",
        tone: "ink",
        size: 11.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },

      // Row 1: Round 1 (Pie = 1.00)
      { type: "text", x: 16, y: 60, text: "Round 1 · P1", tone: "blue", size: 10.5, weight: "bold", anchor: "start", stage: 0 },
      { type: "rect", x: 136, y: 40, w: 330, h: 30, rx: 6, fill: "tint", stroke: "border", strokeWidth: 1.3, stage: 0 },
      // Stage 1: Stationary split inside Round 1
      { type: "rect", x: 136, y: 40, w: 174, h: 30, rx: 6, fill: "blueSoft", stroke: "blue", strokeWidth: 1.6, stage: 1 },
      { type: "rect", x: 310, y: 40, w: 156, h: 30, rx: 6, fill: "roseSoft", stroke: "rose", strokeWidth: 1.6, stage: 1 },
      { type: "text", x: 223, y: 59, text: "x₁ = 1/(1+δ) · 52.6%", tone: "blue", size: 10, weight: "bold", anchor: "middle", stage: 1 },
      { type: "text", x: 388, y: 59, text: "x₂ = δ/(1+δ) · 47.4%", tone: "rose", size: 10, weight: "bold", anchor: "middle", stage: 1 },
      { type: "text", x: 478, y: 59, text: "Pie = 1.00", tone: "emerald", size: 10, weight: "bold", family: "mono", anchor: "start", stage: 0 },

      // Row 2: Round 2 (Pie = δ = 0.90)
      { type: "text", x: 16, y: 104, text: "Round 2 · P2", tone: "rose", size: 10.5, weight: "semibold", anchor: "start", stage: 0 },
      { type: "rect", x: 136, y: 84, w: 297, h: 28, rx: 6, fill: "tint", stroke: "axis", strokeWidth: 1.3, stage: 0 },
      { type: "rect", x: 433, y: 84, w: 33, h: 28, rx: 4, fill: "roseSoft", stroke: "rose", strokeWidth: 1.1, dash: "3 2", opacity: 0.65, stage: 0 },
      { type: "text", x: 284, y: 102, text: "Remaining surplus if Round 1 rejected", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 478, y: 102, text: "Pie = δ (0.90)", tone: "axis", size: 9.5, family: "mono", anchor: "start", stage: 0 },

      // Row 3: Round 3 (Pie = δ² = 0.81)
      { type: "text", x: 16, y: 146, text: "Round 3 · P1", tone: "blue", size: 10.5, weight: "semibold", anchor: "start", stage: 0 },
      { type: "rect", x: 136, y: 126, w: 267, h: 28, rx: 6, fill: "tint", stroke: "muted", strokeWidth: 1.2, stage: 0 },
      { type: "rect", x: 403, y: 126, w: 63, h: 28, rx: 4, fill: "roseSoft", stroke: "rose", strokeWidth: 1.1, dash: "3 2", opacity: 0.72, stage: 0 },
      { type: "text", x: 269, y: 144, text: "Delay erodes total value (1 − δ² lost)", tone: "muted", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 434, y: 144, text: "Lost", tone: "rose", size: 9.5, weight: "semibold", anchor: "middle", stage: 0 },
      { type: "text", x: 478, y: 144, text: "Pie = δ² (0.81)", tone: "muted", size: 9.5, family: "mono", anchor: "start", stage: 0 },

      // Stage 1: Bottom synthesis bar
      { type: "rect", x: 28, y: 174, w: 524, h: 30, rx: 6, fill: "emeraldSoft", stroke: "emerald", strokeWidth: 1.4, opacity: 0.55, stage: 1 },
      {
        type: "text",
        x: 290,
        y: 193,
        text: "Immediate Round-1 Agreement · Higher Patience δ Increases Share",
        tone: "emerald",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
    ],
  };
}

/** 17. Class 10 (w9-f14): Fixed Pie vs. Expanding the Pie Frontier */
function buildExpandingPieFrontierScene(): TikzSceneSpec {
  // Origin (62, 204); x-axis -> 332; y-axis -> 30
  // Fixed-pie chord: (98, 66) to (286, 174) => midpoint (192, 120)
  // Bowed package frontier: Q 260 56 286 174 => midpoint at t=0.5: (226, 88)
  return {
    id: "expanding-pie-frontier",
    width: 530,
    height: 242,
    ariaLabel:
      "Bargaining payoff frontier contrasting a fixed-pie zero-sum diagonal against an expanded package-trade frontier where both parties gain",
    primitives: [
      // Stage 1: Value-creation crescent between fixed diagonal and bowed package frontier
      {
        type: "path",
        d: "M 98 66 Q 260 56 286 174 L 98 66 Z",
        fill: "emeraldSoft",
        opacity: 0.42,
        stage: 1,
      },

      // Stage 0: Axes
      { type: "line", x1: 62, y1: 204, x2: 332, y2: 204, stroke: "axis", strokeWidth: 1.7, arrowEnd: "axis", stage: 0 },
      { type: "line", x1: 62, y1: 204, x2: 62, y2: 30, stroke: "axis", strokeWidth: 1.7, arrowEnd: "axis", stage: 0 },
      { type: "text", x: 197, y: 228, text: "Party 1 Value u₁", tone: "blue", size: 10.5, weight: "semibold", anchor: "middle", stage: 0 },
      { type: "text", x: 62, y: 20, text: "Party 2 Value u₂", tone: "rose", size: 10.5, weight: "semibold", anchor: "middle", stage: 0 },

      // Stage 0: Fixed-pie zero-sum line + split point
      { type: "line", x1: 98, y1: 66, x2: 286, y2: 174, stroke: "rose", strokeWidth: 2.3, dash: "6 3", stage: 0 },
      { type: "circle", cx: 192, cy: 120, r: 4.5, fill: "rose", stage: 0 },
      { type: "text", x: 132, y: 158, text: "Fixed Pie", tone: "rose", size: 10.5, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 132, y: 173, text: "Price only (zero-sum)", tone: "muted", size: 9.5, anchor: "middle", stage: 0 },

      // Stage 1: Bowed-out package frontier + Win-Win arrow
      { type: "path", d: "M 98 66 Q 260 56 286 174", fill: "none", stroke: "emerald", strokeWidth: 2.8, stage: 1 },
      { type: "line", x1: 197, y1: 115, x2: 220, y2: 94, stroke: "emerald", strokeWidth: 1.9, arrowEnd: "emerald", stage: 1 },
      { type: "circle", cx: 226, cy: 88, r: 7.5, fill: "emeraldSoft", stroke: "emerald", strokeWidth: 1.6, stage: 1 },
      { type: "circle", cx: 226, cy: 88, r: 3.8, fill: "emerald", stage: 1 },
      { type: "text", x: 256, y: 54, text: "Expanded Frontier", tone: "emerald", size: 10.5, weight: "bold", anchor: "middle", stage: 1 },

      // Right-hand structured comparison cards (x: 348..516, completely clear of axes)
      { type: "rect", x: 348, y: 42, w: 168, h: 66, rx: 8, fill: "roseSoft", stroke: "rose", strokeWidth: 1.4, opacity: 0.45, stage: 0 },
      { type: "text", x: 432, y: 63, text: "1. Fixed-Pie Trap", tone: "rose", size: 10.5, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 432, y: 80, text: "Every $1 for Party 1", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 432, y: 95, text: "is −$1 for Party 2", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },

      { type: "rect", x: 348, y: 124, w: 168, h: 74, rx: 8, fill: "emeraldSoft", stroke: "emerald", strokeWidth: 1.5, opacity: 0.5, stage: 1 },
      { type: "text", x: 432, y: 145, text: "2. Package Trades", tone: "emerald", size: 10.5, weight: "bold", anchor: "middle", stage: 1 },
      { type: "text", x: 432, y: 162, text: "Trade timing, risk &", tone: "axis", size: 9.5, anchor: "middle", stage: 1 },
      { type: "text", x: 432, y: 177, text: "control → Both win!", tone: "emerald", size: 9.5, weight: "semibold", anchor: "middle", stage: 1 },
    ],
  };
}

/** 18. Class 11 (w10-f09): Adverse Selection vs. Moral Hazard Contracting Timeline */
function buildAsymmetricInfoTimelineScene(): TikzSceneSpec {
  return {
    id: "asymmetric-info-timeline",
    width: 600,
    height: 204,
    ariaLabel:
      "Contracting timeline contrasting Adverse Selection where hidden type occurs before contract signing against Moral Hazard where hidden action occurs after contract signing",
    primitives: [
      // Vertical Contract Signing Milestone Line
      { type: "line", x1: 258, y1: 28, x2: 258, y2: 192, stroke: "axis", strokeWidth: 1.8, dash: "5 4", stage: 0 },
      { type: "text", x: 258, y: 19, text: "CONTRACT SIGNED", tone: "ink", size: 10, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 132, y: 36, text: "BEFORE DEAL", tone: "muted", size: 9.5, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 428, y: 36, text: "AFTER DEAL", tone: "muted", size: 9.5, weight: "bold", anchor: "middle", stage: 0 },

      // Top Track: Adverse Selection (Pre-contract hidden type)
      { type: "rect", x: 14, y: 48, w: 224, h: 60, rx: 8, fill: "roseSoft", stroke: "rose", strokeWidth: 1.7, stage: 0 },
      { type: "text", x: 126, y: 69, text: "Adverse Selection", tone: "rose", size: 11, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 126, y: 86, text: "Hidden Type / Quality", tone: "ink", size: 10, weight: "semibold", anchor: "middle", stage: 0 },
      { type: "text", x: 126, y: 100, text: "High-risk types self-select in", tone: "muted", size: 9, anchor: "middle", stage: 0 },

      { type: "line", x1: 240, y1: 78, x2: 274, y2: 78, stroke: "rose", strokeWidth: 1.8, arrowEnd: "rose", stage: 0 },

      { type: "rect", x: 278, y: 48, w: 144, h: 60, rx: 8, fill: "tint", stroke: "border", strokeWidth: 1.3, stage: 0 },
      { type: "text", x: 350, y: 73, text: "Pool Unravels", tone: "ink", size: 10.5, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 350, y: 90, text: "Good types exit first", tone: "muted", size: 9.5, anchor: "middle", stage: 0 },

      { type: "line", x1: 424, y1: 78, x2: 440, y2: 78, stroke: "emerald", strokeWidth: 1.6, arrowEnd: "emerald", stage: 0 },

      { type: "rect", x: 444, y: 48, w: 142, h: 60, rx: 8, fill: "emeraldSoft", stroke: "emerald", strokeWidth: 1.4, opacity: 0.55, stage: 0 },
      { type: "text", x: 515, y: 72, text: "Fix Before Deal", tone: "emerald", size: 10, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 515, y: 90, text: "Signal · Screen · Audit", tone: "ink", size: 9.5, anchor: "middle", stage: 0 },

      // Bottom Track: Moral Hazard (Post-contract hidden action)
      { type: "rect", x: 14, y: 126, w: 224, h: 60, rx: 8, fill: "tint", stroke: "border", strokeWidth: 1.3, stage: 0 },
      { type: "text", x: 126, y: 147, text: "Moral Hazard", tone: "amber", size: 11, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 126, y: 164, text: "Symmetric Info at Signing", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 126, y: 178, text: "Incentive shift happens later", tone: "muted", size: 9, anchor: "middle", stage: 0 },

      { type: "line", x1: 240, y1: 156, x2: 274, y2: 156, stroke: "amber", strokeWidth: 1.8, arrowEnd: "amber", stage: 0 },

      { type: "rect", x: 278, y: 126, w: 144, h: 60, rx: 8, fill: "amberSoft", stroke: "amber", strokeWidth: 1.7, stage: 0 },
      { type: "text", x: 350, y: 149, text: "Hidden Action", tone: "amber", size: 10.5, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 350, y: 166, text: "Lower effort / riskier", tone: "ink", size: 9.5, anchor: "middle", stage: 0 },

      { type: "line", x1: 424, y1: 156, x2: 440, y2: 156, stroke: "emerald", strokeWidth: 1.6, arrowEnd: "emerald", stage: 0 },

      { type: "rect", x: 444, y: 126, w: 142, h: 60, rx: 8, fill: "emeraldSoft", stroke: "emerald", strokeWidth: 1.4, opacity: 0.55, stage: 0 },
      { type: "text", x: 515, y: 150, text: "Fix After Deal", tone: "emerald", size: 10, weight: "bold", anchor: "middle", stage: 0 },
      { type: "text", x: 515, y: 168, text: "Monitor · Output Pay", tone: "ink", size: 9.5, anchor: "middle", stage: 0 },
    ],
  };
}

/** 19. Class 12 (w11-f05): Three-Phase Strategic Architecture Map */
function buildThreePhaseArchitectureScene(): TikzSceneSpec {
  return {
    id: "three-phase-architecture",
    width: 600,
    height: 178,
    ariaLabel:
      "Three-phase strategic architecture flowing from Phase I Map the Game through Phase II Shape Behaviour to Phase III Design Deals and Information",
    primitives: [
      // Stage 0: Three Architectural Pillars
      { type: "rect", x: 14, y: 18, w: 170, h: 98, rx: 9, fill: "blueSoft", stroke: "blue", strokeWidth: 1.6, stage: 0 },
      { type: "text", x: 99, y: 38, text: "PHASE I · C2–C4", tone: "blue", size: 9.5, weight: "bold", family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 99, y: 58, text: "Map the Game", tone: "ink", size: 12, weight: "bold", family: "serif", anchor: "middle", stage: 0 },
      { type: "text", x: 99, y: 78, text: "Dominance · Trees", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 99, y: 94, text: "Cournot & Bertrand", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 99, y: 109, text: "Rules taken as given", tone: "blue", size: 9, italic: true, anchor: "middle", stage: 0 },

      { type: "line", x1: 186, y1: 67, x2: 210, y2: 67, stroke: "axis", strokeWidth: 1.8, arrowEnd: "axis", stage: 0 },

      { type: "rect", x: 215, y: 18, w: 170, h: 98, rx: 9, fill: "amberSoft", stroke: "amber", strokeWidth: 1.6, stage: 0 },
      { type: "text", x: 300, y: 38, text: "PHASE II · C5–C7", tone: "amber", size: 9.5, weight: "bold", family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 300, y: 58, text: "Shape Behaviour", tone: "ink", size: 12, weight: "bold", family: "serif", anchor: "middle", stage: 0 },
      { type: "text", x: 300, y: 78, text: "Mixing · Commitment", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 300, y: 94, text: "Repeated Play (δ)", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 300, y: 109, text: "Reshape expectations", tone: "amber", size: 9, italic: true, anchor: "middle", stage: 0 },

      { type: "line", x1: 387, y1: 67, x2: 411, y2: 67, stroke: "axis", strokeWidth: 1.8, arrowEnd: "axis", stage: 0 },

      { type: "rect", x: 416, y: 18, w: 170, h: 98, rx: 9, fill: "emeraldSoft", stroke: "emerald", strokeWidth: 1.6, stage: 0 },
      { type: "text", x: 501, y: 38, text: "PHASE III · C8–C11", tone: "emerald", size: 9.5, weight: "bold", family: "mono", anchor: "middle", stage: 0 },
      { type: "text", x: 501, y: 58, text: "Design Deals & Info", tone: "ink", size: 11.5, weight: "bold", family: "serif", anchor: "middle", stage: 0 },
      { type: "text", x: 501, y: 78, text: "Auctions · Bargaining", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 501, y: 94, text: "Signals & Screening", tone: "axis", size: 9.5, anchor: "middle", stage: 0 },
      { type: "text", x: 501, y: 109, text: "Engineer market rules", tone: "emerald", size: 9, italic: true, anchor: "middle", stage: 0 },

      // Stage 1: Executive progression bar
      { type: "rect", x: 24, y: 134, w: 552, h: 30, rx: 6, fill: "tint", stroke: "blue", strokeWidth: 1.4, stage: 1 },
      {
        type: "text",
        x: 300,
        y: 153,
        text: "Executive Arc: Diagnose Rules → Move Expectations → Engineer the Market",
        tone: "ink",
        size: 10.5,
        weight: "semibold",
        anchor: "middle",
        stage: 1,
      },
    ],
  };
}

export function getTikzDiagramScene(diagramId: TikzDiagramId): TikzSceneSpec {
  switch (diagramId) {
    case "decision-vs-game":
      return buildDecisionVsGameScene();
    case "matrix-vs-tree":
      return buildMatrixVsTreeScene();
    case "pd-pareto-space":
      return buildPdParetoSpaceScene();
    case "cournot-br":
      return buildCournotBrScene();
    case "mixed-indifference":
      return buildMixedIndifferenceScene();
    case "mixed-br-square":
      return buildMixedBrSquareScene();
    case "finite-unraveling":
      return buildFiniteUnravelingScene();
    case "grim-delta":
      return buildGrimDeltaScene();
    case "second-price-regions":
      return buildSecondPriceRegionsScene();
    case "first-price-shading":
      return buildFirstPriceShadingScene();
    case "winners-curse":
      return buildWinnersCurseScene();
    case "reserve-tradeoff":
      return buildReserveTradeoffScene();
    case "rubinstein-shrinking-pie":
      return buildRubinsteinShrinkingPieScene();
    case "expanding-pie-frontier":
      return buildExpandingPieFrontierScene();
    case "lemons-unraveling":
      return buildLemonsUnravelingScene();
    case "asymmetric-info-timeline":
      return buildAsymmetricInfoTimelineScene();
    case "spence-signaling":
      return buildSpenceSignalingScene();
    case "three-phase-architecture":
      return buildThreePhaseArchitectureScene();
    case "five-gate-tree":
      return buildFiveGateTreeScene();
    default:
      return getAppendixTikzDiagramScene(diagramId);
  }
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function fontStack(family?: "sans" | "serif" | "mono"): string {
  if (family === "serif") return "Georgia, Cambria, 'Times New Roman', serif";
  if (family === "mono") return "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace";
  return "'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
}

function fontWeightNumeric(weight?: "normal" | "medium" | "semibold" | "bold"): string {
  if (weight === "bold") return "700";
  if (weight === "semibold") return "600";
  if (weight === "medium") return "500";
  return "400";
}

/**
 * Pure SVG string serializer (light-paper hex palette, full final stage)
 * used exclusively by slideDeckPptxExporter for high-DPI canvas rasterization into PPTX.
 */
export function buildTikzDiagramSvg(diagramId: TikzDiagramId): {
  svg: string;
  w: number;
  h: number;
} {
  const scene = getTikzDiagramScene(diagramId);
  const arrowTones: TikzArrowTone[] = ["axis", "blue", "rose", "emerald", "amber", "muted"];

  const defs = arrowTones
    .map((tone) => {
      const hex = TIKZ_LIGHT_HEX[tone];
      return `<marker id="tikz-arr-${tone}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="${hex}"/></marker>`;
    })
    .join("");

  const body = orderTikzPrimitivesForOverlay(scene.primitives)
    .map((p) => {
      const opacityAttr = p.opacity !== undefined ? ` opacity="${p.opacity}"` : "";
      switch (p.type) {
        case "line": {
          const dashAttr = p.dash ? ` stroke-dasharray="${p.dash}"` : "";
          const mEnd = p.arrowEnd ? ` marker-end="url(#tikz-arr-${p.arrowEnd})"` : "";
          const mStart = p.arrowStart ? ` marker-start="url(#tikz-arr-${p.arrowStart})"` : "";
          return `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" stroke="${TIKZ_LIGHT_HEX[p.stroke]}" stroke-width="${p.strokeWidth ?? 1.6}" stroke-linecap="round"${dashAttr}${mStart}${mEnd}${opacityAttr}/>`;
        }
        case "path": {
          const fillHex = !p.fill || p.fill === "none" ? "none" : TIKZ_LIGHT_HEX[p.fill];
          const strokeAttr = p.stroke
            ? ` stroke="${TIKZ_LIGHT_HEX[p.stroke]}" stroke-width="${p.strokeWidth ?? 1.6}" stroke-linecap="round" stroke-linejoin="round"`
            : "";
          const dashAttr = p.dash ? ` stroke-dasharray="${p.dash}"` : "";
          const mEnd = p.arrowEnd ? ` marker-end="url(#tikz-arr-${p.arrowEnd})"` : "";
          const mStart = p.arrowStart ? ` marker-start="url(#tikz-arr-${p.arrowStart})"` : "";
          return `<path d="${p.d}" fill="${fillHex}"${strokeAttr}${dashAttr}${mStart}${mEnd}${opacityAttr}/>`;
        }
        case "rect": {
          const fillHex = !p.fill || p.fill === "none" ? "none" : TIKZ_LIGHT_HEX[p.fill];
          const strokeAttr =
            p.stroke && p.stroke !== "none"
              ? ` stroke="${TIKZ_LIGHT_HEX[p.stroke]}" stroke-width="${p.strokeWidth ?? 1.4}"`
              : "";
          const dashAttr = p.dash ? ` stroke-dasharray="${p.dash}"` : "";
          const rxAttr = p.rx ? ` rx="${p.rx}"` : "";
          return `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}"${rxAttr} fill="${fillHex}"${strokeAttr}${dashAttr}${opacityAttr}/>`;
        }
        case "circle": {
          const fillHex = !p.fill || p.fill === "none" ? "none" : TIKZ_LIGHT_HEX[p.fill];
          const strokeAttr =
            p.stroke && p.stroke !== "none"
              ? ` stroke="${TIKZ_LIGHT_HEX[p.stroke]}" stroke-width="${p.strokeWidth ?? 1.4}"`
              : "";
          return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" fill="${fillHex}"${strokeAttr}${opacityAttr}/>`;
        }
        case "polygon": {
          const fillHex = !p.fill || p.fill === "none" ? "none" : TIKZ_LIGHT_HEX[p.fill];
          const strokeAttr =
            p.stroke && p.stroke !== "none"
              ? ` stroke="${TIKZ_LIGHT_HEX[p.stroke]}" stroke-width="${p.strokeWidth ?? 1.4}"`
              : "";
          return `<polygon points="${p.points}" fill="${fillHex}"${strokeAttr}${opacityAttr}/>`;
        }
        case "text": {
          const italicAttr = p.italic ? ` font-style="italic"` : "";
          const baseSize = p.size ?? 11;
          const scriptSize = Number((baseSize * 0.74).toFixed(1));
          const laidOut = layoutTikzText(p, scene);
          let currentShift = 0;
          const inner = laidOut.lines
            .map((lineRuns, lineIdx) => {
              return lineRuns
                .map((run, runIdx) => {
                  const isLineStart = lineIdx > 0 && runIdx === 0;
                  const targetShift = run.script === "sub" ? 2.6 : run.script === "sup" ? -3.2 : 0;
                  const dy = Number(
                    ((isLineStart ? laidOut.lineHeight : 0) + targetShift - currentShift).toFixed(1)
                  );
                  currentShift = targetShift;
                  if (!isLineStart && !run.script && dy === 0) return escapeXml(run.text);
                  const xAttr = isLineStart ? ` x="${p.x}"` : "";
                  const dyAttr = dy !== 0 ? ` dy="${dy}"` : "";
                  const fsAttr = run.script ? ` font-size="${scriptSize}"` : "";
                  return `<tspan${xAttr}${dyAttr}${fsAttr}>${escapeXml(run.text)}</tspan>`;
                })
                .join("");
            })
            .join("");
          return `<text x="${p.x}" y="${p.y}" fill="${TIKZ_LIGHT_HEX[p.tone]}" font-family="${fontStack(p.family)}" font-size="${baseSize}" font-weight="${fontWeightNumeric(p.weight)}" text-anchor="${p.anchor ?? "start"}"${italicAttr}${opacityAttr}>${inner}</text>`;
        }
      }
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${scene.width}" height="${scene.height}" viewBox="0 0 ${scene.width} ${scene.height}" overflow="hidden"><defs>${defs}</defs><rect x="0" y="0" width="${scene.width}" height="${scene.height}" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>${body}</svg>`;

  return { svg, w: scene.width, h: scene.height };
}
