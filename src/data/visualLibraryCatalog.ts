import { CURATED_WEEK_DECKS } from "./curatedDecks";
import type { BeamerContentBlock, BeamerFrameSlide, TikzDiagramId } from "./curatedDecks/types";

export type VisualCategoryId =
  | "equilibrium-curves"
  | "logic-flows"
  | "auctions-bidding"
  | "bargaining-info";

export type VisualDeckLayer = "core" | "appendix";

export interface VisualCatalogEntry {
  id: TikzDiagramId;
  title: string;
  weekId: number; // 0-indexed (0 = Class 1 ... 11 = Class 12)
  layer: VisualDeckLayer;
  category: VisualCategoryId;
  takeaway: string;
  formula?: string;
  keywords: string[];
}

export interface ResolvedVisualCatalogEntry extends VisualCatalogEntry {
  slideTitle?: string;
  slideSection: "main" | "appendix";
  slideIndex: number;
}

export const VISUAL_CATEGORIES: {
  id: VisualCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "equilibrium-curves",
    label: "Equilibrium & Response Curves",
    shortLabel: "Equilibrium Curves",
    description:
      "Best-response crossings, Pareto frontiers, indifference curves, dominance profiles, and cooperation thresholds.",
  },
  {
    id: "logic-flows",
    label: "Model Logic Flows & Trees",
    shortLabel: "Logic Flows & Trees",
    description:
      "Diagnostic flowcharts, subgame trees, backward unraveling timelines, and cross-module synthesis maps.",
  },
  {
    id: "auctions-bidding",
    label: "Auctions & Bidding Rules",
    shortLabel: "Auctions & Bidding",
    description:
      "Truthful second-price dominance, first-price bid shading, Winner's Curse, reserves, and multi-unit clearing.",
  },
  {
    id: "bargaining-info",
    label: "Bargaining & Information",
    shortLabel: "Bargaining & Info",
    description:
      "Shrinking-pie Rubinstein splits, package-trade frontiers, lemons unraveling, and Spence signalling costs.",
  },
];

export const VISUAL_LIBRARY_CATALOG: VisualCatalogEntry[] = [
  // --- Class 1 (weekId: 0) ---
  {
    id: "decision-vs-game",
    title: "Single-Agent Decision vs. Strategic Game",
    weekId: 0,
    layer: "core",
    category: "logic-flows",
    takeaway:
      "Contrast optimization against fixed nature with strategic interaction where rival best responses feed back on your payoff.",
    keywords: ["decision theory", "strategic interaction", "feedback", "nature", "rival", "foundations"],
  },
  {
    id: "matrix-vs-tree",
    title: "Payoff Matrix (Normal Form) vs. Game Tree (Extensive Form)",
    weekId: 0,
    layer: "core",
    category: "logic-flows",
    takeaway:
      "Match simultaneous choices to a payoff matrix and observable ordered moves to a sequential game tree.",
    keywords: ["normal form", "extensive form", "matrix", "tree", "representation", "simultaneous", "sequential"],
  },
  {
    id: "app-timing-diagnostic",
    title: "Simultaneous vs. Sequential Timing Test",
    weekId: 0,
    layer: "appendix",
    category: "logic-flows",
    takeaway:
      "Information flow—whether a player observes the rival's move before acting—determines the model, not wall-clock order.",
    keywords: ["timing", "information flow", "sealed bid", "commitment", "flowchart", "diagnostic"],
  },

  // --- Class 2 (weekId: 1) ---
  {
    id: "pd-pareto-space",
    title: "Prisoner's Dilemma Payoff Space & Pareto Frontier",
    weekId: 1,
    layer: "core",
    category: "equilibrium-curves",
    takeaway:
      "Mutual price cutting (4, 4) is Nash-stable yet lies strictly inside the Pareto frontier below mutual cooperation (8, 8).",
    formula: "T(12) > R(8) > P(4) > S(2)",
    keywords: ["prisoner's dilemma", "pareto frontier", "payoff space", "pricing game", "cooperation", "efficiency"],
  },
  {
    id: "app-dominance-comparison",
    title: "Strict, Weak, and No Dominance Profiles",
    weekId: 1,
    layer: "appendix",
    category: "equilibrium-curves",
    takeaway:
      "Strict dominance stays strictly higher across every column; weak dominance ties at least once; crossing profiles mean no dominance.",
    formula: "u(A, s_{-i}) > u(B, s_{-i})  ∀ s_{-i}",
    keywords: ["strict dominance", "weak dominance", "no dominance", "payoff profile", "common error"],
  },

  // --- Class 3 (weekId: 2) ---
  {
    id: "app-subgame-boxes",
    title: "Formal Subgame Bounding Boxes",
    weekId: 2,
    layer: "appendix",
    category: "logic-flows",
    takeaway:
      "A valid subgame starts at a single decision node, contains all successors and terminal payoffs, and never splits an information set.",
    keywords: ["subgame", "proper subgame", "SPE", "subgame-perfect", "entry game", "backward induction", "tree"],
  },

  // --- Class 4 (weekId: 3) ---
  {
    id: "cournot-br",
    title: "Cournot Best-Response Curves & Equilibrium Crossing",
    weekId: 3,
    layer: "core",
    category: "equilibrium-curves",
    takeaway:
      "Downward-sloping quantity reaction functions reflect strategic substitutes and intersect at the unique Cournot Nash equilibrium.",
    formula: "q_1^*(q_2) = (a - c - q_2) / 2",
    keywords: ["cournot", "reaction curve", "best response", "oligopoly", "strategic substitutes", "nash equilibrium"],
  },
  {
    id: "app-capacity-br-flow",
    title: "Capacity Game Best-Response Arrow Flow",
    weekId: 3,
    layer: "appendix",
    category: "equilibrium-curves",
    takeaway:
      "All four conditional payoff comparisons point inward toward (High, High) = (2, 2), leaving zero profitable unilateral deviations.",
    formula: "2 > 1  and  5 > 4  ⇒  NE = (High, High)",
    keywords: ["capacity", "best response", "arrow diagram", "nash verification", "unilateral deviation"],
  },

  // --- Class 5 (weekId: 4) ---
  {
    id: "mixed-indifference",
    title: "Mixed-Strategy Indifference Lines (Coffee Chain Promotion)",
    weekId: 4,
    layer: "core",
    category: "equilibrium-curves",
    takeaway:
      "Rival's mixing probability q* = 0.60 equates the chain's expected Monday and Wednesday promotion payoffs at 4.2.",
    formula: "6 - 3q = 3 + 2q  ⇒  q* = 0.60, E = 4.2",
    keywords: ["mixed strategy", "indifference", "expected payoff", "coffee chain", "promotion", "randomization"],
  },
  {
    id: "mixed-br-square",
    title: "Mixed Best-Response Step Functions on [0, 1]²",
    weekId: 4,
    layer: "core",
    category: "equilibrium-curves",
    takeaway:
      "Step-function best-response correspondences avoid all four corners and cross uniquely at (p*, q*) = (0.25, 0.60).",
    formula: "(p*, q*) = (0.25, 0.60)",
    keywords: ["best response", "correspondence", "step function", "unit square", "mixed nash equilibrium"],
  },
  {
    id: "app-rps-cycle",
    title: "Rock–Paper–Scissors Cyclic Best Responses",
    weekId: 4,
    layer: "appendix",
    category: "equilibrium-curves",
    takeaway:
      "Pure best responses cycle endlessly around the triangle, pinning the unique symmetric mixed equilibrium at (1/3, 1/3, 1/3).",
    formula: "E[R] = E[P] = E[S] = 0",
    keywords: ["rock paper scissors", "cycle", "symmetric mixed equilibrium", "zero-sum", "indifference"],
  },

  // --- Class 6 (weekId: 5) ---
  {
    id: "app-sunk-cost-shift",
    title: "Why a Common Sunk Cost Cancels Out",
    weekId: 5,
    layer: "appendix",
    category: "equilibrium-curves",
    takeaway:
      "Paying an unrecoverable cost K regardless of later choice lowers Fight and Accommodate identically, leaving credibility unchanged.",
    formula: "u_I(F) - u_I(A) = (R_F - C_F) - (R_A - C_A)",
    keywords: ["sunk cost", "commitment", "credibility", "deterrence", "fight", "accommodate", "subgame"],
  },

  // --- Class 7 (weekId: 6) ---
  {
    id: "finite-unraveling",
    title: "Finite-Horizon Backward Unraveling Timeline",
    weekId: 6,
    layer: "core",
    category: "logic-flows",
    takeaway:
      "With a known final period T, defection in T removes future rewards in T−1 and unravels cooperation all the way back to Period 1.",
    keywords: ["finite horizon", "unraveling", "backward induction", "repeated game", "defection", "endgame"],
  },
  {
    id: "grim-delta",
    title: "Grim-Trigger Cooperation Threshold (δ ≥ δ*)",
    weekId: 6,
    layer: "core",
    category: "equilibrium-curves",
    takeaway:
      "Comparing discounted cooperation streams against one-shot temptation plus permanent punishment defines the critical patience δ*.",
    formula: "δ ≥ δ* = (T - R) / (T - P)",
    keywords: ["grim trigger", "discount factor", "patience", "delta", "folk theorem", "repeated cooperation"],
  },
  {
    id: "app-grim-vs-tft",
    title: "Grim Trigger vs. Tit for Tat Response Timelines",
    weekId: 6,
    layer: "appendix",
    category: "logic-flows",
    takeaway:
      "After a single-period slip, Grim Trigger punishes forever for maximum deterrence while Tit for Tat retaliates once and forgives.",
    keywords: ["grim trigger", "tit for tat", "forgiveness", "retaliation", "repeated games", "noise", "mistakes"],
  },

  // --- Class 8 (weekId: 7) ---
  {
    id: "second-price-regions",
    title: "Second-Price (Vickrey) Auction Payoff Regions",
    weekId: 7,
    layer: "core",
    category: "auctions-bidding",
    takeaway:
      "Visualizes why shading below v forfeits profitable wins and overbidding above v risks paying more than the asset is worth.",
    formula: "b* = v  (weakly dominant)",
    keywords: ["second price", "vickrey", "truthful bidding", "auction", "private value", "weak dominance"],
  },
  {
    id: "first-price-shading",
    title: "First-Price Auction Bid Shading & Expected Surplus",
    weekId: 7,
    layer: "core",
    category: "auctions-bidding",
    takeaway:
      "Trading off declining win margin (v − b) against rising win probability P(win | b) peaks at an optimal shaded bid b* < v.",
    formula: "max_b (v - b) · P(win | b)",
    keywords: ["first price", "bid shading", "expected surplus", "margin", "win probability", "auction"],
  },
  {
    id: "winners-curse",
    title: "Common-Value Winner's Curse Estimate Distribution",
    weekId: 7,
    layer: "core",
    category: "auctions-bidding",
    takeaway:
      "Even when every bidder's signal is unbiased around true value V, winning reveals you held the highest, overly optimistic signal.",
    formula: "E[s_max | win] > V",
    keywords: ["winner's curse", "common value", "overbidding", "bell curve", "order statistic", "oil lease"],
  },
  {
    id: "app-vickrey-dominance",
    title: "Second-Price Weak Dominance Case Split (r < v vs. r > v)",
    weekId: 7,
    layer: "appendix",
    category: "auctions-bidding",
    takeaway:
      "Against any rival high bid r, truthful bidding b = v captures v − r > 0 whenever r < v and avoids negative payoff whenever r > v.",
    formula: "u(v, r) ≥ u(b, r)  ∀ b, r",
    keywords: ["vickrey proof", "weak dominance", "case split", "highest rival bid", "second price"],
  },

  // --- Class 9 (weekId: 8) ---
  {
    id: "reserve-tradeoff",
    title: "Optimal Reserve-Price Revenue Trade-off",
    weekId: 8,
    layer: "core",
    category: "auctions-bidding",
    takeaway:
      "A well-chosen reserve lifts payment when only one bidder clears the bar, but setting it too high destroys expected revenue via no-sale.",
    formula: "E[Rev] = P(sale)·E[p | sale] + P(no sale)·V_S",
    keywords: ["reserve price", "mechanism design", "seller revenue", "no-sale risk", "auction design"],
  },
  {
    id: "app-multi-unit-clearing",
    title: "Multi-Unit Clearing: Uniform Price vs. Discriminatory",
    weekId: 8,
    layer: "appendix",
    category: "auctions-bidding",
    takeaway:
      "With 2 units and bids 10, 9, 8, Uniform Price clears at the highest losing bid (8), while Discriminatory charges each winner's own bid.",
    formula: "Q = 2;  Uniform p = 8  vs.  Pay-as-Bid (10, 9)",
    keywords: ["multi-unit", "uniform price", "discriminatory", "pay as bid", "treasury", "clearing price"],
  },

  // --- Class 10 (weekId: 9) ---
  {
    id: "rubinstein-shrinking-pie",
    title: "Rubinstein Shrinking Pie & Immediate Round-1 Split",
    weekId: 9,
    layer: "core",
    category: "bargaining-info",
    takeaway:
      "Because rejecting shrinks the surplus by δ each round, both sides avoid delay and agree immediately at 1/(1+δ) vs. δ/(1+δ).",
    formula: "x₁ = 1 / (1 + δ),  x₂ = δ / (1 + δ)",
    keywords: ["rubinstein", "shrinking pie", "alternating offers", "bargaining", "first mover", "discounting"],
  },
  {
    id: "expanding-pie-frontier",
    title: "Fixed-Pie Diagonal vs. Expanding-Pie Package Frontier",
    weekId: 9,
    layer: "core",
    category: "bargaining-info",
    takeaway:
      "Negotiating price alone traps talks on a zero-sum line; trading asymmetrically valued terms bows the Pareto frontier outward.",
    keywords: ["expanding pie", "fixed pie", "package trade", "integrative bargaining", "pareto frontier", "deal design"],
  },
  {
    id: "app-rubinstein-patience",
    title: "Unequal-Patience Rubinstein Share Curves",
    weekId: 9,
    layer: "appendix",
    category: "bargaining-info",
    takeaway:
      "Player 1's Round-1 share rises smoothly with own patience δ₁ and shifts upward whenever the responder is more impatient (lower δ₂).",
    formula: "x₁ = (1 - δ₂) / (1 - δ₁δ₂)",
    keywords: ["unequal patience", "rubinstein", "comparative statics", "bargaining power", "runway", "delta"],
  },

  // --- Class 11 (weekId: 10) ---
  {
    id: "lemons-unraveling",
    title: "Market for Lemons: Quality Pool Unraveling",
    weekId: 10,
    layer: "core",
    category: "bargaining-info",
    takeaway:
      "When buyers pay only the average pool valuation, high-quality sellers withdraw, leaving only lemons unless quality is certified.",
    keywords: ["lemons", "akerlof", "adverse selection", "asymmetric information", "unraveling", "hidden quality"],
  },
  {
    id: "asymmetric-info-timeline",
    title: "Contract Timing: Adverse Selection vs. Moral Hazard",
    weekId: 10,
    layer: "core",
    category: "logic-flows",
    takeaway:
      "Contract signing separates pre-deal hidden type (Adverse Selection → signal/screen) from post-deal hidden action (Moral Hazard → incentives).",
    keywords: ["adverse selection", "moral hazard", "hidden type", "hidden action", "contracting timeline", "screening"],
  },
  {
    id: "spence-signaling",
    title: "Spence Signalling Single-Crossing Cost Curves",
    weekId: 10,
    layer: "core",
    category: "bargaining-info",
    takeaway:
      "A signal separates high and low types only when its marginal cost is strictly lower for the high type across the separating threshold.",
    formula: "c_H(e*) < Δw < c_L(e*)",
    keywords: ["spence", "signaling", "single crossing", "separating equilibrium", "credential", "warranty"],
  },
  {
    id: "app-continuous-lemons",
    title: "Continuous [0, 100] Lemons Unraveling Cascade",
    weekId: 10,
    layer: "appendix",
    category: "bargaining-info",
    takeaway:
      "Each average-quality offer drives out the upper half of remaining sellers, halving the surviving quality interval (100 → 50 → 25 → 12.5 → 0).",
    formula: "E[q | q ≤ q_max] = q_max / 2  ⇒  q_max → 0",
    keywords: ["continuous lemons", "uniform distribution", "cascade", "adverse selection", "market collapse"],
  },

  // --- Class 12 (weekId: 11) ---
  {
    id: "three-phase-architecture",
    title: "Three-Phase Strategic Architecture (Classes 2–11)",
    weekId: 11,
    layer: "core",
    category: "logic-flows",
    takeaway:
      "Synthesizes the full syllabus arc: map fixed incentives (C2–C4), reshape rival expectations (C5–C7), and design market rules (C8–C11).",
    keywords: ["three phase", "course architecture", "capstone", "synthesis", "roadmap", "executive"],
  },
  {
    id: "five-gate-tree",
    title: "Five-Gate Executive Strategic Diagnosis Flowchart",
    weekId: 11,
    layer: "core",
    category: "logic-flows",
    takeaway:
      "Routes any real business case across timing, repetition, market allocation, bilateral division, and information asymmetry to the right model.",
    keywords: ["five gate", "flowchart", "diagnosis", "model selection", "capstone", "exam guide"],
  },
  {
    id: "app-patience-unifier",
    title: "How Patience (δ) Unifies Classes 7 and 10",
    weekId: 11,
    layer: "appendix",
    category: "logic-flows",
    takeaway:
      "Shows how a single discount factor δ governs both self-enforcing repeated cooperation thresholds and Round-1 Rubinstein bargaining shares.",
    formula: "δ ≥ (T-R)/(T-P)   ↔   x₁ = (1-δ₂)/(1-δ₁δ₂)",
    keywords: ["patience", "discount factor", "delta", "unifying theme", "repeated games", "bargaining", "synthesis"],
  },
];

function blockContainsDiagram(block: BeamerContentBlock, diagramId: TikzDiagramId): boolean {
  if (block.kind === "tikz-diagram" && block.diagramId === diagramId) {
    return true;
  }
  if (block.kind === "columns") {
    return [
      ...(block.left ?? []),
      ...(block.middle ?? []),
      ...(block.right ?? []),
    ].some((child) => blockContainsDiagram(child, diagramId));
  }
  return false;
}

function findSlideLocation(
  weekId: number,
  diagramId: TikzDiagramId,
  fallbackLayer: VisualDeckLayer
): { slideTitle?: string; slideSection: "main" | "appendix"; slideIndex: number } {
  const deck = CURATED_WEEK_DECKS[weekId];
  if (!deck) {
    return { slideSection: fallbackLayer === "appendix" ? "appendix" : "main", slideIndex: 0 };
  }

  const checkSlides = (slides: BeamerFrameSlide[] | undefined) => {
    if (!slides) return -1;
    return slides.findIndex((slide) =>
      (slide.blocks ?? []).some((block) => blockContainsDiagram(block, diagramId))
    );
  };

  const mainIdx = checkSlides(deck.mainSlides);
  if (mainIdx >= 0) {
    return {
      slideTitle: deck.mainSlides[mainIdx]?.title,
      slideSection: "main",
      slideIndex: mainIdx,
    };
  }

  const appIdx = checkSlides(deck.appendixSlides);
  if (appIdx >= 0) {
    return {
      slideTitle: deck.appendixSlides[appIdx]?.title,
      slideSection: "appendix",
      slideIndex: appIdx,
    };
  }

  return {
    slideSection: fallbackLayer === "appendix" ? "appendix" : "main",
    slideIndex: 0,
  };
}

let cachedResolvedCatalog: ResolvedVisualCatalogEntry[] | null = null;

export function getResolvedVisualCatalog(): ResolvedVisualCatalogEntry[] {
  if (cachedResolvedCatalog) return cachedResolvedCatalog;
  cachedResolvedCatalog = VISUAL_LIBRARY_CATALOG.map((entry) => ({
    ...entry,
    ...findSlideLocation(entry.weekId, entry.id, entry.layer),
  }));
  return cachedResolvedCatalog;
}
