import type { SlideSelfStudyGuide } from "./curatedDecks/types";

/**
 * Self-study elaborations for Classes 5–8 (weeks 4–7):
 * - Plain-English intuition (all 28 substantive appendix slides)
 * - Step-by-step worked numerical walkthroughs on analytical & model-building slides
 * - Interactive Pause & Check self-tests on key extensions (3–4 per class)
 */
export const APPENDIX_SELF_STUDY_PART_2: Record<string, SlideSelfStudyGuide> = {
  // ── CLASS 5 (week4): Mixed Strategies & Randomization ───────────────────
  "w4-app-1": {
    plainIntuition:
      "In Rock–Paper–Scissors, any tilt away from (1/3, 1/3, 1/3) immediately hands your opponent a guaranteed winning counter-move. Randomizing equally leaves every rival action with the exact same expected payoff of 0, making exploitation impossible.",
    workedExample: {
      title: "Verifying the Rock–Paper–Scissors Indifference Calculation",
      setup:
        "Win = +1, Tie = 0, Loss = −1. Suppose Player 1 plays Rock, Paper, Scissors with probabilities (1/3, 1/3, 1/3).",
      steps: [
        {
          label: "Expected payoff if Player 2 plays Rock",
          calculation: "E[Rock] = (1/3)(0) + (1/3)(−1) + (1/3)(+1) = 0",
          explanation:
            "Rock ties Rock, loses to Paper, and beats Scissors—canceling out to exactly 0.",
        },
        {
          label: "Check if Player 1 slips to (1/2, 1/4, 1/4)",
          calculation: "Player 2 plays Paper: E[Paper] = (1/2)(+1) + (1/4)(0) + (1/4)(−1) = +0.25",
          explanation:
            "Playing Rock too often instantly gives Player 2 a strictly positive +0.25 expected edge.",
        },
      ],
      resultTakeaway:
        "Equal (1/3, 1/3, 1/3) probabilities are the unique mix that keeps all three rival actions tied at 0.",
    },
    pauseAndCheck: {
      prompt:
        "If your opponent plays Rock 50% of the time, Paper 25%, and Scissors 25%, what is your unique best response?",
      options: [
        "Keep playing (1/3, 1/3, 1/3) to stay unpredictable",
        "Play Paper 100% of the time for an expected payoff of +0.25",
        "Play Rock 50% of the time to match their frequency",
      ],
      correctIndex: 1,
      correctFeedback:
        "Correct. Against a non-equilibrium mix, pure Paper exploits the Rock bias and earns +0.25 > 0.",
      incorrectFeedback:
        "Compute expected payoffs against (0.5, 0.25, 0.25): Paper wins 50% and loses 25%, yielding +0.25, beating both Scissors (−0.25) and Rock (0).",
    },
  },

  "w4-app-2": {
    plainIntuition:
      "Retail promotion games rarely settle on permanent sales or permanent full price because each firm wants to undercut only when the rival holds high—or hold high when the rival is busy discounting. Deriving the cells from loyal vs. switcher shoppers explains why promotions come in unpredictable bursts.",
    workedExample: {
      title: "Building a Promotion Game From Loyal and Switcher Shoppers",
      setup:
        "Two grocers sell cereal (unit cost $2) at Full ($5) or Promo ($3). Each has 100 loyal buyers plus 100 shared bargain-hunters who go to whoever runs a promo (splitting 50/50 on ties).",
      steps: [
        {
          label: "(Full, Full) cell",
          calculation: "Margin = $3 × (100 loyal + 50 shared) = $450 each",
          explanation:
            "Neither promotes, so both enjoy full $3 margins on 150 boxes.",
        },
        {
          label: "(Promo, Full) cell",
          calculation: "Promoter: $1 × (100 + 100) = $200 · Full rival: $3 × 100 = $300",
          explanation:
            "Here 100 switchers are not enough to pay for cutting margin by two-thirds—try 300 switchers instead: Promoter gets $1 × 400 = $400 vs. $300!",
        },
        {
          label: "(Promo, Promo) cell with 300 switchers",
          calculation: "Margin = $1 × (100 + 150) = $250 each",
          explanation:
            "With 300 switchers, Full vs. Promo gives $300 > $250, creating a mixed-strategy promotion cycle.",
        },
      ],
      resultTakeaway:
        "The ratio of bargain-hunters to loyal buyers determines whether firms play stable pricing or randomized flash sales.",
    },
  },

  "w4-app-3": {
    plainIntuition:
      "The biggest counterintuitive rule of mixed strategies: your equilibrium probability p is solved using your RIVAL'S payoffs, not your own! You choose p specifically to make your rival indifferent between their two actions so they have no reason to stop mixing.",
    workedExample: {
      title: "Solving a General 2×2 Indifference Equation Step by Step",
      setup:
        "Suppose Firm 1 mixes (p on Top, 1−p on Bottom). Firm 2's payoffs are: Left pays 6 vs. Top and 2 vs. Bottom; Right pays 3 vs. Top and 5 vs. Bottom.",
      steps: [
        {
          label: "Write Firm 2's expected payoff from Left",
          calculation: "E₂(Left) = 6p + 2(1 − p) = 2 + 4p",
          explanation:
            "Weight Firm 2's Left payoffs by Firm 1's probabilities p and (1−p).",
        },
        {
          label: "Write Firm 2's expected payoff from Right",
          calculation: "E₂(Right) = 3p + 5(1 − p) = 5 − 2p",
          explanation:
            "Weight Firm 2's Right payoffs by the exact same probabilities.",
        },
        {
          label: "Set them equal and solve for p",
          calculation: "2 + 4p = 5 − 2p  ⇒  6p = 3  ⇒  p* = 1/2 (50%)",
          explanation:
            "At p* = 0.5, Firm 2 earns 4 from Left and 4 from Right—exact indifference!",
        },
      ],
      resultTakeaway:
        "Use Column's numbers to solve for Row's probability p*, and Row's numbers to solve for Column's probability q*.",
    },
    pauseAndCheck: {
      prompt:
        "Why does raising Row's payoff in one cell actually change COLUMN'S equilibrium mixing probability q* rather than Row's own probability p*?",
      options: [
        "Because q* must adjust to keep Row indifferent between Row's two pure actions",
        "Because Row forgets its own payoffs during mixed-strategy play",
        "Because Column always copies Row's exact probability",
      ],
      correctIndex: 0,
      correctFeedback:
        "Exactly! If Row's Top action becomes more lucrative, Column must shift q* to make Top less appealing and restore Row's indifference.",
      incorrectFeedback:
        "Remember the indifference condition: Column chooses q* to equalize Row's expected payoffs across Row's actions, so changing Row's payoffs moves q*.",
    },
  },

  "w4-app-4": {
    plainIntuition:
      "Never stop the second algebra spits out a number for p and q. A complete mixed-strategy check always verifies three things: probabilities lie strictly between 0 and 1, plugging p* back in actually equalizes the rival's expected payoffs, and no outside pure strategy pays more.",
    workedExample: {
      title: "Running the 3-Point Mixed-Strategy Sanity Check",
      setup:
        "Suppose your algebra produces p* = 0.5 and q* = 0.4 in a 2×2 game where E₂(Left) = 2 + 4p and E₂(Right) = 5 − 2p.",
      steps: [
        {
          label: "Check probability bounds",
          calculation: "0 < 0.5 < 1 and 0 < 0.4 < 1 ✓",
          explanation:
            "If you ever get p* = −0.2 or p* = 1.4, stop—no interior mixed equilibrium exists!",
        },
        {
          label: "Plug p* back into both sides",
          calculation: "E₂(Left) = 2 + 4(0.5) = 4.0 · E₂(Right) = 5 − 2(0.5) = 4.0 ✓",
          explanation:
            "Exact equality catches sign flips and arithmetic slips immediately.",
        },
        {
          label: "Confirm expected equilibrium payoff",
          calculation: "Firm 2 earns 4.0 under every mix between Left and Right",
          explanation:
            "Any probability q between 0 and 1 yields the exact same 4.0 once p = 0.5.",
        },
      ],
      resultTakeaway:
        "Plugging p* and q* back into the expected-payoff formulas takes 15 seconds and catches 95% of exam algebra errors.",
    },
  },

  "w4-app-5": {
    plainIntuition:
      "The #1 mixed-strategy mistake is setting YOUR OWN expected payoffs equal to find YOUR OWN probability p. If you accidentally use Row's payoffs to solve for p, you are solving the wrong player's equation.",
    pauseAndCheck: {
      prompt:
        "You solve an indifference equation for a 2×2 game and obtain p* = 1.25. What does this tell you?",
      options: [
        "Round p* down to 1.0 and call it a mixed equilibrium",
        "There is no valid interior mixed equilibrium—check for a dominant strategy or an algebra error",
        "Row should play Top 125% of the time",
      ],
      correctIndex: 1,
      correctFeedback:
        "Correct. Probabilities must lie strictly between 0 and 1; a value like 1.25 signals either a pure dominant strategy or a swapped payoff in your setup.",
      incorrectFeedback:
        "A probability can never exceed 1. Whenever p* falls outside (0, 1), re-check both your algebra and whether one action dominates the other.",
    },
  },

  "w4-app-6": {
    plainIntuition:
      "Mixed strategies complete our static-game toolkit: whenever pure strategies cycle, indifference equations pin down exact mixing probabilities and expected equilibrium payoffs.",
  },

  // ── CLASS 6 (week5): Commitment, Credibility & Strategic Moves ──────────
  "w5-app-1": {
    plainIntuition:
      "Commitment only works if it visibly alters your future payoffs AFTER the rival moves. By deriving the entry game payoffs explicitly from fixed costs and marginal costs, you can see exactly why pre-investing in capacity makes fighting profitable where empty threats failed.",
    workedExample: {
      title: "How Pre-Built Capacity Changes Post-Entry Payoffs",
      setup:
        "Without commitment, fighting costs the Incumbent $3M in overtime, giving Accommodate = 2 vs. Fight = −1. Pre-building an automated line costs $1.5M upfront (paid either way) and cuts fighting costs by $4M.",
      steps: [
        {
          label: "Recompute Accommodate payoff after investing",
          calculation: "2 − 1.5 (upfront cost) = 0.5",
          explanation:
            "The $1.5M investment is already spent before Entrant decides.",
        },
        {
          label: "Recompute Fight payoff after investing",
          calculation: "−1 − 1.5 (upfront) + 4.0 (lower fight cost) = +1.5",
          explanation:
            "Now inside the post-entry subgame, Fight (+1.5) strictly beats Accommodate (+0.5)!",
        },
        {
          label: "Check Entrant's and Incumbent's Stage 1 choices",
          calculation: "Entrant sees credible Fight (−2 < 0) → Stays Out. Incumbent earns 6 − 1.5 = 4.5 > 2 (no commitment).",
          explanation:
            "Spending $1.5M buys deterrence worth $4.5M vs. $2.0M—a net strategic gain of +$2.5M.",
        },
      ],
      resultTakeaway:
        "Effective commitment lowers the future cost of fighting (or raises the cost of yielding) enough to flip the post-entry inequality.",
    },
  },

  "w5-app-2": {
    plainIntuition:
      "A commitment move must pass two separate gates: first, does it actually flip your own best response inside the future subgame (credibility)? Second, does the rival's new response raise your net profit enough to cover the commitment cost (profitability)?",
    workedExample: {
      title: "Running the Two-Gate Credibility & Profitability Check",
      setup:
        "An incumbent can sign a binding penalty clause that pays $4M to customers if it fails to match any entrant's price (lowering Accommodate from 2 to −2, leaving Fight at −1). Administering the clause costs K = $0.5M.",
      steps: [
        {
          label: "Gate 1: Credibility inside post-entry subgame",
          calculation: "Fight (−1 − 0.5 = −1.5) > Accommodate (2 − 4 − 0.5 = −2.5) ✓",
          explanation:
            "The penalty makes backing down worse than fighting, so fighting is now subgame-perfect.",
        },
        {
          label: "Gate 2: Profitability at Stage 0",
          calculation: "Commit & Deter: 6 − 0.5 = 5.5 vs. No Commit & Accommodate: 2.0 ✓",
          explanation:
            "Because 5.5 > 2.0, the Incumbent strictly profits from tying its own hands.",
        },
      ],
      resultTakeaway:
        "Always check BOTH gates—a credible commitment that costs more than the deterrence gain is strategic suicide.",
    },
    pauseAndCheck: {
      prompt:
        "Suppose a commitment makes Fight credible and deters entry, lifting monopoly gross profit from 2 to 5, but the commitment itself costs K = 4 to build. Should the Incumbent commit?",
      options: [
        "Yes, because deterring entry is always optimal",
        "No, because net profit after commitment is 5 − 4 = 1, which is worse than accommodating for 2",
        "Yes, because the commitment cost is sunk once entry is deterred",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exact. Credibility passes, but profitability fails: paying 4 to gain 3 leaves you with 1 instead of 2.",
      incorrectFeedback:
        "Before committing, the cost K = 4 is NOT yet sunk—compare net payoff with commitment (5 − 4 = 1) against accommodating without commitment (2).",
    },
  },

  "w5-app-3": {
    plainIntuition:
      "Burning money indiscriminately does not create credibility. A pure sunk cost that hits Accommodate and Fight by the exact same dollar amount shifts both numbers down together without changing which one is larger!",
    workedExample: {
      title: "Why a Pure Sunk Cost Fails the Credibility Test",
      setup:
        "Before entry, Incumbent spends $2M on a flashy headquarters that has zero effect on operating costs or pricing penalties. Original post-entry payoffs: Accommodate = 2, Fight = −1.",
      steps: [
        {
          label: "Subtract $2M from both post-entry branches",
          calculation: "Accommodate = 2 − 2 = 0 · Fight = −1 − 2 = −3",
          explanation:
            "Because the headquarters cost is paid whether you fight or accommodate, it reduces both branches identically.",
        },
        {
          label: "Re-test post-entry choice",
          calculation: "Compare Accommodate (0) vs. Fight (−3) → Still Accommodate!",
          explanation:
            "The gap stays exactly 3 units wide, so the Entrant knows the threat is still empty.",
        },
      ],
      resultTakeaway:
        "Only an ASYMMETRIC shift—one that hurts yielding more than fighting, or helps fighting more than yielding—creates credibility.",
    },
    pauseAndCheck: {
      prompt:
        "Why does investing in an irreversible specialized factory create deterrence whereas spending the same cash on a non-refundable corporate retreat does not?",
      options: [
        "The factory lowers marginal production cost, raising Fight's payoff relative to Accommodate, whereas the retreat cuts both payoffs equally",
        "The retreat is cheaper than the factory",
        "Rivals only care about manufacturing firms",
      ],
      correctIndex: 0,
      correctFeedback:
        "Spot on. Commitment requires changing the relative payoff difference between Fight and Accommodate, not just burning cash symmetrically.",
      incorrectFeedback:
        "Compare the gap (Fight − Accommodate): a symmetric sunk cost leaves the gap unchanged, while lower marginal cost shrinks or reverses it.",
    },
  },

  "w5-app-4": {
    plainIntuition:
      "Grounding commitment in an explicit profit function (revenue minus marginal cost times quantity minus fixed capacity outlay) shows why pre-committing capacity works: once capacity is paid for, marginal cost on those units drops toward zero, turning aggressive output into a genuine best response.",
  },

  "w5-app-5": {
    plainIntuition:
      "Every strategic commitment has a break-even ceiling K_max: the exact difference between the deterred monopoly payoff and the accommodated duopoly payoff. Any commitment costing less than K_max pays for itself; anything above K_max destroys value.",
    workedExample: {
      title: "Computing Maximum Profitable Commitment Cost K_max",
      setup:
        "Monopoly profit = $10M, Accommodated duopoly profit = $4M. A commitment mechanism makes Fight credible and deters entry.",
      steps: [
        {
          label: "Measure the gross value of deterrence",
          calculation: "Gross Gain = Monopoly ($10M) − Duopoly ($4M) = $6M",
          explanation:
            "This $6M gap is the most you could ever justify spending to block the rival.",
        },
        {
          label: "Apply the K_max threshold",
          calculation: "Commit if and only if K < $6M",
          explanation:
            "At K = $4.5M, net profit = $5.5M > $4M (Commit). At K = $7M, net profit = $3M < $4M (Do not commit).",
        },
      ],
      resultTakeaway:
        "Always calculate K_max = π_deter − π_accommodate before approving defensive capital expenditure.",
    },
  },

  "w5-app-6": {
    plainIntuition:
      "Commitment and signalling look similar on the surface because both involve costly visible actions, but their mechanisms are completely different. Commitment changes your FUTURE INCENTIVES (everyone already knows your type); signalling reveals PRIVATE INFORMATION you already possess (like low costs or high quality).",
    pauseAndCheck: {
      prompt:
        "A firm signs a public, legally binding most-favored-customer clause that automatically refunds earlier buyers if it ever discounts. Is this primarily commitment or signalling?",
      options: [
        "Commitment, because it alters the firm's own future payoff from cutting prices even under complete information",
        "Signalling, because it proves the firm has hidden high-quality engineers",
        "Neither, because contracts cannot affect game payoffs",
      ],
      correctIndex: 0,
      correctFeedback:
        "Right. Even if every rival already knows the firm's exact costs, the refund clause makes future price cuts painfully expensive—pure strategic commitment.",
      incorrectFeedback:
        "Ask whether the move reveals a hidden trait (signalling) or changes future payoffs so a choice becomes locked in (commitment).",
    },
  },

  "w5-app-7": {
    plainIntuition:
      "Watch for the two classic commitment blunders: treating easily reversible press releases as binding commitments, and forgetting that rivals must actually OBSERVE your commitment before choosing their move.",
  },

  "w5-app-8": {
    plainIntuition:
      "Remember the Class 6 mantra: a strategic move works only when it is visible, irreversible, flips your own post-move best response, and costs less than the profit gain from shifting the rival's play.",
  },

  // ── CLASS 7 (week6): Repeated Games & Tacit Cooperation ─────────────────
  "w6-app-1": {
    plainIntuition:
      "Repeated games start with a single-period stage game—usually a Prisoner's Dilemma—played over and over. Writing down the exact per-period profits π_C (cooperate), π_D (one-shot cheat), and π_P (punishment war) gives you all three ingredients needed to test long-run cooperation.",
    workedExample: {
      title: "Extracting (π_C, π_D, π_P) From a Stage Pricing Table",
      setup:
        "Monthly duopoly matrix (in $M): (High, High)=(10, 10), (Low, High)=(14, 2), (High, Low)=(2, 14), (Low, Low)=(6, 6).",
      steps: [
        {
          label: "Read Cooperative profit π_C",
          calculation: "π_C = 10 per period",
          explanation:
            "What each firm earns every month both maintain pricing discipline.",
        },
        {
          label: "Read One-Shot Deviation profit π_D",
          calculation: "π_D = 14 in the cheating month",
          explanation:
            "The immediate surge from secretly undercutting while the rival is still at High.",
        },
        {
          label: "Read Punishment profit π_P",
          calculation: "π_P = 6 per period forever after",
          explanation:
            "The stage Nash equilibrium profit once retaliation begins.",
        },
      ],
      resultTakeaway:
        "Every repeated-game threshold hinges on two gaps: temptation gain (π_D − π_C = 4) versus ongoing punishment loss (π_C − π_P = 4).",
    },
  },

  "w6-app-2": {
    plainIntuition:
      "A dollar next year is worth δ today, a dollar in two years is worth δ², and so on. The geometric-series identity collapses an infinite stream of future profits into one tiny fraction: multiply the constant per-period profit by 1/(1 − δ).",
    workedExample: {
      title: "Deriving the Present Value of a Constant Stream With δ = 0.8",
      setup:
        "Suppose a firm earns $10M today (t = 0) and $10M every period forever with discount factor δ = 0.8.",
      steps: [
        {
          label: "Write out the first terms",
          calculation: "V = 10 + 10(0.8) + 10(0.8)² + 10(0.8)³ + …",
          explanation:
            "Each future period shrinks by another factor of 0.8.",
        },
        {
          label: "Apply the closed-form formula V = π / (1 − δ)",
          calculation: "V = 10 / (1 − 0.8) = 10 / 0.2 = $50M",
          explanation:
            "An infinite stream of $10M at δ = 0.8 has the exact same value as $50M cash today.",
        },
        {
          label: "Value starting NEXT period (t = 1 onward)",
          calculation: "V_future = δ · V = 0.8 × 50 = $40M  (check: 10 + 40 = 50 ✓)",
          explanation:
            "Splitting today ($10M) from all future periods ($40M) is how we evaluate cheating today vs. punishment tomorrow.",
        },
      ],
      resultTakeaway:
        "Today plus forever = π/(1 − δ); starting next period forever = δπ/(1 − δ).",
    },
    pauseAndCheck: {
      prompt:
        "If a firm earns $6M per year starting next year (t = 1, 2, 3, …) with discount factor δ = 0.75, what is the present value of that future stream?",
      options: [
        "$24M (using 6 / 0.25)",
        "$18M (using 0.75 × 6 / 0.25)",
        "$4.5M (using 0.75 × 6)",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exact. Starting at t = 0 gives 6 / (1 − 0.75) = $24M; starting at t = 1 multiplies by δ = 0.75 to yield $18M.",
      incorrectFeedback:
        "Watch the starting period! Starting at t = 0 gives π/(1−δ) = 24, so starting at t = 1 multiplies by one extra δ: 0.75 × 24 = $18M.",
    },
  },

  "w6-app-3": {
    plainIntuition:
      "Solving for the minimum patience threshold δ* is just a tug-of-war between two present values: keep cooperating forever vs. grab the one-period cheat gain today and suffer punishment forever starting tomorrow.",
    workedExample: {
      title: "Solving δ* Step by Step for (π_C = 10, π_D = 14, π_P = 6)",
      setup:
        "Find the smallest δ that sustains Grim-Trigger cooperation when π_C = 10, π_D = 14, and π_P = 6.",
      steps: [
        {
          label: "Write Present Value of Cooperating",
          calculation: "V_coop = 10 / (1 − δ)",
          explanation:
            "Both firms stay at High forever.",
        },
        {
          label: "Write Present Value of Cheating Once",
          calculation: "V_cheat = 14 + δ · 6 / (1 − δ)",
          explanation:
            "Earn 14 today, then trigger permanent Nash punishment of 6 starting next period.",
        },
        {
          label: "Set V_coop ≥ V_cheat and clear (1 − δ)",
          calculation: "10 ≥ 14(1 − δ) + 6δ  ⇒  10 ≥ 14 − 8δ  ⇒  8δ ≥ 4  ⇒  δ ≥ 0.50",
          explanation:
            "Whenever firms value next period at least 50% as much as today, cooperation is self-enforcing.",
        },
      ],
      resultTakeaway:
        "Notice how clean the check is: at δ = 0.5, V_coop = 20 and V_cheat = 14 + 0.5(12) = 20—exact balance.",
    },
  },

  "w6-app-4": {
    plainIntuition:
      "The general Grim-Trigger formula δ* = (π_D − π_C) / (π_D − π_P) has crystal-clear business meaning: the numerator is the quick windfall from cheating, and the denominator is the full drop from cheating down to a price war. Smaller temptation or harsher wars make cooperation easier.",
    workedExample: {
      title: "Seeing How Harsher Punishment Lowers Required Patience",
      setup:
        "Compare Industry A (π_C = 10, π_D = 14, π_P = 6) with Industry B where price wars are brutal (π_P = 2).",
      steps: [
        {
          label: "Industry A threshold",
          calculation: "δ*_A = (14 − 10) / (14 − 6) = 4 / 8 = 0.50",
          explanation:
            "Requires patience of at least 0.50.",
        },
        {
          label: "Industry B threshold (harsher war)",
          calculation: "δ*_B = (14 − 10) / (14 − 2) = 4 / 12 = 0.333",
          explanation:
            "Because a price war hurts much worse (2 instead of 6), even impatient firms (δ = 0.40) stay disciplined.",
        },
      ],
      resultTakeaway:
        "Paradoxically, fiercer potential price wars make peaceful tacit cooperation EASIER to sustain because nobody dares trigger them.",
    },
    pauseAndCheck: {
      prompt:
        "In a repeated pricing game with π_C = 12, π_D = 18, and π_P = 6, what is the minimum discount factor δ* needed to sustain Grim-Trigger cooperation?",
      options: [
        "δ* = 1/3 (0.333)",
        "δ* = 1/2 (0.500)",
        "δ* = 2/3 (0.667)",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exact! (π_D − π_C) / (π_D − π_P) = (18 − 12) / (18 − 6) = 6 / 12 = 0.500.",
      incorrectFeedback:
        "Plug directly into δ* = (π_D − π_C) / (π_D − π_P): numerator is 18 − 12 = 6, denominator is 18 − 6 = 12, giving 6/12 = 0.5.",
    },
  },

  "w6-app-5": {
    plainIntuition:
      "When two firms are asymmetric—say one is small and cash-strapped while the other is large—cooperation is only as strong as the LEAST patient or MOST tempted player. Both firms' individual thresholds must hold simultaneously.",
    workedExample: {
      title: "Binding Constraint in an Asymmetric Duopoly",
      setup:
        "Large Firm has δ*_L = 0.45 and actual δ = 0.60. Small Maverick has a bigger percentage temptation giving δ*_S = 0.70 and actual δ = 0.60.",
      steps: [
        {
          label: "Check Large Firm",
          calculation: "0.60 ≥ 0.45 ✓ (Large Firm prefers cooperating)",
          explanation:
            "Large Firm has plenty to lose from a market-wide war.",
        },
        {
          label: "Check Small Maverick",
          calculation: "0.60 < 0.70 ✗ (Small Maverick defects!)",
          explanation:
            "Because Small gains so much share from a secret cut, δ = 0.60 is not enough to restrain it.",
        },
      ],
      resultTakeaway:
        "The industry requires δ ≥ max(δ*_L, δ*_S) = 0.70—which explains why small maverick entrants frequently break industry pricing discipline.",
    },
  },

  "w6-app-6": {
    plainIntuition:
      "Grim Trigger is the ultimate nuclear deterrent (cheating triggers eternal punishment), whereas Tit for Tat punishes for just one period and forgives as soon as the rival returns to cooperation. Grim Trigger is harsher in clean models, while Tit for Tat survives real-world accidental mistakes far better.",
  },

  "w6-app-7": {
    plainIntuition:
      "Checking Tit for Tat requires testing BOTH possible cheating paths: (1) alternating back and forth (cheat, get punished while cooperating, cheat again) and (2) cheating permanently forever. Whichever deviation pays more sets the binding δ*.",
    workedExample: {
      title: "Exact Tit-for-Tat Deviation Check",
      setup:
        "Use stage payoffs: (C,C)=(10,10), (D,C)=(14,2), (C,D)=(2,14), (D,D)=(6,6). Rival plays Tit for Tat.",
      steps: [
        {
          label: "Check Path 1: Cheat permanently (D every period)",
          calculation: "Payoff stream: 14, 6, 6, 6…  ⇒  Needs δ ≥ (14−10)/(14−6) = 0.50",
          explanation:
            "Because you never return to C, Tit for Tat keeps playing D forever—identical to Grim Trigger.",
        },
        {
          label: "Check Path 2: Cheat once then immediately cooperate (alternating cycle)",
          calculation: "Compare (10, 10) vs. (14, 2) over two periods: 10 + 10δ ≥ 14 + 2δ  ⇒  8δ ≥ 4  ⇒  δ ≥ 0.50",
          explanation:
            "You gain +4 today (14 vs. 10) and suffer −8 tomorrow (2 vs. 10) while absorbing Tit for Tat's single retaliation.",
        },
        {
          label: "Take the stricter threshold",
          calculation: "δ*_TFT = max(0.50, 0.50) = 0.50",
          explanation:
            "Notice that if Sucker payoff S had been 8 instead of 2, Path 2 would need δ ≥ (14−10)/(10−8) = 2.0 (impossible!), proving Path 2 can strictly bind.",
        },
      ],
      resultTakeaway:
        "Always check BOTH 'defect forever' and 'defect-then-repent' when testing Tit for Tat: δ* = max[(π_D−π_C)/(π_D−π_P), (π_D−π_C)/(π_C−π_S)].",
    },
    pauseAndCheck: {
      prompt:
        "Under Tit for Tat, why can a mild punishment (high sucker payoff π_S close to π_C) break cooperation even when Grim Trigger would succeed?",
      options: [
        "Because a cheater can exploit the one-period forgiveness cycle (D then C) when the single-period penalty (π_C − π_S) is smaller than the cheating gain (π_D − π_C)",
        "Because Tit for Tat ignores the discount factor δ",
        "Because Tit for Tat never punishes in period 2",
      ],
      correctIndex: 0,
      correctFeedback:
        "Spot on! If π_D − π_C > π_C − π_S, a firm can profit from an alternating cheat-apologize cycle even as δ approaches 1.",
      incorrectFeedback:
        "Compare the two-period cheat-then-repent test: you gain (π_D − π_C) today and lose (π_C − π_S) tomorrow. If tomorrow's penalty is too small, forgiving too quickly invites cycling.",
    },
  },

  "w6-app-8": {
    plainIntuition:
      "The Tit-for-Tat calculation reveals a deep subgame-perfection subtlety: in a deterministic game, pure Tit for Tat is actually NOT subgame-perfect after a mistake unless δ matches an exact knife-edge condition—because punishing a rival also hurts the punisher!",
  },

  "w6-app-9": {
    plainIntuition:
      "Three traps derail repeated-game problems: forgetting that a KNOWN finite end date unravels cooperation completely from the last period backward, confusing δ with the interest rate r (δ = 1/(1+r)), and misplacing the extra δ on future streams.",
  },

  "w6-app-10": {
    plainIntuition:
      "Class 7's big insight: cooperation in competitive markets needs no handshake when interaction is indefinite, detection is fast, and δ stays above the temptation-to-punishment ratio.",
  },

  // ── CLASS 8 (week7): Auctions & Bidding Strategy ────────────────────────
  "w7-app-1": {
    plainIntuition:
      "Truthful bidding in a second-price (Vickrey) auction is not about honesty—it is pure self-interest. Because your bid NEVER sets the price you pay (only whether you win), shading down risks losing profitable wins and bidding up risks winning at a price above your value.",
    workedExample: {
      title: "Proving b = v Dominates Both Shading and Overbidding",
      setup:
        "Your true value for a license is v = $80. Let H denote the highest competing bid (unknown to you).",
      steps: [
        {
          label: "Test shading down to b = $65",
          calculation: "If H = $72: Truth ($80) wins and earns $80 − $72 = +$8 · Shade ($65) loses and earns $0!",
          explanation:
            "Whenever H falls in ($65, $80), shading throws away strictly positive profit; everywhere else it gives the exact same outcome.",
        },
        {
          label: "Test overbidding to b = $95",
          calculation: "If H = $88: Truth ($80) loses cleanly ($0) · Overbid ($95) wins and pays $88 → Profit = $80 − $88 = −$8!",
          explanation:
            "Whenever H falls in ($80, $95), overbidding forces you to buy at a loss; everywhere else it changes nothing.",
        },
      ],
      resultTakeaway:
        "Bidding b = v weakly dominates every other bid—regardless of how many rivals bid or what strategy they use.",
    },
    pauseAndCheck: {
      prompt:
        "In a sealed-bid second-price auction with private values, your value is $100 and you suspect your rival will shade their bid down to $70. What is your optimal bid?",
      options: [
        "$71, just enough to beat the rival",
        "$100, your exact true valuation",
        "$85, splitting the difference to hedge uncertainty",
      ],
      correctIndex: 1,
      correctFeedback:
        "Correct. Bidding $100 still pays only $70 if the rival bids $70, AND protects you if your hunch is wrong and they actually bid $85.",
      incorrectFeedback:
        "Remember: your bid never raises the price you pay in a second-price auction. Bidding $100 pays $70 if the rival bids $70, while bidding $71 loses profitable wins whenever the rival bids between $71 and $100.",
    },
  },

  "w7-app-2": {
    plainIntuition:
      "The two costliest real-world auction mistakes are opposites: failing to shade in a first-price auction (where bidding true value guarantees zero profit) and failing to shade for the Winner's Curse in a common-value auction (where winning itself is bad news that your estimate was the most optimistic).",
    workedExample: {
      title: "Quantifying Bid Shading in First-Price vs. Winner's Curse",
      setup:
        "(A) Private-value first-price auction with n = 4 bidders, Uniform [0, $100], your value v = $80. (B) Common-value oil lease where your raw geological estimate is $80M among 5 bidders.",
      steps: [
        {
          label: "First-price private-value shading",
          calculation: "b* = ((n − 1) / n) · v = (3 / 4) × $80 = $60",
          explanation:
            "Shading by 25% trades a small dip in win probability for a $20 margin when you win.",
        },
        {
          label: "Common-value Winner's Curse adjustment",
          calculation: "Condition on winning: E[True Value | my estimate $80M is highest of 5] < $80M (e.g., $64M)",
          explanation:
            "If you bid $75M based on your raw $80M estimate, you lose $11M on average every time you win!",
        },
      ],
      resultTakeaway:
        "In first-price auctions, shade for profit margin; in common-value auctions, shade FIRST for the bad news of winning—and even harder when more bidders enter.",
    },
    pauseAndCheck: {
      prompt:
        "In a common-value mineral auction, the number of competing bidders doubles from 4 to 8. How should a rational bidder adjust their bid relative to their own raw signal?",
      options: [
        "Bid MORE aggressively to beat the extra competitors",
        "Bid MORE cautiously (shade harder) because beating 7 rivals means your signal is likely an even larger overestimate",
        "Keep bidding exactly equal to your raw estimate",
      ],
      correctIndex: 1,
      correctFeedback:
        "Spot on! With more bidders, the highest signal skews further above the true value, intensifying the Winner's Curse.",
      incorrectFeedback:
        "Separate private values from common values: in a common-value auction, winning against 7 rivals is stronger evidence that you overestimated than winning against 3.",
    },
  },

  "w7-app-3": {
    plainIntuition:
      "Before stepping into any procurement or asset sale, run a four-question diagnostic: Are values private or common? Is payment first-price or second-price? Are bids sealed or open ascending? How many credible bidders will show up? Changing any single answer flips the optimal strategy.",
    pauseAndCheck: {
      prompt:
        "Under the Revenue Equivalence Theorem (symmetric risk-neutral bidders with independent private values), which change actually INCREASES expected seller revenue?",
      options: [
        "Switching from a first-price sealed auction to a second-price sealed auction with the same 4 bidders",
        "Adding a fifth independent bidder to either format",
        "Switching from an English ascending auction to a Dutch descending auction",
      ],
      correctIndex: 1,
      correctFeedback:
        "Right! All four standard formats yield identical expected revenue for fixed n, whereas attracting even one extra bidder strictly lifts expected revenue.",
      incorrectFeedback:
        "Under symmetric independent private values, format choice (English, Dutch, 1st-price, 2nd-price) leaves expected revenue unchanged—attracting more bidders is the decisive lever.",
    },
  },

  "w7-app-4": {
    plainIntuition:
      "Class 8's vocabulary anchors auction analysis: distinguish private vs. common values first, apply truthful bidding only to second-price private-value settings, and adjust systematically for shading and Winner's Curse everywhere else.",
  },
};
