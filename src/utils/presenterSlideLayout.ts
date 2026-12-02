import type { BeamerContentBlock, BeamerGameTreeDecision, BeamerGameTreeTerminal } from "../data/curatedDecks/types";

/** Logical 16:9 widescreen slide canvas dimensions (standard PowerPoint/Beamer 16:9 scale) */
export const PRESENTER_SLIDE_WIDTH = 960;
export const PRESENTER_SLIDE_HEIGHT = 540;

/** Preset presenter text-scale multipliers controlled by A- / A+ toolbar buttons */
export const PRESENTER_TEXT_SCALES = [0.88, 1.0, 1.12, 1.25] as const;
export const DEFAULT_PRESENTER_TEXT_SCALE_INDEX = 1;
export const PRESENTER_TEXT_SCALE_STORAGE_KEY = "sgt_presenter_text_scale_idx";

export type PresenterSplitRatio = "58-42" | "55-45" | "50-50";

export type PresenterLayoutSegment =
  | { kind: "full"; blocks: BeamerContentBlock[] }
  | {
      kind: "split";
      leftBlocks: BeamerContentBlock[];
      rightBlocks: BeamerContentBlock[];
      ratio: PresenterSplitRatio;
    };

export interface PresenterSlideLayoutPlan {
  segments: PresenterLayoutSegment[];
  footerBlocks: BeamerContentBlock[];
  hasAutoSplit: boolean;
}

/** Identifies self-contained visual/diagram/matrix blocks suited for side-by-side preview placement */
export function isVisualSlideBlock(block: BeamerContentBlock): boolean {
  return (
    block.kind === "tikz-diagram" ||
    block.kind === "game-tree" ||
    block.kind === "zopa-diagram" ||
    block.kind === "nash-bargaining-diagram" ||
    block.kind === "matrix"
  );
}

function isFooterAnchorBlock(block: BeamerContentBlock): boolean {
  return block.kind === "callout-line" || block.kind === "footnote";
}

function countTreeLeaves(node: BeamerGameTreeDecision | BeamerGameTreeTerminal): number {
  if (node.kind === "terminal") return 1;
  return countTreeLeaves(node.branches[0].child) + countTreeLeaves(node.branches[1].child);
}

function chooseSplitRatio(
  leftBlocks: BeamerContentBlock[],
  visualBlock: BeamerContentBlock,
  preferBalancedSplit = false
): PresenterSplitRatio {
  if (preferBalancedSplit) {
    return "50-50";
  }
  if (visualBlock.kind === "matrix" && visualBlock.colHeaders.length >= 3) {
    return "50-50";
  }
  if (visualBlock.kind === "game-tree" && countTreeLeaves(visualBlock.root) >= 5) {
    return "50-50";
  }
  if (leftBlocks.some((b) => b.kind === "table")) {
    return "55-45";
  }
  if (visualBlock.kind === "matrix" || visualBlock.kind === "game-tree") {
    return "55-45";
  }
  return "58-42";
}

/**
 * Pure presentation layout planner for 16:9 widescreen slides.
 * - Keeps trailing `callout-line` / `footnote` blocks anchored across the full bottom width.
 * - Preserves authored `columns` blocks at full width in their natural pedagogical order.
 * - Automatically converts contiguous vertical stacks containing 1 visual block + 1 or more
 *   narrative/table/math blocks into a balanced horizontal side-by-side split (text left,
 *   compact zoomable preview right).
 */
export function planPresenterSlideLayout(
  blocks: BeamerContentBlock[],
  options?: { preferBalancedSplit?: boolean }
): PresenterSlideLayoutPlan {
  const preferBalancedSplit = options?.preferBalancedSplit ?? false;
  if (blocks.length <= 1) {
    return {
      segments: blocks.length ? [{ kind: "full", blocks }] : [],
      footerBlocks: [],
      hasAutoSplit: false,
    };
  }

  // Peel trailing footer anchors (callout-line / footnote)
  let bodyEnd = blocks.length;
  while (bodyEnd > 0 && isFooterAnchorBlock(blocks[bodyEnd - 1])) {
    bodyEnd -= 1;
  }

  const bodyBlocks = blocks.slice(0, bodyEnd);
  const footerBlocks = blocks.slice(bodyEnd);

  if (bodyBlocks.length === 0) {
    return {
      segments: [{ kind: "full", blocks: footerBlocks }],
      footerBlocks: [],
      hasAutoSplit: false,
    };
  }

  const segments: PresenterLayoutSegment[] = [];
  let hasAutoSplit = false;
  let chunk: BeamerContentBlock[] = [];

  const flushChunk = () => {
    if (chunk.length === 0) return;
    const visualBlocks = chunk.filter(isVisualSlideBlock);
    const nonVisualBlocks = chunk.filter((b) => !isVisualSlideBlock(b));

    if (visualBlocks.length === 1 && nonVisualBlocks.length >= 1) {
      segments.push({
        kind: "split",
        leftBlocks: nonVisualBlocks,
        rightBlocks: visualBlocks,
        ratio: chooseSplitRatio(nonVisualBlocks, visualBlocks[0], preferBalancedSplit),
      });
      hasAutoSplit = true;
    } else {
      segments.push({ kind: "full", blocks: chunk });
    }
    chunk = [];
  };

  for (const block of bodyBlocks) {
    if (block.kind === "columns") {
      flushChunk();
      segments.push({ kind: "full", blocks: [block] });
    } else {
      chunk.push(block);
    }
  }
  flushChunk();

  return { segments, footerBlocks, hasAutoSplit };
}

export function getSplitGridClasses(ratio: PresenterSplitRatio): {
  left: string;
  right: string;
} {
  switch (ratio) {
    case "50-50":
      return { left: "col-span-6", right: "col-span-6" };
    case "55-45":
      return { left: "col-span-7", right: "col-span-5" };
    case "58-42":
    default:
      return { left: "col-span-7", right: "col-span-5" };
  }
}
