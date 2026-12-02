export type SymbolCategoryId = "basics" | "equilibrium" | "time_prob" | "deals";

export interface BeginnerSymbolEntry {
  id: string;
  latex: string;
  title: string;
  spokenAs: string;
  plainEnglish: string;
  businessExample: string;
  category: SymbolCategoryId;
  weekId: number;
  keywords: string[];
}

export interface FormulaTokenItem {
  id: string;
  latex: string;
  label: string;
  plainEnglish: string;
}

export interface InteractiveFormulaBreakdown {
  id: string;
  title: string;
  subtitle: string;
  weekId: number;
  plainSummary: string;
  tokens: FormulaTokenItem[];
}

export interface PrerequisiteQuickCheck {
  prompt: string;
  options: string[];
  correctIndex: number;
  correctExplanation: string;
  incorrectExplanation: string;
}

export interface PrerequisiteModuleMeta {
  id: number;
  slug: "demand-profit" | "expected-value" | "discount-factor" | "inequalities";
  shortLabel: string;
  title: string;
  preparesForLabel: string;
  targetWeekId: number;
  quickCheck: PrerequisiteQuickCheck;
}

export const BEGINNER_PRIMER_COMPLETED_KEY = "stgt_beginner_primer_completed_v1";
export const BEGINNER_STRIP_DISMISSED_KEY = "stgt_beginner_strip_dismissed_v1";

export const PREREQUISITE_MODULES: PrerequisiteModuleMeta[] = [
  {
    id: 0,
    slug: "demand-profit",
    shortLabel: "01. Demand & Profit",
    title: "Demand Curves, Unit Cost & Profit (π)",
    preparesForLabel: "Prepares for Classes 4 & 6",
    targetWeekId: 3,
    quickCheck: {
      prompt:
        "If market price is P = 100 − Q, total supply is Q = 40 units, and unit cost is c = $20, what is total profit π?",
      options: ["$2,400 (Revenue P × Q)", "$1,600 (Margin $40 × 40 units)", "$800 (Cost $20 × 40 units)"],
      correctIndex: 1,
      correctExplanation:
        "Correct: At Q = 40, price is P = 100 − 40 = $60. Profit margin per unit is $60 − $20 = $40, so total profit is π = $40 × 40 = $1,600.",
      incorrectExplanation:
        "Check the two steps: first find price P = 100 − 40 = $60, then subtract unit cost ($60 − $20 = $40 margin per unit), and multiply by 40 units to get $1,600.",
    },
  },
  {
    id: 1,
    slug: "expected-value",
    shortLabel: "02. Expected Value",
    title: "Probability, Expected Value & Indifference Algebra",
    preparesForLabel: "Prepares for Classes 5, 8 & 11",
    targetWeekId: 4,
    quickCheck: {
      prompt:
        "A promo earns $10M if the rival ignores it (probability p) and $2M if they match (probability 1 − p). What probability p makes it tie a guaranteed $6M baseline?",
      options: ["p = 0.25 (25%)", "p = 0.50 (50%)", "p = 0.75 (75%)"],
      correctIndex: 1,
      correctExplanation:
        "Correct: Solving 10p + 2(1 − p) = 6 gives 8p + 2 = 6, so 8p = 4 and p = 0.50 (50%). Halfway between $2M and $10M is exactly $6M.",
      incorrectExplanation:
        "Try plugging p = 0.50 into 10p + 2(1 − p): 0.50 × $10M + 0.50 × $2M = $5M + $1M = $6M — an exact tie with the safe option.",
    },
  },
  {
    id: 2,
    slug: "discount-factor",
    shortLabel: "03. Patience (δ)",
    title: "Discount Factor δ & Present Value of Future Streams",
    preparesForLabel: "Prepares for Classes 7 & 10",
    targetWeekId: 6,
    quickCheck: {
      prompt:
        "A long-term partnership earns $10M every year forever starting today. If your patience is δ = 0.80, what is the total Present Value?",
      options: ["$18M ($10M + $8M)", "$50M ($10M ÷ 0.20)", "$80M ($10M × 8)"],
      correctIndex: 1,
      correctExplanation:
        "Correct: Using PV = A / (1 − δ), we get $10M / (1 − 0.80) = $10M / 0.20 = $50M — a 5× multiplier on one year's cash flow.",
      incorrectExplanation:
        "Use the geometric sum formula PV = A / (1 − δ). Since 1 − 0.80 = 0.20, dividing $10M by 0.20 gives 5 × $10M = $50M.",
    },
  },
  {
    id: 3,
    slug: "inequalities",
    shortLabel: "04. Threshold Checks",
    title: "Reading Inequalities & Working Zones",
    preparesForLabel: "Prepares for Classes 7, 10 & 11",
    targetWeekId: 10,
    quickCheck: {
      prompt:
        "A reliable product fails 5% of the time while a weak copycat fails 40% of the time. If buyers pay a $3.5k premium for quality, does a W = $6k warranty stop copycats?",
      options: [
        "Yes — $6k is larger than the $3.5k price premium",
        "No — the copycat's expected cost is only $2.4k (< $3.5k)",
        "Yes — both firms pay the same expected warranty cost",
      ],
      correctIndex: 1,
      correctExplanation:
        "Correct: A copycat only pays the $6k warranty when it breaks (40% of the time), so its expected cost is 0.40 × $6k = $2.4k. Since $2.4k < $3.5k, copycats still profit by imitating. You need W ≥ $8.75k.",
      incorrectExplanation:
        "Multiply the copycat's 40% failure rate by the $6k payout: 0.40 × $6k = $2.4k expected cost. Because $2.4k is still less than the $3.5k price boost, weak firms will happily copy the warranty.",
    },
  },
];

export const SYMBOL_CATEGORIES: Array<{
  id: "all" | SymbolCategoryId;
  label: string;
}> = [
  { id: "all", label: "All Symbols" },
  { id: "basics", label: "Players & Choices" },
  { id: "equilibrium", label: "Best Moves & Equilibrium" },
  { id: "time_prob", label: "Probability & Time" },
  { id: "deals", label: "Auctions & Deals" },
];

export const BEGINNER_SYMBOLS: BeginnerSymbolEntry[] = [
  {
    id: "u_i",
    latex: "u_i",
    title: "Payoff / Utility of Player i",
    spokenAs: "“u sub i”",
    plainEnglish:
      "How happy or profitable an outcome is for a specific player (Player i). Higher numbers mean better results.",
    businessExample:
      "If cutting prices earns your firm $25M while keeping high prices earns $50M, your payoff is u₁ = 25 vs. 50.",
    category: "basics",
    weekId: 1,
    keywords: ["payoff", "profit", "score", "utility", "outcome", "reward"],
  },
  {
    id: "s_minus_i",
    latex: "s_{-i}",
    title: "Everyone Else's Choices",
    spokenAs: "“s minus i”",
    plainEnglish:
      "The choices made by all other players except Player i. The minus sign does not mean subtraction—it just means “not i.”",
    businessExample:
      "If you are Airline 1 (i = 1), then s₋₁ simply means the ticket price chosen by your competitor, Airline 2.",
    category: "basics",
    weekId: 3,
    keywords: ["rival", "competitor", "others", "everyone else", "opponent", "minus"],
  },
  {
    id: "s_star",
    latex: "s_i^*",
    title: "Equilibrium (Best-Choice) Strategy",
    spokenAs: "“s sub i star”",
    plainEnglish:
      "A star (*) on any letter marks the winning, optimal, or stable equilibrium choice—the one nobody wants to change.",
    businessExample:
      "If q* = 30 units, 30 is the equilibrium production volume where your firm cannot raise profit by making more or less.",
    category: "equilibrium",
    weekId: 3,
    keywords: ["star", "optimal", "equilibrium", "best", "winning", "solution"],
  },
  {
    id: "argmax",
    latex: "\\arg\\max_{s_i}",
    title: "Pick the Choice That Gives the Highest Result",
    spokenAs: "“arg-max over s sub i”",
    plainEnglish:
      "Do not report the highest profit number itself—report the specific action (like “Discount” or “$40 price”) that achieves it.",
    businessExample:
      "If pricing at $80 earns $12M (the peak), max is $12M, while arg max is the decision “Price = $80.”",
    category: "equilibrium",
    weekId: 3,
    keywords: ["maximize", "best action", "choose", "highest", "decision", "argmax"],
  },
  {
    id: "br_i",
    latex: "BR_i(s_{-i})",
    title: "Best Response Function",
    spokenAs: "“B-R of i given s minus i”",
    plainEnglish:
      "Your smartest move once you know (or assume) what your competitor is doing.",
    businessExample:
      "If a rival runs a 20% sale, your Best Response BR₁(Sale) might be to match with a 15% loyalty coupon.",
    category: "equilibrium",
    weekId: 3,
    keywords: ["best response", "reaction", "countermove", "reply", "best move"],
  },
  {
    id: "forall_exists",
    latex: "\\forall,\\; \\exists",
    title: "“For Every” and “There Exists”",
    spokenAs: "“for all” (∀) and “there exists” (∃)",
    plainEnglish:
      "Upside-down A (∀) means “for every single option.” Backwards E (∃) means “at least one option exists.”",
    businessExample:
      "“u₁(Discount) > u₁(High) ∀ rival prices” simply means Discount beats High no matter which price the rival picks.",
    category: "basics",
    weekId: 1,
    keywords: ["for all", "every", "exists", "logic", "upside down A", "backwards E"],
  },
  {
    id: "pi",
    latex: "\\pi_i",
    title: "Firm Profit",
    spokenAs: "“pi sub i”",
    plainEnglish:
      "In business and economics, π is NOT 3.14159! It stands for a company's profit: Revenue minus Cost.",
    businessExample:
      "π₁ = (P − c) × q₁ means Firm 1's profit equals profit-margin per unit (Price minus unit cost) times units sold.",
    category: "basics",
    weekId: 3,
    keywords: ["profit", "margin", "revenue", "earnings", "3.14", "pi"],
  },
  {
    id: "p_of_q",
    latex: "P(Q) = a - bQ",
    title: "Market Demand Curve",
    spokenAs: "“P of Q equals a minus b times Q”",
    plainEnglish:
      "Shows how market price drops when total industry supply (Q) rises: a is the top price customers will ever pay, and b is how fast price falls.",
    businessExample:
      "With P = 100 − Q, if two firms ship 30 units each (Q = 60 total), the market clearing price is $40 per unit.",
    category: "equilibrium",
    weekId: 3,
    keywords: ["demand", "price", "quantity", "cournot", "supply", "market"],
  },
  {
    id: "sigma_i",
    latex: "\\sigma_i",
    title: "Mixed (Randomized) Strategy",
    spokenAs: "“sigma sub i”",
    plainEnglish:
      "A deliberate probability plan (like running surprise promotions 40% of the time) so rivals cannot predict and exploit your next move.",
    businessExample:
      "A retailer setting σ = (40% Flash Sale, 60% Regular Price) keeps competitors guessing instead of timing counter-sales.",
    category: "time_prob",
    weekId: 4,
    keywords: ["mixed strategy", "random", "unpredictable", "probability", "sigma", "blend"],
  },
  {
    id: "p_q_prob",
    latex: "p,\\; q \\in [0, 1]",
    title: "Choice Probabilities (0% to 100%)",
    spokenAs: "“p and q between zero and one”",
    plainEnglish:
      "Percentages written as decimals: 0 means never, 0.5 means 50/50 coin flip, and 1 means 100% certain.",
    businessExample:
      "If an auditor inspects with probability p = 0.25, there is a 25% chance of an inspection and a (1 − p) = 75% chance of no audit.",
    category: "time_prob",
    weekId: 4,
    keywords: ["probability", "chance", "percent", "decimal", "coin flip", "odds"],
  },
  {
    id: "delta",
    latex: "\\delta \\in (0, 1)",
    title: "Patience / Discount Factor",
    spokenAs: "“delta between zero and one”",
    plainEnglish:
      "How much a dollar tomorrow is worth to you today. Close to 1 means patient (long-term focus); close to 0 means impatient (short-term cash focus).",
    businessExample:
      "δ = 0.90 means $100 earned next quarter feels like $90 today. Patient firms avoid price wars because future profits matter.",
    category: "time_prob",
    weekId: 6,
    keywords: ["patience", "future", "discount factor", "repeated game", "long term", "delta"],
  },
  {
    id: "delta_cap",
    latex: "\\Delta",
    title: "Change or Difference",
    spokenAs: "“capital delta”",
    plainEnglish:
      "Simply means “how much something changed” (New Value minus Old Value). Often used for extra profit gained or lost.",
    businessExample:
      "If switching suppliers cuts unit cost from $50 to $42, the cost change is Δc = −$8 per unit.",
    category: "time_prob",
    weekId: 5,
    keywords: ["change", "difference", "gap", "triangle", "delta"],
  },
  {
    id: "v_i",
    latex: "v_i",
    title: "Private Valuation (Willingness to Pay)",
    spokenAs: "“v sub i”",
    plainEnglish:
      "The true maximum dollar amount a specific bidder believes an item or contract is worth to their business.",
    businessExample:
      "If a telecom spectrum license is worth v₁ = $40M to you and you win it for $32M, your net gain is $8M.",
    category: "deals",
    weekId: 7,
    keywords: ["valuation", "value", "worth", "auction", "willingness to pay"],
  },
  {
    id: "b_i",
    latex: "b_i",
    title: "Submitted Bid",
    spokenAs: "“b sub i”",
    plainEnglish:
      "The price a bidder actually writes on the envelope in an auction—often lower than their true valuation (v_i) in a first-price auction.",
    businessExample:
      "Even if a property is worth v = $10M to you, in a sealed-bid auction you might shade your bid to b = $8.5M to leave profit margin.",
    category: "deals",
    weekId: 7,
    keywords: ["bid", "offer", "auction", "shading", "envelope"],
  },
  {
    id: "theta_hl",
    latex: "\\theta_H,\\; \\theta_L",
    title: "Hidden Quality or Type (High vs. Low)",
    spokenAs: "“theta high and theta low”",
    plainEnglish:
      "Represents private information only one side knows—such as whether a supplier is High quality (H) or Low quality (L), or whether a buyer has a High or Low budget.",
    businessExample:
      "A SaaS vendor knows if its uptime reliability is θ_H (99.99%) or θ_L (97%), while the customer must infer it from SLA guarantees.",
    category: "deals",
    weekId: 10,
    keywords: ["type", "quality", "hidden", "private information", "asymmetric", "theta", "signal"],
  },
  {
    id: "ic_ir",
    latex: "\\text{IC},\\; \\text{IR}",
    title: "Incentive Compatibility & Participation Rules",
    spokenAs: "“I-C and I-R constraints”",
    plainEnglish:
      "Two practical deal checks: IR asks “Is this deal better than walking away?” IC asks “Does this deal reward honesty rather than gaming the system?”",
    businessExample:
      "A good sales commission satisfies IR (top reps accept the job) and IC (reps earn more by closing profitable deals than by faking volume).",
    category: "deals",
    weekId: 10,
    keywords: ["incentive", "participation", "contract", "screening", "honesty", "walk away"],
  },
];

export const INTERACTIVE_FORMULA_BREAKDOWNS: InteractiveFormulaBreakdown[] = [
  {
    id: "nash-condition",
    title: "Nash Equilibrium Condition",
    subtitle: "Class 4 · Simultaneous Competition",
    weekId: 3,
    plainSummary:
      "In plain English: “Given what everyone else is doing, your chosen strategy gives you at least as much profit as any other move you could switch to.”",
    tokens: [
      {
        id: "ui",
        latex: "u_i(",
        label: "Your Payoff",
        plainEnglish: "Measures your firm's profit or score under the chosen strategies.",
      },
      {
        id: "sistar",
        latex: "s_i^*,\\;",
        label: "Your Equilibrium Move",
        plainEnglish: "The recommended strategy you stick with (marked with a star *).",
      },
      {
        id: "sminusi",
        latex: "s_{-i}^*",
        label: "Rivals' Equilibrium Moves",
        plainEnglish: "What every competitor is doing (“minus i” simply means everyone except you).",
      },
      {
        id: "ge",
        latex: ") \\ge u_i(s_i, s_{-i}^*)",
        label: "Beats Any Solo Switch",
        plainEnglish: "Is greater than or equal to the profit you'd get by unilaterally switching to another move s_i.",
      },
      {
        id: "forall",
        latex: "\\quad \\forall\\, s_i \\in S_i",
        label: "No Matter Which Alternative",
        plainEnglish: "Holds for every single alternative choice available in your playbook S_i.",
      },
    ],
  },
  {
    id: "patience-threshold",
    title: "Repeated-Game Cooperation Rule",
    subtitle: "Class 7 · Repeated Competition & Deterrence",
    weekId: 6,
    plainSummary:
      "In plain English: “Peace holds if you value the future (δ) enough that the one-time gain from cheating is smaller than the long-term profit lost in a price war.”",
    tokens: [
      {
        id: "delta",
        latex: "\\delta",
        label: "Your Patience Level",
        plainEnglish: "How much tomorrow's profits matter today (between 0 = impatient and 1 = very patient).",
      },
      {
        id: "ge",
        latex: "\\ge",
        label: "Must Be At Least",
        plainEnglish: "Your patience must clear this cutoff bar for peaceful pricing to survive.",
      },
      {
        id: "num",
        latex: "\\dfrac{\\pi^{\\text{cheat}} - \\pi^{\\text{coop}}}{\\pi^{\\text{cheat}} - \\pi^{\\text{war}}}",
        label: "Short-Term Temptation Ratio",
        plainEnglish:
          "Top: extra cash grabbed today by undercutting. Bottom: total drop from cheating profit down to price-war profit. Smaller temptation makes peace easier.",
      },
    ],
  },
  {
    id: "rubinstein-split",
    title: "Bargaining First-Mover Share",
    subtitle: "Class 10 · Bargaining & Negotiation",
    weekId: 9,
    plainSummary:
      "In plain English: “When two sides take turns making offers and waiting costs money (δ), the first proposer captures a larger slice—and being more patient raises your share.”",
    tokens: [
      {
        id: "share",
        latex: "x_1^* =",
        label: "Proposer's Equilibrium Share",
        plainEnglish: "The fraction of the joint deal pie (from 0% to 100%) won by whoever makes the opening offer.",
      },
      {
        id: "num",
        latex: "\\dfrac{1 - \\delta_2}{1 - \\delta_1 \\delta_2}",
        label: "Relative Patience Formula",
        plainEnglish:
          "If your partner is impatient (low δ₂), (1 − δ₂) is large so you keep more. If both sides are equally patient (δ₁ = δ₂ = δ), this simplifies to 1 / (1 + δ)—just over 50%.",
      },
    ],
  },
];
