export interface SpeakerNotesPayload {
  talkingPoints: string[];
  bilingualCue?: string;
  pitfallAlert?: string;
  suggestedMinutes: number;
}

export interface BeamerListItem {
  lead?: string;
  text: string;
  /** Optional inline highlighted value rendered in Row (blue), Column (red), or strong emphasis */
  accent?: {
    role: "row" | "col" | "strong";
    value: string;
    after?: string;
  };
  /** Optional dual-coded inline payoff pair matching matrix colors: (blue row, red col) */
  payoffPair?: {
    row: string;
    col: string;
    after?: string;
  };
  math?: string;
  /** Optional progressive reveal step threshold for individual bullet items */
  revealAtStep?: number;
}

export interface BeamerMatrixCell {
  row: string;
  col: string;
  rowBestResponse?: boolean;
  colBestResponse?: boolean;
  /** Semantic callout box: emerald for equilibrium/dominant outcome, blue for mutual cooperation */
  highlight?: "equilibrium" | "mutual";
  /** Optional progressive reveal step thresholds (1-indexed). Shown immediately if omitted or when revealStep >= threshold */
  revealAtStep?: {
    rowBR?: number;
    colBR?: number;
    highlight?: number;
  };
}

export interface BeamerGameTreeTerminal {
  kind: "terminal";
  p1: string;
  p2: string;
  highlight?: "equilibrium";
  /** Optional progressive reveal step threshold for highlighting this terminal payoff box */
  revealHighlightAtStep?: number;
}

export interface BeamerGameTreeBranch {
  actionLabel: string;
  highlight?: "equilibrium";
  /** Optional progressive reveal step threshold for highlighting this branch path */
  revealHighlightAtStep?: number;
  child: BeamerGameTreeDecision | BeamerGameTreeTerminal;
}

export interface BeamerGameTreeDecision {
  kind: "decision";
  player: "p1" | "p2";
  symbol: string;
  label: string;
  branches: [BeamerGameTreeBranch, BeamerGameTreeBranch];
}

export type BeamerContentBlock =
  | {
      kind: "beamer-title";
      courseTitle: string;
      subtitle: string;
      author: string;
      institute?: string;
      term: string;
      hook: string;
    }
  | {
      kind: "separator";
      title: string;
      subtitle: string;
      note: string;
    }
  | {
      kind: "block";
      title?: string;
      tone?: "default" | "alert";
      paragraphs?: string[];
      /** Optional italicized example note rendered beneath block paragraphs (matching Beamer \textit{...}) */
      example?: string;
      list?: {
        ordered?: boolean;
        items: Array<string | BeamerListItem>;
      };
      mathLines?: string[];
      mathPosition?: "before" | "after";
      callout?: string;
      revealAtStep?: number;
    }
  | {
      kind: "columns";
      left: BeamerContentBlock[];
      middle?: BeamerContentBlock[];
      right: BeamerContentBlock[];
    }
  | {
      kind: "matrix";
      cornerLabel?: string;
      colHeaders: string[];
      rowHeaders: string[];
      cells: BeamerMatrixCell[][];
      /** Optional progressive elimination reveal steps per row (0-indexed; undefined means never eliminated) */
      eliminatedRowAtStep?: Array<number | undefined>;
      /** Optional progressive elimination reveal steps per column (0-indexed; undefined means never eliminated) */
      eliminatedColAtStep?: Array<number | undefined>;
      legend?: {
        rowLegend: string;
        colLegend: string;
      };
      caption?: string;
      compact?: boolean;
    }
  | {
      kind: "game-tree";
      root: BeamerGameTreeDecision;
      compact?: boolean;
      legend?: {
        p1Legend: string;
        p2Legend: string;
      };
      caption?: string;
    }
  | {
      kind: "list";
      heading?: string;
      ordered?: boolean;
      items: Array<string | BeamerListItem>;
      revealAtStep?: number;
    }
  | {
      kind: "table";
      headers: string[];
      rows: string[][];
      numericLastCol?: boolean;
    }
  | {
      kind: "math";
      tex: string;
      caption?: string;
      revealAtStep?: number;
    }
  | {
      kind: "callout-line";
      text: string;
      subtext?: string;
      size?: "lg" | "xl";
      revealAtStep?: number;
    }
  | {
      kind: "zopa-diagram";
      sellerLabel?: string;
      buyerLabel?: string;
      zopaLabel?: string;
      caption?: string;
    }
  | {
      kind: "nash-bargaining-diagram";
      caption?: string;
    }
  | {
      kind: "tikz-diagram";
      diagramId: TikzDiagramId;
      caption?: string;
      compact?: boolean;
      revealAtStep?: number;
    }
  | {
      kind: "footnote";
      text: string;
    };

export type TikzDiagramId =
  | "decision-vs-game"
  | "matrix-vs-tree"
  | "pd-pareto-space"
  | "cournot-br"
  | "mixed-indifference"
  | "mixed-br-square"
  | "finite-unraveling"
  | "grim-delta"
  | "second-price-regions"
  | "first-price-shading"
  | "winners-curse"
  | "reserve-tradeoff"
  | "rubinstein-shrinking-pie"
  | "expanding-pie-frontier"
  | "lemons-unraveling"
  | "asymmetric-info-timeline"
  | "spence-signaling"
  | "three-phase-architecture"
  | "five-gate-tree"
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

export interface BeamerRevealStage {
  label: string;
  hint: string;
}

export interface SlideSelfStudyWorkedStep {
  label: string;
  calculation: string;
  explanation: string;
}

export interface SlideSelfStudyWorkedExample {
  title: string;
  setup: string;
  steps: SlideSelfStudyWorkedStep[];
  resultTakeaway: string;
}

export interface SlideSelfStudyCheck {
  prompt: string;
  options: string[];
  correctIndex: number;
  correctFeedback: string;
  incorrectFeedback: string;
}

export interface SlideSelfStudyGuide {
  plainIntuition: string;
  workedExample?: SlideSelfStudyWorkedExample;
  pauseAndCheck?: SlideSelfStudyCheck;
}

export interface BeamerFrameSlide {
  id: string;
  kind: "beamer-frame";
  sectionTag: string;
  title: string;
  isUnnumbered?: boolean;
  blocks: BeamerContentBlock[];
  /** Optional progressive reveal stages for live classroom walkthroughs (Print mode always renders the final stage) */
  revealStages?: BeamerRevealStage[];
  /** Number of core slide reveal stages before any appended self-study walkthrough/check stages in Presenter Mode */
  baseRevealStepCount?: number;
  /** Optional elaborated self-study companion rendered inline on Web and staged in Presenter Mode */
  selfStudy?: SlideSelfStudyGuide;
  speakerNotes: SpeakerNotesPayload;
}
