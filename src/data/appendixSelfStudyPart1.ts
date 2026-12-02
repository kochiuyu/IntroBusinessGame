import type { SlideSelfStudyGuide } from "./curatedDecks/types";

/**
 * Self-study elaborations for Classes 1–4 (weeks 0–3):
 * - Plain-English intuition (all 32 substantive appendix slides)
 * - Step-by-step worked numerical walkthroughs on analytical & model-building slides
 * - Interactive Pause & Check self-tests on key extensions (3–4 per class)
 */
export const APPENDIX_SELF_STUDY_PART_1: Record<string, SlideSelfStudyGuide> = {
  // ── CLASS 1 (week0): Strategic Foundations ──────────────────────────────
  "w0-app-1": {
    plainIntuition:
      "Treat this 12-class map like a diagnostic flow chart rather than a chronological textbook. Early classes build the engine (who moves, when, and why payoffs lock in), middle classes show how to reshape the game through commitment or repetition, and final classes handle auctions, negotiations, and hidden information.",
    workedExample: {
      title: "Routing a Real Business Case to the Right Class",
      setup:
        "Suppose two rival cloud vendors announce annual enterprise pricing privately each January, and both expect to compete for the next decade.",
      steps: [
        {
          label: "Identify timing",
          calculation: "Private January announcements → Simultaneous moves",
          explanation:
            "Neither vendor observes the rival's current-year quote before committing its own bid.",
        },
        {
          label: "Check interaction horizon",
          calculation: "10-year ongoing competition → Repeated game (Class 7)",
          explanation:
            "A one-shot matrix (Classes 2 & 4) predicts aggressive undercutting, but multi-year repetition adds future retaliation.",
        },
        {
          label: "Check for private information",
          calculation: "If client quality or costs are hidden → Add Class 11",
          explanation:
            "Knowing which phase matches the friction keeps you from forcing a single-move matrix onto a dynamic problem.",
        },
      ],
      resultTakeaway:
        "Start with Class 2/4 for the stage payoff structure, then move directly to Class 7 to test whether long-run patience sustains discipline.",
    },
  },

  "w0-app-2": {
    plainIntuition:
      "Simultaneous in game theory never requires clocks to strike at the exact same second. It means you must choose your action without knowing what the other side chose. If you observe their choice first—and they cannot easily reverse it—the game is sequential.",
    workedExample: {
      title: "Applying the Information-Order Test to Two Launches",
      setup:
        "Compare (A) two airlines filing quarterly fare schedules into a sealed clearinghouse at 9:00 AM and 11:00 AM, vs. (B) Firm 1 breaking ground on a $400M battery plant before Firm 2 picks capacity.",
      steps: [
        {
          label: "Test Case A (airlines)",
          calculation: "Airline 2 moves at 11:00 AM, but Airline 1's 9:00 AM filing is sealed",
          explanation:
            "Even though two hours separate the clicks, Airline 2 has zero knowledge of Airline 1's move when deciding.",
        },
        {
          label: "Classify Case A",
          calculation: "Information is simultaneous → Use a Payoff Matrix",
          explanation:
            "Clock time is irrelevant; only what the second mover observes before choosing matters.",
        },
        {
          label: "Test Case B (battery plant)",
          calculation: "Firm 2 observes a $400M irreversible factory before choosing",
          explanation:
            "Firm 2 can condition its decision on Firm 1's visible action, so we draw a Sequential Game Tree.",
        },
      ],
      resultTakeaway:
        "Always ask 'Does Player 2 see Player 1's actual choice before deciding?'—never ask 'Who moved earlier on the calendar?'",
    },
    pauseAndCheck: {
      prompt:
        "Two rival contractors submit sealed bids for a bridge: Firm A drops its envelope off on Monday and Firm B drops its envelope off on Wednesday before bids open Friday. How should you model this game?",
      options: [
        "Sequential game tree, because Firm A moved two days earlier",
        "Simultaneous payoff matrix, because neither observes the other's bid before choosing",
        "Repeated game, because the bidding window lasts five days",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exact match. Sealed envelopes mean zero information flows from Monday to Wednesday, making the interaction strategically simultaneous.",
      incorrectFeedback:
        "Look at information flow rather than calendar order: Firm B cannot see Firm A's Monday envelope on Wednesday, so both act simultaneously.",
    },
  },

  "w0-app-3": {
    plainIntuition:
      "Weak strategy memos jump straight to 'Company X should cut prices' without specifying how rivals will respond. Structuring every memo around Players, Actions, Timing, Payoffs, and Equilibrium guarantees that your recommendation survives the rival's best reply.",
    workedExample: {
      title: "Auditing a Five-Part Case Memo in 60 Seconds",
      setup:
        "A regional coffee chain proposes cutting latte prices from $5 to $4 to win market share from a rival across the street.",
      steps: [
        {
          label: "Lock Players & Actions",
          calculation: "Players: Chain A, Chain B · Actions: {$5, $4}",
          explanation:
            "Keep the action set tight and concrete instead of vague labels like 'be aggressive'.",
        },
        {
          label: "Test the rival's reply",
          calculation: "If A cuts to $4, B's profit at $5 drops from $300 to $120; at $4 B earns $200",
          explanation:
            "Chain B will immediately match the $4 price rather than sit passively.",
        },
        {
          label: "Write the equilibrium takeaway",
          calculation: "Both end at ($4, $4) earning $200 instead of $300",
          explanation:
            "Your memo now recommends avoiding an unprovoked cut—or differentiating on loyalty rather than price.",
        },
      ],
      resultTakeaway:
        "A recommendation is only credible once you prove that the rival's best response does not wipe out your projected gain.",
    },
  },

  "w0-app-4": {
    plainIntuition:
      "Most early errors happen because people treat a strategic rival like static weather—assuming competitors stay frozen while you change prices, or assuming everyone wants the jointly best outcome even when individual incentives say otherwise.",
    pauseAndCheck: {
      prompt:
        "A team argues: 'If we launch a loyalty rebate, our rival will stay at full price because starting a rebate war hurts both firms.' Which early pitfall is this?",
      options: [
        "Confusing market share with total revenue",
        "Assuming rivals will not play their own individual best response",
        "Ignoring the discount factor in a one-shot game",
      ],
      correctIndex: 1,
      correctFeedback:
        "Spot on. Even if a rebate war hurts both firms relative to peace, the rival compares fighting against losing all its customers—and will retaliate if fighting pays more.",
      incorrectFeedback:
        "Check the rival's individual incentive once you act: even when mutual peace is better jointly, a rival compares matching you versus surrendering market share.",
    },
  },

  "w0-app-5": {
    plainIntuition:
      "Keep these five core terms sharp because every later model reuses them verbatim: a 'strategy' is a complete contingency plan, 'payoffs' are net economic profit (not just sales), and 'equilibrium' means no single player wants to deviate unilaterally.",
    pauseAndCheck: {
      prompt:
        "In a sequential game, what distinguishes a complete 'strategy' from a single 'action'?",
      options: [
        "A strategy specifies what a player will do at every decision node they could reach, not just one move",
        "A strategy always yields strictly higher profit than an action",
        "A strategy only applies to simultaneous matrix games",
      ],
      correctIndex: 0,
      correctFeedback:
        "Right. A strategy is a full playbook covering every contingency—even nodes that may never be reached along the final path.",
      incorrectFeedback:
        "Remember: an action is one choice at one node, whereas a strategy specifies a player's planned choice at every decision point they control.",
    },
  },

  // ── CLASS 2 (week1): Dominance & Prisoner's Dilemma ─────────────────────
  "w1-app-1": {
    plainIntuition:
      "Strict dominance is an absolute no-brainer—one choice beats another no matter what the rival does. Weak dominance allows ties in at least one rival scenario, which means you must be careful: eliminating weakly dominated actions in different orders can occasionally drop valid equilibria.",
    workedExample: {
      title: "Testing Strict vs. Weak Dominance Row by Row",
      setup:
        "Row compares Action A (payoffs 6 vs. Left, 4 vs. Right) against Action B (payoffs 6 vs. Left, 2 vs. Right) and Action C (payoffs 5 vs. Left, 1 vs. Right).",
      steps: [
        {
          label: "Compare A vs. C",
          calculation: "Against Left: 6 > 5 · Against Right: 4 > 1",
          explanation:
            "Action A beats Action C strictly in every single column, so A strictly dominates C.",
        },
        {
          label: "Compare A vs. B",
          calculation: "Against Left: 6 = 6 (tie) · Against Right: 4 > 2",
          explanation:
            "Action A never does worse than B and does strictly better against Right, so A weakly dominates B.",
        },
        {
          label: "Interpret the difference",
          calculation: "C can never be a best response; B is still a best response if Col plays Left",
          explanation:
            "Because B ties A when Col plays Left, a profile using B can still satisfy Nash equilibrium.",
        },
      ],
      resultTakeaway:
        "Strict inequality in every column = strict dominance; at least one tie plus at least one strict win = weak dominance.",
    },
    pauseAndCheck: {
      prompt:
        "Row's Action X pays (5 against Left, 3 against Right) and Action Y pays (4 against Left, 4 against Right). Which dominance relationship holds?",
      options: [
        "X strictly dominates Y because 5 is the highest single payoff",
        "Y weakly dominates X because its average is equal",
        "Neither dominates the other—each wins in a different column",
      ],
      correctIndex: 2,
      correctFeedback:
        "Correct. Against Left, X wins (5 > 4); against Right, Y wins (4 > 3). Because the winner flips across columns, no dominance exists.",
      incorrectFeedback:
        "Compare column by column: X beats Y against Left (5 > 4), but Y beats X against Right (4 > 3), so neither action dominates the other.",
    },
  },

  "w1-app-2": {
    plainIntuition:
      "A payoff matrix is only as trustworthy as its hidden boundary conditions. Before accepting a Prisoner's Dilemma conclusion, ask whether payoffs truly measure long-term value, whether players can sign binding contracts, and whether capacity limits stop one firm from stealing the entire market.",
    workedExample: {
      title: "How One Changed Assumption Flips a Matrix",
      setup:
        "Suppose Firm A can normally steal all 1,000 customers by undercutting to $8, earning $2,000 instead of $1,600 at $10. Now add a factory capacity cap of 600 units.",
      steps: [
        {
          label: "Recompute the undercut payoff",
          calculation: "Profit = ($8 − $6 cost) × 600 capped units = $1,200",
          explanation:
            "Firm A still attracts 1,000 shoppers, but it runs out of stock after 600 units.",
        },
        {
          label: "Compare against holding high price",
          calculation: "Hold at $10: ($10 − $6) × 400 units = $1,600 > $1,200",
          explanation:
            "Undercutting now pays LESS than holding the high price.",
        },
      ],
      resultTakeaway:
        "Adding a single physical constraint—capacity—eliminates the temptation to undercut and breaks the Prisoner's Dilemma.",
    },
  },

  "w1-app-3": {
    plainIntuition:
      "Payoff numbers in a game table never fall from the sky—they summarize underlying demand, unit costs, and customer switching behavior. Knowing the microeconomics behind the cells lets you build your own matrix for any industry.",
    workedExample: {
      title: "Tracing Market Demand Into a Single Cell",
      setup:
        "Two coffee roasters have unit cost c = $6/bag. At $10/bag total demand is 1,000 bags (split 50/50 at matching prices). At $8/bag total demand expands to 1,400 bags.",
      steps: [
        {
          label: "Compute margin per bag",
          calculation: "At $10: margin = $10 − $6 = $4 · At $8: margin = $8 − $6 = $2",
          explanation:
            "Always subtract unit variable cost from price before multiplying by volume.",
        },
        {
          label: "Compute the (High, High) cell",
          calculation: "500 bags × $4 margin = $2,000 per firm",
          explanation:
            "Equal prices split the 1,000-bag market evenly between both roasters.",
        },
        {
          label: "Compute the (Low, Low) cell",
          calculation: "700 bags × $2 margin = $1,400 per firm",
          explanation:
            "Even though market volume grows from 1,000 to 1,400, the 50% margin drop cuts profit from $2,000 to $1,400.",
        },
      ],
      resultTakeaway:
        "Every payoff cell is simply Profit = (Price − Unit Cost) × Firm Volume under that exact pair of prices.",
    },
  },

  "w1-app-4": {
    plainIntuition:
      "Building the off-diagonal cells (when one firm cuts and the rival stays high) is where strategic tension appears: the discounter captures both market expansion and almost all of the rival's buyers, creating the classic Prisoner's Dilemma temptation.",
    workedExample: {
      title: "Completing the Off-Diagonal Undercutting Cells",
      setup:
        "Continuing the roaster example (unit cost $6): if Firm 1 cuts to $8 while Firm 2 holds $10, Firm 1 captures 1,300 bags and Firm 2 retains only 100 loyal buyers.",
      steps: [
        {
          label: "Discounter's profit (Low vs. High)",
          calculation: "($8 − $6) × 1,300 = $2,600",
          explanation:
            "Volume jumps so sharply that $2,600 beats the peaceful $2,000 payoff.",
        },
        {
          label: "High-price rival's profit (High vs. Low)",
          calculation: "($10 − $6) × 100 = $400",
          explanation:
            "Losing almost all price-sensitive shoppers crushes Firm 2 down to $400.",
        },
        {
          label: "Assemble the full 2×2 matrix (in $100s)",
          calculation: "(H,H)=(20,20) · (H,L)=(4,26) · (L,H)=(26,4) · (L,L)=(14,14)",
          explanation:
            "Every cell now has an explicit economic origin you can defend to executives.",
        },
      ],
      resultTakeaway:
        "Because 26 > 20 and 14 > 4, Low strictly dominates High—yet (14, 14) is strictly worse for both firms than (20, 20).",
    },
    pauseAndCheck: {
      prompt:
        "Using the roaster payoffs (H,H)=(20,20), (H,L)=(4,26), (L,H)=(26,4), (L,L)=(14,14), why does Firm 1 still cut to Low even if it expects Firm 2 to cut too?",
      options: [
        "Because 14 > 4: cutting limits the damage compared to being the only firm left at High",
        "Because 14 > 20: Low gives the highest joint industry profit",
        "Because cutting forces Firm 2 to switch back to High",
      ],
      correctIndex: 0,
      correctFeedback:
        "Precisely. Against a rival playing Low, holding High leaves you with 4 while matching Low protects 14—so Low is both an offensive temptation and a defensive shield.",
      incorrectFeedback:
        "Fix Column at Low and compare Row's two choices: High pays 4, whereas Low pays 14. Protecting 14 over 4 drives defensive undercutting.",
    },
  },

  "w1-app-5": {
    plainIntuition:
      "Never call a matrix a Prisoner's Dilemma just because the payoffs look unfriendly. A true Prisoner's Dilemma requires two strict checks: (1) Defect strictly dominates Cooperate for both players, and (2) mutual cooperation yields strictly higher payoffs for both than mutual defection.",
    workedExample: {
      title: "Running the Two-Step Prisoner's Dilemma Verification",
      setup:
        "Let T = Temptation (26), R = Reward (20), P = Punishment (14), S = Sucker (4).",
      steps: [
        {
          label: "Check individual dominance",
          calculation: "T > R (26 > 20) AND P > S (14 > 4)",
          explanation:
            "Both inequalities hold, proving Defect strictly dominates Cooperate regardless of what the rival plays.",
        },
        {
          label: "Check collective inefficiency",
          calculation: "R > P (20 > 14)",
          explanation:
            "Both firms strictly prefer (Cooperate, Cooperate) over the dominant-strategy outcome (Defect, Defect).",
        },
        {
          label: "Combined canonical ordering",
          calculation: "T > R > P > S  (26 > 20 > 14 > 4)",
          explanation:
            "Whenever a symmetric 2×2 game obeys T > R > P > S, it is mathematically a Prisoner's Dilemma.",
        },
      ],
      resultTakeaway:
        "Memorize the single inequality chain T > R > P > S to classify any symmetric 2×2 game in five seconds.",
    },
  },

  "w1-app-6": {
    plainIntuition:
      "Escaping a Prisoner's Dilemma means changing the rules or payoffs—never hoping rivals become nicer. Brand loyalty, price-matching guarantees, capacity limits, or repeated interaction all work by shrinking the temptation payoff T or raising the punishment cost.",
    workedExample: {
      title: "Testing How Product Differentiation Reverses Undercutting",
      setup:
        "Suppose brand loyalty means cutting to $8 now steals far fewer rival buyers: Firm 1 sells 900 bags instead of 1,300 when Firm 2 stays at $10.",
      steps: [
        {
          label: "Recompute temptation payoff T",
          calculation: "T_new = ($8 − $6) × 900 = $1,800 (18 in $100s)",
          explanation:
            "Stronger differentiation limits how many customers cross over for a $2 discount.",
        },
        {
          label: "Compare T_new against Reward R",
          calculation: "T_new = 18 < R = 20",
          explanation:
            "The inequality flips! Now holding High ($2,000) strictly beats undercutting ($1,800) when the rival holds High.",
        },
      ],
      resultTakeaway:
        "Once T drops below R, mutual High pricing becomes a self-enforcing Nash equilibrium—no collusion required.",
    },
    pauseAndCheck: {
      prompt:
        "Which change in payoff ordering directly eliminates Defect as a dominant strategy in a symmetric pricing game?",
      options: [
        "Lowering Temptation T below Reward R (so R > T)",
        "Multiplying every payoff cell in the table by 2",
        "Raising Temptation T even further above R",
      ],
      correctIndex: 0,
      correctFeedback:
        "Correct. Once R > T, staying at High beats undercutting when your rival stays at High, so Defect is no longer strictly dominant.",
      incorrectFeedback:
        "Recall dominance requires T > R and P > S. Scaling all cells by 2 preserves every inequality, whereas pushing T below R breaks dominance.",
    },
  },

  "w1-app-7": {
    plainIntuition:
      "This glossary closes the loop on Class 2: dominance gives you individual elimination power, Pareto efficiency measures collective waste, and the gap between the two is the heart of strategic conflict.",
  },

  // ── CLASS 3 (week2): Sequential Games & Backward Induction ──────────────
  "w2-app-1": {
    plainIntuition:
      "Think of a subgame as a self-contained mini-game you can snip off with scissors without cutting across an information boundary. Every proper subgame starts at a single decision node and keeps every branch hanging underneath it.",
    workedExample: {
      title: "Counting Proper Subgames in the Entry Tree",
      setup:
        "Consider the 2-stage Entry Game: Entrant moves at Root (Enter / Stay Out); after Enter, Incumbent moves at Node B (Accommodate / Fight).",
      steps: [
        {
          label: "Check the whole tree (Root)",
          calculation: "Subgame 1 = entire tree starting at Entrant's Root",
          explanation:
            "The full game itself always counts as one subgame.",
        },
        {
          label: "Check Incumbent's node after Enter",
          calculation: "Subgame 2 = mini-tree starting at Incumbent's node (Accommodate vs. Fight)",
          explanation:
            "It begins at a single node and includes both terminal payoffs beneath it without breaking any information set.",
        },
        {
          label: "Check terminal leaves",
          calculation: "Terminal payoff boxes have no decisions → not subgames",
          explanation:
            "Total subgames = 2 (the full game + Incumbent's response subgame).",
        },
      ],
      resultTakeaway:
        "In a perfect-information tree, every decision node starts its own subgame—so counting decision nodes instantly gives the number of subgames.",
    },
    pauseAndCheck: {
      prompt:
        "In a perfect-information game tree with 1 root decision node for Player 1 and 2 follow-up decision nodes for Player 2 (one after each of Player 1's moves), how many total subgames exist?",
      options: [
        "1 subgame (only the full tree)",
        "2 subgames (only Player 2's nodes)",
        "3 subgames (the full tree plus both of Player 2's nodes)",
      ],
      correctIndex: 2,
      correctFeedback:
        "Exact. Each of the 3 decision nodes in a perfect-information tree anchors one self-contained subgame.",
      incorrectFeedback:
        "Remember: in a perfect-information tree, both the root node (the full game) and every downstream decision node start a valid subgame.",
    },
  },

  "w2-app-2": {
    plainIntuition:
      "Students often confuse what actually happens (the equilibrium path) with what players would do in hypothetical scenarios (the strategy profile). Off-path plans matter enormously because they are what deter or invite the first mover's action.",
    workedExample: {
      title: "Separating Strategy Profile from Outcome Path",
      setup:
        "In the Entry Game: Out pays (0, 5); Enter→Accommodate pays (2, 2); Enter→Fight pays (−2, −1).",
      steps: [
        {
          label: "Check the non-credible Nash profile",
          calculation: "Strategy Profile: (Stay Out, Fight if Enter)",
          explanation:
            "Notice that 'Fight if Enter' specifies a choice at a node that is never reached when Entrant stays out.",
        },
        {
          label: "Read its predicted path",
          calculation: "Predicted Path: Entrant plays Stay Out → Payoffs (0, 5)",
          explanation:
            "Only one branch occurs in reality, yet the unseen 'Fight' threat drives the entire profile.",
        },
        {
          label: "Compare with the SPE profile",
          calculation: "SPE Profile: (Enter, Accommodate) · Predicted Path: Enter → Accommodate → (2, 2)",
          explanation:
            "Backward induction keeps only strategies whose off-path promises would actually be carried out if tested.",
        },
      ],
      resultTakeaway:
        "Always write a sequential equilibrium as a full strategy pair—naming every player's move at every node—before stating the final path.",
    },
  },

  "w2-app-3": {
    plainIntuition:
      "Subgame-Perfect Equilibrium (SPE) is simply Nash equilibrium upgraded with a credibility filter: your planned actions must be optimal not only overall, but inside every single subgame—even subgames you hope never happen.",
    workedExample: {
      title: "Filtering Out Non-Credible Threats with SPE",
      setup:
        "Entry Game payoffs: Out = (0, 5), Enter→Accommodate = (2, 2), Enter→Fight = (−2, −1).",
      steps: [
        {
          label: "Verify (Stay Out, Fight) as a Nash Equilibrium",
          calculation: "Given Fight, Entrant gets 0 > −2 (Stay Out is BR). Given Stay Out, Incumbent gets 5 either way (Fight is BR).",
          explanation:
            "Shockingly, (Stay Out, Fight) passes the basic Nash test because Incumbent is never forced to make good on the threat.",
        },
        {
          label: "Apply the SPE test to Incumbent's subgame",
          calculation: "Inside the post-entry subgame: Accommodate pays 2 > Fight pays −1",
          explanation:
            "If Entrant actually enters, Incumbent strictly prefers Accommodate—so 'Fight' fails subgame perfection.",
        },
        {
          label: "Fold back to Root",
          calculation: "Knowing Incumbent will Accommodate, Entrant compares 2 (Enter) > 0 (Out) → Enter",
          explanation:
            "Only (Enter, Accommodate) survives in every subgame.",
        },
      ],
      resultTakeaway:
        "Every SPE is a Nash equilibrium, but only SPE eliminates empty threats that would collapse if called.",
    },
    pauseAndCheck: {
      prompt:
        "Why does the strategy pair (Stay Out, Fight) fail to be a Subgame-Perfect Equilibrium when Enter→Accommodate pays (2, 2) and Enter→Fight pays (−2, −1)?",
      options: [
        "Because Entrant earns 0 instead of 5 by staying out",
        "Because inside the post-entry subgame, Fight (−1) is strictly worse for the Incumbent than Accommodate (2)",
        "Because sequential games can only ever have one Nash equilibrium",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exactly right. SPE requires optimality in every subgame, and Incumbent would never rationally choose −1 over 2 once entry occurs.",
      incorrectFeedback:
        "Test the Incumbent's decision inside the subgame after entry: comparing Accommodate (2) against Fight (−1) exposes why the threat is empty.",
    },
  },

  "w2-app-4": {
    plainIntuition:
      "Moving first is not automatically better! First-mover advantage arises when committing visibly forces rivals to yield (like building capacity); second-mover advantage arises when observing the pioneer lets you copy, undercut, or match without paying discovery costs.",
    workedExample: {
      title: "Spotting First-Mover vs. Second-Mover Advantage",
      setup:
        "Compare (A) two airlines picking routes where the first mover claims the profitable nonstop hub, vs. (B) two retailers setting matching-day prices where the second mover can undercut by $1.",
      steps: [
        {
          label: "Check irreversibility in Case A",
          calculation: "Airline 1 locks gates & slots → Airline 2 avoids head-to-head loss",
          explanation:
            "Because Airline 1 cannot easily pull out, Airline 2 accommodates—creating a first-mover advantage.",
        },
        {
          label: "Check adaptability in Case B",
          calculation: "Retailer 1 posts $50 → Retailer 2 sees $50 and posts $49",
          explanation:
            "Information revelation without deterrence gives Retailer 2 the edge—a classic second-mover advantage.",
        },
      ],
      resultTakeaway:
        "Ask whether revealing your move forces the rival to retreat (move first) or lets the rival exploit your choice (move second).",
    },
  },

  "w2-app-5": {
    plainIntuition:
      "Resist drawing five players into a tree just because they appear in a news article. Add a third player—like a regulator, supplier, or buyer—only when that party makes an active choice whose response changes the first two players' payoffs.",
  },

  "w2-app-6": {
    plainIntuition:
      "The two deadliest tree mistakes are solving forward from the root (guessing what looks attractive early without checking later responses) and forgetting to label whose payoff sits first in each terminal pair.",
    pauseAndCheck: {
      prompt:
        "When folding back a three-stage sequential game tree, which decision node must you solve first?",
      options: [
        "The root node, because Player 1 controls the opening move",
        "The final decision nodes right before the terminal payoffs",
        "Whichever node contains the highest combined payoff",
      ],
      correctIndex: 1,
      correctFeedback:
        "Correct. Always start at the last decision nodes, lock in each late mover's best response, and fold those payoffs backward to the root.",
      incorrectFeedback:
        "Backward induction starts at the end of the tree: solve the final decision nodes first so earlier players know how later players will react.",
    },
  },

  "w2-app-7": {
    plainIntuition:
      "Just like matrix payoffs, tree terminal payoffs represent net economic profit—revenue minus operating cost minus any one-time entry investment. Sunk costs paid before the tree begins should never change which branch wins.",
    workedExample: {
      title: "Converting Revenue and Entry Cost Into Terminal Payoffs",
      setup:
        "A market generates $6M monopoly profit or $3M each under peaceful duopoly. Entering requires a $1M launch investment; a price war drops each firm's operating profit to $0.",
      steps: [
        {
          label: "Stay Out terminal box",
          calculation: "Entrant = $0 · Incumbent = $6M → (0, 6)",
          explanation:
            "Entrant avoids the $1M launch cost and Incumbent keeps the full monopoly.",
        },
        {
          label: "Enter → Accommodate terminal box",
          calculation: "Entrant = $3M − $1M = $2M · Incumbent = $3M → (2, 3)",
          explanation:
            "Both earn $3M operating profit, and Entrant nets out its $1M launch cost.",
        },
        {
          label: "Enter → Fight terminal box",
          calculation: "Entrant = $0 − $1M = −$1M · Incumbent = $0 → (−1, 0)",
          explanation:
            "A price war wipes out operating profit for both, leaving Entrant down its $1M entry outlay.",
        },
      ],
      resultTakeaway:
        "Every payoff in the entry tree maps directly to operating profit minus entry cost.",
    },
  },

  "w2-app-8": {
    plainIntuition:
      "Breaking terminal payoffs into components—monopoly margin, shared margin, price-war loss, and fixed entry fee—lets you immediately see which business lever (like lowering entry cost or raising war losses) changes the equilibrium.",
  },

  "w2-app-9": {
    plainIntuition:
      "Extending the tree by one stage after a Fight lets you model whether the Entrant exits or stays after a price war. Often, even a fierce initial war fails to deter entry if the Incumbent loses too much cash during the battle.",
    workedExample: {
      title: "Folding Back a 3-Stage Entry-Fight-Exit Tree",
      setup:
        "After Enter → Fight, Entrant chooses Stay (−1, −2) or Exit (−2, 4). If Incumbent Accommodates, payoffs are (3, 3). Staying Out pays (0, 6).",
      steps: [
        {
          label: "Stage 3 (Entrant after Fight)",
          calculation: "Compare Stay (−1) vs. Exit (−2) → Entrant chooses Stay",
          explanation:
            "Because −1 > −2, the Entrant will NOT fold even if the Incumbent fights.",
        },
        {
          label: "Stage 2 (Incumbent after Enter)",
          calculation: "Compare Accommodate (3) vs. Fight→Stay (−2) → Incumbent chooses Accommodate",
          explanation:
            "Knowing Fight leads to (−1, −2) instead of (−2, 4), Incumbent refuses to start a war.",
        },
        {
          label: "Stage 1 (Entrant at Root)",
          calculation: "Compare Enter→Accommodate (3) vs. Out (0) → Entrant chooses Enter",
          explanation:
            "SPE path: Enter → Accommodate, yielding (3, 3).",
        },
      ],
      resultTakeaway:
        "Adding a third stage shows why predatory wars fail unless the rival truly prefers exiting (−2) over enduring the fight.",
    },
  },

  "w2-app-10": {
    plainIntuition:
      "Comparing the simultaneous version of a game against its sequential version isolates the pure value of timing. Look at how much a player's equilibrium payoff rises (or falls) solely because they move first.",
    workedExample: {
      title: "Measuring the Exact Dollar Value of Moving First",
      setup:
        "In a technology standards Battle of the Sexes, Firm 1 prefers Standard A (3, 2) and Firm 2 prefers Standard B (2, 3); mismatch pays (0, 0).",
      steps: [
        {
          label: "Simultaneous benchmark",
          calculation: "Symmetric mixed equilibrium gives expected payoff = 6/5 = 1.2 each",
          explanation:
            "Without coordination, both risk mismatch and lose substantial value.",
        },
        {
          label: "Sequential tree (Firm 1 moves first)",
          calculation: "If Firm 1 locks Standard A, Firm 2 chooses A (2 > 0) → Payoffs (3, 2)",
          explanation:
            "Backward induction lets Firm 1 pick its favorite standard knowing Firm 2 will conform.",
        },
        {
          label: "Compute the timing gain",
          calculation: "Firm 1 gains 3 − 1.2 = +1.8 · Firm 2 also gains 2 − 1.2 = +0.8",
          explanation:
            "Moving first decisively favors Firm 1 while also removing costly coordination failure for Firm 2.",
        },
      ],
      resultTakeaway:
        "In coordination games, visible first-mover commitment locks in your preferred equilibrium and lifts both sides above uncoordinated mixing.",
    },
  },

  "w2-app-11": {
    plainIntuition:
      "Keep these Class 3 terms linked as a chain: every decision node opens a subgame, backward induction solves each subgame from the leaves up, and the surviving full contingency plan is the Subgame-Perfect Equilibrium.",
  },

  // ── CLASS 4 (week3): Best Responses & Pure-Strategy Nash Equilibrium ────
  "w3-app-1": {
    plainIntuition:
      "Almost every beginner mistake in matrix games comes from reading the wrong number in a cell. Lock in the universal convention: the FIRST number belongs to the Row player (left side), and the SECOND number belongs to the Column player (top).",
    workedExample: {
      title: "Reading Row and Column Payoffs Without Mixing Them Up",
      setup:
        "In cell (Expand, Hold), the matrix displays (12, 8) where Firm 1 is Row and Firm 2 is Column.",
      steps: [
        {
          label: "Read Row's payoff",
          calculation: "First number = 12 → Firm 1 (Row) earns 12",
          explanation:
            "When checking Row's best response, move VERTICALLY within one fixed column and compare only first numbers.",
        },
        {
          label: "Read Column's payoff",
          calculation: "Second number = 8 → Firm 2 (Column) earns 8",
          explanation:
            "When checking Column's best response, move HORIZONTALLY across one fixed row and compare only second numbers.",
        },
      ],
      resultTakeaway:
        "Row scans DOWN a column using first numbers; Column scans ACROSS a row using second numbers.",
    },
  },

  "w3-app-2": {
    plainIntuition:
      "Capacity games translate directly from inverse market demand P = a − b(q₁ + q₂): when both firms add capacity, total industry output surges, market price drops for every unit sold, and margins compress across the board.",
    workedExample: {
      title: "How Extra Industry Output Pushes Price Down",
      setup:
        "Inverse demand is P = 100 − (q₁ + q₂), and unit cost is c = 20. Each firm chooses Small (20 units) or Large (40 units).",
      steps: [
        {
          label: "Both choose Small (20, 20)",
          calculation: "Q = 40 → P = 100 − 40 = 60 → Margin = 60 − 20 = 40",
          explanation:
            "Each firm's profit = 40 × 20 = 800.",
        },
        {
          label: "One chooses Large, one Small (40, 20)",
          calculation: "Q = 60 → P = 100 − 60 = 40 → Margin = 40 − 20 = 20",
          explanation:
            "Large earns 20 × 40 = 800; Small earns 20 × 20 = 400.",
        },
        {
          label: "Both choose Large (40, 40)",
          calculation: "Q = 80 → P = 100 − 80 = 20 → Margin = 20 − 20 = 0",
          explanation:
            "Overcapacity floods the market and wipes out profit for both firms (0, 0).",
        },
      ],
      resultTakeaway:
        "Every unit you add hurts the market price on ALL your existing units—and all of your rival's units too.",
    },
  },

  "w3-app-3": {
    plainIntuition:
      "Once you plug capacity choices into the demand curve, notice how the resulting matrix can differ sharply from a Prisoner's Dilemma: if expanding against a Large rival destroys margins completely, Small can be the best response to Large.",
    workedExample: {
      title: "Checking Best Responses in a Capacity Matrix",
      setup:
        "Suppose P = 100 − Q, c = 20, and choices are Small (25 units) vs. Large (45 units).",
      steps: [
        {
          label: "Compute all four profit pairs",
          calculation: "(S,S): Q=50, P=50 → (750,750) · (L,S): Q=70, P=30 → (450,250) · (L,L): Q=90, P=10 → (−450,−450)",
          explanation:
            "Notice that at (L, L), price ($10) falls below unit cost ($20), producing negative profit.",
        },
        {
          label: "Compare Row when Col plays Small",
          calculation: "Small pays 750 vs. Large pays 450 → Best response is Small",
          explanation:
            "Here expanding floods price too far even against a Small rival.",
        },
        {
          label: "Compare Row when Col plays Large",
          calculation: "Small pays 250 vs. Large pays −450 → Best response is Small",
          explanation:
            "When capacities are extreme enough, restraint beats flooding the market.",
        },
      ],
      resultTakeaway:
        "Small changes in capacity increments can shift an industry between Prisoner's Dilemma, Chicken, and peaceful restraint—always compute the cells!",
    },
  },

  "w3-app-4": {
    plainIntuition:
      "A payoff number in a pure-strategy game is an ordinal ranking of net economic outcomes—higher means strictly preferred—not merely raw cash revenue. In pure strategies, adding 10 to every cell changes nothing about best responses.",
    pauseAndCheck: {
      prompt:
        "If every single payoff in a 2×2 pure-strategy game increases by +$5M due to a flat industry tax rebate, what happens to the set of pure-strategy Nash equilibria?",
      options: [
        "All equilibria shift toward more aggressive actions",
        "The set of pure-strategy Nash equilibria stays completely unchanged",
        "Equilibria disappear because payoffs are all positive",
      ],
      correctIndex: 1,
      correctFeedback:
        "Right. Adding a constant to every cell leaves every payoff comparison (a > b vs. a+5 > b+5) identical, so best responses never move.",
      incorrectFeedback:
        "Test an inequality: if 12 > 8 before the rebate, then 17 > 13 after the rebate. Uniform shifts never alter best responses.",
    },
  },

  "w3-app-5": {
    plainIntuition:
      "The underline method turns Nash hunting into a mechanical, zero-guesswork routine: hold your rival's move fixed, underline your highest payoff(s), and repeat for every column and every row. No intuition needed until the underlines are on the board.",
    workedExample: {
      title: "Mechanical Best-Response Underlining on a 2×2 Game",
      setup:
        "Matrix: (Up, Left)=(4, 2), (Up, Right)=(1, 5), (Down, Left)=(3, 6), (Down, Right)=(2, 3).",
      steps: [
        {
          label: "Row's best responses (scan down each column)",
          calculation: "Col=Left: max(4, 3) = 4 → underline 4 in (Up,Left). Col=Right: max(1, 2) = 2 → underline 2 in (Down,Right).",
          explanation:
            "We compare only FIRST numbers within each vertical column.",
        },
        {
          label: "Col's best responses (scan across each row)",
          calculation: "Row=Up: max(2, 5) = 5 → underline 5 in (Up,Right). Row=Down: max(6, 3) = 6 → underline 6 in (Down,Left).",
          explanation:
            "We compare only SECOND numbers across each horizontal row.",
        },
        {
          label: "Count double-underlined cells",
          calculation: "Zero cells have both numbers underlined!",
          explanation:
            "This game has NO pure-strategy Nash equilibrium—setting up Class 5's mixed strategies.",
        },
      ],
      resultTakeaway:
        "Every cell with BOTH numbers underlined is a pure-strategy Nash equilibrium; zero double-underlines means the game cycles in pure strategies.",
    },
  },

  "w3-app-6": {
    plainIntuition:
      "A Nash equilibrium is a mutual no-regret test: once you see what everyone else did, could you have done strictly better by switching your own choice alone? If the answer is 'No' for every player simultaneously, the cell is a Nash equilibrium.",
    workedExample: {
      title: "Running the Unilateral-Deviation Check",
      setup:
        "Test candidate cell (Small, Large) = (5, 9) in a game where (Large, Large) = (2, 4) and (Small, Small) = (7, 7).",
      steps: [
        {
          label: "Test Row's unilateral switch (hold Col at Large)",
          calculation: "Stay Small = 5 vs. Switch to Large = 2 → 5 ≥ 2 (No profitable deviation)",
          explanation:
            "Row has no regret playing Small against Large.",
        },
        {
          label: "Test Col's unilateral switch (hold Row at Small)",
          calculation: "Stay Large = 9 vs. Switch to Small = 7 → 9 ≥ 7 (No profitable deviation)",
          explanation:
            "Column also has no regret playing Large against Small.",
        },
      ],
      resultTakeaway:
        "Both unilateral checks pass, confirming (Small, Large) is a pure-strategy Nash equilibrium.",
    },
    pauseAndCheck: {
      prompt:
        "In a 2×2 game, cell (A, B) pays (6, 6). If Row switches alone to A', Row gets 8. If Col switches alone to B', Col gets 5. Is (A, B) a Nash equilibrium?",
      options: [
        "Yes, because Column has no incentive to deviate (6 > 5)",
        "No, because Row has a strictly profitable unilateral deviation (8 > 6)",
        "Yes, because (6, 6) gives the highest equal split",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exact. Nash equilibrium requires NO player to want to deviate; even one player preferring to switch breaks stability.",
      incorrectFeedback:
        "Check both players: Column is happy (6 > 5), but Row can jump from 6 to 8 by switching alone—so (A, B) cannot stay stable.",
    },
  },

  "w3-app-7": {
    plainIntuition:
      "Stability (Nash equilibrium) and collective prosperity (highest joint profit) are two completely different concepts. A cell can maximize total industry profit and still collapse immediately if one firm can grab a bigger slice by defecting.",
    pauseAndCheck: {
      prompt:
        "Suppose cell (X, X) yields total industry profit of $100M ($50M each), while cell (Y, Y) yields $60M ($30M each) and is the unique Nash equilibrium. Which statement is accurate?",
      options: [
        "Firms will naturally settle at (X, X) because $100M > $60M",
        "(Y, Y) is strategically stable even though it leaves $40M of joint value on the table",
        "The matrix must contain an arithmetic error because Nash equilibria always maximize total profit",
      ],
      correctIndex: 1,
      correctFeedback:
        "Spot on. Nash equilibrium predicts self-enforcing stability, not collective efficiency—that tension is why firms invest in contracts, norms, and repeated-game incentives.",
      incorrectFeedback:
        "Separate stability from joint value: if defecting from (X, X) pays one firm more than $50M, individual incentives pull the industry into the lower-profit equilibrium (Y, Y).",
    },
  },

  "w3-app-8": {
    plainIntuition:
      "Watch for three common traps when verifying Nash cells: checking joint switches (both players moving at once), confusing Row's and Column's coordinates, and stopping after finding one equilibrium when a game has two or more.",
  },

  "w3-app-9": {
    plainIntuition:
      "Class 4 equips you to solve games with zero dominant strategies: best-response functions capture optimal reactions, double underlines expose pure-strategy Nash equilibria, and multiplicity reveals where coordination matters.",
  },
};
