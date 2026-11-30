import type { TikzDiagramId } from "../data/curatedDecks/types";
import { getTikzDiagramScene, type TikzTone } from "./tikzSlideDiagrams";

export interface LegendAxisItem {
  orientation: "horizontal" | "vertical";
  symbol: string;
  label: string;
}

export interface LegendCurveItem {
  tone: TikzTone;
  dashed?: boolean;
  label: string;
  meaning: string;
}

export interface LegendPointItem {
  tone: TikzTone;
  label: string;
  meaning: string;
}

export interface LegendRegionItem {
  fillTone: TikzTone;
  strokeTone: TikzTone;
  label: string;
  meaning: string;
}

export interface TikzAutoLegend {
  diagramId: TikzDiagramId;
  axes: LegendAxisItem[];
  curves: LegendCurveItem[];
  intersections: LegendPointItem[];
  regions: LegendRegionItem[];
  /** Live counts verified directly from the rendered TikzSceneSpec primitives */
  detectedCounts: {
    axes: number;
    curves: number;
    points: number;
    regions: number;
  };
}

interface CurveLegendBlueprint {
  axes: LegendAxisItem[];
  curves: LegendCurveItem[];
  intersections: LegendPointItem[];
  regions: LegendRegionItem[];
}

/**
 * Standardized self-study legend semantics for all TikZ equilibrium-curve,
 * payoff-space, auction-curve, and bargaining/signalling plot diagrams.
 * Every tone and dash style is synchronized with the live TikzSceneSpec primitives.
 */
const CURVE_LEGEND_BLUEPRINTS: Partial<Record<TikzDiagramId, CurveLegendBlueprint>> = {
  // --- Equilibrium & Response Curves ---
  "pd-pareto-space": {
    axes: [
      { orientation: "horizontal", symbol: "π_A", label: "Firm A's profit (payoff)" },
      { orientation: "vertical", symbol: "π_B", label: "Firm B's profit (payoff)" },
    ],
    curves: [
      {
        tone: "emerald",
        label: "Pareto Frontier",
        meaning: "Upper-right boundary connecting (2, 12) → (8, 8) → (12, 2); no firm can gain without hurting the other.",
      },
      {
        tone: "emerald",
        dashed: true,
        label: "Improvement Ray",
        meaning: "Direction from Nash (4, 4) toward mutual cooperation (8, 8).",
      },
    ],
    intersections: [
      {
        tone: "rose",
        label: "Nash Eq. (4, 4)",
        meaning: "Mutual price cutting: individually stable, strictly inside the frontier.",
      },
      {
        tone: "emerald",
        label: "Mutual High (8, 8)",
        meaning: "Pareto-efficient cooperation doubling both firms' payoffs.",
      },
    ],
    regions: [
      {
        fillTone: "tint",
        strokeTone: "border",
        label: "Feasible Payoff Set",
        meaning: "All convex combinations of the four pure strategy outcomes.",
      },
      {
        fillTone: "emeraldSoft",
        strokeTone: "emerald",
        label: "Pareto-Superior Zone",
        meaning: "Outcomes where both firms earn strictly more than Nash (4, 4).",
      },
    ],
  },

  "app-dominance-comparison": {
    axes: [
      { orientation: "horizontal", symbol: "L / R", label: "Rival's action (Left vs. Right column)" },
      { orientation: "vertical", symbol: "u", label: "Row player's payoff level" },
    ],
    curves: [
      {
        tone: "blue",
        label: "Strategy A",
        meaning: "Payoff profile of candidate Strategy A across rival choices.",
      },
      {
        tone: "rose",
        label: "Strategy B",
        meaning: "Payoff profile of benchmark Strategy B across rival choices.",
      },
    ],
    intersections: [
      {
        tone: "blue",
        label: "Tie Node (Panel 2)",
        meaning: "Equal payoff on Rival L; A still beats B on Rival R (weak dominance).",
      },
      {
        tone: "amber",
        label: "Single-Peak Trap (Panel 3)",
        meaning: "Highest single cell does not imply dominance when lines cross.",
      },
    ],
    regions: [],
  },

  "cournot-br": {
    axes: [
      { orientation: "horizontal", symbol: "q₁", label: "Firm 1's output quantity" },
      { orientation: "vertical", symbol: "q₂", label: "Firm 2's output quantity" },
    ],
    curves: [
      {
        tone: "blue",
        label: "BR₁(q₂)",
        meaning: "Firm 1's profit-maximizing output for each rival quantity q₂ (strategic substitute slope).",
      },
      {
        tone: "rose",
        label: "BR₂(q₁)",
        meaning: "Firm 2's profit-maximizing output for each rival quantity q₁.",
      },
    ],
    intersections: [
      {
        tone: "emerald",
        label: "Cournot NE (q₁*, q₂*)",
        meaning: "Unique crossing where both firms simultaneously play mutual best responses.",
      },
    ],
    regions: [],
  },

  "app-capacity-br-flow": {
    axes: [
      { orientation: "horizontal", symbol: "Col", label: "Column player capacity (High vs. Low)" },
      { orientation: "vertical", symbol: "Row", label: "Row player capacity (High vs. Low)" },
    ],
    curves: [
      {
        tone: "blue",
        label: "Row BR Arrows (↑)",
        meaning: "Row prefers High in every column (2 > 1 and 5 > 4).",
      },
      {
        tone: "rose",
        label: "Col BR Arrows (←)",
        meaning: "Column prefers High in every row (2 > 1 and 5 > 4).",
      },
    ],
    intersections: [
      {
        tone: "emerald",
        label: "Equilibrium Sink (2, 2)",
        meaning: "(High, High) has zero outgoing arrows—unique pure Nash equilibrium.",
      },
    ],
    regions: [
      {
        fillTone: "emeraldSoft",
        strokeTone: "emerald",
        label: "Dominant-Strategy Cell",
        meaning: "Outcome reached when both players follow strictly dominant High capacity.",
      },
    ],
  },

  "mixed-indifference": {
    axes: [
      { orientation: "horizontal", symbol: "q", label: "Rival's probability of defending Monday (0 to 1)" },
      { orientation: "vertical", symbol: "E[π]", label: "Coffee Chain's expected promotion profit" },
    ],
    curves: [
      {
        tone: "blue",
        label: "E[Mon | q] = 6 − 3q",
        meaning: "Declining expected profit from promoting Monday as Rival defends Monday more often.",
      },
      {
        tone: "rose",
        label: "E[Wed | q] = 3 + 2q",
        meaning: "Rising expected profit from promoting Wednesday as Rival shifts defence to Monday.",
      },
      {
        tone: "emerald",
        dashed: true,
        label: "Drop Lines",
        meaning: "Projections linking equilibrium q* = 0.60 to equal expected payoff 4.2.",
      },
    ],
    intersections: [
      {
        tone: "emerald",
        label: "Indifference Point (0.60, 4.2)",
        meaning: "Exact rival mix q* = 0.60 that makes the Chain willing to randomize.",
      },
    ],
    regions: [],
  },

  "mixed-br-square": {
    axes: [
      { orientation: "horizontal", symbol: "p", label: "Chain's probability of promoting Monday (0 to 1)" },
      { orientation: "vertical", symbol: "q", label: "Rival's probability of defending Monday (0 to 1)" },
    ],
    curves: [
      {
        tone: "blue",
        label: "BR_Chain(q)",
        meaning: "Chain jumps from p = 1 (if q < 0.60) to p = 0 (if q > 0.60), indifferent along q = 0.60.",
      },
      {
        tone: "rose",
        dashed: true,
        label: "BR_Rival(p)",
        meaning: "Rival jumps from q = 0 (if p < 0.25) to q = 1 (if p > 0.25), indifferent along p = 0.25.",
      },
    ],
    intersections: [
      {
        tone: "emerald",
        label: "Mixed NE (0.25, 0.60)",
        meaning: "Unique interior crossing of the two step correspondences; no pure corner intersects.",
      },
    ],
    regions: [],
  },

  "app-rps-cycle": {
    axes: [
      { orientation: "horizontal", symbol: "Actions", label: "Cyclic pure-action space {Rock, Paper, Scissors}" },
      { orientation: "vertical", symbol: "P(·)", label: "Equilibrium mixing weights (1/3 each)" },
    ],
    curves: [
      {
        tone: "blue",
        label: "Rock → Scissors",
        meaning: "Pure best-response domination edge (beats).",
      },
      {
        tone: "rose",
        label: "Scissors → Paper",
        meaning: "Pure best-response domination edge (beats).",
      },
      {
        tone: "emerald",
        label: "Paper → Rock",
        meaning: "Closes the 3-cycle so no pure strategy can survive.",
      },
    ],
    intersections: [
      {
        tone: "ink",
        label: "Symmetric Mix (1/3, 1/3, 1/3)",
        meaning: "Equalizes E[R] = E[P] = E[S] = 0 so every action is a best response.",
      },
    ],
    regions: [],
  },

  "app-sunk-cost-shift": {
    axes: [
      { orientation: "horizontal", symbol: "Action", label: "Incumbent's post-entry choice (Accommodate vs. Fight)" },
      { orientation: "vertical", symbol: "u_I", label: "Incumbent's net payoff level" },
    ],
    curves: [
      {
        tone: "emerald",
        label: "Payoff Gap Δ",
        meaning: "Vertical difference u_I(Accom) − u_I(Fight) preserved identically before and after K.",
      },
      {
        tone: "amber",
        label: "Common Shift (−K)",
        meaning: "Unrecoverable prior expenditure subtracted equally from both actions.",
      },
    ],
    intersections: [],
    regions: [
      {
        fillTone: "blueSoft",
        strokeTone: "blue",
        label: "Accommodate Payoff",
        meaning: "Remains strictly higher than Fight even after paying K.",
      },
      {
        fillTone: "roseSoft",
        strokeTone: "rose",
        label: "Fight Payoff",
        meaning: "Still strictly inferior post-entry; threat remains non-credible.",
      },
      {
        fillTone: "amberSoft",
        strokeTone: "amber",
        label: "Removed Sunk Cap (−K)",
        meaning: "Equal slice lost regardless of choice, so K cancels out in comparison.",
      },
    ],
  },

  "grim-delta": {
    axes: [
      { orientation: "horizontal", symbol: "δ", label: "Discount factor / patience (0 to 1)" },
      { orientation: "vertical", symbol: "PV", label: "Present value of payoff stream" },
    ],
    curves: [
      {
        tone: "blue",
        label: "Cooperate Stream V_C(δ)",
        meaning: "Discounted value R / (1 − δ) from maintaining cooperation forever.",
      },
      {
        tone: "rose",
        dashed: true,
        label: "Deviate Stream V_D(δ)",
        meaning: "One-shot temptation T followed by permanent punishment P every future period.",
      },
    ],
    intersections: [
      {
        tone: "emerald",
        label: "Critical Threshold δ*",
        meaning: "Exact patience δ* = (T − R) / (T − P) where cooperation overtakes cheating.",
      },
    ],
    regions: [
      {
        fillTone: "roseSoft",
        strokeTone: "rose",
        label: "Defection Zone (δ < δ*)",
        meaning: "Too impatient: short-term temptation beats future punishment.",
      },
      {
        fillTone: "emeraldSoft",
        strokeTone: "emerald",
        label: "Cooperation Zone (δ ≥ δ*)",
        meaning: "Sufficiently patient: Grim Trigger sustains self-enforcing cooperation.",
      },
    ],
  },

  // --- Auctions & Bidding Curves ---
  "second-price-regions": {
    axes: [
      { orientation: "horizontal", symbol: "b", label: "Submitted bid relative to true valuation v" },
    ],
    curves: [
      {
        tone: "amber",
        label: "Underbidding (b < v)",
        meaning: "Never lowers your winning price, only risks losing profitable auctions.",
      },
      {
        tone: "rose",
        label: "Overbidding (b > v)",
        meaning: "Only changes outcomes when rival bid exceeds v, locking in a loss.",
      },
    ],
    intersections: [
      {
        tone: "emerald",
        label: "Truthful Bid b* = v",
        meaning: "Weakly dominant point capturing every profitable win and avoiding all losses.",
      },
    ],
    regions: [
      {
        fillTone: "amberSoft",
        strokeTone: "amber",
        label: "Missed-Surplus Risk",
        meaning: "Zone where rival bid falls in (b, v), costing you v − r > 0.",
      },
      {
        fillTone: "roseSoft",
        strokeTone: "rose",
        label: "Overpayment Loss Risk",
        meaning: "Zone where rival bid falls in (v, b), forcing you to pay r > v.",
      },
    ],
  },

  "first-price-shading": {
    axes: [
      { orientation: "horizontal", symbol: "b", label: "Submitted bid from 0 up to true value vᵢ" },
      { orientation: "vertical", symbol: "E[u]", label: "Margin, win probability, and expected surplus" },
    ],
    curves: [
      {
        tone: "blue",
        dashed: true,
        label: "Win Margin (vᵢ − b)",
        meaning: "Declines linearly to zero as bid approaches true valuation vᵢ.",
      },
      {
        tone: "rose",
        dashed: true,
        label: "Win Prob. P(win | b)",
        meaning: "Rises steadily with a higher bid.",
      },
      {
        tone: "emerald",
        label: "Expected Surplus",
        meaning: "Product (vᵢ − b) · P(win | b), concave arch peaking strictly below vᵢ.",
      },
    ],
    intersections: [
      {
        tone: "emerald",
        label: "Optimal Shaded Bid b*",
        meaning: "Peak of expected surplus strictly below vᵢ; shading gap equals vᵢ − b*.",
      },
    ],
    regions: [
      {
        fillTone: "emeraldSoft",
        strokeTone: "emerald",
        label: "Expected Surplus Area",
        meaning: "Positive net expected profit earned across feasible shaded bids.",
      },
    ],
  },

  "winners-curse": {
    axes: [
      { orientation: "horizontal", symbol: "s", label: "Bidders' noisy private value estimates" },
    ],
    curves: [
      {
        tone: "blue",
        label: "Estimate Density",
        meaning: "Bell-shaped distribution of unbiased private estimates centered at true value V.",
      },
      {
        tone: "blue",
        dashed: true,
        label: "True Asset Value V",
        meaning: "Unconditional mean of bidder estimates.",
      },
      {
        tone: "rose",
        dashed: true,
        label: "Winning Estimate s_max",
        meaning: "Extreme upper-tail estimate belonging to the highest bidder.",
      },
    ],
    intersections: [
      {
        tone: "rose",
        label: "Winner's Overestimation Gap",
        meaning: "Systematic overshoot s_max − V > 0 unless bids are shaded downward.",
      },
    ],
    regions: [
      {
        fillTone: "blueSoft",
        strokeTone: "blue",
        label: "Unbiased Estimate Pool",
        meaning: "All rivals' estimates that lie below the winning estimate.",
      },
      {
        fillTone: "roseSoft",
        strokeTone: "rose",
        label: "Winner's Curse Tail",
        meaning: "Upper tail where naive bidding at s_max guarantees paying more than V.",
      },
    ],
  },

  "app-vickrey-dominance": {
    axes: [
      { orientation: "horizontal", symbol: "r", label: "Highest rival bid across all possible realizations" },
    ],
    curves: [
      {
        tone: "ink",
        dashed: true,
        label: "Threshold r = v",
        meaning: "Divides rival bids where winning is profitable from those where losing is optimal.",
      },
    ],
    intersections: [
      {
        tone: "ink",
        label: "Break-Even Point r = v",
        meaning: "Zero net surplus whether you win or lose; b = v stays weakly dominant.",
      },
    ],
    regions: [
      {
        fillTone: "emeraldSoft",
        strokeTone: "emerald",
        label: "Case 1: r < v (Want to Win)",
        meaning: "Bidding v wins and earns v − r > 0; underbidding below r sacrifices that gain.",
      },
      {
        fillTone: "blueSoft",
        strokeTone: "blue",
        label: "Case 2: r > v (Want to Lose)",
        meaning: "Bidding v safely loses (0); overbidding above r wins at a loss v − r < 0.",
      },
    ],
  },

  "reserve-tradeoff": {
    axes: [
      { orientation: "horizontal", symbol: "r", label: "Seller's reserve price floor" },
      { orientation: "vertical", symbol: "E[Rev]", label: "Expected seller revenue" },
    ],
    curves: [
      {
        tone: "blue",
        label: "Expected Revenue Curve",
        meaning: "Rises initially as r extracts higher prices, then falls sharply as no-sale risk dominates.",
      },
      {
        tone: "muted",
        dashed: true,
        label: "No-Reserve Baseline",
        meaning: "Benchmark expected revenue when r = 0.",
      },
    ],
    intersections: [
      {
        tone: "emerald",
        label: "Optimal Reserve r*",
        meaning: "Revenue-maximizing floor balancing price lift against unsold probability.",
      },
    ],
    regions: [
      {
        fillTone: "emeraldSoft",
        strokeTone: "emerald",
        label: "Net Revenue Gain Zone",
        meaning: "Reserves above zero where higher payment conditional on sale beats no-sale loss.",
      },
      {
        fillTone: "roseSoft",
        strokeTone: "rose",
        label: "Excessive Reserve Zone",
        meaning: "Overly aggressive floors that deter too many sales and drop revenue.",
      },
    ],
  },

  "app-multi-unit-clearing": {
    axes: [
      { orientation: "horizontal", symbol: "Bidder", label: "Ranked bidders (B1 = 10, B2 = 9, B3 = 8)" },
      { orientation: "vertical", symbol: "Bid", label: "Submitted bid price" },
    ],
    curves: [
      {
        tone: "amber",
        dashed: true,
        label: "Supply Cutoff Q = 2",
        meaning: "Separates the two winning units (B1, B2) from the highest losing bidder (B3).",
      },
      {
        tone: "blue",
        dashed: true,
        label: "Uniform Clearing Line (p = 8)",
        meaning: "Both winners pay the highest losing bid under Uniform Price.",
      },
    ],
    intersections: [],
    regions: [
      {
        fillTone: "blueSoft",
        strokeTone: "blue",
        label: "Uniform Payment (8 each)",
        meaning: "Amount paid by B1 and B2 under uniform clearing.",
      },
      {
        fillTone: "emeraldSoft",
        strokeTone: "emerald",
        label: "Uniform Surplus Cushion",
        meaning: "Margin kept above clearing price (+2 for B1, +1 for B2).",
      },
      {
        fillTone: "roseSoft",
        strokeTone: "rose",
        label: "Pay-as-Bid Payment",
        meaning: "Winners pay full submitted bids (10 and 9), motivating bid shading.",
      },
    ],
  },

  // --- Bargaining & Information Curves ---
  "expanding-pie-frontier": {
    axes: [
      { orientation: "horizontal", symbol: "u₁", label: "Party 1's deal value" },
      { orientation: "vertical", symbol: "u₂", label: "Party 2's deal value" },
    ],
    curves: [
      {
        tone: "rose",
        dashed: true,
        label: "Fixed-Pie Diagonal (u₁ + u₂ = X)",
        meaning: "Zero-sum price-only trade-off where every dollar gained is lost by the rival.",
      },
      {
        tone: "emerald",
        label: "Package-Trade Frontier",
        meaning: "Bowed-out Pareto frontier created by trading asymmetrically valued non-price terms.",
      },
    ],
    intersections: [
      {
        tone: "rose",
        label: "Price-Only Split",
        meaning: "Stuck on the fixed-pie diagonal.",
      },
      {
        tone: "emerald",
        label: "Package Deal Point",
        meaning: "Strictly higher value for both sides simultaneously.",
      },
    ],
    regions: [
      {
        fillTone: "emeraldSoft",
        strokeTone: "emerald",
        label: "Value Creation (Expanding X)",
        meaning: "Additional joint surplus unlocked by timing, risk, or control trades.",
      },
    ],
  },

  "app-rubinstein-patience": {
    axes: [
      { orientation: "horizontal", symbol: "δ₁", label: "Player 1's patience (discount factor, 0.2 to 1.0)" },
      { orientation: "vertical", symbol: "x₁", label: "Player 1's Round-1 share of surplus (0% to 100%)" },
    ],
    curves: [
      {
        tone: "blue",
        label: "Impatient Rival (δ₂ = 0.70)",
        meaning: "Higher Player 1 share curve when the responder faces higher delay cost.",
      },
      {
        tone: "amber",
        label: "Patient Rival (δ₂ = 0.90)",
        meaning: "Lower Player 1 share curve when the responder can wait patiently.",
      },
      {
        tone: "border",
        dashed: true,
        label: "50% Equal-Split Line",
        meaning: "Static Nash benchmark approached as both parties become very patient.",
      },
    ],
    intersections: [
      {
        tone: "emerald",
        label: "Equal-Patience Dot (0.90, 52.6%)",
        meaning: "Symmetric Rubinstein split 1 / (1 + 0.9) = 52.6%, reflecting first-mover edge.",
      },
    ],
    regions: [],
  },

  "spence-signaling": {
    axes: [
      { orientation: "horizontal", symbol: "e", label: "Signal intensity (e.g., education, warranty, audit)" },
      { orientation: "vertical", symbol: "Cost / W", label: "Signalling cost and wage / price premium" },
    ],
    curves: [
      {
        tone: "rose",
        label: "Low-Type Cost c_L(e)",
        meaning: "Steeper marginal signalling cost curve for lower-quality types.",
      },
      {
        tone: "blue",
        label: "High-Type Cost c_H(e)",
        meaning: "Flatter marginal cost curve (single-crossing property).",
      },
      {
        tone: "emerald",
        dashed: true,
        label: "Reward Jump Δw",
        meaning: "Wage or price premium earned by crossing the separating signal threshold.",
      },
    ],
    intersections: [
      {
        tone: "rose",
        label: "e_min (Low-Type Limit)",
        meaning: "Minimum signal high enough to deter low-type mimicry.",
      },
      {
        tone: "blue",
        label: "e_max (High-Type Limit)",
        meaning: "Maximum signal high types are still willing to pay for.",
      },
    ],
    regions: [
      {
        fillTone: "emeraldSoft",
        strokeTone: "emerald",
        label: "Separating Zone (e_min, e_max)",
        meaning: "Interval of credible signal levels where high types signal and low types do not.",
      },
    ],
  },
};

/**
 * Auto-generates a standardized self-study legend for any TikZ equilibrium-curve
 * or coordinate-plot diagram by combining live primitive inspection from
 * `getTikzDiagramScene(diagramId)` with exact axis, intersection, and region metadata.
 *
 * Returns `null` for non-curve diagrams (pure flowcharts, timelines, or architecture maps).
 */
export function generateTikzDiagramLegend(diagramId: TikzDiagramId): TikzAutoLegend | null {
  const blueprint = CURVE_LEGEND_BLUEPRINTS[diagramId];
  const scene = getTikzDiagramScene(diagramId);

  const axisCount = scene.primitives.filter(
    (p) => p.type === "line" && p.stroke === "axis"
  ).length;
  const curveCount = scene.primitives.filter(
    (p) =>
      (p.type === "line" || p.type === "path") &&
      Boolean(p.stroke) &&
      !["axis", "border", "muted"].includes(p.stroke ?? "")
  ).length;
  const pointCount = scene.primitives.filter(
    (p) => p.type === "circle" && p.r <= 8
  ).length;
  const regionCount = scene.primitives.filter(
    (p) =>
      p.type === "polygon" ||
      (p.type === "path" && Boolean(p.fill) && p.fill !== "none") ||
      (p.type === "rect" &&
        Boolean(p.fill) &&
        p.fill !== "none" &&
        p.fill !== "paper" &&
        p.fill !== "tint")
  ).length;

  if (!blueprint) {
    return null;
  }

  return {
    diagramId,
    axes: blueprint.axes,
    curves: blueprint.curves,
    intersections: blueprint.intersections,
    regions: blueprint.regions,
    detectedCounts: {
      axes: axisCount,
      curves: curveCount,
      points: pointCount,
      regions: regionCount,
    },
  };
}
