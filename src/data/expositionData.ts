import {
  ADDITIONAL_GLOSSARY_ENTRIES,
  ADDITIONAL_INTUITION_MATH_PAIRS,
  WEEKLY_COMPANION_DERIVATIONS,
} from "./expositionExpansionData";
import { COMPREHENSIVE_GLOSSARY_EXPANSION } from "./glossaryExpansionData";

export { WEEKLY_COMPANION_DERIVATIONS };

export interface GlossaryEntry {
  id: string;
  term: string;
  aliases?: string[];
  shortDefinition: string;
  formulaLatex?: string;
  strategicTakeaway: string;
  relatedWeekId: number;
}

export interface DerivationStep {
  stepNumber: number;
  label: string;
  goal: string;
  mathLatex: string;
  intuition: string;
  checkpointNote?: string;
}

export interface WorkedDerivation {
  weekId: number;
  title: string;
  subtitle: string;
  problemPrompt: string;
  steps: DerivationStep[];
  finalResultLatex: string;
  finalTakeaway: string;
}

export interface IntuitionMathPair {
  id: string;
  conceptTitle: string;
  managerialIntuition: string;
  formalLatex: string;
  formalReadingGuide: string;
  commonTrap: string;
}

export const GLOSSARY_LEXICON: GlossaryEntry[] = [
  {
    id: "nash-equilibrium",
    term: "Nash Equilibrium",
    aliases: ["Nash equilibria", "pure Nash equilibrium", "NE"],
    shortDefinition:
      "A strategy profile where every player is playing a best response to what all other players are doing, so no one can gain by unilaterally deviating.",
    formulaLatex: "u_i(s_i^*, s_{-i}^*) \\ge u_i(s_i, s_{-i}^*) \\quad \\forall s_i \\in S_i,\\; \\forall i",
    strategicTakeaway:
      "Treat Nash Equilibrium as a consistency filter: any forecast that is not a Nash Equilibrium will unravel as soon as one rival notices a profitable deviation.",
    relatedWeekId: 3,
  },
  {
    id: "dominant-strategy",
    term: "Dominant Strategy",
    aliases: ["strictly dominant strategy", "strictly dominant"],
    shortDefinition:
      "An action that yields a strictly higher payoff than every alternative no matter what strategies rival players choose.",
    formulaLatex: "u_i(s_i^D, s_{-i}) > u_i(s_i, s_{-i}) \\quad \\forall s_{-i} \\in S_{-i}",
    strategicTakeaway:
      "When you hold a strictly dominant strategy, you do not need to guess your rival's move—and if your rival holds one, you can predict their action with certainty.",
    relatedWeekId: 1,
  },
  {
    id: "prisoners-dilemma",
    term: "Prisoner's Dilemma",
    aliases: ["prisoners' dilemma", "social dilemma"],
    shortDefinition:
      "A simultaneous game where each player's strictly dominant strategy leads to a mutually inferior outcome compared to joint cooperation.",
    formulaLatex: "T > R > P > S \\implies (D, D) \\text{ is unique NE, yet } R > P",
    strategicTakeaway:
      "Never rely on goodwill in a one-shot Prisoner's Dilemma; escape only by altering payoffs, committing credibly, or repeating the interaction.",
    relatedWeekId: 1,
  },
  {
    id: "backward-induction",
    term: "Backward Induction",
    aliases: ["rollback", "folding back"],
    shortDefinition:
      "Solving a sequential extensive-form game by starting at the final decision nodes, identifying optimal end-stage moves, and folding payoffs back to the root.",
    formulaLatex: "a_1^* \\in \\arg\\max_{a_1} \\; u_1\\big(a_1,\\; BR_2(a_1)\\big)",
    strategicTakeaway:
      "Look forward, reason backward: evaluate every opening move by the rational reaction it triggers downstream rather than by wishful thinking.",
    relatedWeekId: 2,
  },
  {
    id: "subgame-perfect-equilibrium",
    term: "Subgame Perfect Equilibrium",
    aliases: ["SPE", "SPNE", "subgame perfection", "Subgame Perfect Nash Equilibrium"],
    shortDefinition:
      "A strategy profile that constitutes a Nash Equilibrium in every subgame of an extensive-form game, eliminating non-credible threats.",
    formulaLatex: "\\forall \\text{ subgame } \\Gamma,\\; \\sigma^*|_{\\Gamma} \\text{ is a NE of } \\Gamma",
    strategicTakeaway:
      "Threats only deter rivals if carrying them out would still be in your self-interest once the rival calls your bluff.",
    relatedWeekId: 2,
  },
  {
    id: "iesds",
    term: "IESDS",
    aliases: ["iterated elimination of strictly dominated strategies", "iterated dominance"],
    shortDefinition:
      "A step-by-step procedure that sequentially deletes actions a rational player would never choose, under common knowledge of rationality.",
    formulaLatex: "S_i^{k+1} = \\{s_i \\in S_i^k : \\nexists\\, s_i' \\in S_i^k \\text{ strictly dominating } s_i \\text{ on } S_{-i}^k\\}",
    strategicTakeaway:
      "Pruning dominated strategies shrinks complex multi-option strategic tables into clean, solvable core games.",
    relatedWeekId: 3,
  },
  {
    id: "best-response",
    term: "Best Response",
    aliases: ["best-response", "reaction function", "best responses"],
    shortDefinition:
      "The action (or set of actions) that maximizes a player's payoff given a specific belief about the strategies chosen by all rivals.",
    formulaLatex: "BR_i(s_{-i}) = \\arg\\max_{s_i \\in S_i} \\; u_i(s_i, s_{-i})",
    strategicTakeaway:
      "Intersections of rival best-response curves pinpoint simultaneous Nash Equilibria immediately.",
    relatedWeekId: 3,
  },
  {
    id: "cournot-competition",
    term: "Cournot Competition",
    aliases: ["Cournot", "Cournot duopoly", "Cournot equilibrium"],
    shortDefinition:
      "Oligopoly competition in which firms simultaneously choose output quantities (or capacities), and market price clears to match aggregate supply.",
    formulaLatex: "q_i^* = \\frac{a - c}{3b},\\qquad P^* = \\frac{a + 2c}{3}",
    strategicTakeaway:
      "Because quantities are strategic substitutes and capacity is costly to adjust, Cournot firms preserve positive margins above marginal cost.",
    relatedWeekId: 3,
  },
  {
    id: "bertrand-paradox",
    term: "Bertrand Paradox",
    aliases: ["Bertrand", "Bertrand competition"],
    shortDefinition:
      "With identical products, constant marginal costs, and no capacity limits, just two price-competing firms undercut each other down to zero economic profit.",
    formulaLatex: "p_1^* = p_2^* = c,\\qquad \\pi_1^* = \\pi_2^* = 0",
    strategicTakeaway:
      "Escape Bertrand margin collapse through product differentiation, switching costs, capacity constraints, or repeated market discipline.",
    relatedWeekId: 3,
  },
  {
    id: "mixed-strategy",
    term: "Mixed Strategy",
    aliases: ["mixed strategies", "mixed-strategy", "MSNE", "randomization"],
    shortDefinition:
      "A probability distribution over a player's pure actions, used when any predictable deterministic move would be exploited by a rival.",
    formulaLatex: "\\sigma_i \\in \\Delta(S_i),\\qquad \\sum_{s_i \\in S_i} \\sigma_i(s_i) = 1",
    strategicTakeaway:
      "Randomize intentionally in promotional pricing, security audits, and competitive launches whenever predictability creates a free target.",
    relatedWeekId: 4,
  },
  {
    id: "indifference-principle",
    term: "Indifference Principle",
    aliases: ["indifference condition"],
    shortDefinition:
      "In a Mixed Strategy Nash Equilibrium, each player chooses mixing probabilities that make the opponent indifferent across all actions played with positive probability.",
    formulaLatex: "\\mathbb{E}[u_{-i}(a \\mid p^*)] = \\mathbb{E}[u_{-i}(b \\mid p^*)]",
    strategicTakeaway:
      "Your optimal randomization probability depends on your rival's payoffs—not your own—because its purpose is to neutralize their incentive to exploit you.",
    relatedWeekId: 4,
  },
  {
    id: "credible-commitment",
    term: "Credible Commitment",
    aliases: ["strategic commitment", "burning bridges", "commitment"],
    shortDefinition:
      "A visible, irreversible action taken before a rival moves that alters your own future payoffs or restricts your options, turning a threat or promise credible.",
    formulaLatex: "u_I(\\text{Fight} \\mid K) > u_I(\\text{Accommodate} \\mid K)",
    strategicTakeaway:
      "Restricting your own future flexibility can increase your profit by reshaping how rivals expect you to respond.",
    relatedWeekId: 5,
  },
  {
    id: "discount-factor",
    term: "Discount Factor",
    aliases: ["shadow of the future", "patience factor"],
    shortDefinition:
      "A weight between 0 and 1 capturing how much a player values future payoffs relative to today, combining both interest rates and continuation probability.",
    formulaLatex: "\\delta = \\frac{p_{\\text{continue}}}{1 + r} \\in (0, 1)",
    strategicTakeaway:
      "Higher patience or more frequent interaction expands the shadow of the future and makes tacit cooperation easier to sustain.",
    relatedWeekId: 6,
  },
  {
    id: "grim-trigger",
    term: "Grim Trigger",
    aliases: ["grim trigger strategy", "trigger strategy"],
    shortDefinition:
      "A repeated-game strategy that cooperates until any rival defects once, after which it permanently reverts to the stage-game Nash punishment.",
    formulaLatex: "\\delta \\ge \\delta^* = \\frac{T - R}{T - P}",
    strategicTakeaway:
      "Grim Trigger defines the sharpest theoretical benchmark for whether tacit collusion is mathematically sustainable.",
    relatedWeekId: 6,
  },
  {
    id: "folk-theorem",
    term: "Folk Theorem",
    aliases: ["Folk theorem"],
    shortDefinition:
      "In infinitely repeated games with sufficiently patient players, almost any feasible payoff profile exceeding minimax punishment levels can be sustained as an SPNE.",
    formulaLatex: "\\exists\\, \\bar{\\delta} < 1 \\text{ s.t. } \\forall \\delta \\ge \\bar{\\delta},\\; v \\in V^* \\text{ is SPNE}",
    strategicTakeaway:
      "Long-term relationships unlock cooperative surplus—but because many equilibria exist, industry norms and focal rules matter enormously.",
    relatedWeekId: 6,
  },
  {
    id: "bid-shading",
    term: "Bid Shading",
    aliases: ["shade their bid", "shading"],
    shortDefinition:
      "Bidding strictly below one's true private valuation in a first-price sealed-bid auction to balance a lower win probability against a positive profit margin.",
    formulaLatex: "b^*(v) = \\frac{n - 1}{n}\\, v \\quad \\text{for } v_i \\stackrel{\\text{i.i.d.}}{\\sim} U[0, \\bar{v}]",
    strategicTakeaway:
      "In first-price auctions, bidding your full value guarantees zero surplus even when you win; optimal shading shrinks as the number of bidders grows.",
    relatedWeekId: 7,
  },
  {
    id: "winners-curse",
    term: "Winner's Curse",
    aliases: ["winner's curse"],
    shortDefinition:
      "In common-value auctions, winning reveals that your private estimate was the most optimistic among all bidders, causing naive bidders to systematically overpay.",
    formulaLatex: "\\mathbb{E}[V \\mid X_i = x_i,\\; X_i = \\max_j X_j] < \\mathbb{E}[V \\mid X_i = x_i]",
    strategicTakeaway:
      "Condition your bid on the event of winning—not merely on your standalone appraisal—especially in M&A, oil leases, and spectrum auctions.",
    relatedWeekId: 7,
  },
  {
    id: "revenue-equivalence",
    term: "Revenue Equivalence",
    aliases: ["Revenue Equivalence Theorem", "RET"],
    shortDefinition:
      "Under risk-neutral bidders with i.i.d. private values, any standard auction that awards the item to the highest valuation and gives zero surplus to the lowest type yields the same expected seller revenue.",
    formulaLatex: "\\mathbb{E}[R_{\\text{1st}}] = \\mathbb{E}[R_{\\text{2nd}}] = \\mathbb{E}[R_{\\text{English}}] = \\mathbb{E}[R_{\\text{Dutch}}]",
    strategicTakeaway:
      "Format choice alone does not create extra revenue unless risk aversion, affiliation, budget limits, or bidder asymmetry break the benchmark assumptions.",
    relatedWeekId: 7,
  },
  {
    id: "incentive-compatibility",
    term: "Incentive Compatibility",
    aliases: ["IC", "truth-telling", "DSIC", "BIC"],
    shortDefinition:
      "A mechanism property ensuring that reporting one's true private valuation or choosing the menu option designed for one's type maximizes utility.",
    formulaLatex: "u_i(t_i, t_{-i}) \\ge u_i(\\hat{t}_i, t_{-i}) \\quad \\forall \\hat{t}_i",
    strategicTakeaway:
      "Do not ask customers or bidders to be honest out of politeness—design prices and allocations so honesty is their most profitable choice.",
    relatedWeekId: 8,
  },
  {
    id: "vcg-mechanism",
    term: "VCG Mechanism",
    aliases: ["Vickrey-Clarke-Groves", "pivot payment"],
    shortDefinition:
      "A general truth-telling mechanism that selects the welfare-maximizing allocation and charges each participant the social externality their presence imposes on others.",
    formulaLatex: "p_i = \\sum_{j \\ne i} v_j(x_{-i}^*) - \\sum_{j \\ne i} v_j(x^*)",
    strategicTakeaway:
      "Charging each bidder the opportunity cost they impose on rivals makes truthful reporting a weakly dominant strategy even in complex multi-item settings.",
    relatedWeekId: 8,
  },
  {
    id: "nash-bargaining",
    term: "Nash Bargaining",
    aliases: ["Nash Bargaining Solution", "NBS"],
    shortDefinition:
      "The unique axiomatic split of surplus that maximizes the weighted product of each negotiator's gain above their outside option (disagreement point).",
    formulaLatex: "(u_1^*, u_2^*) = \\arg\\max_{(u_1, u_2) \\in S} \\; (u_1 - d_1)^{\\alpha}(u_2 - d_2)^{1-\\alpha}",
    strategicTakeaway:
      "Strengthening your outside option (BATNA) shifts the surplus split in your favor even when you never intend to walk away.",
    relatedWeekId: 9,
  },
  {
    id: "rubinstein-bargaining",
    term: "Rubinstein Bargaining",
    aliases: ["alternating-offers", "Rubinstein"],
    shortDefinition:
      "An infinite-horizon alternating-offers negotiation model where agreement is reached immediately in Period 1 and the more patient party captures a larger share.",
    formulaLatex: "x_1^* = \\frac{1 - \\delta_2}{1 - \\delta_1 \\delta_2},\\qquad x_2^* = \\frac{\\delta_2(1 - \\delta_1)}{1 - \\delta_1 \\delta_2}",
    strategicTakeaway:
      "Patience is bargaining power: lowering your cost of delay or raising your rival's urgency directly expands your equilibrium share.",
    relatedWeekId: 9,
  },
  {
    id: "adverse-selection",
    term: "Adverse Selection",
    aliases: ["lemons problem", "market unraveling"],
    shortDefinition:
      "Pre-contract hidden information where uninformed buyers pay average-quality prices, driving high-quality sellers out and causing the market to unravel.",
    formulaLatex: "\\bar{v}(p) = \\mathbb{E}[v \\mid c(\\theta) \\le p] < p_{\\text{high}}",
    strategicTakeaway:
      "When quality is unobservable before trade, pooled pricing subsidizes low-quality types and destroys the high-value segment unless signaling or screening intervenes.",
    relatedWeekId: 10,
  },
  {
    id: "single-crossing-condition",
    term: "Single-Crossing Condition",
    aliases: ["single-crossing", "Spence-Mirrlees"],
    shortDefinition:
      "The requirement that the marginal cost of sending a signal is strictly lower for high-quality types than for low-quality types, enabling credible separation.",
    formulaLatex: "c'_H(e) < c'_L(e) \\quad \\forall e > 0",
    strategicTakeaway:
      "A warranty, degree, or brand investment only separates strong firms from weak ones if mimicking the signal is disproportionately expensive for weak types.",
    relatedWeekId: 10,
  },
  {
    id: "moral-hazard",
    term: "Moral Hazard",
    aliases: ["hidden action", "principal-agent"],
    shortDefinition:
      "Post-contract hidden action where an agent's unobserved effort affects outcomes, creating a trade-off between providing insurance and maintaining work incentives.",
    formulaLatex: "\\max_{w(\\cdot)} \\; \\mathbb{E}[y - w(y)] \\quad \\text{s.t. (IR) and (IC): } e^* \\in \\arg\\max_e \\mathbb{E}[u(w) - c(e)]",
    strategicTakeaway:
      "When output is noisy and agents are risk-averse, high-powered bonuses motivate effort but require a risk premium to compensate for outcome volatility.",
    relatedWeekId: 10,
  },
  ...ADDITIONAL_GLOSSARY_ENTRIES,
  ...COMPREHENSIVE_GLOSSARY_EXPANSION,
];

export const GLOSSARY_BY_ID: Record<string, GlossaryEntry> = Object.fromEntries(
  GLOSSARY_LEXICON.map((entry) => [entry.id, entry])
);

export const WEEKLY_WORKED_DERIVATIONS: Record<number, WorkedDerivation> = {
  0: {
    weekId: 0,
    title: "Translating a Business Situation into a Formal Game",
    subtitle: "4-step diagnostic blueprint applied to an airline fare-launch decision",
    problemPrompt:
      "Carrier A is deciding whether to launch a $199 promotional fare on a shared route where Carrier B currently charges $299. Both carriers observe market shares quarterly. Construct the formal game representation before picking a price.",
    steps: [
      {
        stepNumber: 1,
        label: "Identify Players & Strategic Interdependence",
        goal: "Verify that payoff depends on rival reactions, not just passive market demand.",
        mathLatex: "N = \\{\\text{Carrier A},\\; \\text{Carrier B}\\}, \\quad \\pi_A = \\pi_A(p_A, p_B)",
        intuition:
          "If Carrier B ignored Carrier A's discount, standard single-firm optimization would suffice. Because B can match the fare overnight, A's profit is jointly determined by both actions.",
      },
      {
        stepNumber: 2,
        label: "Specify Action Spaces & Timing",
        goal: "Map feasible choices and whether moves happen simultaneously or sequentially.",
        mathLatex: "S_A = S_B = \\{\\text{Hold } \\$299,\\; \\text{Cut } \\$199\\}, \\quad t_A = t_B \\text{ (Simultaneous)}",
        intuition:
          "Published online fares can be matched within minutes, effectively making fare selection simultaneous unless one carrier can lock in a visible, irreversible capacity commitment.",
      },
      {
        stepNumber: 3,
        label: "Assign Payoffs & Information Structure",
        goal: "Distinguish complete information (known unit costs) from incomplete information (private costs).",
        mathLatex: "u_i: S_A \\times S_B \\to \\mathbb{R}, \\quad \\mathcal{I}_i = \\{\\text{Known } c_A, c_B\\}",
        intuition:
          "Payoffs must represent net economic profit—capturing customer switching, cannibalized full-fare seats, and load-factor margins—not raw ticket revenue.",
      },
      {
        stepNumber: 4,
        label: "Match the Game Class to Its Solution Concept",
        goal: "Route the structured game to the proper equilibrium tool.",
        mathLatex: "\\text{Simultaneous + Complete Info} \\implies \\text{Dominance / Nash Equilibrium}",
        intuition:
          "Once classified as a simultaneous complete-information game, we test for strictly dominant strategies (Class 2) and mutual best responses (Class 4) rather than assuming fixed rival pricing.",
        checkpointNote: "Diagnosis always precedes calculation: misclassifying move order or information leads to the wrong strategy.",
      },
    ],
    finalResultLatex: "\\Gamma = \\langle N,\\; (S_i)_{i\\in N},\\; (u_i)_{i\\in N},\\; \\text{Timing},\\; \\mathcal{I} \\rangle",
    finalTakeaway:
      "Every strategic problem across Classes 2–12 reduces to specifying these five elements cleanly before solving.",
  },

  1: {
    weekId: 1,
    title: "Solving the Pricing Decision: Best Responses, Dominance, and the Prisoner's Dilemma",
    subtitle: "Step-by-step verification for the Class 2 Pricing Game",
    problemPrompt:
      "Two competing firms choose prices simultaneously: Maintain or Cut. Payoffs (You, Rival) are (8, 8) if both Maintain, (2, 12) if You Maintain and Rival Cuts, (12, 2) if You Cut and Rival Maintains, and (4, 4) if both Cut. Solve the game without guessing what your rival will do, and check whether it is a Prisoner's Dilemma.",
    steps: [
      {
        stepNumber: 1,
        label: "Best Response When Rival Maintains",
        goal: "Hold Rival = Maintain fixed and compare your own (row) payoffs.",
        mathLatex: "12 > 8 \\implies \\text{Best response is Cut}",
        intuition:
          "If your rival maintains price, maintaining gives you 8 while cutting gives you 12. Cut beats Maintain.",
      },
      {
        stepNumber: 2,
        label: "Best Response When Rival Cuts",
        goal: "Hold Rival = Cut fixed and compare your own (row) payoffs.",
        mathLatex: "4 > 2 \\implies \\text{Best response is Cut}",
        intuition:
          "If your rival cuts price, maintaining leaves you at 2 while cutting gives you 4. Cut beats Maintain here as well.",
      },
      {
        stepNumber: 3,
        label: "Establish Strict Dominance for Both Firms",
        goal: "Confirm Cut is optimal against every rival action, so both firms cut.",
        mathLatex: "\\text{Cut beats Maintain in both columns (You) and both rows (Rival)} \\implies (4, 4)",
        intuition:
          "Because Cut is strictly dominant for both symmetric firms, neither needs to guess what the other will do—both end at mutual price cutting (4, 4).",
      },
      {
        stepNumber: 4,
        label: "Verify the Prisoner's Dilemma Ordering",
        goal: "Compare mutual maintenance against the dominant-strategy outcome.",
        mathLatex: "T = 12 > R = 8 > P = 4 > S = 2 \\quad (\\text{with } 8 > 4)",
        intuition:
          "Mutual maintenance gives each firm 8, which beats mutual cutting (4). Individually rational choices lead to a collectively worse outcome—provided the underlying business assumptions support this ranking.",
        checkpointNote: "Do not label a real pricing war a Prisoner's Dilemma until all four payoff rankings are defended.",
      },
    ],
    finalResultLatex: "(\\text{Cut},\\; \\text{Cut}) \\text{ with payoffs } (4, 4) < (8, 8)",
    finalTakeaway:
      "Model the game, compare one player's payoffs at a time, identify dominance, and test the assumptions that could reverse the ranking.",
  },

  2: {
    weekId: 2,
    title: "Solving an Entry-Deterrence Tree by Backward Induction",
    subtitle: "Separating Subgame Perfect Equilibrium from non-credible threats",
    problemPrompt:
      "An Entrant (E) chooses Enter or Stay Out. If E enters, an Incumbent (I) chooses Fight or Accommodate. Payoffs (E, I) are: Stay Out → (0, 6); (Enter, Accommodate) → (3, 3); (Enter, Fight) → (-2, 1). Find all Nash Equilibria and isolate the unique SPNE.",
    steps: [
      {
        stepNumber: 1,
        label: "Isolate the Terminal Subgame (Incumbent's Node)",
        goal: "Evaluate the Incumbent's rational choice conditional on Entry having already occurred.",
        mathLatex: "u_I(\\text{Accommodate} \\mid \\text{Enter}) = 3 > 1 = u_I(\\text{Fight} \\mid \\text{Enter})",
        intuition:
          "Once the Entrant is already inside the market, launching a costly price war drops the Incumbent's profit from 3 to 1. Rational self-interest forces Accommodation.",
      },
      {
        stepNumber: 2,
        label: "Fold the Subgame Value Back to the Root",
        goal: "Replace the post-entry subgame with its equilibrium payoff vector (3, 3).",
        mathLatex: "\\text{Enter} \\leadsto (3, 3), \\qquad \\text{Stay Out} \\leadsto (0, 6)",
        intuition:
          "Anticipating that the Incumbent will rationally accommodate, the Entrant ignores any cheap-talk promise to fight and compares 3 against 0.",
      },
      {
        stepNumber: 3,
        label: "Solve the Root Decision for the First Mover",
        goal: "Maximize the Entrant's folded payoff.",
        mathLatex: "u_E(\\text{Enter},\\; \\text{Accommodate}) = 3 > 0 = u_E(\\text{Stay Out})",
        intuition:
          "Entry strictly dominates staying out once the Incumbent's non-credible threat is stripped away.",
      },
      {
        stepNumber: 4,
        label: "Contrast with the Non-Credible Nash Equilibrium",
        goal: "Verify why (Stay Out, Fight) is a Nash Equilibrium yet fails Subgame Perfection.",
        mathLatex: "(\\text{Stay Out}, \\text{Fight}) \\in \\text{NE}, \\quad \\text{but } \\text{Fight} \\notin BR_I(\\text{Enter})",
        intuition:
          "Along the path of Stay Out, the Incumbent never has to execute Fight, so (Stay Out, Fight) technically satisfies Nash Equilibrium—but it relies on an empty bluff off the equilibrium path.",
        checkpointNote: "Always specify a full strategy for every decision node, even nodes not reached in equilibrium.",
      },
    ],
    finalResultLatex: "\\text{Unique SPNE} = (\\text{Enter},\\; \\text{Accommodate}) \\implies (u_E^*, u_I^*) = (3, 3)",
    finalTakeaway:
      "Backward induction filters out empty threats by demanding optimality at every decision node, on or off the equilibrium path.",
  },

  3: {
    weekId: 3,
    title: "Deriving Cournot Duopoly Equilibrium from Best-Response Curves",
    subtitle: "Simultaneous quantity competition with linear demand P = a − b(q₁ + q₂)",
    problemPrompt:
      "Two symmetric firms face inverse market demand P(Q) = 100 − Q with constant marginal cost c = 10. Firms choose quantities q₁, q₂ simultaneously. Derive each firm's best-response function and the unique Cournot Nash Equilibrium.",
    steps: [
      {
        stepNumber: 1,
        label: "Write Firm 1's Profit Function Holding Rival Output Fixed",
        goal: "Express Firm 1's profit as a concave function of q₁ given rival output q₂.",
        mathLatex: "\\pi_1(q_1, q_2) = (100 - q_1 - q_2 - 10)\\,q_1 = (90 - q_2)q_1 - q_1^2",
        intuition:
          "Every extra unit Firm 2 puts on the market shifts Firm 1's residual demand intercept downward by 1 dollar.",
      },
      {
        stepNumber: 2,
        label: "Apply the First-Order Condition for Best Response",
        goal: "Differentiate with respect to q₁ and set marginal profit to zero.",
        mathLatex: "\\frac{\\partial \\pi_1}{\\partial q_1} = 90 - q_2 - 2q_1 = 0 \\implies q_1^*(q_2) = 45 - \\frac{1}{2}q_2",
        intuition:
          "Notice the negative slope (−1/2): quantities are strategic substitutes—when a rival expands output, your optimal move is to pull back half as much.",
      },
      {
        stepNumber: 3,
        label: "Solve the Simultaneous System via Symmetry",
        goal: "Intersect q₁*(q₂) and q₂*(q₁) by setting q₁* = q₂* = q*.",
        mathLatex: "q^* = 45 - \\frac{1}{2}q^* \\implies \\frac{3}{2}q^* = 45 \\implies q_1^* = q_2^* = 30",
        intuition:
          "At (30, 30), each firm is simultaneously on its own best-response curve, leaving zero incentive for unilateral output adjustment.",
      },
      {
        stepNumber: 4,
        label: "Compute Equilibrium Price, Profit, and Benchmark Comparison",
        goal: "Evaluate market outcomes and compare against monopoly (Q_M = 45) and Bertrand (Q_C = 90).",
        mathLatex: "Q^* = 60,\\quad P^* = 100 - 60 = 40,\\quad \\pi_1^* = \\pi_2^* = (40 - 10)\\cdot 30 = 900",
        intuition:
          "Cournot lands cleanly between cartel monopoly ($2,025 joint profit) and Bertrand marginal-cost collapse ($0 profit), yielding $1,800 industry profit.",
        checkpointNote: "General closed form for symmetric Cournot: q* = (a − c)/(3b) and π* = (a − c)²/(9b).",
      },
    ],
    finalResultLatex: "(q_1^*, q_2^*) = (30, 30),\\quad P^* = 40,\\quad \\pi_i^* = 900",
    finalTakeaway:
      "Intersecting best-response functions is the universal algebraic engine for finding simultaneous Nash Equilibria in continuous strategy spaces.",
  },

  4: {
    weekId: 4,
    title: "Computing a Mixed-Strategy Nash Equilibrium via Indifference",
    subtitle: "Solving an asymmetric promotional-pricing game with no pure NE",
    problemPrompt:
      "A boutique brand (Row) chooses Regular (R) or Sale (S) with probabilities (p, 1−p). A rival discounter (Col) chooses Match (M) or Hold (H) with probabilities (q, 1−q). Payoffs: (R,M)=(1,4), (R,H)=(5,1), (S,M)=(3,0), (S,H)=(2,3). Derive (p*, q*).",
    steps: [
      {
        stepNumber: 1,
        label: "Confirm No Pure-Strategy Nash Equilibrium Exists",
        goal: "Trace best-response cycles around the 2×2 matrix.",
        mathLatex: "(R,M) \\to (S,M) \\to (S,H) \\to (R,H) \\to (R,M)",
        intuition:
          "Best responses loop endlessly: any deterministic pricing calendar becomes an open target that the rival immediately exploits.",
      },
      {
        stepNumber: 2,
        label: "Solve for Row's Mixing Probability p* Using Column's Payoffs",
        goal: "Set Column's expected payoff from Match equal to Hold.",
        mathLatex: "\\mathbb{E}[u_C(M \\mid p)] = 4p + 0(1-p) = 1p + 3(1-p) = \\mathbb{E}[u_C(H \\mid p)]",
        intuition:
          "Remember the crucial reversal: to find YOUR mixing rate p*, you equate the OTHER player's expected payoffs so they cannot profit by leaning toward Match or Hold.",
      },
      {
        stepNumber: 3,
        label: "Algebraically Isolate p* and Then Repeat for q*",
        goal: "Solve 4p = 3 − 2p for p*, and equate Row's expected payoffs for q*.",
        mathLatex: "6p^* = 3 \\implies p^* = \\frac{1}{2};\\qquad 1q + 5(1-q) = 3q + 2(1-q) \\implies 5 - 4q = 2 + q \\implies q^* = \\frac{3}{5}",
        intuition:
          "Row runs Regular 50% of the time and Sale 50%; Column Matches 60% of the time and Holds 40%.",
      },
      {
        stepNumber: 4,
        label: "Compute Equilibrium Expected Payoffs",
        goal: "Plug q* = 3/5 into either of Row's pure-action expected payoffs (they are identical by construction).",
        mathLatex: "\\mathbb{E}[u_R^*] = 5 - 4\\left(\\frac{3}{5}\\right) = 2.6,\\qquad \\mathbb{E}[u_C^*] = 4\\left(\\frac{1}{2}\\right) = 2.0",
        intuition:
          "Because both pure strategies yield the exact same expected return at the mixed equilibrium, any unilateral change in mixing frequency yields zero gain.",
        checkpointNote: "Comparative-statics surprise: raising Row's payoff at (R,H) changes Column's mixing q*, not Row's own p*!",
      },
    ],
    finalResultLatex: "p^* = 0.50,\\quad q^* = 0.60,\\quad (\\mathbb{E}[u_R^*],\\; \\mathbb{E}[u_C^*]) = (2.6,\\; 2.0)",
    finalTakeaway:
      "Your optimal randomization weights are calibrated to your rival's payoff matrix to eliminate their incentive to exploit you.",
  },

  5: {
    weekId: 5,
    title: "Calculating the Minimum Sunk Commitment Needed to Deter Entry",
    subtitle: "3-stage Stackelberg/Dixit capacity pre-commitment model",
    problemPrompt:
      "Without pre-commitment, an Incumbent earns 3 from Accommodating and 1 from Fighting an Entrant (so Entry occurs, giving Incumbent 3 instead of monopoly profit 8). Suppose installing irreversible excess capacity K costs c(K) = K up front, leaves Accommodate profit at 3 − K, and reduces Fight war cost so Fight profit becomes 1 + 2K. Find the optimal K.",
    steps: [
      {
        stepNumber: 1,
        label: "Write the Stage-2 Credibility Condition",
        goal: "Find the minimum capacity K such that Fighting beats Accommodating if Entry occurs.",
        mathLatex: "u_I(\\text{Fight} \\mid K) > u_I(\\text{Accommodate} \\mid K) \\iff 1 + 2K > 3 - K",
        intuition:
          "Commitment works only if sunk capacity shifts the Incumbent's own post-entry incentives enough to make fighting genuinely self-interested.",
      },
      {
        stepNumber: 2,
        label: "Solve for the Credibility Threshold K_min",
        goal: "Rearrange the strict inequality for K.",
        mathLatex: "3K > 2 \\implies K > \\frac{2}{3} \\approx 0.67",
        intuition:
          "Any capacity investment below 0.67 is wasted money: the Entrant still sees that Accommodation pays more than Fighting and enters anyway.",
      },
      {
        stepNumber: 3,
        label: "Verify Entrant Deterrence at K > 2/3",
        goal: "Check that the Entrant stays out once Fight is credible.",
        mathLatex: "u_E(\\text{Enter},\\; \\text{Fight}) = -2 < 0 = u_E(\\text{Stay Out})",
        intuition:
          "Because the threat to fight is now genuine, the Entrant rationally stays out—meaning the Incumbent never actually has to fight a price war.",
      },
      {
        stepNumber: 4,
        label: "Check Stage-0 Profitability of Commitment",
        goal: "Ensure monopoly profit minus sunk cost exceeds the no-commitment Accommodation payoff of 3.",
        mathLatex: "\\pi_I(\\text{Commit } K = 0.7) = 8 - 0.7 = 7.3 > 3 = \\pi_I(\\text{No Commit})",
        intuition:
          "Spending 0.7 on visible, irreversible capacity protects a monopoly profit of 8—gaining +4.3 net surplus over passive accommodation.",
        checkpointNote: "Commitment must be (1) visible, (2) irreversible, and (3) cheaper than the strategic gain it unlocks.",
      },
    ],
    finalResultLatex: "K^* = \\frac{2}{3} + \\varepsilon \\implies \\text{Entry Deterred},\\quad \\pi_I^* \\approx 7.33 > 3",
    finalTakeaway:
      "Strategic commitment succeeds when a visible, irreversible up-front action flips your own Stage-2 best response.",
  },

  6: {
    weekId: 6,
    title: "Deriving the Critical Patience Threshold for Tacit Collusion",
    subtitle: "Grim Trigger sustainability in an infinitely repeated Prisoner's Dilemma",
    problemPrompt:
      "Two duopolists play an infinitely repeated pricing game with discount factor δ ∈ (0, 1). Stage payoffs are: Mutual High Price R = 10, Undercutting Temptation T = 15, Mutual Price War P = 4, Sucker Payoff S = 0. Derive the minimum δ* sustaining cooperation under Grim Trigger.",
    steps: [
      {
        stepNumber: 1,
        label: "Compute Present Value of Eternal Cooperation",
        goal: "Sum the geometric series of earning R = 10 in every period t = 0, 1, 2, …",
        mathLatex: "V_{\\text{coop}} = R + \\delta R + \\delta^2 R + \\cdots = \\frac{R}{1 - \\delta} = \\frac{10}{1 - \\delta}",
        intuition:
          "Staying cooperative generates a steady stream of healthy margins across every future period, discounted by δ.",
      },
      {
        stepNumber: 2,
        label: "Compute Present Value of Optimal One-Shot Deviation",
        goal: "Earn Temptation T = 15 today, followed by permanent punishment P = 4 starting tomorrow.",
        mathLatex: "V_{\\text{dev}} = T + \\delta P + \\delta^2 P + \\cdots = T + \\frac{\\delta P}{1 - \\delta} = 15 + \\frac{4\\delta}{1 - \\delta}",
        intuition:
          "Cheating yields a one-time windfall of +5 today, but destroys all future industry margins forever after.",
      },
      {
        stepNumber: 3,
        label: "Impose the Incentive-Compatibility Inequality",
        goal: "Require V_coop ≥ V_dev and clear the denominator (1 − δ) > 0.",
        mathLatex: "\\frac{R}{1 - \\delta} \\ge T + \\frac{\\delta P}{1 - \\delta} \\iff R \\ge (1 - \\delta)T + \\delta P",
        intuition:
          "Multiply through by (1 − δ): the steady cooperative payoff must beat the weighted blend of today's cheating gain and tomorrow's punishment.",
      },
      {
        stepNumber: 4,
        label: "Isolate the Critical Threshold δ*",
        goal: "Solve directly for δ and substitute R = 10, T = 15, P = 4.",
        mathLatex: "\\delta \\ge \\delta^* = \\frac{T - R}{T - P} = \\frac{15 - 10}{15 - 4} = \\frac{5}{11} \\approx 0.455",
        intuition:
          "Whenever both firms value next period at least 45.5% as much as today, the long-term loss from a price war outweighs the one-shot temptation to undercut.",
        checkpointNote: "Notice the ratio: numerator (T − R) is cheating gain; denominator (T − P) scales with punishment severity.",
      },
    ],
    finalResultLatex: "\\delta^* = \\frac{T - R}{T - P} = \\frac{5}{11} \\approx 0.455",
    finalTakeaway:
      "Cooperation holds when the future punishment loss δ(R − P)/(1 − δ) outweighs the immediate cheating windfall (T − R).",
  },

  7: {
    weekId: 7,
    title: "Deriving Optimal Bid Shading in a First-Price Sealed-Bid Auction",
    subtitle: "Symmetric Bayes-Nash Equilibrium for n bidders with valuations vᵢ ~ U[0, 1]",
    problemPrompt:
      "n risk-neutral bidders draw independent private valuations vᵢ ~ U[0, 1] in a First-Price Sealed-Bid auction. Assuming rivals follow a symmetric linear bidding rule b(v) = αv, derive the unique equilibrium shading factor α*.",
    steps: [
      {
        stepNumber: 1,
        label: "Express Win Probability as a Function of Bid b",
        goal: "Compute the probability that b beats all n − 1 rivals bidding αvⱼ.",
        mathLatex: "P(\\text{Win} \\mid b) = \\prod_{j \\ne i} P\\!\\left(\\alpha v_j < b\\right) = \\left(\\frac{b}{\\alpha}\\right)^{n-1}",
        intuition:
          "Because each rival bids fraction α of their value, your bid b beats a rival whenever their valuation falls below b/α.",
      },
      {
        stepNumber: 2,
        label: "Formulate Expected Surplus (Margin × Win Probability)",
        goal: "Multiply your profit upon winning (v − b) by the probability of winning.",
        mathLatex: "\\mathbb{E}[\\pi_i(b \\mid v)] = (v - b)\\left(\\frac{b}{\\alpha}\\right)^{n-1}",
        intuition:
          "This captures the fundamental first-price trade-off: shading lower widens margin (v − b) but shrinks your chance of winning.",
      },
      {
        stepNumber: 3,
        label: "Maximize Expected Profit via the First-Order Condition",
        goal: "Differentiate with respect to b and set the derivative to zero.",
        mathLatex: "\\frac{\\partial \\mathbb{E}[\\pi_i]}{\\partial b} = \\frac{1}{\\alpha^{n-1}}\\Big[-b^{n-1} + (n-1)(v-b)b^{n-2}\\Big] = 0",
        intuition:
          "At the optimum, the marginal profit lost by raising your bid $1 exactly offsets the extra surplus from winning slightly more often.",
      },
      {
        stepNumber: 4,
        label: "Solve for b*(v) and Confirm Symmetric Equilibrium",
        goal: "Divide by b^{n-2} > 0 and solve for b.",
        mathLatex: "-b + (n-1)v - (n-1)b = 0 \\implies n b^* = (n-1)v \\implies b^*(v) = \\frac{n-1}{n}\\,v",
        intuition:
          "Notice α cancelled out completely! With n = 2 bidders, you shade 50%; with n = 5, you bid 80%; as n → ∞, bids converge to true value v.",
        checkpointNote: "Expected seller revenue equals E[b*(v_(1))] = (n−1)/(n+1) — identical to a Second-Price Vickrey auction (Revenue Equivalence).",
      },
    ],
    finalResultLatex: "b^*(v) = \\frac{n - 1}{n}\\,v, \\qquad \\mathbb{E}[\\text{Revenue}] = \\frac{n - 1}{n + 1}",
    finalTakeaway:
      "In a First-Price auction, equilibrium bids exactly equal your expected value of the highest competing valuation conditional on winning.",
  },

  8: {
    weekId: 8,
    title: "Deriving the Optimal Screening Menu (Second-Degree Price Discrimination)",
    subtitle: "Two-type principal-agent mechanism with IC and IR constraints",
    problemPrompt:
      "A SaaS platform serves High types (θ_H = 10, share λ = 0.5) and Low types (θ_L = 6, share 1 − λ = 0.5). Utility is θ√q − t and delivery cost is c(q) = q. Design the profit-maximizing menu {(q_L, t_L), (q_H, t_H)}.",
    steps: [
      {
        stepNumber: 1,
        label: "Identify the Two Binding Constraints",
        goal: "Pin down Low-type participation (IR_L) and High-type truth-telling (IC_H).",
        mathLatex: "\\text{(IR}_L\\text{)}: \\; t_L = \\theta_L\\sqrt{q_L}, \\qquad \\text{(IC}_H\\text{)}: \\; t_H = \\theta_H\\sqrt{q_H} - (\\theta_H - \\theta_L)\\sqrt{q_L}",
        intuition:
          "You extract every dollar from the Low type, but you must leave the High type an 'information rent' of (θ_H − θ_L)√q_L so they do not masquerade as Low.",
      },
      {
        stepNumber: 2,
        label: "Substitute Transfers into Expected Seller Profit",
        goal: "Express expected profit purely as a function of quantities q_H and q_L.",
        mathLatex: "\\mathbb{E}[\\Pi] = \\lambda\\big(\\theta_H\\sqrt{q_H} - q_H\\big) + (1-\\lambda)\\big(\\theta_L\\sqrt{q_L} - q_L\\big) - \\lambda(\\theta_H - \\theta_L)\\sqrt{q_L}",
        intuition:
          "Notice the third term: expanding the Low-tier bundle q_L makes mimicking more tempting, forcing you to give a bigger discount to every High-type customer.",
      },
      {
        stepNumber: 3,
        label: "Optimize Top-Tier Quality (No Distortion at the Top)",
        goal: "Take the first-order condition with respect to q_H.",
        mathLatex: "\\frac{\\theta_H}{2\\sqrt{q_H^*}} = 1 \\implies q_H^* = \\left(\\frac{10}{2}\\right)^2 = 25",
        intuition:
          "Because nobody above High wants to imitate High, you supply the exact first-best efficient bundle to top-tier customers.",
      },
      {
        stepNumber: 4,
        label: "Optimize Low-Tier Quality (Downward Quality Distortion)",
        goal: "Take the first-order condition with respect to q_L using λ = 0.5, θ_H = 10, θ_L = 6.",
        mathLatex: "\\frac{\\theta_L - \\frac{\\lambda}{1-\\lambda}(\\theta_H - \\theta_L)}{2\\sqrt{q_L^*}} = 1 \\implies \\frac{6 - 1(4)}{2\\sqrt{q_L^*}} = 1 \\implies q_L^* = 1 < 9 = q_L^{\\text{FB}}",
        intuition:
          "The seller deliberately degrades the economy tier from 9 down to 1—not out of spite, but to shrink the information rent paid to High-type buyers.",
        checkpointNote: "This exact mechanism explains airline legroom, SaaS feature gates, and enterprise tiering.",
      },
    ],
    finalResultLatex: "q_H^* = 25 \\text{ (Efficient)},\\qquad q_L^* = 1 \\text{ (Distorted Downward)}",
    finalTakeaway:
      "Optimal screening obeys two golden rules: zero distortion at the top, and deliberate downward distortion on lower tiers to curb information rents.",
  },

  9: {
    weekId: 9,
    title: "Solving Rubinstein Alternating-Offers Bargaining by Stationarity",
    subtitle: "Exact infinite-horizon equilibrium shares with asymmetric patience (δ₁, δ₂)",
    problemPrompt:
      "Two firms split a $100M merger synergy via alternating offers. Firm 1 proposes in odd periods (discount factor δ₁ = 0.8); Firm 2 proposes in even periods (δ₂ = 0.6). Derive the unique SPNE split in Period 1.",
    steps: [
      {
        stepNumber: 1,
        label: "Define Stationary Subgame Values",
        goal: "Let M₁ be Firm 1's share when Firm 1 proposes, and M₂ be Firm 2's share when Firm 2 proposes.",
        mathLatex: "\\text{Odd periods: } (M_1,\\; 1 - M_1), \\qquad \\text{Even periods: } (1 - M_2,\\; M_2)",
        intuition:
          "Because an infinite horizon looks structurally identical every two periods, the equilibrium division whenever the same player proposes must repeat.",
      },
      {
        stepNumber: 2,
        label: "Apply Responder Indifference in Period 1 & Period 2",
        goal: "Each proposer offers the responder just enough to equal their discounted value of waiting one turn.",
        mathLatex: "1 - M_1 = \\delta_2 M_2 \\qquad \\text{and} \\qquad 1 - M_2 = \\delta_1 M_1",
        intuition:
          "Firm 1 offers Firm 2 exactly δ₂M₂—any less gets rejected, any more wastes surplus. By symmetry, Firm 2 would offer Firm 1 exactly δ₁M₁ in Period 2.",
      },
      {
        stepNumber: 3,
        label: "Solve the Two Linear Equations Simultaneously",
        goal: "Substitute M₂ = 1 − δ₁M₁ into the first equation.",
        mathLatex: "1 - M_1 = \\delta_2(1 - \\delta_1 M_1) \\implies M_1(1 - \\delta_1\\delta_2) = 1 - \\delta_2 \\implies M_1^* = \\frac{1 - \\delta_2}{1 - \\delta_1\\delta_2}",
        intuition:
          "Agreement happens immediately in Period 1 with zero wasteful delay—yet the threat of future patience determines every dollar of the split.",
      },
      {
        stepNumber: 4,
        label: "Evaluate with δ₁ = 0.8, δ₂ = 0.6 on the $100M Pie",
        goal: "Plug in the discount factors and inspect the patience advantage.",
        mathLatex: "M_1^* = \\frac{1 - 0.6}{1 - (0.8)(0.6)} = \\frac{0.40}{0.52} \\approx 76.9\\%, \\qquad 1 - M_1^* \\approx 23.1\\%",
        intuition:
          "Firm 1 captures $76.9M while impatient Firm 2 accepts $23.1M immediately—illustrating how both first-mover timing and superior patience compound.",
        checkpointNote: "As offer intervals shrink (δ₁, δ₂ → 1), the first-mover edge vanishes and shares depend purely on relative patience ratios.",
      },
    ],
    finalResultLatex: "x_1^* = \\frac{1 - \\delta_2}{1 - \\delta_1\\delta_2} \\approx 76.9\\%, \\qquad x_2^* \\approx 23.1\\%",
    finalTakeaway:
      "In complete-information bargaining, strikes and delays do not occur in equilibrium—relative patience dictates the immediate split.",
  },

  10: {
    weekId: 10,
    title: "Finding the Separating Signaling Band in Spence's Job Market",
    subtitle: "Solving the two Incentive-Compatibility bounds via Single-Crossing",
    problemPrompt:
      "High-productivity workers produce y_H = 100 and incur education cost c_H(e) = 10e. Low-productivity workers produce y_L = 40 and incur c_L(e) = 20e. Education adds zero productivity directly. Find the exact threshold range e* that sustains a separating equilibrium.",
    steps: [
      {
        stepNumber: 1,
        label: "Verify the Single-Crossing Condition",
        goal: "Confirm education is strictly cheaper per unit for High types than for Low types.",
        mathLatex: "c'_H(e) = 10 < 20 = c'_L(e)",
        intuition:
          "Without this cost gap, any signal profitable for a High type would be equally profitable for a Low type to copy, making separation impossible.",
      },
      {
        stepNumber: 2,
        label: "Enforce Low-Type Non-Mimicking (IC_L)",
        goal: "Ensure Low types prefer earning w_L = 40 with e = 0 over paying 20e* to earn w_H = 100.",
        mathLatex: "40 \\ge 100 - 20e^* \\implies 20e^* \\ge 60 \\implies e^* \\ge 3",
        intuition:
          "The signal must be demanding enough (at least 3 units) that Low types lose money if they try to mimic High types.",
      },
      {
        stepNumber: 3,
        label: "Enforce High-Type Willingness to Signal (IC_H)",
        goal: "Ensure High types prefer paying 10e* for w_H = 100 over taking w_L = 40 with e = 0.",
        mathLatex: "100 - 10e^* \\ge 40 \\implies 10e^* \\le 60 \\implies e^* \\le 6",
        intuition:
          "If the credential bar exceeds 6 units, even High types abandon the signal because its cost eats up the entire $60 wage premium.",
      },
      {
        stepNumber: 4,
        label: "Identify the Least-Cost (Riley) Separating Equilibrium",
        goal: "Combine both bounds to pinpoint the socially least wasteful separating threshold.",
        mathLatex: "e^* \\in [3,\\; 6], \\qquad e_{\\text{Riley}}^* = 3 \\implies u_H^* = 100 - 30 = 70,\\; u_L^* = 40",
        intuition:
          "Every e* in [3, 6] separates types, but e* = 3 is the minimal credible credential—High types burn $30 of signaling cost solely to prove their type.",
        checkpointNote: "Signals work precisely because they are costly in a way that hurts weak types disproportionately more.",
      },
    ],
    finalResultLatex: "3 \\le e^* \\le 6 \\quad \\text{(Least-cost separating threshold: } e_{\\text{Riley}}^* = 3\\text{)}",
    finalTakeaway:
      "Credible separation exists if and only if the signaling bar falls inside the gap opened by the single-crossing cost differential.",
  },

  11: {
    weekId: 11,
    title: "Four-Stage Executive Game Audit on a Platform Launch",
    subtitle: "Synthesizing equilibrium diagnosis, commitment, repetition, and asymmetric info",
    problemPrompt:
      "An enterprise AI platform enters a duopoly market with high switching costs, private enterprise willingness-to-pay, and quarterly contract renewals. Walk through the 4-stage Strategic Synthesis audit to construct a complete go-to-market design.",
    steps: [
      {
        stepNumber: 1,
        label: "Phase I — Map the Stage Game & Baseline Equilibrium",
        goal: "Identify players, timing, and whether raw price competition triggers a Bertrand trap.",
        mathLatex: "\\text{Homogeneous price cut} \\implies p_1^* = p_2^* = c \\text{ (Zero Margin)}",
        intuition:
          "Competing head-on with undifferentiated pricing invites instant retaliation; differentiation or capacity framing is required to move from Bertrand toward Cournot margins.",
      },
      {
        stepNumber: 2,
        label: "Phase II — Shape Rival Behavior via Commitment & Repetition",
        goal: "Test whether irreversible R&D commitment or repeated-game patience stabilizes pricing.",
        mathLatex: "\\delta_{\\text{quarterly}} \\ge \\frac{T - R}{T - P} \\quad \\text{and} \\quad \\text{Visible Ecosystem Lock-in } K > K_{\\min}",
        intuition:
          "Frequent quarterly renewals raise effective δ, while public API standards and long-term compute commitments deter aggressive incumbent price wars.",
      },
      {
        stepNumber: 3,
        label: "Phase III — Design Rules, Menus & Credible Signals",
        goal: "Segment hidden enterprise valuations via IC/IR menus and overcome quality skepticism.",
        mathLatex: "q_H^* = q_H^{\\text{FB}},\\quad q_L^* < q_L^{\\text{FB}},\\quad \\text{SLA Guarantee } e^* \\in [e_{\\min}, e_{\\max}]",
        intuition:
          "Offer an unthrottled Enterprise tier alongside a feature-gated Starter tier (screening), backed by an outcome-linked SLA refund guarantee only a reliable vendor can afford (signaling).",
      },
      {
        stepNumber: 4,
        label: "Phase IV — Stress-Test Against Unilateral Deviations",
        goal: "Verify no stakeholder—rival, buyer, or sales agent—profits from deviating.",
        mathLatex: "\\forall i \\in \\{\\text{Rival},\\; \\text{Buyer},\\; \\text{Agent}\\},\\; u_i(s_i^*, s_{-i}^*) \\ge u_i(s_i', s_{-i}^*)",
        intuition:
          "A strategy is executive-ready only when it passes the Nash check across every counterparty simultaneously.",
        checkpointNote: "Winning strategists do not just play the given game better—they redesign the game's timing, rules, and information.",
      },
    ],
    finalResultLatex: "\\text{Diagnose (I)} \\to \\text{Shape Incentives (II)} \\to \\text{Design Mechanisms (III)} \\to \\text{Verify No Regret (IV)}",
    finalTakeaway:
      "Strategic mastery integrates all 11 weeks into one disciplined loop: diagnose the equilibrium first, then reshape the rules to move the equilibrium in your favor.",
  },
};

export const WEEKLY_INTUITION_MATH_PAIRS: Record<number, IntuitionMathPair[]> = {
  0: [
    {
      id: "w0-interdependence",
      conceptTitle: "Strategic Interdependence vs. Isolated Optimization",
      managerialIntuition:
        "In single-firm microeconomics, you optimize against a passive demand curve. In game theory, every choice you make reshapes the profit landscape of intelligent competitors who will react.",
      formalLatex: "\\max_{s_i \\in S_i} \\; u_i(s_i, s_{-i}) \\quad \\text{where } s_{-i} = BR_{-i}(s_i)",
      formalReadingGuide:
        "Choose your strategy s_i from feasible set S_i to maximize your payoff u_i, accounting for rival strategies s_{-i} responding optimally.",
      commonTrap:
        "Treating rival prices or launch schedules as fixed parameters when evaluating a disruptive move.",
    },
    {
      id: "w0-common-knowledge",
      conceptTitle: "Common Knowledge of Rationality",
      managerialIntuition:
        "It is not enough that you are rational and your rival is rational—you must know that they know that you know everyone maximizes their own payoff.",
      formalLatex: "K_i(\\text{Rat}) \\land K_i K_j(\\text{Rat}) \\land K_i K_j K_i(\\text{Rat}) \\cdots",
      formalReadingGuide:
        "Player i knows rationality holds, knows player j knows it, and so on up the hierarchy of mutual beliefs.",
      commonTrap:
        "Assuming rivals will play irrationally out of spite without modeling reputation or behavioral payoffs explicitly.",
    },
    {
      id: "w0-taxonomy",
      conceptTitle: "Timing & Information Taxonomy",
      managerialIntuition:
        "Before touching equations, classify two dimensions: do players move simultaneously or sequentially, and do they share complete information or hold private secrets?",
      formalLatex: "\\{\\text{Simultaneous},\\; \\text{Sequential}\\} \\times \\{\\text{Complete},\\; \\text{Incomplete}\\}",
      formalReadingGuide:
        "Every business game maps into one of four canonical quadrants, each governed by its own equilibrium refinement.",
      commonTrap:
        "Using a static simultaneous matrix to analyze a sequential move where the second mover visibly reacts.",
    },
  ],

  1: [
    {
      id: "w1-best-response",
      conceptTitle: "Best Response (Hold the Rival's Choice Fixed)",
      managerialIntuition:
        "Fix one particular action for your rival, then compare only your own payoffs across your available choices to pick the highest one.",
      formalLatex: "\\text{Rival Maintains: } 12 > 8 \\quad\\text{and}\\quad \\text{Rival Cuts: } 4 > 2",
      formalReadingGuide:
        "Compare one player's numbers at a time: vertical comparisons for the Row player (blue), horizontal comparisons for the Column player (red).",
      commonTrap:
        "Comparing your payoff against your rival's payoff inside the same cell instead of comparing your own payoffs across rows.",
    },
    {
      id: "w1-strict-dom",
      conceptTitle: "Strictly Dominant Strategy",
      managerialIntuition:
        "A strategy is strictly dominant when it is your best response against every possible action your rival could choose—so you can solve your move without guessing theirs.",
      formalLatex: "\\text{Payoff}(\\text{Cut}) > \\text{Payoff}(\\text{Maintain}) \\text{ against every rival action}",
      formalReadingGuide:
        "Check every column (for Row) or every row (for Column). A player may have strict dominance, weak dominance, or no dominant strategy at all.",
      commonTrap:
        "Calling a strategy 'dominant' merely because it produces the single highest number somewhere in the matrix.",
    },
    {
      id: "w1-pd-structure",
      conceptTitle: "The Prisoner's Dilemma Ranking",
      managerialIntuition:
        "A pricing or promotional war is a Prisoner's Dilemma only when both players have an individual incentive to cut AND both would be better off if both maintained.",
      formalLatex: "T = 12 > R = 8 > P = 4 > S = 2",
      formalReadingGuide:
        "Unilateral Cut (12) > Both Maintain (8) > Both Cut (4) > Unilateral Maintain (2). The ordering—not exact accounting profits—drives the result.",
      commonTrap:
        "Slapping the 'Prisoner's Dilemma' label on every business rivalry without checking whether demand response, capacity limits, or brand loyalty change the payoff ranking.",
    },
  ],

  2: [
    {
      id: "w2-rollback",
      conceptTitle: "Backward Induction (Look Forward, Reason Backward)",
      managerialIntuition:
        "Solve sequential moves in reverse chronological order: figure out what the last mover will rationally do at every branch, then step backward to pick your opening move.",
      formalLatex: "a_1^* \\in \\arg\\max_{a_1 \\in A_1} \\; u_1\\big(a_1,\\; a_2^*(a_1)\\big)",
      formalReadingGuide:
        "Player 1 selects a_1 to maximize their own payoff anticipating Player 2's optimal continuation action a_2*(a_1).",
      commonTrap:
        "Choosing the opening move with the highest best-case terminal payoff while ignoring that the follower won't pick that branch.",
    },
    {
      id: "w2-spne",
      conceptTitle: "Subgame Perfect Nash Equilibrium (SPNE)",
      managerialIntuition:
        "A threat or promise is only credible if carrying it out remains optimal in the specific subgame where you are called upon to act.",
      formalLatex: "\\sigma^* \\in \\text{SPNE} \\iff \\forall \\text{ subgame } \\Gamma,\\; \\sigma^*|_{\\Gamma} \\in \\text{NE}(\\Gamma)",
      formalReadingGuide:
        "The full strategy profile σ* restricted to any subgame Γ must still be a Nash Equilibrium inside Γ.",
      commonTrap:
        "Reporting only the outcome path (e.g., 'Enter, Accommodate') instead of a complete contingent strategy plan for every node.",
    },
    {
      id: "w2-first-vs-second",
      conceptTitle: "First-Mover vs. Second-Mover Advantage",
      managerialIntuition:
        "Moving first wins when visible commitment forces rivals to yield (Stackelberg leadership); moving second wins when observing the pioneer lets you copy or undercut cleanly.",
      formalLatex: "u_1^{\\text{Stack}} > u_1^{\\text{Cournot}} \\quad (\\text{Strategic Substitutes})",
      formalReadingGuide:
        "With downward-sloping reaction curves (strategic substitutes), committing early to higher output yields higher profit than simultaneous play.",
      commonTrap:
        "Assuming moving first is universally superior regardless of whether actions are strategic substitutes or complements.",
    },
  ],

  3: [
    {
      id: "w3-iesds",
      conceptTitle: "Iterated Elimination of Strictly Dominated Strategies (IESDS)",
      managerialIntuition:
        "Delete any option a rational player would never touch; once removed, previously tempting options for rivals may now become strictly dominated too.",
      formalLatex: "s_i \\text{ eliminated at step } k \\iff \\exists\\, s_i' \\in S_i^k:\\; u_i(s_i', s_{-i}) > u_i(s_i, s_{-i}) \\; \\forall s_{-i} \\in S_{-i}^k",
      formalReadingGuide:
        "Eliminate s_i whenever another surviving option s_i' strictly beats it against all remaining rival profiles.",
      commonTrap:
        "Eliminating weakly dominated strategies casually—order of elimination does not matter for strict dominance, but CAN change results for weak dominance.",
    },
    {
      id: "w3-ne-br",
      conceptTitle: "Nash Equilibrium as Mutual Best Responses",
      managerialIntuition:
        "A resting point of competition: after seeing what everyone else picked, nobody has any regret or profitable solo adjustment.",
      formalLatex: "s_i^* \\in BR_i(s_{-i}^*) \\quad \\forall i \\in N",
      formalReadingGuide:
        "Every player i's chosen strategy s_i* lies inside their best-response set to all other players' equilibrium strategies.",
      commonTrap:
        "Forgetting that a simultaneous game can have zero pure NE (requiring mixed strategies) or multiple NE (requiring coordination).",
    },
    {
      id: "w3-cournot-bertrand",
      conceptTitle: "Cournot Quantity Margins vs. Bertrand Price Collapse",
      managerialIntuition:
        "Competing on capacity/quantity leaves positive profit margins; competing on homogeneous price with ample capacity collapses profit to zero with just two rivals.",
      formalLatex: "P_{\\text{Cournot}}^* = \\frac{a + 2c}{3} > c = P_{\\text{Bertrand}}^*",
      formalReadingGuide:
        "Equilibrium price under Cournot strictly exceeds marginal cost c, whereas homogeneous Bertrand collapses directly onto c.",
      commonTrap:
        "Confusing market demand slope with a firm's best-response slope (−1/2 in symmetric linear Cournot).",
    },
  ],

  4: [
    {
      id: "w4-indiff",
      conceptTitle: "The Indifference Principle",
      managerialIntuition:
        "To keep a rival from exploiting your pattern, randomize with exact weights that make every pure move in their playbook yield the exact same average return.",
      formalLatex: "\\sum_{s_i} \\sigma_i^*(s_i)\\, u_{-i}(s_i, a) = \\sum_{s_i} \\sigma_i^*(s_i)\\, u_{-i}(s_i, b)",
      formalReadingGuide:
        "Player i's equilibrium probabilities σ_i* equalize the opponent's expected utility across active actions a and b.",
      commonTrap:
        "Using your OWN payoff numbers instead of your opponent's payoff numbers to solve for your mixing probability p*.",
    },
    {
      id: "w4-nash-existence",
      conceptTitle: "Nash Existence Theorem",
      managerialIntuition:
        "Even when pure strategies cycle endlessly (like penalty kicks or flash-sale timing), every finite competitive game is guaranteed to possess at least one equilibrium once randomization is allowed.",
      formalLatex: "|N| < \\infty,\\; |S_i| < \\infty \\implies \\exists\\, \\sigma^* \\in \\prod_i \\Delta(S_i) \\text{ s.t. } \\sigma^* \\in \\text{NE}",
      formalReadingGuide:
        "Every finite game with finite players and finite pure actions has at least one Nash Equilibrium in mixed strategies.",
      commonTrap:
        "Assuming mixed strategies always mean 50/50 coin flips—payoff asymmetries shift optimal frequencies dramatically.",
    },
    {
      id: "w4-comp-statics",
      conceptTitle: "Counterintuitive Comparative Statics",
      managerialIntuition:
        "Improving your own payout on one action does NOT make you play it more often in mixed equilibrium—it forces your rival to defend against it more aggressively.",
      formalLatex: "\\frac{\\partial p^*}{\\partial u_1(a, b)} = 0, \\qquad \\frac{\\partial q^*}{\\partial u_1(a, b)} \\ne 0",
      formalReadingGuide:
        "Row's optimal mixing rate p* is invariant to Row's own payoffs; Column's rate q* adjusts to restore Row's indifference.",
      commonTrap:
        "Predicting that raising a tax penalty on cheaters reduces cheating without shifting audit frequency.",
    },
  ],

  5: [
    {
      id: "w5-commitment-rule",
      conceptTitle: "The Payoff-Flipping Commitment Criterion",
      managerialIntuition:
        "A visible up-front move turns an empty threat into a credible deterrent only when it makes executing the threat genuinely more profitable than backing down.",
      formalLatex: "u_I(\\text{Fight} \\mid K) > u_I(\\text{Accommodate} \\mid K) \\;\\land\\; u_I(\\text{Deterred} \\mid K) > u_I(\\text{No Commit})",
      formalReadingGuide:
        "Commitment level K must both flip Stage-2 self-interest AND leave Stage-0 net profit higher than passive accommodation.",
      commonTrap:
        "Making an expensive commitment that is either unobservable to rivals or easily reversible—neither changes rival beliefs.",
    },
    {
      id: "w5-strategic-types",
      conceptTitle: "Top Dog, Puppy Dog, Fat Cat & Lean-and-Hungry",
      managerialIntuition:
        "How you commit depends on whether your move makes you look tough or soft AND whether rivals respond aggressively (complements) or retreat (substitutes).",
      formalLatex: "\\frac{d\\pi_1}{dK_1} = \\underbrace{\\frac{\\partial \\pi_1}{\\partial K_1}}_{\\text{Direct Cost}} + \\underbrace{\\frac{\\partial \\pi_1}{\\partial a_2}\\cdot\\frac{da_2^*}{dK_1}}_{\\text{Strategic Effect}}",
      formalReadingGuide:
        "Total profit impact of commitment K_1 equals its direct operational effect plus the induced shift in rival best response a_2*.",
      commonTrap:
        "Over-investing aggressively ('Top Dog') in a price-complement market where acting tough triggers a destructive rival price war.",
    },
    {
      id: "w5-sunk-value",
      conceptTitle: "Strategic Value of Sunk Irreversibility",
      managerialIntuition:
        "In everyday accounting, sunk costs are ignored; in game theory, deliberately sinking a cost before rivals decide can be your strongest competitive shield.",
      formalLatex: "\\text{Sunk } K \\implies \\text{MC}_{\\text{post-entry}}(K) \\downarrow \\implies BR_I^{\\text{post}} \\text{ shifts outward}",
      formalReadingGuide:
        "Pre-paid capacity lowers post-entry marginal cost, credibly shifting the incumbent's future reaction curve outward.",
      commonTrap:
        "Believing flexibility is always valuable—when rivals exploit your flexibility, tying your own hands creates value.",
    },
  ],

  6: [
    {
      id: "w6-grim-threshold",
      conceptTitle: "Grim Trigger Cooperation Condition",
      managerialIntuition:
        "Tacit cooperation survives if and only if the discounted stream of future cooperative profits outweighs the one-period windfall of undercutting your rival.",
      formalLatex: "\\delta \\ge \\delta^* = \\frac{T - R}{T - P}",
      formalReadingGuide:
        "Discount factor δ must meet or exceed the ratio of immediate cheating gain (T − R) to total temptation-over-punishment spread (T − P).",
      commonTrap:
        "Applying Grim Trigger logic to a finite game with a known final date—without uncertainty about the end date, backward induction unravels cooperation from period T.",
    },
    {
      id: "w6-shadow",
      conceptTitle: "Anatomy of the Shadow of the Future (δ)",
      managerialIntuition:
        "Patience reflects two forces: low cost of capital and high likelihood the relationship continues. Faster detection intervals raise effective δ dramatically.",
      formalLatex: "\\delta = \\frac{p_{\\text{continue}}}{1 + r\\Delta t}",
      formalReadingGuide:
        "Shortening detection lag Δt shrinks the effective per-period interest discount rΔt, pushing δ closer to 1.",
      commonTrap:
        "Thinking δ only depends on interest rates—slow price detection or dying industries collapse effective δ even at 0% interest.",
    },
    {
      id: "w6-tit-for-tat",
      conceptTitle: "Grim Trigger vs. Forgiving Retaliation (Tit-for-Tat)",
      managerialIntuition:
        "Grim Trigger maximizes deterrence in noise-free models, but in real markets with accidental pricing errors, bounded punishment prevents eternal accidental price wars.",
      formalLatex: "V_{\\text{coop}} - V_{\\text{dev}} = \\frac{\\delta(R - P)}{1 - \\delta} - (T - R) \\ge 0",
      formalReadingGuide:
        "Cooperation incentive equals discounted future surplus at stake minus today's defection gain.",
      commonTrap:
        "Assuming Tit-for-Tat is always subgame perfect—strictly speaking, punishing unconditionally can fail perfection unless calibrated properly.",
    },
  ],

  7: [
    {
      id: "w7-vickrey",
      conceptTitle: "Second-Price (Vickrey) Truthful Dominance",
      managerialIntuition:
        "Because your bid determines WHETHER you win while the runner-up's bid determines WHAT you pay, shading or overbidding can only hurt you.",
      formalLatex: "b_i^*(v_i) = v_i \\quad \\text{is a Weakly Dominant Strategy}",
      formalReadingGuide:
        "Bidding your exact private valuation v_i weakly dominates every alternative bid regardless of rival strategies.",
      commonTrap:
        "Confusing Second-Price truthful bidding with First-Price auctions—bidding v_i in a First-Price auction guarantees zero profit!",
    },
    {
      id: "w7-shading",
      conceptTitle: "First-Price Optimal Bid Shading",
      managerialIntuition:
        "In a First-Price sealed auction, you shade below your value to keep profit margin, shading less aggressively as more competitors join.",
      formalLatex: "b^*(v) = \\mathbb{E}\\big[\\max_{j \\ne i} v_j \\;\\big|\\; \\max_{j \\ne i} v_j < v\\big] = \\frac{n - 1}{n}\\,v",
      formalReadingGuide:
        "Your optimal bid equals the expected value of the highest rival valuation given that you hold the highest valuation.",
      commonTrap:
        "Shading by a fixed 20% regardless of bidder count n—optimal shading drops from 50% (n=2) to 10% (n=10).",
    },
    {
      id: "w7-winners-curse",
      conceptTitle: "Common Values & Winner's Curse Adjustment",
      managerialIntuition:
        "When the asset has the same unknown value to everyone, winning is bad news about your estimate: you only win when you were the most overly optimistic bidder.",
      formalLatex: "\\mathbb{E}[V \\mid X_i = x_i,\\; Y_1 < x_i] < \\mathbb{E}[V \\mid X_i = x_i]",
      formalReadingGuide:
        "Expected true value conditional on winning (all rival signals Y_1 below yours) is strictly below your naive standalone estimate.",
      commonTrap:
        "Bidding more aggressively as rival bidder count grows in a common-value auction—more bidders worsen the Winner's Curse and can lower optimal bids!",
    },
  ],

  8: [
    {
      id: "w8-ic-ir",
      conceptTitle: "Participation (IR) & Incentive Compatibility (IC)",
      managerialIntuition:
        "Every sound mechanism satisfies two laws: participants must prefer joining over walking away (IR), and choosing their intended tier must beat mimicking another tier (IC).",
      formalLatex: "\\text{(IR): } U(\\theta, \\theta) \\ge 0, \\qquad \\text{(IC): } U(\\theta, \\theta) \\ge U(\\theta, \\hat{\\theta}) \\; \\forall \\hat{\\theta}",
      formalReadingGuide:
        "Truthful payoff U(θ, θ) must be non-negative (IR) and at least as large as misreporting any other type θ̂ (IC).",
      commonTrap:
        "Designing pricing tiers by cost-plus margins without verifying whether high-value customers will downgrade into the economy tier.",
    },
    {
      id: "w8-distortion",
      conceptTitle: "No Distortion at the Top & Information Rents",
      managerialIntuition:
        "Give top-tier customers the full efficient product, and deliberately trim lower tiers to stop high-willingness buyers from trading down.",
      formalLatex: "q_H^* = q_H^{\\text{FB}}, \\qquad q_L^* < q_L^{\\text{FB}}, \\qquad U_H^* = (\\theta_H - \\theta_L)v(q_L^*) > 0",
      formalReadingGuide:
        "High-type surplus (information rent) scales directly with Low-tier bundle quality q_L*, motivating downward distortion of q_L*.",
      commonTrap:
        "Assuming the Low type earns positive surplus—under optimal monopoly screening, IR_L binds so Low types get zero net surplus.",
    },
    {
      id: "w8-vcg",
      conceptTitle: "VCG Externality Pricing & Optimal Reserves",
      managerialIntuition:
        "VCG achieves social efficiency by charging each winner the harm they impose on others; Myerson's revenue-optimal auction instead sets a reserve price above cost to maximize seller profit.",
      formalLatex: "p_i^{\\text{VCG}} = \\sum_{j \\ne i} v_j(x_{-i}^*) - \\sum_{j \\ne i} v_j(x^*), \\qquad \\psi(v) = v - \\frac{1 - F(v)}{f(v)}",
      formalReadingGuide:
        "VCG charges the drop in rivals' total welfare caused by player i; Myerson allocates only when virtual valuation ψ(v) beats cost.",
      commonTrap:
        "Believing VCG maximizes seller revenue—VCG maximizes total welfare, whereas revenue maximization requires excluding low virtual-valuation bids via a reserve price.",
    },
  ],

  9: [
    {
      id: "w9-nbs",
      conceptTitle: "Nash Bargaining & Outside Options (BATNA)",
      managerialIntuition:
        "Negotiators split the surplus created ABOVE their walk-away alternatives. Improving your backup plan raises your final deal price even if you never walk away.",
      formalLatex: "x_1^* = d_1 + \\alpha(V - d_1 - d_2), \\qquad x_2^* = d_2 + (1-\\alpha)(V - d_1 - d_2)",
      formalReadingGuide:
        "Each side receives their disagreement payoff d_i plus their bargaining-weight share of net surplus (V − d_1 − d_2).",
      commonTrap:
        "Splitting total deal value 50/50 instead of splitting the incremental surplus above (d_1 + d_2).",
    },
    {
      id: "w9-rubinstein",
      conceptTitle: "Rubinstein Patience Asymmetry",
      managerialIntuition:
        "Whoever can afford to wait longer holds the leverage. Making the first offer helps when rounds are slow, while superior patience dominates when rounds are fast.",
      formalLatex: "x_1^* = \\frac{1 - \\delta_2}{1 - \\delta_1\\delta_2} \\xrightarrow{\\Delta \\to 0} \\frac{r_2}{r_1 + r_2}",
      formalReadingGuide:
        "In continuous time (Δ → 0), your equilibrium share equals your rival's impatience rate r_2 divided by total impatience (r_1 + r_2).",
      commonTrap:
        "Thinking a higher discount rate r means more patience—higher r means HIGHER impatience (lower δ) and a SMALLER share!",
    },
    {
      id: "w9-multi-issue",
      conceptTitle: "Integrative Logrolling (Expanding the Pie)",
      managerialIntuition:
        "Zero-sum haggling over a single price leaves value on the table. Adding secondary terms valued differently by each side unlocks mutually profitable trades.",
      formalLatex: "\\text{MRS}_1 = \\frac{\\partial u_1 / \\partial x}{\\partial u_1 / \\partial y} \\ne \\frac{\\partial u_2 / \\partial x}{\\partial u_2 / \\partial y} = \\text{MRS}_2 \\implies \\text{Pareto gain exists}",
      formalReadingGuide:
        "Whenever two negotiators trade off two issues (e.g., price vs. delivery speed) at different rates, joint surplus can be expanded.",
      commonTrap:
        "Negotiating issues sequentially one-by-one rather than bundling them as a package.",
    },
  ],

  10: [
    {
      id: "w10-lemons",
      conceptTitle: "Adverse Selection & Market Unraveling",
      managerialIntuition:
        "When buyers cannot distinguish gems from lemons, they pay average value—prompting gem owners to exit, which drags average quality even lower until trade collapses.",
      formalLatex: "\\mathbb{E}[v(\\theta) \\mid c(\\theta) \\le p] < p \\implies \\text{high-}\\theta \\text{ sellers exit}",
      formalReadingGuide:
        "Whenever buyers' expected value among willing sellers falls short of the reservation price of top sellers, high quality exits the pool.",
      commonTrap:
        "Assuming asymmetric information merely lowers prices slightly—in severe cases it can wipe out the entire high-quality market.",
    },
    {
      id: "w10-signaling",
      conceptTitle: "Spence Costly Signaling & Single-Crossing",
      managerialIntuition:
        "Informed high-quality players prove their type by choosing a visible, costly action (warranty, bond, credential) that is prohibitively expensive for low-quality rivals to copy.",
      formalLatex: "c'_H(e) < c'_L(e) \\implies \\frac{w_H - w_L}{c_L'} \\le e^* \\le \\frac{w_H - w_L}{c_H'}",
      formalReadingGuide:
        "Because High types have lower marginal signaling cost, a separating window [e_min, e_max] opens where High signals and Low abstains.",
      commonTrap:
        "Confusing Signaling (informed party moves first) with Screening (uninformed party moves first by offering a contract menu).",
    },
    {
      id: "w10-moral-hazard",
      conceptTitle: "Moral Hazard: Incentives vs. Risk-Sharing",
      managerialIntuition:
        "When effort is hidden and outcomes are noisy, fixed salaries kill motivation while pure commission shifts painful risk onto risk-averse employees—requiring an optimal blend.",
      formalLatex: "\\beta^* = \\frac{1}{1 + r\\sigma^2 c''(e)}",
      formalReadingGuide:
        "Optimal incentive slope β* falls when agent risk aversion (r), outcome noise variance (σ²), or effort curvature c''(e) increases.",
      commonTrap:
        "Pushing 100% performance pay in highly volatile environments where luck dominates effort.",
    },
  ],

  11: [
    {
      id: "w11-synthesis-loop",
      conceptTitle: "Playing the Game vs. Redesigning the Game",
      managerialIntuition:
        "Tactical managers find the Nash Equilibrium of today's market; strategic leaders alter commitments, timing, contract rules, and information flows to engineer a superior equilibrium.",
      formalLatex: "\\max_{\\Gamma \\in \\mathcal{G}} \\; u_i\\big(\\sigma^*(\\Gamma)\\big)",
      formalReadingGuide:
        "Outer problem: choose the game design Γ (rules, timing, contracts) knowing players will settle at equilibrium σ*(Γ).",
      commonTrap:
        "Proposing an ambitious strategy without checking whether rivals, customers, or internal teams will actually conform in equilibrium.",
    },
    {
      id: "w11-selection-matrix",
      conceptTitle: "Diagnostic Routing Across All 11 Frameworks",
      managerialIntuition:
        "Match every real business challenge to its structural bottleneck: simultaneous trap (C2/C4), sequential credibility (C3/C6), predictability (C5), patience (C7/C10), or hidden information (C8/C9/C11).",
      formalLatex: "\\text{Structure } (N, S, \\text{Timing}, \\delta, \\mathcal{I}) \\xrightarrow{\\text{maps to}} \\{\\text{NE},\\; \\text{SPNE},\\; \\text{MSNE},\\; \\text{BNE},\\; \\text{PBE}\\}",
      formalReadingGuide:
        "Game primitives dictate the exact equilibrium concept: Nash, Subgame Perfect, Mixed, Bayesian Nash, or Perfect Bayesian Equilibrium.",
      commonTrap:
        "Applying a favorite single lens (like Prisoner's Dilemma) to a problem driven by hidden information or bargaining patience.",
    },
    {
      id: "w11-robustness",
      conceptTitle: "Multi-Party Equilibrium Stress Test",
      managerialIntuition:
        "Before committing capital, run a three-way sanity check: will rivals retaliate, will high-value buyers downgrade, and will employees game the KPI?",
      formalLatex: "\\text{Robust Strategy} \\iff \\text{Rival BR} \\land \\text{Buyer IC/IR} \\land \\text{Agent IC}",
      formalReadingGuide:
        "A durable corporate strategy holds simultaneously against competitor reaction, customer self-selection, and internal agency incentives.",
      commonTrap:
        "Fixing external competitor incentives while creating an internal moral-hazard loophole for your own sales team.",
    },
  ],
};

for (const [weekKey, extraPairs] of Object.entries(ADDITIONAL_INTUITION_MATH_PAIRS)) {
  const w = Number(weekKey);
  if (WEEKLY_INTUITION_MATH_PAIRS[w]) {
    WEEKLY_INTUITION_MATH_PAIRS[w].push(...extraPairs);
  } else {
    WEEKLY_INTUITION_MATH_PAIRS[w] = [...extraPairs];
  }
}
