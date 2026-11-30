import type { QuizQuestion } from "./quizQuestions";

export const QUIZ_QUESTIONS_EXPANSION: QuizQuestion[] = [
  // =========================================================================
  // CLASS 1 (weekId: 0 — 8 NEW QUESTIONS): FOUNDATIONS & STRATEGIC DIAGNOSIS
  // =========================================================================
  {
    id: "q56",
    weekId: 0,
    weekTag: "Class 1: Strategic Diagnosis",
    difficulty: "foundation",
    title: "Decision Theory vs. Strategic Game Theory in Retail Pricing",
    scenario:
      "A regional coffee chain evaluates cutting latte prices by $1. Holding its rival's menu fixed, cutting raises quarterly profit from $400K to $520K (+$120K). However, if the rival matches the $1 cut, both earn $310K; if the rival cuts while you hold, you earn $240K and the rival earns $520K.",
    question:
      "Why does a standard single-firm spreadsheet NPV forecast (+$120K) lead the CFO into a costly mistake here?",
    hint: "Compare the rival's profit from matching ($310K) vs. holding ($240K) once your discount goes live.",
    visual: {
      kind: "matrix",
      title: "Regional Coffee Pricing Payoffs ($K Quarterly Profit)",
      caption: "Endogenous rival reaction vs. naive fixed-rival forecast",
      rowPlayer: "Your Chain",
      colPlayer: "Rival Chain",
      rows: ["Hold Price", "Cut $1"],
      cols: ["Hold Price", "Cut $1"],
      cells: [
        [
          ["$400K", "$400K"],
          ["$240K", "$520K"],
        ],
        [
          ["$520K", "$240K"],
          ["$310K", "$310K"],
        ],
      ],
    },
    options: [
      "It treats rival pricing as an exogenous constant; once you cut, the rival's best response is to match ($310K > $240K), turning your projected +$120K gain into a -$90K loss.",
      "It underestimates customer price elasticity; matching always doubles total coffee consumption so both chains earn $520K.",
      "Spreadsheet NPV models cannot evaluate quarterly profits unless the discount lasts at least five years.",
      "Game theory proves cutting prices is never profitable in retail markets regardless of rival capacity.",
    ],
    correctIndex: 0,
    rationale:
      "Naive NPV computes $520K − $400K = +$120K assuming the rival holds still. In a strategic game, the rival compares $310K (Match) against $240K (Hold) and rationally matches—leaving you with $310K − $400K = −$90K, a $210K strategic swing.",
  },
  {
    id: "q57",
    weekId: 0,
    weekTag: "Class 1: Strategic Representations",
    difficulty: "foundation",
    title: "Simultaneous vs. Sequential Timing in Sealed Tenders",
    scenario:
      "Firm A submits its sealed bid for a municipal solar contract on Monday at 9:00 AM. Firm B submits its sealed bid for the exact same contract on Thursday at 4:30 PM. Neither firm can see the other's envelope until Friday's public opening.",
    question:
      "Which formal representation correctly captures this bidding game, and why?",
    hint: "In game theory, 'simultaneous' is defined by information observability, not by wall-clock timestamps.",
    visual: {
      kind: "matrix",
      title: "Sealed Tender Strategic Form (Monday vs. Thursday Submissions)",
      caption: "Unobserved prior moves are modeled as simultaneous",
      rowPlayer: "Firm A (Mon)",
      colPlayer: "Firm B (Thu)",
      rows: ["High Margin Bid", "Aggressive Bid"],
      cols: ["High Margin Bid", "Aggressive Bid"],
      cells: [
        [
          ["50% Win · High", "50% Win · High"],
          ["$0", "Win · Modest"],
        ],
        [
          ["Win · Modest", "$0"],
          ["50% Win · Thin", "50% Win · Thin"],
        ],
      ],
    },
    options: [
      "An extensive-form game tree with perfect information, because Firm A physically acted three days before Firm B.",
      "A normal-form (simultaneous) game, because Firm B cannot observe Firm A's bid before choosing its own—making clock order strategically irrelevant.",
      "A repeated infinitely-lived game, because municipal tenders happen across multiple days of the week.",
      "A single-agent decision tree, because the municipality opens both envelopes on Friday.",
    ],
    correctIndex: 1,
    rationale:
      "Simultaneity in game theory means players act without observing each other's current choices. Even though Firm A submits three days earlier, Firm B has no information about A's bid when choosing—so the game is strategically simultaneous (normal form).",
  },
  {
    id: "q58",
    weekId: 0,
    weekTag: "Class 1: Payoff Discipline",
    difficulty: "applied",
    title: "Ordinal Rankings vs. Cardinal Dollar Magnitudes",
    scenario:
      "An MBA team models a promotional duel by ranking each outcome from 1 (worst) to 4 (best) instead of estimating dollar profits. When the matrix has no pure-strategy Nash equilibrium, the team plugs the 1–4 ranks into the Indifference Principle to compute mixing probabilities.",
    question:
      "What methodological error has the team committed?",
    hint: "Check which solution concepts survive monotonic transformations (rankings only) versus which require exact expected-value gaps.",
    visual: {
      kind: "matrix",
      title: "Ordinal Ranks (1–4) vs. True Dollar Profits ($M)",
      caption: "Expected payoffs require cardinal magnitudes",
      rowPlayer: "Brand A",
      colPlayer: "Brand B",
      rows: ["Launch Q1", "Launch Q2"],
      cols: ["Defend Q1", "Defend Q2"],
      cells: [
        [
          ["Rank 2 ($2M)", "Rank 3 ($6M)"],
          ["Rank 4 ($40M)", "Rank 1 ($0M)"],
        ],
        [
          ["Rank 3 ($10M)", "Rank 2 ($4M)"],
          ["Rank 1 ($1M)", "Rank 4 ($9M)"],
        ],
      ],
    },
    options: [
      "No error at all: mixed-strategy equilibrium probabilities are completely invariant to replacing dollar profits with 1–4 ordinal ranks.",
      "Ordinal ranks work for pure dominance and backward induction, but expected-value calculations (mixed strategies, bargaining splits, risk attitudes) require cardinal dollar payoffs.",
      "Ordinal ranks can never be used even to find strictly dominant strategies.",
      "Payoffs in game theory must always sum to zero across every cell before solving.",
    ],
    correctIndex: 1,
    rationale:
      "Pure dominance and backward induction only compare 'which number is bigger' (invariant to ordinal ranking). Mixed strategies equate expected values, which depend heavily on exact cardinal gaps—here Brand A's Rank 4 ($40M) is 4× Rank 3 ($10M), vastly shifting Column's true equilibrium mix.",
  },
  {
    id: "q59",
    weekId: 0,
    weekTag: "Class 1: Strategic Diagnosis",
    difficulty: "applied",
    title: "The 5-Step Diagnosis Gate: Selecting Tree vs. Matrix",
    scenario:
      "An electric automaker plans to build a $4B dedicated battery gigafactory (publicly announced, permits filed, 3-year construction) before a smaller rival decides whether to enter the regional SUV market next year.",
    question:
      "Applying Step 3 (Structure) of the 5-Step Strategic Diagnosis Framework, which modeling structure is appropriate and what key strategic question must it answer?",
    hint: "Identify whether the rival observes the factory build before choosing Enter vs. Stay Out.",
    visual: {
      kind: "tree",
      title: "Sequential Capacity Preemption Diagnosis",
      caption: "Public irreversible build precedes rival entry choice",
      rootPlayer: "Incumbent OEM",
      p1Label: "Incumbent",
      p2Label: "Rival Entrant",
      branches: [
        {
          action: "Build $4B Gigafactory",
          nextPlayer: "Rival Entrant",
          children: [
            { action: "Enter", payoff: ["$1.5B", "-$0.8B"], note: "Overcapacity war" },
            { action: "Stay Out", payoff: ["$6.0B", "$0B"], note: "Entry deterred" },
          ],
        },
        {
          action: "Hold Capacity",
          nextPlayer: "Rival Entrant",
          children: [
            { action: "Enter", payoff: ["$3.2B", "$2.1B"], note: "Shared duopoly" },
            { action: "Stay Out", payoff: ["$7.5B", "$0B"] },
          ],
        },
      ],
    },
    options: [
      "Use a simultaneous normal-form matrix because both automakers operate in the same automotive industry.",
      "Use an extensive-form sequential game tree to test whether the visible $4B build credibly flips the entrant's post-observation best response from Enter to Stay Out—and whether deterrence ($6.0B) beats holding ($3.2B).",
      "Use a second-price Vickrey auction model because the gigafactory costs $4B.",
      "Ignore the entrant's payoffs and choose Hold Capacity because $7.5B is the single highest cell in the tree.",
    ],
    correctIndex: 1,
    rationale:
      "Because the $4B factory is public and irreversible before the rival chooses, the structure is sequential (extensive form). Folding back shows Build → Rival Stays Out ($6.0B for Incumbent) strictly beats Hold → Rival Enters ($3.2B).",
  },
  {
    id: "q60",
    weekId: 0,
    weekTag: "Class 1: Common Knowledge",
    difficulty: "applied",
    title: "Testing Common Knowledge of Rationality in the 2/3-of-Average Game",
    scenario:
      "In an executive classroom experiment, 40 managers simultaneously pick a number from 0 to 100. The winner is whoever picks closest to 2/3 of the group's average. Pure theoretical iteration eliminates every number above 0.",
    question:
      "Why do experienced managers rarely win by guessing 0 in Round 1, even though 0 is the unique Nash equilibrium?",
    hint: "Distinguish between your own rationality and your belief about how many elimination steps all 39 other players perform.",
    visual: {
      kind: "curve",
      title: "Iterated Elimination vs. Empirical Round-1 Bids",
      caption: "Steps of reasoning k in the 2/3-of-average beauty contest",
      xAxisLabel: "Reasoning Depth (Steps k)",
      yAxisLabel: "Optimal Guess (0–100)",
      series: [
        {
          label: "Optimal Guess 50 × (2/3)^k",
          points: [
            [0, 50],
            [20, 33],
            [40, 22],
            [60, 15],
            [80, 10],
            [100, 0],
          ],
          tone: "primary",
        },
      ],
      markers: [
        { x: 20, y: 33, label: "Level-1 (33)", align: "top" },
        { x: 40, y: 22, label: "Level-2 (22)", align: "top" },
        { x: 100, y: 4, label: "Nash Eq (0)", align: "left" },
      ],
    },
    options: [
      "Because 0 is strictly dominated by 50 when everyone guesses uniformly.",
      "Because reaching 0 requires infinite Common Knowledge of Rationality; if most peers stop at 1–2 steps of reasoning (guessing ~22–33), guessing 0 loses to a Level-2/Level-3 best response (~15–22).",
      "Because players cannot compute 2/3 of 50 without a calculator.",
      "Because the game is sequential rather than simultaneous.",
    ],
    correctIndex: 1,
    rationale:
      "Iterating all the way to 0 assumes everyone is rational, knows everyone is rational, ad infinitum. In practice, real competitors often operate 1–2 steps ahead; optimal executive play best-responds to actual rival sophistication while watching convergence over repeated rounds.",
  },
  {
    id: "q61",
    weekId: 0,
    weekTag: "Class 1: Payoff Audit",
    difficulty: "executive",
    title: "Step 5 Assumption-Reversal Audit: Break-Even Matching Probability",
    scenario:
      "Revisit the regional coffee chain's $1 price cut: holding price yields $400K; cutting yields $520K if the rival holds, or $310K if the rival matches. Suppose your VP argues the rival's franchisees are slow to change printed menus and might fail to match with probability p.",
    question:
      "What is the minimum probability p that the rival fails to match required for cutting price to break even against holding ($400K)?",
    hint: "Set expected profit from cutting, 520p + 310(1 − p), equal to $400K and solve for p.",
    visual: {
      kind: "curve",
      title: "Expected Profit of Price Cut vs. Rival Non-Response Probability",
      caption: "Boundary-condition sensitivity audit (Step 5)",
      xAxisLabel: "Prob. Rival Fails to Match (p)",
      yAxisLabel: "Expected Profit ($K)",
      series: [
        {
          label: "Cut $1: 310 + 210p",
          points: [
            [0, 31],
            [43, 40],
            [100, 52],
          ],
          tone: "primary",
        },
        {
          label: "Hold Price ($400K)",
          points: [
            [0, 40],
            [100, 40],
          ],
          tone: "secondary",
          dashed: true,
        },
      ],
      thresholdX: { x: 43, label: "Break-even p* = 42.9%" },
    },
    options: [
      "p* = 25.0% — a 1-in-4 chance of rival delay is enough to justify cutting.",
      "p* = 42.9% (90 / 210) — the rival must fail to match nearly half the time just to break even.",
      "p* = 57.1% (120 / 210) — the rival must fail to match more than half the time.",
      "p* = 75.0% — cutting only breaks even if the rival almost never reacts.",
    ],
    correctIndex: 1,
    rationale:
      "Set E[π(Cut)] = 520p + 310(1 − p) = 400. Simplifying: 310 + 210p = 400 ⇒ 210p = 90 ⇒ p* = 90/210 = 3/7 ≈ 42.9%. Quantifying this exact tipping point lets leadership judge whether 43% menu sluggishness is realistic.",
  },
  {
    id: "q62",
    weekId: 0,
    weekTag: "Class 1: Ecosystem Diagnosis",
    difficulty: "executive",
    title: "Diagnosing Platform Cross-Side Feedback Loops",
    scenario:
      "A new B2B freight marketplace launches with zero fees for shippers while charging carriers 12%. A competing incumbent charges shippers 5% and carriers 5%. Both platforms need dense liquidity on both sides to survive.",
    question:
      "In framing this game during Step 2 (Players & Actions), why is modeling only the two platforms as players dangerously incomplete?",
    hint: "Think about who actually chooses which platform wins liquidity when fees are subsidized on one side.",
    visual: {
      kind: "signaling",
      title: "Two-Sided Platform Strategic Architecture",
      caption: "Cross-side indirect network externalities link all player groups",
      originLabel: "Marketplace Fee Structure",
      types: [
        {
          name: "Subsidy Side (Shippers)",
          share: "Price-Sensitive",
          actionLabel: "0% Fee attracts freight volume",
          outcome: "Pulls carriers via indirect network effect",
          tone: "emerald",
        },
        {
          name: "Monetization Side (Carriers)",
          share: "Volume-Seeking",
          actionLabel: "12% Fee paid for dense loads",
          outcome: "Stay only if shipper liquidity exceeds incumbent",
          tone: "primary",
        },
      ],
      verdictNote: "Include complementors/sides as strategic players whenever cross-side switching drives payoffs",
    },
    options: [
      "Because shippers and carriers are strategic players whose multi-homing or switching decisions endogenously generate each platform's value.",
      "Because freight marketplaces are zero-sum games with no possible gains from trade.",
      "Because two-sided platforms never face price competition once they pick a fee split.",
      "Because charging 0% on one side violates the definition of a rational payoff function.",
    ],
    correctIndex: 0,
    rationale:
      "In multi-sided markets, platform payoffs are generated by the participation choices of both sides. Omitting shippers and carriers misses indirect network externalities and multi-homing dynamics that determine whether asymmetric subsidization succeeds.",
  },
  {
    id: "q63",
    weekId: 0,
    weekTag: "Class 1: Game Selection",
    difficulty: "foundation",
    title: "Recognizing When Game Theory Is NOT Needed",
    scenario:
      "A single-location boutique bakery in a rural town with no nearby competitors evaluates whether to install a more energy-efficient convection oven that saves $450/month in electricity and costs $9,000 upfront.",
    question:
      "Which analytical tool should the bakery owner prioritize first?",
    hint: "Apply Step 1–2: Does the electricity savings depend on another strategic decision-maker reacting to the oven?",
    visual: {
      kind: "bargaining",
      title: "Bakery Oven Cost-Savings Breakdown (36-Month Horizon)",
      caption: "Pure single-agent capital budgeting — no strategic rival response",
      totalLabel: "$16,200 Gross Savings",
      segments: [
        { label: "Oven CapEx", valueLabel: "$9,000 (20-mo payback)", pct: 56, tone: "neutral" },
        { label: "Net Savings", valueLabel: "$7,200 Net Gain", pct: 44, tone: "primary" },
      ],
      formulaNote: "Payback = $9,000 / $450 = 20 months (independent of rival behavior)",
    },
    options: [
      "A 2×2 simultaneous Prisoner's Dilemma matrix against the local utility company.",
      "Standard single-agent NPV / payback analysis, because the utility tariff is exogenous and no rival reacts to the bakery's internal oven upgrade.",
      "A Rubinstein alternating-offers bargaining model against bakery customers.",
      "Mixed-strategy randomization between turning the old and new ovens on each morning.",
    ],
    correctIndex: 1,
    rationale:
      "Game theory shines when outcomes depend on interacting decisions. Here the electricity savings depend purely on internal operations and fixed utility tariffs—standard capital budgeting (20-month payback) is the right tool.",
  },

  // =========================================================================
  // CLASS 2 (weekId: 1 — 3 NEW QUESTIONS): DOMINANCE & PRISONER'S DILEMMA
  // =========================================================================
  {
    id: "q64",
    weekId: 1,
    weekTag: "Class 2: Payoff Redesign",
    difficulty: "applied",
    title: "Escaping an Asymmetric Pricing Dilemma via Loyalty Lock-In",
    scenario:
      "Two cloud backup vendors choose Standard vs. Discount simultaneously. Payoffs ($M): (Std, Std)=(18, 12); (Std, Disc)=(6, 15); (Disc, Std)=(22, 5); (Disc, Disc)=(11, 7). A multi-year enterprise loyalty program shifts L ($M) away from unilateral poaching: (Disc, Std) drops from 22 to 22−L for ScaleCloud, and (Std, Disc) drops from 15 to 15−L for VaultNet.",
    question:
      "What is the minimum loyalty retention shift L required to make (Standard, Standard) a Nash equilibrium for BOTH vendors?",
    hint: "Compute each vendor's unilateral temptation gap (T − R) separately; BOTH must be eliminated.",
    visual: {
      kind: "matrix",
      title: "Asymmetric Cloud Backup Payoff Matrix ($M)",
      caption: "Temptation gaps: ScaleCloud = 22−18 = $4M; VaultNet = 15−12 = $3M",
      rowPlayer: "ScaleCloud",
      colPlayer: "VaultNet",
      rows: ["Standard", "Discount"],
      cols: ["Standard", "Discount"],
      cells: [
        [
          ["18", "12"],
          ["6", "15 − L"],
        ],
        [
          ["22 − L", "5"],
          ["11", "7"],
        ],
      ],
    },
    options: [
      "L = $2M, because the average profit loss in a price war is $2M.",
      "L = $3M, because stopping the smaller firm (VaultNet) is sufficient.",
      "L = $4M, because ScaleCloud needs 22 − L ≤ 18 (L ≥ 4) and VaultNet needs 15 − L ≤ 12 (L ≥ 3); binding max is $4M.",
      "L = $7M, because (18 − 11) = $7M.",
    ],
    correctIndex: 2,
    rationale:
      "For (Standard, Standard) to be a Nash Equilibrium, neither firm can gain by unilaterally cutting: ScaleCloud requires 22 − L ≤ 18 ⇒ L ≥ $4M; VaultNet requires 15 − L ≤ 12 ⇒ L ≥ $3M. Satisfying both requires L ≥ max($4M, $3M) = $4M.",
  },
  {
    id: "q65",
    weekId: 1,
    weekTag: "Class 2: One-Sided Dominance",
    difficulty: "applied",
    title: "Solving When Only the Competitor Has a Dominant Strategy",
    scenario:
      "An established luxury hotel (Row) and a budget aggregator (Column) set holiday cancellation policies simultaneously. Payoffs ($K): (Strict, Flexible)=(40, 30); (Strict, Non-Ref)=(80, 15); (Free Cancel, Flexible)=(65, 25); (Free Cancel, Non-Ref)=(50, 10).",
    question:
      "Does the luxury hotel have a dominant strategy, and what is the unique Nash equilibrium?",
    hint: "Check Column's payoffs across both rows first; once you lock in Column's dominant move, pick Row's best response.",
    visual: {
      kind: "matrix",
      title: "Holiday Cancellation Policy Payoffs ($K)",
      caption: "Asymmetric dominance: only Column has a strictly dominant strategy",
      rowPlayer: "Luxury Hotel",
      colPlayer: "Aggregator",
      rows: ["Strict Policy", "Free Cancel"],
      cols: ["Flexible", "Non-Refundable"],
      cells: [
        [
          ["40", "30"],
          ["80", "15"],
        ],
        [
          ["65", "25"],
          ["50", "10"],
        ],
      ],
    },
    options: [
      "Hotel has no dominant strategy, but Aggregator's strictly dominant strategy is Flexible (30>15 and 25>10), so Hotel best-responds with Free Cancel: unique NE is (Free Cancel, Flexible) = (65, 25).",
      "Hotel's strictly dominant strategy is Strict Policy because $80K is the highest payoff in the matrix.",
      "Neither player has a dominant strategy, so the game has no pure-strategy Nash equilibrium.",
      "Unique NE is (Strict Policy, Non-Refundable) = (80, 15).",
    ],
    correctIndex: 0,
    rationale:
      "Hotel prefers Free Cancel against Flexible (65 > 40) and Strict against Non-Refundable (80 > 50)—no dominant strategy. However, Aggregator strictly prefers Flexible regardless of Hotel's move (30 > 15 and 25 > 10). Anticipating Flexible, Hotel rationally plays Free Cancel, yielding (65, 25).",
  },
  {
    id: "q66",
    weekId: 1,
    weekTag: "Class 2: Dominance Pitfalls",
    difficulty: "executive",
    title: "Weak Dominance vs. Strict Dominance Caution",
    scenario:
      "Two streaming rivals simultaneously choose whether to release a flagship series in November or December. Payoffs: (Nov, Nov)=(5, 5); (Nov, Dec)=(6, 5); (Dec, Nov)=(5, 6); (Dec, Dec)=(5, 5).",
    question:
      "How does November compare to December for the Row player, and why must analysts handle weak dominance more carefully than strict dominance?",
    hint: "Compare Row's payoff in both columns: 5 vs. 5 in Col 1 (tie) and 6 vs. 5 in Col 2 (strictly better).",
    visual: {
      kind: "matrix",
      title: "Streaming Release Window Payoffs",
      caption: "Tie in Column 1, strict advantage in Column 2",
      rowPlayer: "Stream A",
      colPlayer: "Stream B",
      rows: ["November", "December"],
      cols: ["November", "December"],
      cells: [
        [
          ["5", "5"],
          ["6", "5"],
        ],
        [
          ["5", "6"],
          ["5", "5"],
        ],
      ],
    },
    options: [
      "November is strictly dominant because it never loses to December.",
      "November is weakly dominant (ties at 5 vs. Nov, beats 6 > 5 vs. Dec); unlike strict elimination, weakly dominated strategies can still belong to Nash equilibria such as (Dec, Dec) if neither player can strictly improve unilaterally.",
      "December is strictly dominant for both streamers.",
      "Weak dominance guarantees a unique Nash equilibrium regardless of elimination order.",
    ],
    correctIndex: 1,
    rationale:
      "Against November, Row earns 5 either way (tie); against December, Row earns 6 > 5—the textbook definition of weak dominance. Notice (Nov, Nov) is a NE, and even (Dec, Nov) or (Nov, Dec) must be checked carefully because deleting weakly dominated actions can drop valid Nash equilibria.",
  },

  // =========================================================================
  // CLASS 3 (weekId: 2 — 3 NEW QUESTIONS): SEQUENTIAL GAMES & BACKWARD INDUCTION
  // =========================================================================
  {
    id: "q67",
    weekId: 2,
    weekTag: "Class 3: Stackelberg Leadership",
    difficulty: "applied",
    title: "Stackelberg First-Mover Quantity Advantage in Battery Manufacturing",
    scenario:
      "Market inverse demand is P = 100 − 2(q_L + q_F) with marginal cost c = 20 for both firms. Leader (L) commits to factory output q_L first; Follower (F) observes q_L and chooses q_F optimally via BR_F(q_L) = 20 − 0.5 q_L.",
    question:
      "What are the Subgame Perfect Equilibrium outputs (q_L*, q_F*) and market price P*?",
    hint: "Substitute q_F = 20 − 0.5 q_L into P = 100 − 2(q_L + q_F), form π_L = (P − 20)q_L, and set dπ_L/dq_L = 0.",
    visual: {
      kind: "curve",
      title: "Stackelberg Leader Optimization Along Follower Best Response",
      caption: "Leader picks the highest iso-profit point on BR_F(q_L) = 20 − 0.5 q_L",
      xAxisLabel: "Leader Output q_L (0–40)",
      yAxisLabel: "Follower Output q_F (0–40)",
      series: [
        {
          label: "Follower BR: q_F = 20 − 0.5 q_L",
          points: [
            [0, 50],
            [50, 25],
            [100, 0],
          ],
          tone: "primary",
        },
      ],
      markers: [
        { x: 33, y: 33, label: "Cournot (13.3, 13.3)", align: "top" },
        { x: 50, y: 25, label: "Stackelberg (20, 10)", align: "right" },
      ],
    },
    options: [
      "q_L* = 13.33, q_F* = 13.33, P* = $46.67 (identical to simultaneous Cournot).",
      "q_L* = 20, q_F* = 10, P* = $40 (Leader earns $400 vs. Follower's $200).",
      "q_L* = 25, q_F* = 7.5, P* = $35.",
      "q_L* = 10, q_F* = 20, P* = $40 (second-mover advantage).",
    ],
    correctIndex: 1,
    rationale:
      "Substituting q_F = 20 − 0.5 q_L gives P = 100 − 2q_L − 2(20 − 0.5 q_L) = 60 − q_L. Leader profit is π_L = (40 − q_L)q_L, maximized at dπ_L/dq_L = 40 − 2q_L = 0 ⇒ q_L* = 20. Then q_F* = 20 − 0.5(20) = 10, Q* = 30, and P* = 100 − 60 = $40.",
  },
  {
    id: "q68",
    weekId: 2,
    weekTag: "Class 3: Complete Strategies",
    difficulty: "applied",
    title: "Writing a Complete Subgame Perfect Strategy Profile",
    scenario:
      "An entrant decides Enter or Stay Out. If Enter, Incumbent decides Fight (−2, −1) or Accommodate (3, 4). If Stay Out, Incumbent decides whether to Launch Loyalty Upgrade (0, 6) or Keep Legacy Plan (0, 5).",
    question:
      "Which notation specifies a COMPLETE Subgame Perfect Nash Equilibrium strategy profile for both players?",
    hint: "A strategy must specify an action at EVERY decision node belonging to a player, including nodes not reached along the equilibrium path.",
    visual: {
      kind: "tree",
      title: "Two-Subgame Entry & Loyalty Tree",
      caption: "Incumbent has TWO distinct decision nodes (after Enter and after Stay Out)",
      rootPlayer: "Entrant",
      p1Label: "Entrant",
      p2Label: "Incumbent",
      branches: [
        {
          action: "Enter",
          nextPlayer: "Incumbent (Node 1)",
          children: [
            { action: "Fight", payoff: ["-2", "-1"] },
            { action: "Accommodate", payoff: ["3", "4"], note: "BR at Node 1" },
          ],
        },
        {
          action: "Stay Out",
          nextPlayer: "Incumbent (Node 2)",
          children: [
            { action: "Loyalty Upgrade", payoff: ["0", "6"], note: "BR at Node 2" },
            { action: "Keep Legacy", payoff: ["0", "5"] },
          ],
        },
      ],
    },
    options: [
      "(Enter; Accommodate) — off-path nodes after Stay Out can be left blank.",
      "(Enter; Accommodate if Enter, Loyalty Upgrade if Stay Out), yielding outcome (3, 4).",
      "(Stay Out; Fight if Enter, Loyalty Upgrade if Stay Out), yielding outcome (0, 6).",
      "(Enter; Fight if Enter, Keep Legacy if Stay Out), yielding outcome (−2, −1).",
    ],
    correctIndex: 1,
    rationale:
      "At Node 1 (after Enter), Incumbent picks Accommodate (4 > −1). At Node 2 (after Stay Out), Incumbent picks Loyalty Upgrade (6 > 5). Folding back, Entrant compares 3 (Enter) vs. 0 (Stay Out) and chooses Enter. A complete SPNE must list BOTH of Incumbent's contingent node choices.",
  },
  {
    id: "q69",
    weekId: 2,
    weekTag: "Class 3: Timing Advantage",
    difficulty: "executive",
    title: "When Waiting Creates a Second-Mover Advantage in Tech Standards",
    scenario:
      "Firm A chooses Standard X or Standard Y first, bearing $10M pioneering R&D cost. Firm B observes A's choice and can either Copy A's proven standard at half the R&D cost (capturing market share with lower overhead) or Build the Rival standard (triggering a costly format war).",
    question:
      "Using backward induction on the payoffs below, what is the equilibrium outcome and strategic lesson?",
    hint: "Check Firm B's best response in both subgames before evaluating Firm A's root payoff.",
    visual: {
      kind: "tree",
      title: "Sequential Pioneer vs. Fast-Follower Payoffs ($M)",
      caption: "Imitation cost asymmetry flips first-mover advantage",
      rootPlayer: "Firm A (Pioneer)",
      p1Label: "Firm A",
      p2Label: "Firm B (Follower)",
      branches: [
        {
          action: "Pioneer Standard X",
          nextPlayer: "Firm B",
          children: [
            { action: "Copy X (Fast Follow)", payoff: ["$12M", "$24M"] },
            { action: "Build Rival Y", payoff: ["-$4M", "-$6M"] },
          ],
        },
        {
          action: "Wait / Delay",
          nextPlayer: "Firm B",
          children: [
            { action: "B Pioneers X", payoff: ["$20M", "$14M"] },
            { action: "B Also Waits", payoff: ["$6M", "$6M"] },
          ],
        },
      ],
    },
    options: [
      "Firm A pioneers Standard X and earns $24M because moving first always dominates in sequential games.",
      "Firm A chooses Wait ($20M > $12M) because if A waits, B prefers pioneering ($14M > $6M), allowing A to fast-follow and earn $20M—demonstrating a clear second-mover advantage.",
      "Both firms build rival standards and lose money (−$4M, −$6M).",
      "Firm B always waits regardless of Firm A's move.",
    ],
    correctIndex: 1,
    rationale:
      "If A pioneers, B copies ($24M > −$6M), leaving A with $12M. If A waits, B compares pioneering ($14M) against also waiting ($6M) and pioneers, letting A fast-follow for $20M. Because $20M > $12M, A strategically waits—a classic second-mover advantage when imitation is cheaper than pioneering.",
  },

  // =========================================================================
  // CLASS 4 (weekId: 3 — 3 NEW QUESTIONS): SIMULTANEOUS GAMES & OLIGOPOLY
  // =========================================================================
  {
    id: "q70",
    weekId: 3,
    weekTag: "Class 4: N-Firm Cournot",
    difficulty: "applied",
    title: "Adding a Third Rival in a Cournot Capacity Market",
    scenario:
      "An industrial lithium market has inverse demand P = 120 − Q and constant marginal cost c = 0. Currently N = 2 symmetric Cournot firms compete. A third symmetric competitor (N = 3) enters the market.",
    question:
      "Using the symmetric N-firm Cournot formula q_i* = (a − c)/[(N + 1)b], how does each incumbent's equilibrium profit change when N rises from 2 to 3?",
    hint: "Compute π_i* = (a−c)² / [(N+1)² b] for N=2 (denominator 9) and N=3 (denominator 16).",
    visual: {
      kind: "curve",
      title: "Cournot Equilibrium Price & Per-Firm Profit vs. Rival Count N",
      caption: "P = 120 − Q, c = 0 (Monopoly = $3,600; N=2 = $1,600; N=3 = $900)",
      xAxisLabel: "Number of Symmetric Firms (N = 1 to 5)",
      yAxisLabel: "Per-Firm Profit (% of Monopoly)",
      series: [
        {
          label: "Per-Firm Profit 4/(N+1)²",
          points: [
            [0, 100],
            [25, 44],
            [50, 25],
            [75, 16],
            [100, 11],
          ],
          tone: "primary",
        },
      ],
      markers: [
        { x: 25, y: 44, label: "N=2 ($1,600)", align: "top" },
        { x: 50, y: 25, label: "N=3 ($900)", align: "top" },
      ],
    },
    options: [
      "Per-firm profit drops by 33%, from $1,600 to $1,067.",
      "Per-firm profit drops by 43.75%, from $1,600 (each produces 40 at P=$40) to $900 (each produces 30 at P=$30).",
      "Per-firm profit collapses instantly to $0 as soon as a third firm enters.",
      "Per-firm profit stays unchanged at $1,600 because market demand is unchanged.",
    ],
    correctIndex: 1,
    rationale:
      "At N=2: q_i* = 120/3 = 40, Q = 80, P = 40, π_i* = 40×40 = $1,600. At N=3: q_i* = 120/4 = 30, Q = 90, P = 30, π_i* = 30×30 = $900. Each incumbent loses $700/$1,600 = 43.75% of its profit from a single symmetric entrant!",
  },
  {
    id: "q71",
    weekId: 3,
    weekTag: "Class 4: Differentiated Bertrand",
    difficulty: "applied",
    title: "Computing Differentiated Bertrand Equilibrium Prices",
    scenario:
      "Two cloud analytics vendors face symmetric differentiated demands: q_1 = 60 − 2p_1 + p_2 and q_2 = 60 − 2p_2 + p_1, with marginal cost c = $12 per seat. Maximizing π_1 = (p_1 − 12)(60 − 2p_1 + p_2) yields the upward-sloping best response p_1 = 21 + 0.25 p_2.",
    question:
      "What is the symmetric Bertrand-Nash equilibrium price p* and per-vendor profit π*?",
    hint: "Impose symmetry p_1* = p_2* = p* inside p* = 21 + 0.25 p*, then plug p* back into q_1 and π_1.",
    visual: {
      kind: "curve",
      title: "Upward-Sloping Price Best-Response Curves (Strategic Complements)",
      caption: "Intersection of BR_1(p_2) and BR_2(p_1) escapes P = MC = $12",
      xAxisLabel: "Vendor 2 Price p_2 ($0–$50)",
      yAxisLabel: "Vendor 1 Price p_1 ($0–$50)",
      series: [
        {
          label: "BR_1: p_1 = 21 + 0.25 p_2",
          points: [
            [0, 42],
            [56, 56],
            [100, 67],
          ],
          tone: "primary",
        },
        {
          label: "BR_2: p_2 = 21 + 0.25 p_1",
          points: [
            [42, 0],
            [56, 56],
            [67, 100],
          ],
          tone: "secondary",
        },
      ],
      markers: [{ x: 56, y: 56, label: "NE: ($28, $28)", align: "right" }],
    },
    options: [
      "p* = $12 (equal to marginal cost), π* = $0 by the Bertrand Paradox.",
      "p* = $21, q* = 39, π* = $351.",
      "p* = $28, q* = 32, π* = $512.",
      "p* = $36, q* = 24, π* = $576.",
    ],
    correctIndex: 2,
    rationale:
      "Setting p* = 21 + 0.25 p* gives 0.75 p* = 21 ⇒ p* = $28. Equilibrium quantity is q* = 60 − 2(28) + 28 = 32 seats, and profit is π* = (28 − 12) × 32 = 16 × 32 = $512—demonstrating how brand differentiation defeats the Bertrand Paradox.",
  },
  {
    id: "q72",
    weekId: 3,
    weekTag: "Class 4: 3×3 IESDS",
    difficulty: "executive",
    title: "Iterated Elimination on a 3×3 Product Tier Matrix",
    scenario:
      "Two fintech startups simultaneously select a subscription tier: Basic, Pro, or Enterprise. Payoffs ($M) are shown in the 3×3 matrix below.",
    question:
      "Apply Iterated Elimination of Strictly Dominated Strategies (IESDS) step by step. Which unique dominance-solvable Nash equilibrium survives?",
    hint: "Check Column's Enterprise column first (strictly beaten by Pro), then check Row's remaining strategies in the reduced 3×2 matrix.",
    visual: {
      kind: "matrix",
      title: "3×3 Fintech Tier Selection Matrix ($M)",
      caption: "Prune strictly dominated actions iteratively",
      rowPlayer: "FinTech A",
      colPlayer: "FinTech B",
      rows: ["Basic", "Pro", "Enterprise"],
      cols: ["Basic", "Pro", "Enterprise"],
      cells: [
        [
          ["4", "3"],
          ["2", "5"],
          ["6", "1"],
        ],
        [
          ["7", "4"],
          ["5", "6"],
          ["3", "2"],
        ],
        [
          ["6", "2"],
          ["4", "5"],
          ["8", "0"],
        ],
      ],
    },
    options: [
      "(Basic, Basic) = (4, 3).",
      "(Enterprise, Enterprise) = (8, 0).",
      "(Pro, Pro) = (5, 6).",
      "No strategy is strictly dominated, so IESDS eliminates nothing.",
    ],
    correctIndex: 2,
    rationale:
      "Round 1: For FinTech B, Pro (5, 6, 5) strictly dominates Enterprise (1, 2, 0)—delete Col Enterprise. Round 2: In the remaining 3×2 game, for FinTech A, Pro (7, 5) strictly dominates both Basic (4, 2) and Enterprise (6, 4)—delete Row Basic and Row Enterprise. Round 3: Facing Row Pro, FinTech B picks Pro (6 > 4). Unique surviving equilibrium: (Pro, Pro) = (5, 6).",
  },

  // =========================================================================
  // CLASS 5 (weekId: 4 — 3 NEW QUESTIONS): MIXED STRATEGIES & RANDOMIZATION
  // =========================================================================
  {
    id: "q73",
    weekId: 4,
    weekTag: "Class 5: Mixed Equilibrium Math",
    difficulty: "applied",
    title: "Computing Asymmetric Mixing Weights & Verifying Expected Profit",
    scenario:
      "An e-commerce brand chooses Flash Sale (prob p) vs. Regular Price (1−p), while a rival aggregator chooses Push Alerts (prob q) vs. Standard Feed (1−q). Payoffs: (Flash, Push)=(2, 6); (Flash, Std)=(8, 2); (Regular, Push)=(5, 1); (Regular, Std)=(4, 5).",
    question:
      "What are the exact equilibrium probabilities (p*, q*) and the e-commerce brand's equilibrium expected payoff E[u_1]?",
    hint: "Use Rival's payoffs to solve p*, use Brand's payoffs to solve q*, then plug q* into EITHER of Brand's rows to check E[u_1].",
    visual: {
      kind: "matrix",
      title: "Flash Sale vs. Aggregator Alert Matrix",
      caption: "No pure NE — solve via cross-player indifference",
      rowPlayer: "Brand (p = Flash)",
      colPlayer: "Aggregator (q = Push)",
      rows: ["Flash Sale (p)", "Regular Price (1−p)"],
      cols: ["Push Alerts (q)", "Standard Feed (1−q)"],
      cells: [
        [
          ["2", "6"],
          ["8", "2"],
        ],
        [
          ["5", "1"],
          ["4", "5"],
        ],
      ],
    },
    options: [
      "p* = 0.50, q* = 0.50, E[u_1] = 4.75.",
      "p* = 0.50, q* = 4/7 (57.1%), E[u_1] = 4.57.",
      "p* = 4/7 (57.1%), q* = 0.50, E[u_1] = 5.00.",
      "p* = 0.25, q* = 0.75, E[u_1] = 3.50.",
    ],
    correctIndex: 1,
    rationale:
      "Solve p* from Aggregator's indifference: 6p + 1(1−p) = 2p + 5(1−p) ⇒ 5p + 1 = 5 − 3p ⇒ 8p = 4 ⇒ p* = 0.50. Solve q* from Brand's indifference: 2q + 8(1−q) = 5q + 4(1−q) ⇒ 8 − 6q = 4 + q ⇒ 7q = 4 ⇒ q* = 4/7 ≈ 57.1%. Brand's expected payoff: 4 + 4/7 = 32/7 ≈ 4.57 (check Flash: 8 − 24/7 = 32/7 ✓).",
  },
  {
    id: "q74",
    weekId: 4,
    weekTag: "Class 5: Auditing Paradox",
    difficulty: "executive",
    title: "Comparative Statics in a Regulatory Inspection Game",
    scenario:
      "In a compliance inspection game, a firm chooses Violate (p) or Comply (1−p) while an auditor chooses Inspect (q) or Skip (1−q). Payoffs: (Comply, Inspect)=(0, −2); (Comply, Skip)=(0, 0); (Violate, Inspect)=(−F, 6); (Violate, Skip)=(4, −10). Parliament votes to raise the fine F from 6 to 16.",
    question:
      "How does raising the fine F from 6 to 16 shift the mixed-strategy Nash equilibrium (p*, q*)?",
    hint: "Check which player's payoff matrix contains F—remember your opponent's payoffs determine your own probability!",
    visual: {
      kind: "curve",
      title: "The Auditing Paradox: Effect of Fine F on Equilibrium Mix",
      caption: "p* stays flat at 1/9 (11.1%) while q* drops from 40% to 20%",
      xAxisLabel: "Statutory Fine Level F (0 to 20)",
      yAxisLabel: "Equilibrium Probability (%)",
      series: [
        {
          label: "Audit Rate q* = 4/(4+F)",
          points: [
            [0, 100],
            [30, 40],
            [50, 29],
            [80, 20],
            [100, 17],
          ],
          tone: "primary",
        },
        {
          label: "Violation Rate p* = 1/9 (11.1%)",
          points: [
            [0, 11],
            [100, 11],
          ],
          tone: "accent",
          dashed: true,
        },
      ],
      markers: [
        { x: 30, y: 40, label: "F=6: q*=40%", align: "top" },
        { x: 80, y: 20, label: "F=16: q*=20%", align: "top" },
      ],
    },
    options: [
      "The firm's violation rate p* drops in half while the regulator's audit rate q* stays at 40%.",
      "The firm's violation rate p* stays unchanged at 1/9 (11.1%), while the regulator's equilibrium audit rate q* falls from 40% to 20%.",
      "Violations drop to 0% immediately because F = 16 > 4.",
      "Both p* and q* increase because the regulator earns more from fines.",
    ],
    correctIndex: 1,
    rationale:
      "The firm's violation rate p* makes the auditor indifferent: 6p − 2(1−p) = −10p ⇒ 18p = 2 ⇒ p* = 1/9, completely independent of F! Meanwhile the auditor's q* makes the firm indifferent: −Fq + 4(1−q) = 0 ⇒ q* = 4/(4+F), falling from 4/10 (40%) at F=6 to 4/20 (20%) at F=16.",
  },
  {
    id: "q75",
    weekId: 4,
    weekTag: "Class 5: Support Discipline",
    difficulty: "applied",
    title: "Never Randomize Over a Strictly Dominated Action",
    scenario:
      "A logistics operator has three dispatch strategies (North, Central, South). Against every rival move, South yields strictly lower expected profit than a 50–50 blend of North and Central.",
    question:
      "In any mixed-strategy Nash equilibrium, what probability weight must the operator assign to South?",
    hint: "Apply the Support Indifference rule: every pure action played with positive probability must achieve the maximum attainable expected payoff.",
    visual: {
      kind: "bargaining",
      title: "Mixed-Strategy Support Constraint",
      caption: "Dominated actions always receive 0% weight in equilibrium",
      totalLabel: "100% Probability Mass",
      segments: [
        { label: "North (p_N > 0)", valueLabel: "Active Support", pct: 58, tone: "primary" },
        { label: "Central (p_C > 0)", valueLabel: "Active Support", pct: 42, tone: "secondary" },
      ],
      formulaNote: "Pr(South) = 0 because E[u(South)] < E[u(0.5 North + 0.5 Central)] for all rival strategies",
    },
    options: [
      "Exactly 0%, because even a strategy dominated by a mixed combination can never earn the maximum expected payoff.",
      "At least 10% to keep the competitor guessing across all three routes.",
      "33.3%, because three available actions require uniform randomization.",
      "Positive probability whenever South has the lowest fuel cost in one cell.",
    ],
    correctIndex: 0,
    rationale:
      "A core theorem of mixed strategies is that any pure action strictly dominated—even by a mixed combination of other actions—yields strictly less expected payoff than shifting its weight onto the dominating mix, so its equilibrium probability is strictly zero.",
  },

  // =========================================================================
  // CLASS 6 (weekId: 5 — 3 NEW QUESTIONS): STRATEGIC COMMITMENT
  // =========================================================================
  {
    id: "q76",
    weekId: 5,
    weekTag: "Class 6: Commitment Cost Band",
    difficulty: "applied",
    title: "Computing the Feasible Commitment Budget Window (K_min to K_max)",
    scenario:
      "Without commitment, an incumbent earns $10M as a monopolist, $4M accommodating entry, or $1M fighting entry (Entrant earns $3M if accommodated, −$2M if fought). By signing an irreversible volume-rebate contract of cost K (which locks in $4M extra fighting efficiency if entry occurs, raising gross fighting payoff from $1M to $5M while leaving gross accommodation at $4M), the incumbent can flip its post-entry incentive.",
    question:
      "For what range of upfront commitment cost K is the contract BOTH credible (flips post-entry incentive to Fight) AND net-profitable (beats accommodating without commitment)?",
    hint: "Verify post-entry credibility (5 − K > 4 − K) AND compare net deterred monopoly profit (10 − K) against un-committed accommodation ($4M).",
    visual: {
      kind: "tree",
      title: "Post-Commitment Entry Deterrence Payoffs ($M)",
      caption: "Test both credibility (Fight > Accom) and profitability (10 − K > 4)",
      rootPlayer: "Incumbent (Spend K)",
      p1Label: "Incumbent",
      p2Label: "Entrant",
      branches: [
        {
          action: "Commit (Cost K)",
          nextPlayer: "Entrant",
          children: [
            { action: "Enter → Incumbent Fights", payoff: ["5 − K", "-2"], note: "5−K > 4−K (Credible)" },
            { action: "Stay Out (Deterred)", payoff: ["10 − K", "0"], note: "Must beat $4M" },
          ],
        },
        {
          action: "No Commitment",
          nextPlayer: "Entrant",
          children: [
            { action: "Enter → Accommodate", payoff: ["4", "3"], note: "Baseline outcome" },
            { action: "Stay Out", payoff: ["10", "0"] },
          ],
        },
      ],
    },
    options: [
      "Any K > $0 up to K < $6M, because post-entry Fight (5 − K) beats Accommodate (4 − K), and deterred profit (10 − K) beats baseline accommodation ($4M) whenever K < $6M.",
      "Only K < $1M, because 5 − 4 = $1M.",
      "Any K < $10M, because monopoly profit is $10M.",
      "No value of K works because K is sunk before entry.",
    ],
    correctIndex: 0,
    rationale:
      "Once the contract is signed, K is sunk across both post-entry branches, while the contract's operational efficiency makes Fight ($5M − K) strictly beat Accommodate ($4M − K)—so fighting is credible! Entrant stays out, netting Incumbent 10 − K. This beats un-committed accommodation ($4M) whenever 10 − K > 4 ⇒ K < $6M.",
  },
  {
    id: "q77",
    weekId: 5,
    weekTag: "Class 6: Fudenberg-Tirole Taxonomy",
    difficulty: "executive",
    title: "Puppy-Dog Restraint in Differentiated Price Competition",
    scenario:
      "A boutique SaaS vendor faces an imminent entrant in a differentiated price-setting market (prices are strategic complements). Entry cannot be deterred profitably. An aggressive $3M sales-automation investment lowers marginal cost by $3.5M directly, but because the entrant observes the lower cost and slashes its own price to defend share, the incumbent loses $5M in gross revenue.",
    question:
      "According to the Fudenberg–Tirole commitment taxonomy, what is the net strategic profit impact of investing, and which posture should the incumbent adopt?",
    hint: "Combine Direct Cost Savings (+$3.5M), Strategic Price-War Loss (−$5.0M), and Upfront CapEx (−$3.0M).",
    visual: {
      kind: "bargaining",
      title: "Envelope Decomposition of Aggressive Investment ($M)",
      caption: "Direct savings (+$3.5M) overwhelmed by strategic retaliation (−$5.0M) + CapEx (−$3.0M)",
      totalLabel: "Net Impact = −$4.5M",
      segments: [
        { label: "Direct Savings", valueLabel: "+$3.5M", pct: 30, tone: "primary" },
        { label: "Rival Price Cut", valueLabel: "−$5.0M", pct: 44, tone: "secondary" },
        { label: "Upfront CapEx", valueLabel: "−$3.0M", pct: 26, tone: "neutral" },
      ],
      formulaNote: "Accommodated Strategic Complements (Bertrand) → Play Puppy Dog (stay soft/small)",
    },
    options: [
      "Net impact is +$0.5M; play Top Dog and overinvest to crush the entrant.",
      "Net impact is −$4.5M; play Puppy Dog by withholding aggressive expansion so the rival keeps prices high.",
      "Net impact is +$3.5M because sunk CapEx never enters executive ROI.",
      "Play Lean-and-Hungry by announcing a price war without investing.",
    ],
    correctIndex: 1,
    rationale:
      "Naive NPV counts $3.5M − $3.0M = +$0.5M, missing the −$5.0M strategic price-retaliation loss under strategic complements (total net impact = −$4.5M). When accommodating a rival in a Bertrand market, Puppy-Dog restraint avoids triggering a price war.",
  },
  {
    id: "q78",
    weekId: 5,
    weekTag: "Class 6: Hold-Up & Contracts",
    difficulty: "applied",
    title: "Solving Relationship-Specific Supplier Hold-Up",
    scenario:
      "A specialty lens maker must invest $12M in custom molds usable ONLY for a single smartphone OEM. If the OEM honors the $20M supply price, the lens maker nets +$8M. However, once the $12M mold is sunk, the OEM can threaten to walk away unless price is cut to $9M (leaving the lens maker with $9M − $12M = −$3M overall, yet $9M > $0 ex-post salvage).",
    question:
      "What does backward induction predict without a binding contract, and which strategic commitment solves the hold-up?",
    hint: "Check what happens ex-post once the $12M is sunk, then look at what the lens maker does at Stage 1.",
    visual: {
      kind: "tree",
      title: "Supplier Hold-Up Extensive-Form Tree ($M)",
      caption: "Ex-post renegotiation kills ex-ante efficient investment",
      rootPlayer: "Lens Supplier",
      p1Label: "Supplier",
      p2Label: "Smartphone OEM",
      branches: [
        {
          action: "Invest $12M Custom Mold",
          nextPlayer: "OEM (Post-Sunk)",
          children: [
            { action: "Honor $20M", payoff: ["+$8M", "+$15M"] },
            { action: "Renegotiate to $9M", payoff: ["-$3M", "+$26M"], note: "OEM best response!" },
          ],
        },
        {
          action: "Do Not Invest",
          payoff: ["$0M", "$0M"],
        },
      ],
    },
    options: [
      "Supplier invests anyway because the OEM promises verbally to honor $20M.",
      "Without commitment, OEM renegotiates to $9M ($26M > $15M), so Supplier anticipates −$3M < $0 and refuses to invest; solving this requires an ex-ante take-or-pay contract, OEM co-funded tooling, or vertical integration.",
      "Supplier invests and counters with a mixed strategy.",
      "OEM voluntarily pays $20M because $12M is a sunk cost.",
    ],
    correctIndex: 1,
    rationale:
      "Once the $12M mold is sunk, the OEM's subgame best response is renegotiation ($26M > $15M), leaving Supplier with −$3M. Anticipating hold-up, Supplier refuses to invest and both lose $23M of joint surplus. Co-funded tooling or a legally enforceable take-or-pay contract commits the OEM credibly.",
  },

  // =========================================================================
  // CLASS 7 (weekId: 6 — 3 NEW QUESTIONS): REPEATED GAMES & COOPERATION
  // =========================================================================
  {
    id: "q79",
    weekId: 6,
    weekTag: "Class 7: Asymmetric Cartels",
    difficulty: "applied",
    title: "Weakest-Link Patience Threshold in an Asymmetric Duopoly",
    scenario:
      "Leader (70% share) and Challenger (30% share) compete infinitely with common discount factor δ = 0.60. Quarterly payoffs ($M): Leader has R=70, T=90, P=40; Challenger has R=30, T=55, P=15.",
    question:
      "Can tacit cooperation be sustained under Grim Trigger at δ = 0.60, and which firm is the binding constraint?",
    hint: "Calculate δ_i* = (T_i − R_i)/(T_i − P_i) for BOTH Leader and Challenger, then compare δ = 0.60 against max(δ_L*, δ_C*).",
    visual: {
      kind: "auction",
      title: "Asymmetric Discount Factor Thresholds (Leader vs. Challenger)",
      caption: "Tacit collusion requires δ ≥ max(δ_L*, δ_C*)",
      mode: "scale",
      axisLabel: "Discount Factor δ (0.00 to 1.00)",
      scalePoints: [
        { pos: 40, label: "δ_L* = 0.40", sublabel: "Leader bound", tone: "primary" },
        { pos: 60, label: "Actual δ = 0.60", sublabel: "Market patience", tone: "danger" },
        { pos: 63, label: "δ_C* = 0.625", sublabel: "Challenger bound", tone: "accent" },
      ],
      highlightBand: { from: 63, to: 100, label: "Stable Collusion Zone (δ ≥ 0.625)" },
      formulaNote: "δ_L* = (90−70)/(90−40) = 0.40; δ_C* = (55−30)/(55−15) = 0.625",
    },
    options: [
      "Yes, because the Leader's threshold is 0.40 and 0.60 > 0.40.",
      "Yes, because the average threshold across both firms is 0.5125 < 0.60.",
      "No — Challenger is the binding weakest link with δ_C* = 25/40 = 0.625 > 0.60, so Challenger defects and collusion unravels.",
      "No — Leader defects first because $90M is larger than $55M.",
    ],
    correctIndex: 2,
    rationale:
      "Leader's bound is δ_L* = (90−70)/(90−40) = 0.40 (stable), but Challenger's bound is δ_C* = (55−30)/(55−15) = 25/40 = 0.625. Because actual δ = 0.60 < 0.625, the smaller maverick firm gains more from secret undercutting than it loses in a price war, breaking cooperation.",
  },
  {
    id: "q80",
    weekId: 6,
    weekTag: "Class 7: Finite Punishment",
    difficulty: "executive",
    title: "Calibrating a Finite L-Quarter Retaliation Window",
    scenario:
      "Using Challenger's payoffs (R = 30, T = 55, P = 15), suppose interest rates fall so δ rises to 0.75. Instead of eternal Grim Trigger, the industry enforces a temporary L-quarter price war after any defection before returning to cooperation.",
    question:
      "What is the MINIMUM integer punishment length L (in quarters) required to deter Challenger from cheating at δ = 0.75?",
    hint: "Compare the one-shot cheating gain (T − R = $25M) against cumulative discounted punishment (R − P)(δ + δ² + ... + δ^L) = 15(0.75 + 0.5625 + 0.4219 + ...).",
    visual: {
      kind: "curve",
      title: "Present Value of L-Quarter Punishment vs. Cheating Windfall ($25M)",
      caption: "PV(L) = 15 × (0.75 + 0.75² + ... + 0.75^L)",
      xAxisLabel: "Punishment Duration L (1 to 4 Quarters)",
      yAxisLabel: "Present Value ($M)",
      series: [
        {
          label: "PV of Punishment",
          points: [
            [0, 28],
            [33, 49],
            [67, 65],
            [100, 77],
          ],
          tone: "primary",
        },
        {
          label: "Cheating Gain ($25M)",
          points: [
            [0, 62],
            [100, 62],
          ],
          tone: "accent",
          dashed: true,
        },
      ],
      markers: [
        { x: 33, y: 49, label: "L=2 ($19.7M)", align: "top" },
        { x: 67, y: 65, label: "L=3 ($26.0M ✓)", align: "top" },
      ],
    },
    options: [
      "L = 1 quarter ($11.25M loss).",
      "L = 2 quarters ($19.69M loss).",
      "L = 3 quarters ($26.02M loss > $25M cheating windfall).",
      "Only infinite Grim Trigger (L = ∞) can ever deter defection.",
    ],
    correctIndex: 2,
    rationale:
      "Cheating nets T − R = $25M today. Each punishment quarter costs R − P = $15M. At δ = 0.75: L=1 yields 15(0.75) = $11.25M; L=2 yields 15(0.75 + 0.5625) = $19.69M (< $25M); L=3 yields 15(0.75 + 0.5625 + 0.4219) = $26.02M (> $25M). Thus L = 3 quarters suffices!",
  },
  {
    id: "q81",
    weekId: 6,
    weekTag: "Class 7: Multimarket Contact",
    difficulty: "executive",
    title: "Mutual Forbearance Through Multimarket Contact",
    scenario:
      "Two global airlines compete in Market A (where δ_A* = 0.72) and Market B (where δ_B* = 0.35). Both airlines share discount factor δ = 0.60. Separately, cooperation fails in Market A (0.60 < 0.72) and succeeds in Market B (0.60 > 0.35).",
    question:
      "How can multimarket contact stabilize pricing in BOTH markets simultaneously?",
    hint: "Pool the two markets' incentive constraints: excess deterrence slack in Market B can cover the temptation shortfall in Market A.",
    visual: {
      kind: "bargaining",
      title: "Pooling Incentive Slack Across Linked Markets (δ = 0.60)",
      caption: "Retaliation across both routes deters localized undercutting",
      totalLabel: "Combined Pooled Constraint",
      segments: [
        { label: "Market A Deficit", valueLabel: "Shortfall alone", pct: 40, tone: "secondary" },
        { label: "Market B Slack", valueLabel: "Surplus deterrence", pct: 60, tone: "primary" },
      ],
      formulaNote: "Stable if Σ [δ/(1−δ)](R_m − P_m) ≥ Σ (T_m − R_m) across Market A + Market B",
    },
    options: [
      "By threatening cross-market retaliation: cheating in Market A triggers punishment in BOTH A and B, transferring Market B's surplus patience slack to stabilize Market A.",
      "Multimarket contact always destroys cooperation because it doubles the number of opportunities to cheat.",
      "By exiting Market B so each airline holds a local monopoly.",
      "Multimarket contact only works when both markets have identical discount thresholds.",
    ],
    correctIndex: 0,
    rationale:
      "When firms pool constraints across asymmetric markets (Bernheim–Whinston), excess deterrence slack in the stable high-margin Market B disciplines temptation in the fragile Market A—provided the combined present value of punishment exceeds combined one-shot cheating gains.",
  },

  // =========================================================================
  // CLASS 8 (weekId: 7 — 3 NEW QUESTIONS): AUCTIONS I & BIDDING STRATEGY
  // =========================================================================
  {
    id: "q82",
    weekId: 7,
    weekTag: "Class 8: Expected Revenue",
    difficulty: "applied",
    title: "Expected Auction Revenue & The Value of Adding One Bidder",
    scenario:
      "A municipality auctions a commercial EV charging concession with independent private values uniformly distributed on [$0, $100M] among symmetric risk-neutral bidders (zero seller reserve).",
    question:
      "Using the IPV Uniform expected-revenue formula E[R] = [(N − 1)/(N + 1)] V_max, how much does expected seller revenue rise when bidder participation expands from N = 3 to N = 5?",
    hint: "Evaluate (N−1)/(N+1) × $100M at N = 3 and at N = 5, then take the difference.",
    visual: {
      kind: "auction",
      title: "Expected Revenue Scaling With Bidder Count N (Uniform [$0, $100M])",
      caption: "Revenue Equivalence: identical expected revenue in FPA, SPA, English & Dutch",
      mode: "scale",
      axisLabel: "Expected Seller Revenue ($M)",
      scalePoints: [
        { pos: 33, label: "N=2: $33.3M", tone: "muted" },
        { pos: 50, label: "N=3: $50.0M", sublabel: "2/4 × $100M", tone: "primary" },
        { pos: 67, label: "N=5: $66.7M", sublabel: "4/6 × $100M", tone: "accent" },
      ],
      highlightBand: { from: 50, to: 67, label: "+$16.7M Gain From 2 Extra Bidders" },
      formulaNote: "E[R] = [(N − 1)/(N + 1)] × $100M",
    },
    options: [
      "Expected revenue rises from $33.3M to $50.0M (+$16.7M).",
      "Expected revenue rises from $50.0M to $66.7M (+$16.7M) across ALL four standard auction formats.",
      "Expected revenue rises only in a First-Price Sealed-Bid auction, while Second-Price stays at $50.0M.",
      "Expected revenue rises from $75.0M to $83.3M (+$8.3M).",
    ],
    correctIndex: 1,
    rationale:
      "At N=3: E[R] = (2/4) × $100M = $50.0M. At N=5: E[R] = (4/6) × $100M = $66.7M—an increase of +$16.7M (+33.3%). By the Revenue Equivalence Theorem, this exact revenue gain holds in English, Dutch, First-Price, and Second-Price auctions.",
  },
  {
    id: "q83",
    weekId: 7,
    weekTag: "Class 8: Winner's Curse Math",
    difficulty: "executive",
    title: "Conditioning Common-Value Bids as Rival Count Grows",
    scenario:
      "Private-equity funds bid for a common-value oil field. Each receives an unbiased noisy estimate s_i = V + ε_i with ε_i uniform on [−$20M, +$20M]. Your estimate is s_1 = $140M. Remember E[max(ε_1,...,ε_N)] = [(N−1)/(N+1)] × $20M.",
    question:
      "How does your conditional break-even valuation E[V | s_1 = $140M, Win] change when the number of competing bidders jumps from N = 3 to N = 9?",
    hint: "Compute the Winner's Curse overestimation bias [(N−1)/(N+1)] × $20M for N = 3 and N = 9, then subtract from $140M.",
    visual: {
      kind: "curve",
      title: "Winner's Curse Valuation Shrinkage as Bidder Count N Rises",
      caption: "More rivals = higher optimism bias upon winning (s_1 = $140M, a = $20M)",
      xAxisLabel: "Number of Competing Bidders (N = 1 to 10)",
      yAxisLabel: "Conditional Value E[V | Win] ($M)",
      series: [
        {
          label: "140 − 20(N−1)/(N+1)",
          points: [
            [0, 100],
            [22, 50],
            [44, 33],
            [89, 20],
            [100, 18],
          ],
          tone: "accent",
        },
      ],
      markers: [
        { x: 22, y: 50, label: "N=3: $130M", align: "top" },
        { x: 89, y: 20, label: "N=9: $124M", align: "top" },
      ],
    },
    options: [
      "It rises from $130M to $136M because more rivals push bids closer to true value.",
      "It stays fixed at $140M because your geologist's estimate is statistically unbiased.",
      "It FALLS from $130M (bias $10M) to $124M (bias $16M), forcing you to bid MORE conservatively as competition intensifies.",
      "It falls to $100M regardless of N.",
    ],
    correctIndex: 2,
    rationale:
      "At N=3, winning implies your error averaged (2/4)×$20M = +$10M, so E[V|Win] = $130M. At N=9, winning implies beating 8 rivals—averaging (8/10)×$20M = +$16M overestimation, dropping E[V|Win] to $124M. Common-value bidding reverses the IPV intuition: more bidders can require LOWER bids.",
  },
  {
    id: "q84",
    weekId: 7,
    weekTag: "Class 8: Revenue Equivalence Limits",
    difficulty: "applied",
    title: "When Bidder Risk Aversion Breaks Revenue Equivalence",
    scenario:
      "A boutique defense contractor auctions a mission-critical manufacturing facility to N = 4 risk-averse corporate buyers with independent private values. Winning avoids a severe supply-chain disruption, so buyers strongly dislike losing.",
    question:
      "Which sealed-bid format generates strictly HIGHER expected revenue for the seller, and why?",
    hint: "Check whether risk aversion changes truthful dominance in Second-Price vs. bid shading in First-Price.",
    visual: {
      kind: "auction",
      title: "Risk-Averse Bidding: First-Price vs. Second-Price",
      caption: "Risk aversion acts as self-insurance in FPA, reducing bid shading",
      mode: "compare",
      lanes: [
        {
          heading: "First-Price Sealed-Bid (FPA)",
          rule: "Higher Expected Revenue",
          detail: "Risk-averse buyers shade LESS (bid higher) to insure against losing.",
          arrow: "sealed",
        },
        {
          heading: "Second-Price Sealed-Bid (SPA)",
          rule: "Unchanged Revenue",
          detail: "Truthful bidding b* = v remains weakly dominant regardless of risk attitude.",
          arrow: "sealed",
        },
      ],
      formulaNote: "Under bidder risk aversion: E[R_FPA] > E[R_SPA]",
    },
    options: [
      "Second-Price Sealed-Bid, because risk-averse bidders overbid above their true value to guarantee winning.",
      "First-Price Sealed-Bid, because risk-averse buyers shade less aggressively (bidding closer to v_i) to buy insurance against losing, whereas Second-Price bids stay unchanged at v_i.",
      "Both still yield identical expected revenue under the Revenue Equivalence Theorem.",
      "English ascending auction always beats First-Price under risk aversion.",
    ],
    correctIndex: 1,
    rationale:
      "Truthful bidding (b = v) in a Second-Price auction is weakly dominant regardless of utility curvature, so SPA revenue is unchanged. In First-Price, bidding slightly higher trades a small deterministic margin cut for a higher win probability—an attractive insurance trade for risk-averse buyers, lifting E[R_FPA] > E[R_SPA].",
  },

  // =========================================================================
  // CLASS 9 (weekId: 8 — 3 NEW QUESTIONS): MECHANISM DESIGN & AUCTIONS II
  // =========================================================================
  {
    id: "q85",
    weekId: 8,
    weekTag: "Class 9: Optimal Reserve Price",
    difficulty: "applied",
    title: "Calculating the Myerson Optimal Reserve Price",
    scenario:
      "A media conglomerate auctions exclusive regional streaming rights valued by symmetric IPV bidders uniformly on [$0, $80M]. If the rights go unsold, the conglomerate can monetize them internally for v_0 = $20M.",
    question:
      "Using Myerson's optimal reserve formula for Uniform [0, V_max], what reserve price r* maximizes expected seller revenue, and how does r* change if bidder count grows from N = 2 to N = 6?",
    hint: "Compute r* = (V_max + v_0) / 2 and check whether N appears in the virtual-valuation equation.",
    visual: {
      kind: "auction",
      title: "Myerson Optimal Reserve Price (V_max = $80M, Seller Value v_0 = $20M)",
      caption: "Virtual valuation ψ(r*) = 2r* − 80 = 20 ⇒ r* = $50M",
      mode: "scale",
      axisLabel: "Valuation Scale ($0M to $80M)",
      scalePoints: [
        { pos: 25, label: "v_0 = $20M", sublabel: "Seller internal value", tone: "muted" },
        { pos: 63, label: "r* = $50M", sublabel: "Optimal reserve", tone: "primary" },
        { pos: 100, label: "V_max = $80M", tone: "accent" },
      ],
      highlightBand: { from: 25, to: 63, label: "Intentional No-Sale Trade-Off Band ($20M–$50M)" },
      formulaNote: "r* = (V_max + v_0)/2 = ($80M + $20M)/2 = $50M (independent of N!)",
    },
    options: [
      "r* = $20M (set equal to seller internal value v_0), rising toward $80M as N grows.",
      "r* = $40M, falling toward $20M as N grows from 2 to 6.",
      "r* = $50M, and remarkably it stays $50M regardless of whether N = 2 or N = 6.",
      "r* = $60M, because the seller should extract 75% of maximum valuation.",
    ],
    correctIndex: 2,
    rationale:
      "For Uniform [0, V_max], virtual valuation is ψ(v) = v − (V_max − v) = 2v − V_max. Setting ψ(r*) = v_0 gives 2r* − 80 = 20 ⇒ r* = ($80M + $20M)/2 = $50M. Under i.i.d. IPV, the optimal reserve is completely independent of bidder count N.",
  },
  {
    id: "q86",
    weekId: 8,
    weekTag: "Class 9: Ad Auctions (GSP vs. VCG)",
    difficulty: "executive",
    title: "Why Truthful Bidding Breaks in Sponsored-Search GSP Auctions",
    scenario:
      "A search engine auctions 2 slots: Slot 1 receives 100 clicks/hr; Slot 2 receives 60 clicks/hr. Three advertisers value a click at v_1 = $10, v_2 = $6, and v_3 = $2. Suppose all three bid truthfully (b_1=$10, b_2=$6, b_3=$2) under Generalized Second-Price (GSP) rules.",
    question:
      "What is Advertiser 1's hourly profit if it bids truthfully for Slot 1 versus shading its bid to $5 to take Slot 2—and what would Advertiser 1 pay per hour under VCG instead?",
    hint: "In GSP, Slot 1 pays b_2 = $6/click and Slot 2 pays b_3 = $2/click. In VCG, Advertiser 1 pays the externality (100−60)×$6 + 60×$2.",
    visual: {
      kind: "auction",
      title: "GSP Truthful Profit vs. Slot-2 Deviation (v_1 = $10/click)",
      caption: "Shading down to Slot 2 jumps profit from $400 to $480/hr!",
      mode: "compare",
      lanes: [
        {
          heading: "GSP Truthful (Slot 1 · 100 clicks)",
          rule: "Pays b_2 = $6/click",
          detail: "Profit = 100 × ($10 − $6) = $400/hr (Unstable!)",
          arrow: "up",
        },
        {
          heading: "GSP Shade to $5 (Slot 2 · 60 clicks)",
          rule: "Pays b_3 = $2/click",
          detail: "Profit = 60 × ($10 − $2) = $480/hr (+$80/hr gain)",
          arrow: "down",
        },
      ],
      formulaNote: "VCG Slot 1 Payment = 40($6) + 60($2) = $360/hr ($3.60/click → $640/hr profit)",
    },
    options: [
      "GSP Slot 1 yields $400/hr vs. Slot 2 yielding $480/hr (proving truth-telling fails in GSP); VCG charges $360/hr ($3.60/click), making truth-telling dominant.",
      "GSP Slot 1 yields $600/hr vs. Slot 2 yielding $480/hr, so truth-telling is dominant in GSP.",
      "GSP and VCG charge the exact same $600/hr for Slot 1.",
      "VCG charges Advertiser 1 $1,000/hr (full value extraction).",
    ],
    correctIndex: 0,
    rationale:
      "Under naive GSP truth-telling, Advertiser 1 earns 100×($10−$6) = $400/hr in Slot 1, but shading to $5 drops to Slot 2 and earns 60×($10−$2) = $480/hr! Under VCG, Advertiser 1 pays only the harm imposed on others: 40 clicks lost by Adv 2 ($240) + 60 clicks lost by Adv 3 ($120) = $360/hr, earning $640/hr truthfully.",
  },
  {
    id: "q87",
    weekId: 8,
    weekTag: "Class 9: Bulow-Klemperer",
    difficulty: "executive",
    title: "Competition vs. Reserve Engineering (Bulow–Klemperer Theorem)",
    scenario:
      "A CFO preparing to divest a non-core SaaS division with 4 qualified buyers has two options before the deal deadline: (A) hire economists to tune a complex Myerson optimal reserve price with the 4 buyers, or (B) run a simple no-reserve English auction after recruiting 1 additional symmetric qualified buyer (5 total).",
    question:
      "What does the Bulow–Klemperer Theorem predict about expected sale price under Option B versus Option A?",
    hint: "Compare E[R_No-Reserve(N + 1)] against E[R_Myerson(N)] for regular symmetric IPV buyers.",
    visual: {
      kind: "bargaining",
      title: "Bulow–Klemperer Strategic Priority (Symmetric Regular IPV)",
      caption: "One extra bidder beats optimal reserve engineering",
      totalLabel: "Expected Deal Proceeds",
      segments: [
        { label: "Option A: Myerson Reserve (N=4)", valueLabel: "Baseline optimal", pct: 48, tone: "neutral" },
        { label: "Option B: Plain Auction (N=5)", valueLabel: "Strictly Higher E[R]", pct: 52, tone: "primary" },
      ],
      formulaNote: "Bulow–Klemperer (1996): E[R_English(N + 1)] ≥ E[R_Optimal-Mechanism(N)]",
    },
    options: [
      "Option A strictly dominates because optimal reserve pricing always outperforms adding a bidder.",
      "Option B (recruiting 1 extra symmetric bidder with a simple no-reserve auction) generates at least as much expected revenue as the mathematically optimal Myerson mechanism with 4 bidders.",
      "Option B lowers expected revenue because 5 bidders suffer from coordination failure.",
      "Both options are identical only when the reserve price equals $0.",
    ],
    correctIndex: 1,
    rationale:
      "Bulow and Klemperer (1996) proved that in symmetric regular IPV settings, one additional serious bidder in an ordinary absolute auction beats the optimal reserve-price mechanism with N bidders. In M&A, expanding the buyer pool beats clever auction gymnastics.",
  },

  // =========================================================================
  // CLASS 10 (weekId: 9 — 3 NEW QUESTIONS): BARGAINING & NEGOTIATIONS
  // =========================================================================
  {
    id: "q88",
    weekId: 9,
    weekTag: "Class 10: Nash Bargaining Math",
    difficulty: "applied",
    title: "Splitting Net Surplus With Unequal Disagreement Payoffs (BATNAs)",
    scenario:
      "A pharma acquirer (Buyer) and a biotech startup (Seller) negotiate over $120M in combined deal value. If talks break down, Buyer keeps $20M in standalone value (d_B = 20) and Seller keeps $10M (d_S = 10). Both have equal bargaining weight (α = 0.5).",
    question:
      "What is the exact Nash Bargaining Solution payout (x_S*, x_B*)?",
    hint: "First compute Net Surplus = F − d_B − d_S, split that net surplus 50/50, and add each side's BATNA back.",
    visual: {
      kind: "bargaining",
      title: "Nash Bargaining Decomposition of $120M Deal Value",
      caption: "d_S = $10M, d_B = $20M, Net ZOPA Surplus = $90M split 50/50",
      totalLabel: "$120M Combined Value",
      segments: [
        { label: "Seller BATNA", valueLabel: "$10M", pct: 8, tone: "neutral" },
        { label: "Seller Half-Surplus", valueLabel: "+$45M ($55M total)", pct: 38, tone: "primary" },
        { label: "Buyer Half-Surplus", valueLabel: "+$45M", pct: 37, tone: "secondary" },
        { label: "Buyer BATNA", valueLabel: "$20M ($65M total)", pct: 17, tone: "accent" },
      ],
      formulaNote: "x_S* = 10 + 0.5(120 − 20 − 10) = $55M; x_B* = 20 + 0.5(90) = $65M",
    },
    options: [
      "($60M, $60M) — equal bargaining weight always splits the $120M pie 50/50.",
      "($55M, $65M) — each side receives its BATNA plus half of the $90M net surplus.",
      "($45M, $75M) — Buyer captures the entire $30M BATNA pool.",
      "($40M, $80M) — proportional to the 10:20 BATNA ratio.",
    ],
    correctIndex: 1,
    rationale:
      "Never split total value F before accounting for outside floors. Net surplus is 120 − 20 − 10 = $90M. Splitting $90M evenly adds $45M to each party's disagreement payoff: Seller gets $10M + $45M = $55M; Buyer gets $20M + $45M = $65M.",
  },
  {
    id: "q89",
    weekId: 9,
    weekTag: "Class 10: Rubinstein Patience",
    difficulty: "applied",
    title: "Asymmetric Runway Patience in Venture Term-Sheet Bargaining",
    scenario:
      "A startup founder (Player 1, making the opening offer) has 4 months of cash runway (high urgency, δ_1 = 0.60 per round). A deep-pocketed VC fund (Player 2) is very patient (δ_2 = 0.90 per round). They bargain via Rubinstein alternating offers over $100M in equity value.",
    question:
      "What fraction of the $100M pie does the founder capture in the Subgame Perfect Equilibrium?",
    hint: "Plug δ_1 = 0.60 and δ_2 = 0.90 into Rubinstein's opening-mover formula x_1* = (1 − δ_2) / (1 − δ_1 δ_2).",
    visual: {
      kind: "bargaining",
      title: "Rubinstein Asymmetric Patience Split (δ_1 = 0.60, δ_2 = 0.90)",
      caption: "VC's superior patience captures 78.3% despite moving second!",
      totalLabel: "$100M Equity Pie",
      segments: [
        { label: "Founder (δ_1=0.60)", valueLabel: "$21.7M (21.7%)", pct: 22, tone: "primary" },
        { label: "VC Fund (δ_2=0.90)", valueLabel: "$78.3M (78.3%)", pct: 78, tone: "secondary" },
      ],
      formulaNote: "x_1* = (1 − 0.90) / (1 − 0.60 × 0.90) = 0.10 / 0.46 = 21.74%",
    },
    options: [
      "$50.0M (50.0%), because alternating offers converge to 50/50.",
      "$62.5M (62.5%), because making the first offer always wins more than half.",
      "$21.7M (21.74%), because 0.10 / (1 − 0.54) = 0.10 / 0.46 ≈ 21.7%—patience overwhelms first-mover advantage.",
      "$40.0M (40.0%), equal to 1 − δ_1.",
    ],
    correctIndex: 2,
    rationale:
      "Using x_1* = (1 − δ_2)/(1 − δ_1 δ_2): numerator = 1 − 0.90 = 0.10; denominator = 1 − (0.60)(0.90) = 1 − 0.54 = 0.46. Thus x_1* = 10/46 ≈ 21.74% ($21.7M). Extending cash runway (lifting δ_1) is vastly more valuable than speaking first.",
  },
  {
    id: "q90",
    weekId: 9,
    weekTag: "Class 10: Outside Option Principle",
    difficulty: "executive",
    title: "Credible vs. Non-Credible Competing Offers in M&A",
    scenario:
      "In an alternating-offers M&A negotiation over $100M, Seller's endogenous Rubinstein patience share without any rival bid is $55M. During talks, a rival bidder submits a firm, one-time walk-away offer of $45M (Scenario A), and later raises it to $70M (Scenario B).",
    question:
      "Under the Rubinstein Outside Option Principle, what final price does Seller win in Scenario A ($45M rival bid) versus Scenario B ($70M rival bid)?",
    hint: "Apply x_S* = max(Rubinstein Share, Walk-Away Offer) — an outside option only moves price when walking away is credible!",
    visual: {
      kind: "auction",
      title: "Outside Option Principle: Credibility Threshold at $55M",
      caption: "Offers below $55M are ignored; offers above $55M bind dollar-for-dollar",
      mode: "scale",
      axisLabel: "Seller Payout ($0M to $100M)",
      scalePoints: [
        { pos: 45, label: "Scenario A ($45M)", sublabel: "Non-credible (< $55M)", tone: "muted" },
        { pos: 55, label: "Rubinstein $55M", sublabel: "Endogenous floor", tone: "primary" },
        { pos: 70, label: "Scenario B ($70M)", sublabel: "Credible & binding!", tone: "accent" },
      ],
      highlightBand: { from: 55, to: 100, label: "Binding Outside-Option Zone" },
      formulaNote: "x_S* = max($55M, Rival Offer)",
    },
    options: [
      "Scenario A: $72.5M; Scenario B: $85M (split the remaining surplus above the rival bid).",
      "Scenario A: $55M (the $45M bid is non-credible and adds $0 leverage); Scenario B: $70M (credible rival bid forces Buyer to match $70M).",
      "Scenario A: $45M; Scenario B: $70M.",
      "Scenario A: $55M; Scenario B: $55M (outside options never affect Rubinstein bargaining).",
    ],
    correctIndex: 1,
    rationale:
      "In Scenario A, Buyer knows Seller would never walk away from a $55M equilibrium deal to take $45M—so the threat is non-credible and price stays $55M. In Scenario B, $70M > $55M makes walking away strictly rational, forcing Buyer to match $70M.",
  },

  // =========================================================================
  // CLASS 11 (weekId: 10 — 3 NEW QUESTIONS): ASYMMETRIC INFORMATION
  // =========================================================================
  {
    id: "q91",
    weekId: 10,
    weekTag: "Class 11: Lemons Unraveling",
    difficulty: "applied",
    title: "Solving the Akerlof Market-Unraveling Threshold λ*",
    scenario:
      "In a used-fleet EV market, High-quality vans are worth $40K to buyers (sellers' reservation price $34K) and Lemons are worth $16K to buyers (sellers' reservation price $12K). Buyers cannot tell quality before purchase and will pay at most the pooled expected value.",
    question:
      "What is the MINIMUM fraction λ* of High-quality vans required to prevent High-quality sellers from exiting and unraveling the market?",
    hint: "Set pooled buyer willingness to pay, 40λ + 16(1 − λ), equal to High-quality sellers' minimum reservation price ($34K).",
    visual: {
      kind: "curve",
      title: "Pooled Buyer Valuation vs. High-Type Reservation Floor ($34K)",
      caption: "If λ < 75%, pooled price drops below $34K and High-quality vans exit",
      xAxisLabel: "Share of High-Quality Vans λ (0% to 100%)",
      yAxisLabel: "Pooled Buyer Price ($K)",
      series: [
        {
          label: "Pooled Value: 16 + 24λ",
          points: [
            [0, 40],
            [75, 85],
            [100, 100],
          ],
          tone: "primary",
        },
        {
          label: "High-Type Floor ($34K)",
          points: [
            [0, 85],
            [100, 85],
          ],
          tone: "accent",
          dashed: true,
        },
      ],
      thresholdX: { x: 75, label: "λ* = 75% Unraveling Cliff" },
    },
    options: [
      "λ* = 50% — any majority of good vans sustains trade.",
      "λ* = 60% — pooled value reaches $30.4K.",
      "λ* = 75% (18 / 24) — if fewer than 75% of vans are High quality, pooled price falls below $34K and only Lemons trade.",
      "λ* = 85% — only nearly pure markets survive.",
    ],
    correctIndex: 2,
    rationale:
      "High-quality sellers stay only if pooled price v̄ ≥ $34K: 40λ + 16(1 − λ) ≥ 34 ⇒ 16 + 24λ ≥ 34 ⇒ 24λ ≥ 18 ⇒ λ ≥ 18/24 = 75%. Below 75%, High-quality vans withdraw and trade collapses to Lemons at $12K–$16K.",
  },
  {
    id: "q92",
    weekId: 10,
    weekTag: "Class 11: Spence Signaling Band",
    difficulty: "applied",
    title: "Computing the Separating Warranty Signaling Band",
    scenario:
      "An industrial robotics maker is either High-Reliability (value $120K to buyers) or Low-Reliability (value $70K). Offering a y-year full-replacement warranty costs High-Reliability $8K per year (c_H = 8y) and Low-Reliability $20K per year (c_L = 20y).",
    question:
      "For what range of warranty duration y (in years) does a Separating Equilibrium exist where ONLY High-Reliability makers offer the warranty?",
    hint: "Find the buyer price premium ΔP = $120K − $70K = $50K, then solve 8y ≤ 50 ≤ 20y.",
    visual: {
      kind: "signaling",
      title: "Spence Single-Crossing Warranty Band (ΔP = $50K)",
      caption: "Separation holds when c_H(y) ≤ $50K ≤ c_L(y)",
      originLabel: "Warranty Length y (Years)",
      types: [
        {
          name: "High-Reliability (c_H = $8K/yr)",
          share: "Low Cost",
          actionLabel: "Profitable if 8y ≤ 50 → y ≤ 6.25 yrs",
          outcome: "Offers warranty & earns $120K",
          tone: "emerald",
        },
        {
          name: "Low-Reliability (c_L = $20K/yr)",
          share: "High Cost",
          actionLabel: "Deterred if 20y ≥ 50 → y ≥ 2.50 yrs",
          outcome: "Refuses warranty & earns $70K",
          tone: "rose",
        },
      ],
      verdictNote: "Least-cost separating warranty: y* = 2.5 years (minimizes deadweight signaling cost)",
    },
    options: [
      "1.0 ≤ y ≤ 3.0 years.",
      "2.5 ≤ y ≤ 6.25 years (with y* = 2.5 years as the most efficient separating warranty).",
      "y ≥ 6.25 years only.",
      "No separating equilibrium exists because both types prefer $120K over $70K.",
    ],
    correctIndex: 1,
    rationale:
      "The price premium for proving High reliability is ΔP = $120K − $70K = $50K. To deter Low types from mimicking: 20y ≥ 50 ⇒ y ≥ 2.5 years. To keep High types willing to signal: 8y ≤ 50 ⇒ y ≤ 6.25 years. Any y ∈ [2.5, 6.25] separates types, with y* = 2.5 years minimizing signaling cost.",
  },
  {
    id: "q93",
    weekId: 10,
    weekTag: "Class 11: Moral Hazard Contract",
    difficulty: "executive",
    title: "Deriving the Minimum-Cost Effort-Inducing Sales Bonus",
    scenario:
      "A SaaS firm hires a risk-neutral sales director (reservation utility U_0 = $100K). High effort (personal cost $30K) achieves $500K revenue with prob 0.8 (and $200K with prob 0.2). Low effort (cost $0) achieves $500K with prob 0.3 (and $200K with prob 0.7). Effort is unobservable, and base salary must satisfy w_L ≥ $80K.",
    question:
      "What minimum-cost contract (base salary w_L*, high-outcome pay w_H*) induces High effort while satisfying both Incentive Compatibility (IC) and Participation (IR)?",
    hint: "Solve IC first: 0.5(w_H − w_L) ≥ $30K ⇒ bonus spread Δw = $60K. Then solve binding IR: 0.8(w_L + 60) + 0.2 w_L = $130K.",
    visual: {
      kind: "bargaining",
      title: "Optimal Principal-Agent Pay Structure (w_L* = $82K, Bonus = $60K)",
      caption: "Expected pay = 0.8($142K) + 0.2($82K) = $130K = $100K U_0 + $30K effort cost",
      totalLabel: "$142K High-Outcome Payout",
      segments: [
        { label: "Base Salary w_L*", valueLabel: "$82K (≥ $80K LL)", pct: 58, tone: "primary" },
        { label: "Performance Bonus Δw*", valueLabel: "+$60K (c / Δp)", pct: 42, tone: "accent" },
      ],
      formulaNote: "Δw* = $30K / (0.8 − 0.3) = $60K; w_L* = 130 − 0.8(60) = $82K",
    },
    options: [
      "w_L* = $100K, w_H* = $130K (bonus $30K equals effort cost).",
      "w_L* = $80K, w_H* = $140K (expected pay $128K).",
      "w_L* = $82K, w_H* = $142K (bonus $60K satisfies IC, expected pay $130K satisfies IR, and $82K satisfies w_L ≥ $80K).",
      "w_L* = $130K flat salary with $0 bonus to eliminate risk.",
    ],
    correctIndex: 2,
    rationale:
      "IC requires (0.8 − 0.3)(w_H − w_L) ≥ 30 ⇒ bonus spread Δw ≥ $60K. IR requires 0.8(w_L + 60) + 0.2 w_L − 30 ≥ 100 ⇒ w_L + 48 ≥ 130 ⇒ w_L* = $82K (which clears the $80K floor) and w_H* = $142K. Notice $80K/$140K violates IR ($128K < $130K), while a $30K bonus violates IC!",
  },

  // =========================================================================
  // CLASS 12 (weekId: 11 — 3 NEW CAPSTONE SYNTHESIS QUESTIONS)
  // =========================================================================
  {
    id: "q94",
    weekId: 11,
    weekTag: "Class 12: Cross-Course Triage",
    difficulty: "applied",
    title: "Five-Gate Triage on a Multi-Stage Enterprise AI Launch",
    scenario:
      "An AI infrastructure vendor faces three simultaneous boardroom questions: (1) Should it offer a $15M uptime SLA warranty that costs $4M for High-reliability clusters vs. $22M for Low-reliability rivals to win an $18M enterprise premium? (2) Will duopoly quarterly pricing (R=40, T=52, P=24) hold tacitly at δ = 0.72? (3) Should it cap SLA payouts at 80% with a shared-responsibility deductible?",
    question:
      "Synthesizing Classes 7, 11, and 12, what is the exact quantitative verdict across all three gates?",
    hint: "Test (1) 4 ≤ 18 ≤ 22; (2) δ* = (52−40)/(52−24) vs. 0.72; and (3) buyer carelessness under 100% insurance.",
    visual: {
      kind: "signaling",
      title: "Three-Gate Capstone Strategic Audit",
      caption: "Signaling Separation + Repeated-Game Stability + Moral-Hazard Guardrail",
      originLabel: "Integrated Enterprise AI Launch",
      types: [
        {
          name: "Gate 1 & 2 (Math Checks)",
          share: "Both Pass ✓",
          actionLabel: "Signal: 4 ≤ 18 ≤ 22 | Repeated: δ*=0.43 ≤ 0.72",
          outcome: "Credible separation & stable pricing",
          tone: "emerald",
        },
        {
          name: "Gate 3 (Second-Order Audit)",
          share: "Buyer Moral Hazard",
          actionLabel: "100% SLA payout invites customer misconfiguration",
          outcome: "Add 80% co-insurance / shared deductible",
          tone: "amber",
        },
      ],
      verdictNote: "Solve external competition, pre-deal signaling, and post-deal agency incentives together",
    },
    options: [
      "Launch the SLA warranty (separates since $4M ≤ $18M ≤ $22M), rely on stable repeated pricing (δ* = 12/28 = 0.43 ≤ 0.72), AND include the 80% shared-responsibility deductible to prevent post-sale buyer moral hazard.",
      "Reject the SLA warranty because $18M exceeds $4M, and slash prices immediately because δ* = 0.85.",
      "Offer a 100% unconditional SLA payout because shared deductibles destroy the signaling effect.",
      "Treat all three questions as a single one-shot Cournot quantity game.",
    ],
    correctIndex: 0,
    rationale:
      "Gate 1 passes Spence separation ($4M ≤ $18M ≤ $22M). Gate 2 passes Grim Trigger stability (δ* = 12/28 ≈ 0.429 ≤ 0.72). Gate 3 catches the classic second-order risk: 100% insurance destroys customer operational care, so adding a deductible preserves both signaling credibility and buyer diligence.",
  },
  {
    id: "q95",
    weekId: 11,
    weekTag: "Class 12: PARTS Game Redesign",
    difficulty: "executive",
    title: "Changing an Unfavorable Game via PARTS Levers",
    scenario:
      "Two regional logistics carriers are trapped in a one-shot Bertrand price war over homogeneous spot trucking lanes, earning near-zero economic profit. Neither can legally fix prices.",
    question:
      "Which set of unilateral PARTS redesign moves transforms the underlying game structure—rather than merely hoping rivals cooperate inside the broken game?",
    hint: "Identify moves that legally change Added Value, Rules (contracts), or Scope (bundling/multi-market links) to alter best-response curves.",
    visual: {
      kind: "matrix",
      title: "Before vs. After PARTS Structural Redesign",
      caption: "Shift competition from homogeneous spot price to differentiated multi-year solutions",
      rowPlayer: "Carrier A",
      colPlayer: "Carrier B",
      rows: ["Spot Commodity Price", "Bundled Cold-Chain + SLA"],
      cols: ["Spot Commodity Price", "Bundled Cold-Chain + SLA"],
      cells: [
        [
          ["$0M (Bertrand)", "$0M (Bertrand)"],
          ["$1M", "$14M"],
        ],
        [
          ["$14M", "$1M"],
          ["$11M (Diff. Margin)", "$11M (Diff. Margin)"],
        ],
      ],
    },
    options: [
      "Publish a press release urging competitors to raise spot prices next Monday (cheap talk).",
      "Differentiate Added Value (cold-chain telemetry + guaranteed delivery SLAs), change Rules (multi-year volume rebates with switching costs), and widen Scope (bundling warehousing with freight) to shift from homogeneous Bertrand to differentiated equilibrium.",
      "Randomize spot quotes between $1.00 and $1.01 per mile.",
      "Cut driver training budgets to lower fixed costs while leaving marginal spot competition identical.",
    ],
    correctIndex: 1,
    rationale:
      "Escaping the Bertrand Paradox legally requires changing the game primitives (PARTS): product differentiation (Added Value), multi-year contractual switching costs (Rules), and cross-service bundling (Scope) flatten cross-price elasticity and restore sustainable Nash margins.",
  },
  {
    id: "q96",
    weekId: 11,
    weekTag: "Class 12: Boundary Sensitivity",
    difficulty: "executive",
    title: "Identifying the Exact Assumption That Reverses an Executive Verdict",
    scenario:
      "A consulting team recommends that a cloud provider invest $500M in irreversible regional data-center capacity to deter a rival entrant, citing the Stackelberg / Top-Dog entry-deterrence theorem.",
    question:
      "During boardroom Q&A, which empirical discovery would MOST DIRECTLY reverse the team's Top-Dog recommendation?",
    hint: "Check the two critical assumptions of Top-Dog entry deterrence: (1) entry is actually deterrable at K < π_M − π_D, and (2) post-entry competition is in strategic substitutes rather than accommodated strategic complements.",
    visual: {
      kind: "tree",
      title: "Boardroom Sensitivity Check on $500M Capacity Deterrence",
      caption: "One flipped structural assumption reverses Top Dog into Puppy Dog",
      rootPlayer: "Market Reality Audit",
      p1Label: "Incumbent",
      p2Label: "Rival Entrant",
      branches: [
        {
          action: "Entry Deterrable (Cournot)",
          payoff: ["Top Dog ✓", "Deterred"],
        },
        {
          action: "Entrant Enters Anyway + Price War",
          payoff: ["Overbuilt −$500M", "Price Collapse"],
        },
      ],
    },
    options: [
      "Discovering that the rival is backed by a sovereign fund that will enter regardless of your capacity AND post-entry cloud competition is aggressive price cutting (accommodated strategic complements)—turning $500M overbuilding into a severe net loss.",
      "Discovering that construction permits are public and verifiable by the rival.",
      "Discovering that the $500M data center lowers your marginal operating cost per GPU-hour.",
      "Discovering that your customers value regional data residency.",
    ],
    correctIndex: 0,
    rationale:
      "Publicity, lower marginal cost, and customer demand all SUPPORT Top-Dog deterrence. What reverses the entire recommendation is discovering that entry is blockaded/inevitable AND post-entry rivalry is in prices—meaning you sink $500M without deterring entry while triggering a harsher price war (where Puppy-Dog restraint was optimal).",
  },
];
