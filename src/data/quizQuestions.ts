import type { QuizVisualSpec } from "../components/QuizVisualDiagram";
import { QUIZ_QUESTIONS_EXPANSION } from "./quizQuestionsExpansion";

export type QuizDifficulty = "foundation" | "applied" | "executive";

export interface QuizQuestion {
  id: string;
  weekId: number;
  weekTag: string;
  difficulty: QuizDifficulty;
  title?: string;
  scenario?: string;
  question: string;
  hint: string;
  visual: QuizVisualSpec;
  options: string[];
  correctIndex: number;
  rationale: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // WEEK 1 (5 CASES): STRATEGIC INTERDEPENDENCE & DOMINANCE
  // =========================================================================
  {
    id: "q1",
    weekId: 1,
    weekTag: "Class 2: Interdependence",
    difficulty: "foundation",
    title: "Duopoly Fare Wars: Strategic Dominance in Aviation",
    scenario:
      "SkyAir and AeroBlue are the only two airlines operating the lucrative non-stop Chicago to London corridor. Demand is highly price-sensitive. If both maintain Premium Fares ($1,200), each nets $50M profit. If SkyAir cuts to Discount Fare ($650) while AeroBlue stays at Premium, SkyAir captures all price-sensitive travelers, generating $70M while AeroBlue collapses to $10M. If AeroBlue discounts while SkyAir stays premium, AeroBlue gets $70M and SkyAir gets $10M. If both discount, both make only $25M due to price erosion.",
    question:
      "From an executive decision perspective, what is AeroBlue's strictly dominant strategy, and what is the resulting market equilibrium if both CEOs act with uncoordinated self-interest?",
    hint: "Compare AeroBlue's payoffs row-by-row for each of SkyAir's two possible fare columns independently before looking at joint profits.",
    visual: {
      kind: "matrix",
      title: "Corridor Fare Payoff Matrix ($M Annual Profit)",
      caption: "Simultaneous pricing choice",
      rowPlayer: "AeroBlue",
      colPlayer: "SkyAir",
      rows: ["Premium ($1,200)", "Discount ($650)"],
      cols: ["Premium ($1,200)", "Discount ($650)"],
      cells: [
        [
          ["$50M", "$50M"],
          ["$10M", "$70M"],
        ],
        [
          ["$70M", "$10M"],
          ["$25M", "$25M"],
        ],
      ],
    },
    options: [
      "AeroBlue should maintain Premium Fares regardless of SkyAir's choice; the equilibrium is ($50M, $50M).",
      "AeroBlue has no dominant strategy and its move must be randomized with equal probability.",
      "AeroBlue's dominant strategy is to Discount; both airlines discount, arriving at the Nash equilibrium ($25M, $25M).",
      "AeroBlue should match whatever SkyAir chose in the previous quarter to maintain mutual peace.",
    ],
    correctIndex: 2,
    rationale:
      "Discounting is strictly dominant for AeroBlue: if SkyAir stays Premium, discounting yields $70M vs $50M (+20M). If SkyAir discounts, discounting yields $25M vs $10M (+15M). Since the same holds for SkyAir, both discount, landing in the Pareto-suboptimal Nash Equilibrium ($25M, $25M) — the classic Prisoner's Dilemma.",
  },
  {
    id: "q2",
    weekId: 1,
    weekTag: "Class 2: Strategic Interdependence",
    difficulty: "foundation",
    title: "Enterprise Cloud R&D Arms Race",
    scenario:
      "Two enterprise software giants are debating whether to allocate an extra $500M into proprietary Generative AI integrations. Industry revenue is fixed. If neither invests, both preserve current operating margins (Payoff: 8, 8). If Company A invests and Company B does not, Company A wins high-value enterprise migration deals (Payoff: 11, 2). If both invest, their competitive edge cancels out and both suffer lower net margins after amortizing R&D (Payoff: 5, 5).",
    question:
      "Why is the joint profit-maximizing outcome (Neither Invests) unstable in real-world market competition?",
    hint: "Test whether either firm can gain by unilaterally switching from Hold to Invest when the competitor holds steady.",
    visual: {
      kind: "matrix",
      title: "Enterprise AI R&D Payoff Table",
      caption: "Net operating margin index",
      rowPlayer: "Company A",
      colPlayer: "Company B",
      rows: ["Hold R&D", "Invest $500M"],
      cols: ["Hold R&D", "Invest $500M"],
      cells: [
        [
          ["8", "8"],
          ["2", "11"],
        ],
        [
          ["11", "2"],
          ["5", "5"],
        ],
      ],
    },
    options: [
      "Because antitrust regulators require every firm to spend equal amounts on technology innovation.",
      "Because each firm faces a dominant incentive to preempt: if your competitor stays put, you capture enormous market share; if they invest, failing to invest is catastrophic.",
      "Because cloud software firms are legally bound by shareholder agreements to spend all free cash flow on AI.",
      "Because customers refuse to purchase software from companies that do not announce quarterly R&D increases.",
    ],
    correctIndex: 1,
    rationale:
      "Unilateral defection pays: 11 > 8 when rival doesn't invest, and 5 > 2 when rival does. 'Neither Invests' cannot sustain itself without a binding enforcement mechanism because the risk of being left behind (payoff 2) combined with the temptation of preemption (payoff 11) drives both to invest (payoff 5).",
  },
  {
    id: "q5",
    weekId: 1,
    weekTag: "Class 2: Strategic Interdependence",
    difficulty: "applied",
    title: "Food-Delivery Coupon Warfare & Capital Depletion",
    scenario:
      "FastBites and QuickFeast are the two dominant food-delivery platforms in a metropolitan hub. Offering 30% discount coupons attracts marginal diners. If both abstain, each earns $20M net. If FastBites issues coupons while QuickFeast abstains, FastBites captures 65% market share ($28M) while QuickFeast collapses to $8M. If QuickFeast discounts while FastBites abstains, QuickFeast gets $28M and FastBites gets $8M. If both issue aggressive discount coupons, their market shares remain 50-50, but each absorbs heavy promotional burn, netting only $12M.",
    question:
      "Why do both delivery platforms persistently burn investor capital on discount coupons despite knowing both would earn $20M with mutual price restraint?",
    hint: "Check both the offensive temptation ($28M vs. $20M) and the defensive fear ($12M vs. $8M) in the matrix.",
    visual: {
      kind: "matrix",
      title: "Platform Coupon Subsidy Game ($M Net)",
      caption: "Symmetric duopoly dilemma",
      rowPlayer: "FastBites",
      colPlayer: "QuickFeast",
      rows: ["Abstain", "Issue 30% Coupons"],
      cols: ["Abstain", "Issue 30% Coupons"],
      cells: [
        [
          ["$20M", "$20M"],
          ["$8M", "$28M"],
        ],
        [
          ["$28M", "$8M"],
          ["$12M", "$12M"],
        ],
      ],
    },
    options: [
      "Because municipal commercial laws legally compel restaurant apps to offer discounts to consumers.",
      "Because issuing coupons is each firm's strictly dominant strategy: whether the competitor issues coupons or not, discounting yields a higher individual payoff, trapping both in a Prisoner's Dilemma.",
      "Because coupon discount costs are fully reimbursed by the credit card payment processing networks.",
      "Because food-delivery customers are strictly brand-monopolized and never switch services based on price.",
    ],
    correctIndex: 1,
    rationale:
      "Classic Prisoner's Dilemma: If QuickFeast doesn't discount, FastBites earns $28M by discounting vs $20M by abstaining. If QuickFeast discounts, FastBites earns $12M by discounting vs $8M by abstaining. Discounting is strictly dominant for both, producing an individually rational outcome that destroys $16M in collective industry profit.",
  },
  {
    id: "w1_4",
    weekId: 1,
    weekTag: "Class 2: Asymmetric Dominance",
    difficulty: "applied",
    title: "Asymmetric Best-Response Pricing: Market Leader vs. Niche Rival",
    scenario:
      "Apex Retail (national scale) and BoutiqueMart (local niche) choose between Standard Pricing and Deep Markdown simultaneously. Apex earns higher profit by choosing Standard when BoutiqueMart chooses Standard ($45M vs $40M), and earns higher profit choosing Markdown when BoutiqueMart chooses Markdown ($30M vs $20M)—so Apex has NO dominant strategy. BoutiqueMart, however, earns $18M vs $12M by choosing Markdown if Apex stays Standard, and $10M vs $6M by choosing Markdown if Apex marks down.",
    question:
      "Even though Apex Retail has no dominant strategy, how can Apex predict the unique market equilibrium?",
    hint: "Put yourself in BoutiqueMart's shoes first: check whether BoutiqueMart has a strictly dominant move, then choose Apex's best response to it.",
    visual: {
      kind: "matrix",
      title: "Asymmetric Retail Pricing Matrix ($M)",
      caption: "One-sided strict dominance",
      rowPlayer: "Apex Retail",
      colPlayer: "BoutiqueMart",
      rows: ["Standard Price", "Deep Markdown"],
      cols: ["Standard Price", "Deep Markdown"],
      cells: [
        [
          ["$45M", "$12M"],
          ["$20M", "$18M"],
        ],
        [
          ["$40M", "$6M"],
          ["$30M", "$10M"],
        ],
      ],
    },
    options: [
      "Apex cannot predict anything because both players must have dominant strategies for an equilibrium to exist.",
      "BoutiqueMart has a strictly dominant strategy to choose Deep Markdown (18 > 12 and 10 > 6); anticipating this, Apex's unique best response is Deep Markdown ($30M > $20M), yielding ($30M, $10M).",
      "Apex should choose Standard Price to signal goodwill, causing BoutiqueMart to switch to Standard Price for ($45M, $12M).",
      "Both firms will randomize 50-50 because Apex's payoffs are larger than BoutiqueMart's.",
    ],
    correctIndex: 1,
    rationale:
      "You do not need a dominant strategy of your own to solve a game—you only need to step into your rival's shoes. BoutiqueMart strictly prefers Deep Markdown in every row ($18M > $12M and $10M > $6M). Once Apex anticipates BoutiqueMart's dominant move, Apex compares $30M vs $20M in the Markdown column and selects Deep Markdown.",
  },
  {
    id: "w1_5",
    weekId: 1,
    weekTag: "Class 2: Changing the Game",
    difficulty: "executive",
    title: "Escaping a Prisoner's Dilemma via Industry Compliance Penalties",
    scenario:
      "Two regional maritime shippers face a green-fuel compliance dilemma. Voluntarily using low-sulfur fuel yields ($40M, $40M), while secretly burning cheap heavy bunker oil yields $52M for the sole cheater ($18M for the compliant rival) and ($26M, $26M) if both burn dirty fuel. A port authority proposes an automated emissions sensor with an enforceable $16M fine whenever a vessel burns heavy bunker oil.",
    question:
      "How does the $16M fine transform the strategic structure of the game, and what is the minimum fine F required to make Clean Fuel strictly dominant?",
    hint: "Subtract the fine F from every cell where a shipper chooses Heavy Oil, then compare Clean vs. Heavy payoffs in both columns.",
    visual: {
      kind: "matrix",
      title: "Shipping Fuel Compliance Game With Fine F = $16M",
      caption: "Net payoffs after enforceable penalty",
      rowPlayer: "Shipper A",
      colPlayer: "Shipper B",
      rows: ["Clean Fuel", "Heavy Oil (−F)"],
      cols: ["Clean Fuel", "Heavy Oil (−F)"],
      cells: [
        [
          ["$40M", "$40M"],
          ["$18M", "$52M−F"],
        ],
        [
          ["$52M−F", "$18M"],
          ["$26M−F", "$26M−F"],
        ],
      ],
    },
    options: [
      "The $16M fine flips the temptation payoffs to $36M (< $40M) and $10M (< $18M), making Clean Fuel strictly dominant; any fine F > $12M breaks unilateral cheating at (Clean, Clean).",
      "The fine fails to alter behavior because firms ignore regulatory penalties in simultaneous payoff matrices.",
      "The fine must exceed $40M (the entire cooperative profit) before either shipper will consider Clean Fuel.",
      "The $16M fine creates a new dilemma where both shippers earn negative profits regardless of choice.",
    ],
    correctIndex: 0,
    rationale:
      "To escape a Prisoner's Dilemma in one-shot play, you must change the payoffs. Subtracting F = $16M drops cheating payoffs from $52M to $36M (< $40M) and from $26M to $10M (< $18M), making Clean Fuel strictly dominant! Even at the margin, preventing unilateral defection from (Clean, Clean) requires $52M − F < $40M => F > $12M (and preventing defection against a cheater requires $26M − F < $18M => F > $8M), so F > $12M makes Clean Fuel strictly dominant.",
  },

  // =========================================================================
  // WEEK 2 (5 CASES): SEQUENTIAL MOVES & BACKWARD INDUCTION
  // =========================================================================
  {
    id: "q3",
    weekId: 2,
    weekTag: "Class 3: Sequential Moves",
    difficulty: "foundation",
    title: "Regional Market Entry & The Empty Deterrence Threat",
    scenario:
      "Challenger Coffee is deciding whether to Enter (E) or Stay Out (S) of a lucrative downtown metro district dominated by Incumbent Roasters. If Challenger stays out, Incumbent earns $10M monopoly profit and Challenger earns $0M. If Challenger enters, Incumbent can either Accommodate (A) by sharing the market, yielding ($4M for Challenger, $5M for Incumbent), or trigger an aggressive Price War / Fight (F), burning cash with heavy discounting, yielding (-$2M for Challenger, -$1M for Incumbent). Prior to entry, Incumbent holds a press conference threatening: 'We will fight to the death if anyone enters.'",
    question: "Using backward induction, what is the subgame-perfect equilibrium outcome?",
    hint: "Start at Incumbent's decision node after Entry has already happened: compare $5M (Accommodate) against -$1M (Fight).",
    visual: {
      kind: "tree",
      title: "Sequential Entry-Deterrence Game Tree",
      caption: "Roll back from terminal nodes",
      rootPlayer: "Challenger",
      p1Label: "Challenger",
      p2Label: "Incumbent",
      branches: [
        {
          action: "Stay Out",
          payoff: ["$0M", "$10M"],
        },
        {
          action: "Enter",
          nextPlayer: "Incumbent",
          children: [
            { action: "Accommodate", payoff: ["$4M", "$5M"] },
            { action: "Fight", payoff: ["-$2M", "-$1M"] },
          ],
        },
      ],
    },
    options: [
      "Challenger stays out because Incumbent's threat of an all-out fight guarantees a -$2M loss.",
      "Challenger enters, and Incumbent accommodates; Challenger earns $4M and Incumbent earns $5M.",
      "Challenger enters, and Incumbent initiates the price war to build a tough reputation for future cities.",
      "Challenger proposes a 50-50 joint venture because game trees cannot resolve sequential conflicts.",
    ],
    correctIndex: 1,
    rationale:
      "Reason backward: At the terminal subgame after Challenger enters, Incumbent compares $5M (Accommodate) vs -$1M (Fight). Rational Incumbent strictly prefers Accommodate. Knowing this terminal choice, Challenger compares $4M (Enter) vs $0M (Stay Out). Challenger confidently Enters. The Incumbent's threat is non-credible 'cheap talk'.",
  },
  {
    id: "q4",
    weekId: 2,
    weekTag: "Class 3: First-Mover Preemption",
    difficulty: "applied",
    title: "EV Supercharging Network Standardization",
    scenario:
      "Pioneer Motors moves first and commits $2B to build a nationwide DC fast-charging standard (North American Standard A). Follower Auto then observes Pioneer's finished network. Follower Auto can either (1) Adopt Pioneer's standard (paying a modest licensing fee) or (2) Spend $2.5B constructing a rival proprietary standard B. If Follower adopts, total EV market adoption doubles due to consumer confidence; Pioneer earns $80M royalties and Follower avoids redundant capex, netting $60M. If Follower builds a rival network, standard fragmentation slows EV adoption and both suffer high capital drag ($20M, $10M).",
    question:
      "Why did Pioneer Motors' massive irreversible commitment create a strategic first-mover advantage?",
    hint: "Examine Follower Auto's choice once Pioneer's $2B network is already sunk and visible.",
    visual: {
      kind: "tree",
      title: "EV Charging Standard Preemption Tree",
      caption: "First-mover sunk infrastructure",
      rootPlayer: "Pioneer",
      p1Label: "Pioneer",
      p2Label: "Follower",
      branches: [
        {
          action: "Commit Standard A",
          nextPlayer: "Follower",
          children: [
            { action: "Adopt A", payoff: ["$80M", "$60M"] },
            { action: "Build Rival B", payoff: ["$20M", "$10M"] },
          ],
        },
        {
          action: "Delay Build",
          payoff: ["$35M", "$35M"],
        },
      ],
    },
    options: [
      "Because spending capital first is always rewarded by consumers regardless of ecosystem compatibility.",
      "Because the irreversible sunk investment presented Follower with a fait accompli, making adoption Follower's unique profit-maximizing best response.",
      "Because Pioneer signed an exclusive contract that made it illegal for any follower to build electric vehicle chargers.",
      "Because Pioneer can renegotiate the licensing fee at will after the follower adopts.",
    ],
    correctIndex: 1,
    rationale:
      "By sinking irreversible capital into a nationwide infrastructure, Pioneer created a decisive strategic commitment. Follower Auto, applying backward induction, evaluates terminal payoffs ($60M vs $10M) and finds adoption vastly superior to fighting a multi-billion dollar standard war.",
  },
  {
    id: "q6",
    weekId: 2,
    weekTag: "Class 3: Actions vs. Strategies & Timing",
    difficulty: "foundation",
    title: "Actions vs. Strategies & Technology Launch Timing",
    scenario:
      "RoboLogistics is evaluating the launch timing for its autonomous delivery drone. The executive team debates whether to launch immediately in Q1 or wait until Q4 after observing a rival startup's commercial trials.",
    question:
      "According to the formal game theory framework, which statement correctly distinguishes between an 'action' and a 'strategy', and identifies the second-mover advantage of waiting?",
    hint: "Think about what a complete strategy must specify even at branches that may not be reached, and what information waiting reveals.",
    visual: {
      kind: "tree",
      title: "Launch Timing & Second-Mover Observation",
      caption: "Contingent plan vs. single move",
      rootPlayer: "Pioneer",
      p1Label: "Pioneer",
      p2Label: "RoboLogistics",
      branches: [
        {
          action: "Q1 Trial Succeeds",
          nextPlayer: "RoboLogistics",
          children: [
            { action: "Fast-Follow Q4", payoff: ["$55M", "$65M"] },
            { action: "Stay Out", payoff: ["$90M", "$0M"] },
          ],
        },
        {
          action: "Q1 Trial Fails",
          nextPlayer: "RoboLogistics",
          children: [
            { action: "Pivot / Hold", payoff: ["-$30M", "$10M"] },
            { action: "Launch Blindly", payoff: ["-$30M", "-$25M"] },
          ],
        },
      ],
    },
    options: [
      "An 'action' is a decision at a single node, while a 'strategy' is a complete contingent plan for every possible decision point; waiting provides informational advantages by letting the rival pay pioneering costs while RoboLogistics observes market bugs and adoption.",
      "An 'action' only applies to board games, whereas a 'strategy' only applies to Fortune 500 public corporations.",
      "Moving first is always mathematically superior because game theory proves pioneer market share can never be eroded.",
      "A strategy is a single pricing move, while an action is the entire 5-year corporate vision statement.",
    ],
    correctIndex: 0,
    rationale:
      "In game theory, an action is a specific choice at one decision point, whereas a strategy is a complete contingent plan for every node where a player might act. Furthermore, waiting (second-mover) is advantageous when demand uncertainty and technological bugs are high, allowing the follower to learn from the pioneer's costly mistakes.",
  },
  {
    id: "w2_4",
    weekId: 2,
    weekTag: "Class 3: Sequential Product Positioning",
    difficulty: "applied",
    title: "Sequential Product Line Choice & Market Differentiation",
    scenario:
      "LuxeAudio moves first to launch either a Flagship ($400) or Budget ($120) wireless headset. SonicWave moves second after observing LuxeAudio's launch. If both choose Flagship, intense rivalry yields ($30M, $20M). If LuxeAudio chooses Flagship and SonicWave chooses Budget, both dominate separate segments for ($75M, $55M). If LuxeAudio chooses Budget and SonicWave chooses Flagship, payoffs are ($45M, $70M). If both choose Budget, margins compress to ($15M, $15M).",
    question:
      "Using backward induction, what product segment should LuxeAudio choose first, and how will SonicWave respond?",
    hint: "Solve SonicWave's optimal response in each of the two subgames first, then compare LuxeAudio's resulting payoffs.",
    visual: {
      kind: "tree",
      title: "Sequential Headset Segment Tree ($M Profit)",
      caption: "First-mover captures high-margin niche",
      rootPlayer: "LuxeAudio",
      p1Label: "LuxeAudio",
      p2Label: "SonicWave",
      branches: [
        {
          action: "Launch Flagship",
          nextPlayer: "SonicWave",
          children: [
            { action: "Flagship", payoff: ["$30M", "$20M"] },
            { action: "Budget", payoff: ["$75M", "$55M"] },
          ],
        },
        {
          action: "Launch Budget",
          nextPlayer: "SonicWave",
          children: [
            { action: "Flagship", payoff: ["$45M", "$70M"] },
            { action: "Budget", payoff: ["$15M", "$15M"] },
          ],
        },
      ],
    },
    options: [
      "LuxeAudio launches Flagship and SonicWave differentiates into Budget, yielding ($75M, $55M) — illustrating classic first-mover preemption of the superior segment.",
      "LuxeAudio launches Budget to avoid direct competition, leaving Flagship for SonicWave at ($45M, $70M).",
      "Both firms launch Flagship because Flagship always has a higher sticker price than Budget.",
      "SonicWave ignores LuxeAudio's launch and randomizes equally between both segments.",
    ],
    correctIndex: 0,
    rationale:
      "Backward induction: If LuxeAudio launches Flagship, SonicWave compares $55M (Budget) vs $20M (Flagship) and chooses Budget. If LuxeAudio launches Budget, SonicWave compares $70M (Flagship) vs $15M (Budget) and chooses Flagship. Foreseeing these reactions, LuxeAudio compares $75M (Launch Flagship) vs $45M (Launch Budget) and preemptively claims the Flagship segment.",
  },
  {
    id: "w2_5",
    weekId: 2,
    weekTag: "Class 3: First-Mover vs. Second-Mover",
    difficulty: "executive",
    title: "When Moving First Hurts: Counter-Positioning in Streaming",
    scenario:
      "StreamOne must publicly lock in either an Ad-Supported or Subscription-Only business model before rival StreamTwo launches. If StreamOne picks Ad-Supported, StreamTwo can counter-position with Subscription-Only for ($35M, $65M) or copy Ad-Supported for ($25M, $25M). If StreamOne picks Subscription-Only, StreamTwo can counter-position with Ad-Supported for ($40M, $60M) or copy Subscription-Only for ($30M, $20M).",
    question:
      "What does backward induction predict here, and why does this structure exhibit a second-mover advantage?",
    hint: "Compute the equilibrium payoffs in both subgames and compare how much StreamTwo earns relative to StreamOne.",
    visual: {
      kind: "tree",
      title: "Sequential Counter-Positioning Tree ($M)",
      caption: "Observing rival's rigid move creates follower edge",
      rootPlayer: "StreamOne",
      p1Label: "StreamOne",
      p2Label: "StreamTwo",
      branches: [
        {
          action: "Ad-Supported",
          nextPlayer: "StreamTwo",
          children: [
            { action: "Ad-Supported", payoff: ["$25M", "$25M"] },
            { action: "Sub-Only", payoff: ["$35M", "$65M"] },
          ],
        },
        {
          action: "Sub-Only",
          nextPlayer: "StreamTwo",
          children: [
            { action: "Ad-Supported", payoff: ["$40M", "$60M"] },
            { action: "Sub-Only", payoff: ["$30M", "$20M"] },
          ],
        },
      ],
    },
    options: [
      "StreamOne chooses Sub-Only and StreamTwo counters with Ad-Supported, yielding ($40M, $60M); moving first hurts StreamOne because locking into either model lets StreamTwo tailor an asymmetric counter-offering.",
      "StreamOne chooses Ad-Supported and earns $65M because the first mover always captures the larger payoff in any sequential tree.",
      "Both firms choose Sub-Only for ($30M, $20M) because subscription revenue is more predictable.",
      "Backward induction cannot be applied because StreamTwo earns more than StreamOne in both subgames.",
    ],
    correctIndex: 0,
    rationale:
      "If StreamOne chooses Ad-Supported, StreamTwo counters with Sub-Only ($65M > $25M), leaving StreamOne $35M. If StreamOne chooses Sub-Only, StreamTwo counters with Ad-Supported ($60M > $20M), leaving StreamOne $40M. StreamOne minimizes the damage by picking Sub-Only ($40M > $35M), yet StreamTwo still captures $60M—a textbook second-mover advantage where flexibility beats early commitment.",
  },

  // =========================================================================
  // WEEK 3 (5 CASES): SIMULTANEOUS MOVES, IESDS, COURNOT & BERTRAND
  // =========================================================================
  {
    id: "q7",
    weekId: 3,
    weekTag: "Class 4: Simultaneous Moves & Best Response",
    difficulty: "foundation",
    title: "Commercial Aircraft Capacity Preemption (Airbus vs. Boeing)",
    scenario:
      "Airbus and Boeing are setting wide-body production schedules simultaneously without observing the other's assembly rate. If both maintain Moderate Capacity (60 aircraft), each earns $8.0B profit. If one expands to High Capacity (80 aircraft) while the other stays Moderate, the aggressive builder captures $10.0B while the conservative builder suffers excess inventory ($2.0B). If both expand to High Capacity, market oversupply slashes profits to $4.0B each.",
    question:
      "What is the strategic nature of the High Capacity action for Airbus, and what market equilibrium will emerge if both firms maximize independent shareholder returns?",
    hint: "Underline Airbus's best response in each Boeing column and Boeing's best response in each Airbus row.",
    visual: {
      kind: "matrix",
      title: "Wide-Body Capacity Matrix ($B Profit)",
      caption: "Simultaneous production scheduling",
      rowPlayer: "Airbus",
      colPlayer: "Boeing",
      rows: ["Moderate (60)", "High (80)"],
      cols: ["Moderate (60)", "High (80)"],
      cells: [
        [
          ["$8.0B", "$8.0B"],
          ["$2.0B", "$10.0B"],
        ],
        [
          ["$10.0B", "$2.0B"],
          ["$4.0B", "$4.0B"],
        ],
      ],
    },
    options: [
      "High Capacity is Airbus's strictly dominated strategy; the equilibrium is [Moderate, Moderate] ($8.0B, $8.0B).",
      "High Capacity is Airbus's strictly dominant strategy; both firms choose High Capacity, reaching the unique Nash Equilibrium [High, High] ($4.0B, $4.0B).",
      "There is no pure strategy Nash equilibrium because capacity games require continuous price randomization.",
      "Airbus will select Moderate Capacity because duopolists always cooperate tacitly in simultaneous moves.",
    ],
    correctIndex: 1,
    rationale:
      "For Airbus: If Boeing is Moderate, High yields $10B vs $8B. If Boeing is High, High yields $4B vs $2B. High Capacity is strictly dominant regardless of Boeing's choice. By symmetry, the same holds for Boeing. Both select High Capacity, landing at the Nash equilibrium [High, High] ($4.0B, $4.0B) — demonstrating how individual rationality can cut duopoly profits in half.",
  },
  {
    id: "q8",
    weekId: 3,
    weekTag: "Class 4: IESDS & Dominance Solvability",
    difficulty: "applied",
    title: "Iterated Elimination of Strictly Dominated Strategies (IESDS)",
    scenario:
      "An executive strategy committee is evaluating a 3×3 multi-product entry matrix against an aggressive regional rival. Before calculating complex mixed probabilities, the Chief Strategy Officer proposes using Iterated Elimination of Strictly Dominated Strategies (IESDS) to simplify the game.",
    question:
      "Which of the following represents a mathematically guaranteed property of the IESDS algorithm?",
    hint: "Recall whether a strictly dominated move can ever be played with positive probability in any pure or mixed Nash equilibrium.",
    visual: {
      kind: "matrix",
      title: "3×3 Dominance-Solvable Entry Matrix (Illustrative)",
      caption: "Eliminate dominated Row/Col iteratively",
      rowPlayer: "Firm 1",
      colPlayer: "Firm 2",
      rows: ["Core", "Premium", "Legacy (Dom.)"],
      cols: ["Defend", "Bundle", "Retreat (Dom.)"],
      cells: [
        [
          ["6", "5"],
          ["4", "7"],
          ["9", "1"],
        ],
        [
          ["8", "6"],
          ["5", "8"],
          ["10", "2"],
        ],
        [
          ["2", "4"],
          ["1", "6"],
          ["3", "0"],
        ],
      ],
    },
    options: [
      "IESDS can inadvertently eliminate true Nash Equilibria if the wrong player's dominated moves are deleted first.",
      "IESDS only works on zero-sum games and is inapplicable to corporate business strategy.",
      "IESDS never eliminates any Nash Equilibrium; furthermore, if IESDS reduces the game to a single profile, that outcome is the unique, predictable Nash Equilibrium.",
      "IESDS requires both firms to legally sign an agreement disclosing their internal cost functions prior to analysis.",
    ],
    correctIndex: 2,
    rationale:
      "A foundational theorem of game theory states that strictly dominated strategies cannot be part of any Nash Equilibrium (pure or mixed). Therefore, iterated elimination never removes any true equilibrium. When a game is dominance solvable, the surviving profile is the unique, stable Nash equilibrium.",
  },
  {
    id: "q9",
    weekId: 3,
    weekTag: "Class 4: Cournot vs. Bertrand Competition",
    difficulty: "applied",
    title: "The Bertrand Paradox in Price Competition",
    scenario:
      "Two tech platforms sell identical cloud storage subscriptions with constant marginal cost MC = $10/user/year. They choose prices simultaneously in an unconstrained market where price-sensitive customers switch entirely to whichever platform is even one cent cheaper.",
    question:
      "What does the Bertrand duopoly model predict regarding equilibrium price and profit, and how do successful executives escape this trap?",
    hint: "Check what happens if both firms try to hold any price P > $10: what does a $0.01 undercut do to market share?",
    visual: {
      kind: "curve",
      title: "Bertrand Price-Undercutting Best Response",
      caption: "Undercutting collapses price to MC = $10",
      xAxisLabel: "Rival Price (P₂)",
      yAxisLabel: "Optimal Price (P₁)",
      thresholdX: { x: 20, label: "MC = $10" },
      thresholdY: { y: 20, label: "P* = MC" },
      series: [
        {
          label: "45° Parity Line (P₁ = P₂)",
          points: [
            [0, 0],
            [100, 100],
          ],
          tone: "secondary",
          dashed: true,
        },
        {
          label: "Best Response BR₁(P₂) = P₂ − ε",
          points: [
            [0, 20],
            [20, 20],
            [78, 76],
            [100, 76],
          ],
          tone: "primary",
        },
      ],
      markers: [{ x: 20, y: 20, label: "NE ($10, $10)", align: "left" }],
    },
    options: [
      "Both firms price at monopoly levels ($100/user) and split the market 50-50 without antitrust scrutiny.",
      "Prices collapse to marginal cost (P = $10), yielding zero economic profit; executives escape via differentiation, capacity limits, and switching costs.",
      "Both firms alternate pricing high and low each quarter in a guaranteed cyclic cooperative equilibrium.",
      "Price settles halfway between marginal cost and monopoly price because duopolies always share surplus evenly.",
    ],
    correctIndex: 1,
    rationale:
      "The classic Bertrand Paradox proves that with homogeneous goods and simultaneous price competition, the unilateral incentive to undercut forces equilibrium price down to marginal cost (P* = MC = $10), wiping out all economic profit despite having only two competitors. High-performing executives escape the trap through product differentiation, capacity constraints, customer switching costs, and brand equity.",
  },
  {
    id: "w3_4",
    weekId: 3,
    weekTag: "Class 4: Cournot Quantity Competition",
    difficulty: "executive",
    title: "Cournot Duopoly Reaction Curves & Equilibrium Output",
    scenario:
      "Two specialty chemical producers compete simultaneously in quantities (q₁, q₂) facing inverse market demand P = 120 − (q₁ + q₂), with identical constant marginal cost c = $30/ton. Maximizing profit π₁ = (120 − q₁ − q₂ − 30)q₁ gives Firm 1's linear best-response curve q₁*(q₂) = 45 − 0.5q₂, and symmetrically q₂*(q₁) = 45 − 0.5q₁.",
    question:
      "At the intersection of both reaction curves, what is each firm's Cournot-Nash equilibrium quantity q*, market price P*, and how does total output compare to a joint monopoly?",
    hint: "By symmetry, set q₁ = q₂ = q* inside q* = 45 − 0.5q*, then plug Q = 2q* into P = 120 − Q.",
    visual: {
      kind: "curve",
      title: "Cournot Best-Response Reaction Curves",
      caption: "P = 120 − Q, MC = $30",
      xAxisLabel: "Firm 2 Quantity (q₂)",
      yAxisLabel: "Firm 1 Quantity (q₁)",
      series: [
        {
          label: "BR₁: q₁ = 45 − 0.5q₂",
          points: [
            [0, 50],
            [100, 0],
          ],
          tone: "primary",
        },
        {
          label: "BR₂: q₂ = 45 − 0.5q₁",
          points: [
            [50, 0],
            [0, 100],
          ],
          tone: "accent",
        },
      ],
      markers: [{ x: 33.3, y: 33.3, label: "NE (30, 30)", align: "left" }],
    },
    options: [
      "Each firm produces q* = 30 tons (total Q = 60, price P* = $60), generating positive profit ($900 each) with higher total output and lower price than a monopoly (Q_M = 45, P_M = $75).",
      "Each firm produces q* = 45 tons (total Q = 90, price P* = $30), collapsing immediately to zero Bertrand profit.",
      "Each firm produces q* = 22.5 tons so that both automatically share the exact monopoly profit without any agreement.",
      "There is no Nash equilibrium because linear reaction curves are parallel and never intersect.",
    ],
    correctIndex: 0,
    rationale:
      "Solving q* = 45 − 0.5q* yields 1.5q* = 45 => q* = 30 tons each. Total output Q* = 60 tons and equilibrium price P* = 120 − 60 = $60/ton, yielding positive profit π* = ($60 − $30) × 30 = $900 per firm. Unlike Bertrand, Cournot quantity competition softens price collapse (P* = $60 > $30 MC) while still expanding supply beyond monopoly output (60 vs 45).",
  },
  {
    id: "w3_5",
    weekId: 3,
    weekTag: "Class 4: Coordination & Multiple Equilibria",
    difficulty: "foundation",
    title: "Battle of the Standards & Focal Point Coordination",
    scenario:
      "Two hardware ecosystems (AlphaTech and BetaCorp) must simultaneously choose an AI chip interconnect format: Format X or Format Y. Both lose heavily from fragmentation: choosing different formats yields ($10M, $10M). Coordinating on Format X yields ($90M, $60M) favoring AlphaTech's patents, while coordinating on Format Y yields ($60M, $90M) favoring BetaCorp's patents.",
    question:
      "How many pure-strategy Nash equilibria exist in this coordination game, and what is the executive challenge compared to a Prisoner's Dilemma?",
    hint: "Check all four cells for mutual best responses—neither firm wants to unilaterally break compatibility once matched.",
    visual: {
      kind: "matrix",
      title: "Interconnect Standard Coordination ($M)",
      caption: "Battle of the Sexes structure",
      rowPlayer: "AlphaTech",
      colPlayer: "BetaCorp",
      rows: ["Format X", "Format Y"],
      cols: ["Format X", "Format Y"],
      cells: [
        [
          ["$90M", "$60M"],
          ["$10M", "$10M"],
        ],
        [
          ["$10M", "$10M"],
          ["$60M", "$90M"],
        ],
      ],
    },
    options: [
      "Zero pure equilibria exist because AlphaTech and BetaCorp prefer different formats.",
      "Two pure-strategy Nash equilibria exist—(Format X, Format X) and (Format Y, Format Y); unlike a Prisoner's Dilemma, once coordinated neither firm wants to defect, so the strategic challenge is selecting the focal equilibrium.",
      "Only (Format X, Format X) is a Nash equilibrium because AlphaTech is listed as the row player.",
      "Both firms have a strictly dominant strategy to miscoordinate at ($10M, $10M).",
    ],
    correctIndex: 1,
    rationale:
      "At (X, X), AlphaTech gets $90M vs $10M and BetaCorp gets $60M vs $10M—neither wants to deviate. At (Y, Y), AlphaTech gets $60M vs $10M and BetaCorp gets $90M vs $10M—again neither wants to deviate. In Battle-of-the-Standards games, coordination is self-enforcing, so industry consortia, focal standards, or early commitments decide which of the two equilibria prevails.",
  },

  // =========================================================================
  // WEEK 4 (5 CASES): MIXED STRATEGIES & STRATEGIC RANDOMIZATION
  // =========================================================================
  {
    id: "q10",
    weekId: 4,
    weekTag: "Class 5: Mixed Strategies & The Indifference Principle",
    difficulty: "foundation",
    title: "The Mathematical Engine of Mixed Strategy Nash Equilibrium",
    scenario:
      "Two competing e-commerce platforms must choose whether to launch unexpected flash sales on the weekend. Because any predictable discounting schedule is countered by competitors, both platforms randomize their promotions using mixed strategies (p* and q*).",
    question:
      "According to the Indifference Principle of mixed strategy Nash equilibria, what fundamental condition determines the probability p* chosen by Player 1?",
    hint: "Ask yourself: if Player 2 strictly preferred one action over the other, would Player 2 ever keep mixing?",
    visual: {
      kind: "matrix",
      title: "Weekend Flash-Sale Matching Game",
      caption: "No pure NE — players mix with (p*, q*)",
      rowPlayer: "Platform 1 (p)",
      colPlayer: "Platform 2 (q)",
      rows: ["Flash Sale (p)", "Regular Price (1−p)"],
      cols: ["Flash Sale (q)", "Regular Price (1−q)"],
      cells: [
        [
          ["3", "6"],
          ["8", "2"],
        ],
        [
          ["6", "4"],
          ["4", "7"],
        ],
      ],
    },
    options: [
      "Player 1 chooses p* to maximize Player 1's expected payoff directly without regard to Player 2.",
      "Player 1 chooses p* such that Player 2 is strictly indifferent between Player 2's available pure strategies.",
      "Player 1 chooses p* so that both players earn identical profits in all 4 matrix cells.",
      "Player 1 always sets p* = 0.50 regardless of the underlying payoff numbers.",
    ],
    correctIndex: 1,
    rationale:
      "The foundational insight of mixed strategy Nash equilibria is the Indifference Principle: Player 1 randomizes with probability p* not to optimize their own payoff directly, but to calibrate the opponent's expected payoffs so that Player 2 has no unilateral incentive to favor one pure action over another. If Player 2 preferred one action, they would play it 100% of the time, destroying the equilibrium.",
  },
  {
    id: "q11",
    weekId: 4,
    weekTag: "Class 5: Business Randomization & Varian's Model",
    difficulty: "applied",
    title: "Retail Price Promotions and Varian's Model of Sales",
    scenario:
      "A retail chain currently schedules 30% off discounts every first weekend of the month. The Chief Commercial Officer proposes switching to algorithmic randomized flash sales based on Varian's Model of Sales.",
    question:
      "Why does predictable promotional scheduling destroy operating margins, and how does randomized dynamic pricing solve this problem?",
    hint: "Contrast how two shopper segments—price-sensitive searchers vs. convenience-driven loyalists—react to predictable versus unpredictable markdowns.",
    visual: {
      kind: "curve",
      title: "Varian's Model: Equilibrium Mixed Price Distribution F(p)",
      caption: "Randomized promotions preserve full-price margin",
      xAxisLabel: "Retail Price (p)",
      yAxisLabel: "Cumulative Probability F(p)",
      thresholdX: { x: 88, label: "Reservation Price r" },
      series: [
        {
          label: "Mixed Sale Price CDF F(p)",
          points: [
            [18, 0],
            [35, 32],
            [58, 62],
            [88, 92],
          ],
          tone: "primary",
        },
        {
          label: "Predictable Markdown Collapse",
          points: [
            [18, 0],
            [18, 95],
          ],
          tone: "secondary",
          dashed: true,
        },
      ],
      markers: [
        { x: 18, y: 12, label: "Promo Floor", align: "left" },
        { x: 88, y: 92, label: "Full Price", align: "right" },
      ],
    },
    options: [
      "Predictable discounts cause informed shoppers to defer purchases and allow rivals to undercut 2 days early; randomized promotions price-discriminate effectively by capturing informed searchers while preserving full margins from brand-loyal convenience shoppers.",
      "Predictable discounts are illegal under federal antitrust law; randomized discounts are required by the SEC.",
      "Predictable discounts attract too many customers, which causes stores to exceed maximum fire code occupancy.",
      "Randomized pricing guarantees that all customers pay the exact average cost of production.",
    ],
    correctIndex: 0,
    rationale:
      "Under Varian's Model of Sales, predictable discount calendars train informed consumers to never buy at full price and invite competitor preemption. Unpredictable randomized promotional timing forces convenience-seeking uninformed consumers to pay full price while still capturing price-sensitive deal hunters who invest time to monitor flash markdowns.",
  },
  {
    id: "w4_3",
    weekId: 4,
    weekTag: "Class 5: Computing Mixed Equilibria",
    difficulty: "applied",
    title: "Solving Exact Indifference Probabilities in Ad Channel Allocation",
    scenario:
      "Brand A (Row) and Brand B (Column) choose simultaneously between placing a major campaign on Connected TV (TV) or Short-Form Video (Video). Brand A wants to avoid head-to-head clutter, whereas Brand B wants to shadow Brand A's audience. Payoffs (A, B) are: (TV, TV) → (2, 8); (TV, Video) → (6, 2); (Video, TV) → (7, 3); (Video, Video) → (3, 5).",
    question:
      "What exact probability p* must Brand A place on Connected TV to keep Brand B indifferent between TV and Video?",
    hint: "Set Brand B's expected payoff from TV equal to Brand B's expected payoff from Video: 8p + 3(1 − p) = 2p + 5(1 − p).",
    visual: {
      kind: "matrix",
      title: "Asymmetric Ad Channel Allocation Matrix",
      caption: "Solve for Brand A's TV probability p*",
      rowPlayer: "Brand A (p)",
      colPlayer: "Brand B (q)",
      rows: ["Connected TV (p)", "Short Video (1−p)"],
      cols: ["Connected TV (q)", "Short Video (1−q)"],
      cells: [
        [
          ["2", "8"],
          ["6", "2"],
        ],
        [
          ["7", "3"],
          ["3", "5"],
        ],
      ],
    },
    options: [
      "p* = 1/4 (25% TV, 75% Short Video).",
      "p* = 1/2 (50% TV, 50% Short Video).",
      "p* = 2/3 (66.7% TV, 33.3% Short Video).",
      "p* = 3/4 (75% TV, 25% Short Video).",
    ],
    correctIndex: 0,
    rationale:
      "To make Brand B indifferent between TV and Video, equate Brand B's expected payoffs: E[B | TV] = 8p + 3(1 − p) = 3 + 5p, and E[B | Video] = 2p + 5(1 − p) = 5 − 3p. Setting 3 + 5p = 5 − 3p gives 8p = 2 => p* = 2/8 = 1/4 (25% TV, 75% Short Video). Notice that Brand A's mixing probability depends strictly on Brand B's payoffs!",
  },
  {
    id: "w4_4",
    weekId: 4,
    weekTag: "Class 5: Auditing & Deterrence Paradox",
    difficulty: "executive",
    title: "The Inspection Game Paradox: Raising Penalties vs. Audit Frequency",
    scenario:
      "In a corporate compliance Inspection Game, an Auditor chooses between Inspect and Skip, while a Division Manager chooses between Comply and Shirk. In the mixed-strategy Nash equilibrium, the Auditor inspects with probability p* just high enough to make the Manager indifferent between Comply and Shirk, while the Manager shirks with probability q* just high enough to make the Auditor indifferent between Inspect and Skip. Management now doubles the fine imposed on a Manager caught shirking (without changing the Auditor's cost or bonus).",
    question:
      "In the new mixed-strategy Nash equilibrium, how do the equilibrium probabilities p* (audit rate) and q* (shirking rate) change?",
    hint: "Remember whose indifference equation contains the Manager's fine: changing the Manager's payoffs alters the Auditor's probability p*, not the Manager's own q*!",
    visual: {
      kind: "curve",
      title: "Comparative Statics When Shirking Fine Doubles",
      caption: "Manager indifference shifts Auditor's p* downward",
      xAxisLabel: "Audit Probability (p)",
      yAxisLabel: "Manager Expected Payoff",
      thresholdX: { x: 35, label: "New p*' (Lower)" },
      series: [
        {
          label: "Comply Payoff (Constant)",
          points: [
            [0, 52],
            [100, 52],
          ],
          tone: "secondary",
          dashed: true,
        },
        {
          label: "Shirk Payoff (Original Fine)",
          points: [
            [0, 88],
            [100, 22],
          ],
          tone: "primary",
        },
        {
          label: "Shirk Payoff (Doubled Fine)",
          points: [
            [0, 88],
            [70, 5],
          ],
          tone: "accent",
        },
      ],
      markers: [
        { x: 54.5, y: 52, label: "Old p*", align: "top" },
        { x: 35, y: 52, label: "New p*'", align: "right" },
      ],
    },
    options: [
      "The Auditor inspects LESS frequently (p* falls), while the Manager's equilibrium shirking rate q* remains completely unchanged—the classic Inspection Paradox.",
      "The Manager's shirking rate q* immediately drops to zero while the Auditor inspects 100% of the time.",
      "The Auditor inspects MORE frequently (p* rises) because catching a shirk now yields a harsher penalty for the Manager.",
      "Both p* and q* double proportionally to preserve a 50-50 equilibrium.",
    ],
    correctIndex: 0,
    rationale:
      "Because p* is pinned down by making the Manager indifferent, a harsher fine means the Auditor needs a LOWER inspection probability p* to deter shirking. Meanwhile, the Manager's shirking probability q* is pinned down by making the Auditor indifferent—and since the Auditor's inspection cost and detection reward did not change, q* stays identical! To reduce actual shirking q*, the firm must lower the Auditor's cost of inspecting or raise the Auditor's detection bonus.",
  },
  {
    id: "w4_5",
    weekId: 4,
    weekTag: "Class 5: Mixed Support & Dominated Moves",
    difficulty: "executive",
    title: "Support Pruning: Eliminating Dominated Moves Before Mixing",
    scenario:
      "An executive pricing team models a 3×2 competitive promotion game between Retailer A (Premium, Mid-Tier, Deep-Loss) and Retailer B (Match, Hold). Payoffs for Retailer A are: Premium → (6, 2); Mid-Tier → (3, 7); Deep-Loss → (2, 1). Notice that Premium strictly dominates Deep-Loss in every column (6 > 2 and 2 > 1).",
    question:
      "When solving for Retailer A's mixed-strategy Nash equilibrium, what weight should Retailer A assign to Deep-Loss?",
    hint: "Can a rational player ever assign positive probability to an action that pays strictly less than another action no matter what the opponent does?",
    visual: {
      kind: "matrix",
      title: "3×2 Retail Promotion Game (A's Payoffs Highlighted)",
      caption: "Prune strictly dominated row before mixing",
      rowPlayer: "Retailer A",
      colPlayer: "Retailer B",
      rows: ["Premium", "Mid-Tier", "Deep-Loss"],
      cols: ["Match", "Hold"],
      cells: [
        [
          ["6", "2"],
          ["2", "6"],
        ],
        [
          ["3", "5"],
          ["7", "1"],
        ],
        [
          ["2", "4"],
          ["1", "3"],
        ],
      ],
    },
    options: [
      "Assign 1/3 weight to Deep-Loss so the competitor stays completely confused across all three rows.",
      "Assign exactly 0 probability to Deep-Loss and solve the mixed equilibrium exclusively over the remaining 2×2 support (Premium vs. Mid-Tier).",
      "Assign 50% weight to Deep-Loss and 50% to Premium to average out the highest and lowest rows.",
      "Mixed equilibria cannot exist in rectangular 3×2 payoff matrices.",
    ],
    correctIndex: 1,
    rationale:
      "A strictly dominated strategy can NEVER receive positive probability in any Nash equilibrium—shifting its weight to the dominating strategy (Premium) strictly raises Retailer A's expected payoff regardless of Retailer B's mix. Always prune strictly dominated rows/columns first via IESDS before computing indifference probabilities on the surviving support.",
  },

  // =========================================================================
  // WEEK 5 (5 CASES): STRATEGIC MOVES, COMMITMENT & DELEGATION
  // =========================================================================
  {
    id: "q12",
    weekId: 5,
    weekTag: "Class 6: Strategic Moves & Commitment",
    difficulty: "applied",
    title: "Entry Deterrence & Sunk Capital Commitment (K = 1)",
    scenario:
      "An incumbent monopolist faces a prospective entrant. Without commitment, if entry occurs, accommodating yields duopoly profits (2, 2) while fighting a price war yields (-1, -1) to each. Since 2 > -1, the incumbent's threat to fight is non-credible, and the entrant enters. The incumbent can pay K = 1 upfront in dedicated capacity or take-or-pay supplier contracts before entry occurs, lowering marginal costs so fighting yields (0, -1 net of K=1) and accommodating yields (-1, 2). Monopoly profit with deterrence is 5 - 1 = 4.",
    question:
      "Why does sinking irreversible capital K = 1 successfully deter entry, and how does it change the backward induction solution?",
    hint: "Compare the incumbent's post-entry payoffs AFTER spending K = 1: Fighting (0) vs. Accommodating (-1).",
    visual: {
      kind: "tree",
      title: "Post-Commitment Subgame After Sinking K = 1",
      caption: "Commitment flips Incumbent's best response",
      rootPlayer: "Entrant",
      p1Label: "Entrant",
      p2Label: "Incumbent (after K=1)",
      branches: [
        {
          action: "Stay Out",
          payoff: ["0", "4"],
        },
        {
          action: "Enter",
          nextPlayer: "Incumbent",
          children: [
            { action: "Accommodate", payoff: ["2", "-1"] },
            { action: "Fight", payoff: ["-1", "0"] },
          ],
        },
      ],
    },
    options: [
      "It forces the entrant to pay double the capital cost to enter.",
      "It alters the incumbent's own future incentives: in the post-commitment subgame, fighting yields 0 which is strictly greater than accommodating (-1), making fighting credible and forcing the entrant to stay out.",
      "It creates an illegal monopoly trust that automatically shuts down competitor bank accounts.",
      "It guarantees that the market will permanently operate as a Cournot quantity competition.",
    ],
    correctIndex: 1,
    rationale:
      "Strategic moves work by constraining one's own future options: by spending K = 1 upfront on dedicated capacity, fighting becomes the incumbent's rational best response (0 > -1). The entrant foresees credible fighting and chooses Stay Out (0 > -1), allowing the incumbent to earn net monopoly profit 5 - 1 = 4, superior to accommodating (2).",
  },
  {
    id: "q13",
    weekId: 5,
    weekTag: "Class 6: Strategic Moves & Contracting",
    difficulty: "foundation",
    title: "Most-Favored-Customer (MFC) Price Matching Clauses",
    scenario:
      "Two electronics retailers compete in consumer appliances. Retailer A publicly promises all consumers: 'If we ever lower our price or any competitor offers a lower price, we will refund the difference to all past buyers.'",
    question:
      "How does a public Most-Favored-Customer clause act as a strategic commitment device rather than just consumer friendliness?",
    hint: "Calculate what happens to Retailer A's own profit if Retailer A tries to cut prices once the refund clause is binding.",
    visual: {
      kind: "matrix",
      title: "Retail Pricing After Binding MFC Refund Penalty (−P)",
      caption: "Tying one's own hands softens price rivalry",
      rowPlayer: "Retailer A (MFC)",
      colPlayer: "Retailer B",
      rows: ["Hold High Price", "Cut Price (−Refund)"],
      cols: ["Hold High Price", "Cut Price"],
      cells: [
        [
          ["$40M", "$40M"],
          ["$24M", "$36M"],
        ],
        [
          ["$22M", "$15M"],
          ["$12M", "$20M"],
        ],
      ],
    },
    options: [
      "It increases the cost of unilateral price discounting so severely that Retailer A credibly ties its own hands against initiating price cuts, softening competition across the market.",
      "It is designed solely to increase sales tax deductions at the end of the fiscal year.",
      "It legally forces the rival retailer to close down stores in the same geographic radius.",
      "It guarantees that consumer demand becomes completely price-inelastic.",
    ],
    correctIndex: 0,
    rationale:
      "An MFC clause acts as a strategic commitment: cutting price on marginal units requires refunding all existing customers. This makes price cuts unprofitable, credibly signaling to rivals that Retailer A will not initiate price wars, which fosters tacit industry price elevation.",
  },
  {
    id: "w5_3",
    weekId: 5,
    weekTag: "Class 6: Strategic Delegation",
    difficulty: "executive",
    title: "Strategic Delegation: Revenue-Weighted Managerial Incentives",
    scenario:
      "In a Cournot quantity duopoly (where quantities are strategic substitutes—downward-sloping reaction curves), Firm 1's shareholders publicly hire an independent CEO and pay them a transparent contract based on Profit + λ·Revenue (λ > 0), rewarding sales volume slightly beyond pure profit maximization. Firm 2 observes this public compensation contract before setting output.",
    question:
      "Why can publicly paying Firm 1's CEO to be 'too aggressive' actually INCREASE Firm 1's shareholder profits in equilibrium?",
    hint: "Trace what happens to Firm 1's reaction curve when the CEO weights revenue positively, and see how Firm 2 moves along its downward-sloping reaction curve.",
    visual: {
      kind: "curve",
      title: "Strategic Delegation Shifts Reaction Curve Outward",
      caption: "Cournot strategic substitutes (BR₂ slopes down)",
      xAxisLabel: "Firm 2 Output (q₂)",
      yAxisLabel: "Firm 1 Output (q₁)",
      series: [
        {
          label: "Firm 1 Original BR₁",
          points: [
            [0, 50],
            [100, 0],
          ],
          tone: "secondary",
          dashed: true,
        },
        {
          label: "Firm 1 Delegated BR₁' (Revenue Bonus)",
          points: [
            [0, 68],
            [100, 18],
          ],
          tone: "primary",
        },
        {
          label: "Firm 2 Reaction BR₂",
          points: [
            [50, 0],
            [0, 100],
          ],
          tone: "accent",
        },
      ],
      markers: [
        { x: 33.3, y: 33.3, label: "Cournot NE", align: "right" },
        { x: 21.5, y: 57, label: "Delegated NE", align: "left" },
      ],
    },
    options: [
      "The observable revenue bonus shifts Firm 1's reaction curve outward, credibly committing Firm 1 to higher output; because quantities are strategic substitutes, Firm 2 optimally shrinks its output, moving Firm 1 toward the lucrative Stackelberg leader outcome.",
      "Paying CEOs on revenue lowers Firm 1's factory marginal costs automatically.",
      "Firm 2 is legally required to copy Firm 1's executive compensation contract.",
      "Strategic delegation only works if the CEO's compensation contract is kept completely secret from rivals.",
    ],
    correctIndex: 0,
    rationale:
      "Fershtman-Judd strategic delegation requires the incentive contract to be observable and costly to renegotiate. By rewarding revenue alongside profit, Firm 1's CEO rationally expands output (shifting BR₁ outward). Because Cournot quantities are strategic substitutes, Firm 2 retreats along its downward-sloping best-response curve, boosting Firm 1's net shareholder profit!",
  },
  {
    id: "w5_4",
    weekId: 5,
    weekTag: "Class 6: Credible Promises & Hostages",
    difficulty: "applied",
    title: "Hostage Posting & Irreversible Reputation Bonding",
    scenario:
      "A boutique enterprise software vendor wants a Fortune 500 bank to migrate its core ledger—a 3-year project worth $15M to the bank if the vendor maintains dedicated engineering support, or -$10M if the vendor later cuts support staff to save $3M. Without safeguards, the bank fears post-migration holdup and refuses to sign ($0, $0). The vendor proposes placing $5M into a third-party SLA escrow account that automatically forfeits to the bank if response-time metrics slip.",
    question:
      "What makes this SLA escrow bond an effective strategic promise?",
    hint: "Compare the vendor's temptation to cut support ($3M savings) against the automatic escrow forfeiture ($5M loss).",
    visual: {
      kind: "tree",
      title: "Credible Promise via $5M SLA Escrow Bond",
      caption: "Escrow penalty exceeds temptation to shirk",
      rootPlayer: "Bank",
      p1Label: "Bank",
      p2Label: "Vendor (with $5M Escrow)",
      branches: [
        {
          action: "Decline Deal",
          payoff: ["$0M", "$0M"],
        },
        {
          action: "Migrate Core",
          nextPlayer: "Vendor",
          children: [
            { action: "Full Support", payoff: ["$15M", "$8M"] },
            { action: "Cut Support (−$5M)", payoff: ["-$5M", "$6M"] },
          ],
        },
      ],
    },
    options: [
      "The $5M escrow bond reverses the vendor's post-signing payoff order ($8M for Full Support > $6M after forfeiting escrow for Cutting Support), making the promise credible and unlocking the mutually profitable migration.",
      "The escrow guarantees that software bugs can never happen technically.",
      "The bank only signs because it hopes the vendor will fail so it can collect the $5M escrow instead of $15M.",
      "Verbal promises from CEOs are always equivalent to escrowed financial bonds in subgame perfect equilibrium.",
    ],
    correctIndex: 0,
    rationale:
      "Just as credible threats require making retaliation pay, credible promises require making opportunism unprofitable. Without the bond, cutting support yielded $11M vs $8M. Posting a $5M automatic hostage reduces the shirk payoff to $11M − $5M = $6M (< $8M), making Full Support the vendor's own best response and giving the bank rational confidence to sign.",
  },
  {
    id: "w5_5",
    weekId: 5,
    weekTag: "Class 6: Taxonomy of Strategic Commitments",
    difficulty: "executive",
    title: "Top Dog vs. Puppy Dog: Strategic Complements vs. Substitutes",
    scenario:
      "Under Fudenberg & Tirole's taxonomy of business strategies, when an incumbent wants to accommodate an existing rival peacefully rather than provoke a price war in a differentiated Bertrand price-competition market (where prices are strategic complements—if you cut price, your rival cuts price too), the incumbent considers either investing aggressively to slash marginal costs or remaining deliberately lean ('Puppy Dog Ploy').",
    question:
      "Why does a 'Puppy Dog' strategy (staying small/high-cost or avoiding aggressive cost-cutting commitment) often outperform a 'Top Dog' investment when competing in strategic complements?",
    hint: "Ask how your rival responds in a price-competition game if you credibly commit to aggressive low prices versus signaling high-margin restraint.",
    visual: {
      kind: "matrix",
      title: "Fudenberg–Tirole Commitment Taxonomy",
      caption: "Match toughness to rival's reaction slope",
      rowPlayer: "Strategic Goal",
      colPlayer: "Rival Reaction",
      rows: ["Deter Entry", "Accommodate Rival"],
      cols: ["Substitutes (Cournot)", "Complements (Bertrand)"],
      cells: [
        [
          ["Top Dog", "Look Tough"],
          ["Top Dog", "Look Tough"],
        ],
        [
          ["Top Dog", "Grab Share"],
          ["Puppy Dog", "Stay Soft"],
        ],
      ],
    },
    options: [
      "Because in strategic complements (price competition), looking overly aggressive forces your rival to slash prices too, eroding both firms' margins; adopting a soft 'Puppy Dog' posture reassures the rival to maintain higher prices.",
      "Because cost reductions are always harmful in every business model regardless of competition type.",
      "Because Puppy Dog commitments always force the rival to exit the industry immediately.",
      "Because price competition has downward-sloping reaction curves identical to Cournot output competition.",
    ],
    correctIndex: 0,
    rationale:
      "When accommodating a rival under strategic complements (upward-sloping price reaction curves), an aggressive 'Top Dog' move triggers an aggressive price cut by the rival—hurting industry margins. Deliberately staying soft ('Puppy Dog'—avoiding excess capacity or predatory cost cuts) induces the rival to keep prices high, lifting equilibrium profits for both firms.",
  },

  // =========================================================================
  // WEEK 6 (5 CASES): REPEATED GAMES & TACIT COOPERATION
  // =========================================================================
  {
    id: "q14",
    weekId: 6,
    weekTag: "Class 7: Repeated Games & Horizon",
    difficulty: "foundation",
    title: "The Backward Induction Paradox in Finitely Repeated Games",
    scenario:
      "Two commercial suppliers enter a joint consortium with a legally binding, publicly known termination date in exactly 10 quarters (T = 10). Each quarter, they face a Prisoner's Dilemma between cooperative quality maintenance ($4M, $4M) and opportunistic cost-cutting ($5M, $1M). Mutual defection yields ($2M, $2M).",
    question:
      "According to backward induction in repeated games with a known terminal period, what equilibrium will emerge throughout the 10 quarters?",
    hint: "Analyze Quarter 10 first (when there is no Quarter 11 to punish cheating), then step back to Quarter 9, Quarter 8, and so on.",
    visual: {
      kind: "matrix",
      title: "Stage Game Repeated Over Known T = 10 Quarters",
      caption: "Terminal round has no future punishment",
      rowPlayer: "Supplier A",
      colPlayer: "Supplier B",
      rows: ["Cooperate (R)", "Defect (T/P)"],
      cols: ["Cooperate (R)", "Defect (T/P)"],
      cells: [
        [
          ["$4M", "$4M"],
          ["$1M", "$5M"],
        ],
        [
          ["$5M", "$1M"],
          ["$2M", "$2M"],
        ],
      ],
    },
    options: [
      "Both suppliers will cooperate peacefully until Quarter 9, and only defect in Quarter 10.",
      "Both suppliers will cooperate for all 10 quarters because long-term goodwill prevents defection.",
      "Cooperation unravels completely: both suppliers defect starting in Quarter 1 and in every single subsequent period.",
      "Suppliers will alternate cheating every other quarter in an exact Tit-for-Tat pattern.",
    ],
    correctIndex: 2,
    rationale:
      "The Known Final Period Unraveling Principle: In round 10, there is no future tomorrow to punish cheating, so defection is strictly dominant for both. Anticipating certain defection in period 10, maintaining cooperation in period 9 cannot protect period 10, so defection becomes dominant in period 9. Backward induction cascades all the way to Round 1! Sustainable tacit cooperation requires an indefinite or infinite horizon without a known terminal date.",
  },
  {
    id: "q15",
    weekId: 6,
    weekTag: "Class 7: Grim Trigger & Valuation",
    difficulty: "applied",
    title: "Critical Discount Factor in Duopoly Pricing (δ ≥ 1/3)",
    scenario:
      "Consider a repeated pricing game between two duopolists interacting over an indefinite horizon with discount factor δ. Cooperating (Maintain Price) yields profit R = 4 each round. Cheating (Discount Price) yields temptation profit T = 5 in the current round, after which the rival triggers Grim Trigger retaliation, collapsing payoffs to P = 2 forever.",
    question:
      "What is the exact minimum discount factor δ* required to sustain high-margin cooperation under Grim Trigger, and what is its economic interpretation?",
    hint: "Apply the Grim Trigger no-deviation condition δ* = (T − R) / (T − P), comparing one-shot temptation gain (T − R) to ongoing punishment loss.",
    visual: {
      kind: "curve",
      title: "Grim Trigger Continuation Value vs. Discount Factor δ",
      caption: "R = 4, T = 5, P = 2 → δ* = (T−R)/(T−P)",
      xAxisLabel: "Discount Factor (δ)",
      yAxisLabel: "Normalized Avg. Payoff",
      thresholdX: { x: 33.3, label: "δ* = 1/3" },
      series: [
        {
          label: "Cooperate Forever (R = 4)",
          points: [
            [0, 62],
            [100, 62],
          ],
          tone: "accent",
        },
        {
          label: "Defect & Punish: (1−δ)T + δP",
          points: [
            [0, 82],
            [33.3, 62],
            [100, 22],
          ],
          tone: "primary",
        },
      ],
      markers: [{ x: 33.3, y: 62, label: "δ* = 0.333", align: "left" }],
    },
    options: [
      "δ ≥ 0.75; firms must be almost completely patient because price wars are extremely mild.",
      "δ ≥ 1/3 ≈ 0.333; cooperation is sustainable whenever firms discount future cash flows by less than 66.7% per period, because the ongoing loss of 2 per period forever outweighs the one-period gain of 1.",
      "δ ≥ 0.50; cooperation requires exactly equal weight placed on today and tomorrow.",
      "δ ≥ 0.10; cooperation is virtually guaranteed in any market structure.",
    ],
    correctIndex: 1,
    rationale:
      "Solving the no-deviation condition: V_C ≥ V_D <=> 4/(1 - δ) ≥ 5 + 2δ/(1 - δ) <=> 4 ≥ 5(1 - δ) + 2δ <=> 4 ≥ 5 - 3δ <=> 3δ ≥ 1 <=> δ ≥ 1/3 ≈ 0.333. General Grim Trigger formula: δ* = (T - R) / (T - P) = (5 - 4) / (5 - 2) = 1/3. Economically, as long as firms place at least 33.3% weight on next period's cash flow, the ongoing penalty (R - P = 4 - 2 = 2 per period forever) heavily deters the one-time temptation gain (T - R = 5 - 4 = 1).",
  },
  {
    id: "q16",
    weekId: 6,
    weekTag: "Class 7: Tit for Tat & Retaliation",
    difficulty: "executive",
    title: "Exact Tit-for-Tat Calculation & The Alternating Retaliation Cycle",
    scenario:
      "Two competing firms operate under Axelrod's exact Tit-for-Tat enforcement strategy in a repeated pricing game with stage payoffs: Reward R = 4, Temptation T = 5, Punishment P = 2, and Sucker payoff S = 1. Suppose Player 1 initiates a unilateral price cut in period 1 against a Tit-for-Tat rival.",
    question:
      "What payoff stream does Player 1 receive after that unilateral defection, and what is the exact discount threshold for cooperation to be preferred?",
    hint: "Trace each player's move in t=1, t=2, t=3 when each firm copies what the rival did in the previous round.",
    visual: {
      kind: "curve",
      title: "Tit-for-Tat Alternating Payoff Stream After One Deviation",
      caption: "R = 4, T = 5, S = 1 → alternating (5, 1, 5, 1...)",
      xAxisLabel: "Period (t = 1 → 6)",
      yAxisLabel: "Stage Payoff",
      series: [
        {
          label: "Steady Cooperation (4, 4, 4...)",
          points: [
            [8, 66],
            [92, 66],
          ],
          tone: "accent",
          dashed: true,
        },
        {
          label: "TFT Retaliation Cycle (5, 1, 5, 1...)",
          points: [
            [8, 86],
            [25, 18],
            [42, 86],
            [59, 18],
            [76, 86],
            [92, 18],
          ],
          tone: "primary",
        },
      ],
      markers: [
        { x: 8, y: 86, label: "T=5", align: "left" },
        { x: 25, y: 18, label: "S=1", align: "left" },
      ],
    },
    options: [
      "The payoff stream is 5, 2, 2, 2... and the required threshold is δ ≥ 1/2.",
      "The payoff stream is 5, 1, 5, 1, 5, 1... because play alternates between (Discount, Maintain) and (Maintain, Discount); cooperation is preferred if and only if δ ≥ (T - R)/(R - S) = 1/3.",
      "The rival forgives immediately in round 2, giving payoffs 5, 4, 4, 4... so cooperation is impossible.",
      "Player 1 earns 5 in round 1 and 0 in all subsequent rounds.",
    ],
    correctIndex: 1,
    rationale:
      "Exact Tit-for-Tat makes each firm copy the rival's previous move. A unilateral deviation produces alternating moves: (D, M) -> (M, D) -> (D, M)... yielding payoff stream 5, 1, 5, 1... with continuation value V_D^(TFT) = (5 + δ)/(1 - δ²). Comparing V_C = 4/(1 - δ) against V_D^(TFT) gives 4(1 + δ) ≥ 5 + δ <=> 3δ ≥ 1 <=> δ ≥ 1/3. This matches the general Tit-for-Tat threshold δ* = (T - R)/(R - S) = (5 - 4)/(4 - 1) = 1/3. Notice that without forgiveness, a single deviation locks both players into endless alternating retaliation.",
  },
  {
    id: "q18",
    weekId: 6,
    weekTag: "Class 7: Discount Factor Decomposition",
    difficulty: "applied",
    title: "Managerial De-escalation: Decomposing δ = p / (1 + r)",
    scenario:
      "An executive observes that rising central bank interest rates (r) and supply chain uncertainty (lowering continuation probability p) have driven the discount factor δ = p / (1 + r) below the critical Grim Trigger threshold δ* = 1/3, causing price discounting to spread across distributors.",
    question:
      "In repeated game theory, which managerial intervention successfully restores cooperation without relying on unlawful collusion or excessively harsh punishments?",
    hint: "Look closely at what happens to per-period r and continuation probability p when the time gap between interactions shrinks from quarterly to weekly.",
    visual: {
      kind: "curve",
      title: "Effect of Shorter Interaction Intervals on Effective δ",
      caption: "δ = p / (1 + r) rises toward 1 as cadence quickens",
      xAxisLabel: "Interaction Frequency (Annual → Weekly)",
      yAxisLabel: "Effective Discount Factor (δ)",
      thresholdY: { y: 38, label: "Critical δ* = 1/3" },
      series: [
        {
          label: "Effective δ = p / (1 + r)",
          points: [
            [10, 26],
            [35, 52],
            [65, 76],
            [92, 92],
          ],
          tone: "primary",
        },
      ],
      markers: [
        { x: 10, y: 26, label: "Quarterly (Fails)", align: "left" },
        { x: 92, y: 92, label: "Weekly (Sustains)", align: "right" },
      ],
    },
    options: [
      "Increasing the frequency of interaction and monitoring cycles (e.g. weekly audits/billing instead of quarterly), which effectively shortens the period length and drives δ per decision period closer to 1.",
      "Signing an explicit secret price-fixing agreement in violation of antitrust statutes.",
      "Raising marginal production costs so that price cuts become impossible.",
      "Suing all distributors simultaneously in commercial court.",
    ],
    correctIndex: 0,
    rationale:
      "Economic decomposition of the discount factor: Since δ = p / (1 + r) where r and p depend on the time interval between interactions, increasing interaction frequency (e.g., from annual to daily/weekly pricing checks) compresses the interest rate per period toward zero and pushes p per period toward 1, dramatically increasing δ. Increasing interaction frequency and transparency is the most potent legitimate managerial tool to sustain tacit cooperation.",
  },
  {
    id: "q19",
    weekId: 6,
    weekTag: "Class 7: Monitoring Noise & Forgiveness",
    difficulty: "executive",
    title: "Monitoring Noise, Attribution Errors & Grim Trigger Fragility",
    scenario:
      "In a global shipping alliance, freight rates drop sharply during an unexpected market downturn. Carrier A's booking volume falls by 30%. Carrier A cannot observe whether the drop is caused by an exogenous macroeconomic downturn or secret spot discounting by rival Carrier B.",
    question:
      "Why does Grim Trigger fail catastrophically in environments with monitoring noise, and what response rule does game theory recommend?",
    hint: "Trace what happens under an unforgiving permanent trigger if a macro shock occurs even once over 100 periods.",
    visual: {
      kind: "signaling",
      title: "Attribution Dilemma Under Imperfect Monitoring",
      caption: "Observed signal: −30% Booking Volume",
      originLabel: "Two indistinguishable causes behind Carrier A's drop in bookings:",
      types: [
        {
          name: "Exogenous Demand Shock",
          share: "Macro Downturn",
          actionLabel: "Carrier B stayed cooperative",
          outcome: "Grim Trigger causes false eternal war",
          tone: "emerald",
        },
        {
          name: "Secret Spot Discounting",
          share: "True Cheating",
          actionLabel: "Carrier B undercut alliance rate",
          outcome: "Bounded retaliation deters & recovers",
          tone: "amber",
        },
      ],
      verdictNote: "Green–Porter design: finite-duration punishment + transparent audit clearinghouse",
    },
    options: [
      "Grim Trigger treats every drop in sales as deliberate cheating, triggering irreversible price wars over false alarms; alliances should use threshold punishment with temporary duration (forgiveness) or transparent booking clearinghouses.",
      "Grim Trigger succeeds because false alarms make competitors even more terrified of cheating.",
      "Monitoring noise has zero impact on repeated game equilibria under the Folk Theorem.",
      "Carriers should merge into a single monopoly to eliminate all pricing decisions.",
    ],
    correctIndex: 0,
    rationale:
      "Monitoring Noise and Recovery: In real-world business, observation is noisy (unobservable secret discounts vs macroeconomic demand shocks). Under Grim Trigger, a single false alarm permanently destroys cooperation forever. Sophisticated tacit alliances deploy forgiveness conventions, limited-period retaliations (Green & Porter style), or verified audit clearinghouses to avoid ruinous accidental wars.",
  },

  // =========================================================================
  // WEEK 7 (5 CASES): AUCTIONS I — CORE FORMATS & WINNER'S CURSE
  // =========================================================================
  {
    id: "q20",
    weekId: 7,
    weekTag: "Class 8: Auctions I — Vickrey Weak Dominance",
    difficulty: "foundation",
    title: "Second-Price Sealed-Bid (Vickrey) Truthful Bidding Dominance",
    scenario:
      "A logistics company participates in a second-price sealed-bid auction for an exclusive port operating permit. Internal NPV analysis values the permit at exactly $100,000. The CFO considers submitting a lower bid of $80,000 to 'be cautious', or an aggressive bid of $120,000 to 'ensure winning'.",
    question:
      "Why does bidding the exact valuation of $100,000 weakly dominate both $80,000 and $120,000 for any possible highest rival bid r?",
    hint: "Separate what your bid controls (whether you win) from what sets your payment (the rival's bid r), and check the two danger zones on the axis.",
    visual: {
      kind: "auction",
      title: "Vickrey Second-Price Payoff Regions vs. Highest Rival Bid (r)",
      caption: "True Valuation v = $100k",
      mode: "scale",
      axisLabel: "Highest Rival Bid r ($ thousands)",
      highlightBand: { from: 28, to: 52, label: "Underbid Loss Zone" },
      scalePoints: [
        { pos: 28, label: "$80k", sublabel: "Underbid", tone: "muted" },
        { pos: 52, label: "$100k", sublabel: "True v*", tone: "accent" },
        { pos: 76, label: "$120k", sublabel: "Overbid Risk", tone: "danger" },
      ],
      formulaNote: "Win if b > r; Pay = r (independent of b) ⇒ Truthful b* = v weakly dominates",
    },
    options: [
      "Bidding $100,000 never increases the payment when winning (since the winner pays the second-highest bid r), while underbidding to $80,000 risks losing profitable outcomes when 80,000 < r < 100,000, and overbidding to $120,000 risks winning at a loss when 100,000 < r < 120,000.",
      "Because bidding any amount other than your true valuation is strictly prohibited under Federal Reserve banking regulations.",
      "Because the winner of a second-price auction must pay the exact average of all submitted bids.",
      "Because underbidding guarantees that the second-highest bid will also decrease proportionally.",
    ],
    correctIndex: 0,
    rationale:
      "In a second-price sealed-bid auction, your bid determines whether you win, but NOT what you pay. If the highest rival bid r < $100,000, bidding $100,000 wins and pays r (surplus $100,000 - r > 0); underbidding to $80,000 either pays the exact same r or causes you to lose when 80k < r < 100k! If r > $100,000, bidding $100,000 loses cleanly and pays $0; overbidding to $120,000 risks winning when 100k < r < 120k and paying r > $100,000, yielding negative surplus. Truthful bidding b = v is a weakly dominant strategy.",
  },
  {
    id: "q21",
    weekId: 7,
    weekTag: "Class 8: Auctions I — First-Price Strategic Shading",
    difficulty: "applied",
    title: "First-Price Sealed-Bid Equilibrium Shading with n Symmetric Bidders",
    scenario:
      "In an infrastructure procurement auction using First-Price Sealed-Bid rules, 4 symmetric, risk-neutral construction firms bid for a municipal concession. Valuations are independently and uniformly distributed between $0 and $200 million. EnerCo's private valuation is $160 million.",
    question:
      "What is EnerCo's Bayesian Nash Equilibrium bid, and what strategic trade-off does this bid resolve?",
    hint: "Apply the symmetric uniform first-price shading rule b*(v) = [(n − 1) / n] · v with n = 4 bidders.",
    visual: {
      kind: "auction",
      title: "First-Price Equilibrium Shading (n = 4, v ~ U[0, $200M])",
      caption: "Balancing margin (v − b) vs. win probability",
      mode: "scale",
      axisLabel: "Bid Scale ($ Millions)",
      highlightBand: { from: 60, to: 80, label: "Optimal Shading ($40M Margin)" },
      scalePoints: [
        { pos: 5, label: "$0M", sublabel: "Min", tone: "muted" },
        { pos: 60, label: "$120M", sublabel: "Optimal b*", tone: "primary" },
        { pos: 80, label: "$160M", sublabel: "EnerCo v", tone: "accent" },
        { pos: 96, label: "$200M", sublabel: "V_max", tone: "muted" },
      ],
      formulaNote: "b*(v) = ((n − 1) / n) · v  ⇒  (3 / 4) × $160M = $120M",
    },
    options: [
      "Bid $120 million; it maximizes expected profit by balancing the probability of winning against the profit margin conditional on winning, following the symmetric equilibrium formula b*(v) = [(n-1)/n] · v = (3/4) · $160M.",
      "Bid $160 million; bidding your exact valuation is always optimal across all auction mechanisms.",
      "Bid $80 million; risk-neutral bidders always shade their bids by 50% regardless of the number of competitors.",
      "Bid $200 million; submitting the maximum possible domain valuation guarantees winning without additional cost.",
    ],
    correctIndex: 0,
    rationale:
      "In a first-price auction, the winner pays their own bid. Bidding the true value of $160M yields zero profit upon winning. Each firm faces a trade-off: shading lower increases margin (v - b) if they win, but reduces win probability P(win) = (b/V_max)^(n-1). For n symmetric risk-neutral bidders with uniform valuations on [0, V_max], the unique Bayesian Nash Equilibrium bidding strategy is b*(v) = [(n-1)/n] · v. For n = 4 and v = $160M: b* = (3/4) · $160M = $120 million.",
  },
  {
    id: "q22",
    weekId: 7,
    weekTag: "Class 8: Auctions I — Revenue Equivalence Theorem",
    difficulty: "applied",
    title: "Revenue Equivalence Benchmark & The Role of Risk Aversion",
    scenario:
      "A government treasury auctions $10 billion in debt securities. The economic advisory committee debates whether switching from a Second-Price mechanism (English/Vickrey) to a First-Price sealed-bid mechanism (Dutch/FPSB) will increase expected government revenue.",
    question:
      "Under the Revenue Equivalence Theorem, when do both formats yield the exact same expected revenue, and how does risk aversion change this conclusion?",
    hint: "Consider how a risk-averse bidder reacts when their own bid sets the price (First-Price) versus when truth-telling is already dominant (Second-Price).",
    visual: {
      kind: "auction",
      title: "Revenue Equivalence Benchmark vs. Risk Aversion",
      caption: "IPV, Symmetric Bidders, Efficient Allocation",
      mode: "compare",
      lanes: [
        {
          heading: "Second-Price / English",
          rule: "b*(v) = v (Unchanged)",
          detail: "Risk aversion does not alter truthful weak dominance.",
          arrow: "up",
        },
        {
          heading: "First-Price / Dutch",
          rule: "Risk-Averse Bidders Shade Less",
          detail: "Fear of losing pushes bids upward → higher seller revenue.",
          arrow: "sealed",
        },
      ],
      formulaNote: "Risk Neutral: E[R_FPSB] = E[R_SPSB]   |   Risk Averse: E[R_FPSB] > E[R_SPSB]",
    },
    options: [
      "Both formats yield identical expected revenue under risk neutrality, bidder symmetry, independent private values, and efficient allocation; however, if bidders are risk-averse, the First-Price auction yields strictly higher expected seller revenue.",
      "Both formats always yield identical revenue under all market conditions, including common values and risk aversion.",
      "Second-Price auctions always yield 50% more revenue than First-Price auctions because the second-highest bid is higher than shaded bids.",
      "First-Price auctions only yield revenue if there are fewer than three bidders.",
    ],
    correctIndex: 0,
    rationale:
      "The Revenue Equivalence Theorem (Vickrey 1961) establishes that under 4 strict assumptions (risk-neutral bidders, symmetric distribution of valuations, independent private values, and allocation to the highest-valuing bidder), all four canonical auction formats generate identical expected seller revenue. However, if bidders are risk-averse, they fear losing the auction more than paying a slightly higher price, causing them to shade less aggressively. Consequently, risk aversion makes First-Price auctions generate strictly higher expected revenue for the seller than Second-Price auctions.",
  },
  {
    id: "q23",
    weekId: 7,
    weekTag: "Class 8: Auctions I — Common Values & Winner's Curse",
    difficulty: "executive",
    title: "The Winner's Curse in Offshore Resource Extraction",
    scenario:
      "Five energy conglomerates bid for an offshore deepwater oil drilling block. The actual quantity and market value of oil in the block is identical for all bidders ($500 million), but each firm conducts independent seismic testing, resulting in noisy estimates: s1 = $580M, s2 = $530M, s3 = $490M, s4 = $460M, s5 = $420M.",
    question:
      "Why does naive bidding based on unconditional estimates lead to the Winner's Curse, and how must a rational bidder adjust?",
    hint: "Notice which bidder wins if everyone bids their raw seismic estimate—and what winning reveals about their estimation error.",
    visual: {
      kind: "auction",
      title: "Common-Value Seismic Signals vs. True Reserve Value",
      caption: "True Value V = $500M across 5 noisy signals",
      mode: "scale",
      axisLabel: "Seismic Valuation Estimates ($ Millions)",
      highlightBand: { from: 54, to: 88, label: "Overpayment Zone (+$80M)" },
      scalePoints: [
        { pos: 14, label: "$420M", sublabel: "s₅", tone: "muted" },
        { pos: 34, label: "$460M", sublabel: "s₄", tone: "muted" },
        { pos: 48, label: "$490M", sublabel: "s₃", tone: "muted" },
        { pos: 54, label: "$500M", sublabel: "True V", tone: "accent" },
        { pos: 68, label: "$530M", sublabel: "s₂", tone: "muted" },
        { pos: 88, label: "$580M", sublabel: "s₁ (Winner)", tone: "danger" },
      ],
      formulaNote: "Rational conditioning: E[V | s_i = max_j s_j] < E[V | s_i] ⇒ Shade downward",
    },
    options: [
      "Winning reveals that the winning bidder had the highest and most optimistic estimation error among all competitors; a rational bidder must condition their bid on the hypothesis of winning and shade their bid downward to account for adverse selection.",
      "The winner's curse occurs because oil extraction equipment loses all salvage value after drilling commences.",
      "A rational bidder should always bid double their signal to scare away competitors.",
      "The winner's curse only occurs if competitors form an illegal bid-rigging cartel.",
    ],
    correctIndex: 0,
    rationale:
      "In common-value auctions, the underlying asset has a shared true value, but private signals are noisy. If all bidders submit bids based on their unconditional estimate E[V|s_i], the bidder with the largest positive error (s1 = $580M) wins and pays a price exceeding true value ($500M), suffering immediate financial losses! A rational bidder recognizes that winning is informative: winning implies having received the highest signal among all competitors. Therefore, rational bidding requires conditioning on E[V | s_i = max_j s_j] < s_i and shading downward to avoid the Winner's Curse.",
  },
  {
    id: "q25",
    weekId: 7,
    weekTag: "Class 8: Auctions I — Open Formats",
    difficulty: "foundation",
    title: "English Ascending vs. Dutch Descending Clock Auctions",
    scenario:
      "An international art consignment house conducts two sales: Lot A is sold via an English open ascending auction, where the auctioneer raises the price continuously until only one bidder remains in the room. Lot B is sold via a Dutch open descending auction, where a clock displays a price starting very high and continuously ticks downward until a bidder hits the buzzer.",
    question:
      "In independent private-value settings, which sealed-bid mechanisms are strategically equivalent to the English ascending and Dutch descending auctions, respectively?",
    hint: "Ask two questions: (1) What price ends an English auction? (2) Does a Dutch clock reveal any rival bids before the winner stops it?",
    visual: {
      kind: "auction",
      title: "Strategic Equivalence of Open vs. Sealed Formats (IPV)",
      caption: "Independent Private Values benchmark",
      mode: "compare",
      lanes: [
        {
          heading: "Lot A · English Open Clock",
          rule: "Price rises until 2nd-highest exits",
          detail: "Winner pays ~2nd-highest valuation → matches Vickrey Second-Price.",
          arrow: "up",
        },
        {
          heading: "Lot B · Dutch Open Clock",
          rule: "First buzzer wins & pays clock price",
          detail: "Zero rival bids revealed prior to stop → matches First-Price Sealed-Bid.",
          arrow: "down",
        },
      ],
    },
    options: [
      "English resembles Second-Price (the winner pays the price where the second-highest bidder dropped out); Dutch is strategically equivalent to First-Price (the bidder decides when to stop the clock without observing others and pays that stopping price).",
      "English resembles First-Price; Dutch resembles Second-Price.",
      "Both open auction formats are strategically equivalent to pure lottery allocations.",
      "Neither open auction format bears any mathematical or strategic relationship to sealed-bid auctions.",
    ],
    correctIndex: 0,
    rationale:
      "Under independent private values, in an English auction each bidder stays active until the standing price reaches their valuation. The auction terminates the moment the second-highest bidder drops out, meaning the winner pays approximately the second-highest valuation (matching Second-Price). In a Dutch auction, zero information is revealed as the clock falls. Bidders face the exact same trade-off as in First-Price: waiting longer yields a cheaper purchase price but increases the probability that a rival buzzes first (strategically equivalent to First-Price).",
  },

  // =========================================================================
  // WEEK 8 (5 CASES): AUCTIONS II & MECHANISM DESIGN
  // =========================================================================
  {
    id: "q29",
    weekId: 8,
    weekTag: "Class 9: Mechanism Design — Collusion & Cartels",
    difficulty: "applied",
    title: "Cartel Breakdown: Open Ascending vs. Sealed-Bid First-Price",
    scenario:
      "A cartel of three engineering contractors secretly agrees to coordinate bids for a municipal highway tunnel contract worth $60 million. Under their internal agreement, Contractor A is designated to win at an agreed bid of $20 million, while Contractors B and C agree to submit complementary bids above $20 million.",
    question:
      "Why is this bidding cartel highly stable in an open ascending English auction, but susceptible to defection and collapse in a First-Price Sealed-Bid (FPSB) auction?",
    hint: "Compare how quickly Contractor A can detect and retaliate against a cheating partner in real time versus after sealed envelopes are opened.",
    visual: {
      kind: "auction",
      title: "Collusion Enforcement: Open vs. Sealed-Bid Rules",
      caption: "Designated winner A at $20M vs. $60M value",
      mode: "compare",
      lanes: [
        {
          heading: "Open Ascending (English)",
          rule: "Real-Time Detection & Retaliation",
          detail: "If B cheats above $20M, A immediately bids up to $60M, erasing B's profit.",
          arrow: "up",
        },
        {
          heading: "First-Price Sealed-Bid (FPSB)",
          rule: "Hidden Envelopes Break Trust",
          detail: "B can secretly submit $20.1M and steal the entire $60M contract before A can react.",
          arrow: "sealed",
        },
      ],
    },
    options: [
      "In an open ascending auction, any cheating is visible immediately in real time, enabling Contractor A to punish the cheater on the spot; in a sealed-bid auction, bids are confidential until opened, giving Contractors B and C an irresistible incentive to secretly submit $20.1 million and steal the entire contract.",
      "Open ascending auctions are legally monitored by antitrust regulators, whereas sealed-bid auctions allow secret price fixing.",
      "Sealed-bid auctions mathematically require all contractors to submit the exact same price, preventing any differences in bids.",
      "Contractor A possesses a legal monopoly that prevents any rival from submitting a bid in open ascending auctions.",
    ],
    correctIndex: 0,
    rationale:
      "In an open ascending auction, monitoring is perfect and instantaneous. If a cartel partner attempts to defect, the designated winner sees the bid rise in real time and can immediately retaliate by bidding up to valuation, destroying the defector's surplus. In contrast, First-Price Sealed-Bid (FPSB) auctions hide bids in sealed envelopes until the deadline. A cartel member faces overwhelming temptation to deviate: by bidding slightly above the cartel target, they steal the entire asset, and other members cannot retroactively alter their bids. Anticipating this temptation, cartel members defect preemptively, causing the cartel to collapse.",
  },
  {
    id: "q30",
    weekId: 8,
    weekTag: "Class 9: Mechanism Design — Optimal Reserve Prices",
    difficulty: "applied",
    title: "Myerson Optimal Reserve Price Derivation",
    scenario:
      "An enterprise hardware company auctions decommissioned high-performance computing clusters. Buyer private valuations are uniformly distributed between $0 and $100,000, and the company's internal residual scrap value for keeping an unsold cluster is $0.",
    question:
      "According to Myerson's optimal auction theory, what reserve price (r*) should the seller establish to maximize expected revenue, and why should it be strictly positive despite the risk of leaving units unsold?",
    hint: "Maximize expected revenue E[R(r)] = r · (1 − r / $100,000) by setting its derivative to zero.",
    visual: {
      kind: "curve",
      title: "Myerson Expected Seller Revenue vs. Reserve Price (r)",
      caption: "v ~ U[$0, $100k], seller scrap cost v₀ = $0",
      xAxisLabel: "Reserve Price r ($ thousands)",
      yAxisLabel: "Expected Revenue E[R(r)]",
      thresholdX: { x: 50, label: "r* = $50k" },
      series: [
        {
          label: "E[R(r)] = r · (1 − r / 100k)",
          points: [
            [0, 0],
            [15, 51],
            [30, 84],
            [50, 100],
            [70, 84],
            [85, 51],
            [100, 0],
          ],
          tone: "primary",
        },
      ],
      markers: [{ x: 50, y: 100, label: "Peak at r* = $50k", align: "left" }],
    },
    options: [
      "Establish a reserve price of $50,000; setting r* = V_max / 2 excludes low-paying buyers to extract higher surplus from high-valuing buyers, where the revenue uplift on successful sales outweighs the probability of non-sale.",
      "Establish a reserve price of $0; any positive reserve price reduces the probability of sale and is strictly irrational when the seller values the item at $0.",
      "Establish a reserve price of $100,000; the seller should only transact if a buyer pays the maximum conceivable valuation.",
      "The optimal reserve price must equal $100,000 divided by the number of bidders in the room.",
    ],
    correctIndex: 0,
    rationale:
      "Under Myerson's optimal auction design with risk-neutral buyers whose valuations are distributed uniformly on [0, V_max] and seller cost v_0 = 0, the seller's expected revenue is E[R(r)] = r · (1 - r/V_max). The first-order condition dE[R]/dr = 1 - 2r/V_max = 0 yields r* = V_max / 2 = $50,000. Even though setting a reserve price creates a positive probability of failing to sell, the higher clearing price extracted on sold units strictly maximizes the seller's expected profit.",
  },
  {
    id: "q31",
    weekId: 8,
    weekTag: "Class 9: Mechanism Design — Search Ad Auctions (GSP)",
    difficulty: "executive",
    title: "Why Truthful Bidding Fails in Generalized Second Price (GSP)",
    scenario:
      "In an online search advertising market, two sponsored positions are auctioned via Generalized Second Price (GSP). Position 1 generates 200 clicks/hour and Position 2 generates 120 clicks/hour. Advertiser A values clicks at $10, Advertiser B bids $8, and Advertiser C bids $4. If A bids truthfully ($10), A wins Position 1 and pays B's bid ($8/click), earning (200) · ($10 - $8) = $400/hour.",
    question:
      "What happens if Advertiser A strategically shades its bid down to $7 per click (below B's $8 bid), and what does this prove about GSP auctions?",
    hint: "Compute Advertiser A's new position, new price per click (the next bid below A), and hourly profit: Clicks × ($10 − Price).",
    visual: {
      kind: "auction",
      title: "GSP Multi-Slot Search Auction: Truthful vs. Shaded Bid",
      caption: "Advertiser A valuation = $10/click (B bids $8, C bids $4)",
      mode: "compare",
      lanes: [
        {
          heading: "Position 1 (200 clicks/hr)",
          rule: "Bid $10 → Pay B's $8/click",
          detail: "Margin = $2/click × 200 = $400/hr profit.",
          arrow: "up",
        },
        {
          heading: "Position 2 (120 clicks/hr)",
          rule: "Shade to $7 → Pay C's $4/click",
          detail: "Margin = $6/click × 120 = $720/hr profit (+80%!).",
          arrow: "down",
        },
      ],
      formulaNote: "Profit(Pos 2) = $720/hr > Profit(Pos 1) = $400/hr ⇒ Truthful b = v is NOT dominant",
    },
    options: [
      "Advertiser A drops to Position 2 and pays C's bid ($4/click), earning (120) · ($10 - $4) = $720/hour; this proves that truthful bidding (b = v) is NOT a dominant strategy in GSP multi-slot auctions.",
      "Advertiser A is completely disqualified from the advertising network for submitting a bid below its valuation.",
      "Advertiser A's hourly profit drops to zero because Position 2 never converts search traffic into sales.",
      "Advertiser A pays $7 per click for Position 1, proving that GSP is identical to a first-price auction.",
    ],
    correctIndex: 0,
    rationale:
      "In single-item Vickrey auctions, bidding your exact valuation is weakly dominant. But in Generalized Second Price (GSP) position auctions, slots have varying click volumes. When the price gap between Position 1 and Position 2 is large, an advertiser can earn substantially higher total profit by conceding the top position and capturing Position 2 at a deeply discounted price ($720/hr vs. $400/hr). Because bidders have profitable unilateral deviations away from truthful bidding, truthful revelation is not a dominant strategy in GSP.",
  },
  {
    id: "q32",
    weekId: 8,
    weekTag: "Class 9: Mechanism Design — Common Values & Linkage",
    difficulty: "executive",
    title: "The Milgrom-Weber Linkage Principle & The Winner's Curse",
    scenario:
      "A government energy bureau auctions deepwater oil exploration leases. The total volume of oil is identical for all bidders (a common value), but each oil company conducts separate geological seismic tests, obtaining imperfect private signals with measurement noise.",
    question:
      "Why does an open ascending (English) auction format yield higher expected revenue for the government than a sealed-bid auction in this common-value environment?",
    hint: "Think about what remaining bidders learn as competitors drop out publicly during an ascending auction—and how that affects Winner's Curse shading.",
    visual: {
      kind: "auction",
      title: "Milgrom–Weber Linkage Principle (Affiliated Common Values)",
      caption: "Public dropout prices reveal rival signals in real time",
      mode: "scale",
      axisLabel: "Standing Ascending Price → Information Released as Rivals Exit",
      highlightBand: { from: 46, to: 82, label: "Reduced Winner's Curse Shading" },
      scalePoints: [
        { pos: 18, label: "Exit 1", sublabel: "Low Signal", tone: "muted" },
        { pos: 46, label: "Exit 2", sublabel: "Mid Signal", tone: "primary" },
        { pos: 82, label: "Winning Bid", sublabel: "Higher E[Rev]", tone: "accent" },
      ],
      formulaNote: "Common Values Revenue Ranking: E[R_English] ≥ E[R_Second-Price] ≥ E[R_First-Price]",
    },
    options: [
      "In an open ascending auction, observing rivals drop out provides credible public information about their signals, mitigating the Winner's Curse and allowing remaining bidders to bid more aggressively with reduced adverse selection.",
      "Open ascending auctions force all oil companies to merge into a single entity before submitting bids.",
      "Sealed-bid auctions legally allow bidders to withdraw their bids after inspecting competitors' test results.",
      "Because the law of large numbers guarantees that oil reserves increase in value whenever an auction is held in person.",
    ],
    correctIndex: 0,
    rationale:
      "Under the Milgrom-Weber Linkage Principle, in common-value auctions with affiliated private signals, open formats dynamically reveal information about rivals' signals through their dropout prices. When bidders see respected competitors remaining active, they update their posterior belief about the asset's true value upward, reducing the fear of the Winner's Curse. Because bidders need not shade as severely for adverse selection, open ascending auctions systematically generate higher expected revenue for the seller than sealed-bid formats.",
  },
  {
    id: "q33",
    weekId: 8,
    weekTag: "Class 9: Mechanism Design — Spectrum & Exposure Risk",
    difficulty: "foundation",
    title: "Combinatorial Complements & Simultaneous Multi-Round Ascending (SMRA)",
    scenario:
      "A telecommunications regulator plans to auction 5G spectrum licenses for Metropolis North and Metropolis South. Operating both regions together creates seamless nationwide coverage worth $500 million to Telecom Alpha, but winning only one region yields isolated infrastructure worth only $150 million.",
    question:
      "Why do sequential independent auctions create severe 'exposure risk' for Telecom Alpha, and how does the Simultaneous Multi-Round Ascending (SMRA) design solve this problem?",
    hint: "Compare the standalone value of one license ($150M) to half the bundle value ($250M) if Telecom Alpha wins North first and then loses South.",
    visual: {
      kind: "auction",
      title: "Super-Additive Spectrum Value & Exposure Risk",
      caption: "V(North + South) = $500M > $150M + $150M",
      mode: "compare",
      lanes: [
        {
          heading: "Sequential Single-Item Auctions",
          rule: "High Exposure Risk",
          detail: "Bidding $240M to win North risks being outbid on South → stranded $150M asset (−$90M loss).",
          arrow: "down",
        },
        {
          heading: "SMRA Parallel Rounds",
          rule: "All Licenses Open Simultaneously",
          detail: "Price discovery across North & South lets carriers assemble or exit packages cleanly.",
          arrow: "up",
        },
      ],
    },
    options: [
      "Sequential auctions risk an operator winning Metropolis North at a high price only to be outbid on Metropolis South, leaving it with stranded capital; SMRA auctions all licenses in parallel across multiple rounds, allowing operators to back out or adjust package bids as prices evolve.",
      "Sequential auctions prevent telecommunication towers from transmitting electromagnetic waves across city borders.",
      "SMRA guarantees that every participating carrier wins an identical spectrum band at zero cost.",
      "Exposure risk refers to weather-related physical antenna damage during the auction proceedings.",
    ],
    correctIndex: 0,
    rationale:
      "When goods exhibit strong complementarities (super-additivity), auctioning them sequentially exposes bidders to 'exposure risk'—committing high capital to win the first piece without knowing whether they can secure the complementary piece at an affordable price. The Simultaneous Multi-Round Ascending (SMRA) auction, pioneered by Milgrom, Wilson, and McAfee for the FCC, solves this by keeping all regional licenses open for bidding simultaneously round-by-round, supported by activity rules that allow carriers to assemble contiguous regional packages without getting trapped.",
  },

  // =========================================================================
  // WEEK 9 (5 CASES): BILATERAL BARGAINING & DEAL STRUCTURING
  // =========================================================================
  {
    id: "q34",
    weekId: 9,
    weekTag: "Class 10: Bargaining — Nash Bargaining Solution",
    difficulty: "foundation",
    title: "Disagreement Points and Surplus Division",
    scenario:
      "Two technology companies can generate $100M of economic surplus if they agree to form a joint venture (F = $100M). If negotiations collapse, Company 1 can deploy its team on an internal project worth $20M (d₁ = $20M), while Company 2 has a fallback project worth $10M (d₂ = $10M).",
    question:
      "Assuming both companies possess equal bargaining power (α = 0.5), what is the equilibrium surplus division under the symmetric Nash Bargaining Solution, and what happens if Company 1 improves its fallback project value to $30M?",
    hint: "Give each party its disagreement payoff dᵢ first, then split the remaining net surplus [F − (d₁ + d₂)] 50–50.",
    visual: {
      kind: "bargaining",
      title: "Symmetric Nash Bargaining Surplus Split (F = $100M)",
      caption: "Baseline: d₁ = $20M, d₂ = $10M → Net Surplus = $70M",
      totalLabel: "Total Joint Value F = $100M",
      segments: [
        { label: "d₁ (Co. 1 BATNA)", valueLabel: "$20M", pct: 20, tone: "primary" },
        { label: "50% Net Split (Co. 1)", valueLabel: "+$35M", pct: 35, tone: "accent" },
        { label: "50% Net Split (Co. 2)", valueLabel: "+$35M", pct: 35, tone: "neutral" },
        { label: "d₂ (Co. 2 BATNA)", valueLabel: "$10M", pct: 10, tone: "secondary" },
      ],
      formulaNote: "xᵢ* = dᵢ + 0.5 · (F − d₁ − d₂)  ⇒  Raising d₁ by +$10M shifts +$5M to Co. 1",
    },
    options: [
      "Originally, Company 1 gets $55M and Company 2 gets $45M; when d₁ increases to $30M, Company 1 gets $60M and Company 2 gets $40M, transferring $5M directly from Company 2 to Company 1.",
      "Both companies always split the $100M total surplus 50-50 ($50M each) because outside options are irrelevant once talks commence.",
      "Company 1 gets $20M and Company 2 gets $10M, with the remaining $70M forfeited as legal fees.",
      "Company 1 gets $70M and Company 2 gets $30M because Company 1 has twice the fallback payoff of Company 2.",
    ],
    correctIndex: 0,
    rationale:
      "The symmetric Nash Bargaining Solution guarantees each party their disagreement payoff (d_i) and divides the net surplus [F - (d₁ + d₂)] equally 50-50. Initially, net surplus is $100M - ($20M + $10M) = $70M ($35M each), giving Company 1 $20M + $35M = $55M and Company 2 $10M + $35M = $45M. When Company 1 improves its BATNA to d₁ = $30M, net surplus becomes $100M - ($30M + $10M) = $60M ($30M each). Company 1 now gets $30M + $30M = $60M, and Company 2 gets $10M + $30M = $40M. Improving your outside option transfers value dollar-for-dollar from your counterpart's baseline while preserving your equal share of the remaining net gains.",
  },
  {
    id: "q35",
    weekId: 9,
    weekTag: "Class 10: Bargaining — Finite Alternating Offers",
    difficulty: "applied",
    title: "Two-Round Bargaining & Backward Induction",
    scenario:
      "A seller and a buyer negotiate over a $100M cooperative surplus across at most two rounds with a per-round discount factor of δ = 0.80. In Round 1, Player 1 (seller) proposes a division. If Player 2 (buyer) rejects, Player 2 makes a final take-it-or-leave-it proposal in Round 2. If rejected in Round 2, both receive $0.",
    question:
      "Using backward induction, what proposal will Player 1 make in Round 1, will Player 2 accept, and what are the resulting payoffs?",
    hint: "Start at Round 2: Player 2 can claim the full $100M. What is that $100M worth today in Round 1 after discounting by δ = 0.80?",
    visual: {
      kind: "tree",
      title: "Two-Round Alternating Offer Rollback (δ = 0.80)",
      caption: "Pie shrinks to $80M PV if delayed to Round 2",
      rootPlayer: "P1 Offers",
      p1Label: "Player 1",
      p2Label: "Player 2",
      branches: [
        {
          action: "Offer (x₁, x₂)",
          nextPlayer: "P2 Responds",
          children: [
            { action: "Accept (t=1)", payoff: ["x₁", "x₂"] },
            { action: "Reject → R2 Ultimatum", payoff: ["$0M", "$80M PV"] },
          ],
        },
        {
          action: "No Deal",
          payoff: ["$0M", "$0M"],
        },
      ],
    },
    options: [
      "Player 1 offers Player 2 $80M and keeps $20M in Round 1; Player 2 accepts immediately because $80M today matches the present value of waiting for Round 2 ($100M × 0.80).",
      "Player 1 offers Player 2 $0 and keeps $100M; Player 2 accepts because any positive amount is better than zero.",
      "Player 1 offers $50M and keeps $50M, but Player 2 rejects to capture the entire pie in Round 2.",
      "Negotiations always break down in Round 1 and reach Round 2, where both receive $0 due to discounting.",
    ],
    correctIndex: 0,
    rationale:
      "We solve by backward induction: In Round 2 (the terminal round), Player 2 holds all proposal power and would demand the full $100M, leaving Player 1 with $0. From the perspective of Round 1, that Round 2 payoff of $100M is worth δ × $100M = 0.80 × $100M = $80M to Player 2. Therefore, in Round 1, Player 1 must offer Player 2 at least $80M to induce acceptance. Player 1 keeps the remaining $100M - $80M = $20M. In subgame perfect equilibrium, Player 2 accepts immediately in Round 1 without delay.",
  },
  {
    id: "q36",
    weekId: 9,
    weekTag: "Class 10: Bargaining — Rubinstein Infinite Horizon",
    difficulty: "applied",
    title: "Asymmetric Patience & Cash Runway Leverage",
    scenario:
      "A fintech startup with only 3 months of cash runway (discount factor δ₁ = 0.50) negotiates a strategic equity partnership generating $100M of joint economic value with a well-capitalized commercial bank (discount factor δ₂ = 0.95). Negotiations follow infinite-horizon alternating offers, with the startup making the first offer.",
    question:
      "Under the unique stationary subgame perfect equilibrium formula x₁* = (1 - δ₂) / (1 - δ₁ · δ₂), what share does the startup capture, and what is the strategic lesson?",
    hint: "Plug δ₁ = 0.50 and δ₂ = 0.95 directly into (1 − δ₂) / (1 − δ₁δ₂), noting how tiny the numerator (1 − 0.95) is.",
    visual: {
      kind: "bargaining",
      title: "Rubinstein Asymmetric Patience Split ($100M Joint Value)",
      caption: "Startup δ₁ = 0.50 vs. Bank δ₂ = 0.95",
      totalLabel: "Joint Surplus = $100M",
      segments: [
        { label: "Startup (First Mover, δ₁=0.50)", valueLabel: "9.5%", pct: 10, tone: "primary" },
        { label: "Commercial Bank (Patient, δ₂=0.95)", valueLabel: "90.5%", pct: 90, tone: "secondary" },
      ],
      formulaNote: "x₁* = (1 − 0.95) / (1 − 0.50 × 0.95) = 0.05 / 0.525 ≈ 9.52%",
    },
    options: [
      "The startup captures approximately 9.52% ($9.52M), while the bank captures 90.48% ($90.48M); extreme impatience severely erodes bargaining power because the cost of delayed counteroffers is asymmetric.",
      "The startup captures 50% ($50M) and the bank captures 50% ($50M) because the first proposer always neutralizes impatience.",
      "The startup captures 95% ($95M) because making the first proposal guarantees capturing the counterpart's discount factor.",
      "Negotiations continue forever with neither party ever reaching an agreement.",
    ],
    correctIndex: 0,
    rationale:
      "Under Rubinstein's infinite-horizon alternating offers model, the first proposer's equilibrium share is x₁* = (1 - δ₂) / (1 - δ₁ · δ₂). Substituting δ₁ = 0.50 and δ₂ = 0.95 gives: x₁* = (1 - 0.95) / [1 - (0.50 × 0.95)] = 0.05 / (1 - 0.475) = 0.05 / 0.525 ≈ 0.0952 (9.52%). Despite having the first-mover advantage, the startup's tight cash runway makes delay far more painful for the startup than for the bank. The bank can credibly reject low offers knowing the startup cannot endure extended talks, extracting over 90% of the joint surplus.",
  },
  {
    id: "q37",
    weekId: 9,
    weekTag: "Class 10: Bargaining — Frictionless Limit & First-Mover Advantage",
    difficulty: "executive",
    title: "Rubinstein Convergence to the Nash 50-50 Split",
    scenario:
      "In an alternating-offers bargaining game where both players share identical discount factors (δ₁ = δ₂ = δ), the first proposer's equilibrium share is x₁* = 1 / (1 + δ) and the responder's share is x₂* = δ / (1 + δ).",
    question:
      "What happens to the first-mover advantage and the surplus division as the time delay between successive offer rounds shrinks to zero (δ → 1)?",
    hint: "Evaluate both limits 1 / (1 + δ) and δ / (1 + δ) as δ approaches 1.",
    visual: {
      kind: "curve",
      title: "Rubinstein Equilibrium Shares as Discount Factor δ → 1",
      caption: "First-mover edge disappears in the frictionless limit",
      xAxisLabel: "Common Discount Factor (δ)",
      yAxisLabel: "Equilibrium Surplus Share (%)",
      thresholdY: { y: 50, label: "50-50 Nash Limit" },
      series: [
        {
          label: "Proposer Share x₁* = 1/(1+δ)",
          points: [
            [0, 100],
            [25, 80],
            [50, 66.7],
            [80, 55.6],
            [100, 50],
          ],
          tone: "primary",
        },
        {
          label: "Responder Share x₂* = δ/(1+δ)",
          points: [
            [0, 0],
            [25, 20],
            [50, 33.3],
            [80, 44.4],
            [100, 50],
          ],
          tone: "accent",
        },
      ],
      markers: [{ x: 100, y: 50, label: "(50%, 50%)", align: "right" }],
    },
    options: [
      "The first-mover advantage vanishes and both players' shares converge exactly to 50-50 (x₁* → 0.5, x₂* → 0.5), proving that Nash's axiomatic 50-50 division is the non-cooperative limit of frictionless bargaining.",
      "The first proposer captures 100% of the surplus because infinite offers eliminate the responder's counteroffer capability.",
      "Both players receive zero because frictionless bargaining triggers an infinite loop of instantaneous rejections.",
      "The responder captures 100% of the surplus because late movers always dominate early movers in dynamic games.",
    ],
    correctIndex: 0,
    rationale:
      "For any δ < 1, the first proposer enjoys a structural advantage: x₁* = 1 / (1 + δ) > δ / (1 + δ) = x₂*. For example, when δ = 0.8, x₁* = 55.6% and x₂* = 44.4%. However, as the interval between rounds becomes infinitesimally small, δ approaches 1: lim_{δ→1} 1 / (1 + δ) = 1/2 = 50%, and lim_{δ→1} δ / (1 + δ) = 1/2 = 50%. Ariel Rubinstein's 1982 theorem micro-founded Nash's 1950 axiomatic 50-50 split by demonstrating that it is the precise subgame perfect equilibrium of an infinite-horizon game with frictionless alternating offers.",
  },
  {
    id: "q38",
    weekId: 9,
    weekTag: "Class 10: Bargaining — Package Deals & Deal Structuring",
    difficulty: "foundation",
    title: "Expanding the Pie: Single-Issue vs Multi-Attribute Bundling",
    scenario:
      "An enterprise SaaS vendor and a prospective retail client are deadlocked over subscription price. The vendor's reservation price is $40k/yr and the client's budget ceiling is $35k/yr, creating a negative surplus (RP_S > RP_B) and an empty Zone of Possible Agreement (ZOPA). However, the client values 24/7 dedicated engineering support at $15k/yr (which costs the vendor only $3k/yr to provide), and the vendor values an upfront 3-year commitment at $12k/yr (which costs the client only $2k/yr in liquidity).",
    question: "How does bundling these non-price deal terms transform the negotiation?",
    hint: "Compute the net value created by each asymmetric trade: (+$15k − $3k) for support and (+$12k − $2k) for the 3-year lock-in.",
    visual: {
      kind: "bargaining",
      title: "Creating Positive ZOPA via Multi-Attribute Value Trades",
      caption: "Initial price gap −$5k → Net bundle surplus +$17k",
      totalLabel: "+$22k Value Created",
      segments: [
        { label: "Initial Price Gap", valueLabel: "−$5k", pct: 23, tone: "secondary" },
        { label: "24/7 Support Trade", valueLabel: "+$12k Net", pct: 42, tone: "primary" },
        { label: "3-Yr Commitment Trade", valueLabel: "+$10k Net", pct: 35, tone: "accent" },
      ],
      rounds: [
        { label: "Price-Only ZOPA", value: "−$5k (Empty)" },
        { label: "Bundled Gains", value: "+$22k Created" },
        { label: "New Positive ZOPA", value: "+$17k Surplus" },
      ],
    },
    options: [
      "It expands the total cooperative surplus by trading asymmetric valuations (giving high-value, low-cost concessions to each side), creating a positive ZOPA where a mutually beneficial agreement exists.",
      "It violates antitrust laws by forcing multiple commercial products into a single contract.",
      "It guarantees that both parties will lose money because multi-issue contracts increase administrative complexity.",
      "It forces the client to pay the vendor's original $40k/yr price without receiving any additional value.",
    ],
    correctIndex: 0,
    rationale:
      "Bargaining over price alone treats the surplus pie as fixed, locking parties in zero-sum battles where agreement is impossible when reservation prices do not overlap. By introducing multi-attribute terms where the parties' relative valuations differ—trading dedicated support (valued at $15k by client, costing $3k to vendor = +$12k net value) and a 3-year commitment (valued at $12k by vendor, costing $2k to client = +$10k net value)—the total pie expands by $22k. This converts a previously negative ZOPA into a strongly positive surplus region where both parties gain substantially.",
  },

  // =========================================================================
  // WEEK 10 (5 CASES): ASYMMETRIC INFORMATION, SIGNALING & SCREENING
  // =========================================================================
  {
    id: "q39",
    weekId: 10,
    weekTag: "Class 11: Asymmetric Info — Market Unraveling",
    difficulty: "foundation",
    title: "The Used Smartphone Market & Adverse Selection Exit",
    scenario:
      "In an unverified secondary smartphone market, 50% of devices are High Quality (worth HK$10,000 to buyers) and 50% are Low Quality 'lemons' (worth HK$2,000 to buyers). Buyers cannot tell quality prior to purchase. High-quality sellers will not part with their phones for less than HK$7,500, whereas low-quality sellers accept any offer above HK$1,500.",
    question:
      "If buyers initially calculate expected value at HK$6,000 and offer HK$6,000, what happens to market participation and the final equilibrium price?",
    hint: "Compare the HK$6,000 offer to each seller type's reservation floor (HK$7,500 vs. HK$1,500) to see who stays in the market.",
    visual: {
      kind: "signaling",
      title: "Akerlof Lemons Unraveling at Offer P = HK$6,000",
      caption: "Initial 50/50 expected value = HK$6,000",
      originLabel: "Nature assigns unobservable device quality before purchase:",
      types: [
        {
          name: "High-Quality Phone",
          share: "50% · Buyer Value $10k",
          actionLabel: "Seller Floor: HK$7,500 > $6,000",
          outcome: "EXITS MARKET",
          tone: "emerald",
        },
        {
          name: "Low-Quality Lemon",
          share: "50% · Buyer Value $2k",
          actionLabel: "Seller Floor: HK$1,500 < $6,000",
          outcome: "REMAINS → Pool becomes 100% Lemons",
          tone: "amber",
        },
      ],
      verdictNote: "Rational buyers update belief to 100% lemons ⇒ Equilibrium price collapses to HK$2,000",
    },
    options: [
      "High-quality sellers exit the market because HK$6,000 is below their HK$7,500 reservation price; rational buyers recognize only lemons remain and revise their willingness to pay down to HK$2,000.",
      "Half of all high-quality sellers and half of all low-quality sellers continue trading peacefully at HK$6,000 forever.",
      "Low-quality sellers exit the market first because they earn insufficient profit margin at HK$6,000.",
      "Buyers raise their offer to HK$10,000 so that every seller is guaranteed a positive surplus.",
    ],
    correctIndex: 0,
    rationale:
      "Price affects participation, and participation alters the underlying pool quality. At an offer of HK$6,000 (the 50–50 expected value), high-quality sellers walk away (HK$6,000 < HK$7,500). Only low-quality sellers remain willing to sell. Rational buyers anticipate this exit, update their belief to 100% lemons, and drop their price ceiling to HK$2,000. Treating the initial 50–50 expected quality as fixed after sellers exit is a classic analytical fallacy.",
  },
  {
    id: "q40",
    weekId: 10,
    weekTag: "Class 11: Asymmetric Info — Diagnosis Timing",
    difficulty: "foundation",
    title: "Distinguishing Adverse Selection from Moral Hazard",
    scenario:
      "A commercial bank experiences surging loan defaults across its small-business portfolio. The Chief Risk Officer investigates two suspected drivers: (1) high-risk borrowers disproportionately applied for the bank's low-documentation loan product, and (2) some formerly prudent borrowers diverted cash into speculative crypto trading immediately after receiving the funds.",
    question:
      "How should the bank classify these two distinct informational problems, and which remedy matches each?",
    hint: "Diagnose using the contract signing date: hidden characteristics BEFORE signing vs. hidden behavior AFTER funding.",
    visual: {
      kind: "signaling",
      title: "Information Timing Diagnostic: Pre- vs. Post-Contract",
      caption: "Match remedy to timing of hidden information",
      originLabel: "Contract Signing & Disbursement Boundary:",
      types: [
        {
          name: "Driver 1 · Pre-Contract",
          share: "Hidden Type",
          actionLabel: "Risky applicants self-select into low-doc loans",
          outcome: "Adverse Selection → Screening / Collateral",
          tone: "primary",
        },
        {
          name: "Driver 2 · Post-Contract",
          share: "Hidden Action",
          actionLabel: "Borrowers divert funds into speculative assets",
          outcome: "Moral Hazard → Covenants / Staged Tranches",
          tone: "rose",
        },
      ],
    },
    options: [
      "Driver 1 is Adverse Selection (hidden type before the loan is signed -> remedy via screening menus or collateral); Driver 2 is Moral Hazard (hidden action after the loan is funded -> remedy via covenant monitoring or staged disbursements).",
      "Both drivers are identical forms of Moral Hazard because both involve borrowers losing bank money.",
      "Driver 1 is Moral Hazard because applying for a loan is an action; Driver 2 is Adverse Selection because trading crypto reveals a fixed personality trait.",
      "Neither problem involves asymmetric information as long as interest rates are public.",
    ],
    correctIndex: 0,
    rationale:
      "Always classify asymmetric information by timing relative to the agreement. Hidden type or quality BEFORE contracting (risky borrowers selecting into an unsecured loan) is Adverse Selection, addressed via screening, signalling, or certification. Hidden action or reckless behavior AFTER contracting (diverting funds post-disbursement) is Moral Hazard, addressed via input monitoring, covenants, output incentives, or risk sharing.",
  },
  {
    id: "q41",
    weekId: 10,
    weekTag: "Class 11: Asymmetric Info — Separating Signalling",
    difficulty: "applied",
    title: "When Is a Quality Signal Truly Credible?",
    scenario:
      "A smartphone manufacturer wants to convince skeptical consumers that its new flagship model has a low 5% hardware failure rate (worth HK$6,000) rather than the legacy 40% failure rate of inferior rivals (worth HK$2,500). Management considers either spending HK$3M on celebrity billboards or offering a binding HK$4,000 free replacement warranty.",
    question:
      "Which conditions define a separating equilibrium where signal s credibly distinguishes High types (H) from Low types (L) over no-signal (n)?",
    hint: "Calculate the expected per-unit warranty cost for the 5%-defect firm versus the 40%-defect firm (single-crossing condition).",
    visual: {
      kind: "signaling",
      title: "Spence Separating Warranty Cost Wedge (HK$4,000 Replacement)",
      caption: "Single-crossing differential cost enables separation",
      originLabel: "Expected warranty fulfillment cost per phone sold:",
      types: [
        {
          name: "High Quality (5% Defect)",
          share: "Buyer Value HK$6,000",
          actionLabel: "Warranty Cost: 5% × $4,000 = HK$200/unit",
          outcome: "Adopts Signal: U_H(s) ≥ U_H(n)",
          tone: "emerald",
        },
        {
          name: "Low Quality (40% Defect)",
          share: "Buyer Value HK$2,500",
          actionLabel: "Warranty Cost: 40% × $4,000 = HK$1,600/unit",
          outcome: "Cannot Mimic: U_L(n) ≥ U_L(s)",
          tone: "rose",
        },
      ],
      verdictNote: "Separating requires BOTH incentive constraints: High adopts AND Low abstains",
    },
    options: [
      "Both incentive constraints must hold: U_H(s) ≥ U_H(n) so the High type adopts the signal, AND U_L(n) ≥ U_L(s) so the Low type finds imitating the signal strictly unprofitable.",
      "Any expensive action—including generic advertising—automatically proves high quality even if low-quality firms can afford the exact same expenditure.",
      "Only U_H(s) ≥ U_H(n) matters; whether a Low type wants to copy the signal does not affect market beliefs.",
      "Low types must strictly prefer the signal (U_L(s) > U_L(n)) so that everyone pools on the same warranty.",
    ],
    correctIndex: 0,
    rationale:
      "If both High and Low types adopt the same action (like generic advertising that costs the same regardless of defect rate), the outcome is a Pooling Equilibrium that reveals zero information. Separation requires differential costs: the replacement warranty costs the High type only 0.05 × HK$4,000 = HK$200 per unit (preserving profit, U_H(s) ≥ U_H(n)), while costing the Low type 0.40 × HK$4,000 = HK$1,600 per unit, making imitation unprofitable (U_L(n) ≥ U_L(s)).",
  },
  {
    id: "q42",
    weekId: 10,
    weekTag: "Class 11: Asymmetric Info — Screening Menus & Confounders",
    difficulty: "applied",
    title: "Loan Contract Menus & Asset-Poor Exclusion",
    scenario:
      "To screen unseen borrower risk, a lender designs a two-option menu: Contract A offers a low 4% interest rate but requires 80% pledged physical collateral; Contract B charges a higher 11% interest rate with only 10% collateral required. Safe founders have a low default probability and keep their collateral, whereas risky founders face high default probability and fear losing pledged assets.",
    question:
      "What strategic risk must the lender audit when deploying high-collateral screening menus?",
    hint: "Consider a safe, high-potential entrepreneur who simply does not own enough real estate to pledge 80% collateral.",
    visual: {
      kind: "signaling",
      title: "Uninformed Lender Screening Menu & Wealth Constraint",
      caption: "Self-selection assumes borrowers can post collateral",
      originLabel: "Two-Contract Credit Screening Menu:",
      types: [
        {
          name: "Contract A · Low Rate",
          share: "4% APR · 80% Collateral",
          actionLabel: "Targeted at Safe Borrowers",
          outcome: "Asset-poor safe founders are locked out",
          tone: "primary",
        },
        {
          name: "Contract B · High Rate",
          share: "11% APR · 10% Collateral",
          actionLabel: "Targeted at Risky Borrowers",
          outcome: "Wealth-constrained good founders forced here",
          tone: "amber",
        },
      ],
    },
    options: [
      "High collateral requirements can unintentionally exclude creditworthy borrowers who lack pledgeable personal wealth ('asset-poor good borrowers'), distorting participation even when they have strong projects.",
      "Safe borrowers will always pick the 11% interest rate contract simply to avoid paperwork.",
      "Collateral menus eliminate all moral hazard automatically after the loan is funded.",
      "Lenders earn higher profit whenever borrowers default and forfeit low-value collateral.",
    ],
    correctIndex: 0,
    rationale:
      "Under Screening, the uninformed lender designs Contract A (low rate, high collateral) and Contract B (high rate, low collateral) so types self-select cleanly if U_safe(A) ≥ U_safe(B) and U_risky(B) ≥ U_risky(A). However, a critical unintended consequence arises when liquidity or wealth constraints bind: genuinely safe, high-potential entrepreneurs without substantial existing assets fail the collateral threshold and are excluded or forced into expensive contracts.",
  },
  {
    id: "q43",
    weekId: 10,
    weekTag: "Class 11: Asymmetric Info — Unintended Consequences",
    difficulty: "executive",
    title: "Why Remedies Create Secondary Distortions",
    scenario:
      "An electronics retailer introduces an unconditional '2-Year No-Questions-Asked Free Replacement Guarantee' to solve buyer distrust over hidden manufacturing defects. Product sales surge, yet warranty claim rates spike unexpectedly—especially for cracked displays and liquid spills—far exceeding factory engineering defect logs.",
    question:
      "What classic mechanism-design dynamic explains this claim surge, and how should management redesign the policy?",
    hint: "Notice how removing 100% of replacement cost changes the customer's post-purchase care behavior.",
    visual: {
      kind: "signaling",
      title: "Second-Order Shift: Curing Adverse Selection Triggers Moral Hazard",
      caption: "Unconditional replacement eliminates buyer care",
      originLabel: "Incentive impact of 100% No-Questions-Asked Warranty:",
      types: [
        {
          name: "Ex-Ante Effect (Solved)",
          share: "Before Purchase",
          actionLabel: "Signals low factory defect rate",
          outcome: "Cures Adverse Selection → Sales Surge",
          tone: "emerald",
        },
        {
          name: "Ex-Post Effect (Created)",
          share: "After Purchase",
          actionLabel: "Zero buyer cost for drops & spills",
          outcome: "Buyer Moral Hazard → Add Deductible/Exclusions",
          tone: "rose",
        },
      ],
    },
    options: [
      "The generous warranty solved ex-ante Adverse Selection but triggered ex-post Buyer Moral Hazard (consumer carelessness and claim abuse); management should add physical-abuse exclusions or modest co-pays/deductibles.",
      "Buyers became smarter about factory failure rates after purchasing the phone.",
      "Offering a warranty causes manufacturing tolerances on the assembly line to degrade mechanically.",
      "The warranty created a pooling equilibrium because competitors reduced their interest rates.",
    ],
    correctIndex: 0,
    rationale:
      "Information remedies change incentives both before and after contracting. While an unconditional replacement guarantee credibly signals factory quality (curing Adverse Selection), shifting 100% of breakage cost onto the manufacturer eliminates the customer's incentive to buy a protective case or handle the device carefully (Ex-Post Buyer Moral Hazard). Smart contracts preserve separating power over genuine manufacturing defects while using exclusions or modest deductibles to restore buyer care.",
  },

  // =========================================================================
  // WEEK 11 (5 CASES): COURSE SYNTHESIS & EXECUTIVE INTEGRATION
  // =========================================================================
  {
    id: "q44",
    weekId: 11,
    weekTag: "Class 12: Course Synthesis — Commitment & Credibility",
    difficulty: "foundation",
    title: "Distinguishing Cheap Talk From Credible Deterrence",
    scenario:
      "An incumbent logistics carrier announces on national television that it will slash freight rates by 50% forever if any rival opens a competing hub. However, the incumbent holds flexible short-term truck leases, carries no dedicated excess sorting capacity, and loses far more profit from a price war than from sharing the corridor.",
    question:
      "Combining sequential backward induction and strategic moves, how should a rational challenger evaluate this announcement?",
    hint: "Check whether the TV announcement actually altered the incumbent's post-entry payoffs or left them unchanged.",
    visual: {
      kind: "tree",
      title: "Synthesis Audit: Verbal Bluster vs. Sunk Commitment",
      caption: "No irreversible K ⇒ post-entry payoffs unchanged",
      rootPlayer: "Challenger",
      p1Label: "Challenger",
      p2Label: "Incumbent (No K)",
      branches: [
        {
          action: "Stay Out",
          payoff: ["$0", "Monopoly"],
        },
        {
          action: "Open Hub",
          nextPlayer: "Incumbent",
          children: [
            { action: "Accommodate", payoff: ["Profit +", "Share +"] },
            { action: "50% Price War", payoff: ["Loss −", "Heavy Loss −"] },
          ],
        },
      ],
    },
    options: [
      "Discount the announcement as non-credible cheap talk and enter—because once entry is sunk, a profit-maximizing incumbent prefers accommodation over fighting unless prior irreversible capital commitments changed post-entry payoffs.",
      "Stay out automatically, because public CEO promises are legally enforceable subgame contracts.",
      "Switch immediately to a First-Price Sealed-Bid shading rule to undercut the incumbent's truck leases.",
      "Assume the incumbent will randomize 50-50 between fighting and accommodating.",
    ],
    correctIndex: 0,
    rationale:
      "Sequential backward induction strips away empty threats: at the post-entry subgame node, only marginal future payoffs govern choice. Without a prior, observable, costly-to-reverse commitment (K) that turns aggressive defense into the incumbent's best response, verbal bluster cannot deter a rational entrant.",
  },
  {
    id: "q45",
    weekId: 11,
    weekTag: "Class 12: Course Synthesis — Repeated Play & Noisy Signals",
    difficulty: "applied",
    title: "Calibrating Punishment Under Imperfect Monitoring",
    scenario:
      "Two regional cloud storage vendors compete monthly over an indefinite horizon with high discount factors (δ = 0.88). Custom enterprise discounting is hidden behind private rebates, so sudden customer churn might mean a rival secretly cheated—or might simply reflect random enterprise budget cycles.",
    question:
      "Which cooperative enforcement rule best preserves long-term industry profits in this noisy environment?",
    hint: "Contrast permanent Grim Trigger against bounded punishment with forgiveness when false alarms occur with positive probability.",
    visual: {
      kind: "curve",
      title: "Long-Run Profit Path After a Random Demand Shock (δ = 0.88)",
      caption: "Bounded punishment recovers; Grim Trigger collapses forever",
      xAxisLabel: "Quarters After Noise Shock",
      yAxisLabel: "Industry Margin",
      series: [
        {
          label: "Bounded Retaliation + Recovery",
          points: [
            [5, 84],
            [25, 84],
            [35, 32],
            [52, 32],
            [62, 84],
            [95, 84],
          ],
          tone: "accent",
        },
        {
          label: "Unforgiving Grim Trigger",
          points: [
            [5, 84],
            [25, 84],
            [35, 22],
            [95, 22],
          ],
          tone: "primary",
          dashed: true,
        },
      ],
      markers: [
        { x: 35, y: 32, label: "Shock", align: "right" },
        { x: 62, y: 84, label: "Reset", align: "top" },
      ],
    },
    options: [
      "Use bounded temporary punishment paired with calibrated forgiveness (e.g., matching one-period retaliation before resetting), rather than permanent Grim Trigger—because accidental shocks would otherwise trigger irreversible value destruction.",
      "Deploy an unforgiving Grim Trigger rule that permanently collapses prices on the first dip in quarterly sales.",
      "Establish a strict 12-month termination clause on market cooperation so both firms know the exact final period.",
      "Guarantee below-cost pricing in Period 1 to eliminate all future discount factor requirements.",
    ],
    correctIndex: 0,
    rationale:
      "While Grim Trigger achieves the lowest deterministic defection threshold, noisy monitoring introduces false triggers. Bounded retaliation or Win-Stay, Lose-Shift recovery preserves deterrence against sustained cheating while preventing random external shocks from trapping both firms in eternal Bertrand ruin.",
  },
  {
    id: "q46",
    weekId: 11,
    weekTag: "Class 12: Course Synthesis — Auctions & Collusion Defense",
    difficulty: "applied",
    title: "Matching Auction Architecture to Bidders' Primary Threat",
    scenario:
      "A municipal treasury must auction commercial broadband licenses across two distinct assets: Asset X has well-understood private local cash flows, yet the few qualified bidders hold regular trade-association dinners and risk forming a cartel. Asset Y carries high shared geological/demand uncertainty where bidders fear overpaying above rival estimates.",
    question: "How should the auction designer select rules across Asset X and Asset Y?",
    hint: "Diagnose each asset's dominant hazard separately: Collusion risk (Asset X) vs. Common-value Winner's Curse (Asset Y).",
    visual: {
      kind: "auction",
      title: "Diagnostic Mechanism Selection Across Two Hazard Profiles",
      caption: "Match format to primary strategic failure mode",
      mode: "compare",
      lanes: [
        {
          heading: "Asset X · Private Values + Cartel Risk",
          rule: "Sealed First-Price + Reserve r*",
          detail: "Conceals bids to incentivize secret cartel defection and break rings.",
          arrow: "sealed",
        },
        {
          heading: "Asset Y · Common-Value Uncertainty",
          rule: "Open Ascending (English)",
          detail: "Reveals dropout signals via Linkage Principle, reducing Winner's Curse.",
          arrow: "up",
        },
      ],
    },
    options: [
      "Use a sealed First-Price format (with an optimal reserve price) for Asset X to maximize secret cartel defection incentives, and an open ascending English format for Asset Y so transparent dropout prices reveal valuation signals and reduce the Winner's Curse.",
      "Use an open ascending English auction for Asset X to stop cartels, and a sealed First-Price auction for Asset Y to eliminate the Winner's Curse.",
      "Eliminate reserve prices entirely on both assets, since lower reserves always guarantee higher auction proceeds.",
      "Force all bidders to bid identically at their maximum naive signal under generalized second price rules.",
    ],
    correctIndex: 0,
    rationale:
      "Under private values, open ascending auctions help cartels police defectors in real time, whereas sealed First-Price auctions make secret undercutting profitable and shatter bidding rings. Under common-value uncertainty, open English formats provide information linkage across bidders, mitigating Winner's Curse shading and raising expected seller proceeds.",
  },
  {
    id: "q47",
    weekId: 11,
    weekTag: "Class 12: Course Synthesis — Bargaining Power & Signalling",
    difficulty: "executive",
    title: "Negotiating Exit Value Under Impatience & Quality Skepticism",
    scenario:
      "A hardware-enabled robotics startup has 4 months of cash remaining and enters bilateral M&A talks with an unhurried industrial conglomerate. Worse, the buyer doubts whether the startup's motor assemblies truly maintain a 2% failure rate versus an industry average of 20%, fearing hidden pre-acquisition lemons.",
    question:
      "Which integrated negotiating and contracting package addresses both asymmetric patience and hidden-quality discounting?",
    hint: "Tackle the two independent value leaks together: (1) raise δ₁ / BATNA for Rubinstein leverage, and (2) add a differential-cost signal for motor quality.",
    visual: {
      kind: "bargaining",
      title: "Dual Value Leaks in M&A Exit: Impatience + Lemons Discount",
      caption: "Fix cash runway (δ₁) & prove 2% defect rate via escrow",
      totalLabel: "Full Enterprise Value",
      segments: [
        { label: "Baseline Offer (Low δ₁ + Lemons)", valueLabel: "~20%", pct: 22, tone: "secondary" },
        { label: "Recovered via Runway / BATNA", valueLabel: "+40%", pct: 40, tone: "primary" },
        { label: "Recovered via Escrow Signal", valueLabel: "+38%", pct: 38, tone: "accent" },
      ],
      formulaNote: "Bridge financing lifts δ₁ & d₁  +  Holdback escrow costs 10× less for 2% vs. 20% defect rate",
    },
    options: [
      "Raise outside alternatives (BATNA) and cash runway first to avoid conceding >85% of net surplus under Rubinstein impatience, then signal motor reliability via a verifiable holdback escrow warranty backed by independent testing rather than uninformative price cuts.",
      "Accept the buyer's opening 50-50 split of gross revenue without disclosing outside financing options.",
      "Spend remaining cash on brand billboards to prove low failure rates, since high ad expenditure always guarantees separating equilibrium.",
      "Sign an unconditional warranty covering physical customer abuse alongside no-audit milestone payments.",
    ],
    correctIndex: 0,
    rationale:
      "Combining Rubinstein bargaining and costly signalling: severe cash burn lowers δ_1 and surrenders almost all bilateral surplus to the patient buyer—raising BATNA/runway restores leverage. On quality distrust, only an incentive-compatible mechanism that costs 10x less for a 2%-defect firm than a 20%-defect firm prevents a lemons valuation discount.",
  },
  {
    id: "q48",
    weekId: 11,
    weekTag: "Class 12: Course Synthesis — Second-Order Incentive Audits",
    difficulty: "executive",
    title: "Auditing Unintended Consequences Across Contracts",
    scenario:
      "A FinTech lender solves hidden pre-loan borrower risk by demanding 90% personal real-estate collateral for low-interest loans, while incentivizing loan officers exclusively on weekly loan origination counts without tracking 24-month default rates.",
    question:
      "What two unintended secondary distortions predictably emerge from this combined design?",
    hint: "Audit both sides of the lender's contract architecture: (1) who gets screened out by 90% collateral, and (2) what loan officers optimize when paid purely on volume.",
    visual: {
      kind: "signaling",
      title: "Second-Order Incentive Audit Across Two Contract Levers",
      caption: "Every remedy creates a new equilibrium response",
      originLabel: "Audit of Combined FinTech Lending Architecture:",
      types: [
        {
          name: "Lever 1 · 90% Collateral Screen",
          share: "Borrower Side",
          actionLabel: "Intended: Filter risky applicants",
          outcome: "Distortion: Excludes asset-poor safe founders",
          tone: "amber",
        },
        {
          name: "Lever 2 · Volume-Only Bonus",
          share: "Loan Officer Side",
          actionLabel: "Intended: Grow weekly origination",
          outcome: "Distortion: Moral-hazard metric gaming & defaults",
          tone: "rose",
        },
      ],
      verdictNote: "Executive rule: Audit participation constraints + multi-task moral hazard together",
    },
    options: [
      "Heavy collateral screening unintentionally excludes creditworthy but asset-poor founders from financing (participation distortion), while narrow origination bonuses trigger moral-hazard metric gaming—pushing loan officers to approve fragile volume while neglecting unmeasured credit quality.",
      "Safe wealthy borrowers switch to high-interest unsecured loans, and loan officers begin rejecting all applicants.",
      "Collateral requirements convert the lending desk into a mixed-strategy Inspection Game with 50-50 approval weights.",
      "Zero credit losses occur forever because collateral and volume bonuses fully eliminate both adverse selection and moral hazard.",
    ],
    correctIndex: 0,
    rationale:
      "Completing the second-order check across contracts reveals two classic unintended effects: binding wealth constraints lock out profitable asset-poor safe borrowers during screening, and rewarding an easy-to-count output metric (loan volume) induces agent moral hazard that erodes unmeasured long-run portfolio solvency.",
  },
  ...QUIZ_QUESTIONS_EXPANSION,
];
