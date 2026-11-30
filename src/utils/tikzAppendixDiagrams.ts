import type { TikzPrimitive, TikzSceneSpec } from "./tikzSlideDiagrams";

export type AppendixTikzDiagramId =
  | "app-timing-diagnostic"
  | "app-dominance-comparison"
  | "app-subgame-boxes"
  | "app-capacity-br-flow"
  | "app-rps-cycle"
  | "app-sunk-cost-shift"
  | "app-grim-vs-tft"
  | "app-vickrey-dominance"
  | "app-multi-unit-clearing"
  | "app-rubinstein-patience"
  | "app-continuous-lemons"
  | "app-patience-unifier";

// ---------------------------------------------------------------------------
// 1. Class 1 Appendix (w0-app-2): Simultaneous vs Sequential Timing Diagnostic
// ---------------------------------------------------------------------------
function buildAppTimingDiagnosticScene(): TikzSceneSpec {
  return {
    id: "app-timing-diagnostic",
    width: 580,
    height: 214,
    ariaLabel:
      "Decision flowchart distinguishing simultaneous normal-form games from sequential extensive-form games and strategic commitment based on information flow rather than wall-clock timestamps",
    primitives: [
      // Left diagnostic gate box
      {
        type: "rect",
        x: 14,
        y: 66,
        w: 144,
        h: 74,
        rx: 8,
        fill: "tint",
        stroke: "axis",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 86,
        y: 89,
        text: "Information Test",
        tone: "muted",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 86,
        y: 108,
        text: "Observe rival's",
        tone: "ink",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 86,
        y: 124,
        text: "move first?",
        tone: "ink",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },

      // Upper path: NO -> Simultaneous
      {
        type: "path",
        d: "M 158 88 L 178 88 L 178 52 L 204 52",
        stroke: "blue",
        strokeWidth: 1.8,
        fill: "none",
        arrowEnd: "blue",
        stage: 0,
      },
      {
        type: "text",
        x: 184,
        y: 44,
        text: "NO",
        tone: "blue",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "rect",
        x: 208,
        y: 16,
        w: 166,
        h: 72,
        rx: 8,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 291,
        y: 38,
        text: "Simultaneous Game",
        tone: "blue",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 291,
        y: 56,
        text: "Use Payoff Matrix",
        tone: "ink",
        size: 10,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 291,
        y: 72,
        text: "(even if clock times differ)",
        tone: "muted",
        size: 9,
        anchor: "middle",
        stage: 0,
      },

      // Top-right principle callout
      {
        type: "rect",
        x: 396,
        y: 16,
        w: 170,
        h: 72,
        rx: 8,
        fill: "paper",
        stroke: "border",
        strokeWidth: 1.3,
        dash: "4 3",
        stage: 0,
      },
      {
        type: "text",
        x: 481,
        y: 38,
        text: "Key Timing Rule",
        tone: "ink",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 481,
        y: 56,
        text: "Timing = information flow,",
        tone: "muted",
        size: 9.5,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 481,
        y: 72,
        text: "not wall-clock order.",
        tone: "muted",
        size: 9.5,
        anchor: "middle",
        stage: 0,
      },

      // Lower path: YES -> Sequential
      {
        type: "path",
        d: "M 158 118 L 178 118 L 178 154 L 204 154",
        stroke: "emerald",
        strokeWidth: 1.8,
        fill: "none",
        arrowEnd: "emerald",
        stage: 0,
      },
      {
        type: "text",
        x: 184,
        y: 168,
        text: "YES",
        tone: "emerald",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "rect",
        x: 208,
        y: 118,
        w: 148,
        h: 72,
        rx: 8,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 282,
        y: 140,
        text: "Sequential Game",
        tone: "emerald",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 282,
        y: 158,
        text: "Use Game Tree",
        tone: "ink",
        size: 10,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 282,
        y: 174,
        text: "Solve backward (SPE)",
        tone: "muted",
        size: 9,
        anchor: "middle",
        stage: 0,
      },

      // Sequential -> Commitment arrow
      {
        type: "line",
        x1: 356,
        y1: 154,
        x2: 392,
        y2: 154,
        stroke: "amber",
        strokeWidth: 1.8,
        arrowEnd: "amber",
        stage: 0,
      },
      {
        type: "text",
        x: 374,
        y: 145,
        text: "Locked?",
        tone: "amber",
        size: 8.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "rect",
        x: 396,
        y: 118,
        w: 170,
        h: 72,
        rx: 8,
        fill: "amberSoft",
        stroke: "amber",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 481,
        y: 140,
        text: "Commitment Move",
        tone: "amber",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 481,
        y: 158,
        text: "Visible & irreversible",
        tone: "ink",
        size: 10,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 481,
        y: 174,
        text: "Check credibility (C3, C6)",
        tone: "muted",
        size: 9,
        anchor: "middle",
        stage: 0,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// 2. Class 2 Appendix (w1-app-1): Strict vs Weak vs No Dominance
// ---------------------------------------------------------------------------
function buildAppDominanceComparisonScene(): TikzSceneSpec {
  const panels = [
    {
      x: 14,
      title: "Strict Dominance",
      tone: "emerald" as const,
      aL: 64,
      aR: 54,
      bL: 118,
      bR: 110,
      foot: "A > B for every rival choice",
      tie: false,
      cross: false,
    },
    {
      x: 202,
      title: "Weak Dominance",
      tone: "blue" as const,
      aL: 86,
      aR: 54,
      bL: 86,
      bR: 118,
      foot: "A ≥ B; strictly better once",
      tie: true,
      cross: false,
    },
    {
      x: 390,
      title: "No Dominance",
      tone: "rose" as const,
      aL: 52,
      aR: 120,
      bL: 114,
      bR: 62,
      foot: "Lines cross: neither dominates",
      tie: false,
      cross: true,
    },
  ];

  const primitives: TikzPrimitive[] = [];

  for (const p of panels) {
    const xL = p.x + 36;
    const xR = p.x + 140;
    const baseY = 142;

    // Panel card
    primitives.push({
      type: "rect",
      x: p.x,
      y: 12,
      w: 176,
      h: 172,
      rx: 8,
      fill: "tint",
      stroke: "border",
      strokeWidth: 1.2,
      stage: 0,
    });
    // Panel title
    primitives.push({
      type: "text",
      x: p.x + 88,
      y: 30,
      text: p.title,
      tone: p.tone,
      size: 10.5,
      weight: "bold",
      anchor: "middle",
      stage: 0,
    });
    // Baseline axis
    primitives.push({
      type: "line",
      x1: p.x + 18,
      y1: baseY,
      x2: p.x + 158,
      y2: baseY,
      stroke: "axis",
      strokeWidth: 1.2,
      stage: 0,
    });
    // Vertical dotted guides for Rival L and R
    primitives.push(
      {
        type: "line",
        x1: xL,
        y1: 44,
        x2: xL,
        y2: baseY,
        stroke: "border",
        strokeWidth: 1,
        dash: "3 3",
        stage: 0,
      },
      {
        type: "line",
        x1: xR,
        y1: 44,
        x2: xR,
        y2: baseY,
        stroke: "border",
        strokeWidth: 1,
        dash: "3 3",
        stage: 0,
      }
    );
    // Axis tick labels
    primitives.push(
      {
        type: "text",
        x: xL,
        y: 156,
        text: "Rival L",
        tone: "muted",
        size: 9,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: xR,
        y: 156,
        text: "Rival R",
        tone: "muted",
        size: 9,
        anchor: "middle",
        stage: 0,
      }
    );
    // Strategy A (blue) & Strategy B (rose) lines
    primitives.push(
      {
        type: "line",
        x1: xL,
        y1: p.aL,
        x2: xR,
        y2: p.aR,
        stroke: "blue",
        strokeWidth: 2.3,
        stage: 0,
      },
      {
        type: "line",
        x1: xL,
        y1: p.bL,
        x2: xR,
        y2: p.bR,
        stroke: "rose",
        strokeWidth: 2.3,
        stage: 0,
      },
      {
        type: "circle",
        cx: xL,
        cy: p.aL,
        r: 3.6,
        fill: "blue",
        stroke: "paper",
        strokeWidth: 1,
        stage: 0,
      },
      {
        type: "circle",
        cx: xR,
        cy: p.aR,
        r: 3.6,
        fill: "blue",
        stroke: "paper",
        strokeWidth: 1,
        stage: 0,
      },
      {
        type: "circle",
        cx: xL,
        cy: p.bL,
        r: 3.6,
        fill: "rose",
        stroke: "paper",
        strokeWidth: 1,
        stage: 0,
      },
      {
        type: "circle",
        cx: xR,
        cy: p.bR,
        r: 3.6,
        fill: "rose",
        stroke: "paper",
        strokeWidth: 1,
        stage: 0,
      }
    );
    // Line labels A and B on the right side
    primitives.push(
      {
        type: "text",
        x: xR + 9,
        y: p.aR + 4,
        text: "A",
        tone: "blue",
        size: 10,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: xR + 9,
        y: p.bR + 4,
        text: "B",
        tone: "rose",
        size: 10,
        weight: "bold",
        anchor: "start",
        stage: 0,
      }
    );
    if (p.tie) {
      primitives.push({
        type: "text",
        x: xL - 8,
        y: p.aL + 3,
        text: "tie",
        tone: "muted",
        size: 8.5,
        weight: "semibold",
        anchor: "end",
        stage: 0,
      });
    }
    if (p.cross) {
      primitives.push({
        type: "circle",
        cx: xL,
        cy: p.aL,
        r: 6.5,
        fill: "none",
        stroke: "amber",
        strokeWidth: 1.6,
        stage: 1,
      });
    }
    // Footer text inside card
    primitives.push({
      type: "text",
      x: p.x + 88,
      y: 174,
      text: p.foot,
      tone: "ink",
      size: 9,
      weight: "medium",
      anchor: "middle",
      stage: 0,
    });
  }

  // Stage 1 bottom warning bar
  primitives.push(
    {
      type: "rect",
      x: 14,
      y: 194,
      w: 552,
      h: 26,
      rx: 6,
      fill: "roseSoft",
      stroke: "rose",
      strokeWidth: 1.3,
      stage: 1,
    },
    {
      type: "text",
      x: 290,
      y: 211,
      text: "Trap: One peak payoff (circled in Panel 3) is NOT dominance — check every column.",
      tone: "rose",
      size: 9.5,
      weight: "semibold",
      anchor: "middle",
      stage: 1,
    }
  );

  return {
    id: "app-dominance-comparison",
    width: 580,
    height: 230,
    ariaLabel:
      "Three side-by-side payoff comparison plots illustrating strict dominance, weak dominance, and no dominance when strategy payoff lines cross",
    primitives,
  };
}

// ---------------------------------------------------------------------------
// 3. Class 3 Appendix (w2-app-1): Formal Subgame Bounding Boxes
// ---------------------------------------------------------------------------
function buildAppSubgameBoxesScene(): TikzSceneSpec {
  return {
    id: "app-subgame-boxes",
    width: 560,
    height: 236,
    ariaLabel:
      "Sequential entry game tree showing dashed bounding boxes around Subgame 1 (the entire game starting at Entrant) and Subgame 2 (the proper subgame starting at Incumbent)",
    primitives: [
      // Outer dashed box: Subgame 1 (entire game)
      {
        type: "rect",
        x: 14,
        y: 12,
        w: 532,
        h: 178,
        rx: 10,
        fill: "tint",
        stroke: "blue",
        strokeWidth: 1.5,
        dash: "6 4",
        stage: 0,
      },
      {
        type: "text",
        x: 28,
        y: 30,
        text: "Subgame 1: Entire Game (starts at root E)",
        tone: "blue",
        size: 10.5,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },

      // Inner dashed box: Subgame 2 (proper subgame)
      {
        type: "rect",
        x: 222,
        y: 88,
        w: 310,
        h: 92,
        rx: 8,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "5 3",
        opacity: 0.45,
        stage: 0,
      },
      {
        type: "rect",
        x: 222,
        y: 88,
        w: 310,
        h: 92,
        rx: 8,
        fill: "none",
        stroke: "emerald",
        strokeWidth: 1.6,
        dash: "5 3",
        stage: 0,
      },
      {
        type: "text",
        x: 520,
        y: 104,
        text: "Subgame 2: Proper Subgame (starts at I)",
        tone: "emerald",
        size: 9.8,
        weight: "bold",
        anchor: "end",
        stage: 0,
      },

      // Tree edges
      // E -> Stay Out
      {
        type: "line",
        x1: 92,
        y1: 104,
        x2: 242,
        y2: 58,
        stroke: "axis",
        strokeWidth: 1.8,
        stage: 0,
      },
      {
        type: "text",
        x: 158,
        y: 66,
        text: "Stay Out",
        tone: "ink",
        size: 10,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // E -> Enter (to I)
      {
        type: "line",
        x1: 92,
        y1: 116,
        x2: 244,
        y2: 140,
        stroke: "blue",
        strokeWidth: 2,
        stage: 0,
      },
      {
        type: "text",
        x: 158,
        y: 146,
        text: "Enter",
        tone: "blue",
        size: 10,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // I -> Accommodate
      {
        type: "line",
        x1: 274,
        y1: 136,
        x2: 438,
        y2: 120,
        stroke: "emerald",
        strokeWidth: 2,
        stage: 0,
      },
      {
        type: "text",
        x: 356,
        y: 118,
        text: "Accommodate",
        tone: "emerald",
        size: 9.5,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // I -> Fight
      {
        type: "line",
        x1: 274,
        y1: 144,
        x2: 438,
        y2: 162,
        stroke: "rose",
        strokeWidth: 1.8,
        stage: 0,
      },
      {
        type: "text",
        x: 356,
        y: 168,
        text: "Fight",
        tone: "rose",
        size: 9.5,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },

      // Decision nodes
      {
        type: "circle",
        cx: 78,
        cy: 110,
        r: 15,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.8,
        stage: 0,
      },
      {
        type: "text",
        x: 78,
        y: 114,
        text: "E",
        tone: "blue",
        size: 12,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "circle",
        cx: 259,
        cy: 140,
        r: 15,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.8,
        stage: 0,
      },
      {
        type: "text",
        x: 259,
        y: 144,
        text: "I",
        tone: "rose",
        size: 12,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },

      // Terminal payoffs
      {
        type: "text",
        x: 252,
        y: 62,
        text: "(0, 2)",
        tone: "ink",
        size: 11,
        weight: "bold",
        family: "mono",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 448,
        y: 124,
        text: "(2, 1)",
        tone: "emerald",
        size: 11,
        weight: "bold",
        family: "mono",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 448,
        y: 166,
        text: "(-1, -1)",
        tone: "rose",
        size: 11,
        weight: "bold",
        family: "mono",
        anchor: "start",
        stage: 0,
      },

      // Bottom rule banner
      {
        type: "rect",
        x: 14,
        y: 198,
        w: 532,
        h: 26,
        rx: 6,
        fill: "paper",
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 280,
        y: 215,
        text: "Valid subgame = decision node + all successors, never splitting an information set.",
        tone: "muted",
        size: 9.5,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// 4. Class 4 Appendix (w3-app-5): Best-Response Arrow Flow (Capacity Game)
// ---------------------------------------------------------------------------
function buildAppCapacityBrFlowScene(): TikzSceneSpec {
  return {
    id: "app-capacity-br-flow",
    width: 550,
    height: 234,
    ariaLabel:
      "Best-response arrow diagram for the capacity game showing Row and Column best-response arrows all pointing into the unique pure Nash equilibrium (High, High) with payoffs (2, 2)",
    primitives: [
      // Column headers
      {
        type: "text",
        x: 142,
        y: 24,
        text: "Col: High",
        tone: "rose",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 282,
        y: 24,
        text: "Col: Low",
        tone: "rose",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      // Row headers
      {
        type: "text",
        x: 84,
        y: 68,
        text: "Row: High",
        tone: "blue",
        size: 10.5,
        weight: "bold",
        anchor: "end",
        stage: 0,
      },
      {
        type: "text",
        x: 84,
        y: 162,
        text: "Row: Low",
        tone: "blue",
        size: 10.5,
        weight: "bold",
        anchor: "end",
        stage: 0,
      },

      // Four payoff cells:
      // Top-left (High, High): (2, 2)
      {
        type: "rect",
        x: 96,
        y: 36,
        w: 92,
        h: 54,
        rx: 7,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.4,
        stage: 0,
      },
      {
        type: "rect",
        x: 96,
        y: 36,
        w: 92,
        h: 54,
        rx: 7,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 2.2,
        stage: 1,
      },
      {
        type: "text",
        x: 142,
        y: 67,
        text: "(2, 2)",
        tone: "ink",
        size: 13,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },

      // Top-right (High, Low): (5, 1)
      {
        type: "rect",
        x: 236,
        y: 36,
        w: 92,
        h: 54,
        rx: 7,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.4,
        stage: 0,
      },
      {
        type: "text",
        x: 282,
        y: 67,
        text: "(5, 1)",
        tone: "ink",
        size: 13,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },

      // Bottom-left (Low, High): (1, 5)
      {
        type: "rect",
        x: 96,
        y: 130,
        w: 92,
        h: 54,
        rx: 7,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.4,
        stage: 0,
      },
      {
        type: "text",
        x: 142,
        y: 161,
        text: "(1, 5)",
        tone: "ink",
        size: 13,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },

      // Bottom-right (Low, Low): (4, 4)
      {
        type: "rect",
        x: 236,
        y: 130,
        w: 92,
        h: 54,
        rx: 7,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.4,
        stage: 0,
      },
      {
        type: "text",
        x: 282,
        y: 161,
        text: "(4, 4)",
        tone: "ink",
        size: 13,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },

      // Vertical BLUE arrows (Row BR: Low -> High)
      {
        type: "line",
        x1: 126,
        y1: 126,
        x2: 126,
        y2: 94,
        stroke: "blue",
        strokeWidth: 2,
        arrowEnd: "blue",
        stage: 0,
      },
      {
        type: "text",
        x: 136,
        y: 114,
        text: "2 > 1",
        tone: "blue",
        size: 9.5,
        weight: "bold",
        family: "mono",
        anchor: "start",
        stage: 0,
      },
      {
        type: "line",
        x1: 266,
        y1: 126,
        x2: 266,
        y2: 94,
        stroke: "blue",
        strokeWidth: 2,
        arrowEnd: "blue",
        stage: 0,
      },
      {
        type: "text",
        x: 276,
        y: 114,
        text: "5 > 4",
        tone: "blue",
        size: 9.5,
        weight: "bold",
        family: "mono",
        anchor: "start",
        stage: 0,
      },

      // Horizontal ROSE arrows (Col BR: Low -> High)
      {
        type: "line",
        x1: 232,
        y1: 68,
        x2: 192,
        y2: 68,
        stroke: "rose",
        strokeWidth: 2,
        arrowEnd: "rose",
        stage: 0,
      },
      {
        type: "text",
        x: 212,
        y: 56,
        text: "2 > 1",
        tone: "rose",
        size: 9.5,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "line",
        x1: 232,
        y1: 162,
        x2: 192,
        y2: 162,
        stroke: "rose",
        strokeWidth: 2,
        arrowEnd: "rose",
        stage: 0,
      },
      {
        type: "text",
        x: 212,
        y: 150,
        text: "5 > 4",
        tone: "rose",
        size: 9.5,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },

      // Right-hand summary card
      {
        type: "rect",
        x: 352,
        y: 36,
        w: 184,
        h: 148,
        rx: 8,
        fill: "paper",
        stroke: "border",
        strokeWidth: 1.3,
        stage: 0,
      },
      {
        type: "text",
        x: 366,
        y: 56,
        text: "Arrow Direction Key",
        tone: "ink",
        size: 10.5,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 366,
        y: 76,
        text: "Blue ↑ : Row prefers High",
        tone: "blue",
        size: 9.5,
        weight: "semibold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 366,
        y: 94,
        text: "Rose ← : Col prefers High",
        tone: "rose",
        size: 9.5,
        weight: "semibold",
        anchor: "start",
        stage: 0,
      },
      // Stage 1 verdict sub-box
      {
        type: "rect",
        x: 364,
        y: 110,
        w: 160,
        h: 62,
        rx: 6,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.4,
        stage: 1,
      },
      {
        type: "text",
        x: 444,
        y: 129,
        text: "Unique Nash Eq.",
        tone: "emerald",
        size: 10,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 444,
        y: 146,
        text: "(High, High) = (2, 2)",
        tone: "ink",
        size: 10,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 1,
      },
      {
        type: "text",
        x: 444,
        y: 162,
        text: "No outgoing arrows",
        tone: "muted",
        size: 9,
        anchor: "middle",
        stage: 1,
      },

      // Bottom footer note
      {
        type: "text",
        x: 275,
        y: 214,
        text: "All arrows flow into (High, High): both players strictly prefer High.",
        tone: "muted",
        size: 9.6,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// 5. Class 5 Appendix (w4-app-1): Rock-Paper-Scissors Cyclic Best Response
// ---------------------------------------------------------------------------
function buildAppRpsCycleScene(): TikzSceneSpec {
  return {
    id: "app-rps-cycle",
    width: 540,
    height: 230,
    ariaLabel:
      "Rock-Paper-Scissors cyclic best-response triangle showing why no pure Nash equilibrium exists and why equal 1/3 mixing yields expected payoff zero for every action",
    primitives: [
      // Left panel container
      {
        type: "rect",
        x: 14,
        y: 14,
        w: 288,
        h: 202,
        rx: 8,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      // Cyclic arrows between the 3 pure actions
      // Rock (top) -> Scissors (bottom-right)
      {
        type: "line",
        x1: 186,
        y1: 64,
        x2: 228,
        y2: 148,
        stroke: "blue",
        strokeWidth: 2,
        arrowEnd: "blue",
        stage: 0,
      },
      {
        type: "text",
        x: 228,
        y: 100,
        text: "beats",
        tone: "blue",
        size: 9.5,
        weight: "semibold",
        anchor: "start",
        stage: 0,
      },
      // Scissors (bottom-right) -> Paper (bottom-left)
      {
        type: "line",
        x1: 194,
        y1: 170,
        x2: 124,
        y2: 170,
        stroke: "rose",
        strokeWidth: 2,
        arrowEnd: "rose",
        stage: 0,
      },
      {
        type: "text",
        x: 158,
        y: 190,
        text: "beats",
        tone: "rose",
        size: 9.5,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // Paper (bottom-left) -> Rock (top)
      {
        type: "line",
        x1: 88,
        y1: 148,
        x2: 130,
        y2: 64,
        stroke: "emerald",
        strokeWidth: 2,
        arrowEnd: "emerald",
        stage: 0,
      },
      {
        type: "text",
        x: 88,
        y: 100,
        text: "beats",
        tone: "emerald",
        size: 9.5,
        weight: "semibold",
        anchor: "end",
        stage: 0,
      },

      // Center badge
      {
        type: "text",
        x: 158,
        y: 128,
        text: "Pure Cycle",
        tone: "muted",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 158,
        y: 142,
        text: "(No Pure NE)",
        tone: "muted",
        size: 9,
        anchor: "middle",
        stage: 0,
      },

      // 3 Action Nodes
      // Top: Rock
      {
        type: "rect",
        x: 118,
        y: 28,
        w: 80,
        h: 32,
        rx: 16,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 158,
        y: 48,
        text: "Rock",
        tone: "blue",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      // Bottom-right: Scissors
      {
        type: "rect",
        x: 198,
        y: 152,
        w: 90,
        h: 32,
        rx: 16,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 243,
        y: 172,
        text: "Scissors",
        tone: "rose",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      // Bottom-left: Paper
      {
        type: "rect",
        x: 30,
        y: 152,
        w: 88,
        h: 32,
        rx: 16,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 74,
        y: 172,
        text: "Paper",
        tone: "emerald",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },

      // Right card: Symmetric Mixed Equilibrium
      {
        type: "rect",
        x: 318,
        y: 14,
        w: 208,
        h: 202,
        rx: 8,
        fill: "paper",
        stroke: "border",
        strokeWidth: 1.3,
        stage: 0,
      },
      {
        type: "text",
        x: 422,
        y: 36,
        text: "Symmetric Mixed NE",
        tone: "ink",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      // Three equal 1/3 bars
      {
        type: "text",
        x: 334,
        y: 66,
        text: "Rock",
        tone: "blue",
        size: 9.8,
        weight: "semibold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "rect",
        x: 394,
        y: 55,
        w: 74,
        h: 15,
        rx: 3,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 476,
        y: 66,
        text: "1/3",
        tone: "ink",
        size: 9.5,
        weight: "bold",
        family: "mono",
        anchor: "start",
        stage: 0,
      },

      {
        type: "text",
        x: 334,
        y: 92,
        text: "Paper",
        tone: "emerald",
        size: 9.8,
        weight: "semibold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "rect",
        x: 394,
        y: 81,
        w: 74,
        h: 15,
        rx: 3,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 476,
        y: 92,
        text: "1/3",
        tone: "ink",
        size: 9.5,
        weight: "bold",
        family: "mono",
        anchor: "start",
        stage: 0,
      },

      {
        type: "text",
        x: 334,
        y: 118,
        text: "Scissors",
        tone: "rose",
        size: 9.8,
        weight: "semibold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "rect",
        x: 394,
        y: 107,
        w: 74,
        h: 15,
        rx: 3,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 476,
        y: 118,
        text: "1/3",
        tone: "ink",
        size: 9.5,
        weight: "bold",
        family: "mono",
        anchor: "start",
        stage: 0,
      },

      // Indifference verdict inside right card
      {
        type: "rect",
        x: 332,
        y: 138,
        w: 180,
        h: 64,
        rx: 6,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 422,
        y: 158,
        text: "E[R] = E[P] = E[S] = 0",
        tone: "ink",
        size: 10.5,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 422,
        y: 176,
        text: "All pure actions tie →",
        tone: "muted",
        size: 9.2,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 422,
        y: 191,
        text: "player is willing to mix",
        tone: "muted",
        size: 9.2,
        anchor: "middle",
        stage: 0,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// 6. Class 6 Appendix (w5-app-3): Why a Common Sunk Cost Cancels Out
// ---------------------------------------------------------------------------
function buildAppSunkCostShiftScene(): TikzSceneSpec {
  return {
    id: "app-sunk-cost-shift",
    width: 560,
    height: 234,
    ariaLabel:
      "Side-by-side bar chart comparing Incumbent payoffs before and after paying a common sunk cost K, showing both Accommodate and Fight drop by K so their gap remains unchanged",
    primitives: [
      // Left panel: Before sunk cost
      {
        type: "rect",
        x: 14,
        y: 12,
        w: 244,
        h: 172,
        rx: 8,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 136,
        y: 32,
        text: "Before Sunk Cost",
        tone: "ink",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      // Baseline
      {
        type: "line",
        x1: 30,
        y1: 156,
        x2: 242,
        y2: 156,
        stroke: "axis",
        strokeWidth: 1.4,
        stage: 0,
      },
      // Bar 1: Accommodate (height 94: y 62..156)
      {
        type: "rect",
        x: 46,
        y: 62,
        w: 62,
        h: 94,
        rx: 4,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 77,
        y: 54,
        text: "R_A − C_A",
        tone: "blue",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 77,
        y: 172,
        text: "Accom",
        tone: "blue",
        size: 10,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // Bar 2: Fight (height 50: y 106..156)
      {
        type: "rect",
        x: 138,
        y: 106,
        w: 62,
        h: 50,
        rx: 4,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 169,
        y: 98,
        text: "R_F − C_F",
        tone: "rose",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 169,
        y: 172,
        text: "Fight",
        tone: "rose",
        size: 10,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // Gap indicator on left
      {
        type: "line",
        x1: 214,
        y1: 62,
        x2: 214,
        y2: 106,
        stroke: "emerald",
        strokeWidth: 1.8,
        arrowStart: "emerald",
        arrowEnd: "emerald",
        stage: 1,
      },
      {
        type: "text",
        x: 224,
        y: 88,
        text: "Δ",
        tone: "emerald",
        size: 11,
        weight: "bold",
        anchor: "start",
        stage: 1,
      },

      // Middle transition arrow
      {
        type: "line",
        x1: 264,
        y1: 98,
        x2: 294,
        y2: 98,
        stroke: "amber",
        strokeWidth: 2,
        arrowEnd: "amber",
        stage: 0,
      },
      {
        type: "text",
        x: 279,
        y: 88,
        text: "−K",
        tone: "amber",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },

      // Right panel: After common sunk cost K (drop 26px on BOTH)
      {
        type: "rect",
        x: 302,
        y: 12,
        w: 244,
        h: 172,
        rx: 8,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 424,
        y: 32,
        text: "After Common Sunk Cost K",
        tone: "ink",
        size: 11,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "line",
        x1: 318,
        y1: 156,
        x2: 530,
        y2: 156,
        stroke: "axis",
        strokeWidth: 1.4,
        stage: 0,
      },
      // Dashed removed -K caps
      {
        type: "rect",
        x: 334,
        y: 62,
        w: 62,
        h: 26,
        rx: 3,
        fill: "amberSoft",
        stroke: "amber",
        strokeWidth: 1.2,
        dash: "4 2",
        opacity: 0.75,
        stage: 0,
      },
      {
        type: "text",
        x: 365,
        y: 79,
        text: "−K",
        tone: "amber",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "rect",
        x: 426,
        y: 106,
        w: 62,
        h: 26,
        rx: 3,
        fill: "amberSoft",
        stroke: "amber",
        strokeWidth: 1.2,
        dash: "4 2",
        opacity: 0.75,
        stage: 0,
      },
      {
        type: "text",
        x: 457,
        y: 123,
        text: "−K",
        tone: "amber",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      // Remaining solid bars (both 26px shorter -> same 44px gap!)
      {
        type: "rect",
        x: 334,
        y: 88,
        w: 62,
        h: 68,
        rx: 4,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 365,
        y: 172,
        text: "Accom",
        tone: "blue",
        size: 10,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "rect",
        x: 426,
        y: 132,
        w: 62,
        h: 24,
        rx: 4,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 457,
        y: 172,
        text: "Fight",
        tone: "rose",
        size: 10,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
      // Identical gap bracket on right (stage 1)
      {
        type: "line",
        x1: 502,
        y1: 88,
        x2: 502,
        y2: 132,
        stroke: "emerald",
        strokeWidth: 1.8,
        arrowStart: "emerald",
        arrowEnd: "emerald",
        stage: 1,
      },
      {
        type: "text",
        x: 511,
        y: 114,
        text: "Δ",
        tone: "emerald",
        size: 11,
        weight: "bold",
        anchor: "start",
        stage: 1,
      },

      // Stage 1 conclusion banner
      {
        type: "rect",
        x: 14,
        y: 194,
        w: 532,
        h: 28,
        rx: 6,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.3,
        stage: 1,
      },
      {
        type: "text",
        x: 280,
        y: 212,
        text: "K cancels out: u_I(Accom) − u_I(Fight) = Δ is unchanged, so Fight stays non-credible.",
        tone: "rose",
        size: 9.5,
        weight: "semibold",
        anchor: "middle",
        stage: 1,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// 7. Class 7 Appendix (w6-app-6): Grim Trigger vs Tit for Tat Timeline
// ---------------------------------------------------------------------------
function buildAppGrimVsTftScene(): TikzSceneSpec {
  const xs = [132, 200, 268, 336, 404, 472];
  const primitives: TikzPrimitive[] = [];

  // Period column headers
  xs.forEach((x, idx) => {
    primitives.push({
      type: "text",
      x: x + 26,
      y: 24,
      text: `t = ${idx + 1}`,
      tone: "muted",
      size: 10,
      weight: "bold",
      family: "mono",
      anchor: "middle",
      stage: 0,
    });
  });

  // Track labels on left
  primitives.push(
    {
      type: "text",
      x: 16,
      y: 66,
      text: "Grim Trigger",
      tone: "rose",
      size: 11,
      weight: "bold",
      anchor: "start",
      stage: 0,
    },
    {
      type: "text",
      x: 16,
      y: 82,
      text: "Punish forever",
      tone: "muted",
      size: 9,
      anchor: "start",
      stage: 0,
    },
    {
      type: "text",
      x: 16,
      y: 142,
      text: "Tit for Tat",
      tone: "blue",
      size: 11,
      weight: "bold",
      anchor: "start",
      stage: 0,
    },
    {
      type: "text",
      x: 16,
      y: 158,
      text: "Copy last move",
      tone: "muted",
      size: 9,
      anchor: "start",
      stage: 0,
    }
  );

  // Grim Trigger sequence: Coop, Slip/Dev, Punish, Punish, Punish, Punish
  const grimStates = [
    { label: "Coop", fill: "emeraldSoft" as const, stroke: "emerald" as const },
    { label: "Slip!", fill: "amberSoft" as const, stroke: "amber" as const },
    { label: "Punish", fill: "roseSoft" as const, stroke: "rose" as const },
    { label: "Punish", fill: "roseSoft" as const, stroke: "rose" as const },
    { label: "Punish", fill: "roseSoft" as const, stroke: "rose" as const },
    { label: "Punish", fill: "roseSoft" as const, stroke: "rose" as const },
  ];

  // Tit-for-Tat sequence: Coop, Slip/Dev, Punish (1 period), Coop, Coop, Coop
  const tftStates = [
    { label: "Coop", fill: "emeraldSoft" as const, stroke: "emerald" as const },
    { label: "Slip!", fill: "amberSoft" as const, stroke: "amber" as const },
    { label: "Punish", fill: "roseSoft" as const, stroke: "rose" as const },
    { label: "Coop", fill: "emeraldSoft" as const, stroke: "emerald" as const },
    { label: "Coop", fill: "emeraldSoft" as const, stroke: "emerald" as const },
    { label: "Coop", fill: "emeraldSoft" as const, stroke: "emerald" as const },
  ];

  const drawRow = (
    states: typeof grimStates,
    y: number,
    endTag: string,
    endTone: "rose" | "emerald"
  ) => {
    states.forEach((st, i) => {
      const x = xs[i];
      primitives.push(
        {
          type: "rect",
          x,
          y,
          w: 52,
          h: 32,
          rx: 6,
          fill: st.fill,
          stroke: st.stroke,
          strokeWidth: 1.5,
          stage: 0,
        },
        {
          type: "text",
          x: x + 26,
          y: y + 20,
          text: st.label,
          tone: st.stroke,
          size: 9.8,
          weight: "bold",
          anchor: "middle",
          stage: 0,
        }
      );
      if (i < states.length - 1) {
        primitives.push({
          type: "line",
          x1: x + 52,
          y1: y + 16,
          x2: xs[i + 1] - 3,
          y2: y + 16,
          stroke: "muted",
          strokeWidth: 1.3,
          arrowEnd: "muted",
          stage: 0,
        });
      }
    });
    primitives.push({
      type: "text",
      x: 534,
      y: y + 20,
      text: endTag,
      tone: endTone,
      size: 9.5,
      weight: "bold",
      anchor: "start",
      stage: 0,
    });
  };

  drawRow(grimStates, 52, "→ ∞", "rose");
  drawRow(tftStates, 128, "Recovers", "emerald");

  // Shared vertical callout at t=2 indicating 1-period deviation
  primitives.push(
    {
      type: "line",
      x1: 226,
      y1: 86,
      x2: 226,
      y2: 124,
      stroke: "amber",
      strokeWidth: 1.4,
      dash: "3 2",
      stage: 0,
    },
    {
      type: "text",
      x: 234,
      y: 109,
      text: "1-period deviation",
      tone: "amber",
      size: 9.2,
      weight: "semibold",
      anchor: "start",
      stage: 0,
    }
  );

  // Bottom synthesis bar
  primitives.push(
    {
      type: "rect",
      x: 14,
      y: 184,
      w: 562,
      h: 28,
      rx: 6,
      fill: "tint",
      stroke: "border",
      strokeWidth: 1.2,
      stage: 0,
    },
    {
      type: "text",
      x: 295,
      y: 202,
      text: "Grim Trigger maximizes deterrence (lowest δ*) · Tit for Tat forgives once cooperation resumes.",
      tone: "ink",
      size: 9.8,
      weight: "medium",
      anchor: "middle",
      stage: 0,
    }
  );

  return {
    id: "app-grim-vs-tft",
    width: 590,
    height: 224,
    ariaLabel:
      "Multi-period timeline comparing Grim Trigger permanent punishment against Tit for Tat one-period retaliation and forgiveness following a single-period deviation",
    primitives,
  };
}

// ---------------------------------------------------------------------------
// 8. Class 8 Appendix (w7-app-1): Second-Price Weak Dominance Case Split
// ---------------------------------------------------------------------------
function buildAppVickreyDominanceScene(): TikzSceneSpec {
  return {
    id: "app-vickrey-dominance",
    width: 560,
    height: 230,
    ariaLabel:
      "Number-line case split for second-price auctions showing bidding true value v earns positive surplus when highest rival bid r is below v and avoids loss when r exceeds v",
    primitives: [
      // Left zone background (r < v)
      {
        type: "rect",
        x: 20,
        y: 38,
        w: 260,
        h: 136,
        rx: 8,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.3,
        opacity: 0.35,
        stage: 0,
      },
      // Right zone background (r > v)
      {
        type: "rect",
        x: 280,
        y: 38,
        w: 250,
        h: 136,
        rx: 8,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.3,
        opacity: 0.3,
        stage: 0,
      },
      // Horizontal rival-bid number line
      {
        type: "line",
        x1: 34,
        y1: 76,
        x2: 522,
        y2: 76,
        stroke: "axis",
        strokeWidth: 2,
        arrowEnd: "axis",
        stage: 0,
      },
      // Center vertical line at r = v
      {
        type: "line",
        x1: 280,
        y1: 30,
        x2: 280,
        y2: 174,
        stroke: "ink",
        strokeWidth: 1.8,
        dash: "4 3",
        stage: 0,
      },
      {
        type: "circle",
        cx: 280,
        cy: 76,
        r: 5,
        fill: "ink",
        stroke: "paper",
        strokeWidth: 1.4,
        stage: 0,
      },
      {
        type: "text",
        x: 280,
        y: 22,
        text: "r = v (Your Value)",
        tone: "ink",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 538,
        y: 80,
        text: "r",
        tone: "axis",
        size: 11.5,
        weight: "bold",
        family: "serif",
        italic: true,
        anchor: "start",
        stage: 0,
      },

      // Zone headers
      {
        type: "text",
        x: 150,
        y: 62,
        text: "Case 1: r < v (Want to Win)",
        tone: "emerald",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 405,
        y: 62,
        text: "Case 2: r > v (Want to Lose)",
        tone: "blue",
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },

      // Left comparison card
      {
        type: "rect",
        x: 34,
        y: 94,
        w: 232,
        h: 66,
        rx: 6,
        fill: "paper",
        stroke: "emerald",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 46,
        y: 117,
        text: "Bid b = v : Win → v − r > 0",
        tone: "emerald",
        size: 10,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 46,
        y: 141,
        text: "Underbid b < r : Lose → 0 (missed)",
        tone: "rose",
        size: 9.5,
        weight: "medium",
        anchor: "start",
        stage: 0,
      },

      // Right comparison card
      {
        type: "rect",
        x: 292,
        y: 94,
        w: 226,
        h: 66,
        rx: 6,
        fill: "paper",
        stroke: "blue",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 304,
        y: 117,
        text: "Bid b = v : Lose → 0 (safe)",
        tone: "emerald",
        size: 10,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 304,
        y: 141,
        text: "Overbid b > r : Win → v − r < 0",
        tone: "rose",
        size: 9.5,
        weight: "medium",
        anchor: "start",
        stage: 0,
      },

      // Stage 1 bottom verdict banner
      {
        type: "rect",
        x: 20,
        y: 188,
        w: 520,
        h: 28,
        rx: 6,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.4,
        stage: 1,
      },
      {
        type: "text",
        x: 280,
        y: 206,
        text: "Weak Dominance: b = v never loses to any alternative bid for any rival bid r.",
        tone: "emerald",
        size: 10,
        weight: "bold",
        anchor: "middle",
        stage: 1,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// 9. Class 9 Appendix (w8-app-6): Multi-Unit Uniform vs Discriminatory Rules
// ---------------------------------------------------------------------------
function buildAppMultiUnitClearingScene(): TikzSceneSpec {
  const baseY = 166;
  const scale = 10; // 10px per bid unit (10 -> 100px, 9 -> 90px, 8 -> 80px)

  const buildMiniPanel = (
    offsetX: number,
    title: string,
    titleTone: "blue" | "rose",
    isUniform: boolean
  ): TikzPrimitive[] => {
    const items: TikzPrimitive[] = [
      {
        type: "rect",
        x: offsetX,
        y: 12,
        w: 256,
        h: 180,
        rx: 8,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: offsetX + 128,
        y: 32,
        text: title,
        tone: titleTone,
        size: 10.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      // Axes
      {
        type: "line",
        x1: offsetX + 26,
        y1: baseY,
        x2: offsetX + 236,
        y2: baseY,
        stroke: "axis",
        strokeWidth: 1.4,
        stage: 0,
      },
      {
        type: "line",
        x1: offsetX + 26,
        y1: baseY,
        x2: offsetX + 26,
        y2: 48,
        stroke: "axis",
        strokeWidth: 1.4,
        stage: 0,
      },
    ];

    const bids = [
      { label: "B1 (10)", val: 10, win: true, x: offsetX + 42 },
      { label: "B2 (9)", val: 9, win: true, x: offsetX + 104 },
      { label: "B3 (8)", val: 8, win: false, x: offsetX + 174 },
    ];

    for (const b of bids) {
      const h = b.val * scale;
      const topY = baseY - h;
      if (!b.win) {
        // Losing bidder
        items.push({
          type: "rect",
          x: b.x,
          y: topY,
          w: 44,
          h,
          rx: 3,
          fill: "paper",
          stroke: "muted",
          strokeWidth: 1.2,
          dash: "3 2",
          stage: 0,
        });
        items.push({
          type: "text",
          x: b.x + 22,
          y: topY + h / 2 + 4,
          text: "Loses",
          tone: "muted",
          size: 9,
          weight: "semibold",
          anchor: "middle",
          stage: 0,
        });
      } else if (isUniform) {
        // Paid part: 0 to 8
        const paidH = 8 * scale;
        const surplusH = (b.val - 8) * scale;
        items.push(
          {
            type: "rect",
            x: b.x,
            y: baseY - paidH,
            w: 44,
            h: paidH,
            rx: 2,
            fill: "blueSoft",
            stroke: "blue",
            strokeWidth: 1.4,
            stage: 0,
          },
          {
            type: "rect",
            x: b.x,
            y: topY,
            w: 44,
            h: surplusH,
            rx: 2,
            fill: "emeraldSoft",
            stroke: "emerald",
            strokeWidth: 1.4,
            stage: 0,
          },
          {
            type: "text",
            x: b.x + 22,
            y: baseY - paidH / 2 + 4,
            text: "Pay 8",
            tone: "blue",
            size: 9.2,
            weight: "bold",
            anchor: "middle",
            stage: 0,
          }
        );
      } else {
        // Discriminatory: pay full own bid
        items.push(
          {
            type: "rect",
            x: b.x,
            y: topY,
            w: 44,
            h,
            rx: 3,
            fill: "roseSoft",
            stroke: "rose",
            strokeWidth: 1.4,
            stage: 0,
          },
          {
            type: "text",
            x: b.x + 22,
            y: topY + h / 2 + 4,
            text: `Pay ${b.val}`,
            tone: "rose",
            size: 9.2,
            weight: "bold",
            anchor: "middle",
            stage: 0,
          }
        );
      }

      // X-axis label
      items.push({
        type: "text",
        x: b.x + 22,
        y: 181,
        text: b.label,
        tone: "ink",
        size: 9,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      });
    }

    // Supply cutoff Q = 2 vertical dashed line
    const cutX = offsetX + 161;
    items.push(
      {
        type: "line",
        x1: cutX,
        y1: 50,
        x2: cutX,
        y2: baseY,
        stroke: "amber",
        strokeWidth: 1.6,
        dash: "4 3",
        stage: 0,
      },
      {
        type: "text",
        x: cutX,
        y: 45,
        text: "Q = 2",
        tone: "amber",
        size: 9,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      }
    );

    // Uniform clearing price line at 8
    if (isUniform) {
      items.push({
        type: "line",
        x1: offsetX + 26,
        y1: baseY - 8 * scale,
        x2: offsetX + 232,
        y2: baseY - 8 * scale,
        stroke: "blue",
        strokeWidth: 1.5,
        dash: "4 3",
        stage: 0,
      });
    }

    return items;
  };

  return {
    id: "app-multi-unit-clearing",
    width: 556,
    height: 224,
    ariaLabel:
      "Two bar charts comparing Uniform Price and Discriminatory multi-unit auction payment rules for two units with bids 10, 9, and 8",
    primitives: [
      ...buildMiniPanel(14, "Uniform Price (Clearing = 8)", "blue", true),
      ...buildMiniPanel(286, "Discriminatory (Pay Own Bid)", "rose", false),
      {
        type: "text",
        x: 278,
        y: 212,
        text: "Uniform pricing pays highest losing bid (8) with green cushion; pay-as-bid pushes bidders to shade.",
        tone: "muted",
        size: 9.6,
        weight: "medium",
        anchor: "middle",
        stage: 0,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// 10. Class 10 Appendix (w9-app-8): Unequal-Patience Rubinstein Share Curves
// ---------------------------------------------------------------------------
function buildAppRubinsteinPatienceScene(): TikzSceneSpec {
  const xMin = 66;
  const xMax = 336; // width = 270 for delta1 in [0.2, 1.0]
  const yTop = 36;
  const yBot = 186; // height = 150 for x1 in [0, 1]

  const mapX = (d1: number) => Number((xMin + ((d1 - 0.2) / 0.8) * (xMax - xMin)).toFixed(1));
  const mapY = (share: number) => Number((yBot - share * (yBot - yTop)).toFixed(1));

  const buildCurvePath = (d2: number) => {
    const pts: string[] = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const d1 = 0.2 + (0.78 * i) / steps; // up to 0.98
      const x1 = (1 - d2) / (1 - d1 * d2);
      pts.push(`${i === 0 ? "M" : "L"} ${mapX(d1)} ${mapY(x1)}`);
    }
    return pts.join(" ");
  };

  // Highlight point: d1 = 0.9, d2 = 0.9 -> x1 = 1 / 1.9 = 0.5263
  const eqX = mapX(0.9);
  const eqY = mapY(1 / 1.9);

  return {
    id: "app-rubinstein-patience",
    width: 540,
    height: 232,
    ariaLabel:
      "Plot of Player 1 Rubinstein equilibrium share x1 as a function of patience delta1 for two levels of responder patience delta2 = 0.70 and delta2 = 0.90",
    primitives: [
      // Axes
      {
        type: "line",
        x1: xMin,
        y1: yBot,
        x2: xMax + 14,
        y2: yBot,
        stroke: "axis",
        strokeWidth: 1.7,
        arrowEnd: "axis",
        stage: 0,
      },
      {
        type: "line",
        x1: xMin,
        y1: yBot,
        x2: xMin,
        y2: yTop - 12,
        stroke: "axis",
        strokeWidth: 1.7,
        arrowEnd: "axis",
        stage: 0,
      },
      // 50% horizontal reference line
      {
        type: "line",
        x1: xMin,
        y1: mapY(0.5),
        x2: xMax,
        y2: mapY(0.5),
        stroke: "border",
        strokeWidth: 1.2,
        dash: "4 3",
        stage: 0,
      },
      {
        type: "text",
        x: xMin - 8,
        y: mapY(0.5) + 4,
        text: "50%",
        tone: "muted",
        size: 9.5,
        family: "mono",
        anchor: "end",
        stage: 0,
      },
      {
        type: "text",
        x: xMin - 8,
        y: yTop + 4,
        text: "100%",
        tone: "muted",
        size: 9.5,
        family: "mono",
        anchor: "end",
        stage: 0,
      },
      {
        type: "text",
        x: xMin - 8,
        y: yBot + 4,
        text: "0%",
        tone: "muted",
        size: 9.5,
        family: "mono",
        anchor: "end",
        stage: 0,
      },
      {
        type: "text",
        x: xMin,
        y: 18,
        text: "Player 1 Share (x₁)",
        tone: "ink",
        size: 10.5,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      // X-axis ticks
      {
        type: "text",
        x: mapX(0.2),
        y: yBot + 16,
        text: "0.2",
        tone: "muted",
        size: 9.5,
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: mapX(0.6),
        y: yBot + 16,
        text: "0.6",
        tone: "muted",
        size: 9.5,
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: mapX(0.9),
        y: yBot + 16,
        text: "0.9",
        tone: "ink",
        size: 9.5,
        weight: "bold",
        family: "mono",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 204,
        y: 220,
        text: "Player 1's Patience (δ₁)",
        tone: "ink",
        size: 10,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },

      // Curve 1: delta2 = 0.70 (impatient rival -> higher P1 share)
      {
        type: "path",
        d: buildCurvePath(0.7),
        stroke: "blue",
        strokeWidth: 2.3,
        fill: "none",
        stage: 0,
      },
      {
        type: "text",
        x: mapX(0.46),
        y: mapY(0.58),
        text: "Rival δ₂ = 0.70",
        tone: "blue",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },

      // Curve 2: delta2 = 0.90 (patient rival -> lower P1 share)
      {
        type: "path",
        d: buildCurvePath(0.9),
        stroke: "amber",
        strokeWidth: 2.3,
        fill: "none",
        stage: 0,
      },
      {
        type: "text",
        x: mapX(0.68),
        y: mapY(0.08),
        text: "Rival δ₂ = 0.90",
        tone: "amber",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },

      // Equal-patience benchmark point (0.9, 52.6%)
      {
        type: "line",
        x1: eqX,
        y1: yBot,
        x2: eqX,
        y2: eqY,
        stroke: "emerald",
        strokeWidth: 1.3,
        dash: "3 3",
        stage: 0,
      },
      {
        type: "circle",
        cx: eqX,
        cy: eqY,
        r: 4.5,
        fill: "emerald",
        stroke: "paper",
        strokeWidth: 1.4,
        stage: 0,
      },

      // Right-hand comparative statics card
      {
        type: "rect",
        x: 368,
        y: 28,
        w: 158,
        h: 162,
        rx: 8,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 380,
        y: 49,
        text: "Comparative Statics",
        tone: "ink",
        size: 10.5,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 380,
        y: 72,
        text: "• Higher δ₁ → x₁ rises",
        tone: "blue",
        size: 9.5,
        weight: "semibold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 380,
        y: 92,
        text: "• Lower δ₂ → shifts up",
        tone: "amber",
        size: 9.5,
        weight: "semibold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "rect",
        x: 378,
        y: 108,
        w: 138,
        h: 70,
        rx: 6,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 447,
        y: 127,
        text: "Equal-Patience Dot",
        tone: "emerald",
        size: 9.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 447,
        y: 145,
        text: "δ₁ = δ₂ = 0.90",
        tone: "ink",
        size: 9.5,
        family: "mono",
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 447,
        y: 163,
        text: "x₁ = 52.6%",
        tone: "emerald",
        size: 10,
        family: "mono",
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// 11. Class 11 Appendix (w10-app-1): Continuous [0, 100] Lemons Unraveling
// ---------------------------------------------------------------------------
function buildAppContinuousLemonsScene(): TikzSceneSpec {
  const x0 = 98;
  const fullW = 280; // 2.8px per quality point

  const rounds = [
    { label: "Round 1", qMax: 100, offer: 50, y: 30, note: "Offer 50 → (50, 100] exit" },
    { label: "Round 2", qMax: 50, offer: 25, y: 74, note: "Offer 25 → (25, 50] exit" },
    { label: "Round 3", qMax: 25, offer: 12.5, y: 118, note: "Offer 12.5 → top half exits" },
  ];

  const primitives: TikzPrimitive[] = [
    {
      type: "text",
      x: x0 + fullW / 2,
      y: 18,
      text: "Remaining Quality Interval [0, q_max]",
      tone: "ink",
      size: 10.5,
      weight: "bold",
      anchor: "middle",
      stage: 0,
    },
  ];

  for (const r of rounds) {
    const keepW = (r.offer / 100) * fullW;
    const exitW = ((r.qMax - r.offer) / 100) * fullW;
    const midX = x0 + keepW;

    primitives.push(
      {
        type: "text",
        x: 16,
        y: r.y + 18,
        text: r.label,
        tone: "ink",
        size: 10,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      // Remaining lower half (stays)
      {
        type: "rect",
        x: x0,
        y: r.y,
        w: keepW,
        h: 26,
        rx: 3,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.4,
        stage: 0,
      },
      // Upper half above offer (exits)
      {
        type: "rect",
        x: midX,
        y: r.y,
        w: exitW,
        h: 26,
        rx: 3,
        fill: "roseSoft",
        stroke: "rose",
        strokeWidth: 1.3,
        dash: "4 2",
        stage: 0,
      },
      // Vertical cutoff bar at average offer
      {
        type: "line",
        x1: midX,
        y1: r.y - 3,
        x2: midX,
        y2: r.y + 29,
        stroke: "amber",
        strokeWidth: 2,
        stage: 0,
      },
      // Right-hand explanation
      {
        type: "text",
        x: 392,
        y: r.y + 17,
        text: r.note,
        tone: "muted",
        size: 9.5,
        weight: "medium",
        anchor: "start",
        stage: 0,
      }
    );

    if (exitW >= 60) {
      primitives.push({
        type: "text",
        x: midX + exitW / 2,
        y: r.y + 17,
        text: "Exits",
        tone: "rose",
        size: 9,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      });
    }
    if (keepW >= 54) {
      primitives.push({
        type: "text",
        x: x0 + keepW / 2,
        y: r.y + 17,
        text: "Stays",
        tone: "blue",
        size: 9,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      });
    }
  }

  // Round 4+ collapse row
  primitives.push(
    {
      type: "text",
      x: 16,
      y: 175,
      text: "Limit",
      tone: "rose",
      size: 10,
      weight: "bold",
      anchor: "start",
      stage: 0,
    },
    {
      type: "rect",
      x: x0,
      y: 160,
      w: 16,
      h: 22,
      rx: 2,
      fill: "roseSoft",
      stroke: "rose",
      strokeWidth: 1.5,
      stage: 0,
    },
    {
      type: "line",
      x1: x0 + 22,
      y1: 171,
      x2: x0 + 62,
      y2: 171,
      stroke: "rose",
      strokeWidth: 1.6,
      arrowStart: "rose",
      stage: 0,
    },
    {
      type: "text",
      x: x0 + 70,
      y: 175,
      text: "Shrinks toward q = 0 (complete unraveling)",
      tone: "rose",
      size: 9.8,
      weight: "bold",
      anchor: "start",
      stage: 0,
    },

    // Bottom quality axis
    {
      type: "line",
      x1: x0,
      y1: 196,
      x2: x0 + fullW + 8,
      y2: 196,
      stroke: "axis",
      strokeWidth: 1.5,
      arrowEnd: "axis",
      stage: 0,
    }
  );

  for (const tick of [0, 25, 50, 75, 100]) {
    const tx = x0 + (tick / 100) * fullW;
    primitives.push(
      {
        type: "line",
        x1: tx,
        y1: 193,
        x2: tx,
        y2: 200,
        stroke: "axis",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: tx,
        y: 214,
        text: `${tick}`,
        tone: "muted",
        size: 9.5,
        family: "mono",
        anchor: "middle",
        stage: 0,
      }
    );
  }

  return {
    id: "app-continuous-lemons",
    width: 560,
    height: 226,
    ariaLabel:
      "Stacked unraveling bars showing uniform quality from 0 to 100 shrinking to 0-50, 0-25, and collapsing toward zero as above-average sellers exit each round",
    primitives,
  };
}

// ---------------------------------------------------------------------------
// 12. Class 12 Appendix (w11-app-4): How Patience (delta) Unifies C7 & C10
// ---------------------------------------------------------------------------
function buildAppPatienceUnifierScene(): TikzSceneSpec {
  return {
    id: "app-patience-unifier",
    width: 580,
    height: 228,
    ariaLabel:
      "Unifying conceptual map showing how the single discount factor delta governs both Class 7 repeated-game cooperation thresholds and Class 10 Rubinstein bargaining shares",
    primitives: [
      // Left central hub: Patience (delta)
      {
        type: "rect",
        x: 14,
        y: 52,
        w: 144,
        h: 96,
        rx: 10,
        fill: "emeraldSoft",
        stroke: "emerald",
        strokeWidth: 1.8,
        stage: 0,
      },
      {
        type: "text",
        x: 86,
        y: 78,
        text: "Patience (δ)",
        tone: "emerald",
        size: 12.5,
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 86,
        y: 98,
        text: "0 < δ < 1",
        tone: "ink",
        size: 10.5,
        family: "mono",
        weight: "bold",
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 86,
        y: 118,
        text: "Lower delay cost",
        tone: "muted",
        size: 9.2,
        anchor: "middle",
        stage: 0,
      },
      {
        type: "text",
        x: 86,
        y: 133,
        text: "Higher future weight",
        tone: "muted",
        size: 9.2,
        anchor: "middle",
        stage: 0,
      },

      // Branching arrows to Class 7 (top) and Class 10 (bottom)
      {
        type: "path",
        d: "M 158 84 L 184 84 L 184 54 L 208 54",
        stroke: "blue",
        strokeWidth: 2,
        fill: "none",
        arrowEnd: "blue",
        stage: 0,
      },
      {
        type: "path",
        d: "M 158 116 L 184 116 L 184 146 L 208 146",
        stroke: "amber",
        strokeWidth: 2,
        fill: "none",
        arrowEnd: "amber",
        stage: 0,
      },

      // Top card: Class 7 Repeated Rivalry
      {
        type: "rect",
        x: 212,
        y: 14,
        w: 354,
        h: 78,
        rx: 8,
        fill: "blueSoft",
        stroke: "blue",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 228,
        y: 35,
        text: "Class 7 · Repeated Rivalry (Cooperation)",
        tone: "blue",
        size: 10.2,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 228,
        y: 56,
        text: "Threshold:  δ ≥ δ* = (T − R) / (T − P)",
        tone: "ink",
        size: 10.2,
        family: "mono",
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 228,
        y: 76,
        text: "Higher δ makes future punishment outweigh one-shot cheating.",
        tone: "muted",
        size: 9.4,
        anchor: "start",
        stage: 0,
      },

      // Bottom card: Class 10 Rubinstein Bargaining
      {
        type: "rect",
        x: 212,
        y: 106,
        w: 354,
        h: 78,
        rx: 8,
        fill: "amberSoft",
        stroke: "amber",
        strokeWidth: 1.6,
        stage: 0,
      },
      {
        type: "text",
        x: 228,
        y: 127,
        text: "Class 10 · Rubinstein Bargaining (Surplus Division)",
        tone: "amber",
        size: 10.5,
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 228,
        y: 148,
        text: "Round-1 Share:  x₁ = (1 − δ₂) / (1 − δ₁δ₂)",
        tone: "ink",
        size: 10.2,
        family: "mono",
        weight: "bold",
        anchor: "start",
        stage: 0,
      },
      {
        type: "text",
        x: 228,
        y: 168,
        text: "Higher δ₁ raises continuation value and captures more surplus.",
        tone: "muted",
        size: 9.4,
        anchor: "start",
        stage: 0,
      },

      // Bottom unifying strip
      {
        type: "rect",
        x: 14,
        y: 194,
        w: 552,
        h: 24,
        rx: 6,
        fill: "tint",
        stroke: "border",
        strokeWidth: 1.2,
        stage: 0,
      },
      {
        type: "text",
        x: 290,
        y: 210,
        text: "Cash runway, financing, and delay cost govern power in both markets and deal rooms.",
        tone: "ink",
        size: 9.4,
        weight: "semibold",
        anchor: "middle",
        stage: 0,
      },
    ],
  };
}

export function getAppendixTikzDiagramScene(diagramId: AppendixTikzDiagramId): TikzSceneSpec {
  switch (diagramId) {
    case "app-timing-diagnostic":
      return buildAppTimingDiagnosticScene();
    case "app-dominance-comparison":
      return buildAppDominanceComparisonScene();
    case "app-subgame-boxes":
      return buildAppSubgameBoxesScene();
    case "app-capacity-br-flow":
      return buildAppCapacityBrFlowScene();
    case "app-rps-cycle":
      return buildAppRpsCycleScene();
    case "app-sunk-cost-shift":
      return buildAppSunkCostShiftScene();
    case "app-grim-vs-tft":
      return buildAppGrimVsTftScene();
    case "app-vickrey-dominance":
      return buildAppVickreyDominanceScene();
    case "app-multi-unit-clearing":
      return buildAppMultiUnitClearingScene();
    case "app-rubinstein-patience":
      return buildAppRubinsteinPatienceScene();
    case "app-continuous-lemons":
      return buildAppContinuousLemonsScene();
    case "app-patience-unifier":
      return buildAppPatienceUnifierScene();
  }
}
