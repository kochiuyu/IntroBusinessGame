import type { SlideSelfStudyGuide } from "./curatedDecks/types";

/**
 * Self-study elaborations for Classes 9–12 (weeks 8–11):
 * - Plain-English intuition (all 36 substantive appendix slides)
 * - Step-by-step worked numerical walkthroughs on analytical & model-building slides
 * - Interactive Pause & Check self-tests on key extensions (3–4 per class)
 */
export const APPENDIX_SELF_STUDY_PART_3: Record<string, SlideSelfStudyGuide> = {
  // ── CLASS 9 (week8): Auction Design, Markets & Collusion ────────────────
  "w8-app-1": {
    plainIntuition:
      "Publishing itemized winning bids after every repeated auction feels transparent, yet it hands cartels a free enforcement monitor: conspirators can instantly spot who broke ranks and punish them in the next round. Keeping losing bids private starves collusion of its alarm bell.",
    workedExample: {
      title: "How Bid Transparency Enables Repeated-Auction Collusion",
      setup:
        "Two construction firms take turns bidding low on monthly city road tenders. Without transparency, cheating goes undetected for 3 months; with public bid logs, detection happens immediately.",
      steps: [
        {
          label: "With full public bid logs",
          calculation: "Cheat today → Immediate retaliation next month (low δ* sustains cartel)",
          explanation:
            "Every firm can audit whether its rival honored the rotation agreement.",
        },
        {
          label: "With sealed/anonymous winning summaries only",
          calculation: "Delayed detection raises effective temptation across multiple rounds",
          explanation:
            "Uncertainty about whether a loss came from a rival's cheat or a third bidder breaks cartel stability.",
        },
      ],
      resultTakeaway:
        "In repeated procurement, disclose only the minimum required for public accountability—never publish bidder-identified losing quotes.",
    },
  },

  "w8-app-2": {
    plainIntuition:
      "How a seller slices assets into lots—bundling adjacent spectrum licenses together vs. selling them separately, or staggering auctions over time—can create or destroy millions in synergy value. Bad packaging forces bidders to gamble on winning half a network (the exposure problem).",
    workedExample: {
      title: "Illustrating the Exposure Problem in Adjacent Licenses",
      setup:
        "A telecom values License A alone at $10M, License B alone at $10M, but the combined pair (A + B) at $30M due to seamless roaming.",
      steps: [
        {
          label: "If sold separately",
          calculation: "Bidding $14M on A risks paying $14M for a $10M standalone asset if you lose B",
          explanation:
            "Fear of getting stuck with an incomplete half-network causes bidders to bid cautiously.",
        },
        {
          label: "If combinatorial package bidding is allowed",
          calculation: "Telecom safely bids $30M on the bundle {A, B} with zero stranded-asset risk",
          explanation:
            "Package bidding lets synergistic buyers express full combined value without exposure fear.",
        },
      ],
      resultTakeaway:
        "When assets are strong complements, combinatorial or bundled lot design unlocks synergy value that separate sales leave behind.",
    },
  },

  "w8-app-3": {
    plainIntuition:
      "Across spectrum sales, digital ad auctions, and corporate procurement, the same design truth repeats: simple, incentive-compatible rules attract broader bidder participation—and broader participation almost always beats clever but fragile complexity.",
  },

  "w8-app-4": {
    plainIntuition:
      "Setting a reserve price r above your own cost is a calculated gamble: you knowingly risk leaving the item unsold if every bidder falls below r, in exchange for extracting extra revenue whenever the top bidder exceeds r while the second-highest bidder sits below r.",
    workedExample: {
      title: "Computing the Optimal Reserve Price With One Bidder",
      setup:
        "Seller's own cost is $0. One buyer has valuation v distributed uniformly on [$0, $100]. Choose reserve price r to maximize expected revenue.",
      steps: [
        {
          label: "Write sale probability at reserve r",
          calculation: "P(v ≥ r) = (100 − r) / 100",
          explanation:
            "Higher r lowers the chance the buyer accepts.",
        },
        {
          label: "Write expected revenue R(r) = r · P(v ≥ r)",
          calculation: "R(r) = r · (100 − r) / 100 = r − r² / 100",
          explanation:
            "Test r = $20 → $16; r = $50 → $25; r = $80 → $16.",
        },
        {
          label: "Find the peak (first derivative = 0)",
          calculation: "1 − 2r / 100 = 0  ⇒  r* = $50 (Expected revenue = $25)",
          explanation:
            "Remarkably, even with ZERO seller cost, the seller commits to walk away half the time to earn $25 instead of $0!",
        },
      ],
      resultTakeaway:
        "A credible reserve price trades occasional no-sale outcomes for higher revenue when competition is thin—and under Uniform [0, 100], r* = $50 stays optimal for ANY number of bidders!",
    },
    pauseAndCheck: {
      prompt:
        "In a second-price auction with two bidders whose valuations are $90 and $40, what happens to seller revenue when the seller sets a reserve price of r = $55?",
      options: [
        "Revenue stays $40 because the second bid sets the price",
        "Revenue jumps from $40 to $55 because the winner pays max(second bid, reserve)",
        "The item goes unsold because one bidder is below $55",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exact! The $90 bidder still wins and pays max($40, $55) = $55—capturing $15 extra revenue when the runner-up is weak.",
      incorrectFeedback:
        "In a second-price auction with a reserve price, the reserve acts as a floor bid: as long as the top bid exceeds r ($90 ≥ $55), the winner pays max(second bid, r) = $55.",
    },
  },

  "w8-app-5": {
    plainIntuition:
      "When quality matters alongside price (such as cloud SLAs, construction durability, or ad click-through rate), lowest-price-wins triggers a race to the bottom. A transparent scoring rule converts quality and price into one objective number so vendors compete on net value.",
    workedExample: {
      title: "Ranking Two Vendors Under a Quality-Price Scoring Rule",
      setup:
        "Buyer sets Score = 2.0 × Quality − Price (in $M). Vendor A offers Quality 80 at $110M; Vendor B offers Quality 65 at $85M.",
      steps: [
        {
          label: "Score Vendor A",
          calculation: "Score_A = 2.0(80) − 110 = 160 − 110 = 50",
          explanation:
            "High quality earns 160 value points before subtracting the $110M price.",
        },
        {
          label: "Score Vendor B",
          calculation: "Score_B = 2.0(65) − 85 = 130 − 85 = 45",
          explanation:
            "Vendor B is $25M cheaper, yet its 15-point quality deficit costs 30 value points.",
        },
      ],
      resultTakeaway:
        "Vendor A wins (50 > 45) despite charging more—and announcing the weight 2.0 beforehand incentivizes vendors to invest in quality wherever $1 of cost creates > $1 of buyer value.",
    },
  },

  "w8-app-6": {
    plainIntuition:
      "Selling multiple identical units (like Treasury bills or power blocks) introduces 'demand reduction': in a uniform-price auction, large bidders shade bids on their second or third unit so they don't push up the clearing price paid on their first unit.",
    workedExample: {
      title: "Uniform-Price vs. Pay-As-Bid on 2 Identical Units",
      setup:
        "2 units for sale. Bidder 1 bids $100 (Unit 1) and $60 (Unit 2). Bidder 2 bids $80 (Unit 1) and $50 (Unit 2). Top two winning bids are $100 and $80; highest losing bid is $60.",
      steps: [
        {
          label: "Under Uniform-Price (highest losing bid clears)",
          calculation: "Clearing price = $60 → Both winners pay $60 → Seller collects $120",
          explanation:
            "Notice Bidder 1's own second bid ($60) sets the price Bidder 1 pays on Unit 1—creating a strong incentive to shade that second bid down to $51!",
        },
        {
          label: "Under Pay-As-Bid (discriminatory)",
          calculation: "Bidder 1 pays $100, Bidder 2 pays $80 → Seller collects $180 (if bids stay fixed)",
          explanation:
            "In equilibrium, bidders shade EVERY unit toward the expected clearing price under Pay-As-Bid, narrowing the real revenue gap.",
        },
      ],
      resultTakeaway:
        "Multi-unit auctions break simple single-unit Vickrey truthfulness—large buyers strategically reduce demand on marginal units.",
    },
    pauseAndCheck: {
      prompt:
        "Why does a large bidder sometimes intentionally shade its bid on a SECOND unit in a uniform-price multi-unit auction?",
      options: [
        "Because lowering its marginal bid can lower the single clearing price it pays on ALL units it wins",
        "Because uniform-price auctions prohibit bidding on more than one unit",
        "Because shading guarantees winning both units",
      ],
      correctIndex: 0,
      correctFeedback:
        "Spot on! That is demand reduction: sacrificing a low-margin extra unit can save far more across the inframarginal units already won.",
      incorrectFeedback:
        "Think about the uniform clearing price: if your bid on Unit 2 sets the price paid on Unit 1, pushing that marginal bid down gives you a discount on Unit 1.",
    },
  },

  "w8-app-7": {
    plainIntuition:
      "Collusive bidding leaves distinct statistical fingerprints: suspiciously neat market-share rotations, bids clustered just above cost with wide gaps to the winner, or trailing bids containing strange rounding patterns used as signaling codes.",
    pauseAndCheck: {
      prompt:
        "Which empirical pattern across 24 monthly municipal tenders is the strongest red flag for a bid-rotation cartel?",
      options: [
        "Winning prices fall sharply whenever a new out-of-region contractor submits a bid",
        "Winning prices fluctuate with steel and fuel indices",
        "Different contractors win roughly in proportion to their capacity",
      ],
      correctIndex: 0,
      correctFeedback:
        "Correct. Sharp price drops upon outside entry—combined with stable high bids when only incumbents bid—is a classic hallmark of incumbent collusion.",
      incorrectFeedback:
        "Cost-driven price swings reflect normal markets; a sudden drop in incumbent quotes solely when an outsider enters indicates artificially inflated cartel bids.",
    },
  },

  "w8-app-8": {
    plainIntuition:
      "Design failures usually stem from optimizing one rule in isolation—like raising reserve prices so high that bidders stop bothering to prepare quotes, or using overly complex scoring formulas that vendors can game.",
  },

  "w8-app-9": {
    plainIntuition:
      "Class 9 turns you from a bidder into a market architect: reserves protect against thin markets, scoring rules align quality with price, and privacy + entry defend against collusion.",
  },

  // ── CLASS 10 (week9): Bargaining & Negotiation Strategy ─────────────────
  "w9-app-1": {
    plainIntuition:
      "Never confuse your reservation value (the walk-away floor tied to your BATNA) with your aspiration (the ambitious target you anchor toward). Your BATNA protects you from bad deals; your aspiration prevents you from leaving surplus on the table.",
    workedExample: {
      title: "Separating BATNA, Reservation Price, and Aspiration",
      setup:
        "You are selling a specialized logistics software license. Another buyer has already offered $180K cash (your BATNA), while you estimate the current prospect values it up to $260K.",
      steps: [
        {
          label: "Pin down Reservation Value (r_S)",
          calculation: "r_S = $180K (your walk-away floor)",
          explanation:
            "Any price below $180K is strictly worse than taking the outside offer today.",
        },
        {
          label: "Set a grounded Aspiration & Opening Anchor",
          calculation: "Aspiration ≈ $245K (anchored near the prospect's top value)",
          explanation:
            "Never open at $180K—opening near your BATNA hands the entire surplus to the buyer.",
        },
      ],
      resultTakeaway:
        "Improve your BATNA quietly to raise your floor, and anchor near the counterparty's ceiling to claim more of the ZOPA.",
    },
  },

  "w9-app-2": {
    plainIntuition:
      "The Zone of Possible Agreement (ZOPA) is simply the overlap between the lowest price the seller will accept and the highest price the buyer will pay. If the seller's floor exceeds the buyer's ceiling, no price-only deal exists—you must expand the pie with new issues or walk away.",
    workedExample: {
      title: "Computing ZOPA Width and Surplus Split",
      setup:
        "Seller reservation r_S = $180K; Buyer reservation r_B = $260K.",
      steps: [
        {
          label: "Check whether ZOPA exists",
          calculation: "r_B ($260K) > r_S ($180K) → Positive ZOPA of [$180K, $260K]",
          explanation:
            "Every dollar inside [$180K, $260K] makes both parties strictly better off than walking away.",
        },
        {
          label: "Compute total surplus created by agreement",
          calculation: "Surplus = r_B − r_S = $260K − $180K = $80K",
          explanation:
            "At a midpoint settlement of $220K, Seller gains +$40K above BATNA and Buyer gains +$40K below ceiling.",
        },
      ],
      resultTakeaway:
        "Bargaining is NOT about splitting $260K—it is about splitting the $80K surplus above both sides' disagreement values.",
    },
    pauseAndCheck: {
      prompt:
        "A seller's reservation value is $300K and a buyer's reservation value is $420K. If they settle at $390K, how much net surplus does each side capture above its walk-away option?",
      options: [
        "Seller captures $390K; Buyer captures $30K",
        "Seller captures $90K; Buyer captures $30K",
        "Seller captures $60K; Buyer captures $60K",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exact! Seller gains $390K − $300K = $90K above BATNA, and Buyer gains $420K − $390K = $30K below ceiling ($90K + $30K = $120K total ZOPA).",
      incorrectFeedback:
        "Measure surplus from each side's reservation point: Seller surplus = Price − r_S = $390K − $300K = $90K; Buyer surplus = r_B − Price = $420K − $390K = $30K.",
    },
  },

  "w9-app-3": {
    plainIntuition:
      "Symmetric Nash Bargaining does NOT split the total pie 50/50—it gives each side its disagreement payoff (d₁, d₂) first, and splits ONLY the remaining surplus 50/50. That is why every $1 improvement in your BATNA raises your final settlement by $0.50!",
    workedExample: {
      title: "Computing Nash Bargaining With Unequal BATNAs",
      setup:
        "Joint deal value S = $100M. Firm 1 has outside option d₁ = $40M; Firm 2 has outside option d₂ = $10M. Bargaining weights are equal (50/50).",
      steps: [
        {
          label: "Compute net surplus above outside options",
          calculation: "Net Surplus = S − d₁ − d₂ = 100 − 40 − 10 = $50M",
          explanation:
            "Both sides must first recover what they could earn alone.",
        },
        {
          label: "Split net surplus equally and add back BATNAs",
          calculation: "x₁ = 40 + 0.5(50) = $65M · x₂ = 10 + 0.5(50) = $35M",
          explanation:
            "Check total: $65M + $35M = $100M ✓.",
        },
        {
          label: "Test a +$10M jump in Firm 1's BATNA (d₁ = $50M)",
          calculation: "New Net Surplus = $40M → x₁ = 50 + 20 = $70M (+$5M gain!)",
          explanation:
            "Raising your own BATNA by $10M lifts your negotiated payoff by exactly half ($5M).",
        },
      ],
      resultTakeaway:
        "Formula: x₁* = d₁ + ½(S − d₁ − d₂). Better outside options directly tilt the negotiated split in your favor.",
    },
  },

  "w9-app-4": {
    plainIntuition:
      "Claiming 'I have a better offer' is cheap talk unless it is verifiable or credible. Real-world leverage comes from building genuine alternatives, timing offers cleanly, and trading across issues that the two sides value differently (like cash now vs. earnout later).",
  },

  "w9-app-5": {
    plainIntuition:
      "The Nash product (x₁ − d₁)(x₂ − d₂) is maximized when the two gains above disagreement are balanced—geometrically, it finds the point on the Pareto frontier where the product of the two surplus legs is largest.",
    workedExample: {
      title: "Maximizing the Nash Product Numerically",
      setup:
        "S = 100, d₁ = 40, d₂ = 10, so x₂ = 100 − x₁. Maximize N(x₁) = (x₁ − 40)(90 − x₁).",
      steps: [
        {
          label: "Evaluate three candidate splits",
          calculation: "At x₁=55: (15)(35)=525 · At x₁=65: (25)(25)=625 · At x₁=75: (35)(15)=525",
          explanation:
            "The product peaks sharply when both surplus gains equal 25.",
        },
        {
          label: "Confirm via calculus",
          calculation: "dN/dx₁ = (90 − x₁) − (x₁ − 40) = 130 − 2x₁ = 0  ⇒  x₁* = 65",
          explanation:
            "Calculus confirms the exact same $65M / $35M solution.",
        },
      ],
      resultTakeaway:
        "Maximizing the Nash product automatically enforces equal surplus gain above each player's BATNA.",
    },
  },

  "w9-app-6": {
    plainIntuition:
      "Graphically, the Nash Bargaining solution is the exact point where the highest rectangular hyperbola centered at (d₁, d₂) kisses the feasible payoff frontier. Shifting (d₁, d₂) rightward immediately slides the tangency point in Player 1's favor.",
  },

  "w9-app-7": {
    plainIntuition:
      "Weighted Nash Bargaining replaces 50/50 with bargaining power weights α and (1 − α), capturing asymmetries in patience, risk tolerance, or institutional leverage: Player 1 takes d₁ + α(S − d₁ − d₂).",
    workedExample: {
      title: "Weighted Nash Bargaining With α = 0.70",
      setup:
        "Use S = $100M, d₁ = $40M, d₂ = $10M (net surplus = $50M), with Player 1 holding bargaining weight α = 0.70.",
      steps: [
        {
          label: "Compute Player 1's share",
          calculation: "x₁* = 40 + 0.70(50) = 40 + 35 = $75M",
          explanation:
            "Player 1 captures 70% of the $50M net surplus on top of its $40M BATNA.",
        },
        {
          label: "Compute Player 2's share",
          calculation: "x₂* = 10 + 0.30(50) = 10 + 15 = $25M",
          explanation:
            "Check total: $75M + $25M = $100M ✓.",
        },
      ],
      resultTakeaway:
        "Both BATNA (d₁) and bargaining weight (α) raise your payout, but through distinct levers: BATNA shifts your floor; α enlarges your share of the ZOPA.",
    },
  },

  "w9-app-8": {
    plainIntuition:
      "In Rubinstein alternating-offers bargaining, delay shrinks the pie by δ₁ for Player 1 and δ₂ for Player 2. The more patient player can credibly wait out aggressive offers, capturing the lion's share IMMEDIATELY in Round 1 without any costly delay actually occurring!",
    workedExample: {
      title: "Computing Unequal-Patience Rubinstein Shares",
      setup:
        "Pie = $100M. Player 1 makes the first offer. Patient Player 1 has δ₁ = 0.90; impatient Player 2 has δ₂ = 0.60.",
      steps: [
        {
          label: "Plug into Rubinstein's exact formula s₁* = (1 − δ₂) / (1 − δ₁δ₂)",
          calculation: "Numerator = 1 − 0.60 = 0.40 · Denominator = 1 − (0.90)(0.60) = 1 − 0.54 = 0.46",
          explanation:
            "Notice how Player 2's impatience (small δ₂) expands the numerator directly.",
        },
        {
          label: "Compute shares",
          calculation: "s₁* = 0.40 / 0.46 = 86.96% ($86.96M) · s₂* = 13.04% ($13.04M)",
          explanation:
            "Player 2 accepts $13.04M right away because waiting one round gives Player 2 at most 0.60 × (what it could get next round), which is worth exactly $13.04M today!",
        },
      ],
      resultTakeaway:
        "Patience is bargaining power: raising δ₁ from 0.60 to 0.90 boosts Player 1's share dramatically even though agreement happens immediately in Round 1.",
    },
    pauseAndCheck: {
      prompt:
        "In a Rubinstein alternating-offers game where Player 1 moves first with equal patience δ₁ = δ₂ = 0.80, what share of the pie does Player 1 capture in equilibrium?",
      options: [
        "50.0% (exact even split)",
        "55.6% (using 1 / (1 + 0.8) = 1 / 1.8)",
        "80.0% (equal to the discount factor)",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exact! When δ₁ = δ₂ = δ, (1 − δ)/(1 − δ²) simplifies cleanly to 1/(1 + δ) = 1/1.8 ≈ 55.6%—the slight edge above 50% is the pure first-mover advantage.",
      incorrectFeedback:
        "Plug δ₁ = δ₂ = 0.8 into (1 − δ₂)/(1 − δ₁δ₂) = 0.2 / (1 − 0.64) = 0.2 / 0.36 = 5/9 ≈ 55.6%.",
    },
  },

  "w9-app-9": {
    plainIntuition:
      "Axiomatic Nash Bargaining asks 'What split satisfies fairness and efficiency axioms?' whereas Strategic Rubinstein Bargaining asks 'What survives backward induction when offers alternate over time?' Remarkably, as offers happen rapidly (δ → 1), both approaches converge to the exact same answer!",
  },

  "w9-app-10": {
    plainIntuition:
      "Real M&A, labor negotiations, and SaaS enterprise deals blend distributive price haggling with integrative value creation: whenever one side cares more about payment timing, risk guarantees, or exclusivity than the other, trading across issues expands the pie before dividing it.",
    pauseAndCheck: {
      prompt:
        "Why can adding a second issue (such as delivery speed or warranty length) unlock a deal even when Buyer and Seller initially had zero price overlap?",
      options: [
        "Because differences in how each side values the second issue create new joint surplus, shifting the ZOPA open",
        "Because adding issues confuses the opponent into miscalculating their BATNA",
        "Because multi-issue bargaining eliminates the need for reservation values",
      ],
      correctIndex: 0,
      correctFeedback:
        "Spot on. Giving the other side something that is cheap for you but valuable to them enlarges total surplus and creates a positive ZOPA.",
      incorrectFeedback:
        "Look for asymmetric valuations: if fast delivery costs the seller $10K but is worth $40K to the buyer, bundling it creates $30K of fresh joint value.",
    },
  },

  "w9-app-11": {
    plainIntuition:
      "The biggest negotiation blunders are treating a negotiation as fixed-pie before checking for tradeable issues, revealing your true BATNA too early, and failing to estimate the counterparty's impatience.",
  },

  "w9-app-12": {
    plainIntuition:
      "Class 10 connects every negotiation back to three quantitative anchors: ZOPA (whether a deal exists), BATNA (your disagreement floor), and Patience δ (how strongly you can hold out).",
  },

  // ── CLASS 11 (week10): Asymmetric Information, Adverse Selection & Signaling ──
  "w10-app-1": {
    plainIntuition:
      "In Akerlof's continuous Lemons market, even when buyers genuinely value EVERY single car more than sellers do, trade can still collapse to zero! Why? Because buyers can only pay the AVERAGE value of cars still for sale—which drives the highest-quality sellers out, lowering the average again in a death spiral.",
    workedExample: {
      title: "Watching a Continuous Lemons Market Unravel Step by Step",
      setup:
        "Used-car quality q is uniform on [0, $10K]. Sellers value a car at q; buyers value it at 1.2q (20% higher!). Buyers cannot see q.",
      steps: [
        {
          label: "Test if all cars [0, $10K] can trade",
          calculation: "Average quality = $5K → Max buyer price = 1.2 × $5K = $6K",
          explanation:
            "Every seller with q > $6K refuses to sell at $6K and exits the market!",
        },
        {
          label: "Recompute average for the remaining pool [0, $6K]",
          calculation: "New average = $3K → Max buyer price = 1.2 × $3K = $3.6K",
          explanation:
            "Now every seller with q > $3.6K exits too!",
        },
        {
          label: "Check the general cutoff q̄",
          calculation: "Buyer pays 1.2 × (q̄ / 2) = 0.6q̄ < q̄ for every q̄ > 0 ⇒ Market unravels to q̄ = 0!",
          explanation:
            "Because 0.6 < 1, no positive cutoff can ever hold—even though buyers value every car 20% more than sellers!",
        },
      ],
      resultTakeaway:
        "When buyer willingness-to-pay is less than 2× seller reservation under uniform quality, hidden quality completely destroys the market unless warranties or inspections restore trust.",
    },
    pauseAndCheck: {
      prompt:
        "In the continuous Lemons market with q uniform on [0, $10K] and seller value = q, what happens if buyers instead value cars at 2.2q?",
      options: [
        "The market still unravels completely to zero",
        "All cars trade because buyer willingness-to-pay for the full pool is 2.2 × $5K = $11K > $10K",
        "Only the bottom half of cars trade",
      ],
      correctIndex: 1,
      correctFeedback:
        "Exact! At 2.2q, buyers are willing to pay $11K for the average car, exceeding even the top seller's $10K reservation—so the entire market clears.",
      incorrectFeedback:
        "Check the full-pool average: E[q] = $5K. At 2.2q, buyer valuation of the average car is 2.2 × $5K = $11K, which beats even the best seller's $10K value.",
    },
  },

  "w10-app-2": {
    plainIntuition:
      "A signal separates high types from low types ONLY if it satisfies two simultaneous Incentive Compatibility (IC) inequalities: the High type must find the signal worth its cost, AND the Low type must find mimicking the signal too painful to copy.",
    workedExample: {
      title: "Finding the Separating Range for a Signal Level e*",
      setup:
        "Productivity wages: High type earns $100K, Low type earns $60K (wage premium = $40K). Cost of signal level e is c_H(e) = 5e for High types and c_L(e) = 10e for Low types (in $K).",
      steps: [
        {
          label: "Low type's No-Mimicking condition (IC_L)",
          calculation: "Wage gain ($40K) ≤ Low's cost (10e)  ⇒  e ≥ 4",
          explanation:
            "Any signal below e = 4 is too cheap—Low types would copy it and destroy separation.",
        },
        {
          label: "High type's Willingness-to-Signal condition (IC_H)",
          calculation: "Wage gain ($40K) ≥ High's cost (5e)  ⇒  e ≤ 8",
          explanation:
            "Above e = 8, signaling costs more than the $40K wage boost, so even High types refuse.",
        },
        {
          label: "Identify the separating window",
          calculation: "Any e* in [4, 8] sustains separation (most efficient separating signal is e* = 4)",
          explanation:
            "At e* = 4, High nets $100K − $20K = $80K while Low nets $60K (mimicking would net $100K − $40K = $60K).",
        },
      ],
      resultTakeaway:
        "Separation exists ONLY because of single-crossing: High types pay a lower marginal cost ($5K vs. $10K) per unit of the signal.",
    },
    pauseAndCheck: {
      prompt:
        "Using the same $40K wage premium, suppose High's signaling cost is 8e and Low's signaling cost is ALSO 8e. Can any signal level e* separate High types from Low types?",
      options: [
        "Yes, at e* = 5",
        "No—because whenever High finds the signal worthwhile (8e ≤ 40), Low finds copying it equally worthwhile",
        "Yes, as long as employers set e* > 10",
      ],
      correctIndex: 1,
      correctFeedback:
        "Spot on! Without a cost gap (single-crossing), any signal affordable to High types is immediately mimicked by Low types.",
      incorrectFeedback:
        "Test both inequalities with identical costs: High needs 8e ≤ 40 (e ≤ 5), while Low deterring needs 8e ≥ 40 (e ≥ 5). Identical costs eliminate any strict separating gap.",
    },
  },

  "w10-app-3": {
    plainIntuition:
      "You don't need heavy probability theory to use asymmetric-information models, yet seeing one quick Bayes' Rule calculation makes 'belief updating' concrete: observing a signal shifts your odds by comparing how likely that signal is from a High type vs. a Low type.",
    workedExample: {
      title: "Updating Beliefs After a Credible Audit Signal",
      setup:
        "Prior: 40% of startups are Strong, 60% are Weak. An audit passes 90% of Strong startups and only 20% of Weak startups. A startup passes!",
      steps: [
        {
          label: "Compute joint probabilities of passing",
          calculation: "P(Strong & Pass) = 0.40 × 0.90 = 0.36 · P(Weak & Pass) = 0.60 × 0.20 = 0.12",
          explanation:
            "Out of every 100 startups, 36 are Strong passers and 12 are Weak passers (48 passers total).",
        },
        {
          label: "Compute posterior probability P(Strong | Pass)",
          calculation: "0.36 / (0.36 + 0.12) = 0.36 / 0.48 = 75%",
          explanation:
            "Passing the audit lifts investor confidence from 40% all the way to 75%.",
        },
      ],
      resultTakeaway:
        "Bayes' Rule is just a ratio of passers: (Strong passers) / (All passers).",
    },
  },

  "w10-app-4": {
    plainIntuition:
      "In signaling, the INFORMED party moves first (e.g., offering a warranty). In screening, the UNINFORMED party moves first by designing a menu of contracts (like economy vs. business class, or high vs. low insurance deductibles) so customers voluntarily sort themselves.",
    workedExample: {
      title: "Designing a Two-Tier Insurance Deductible Menu",
      setup:
        "Safe drivers have 10% crash risk; Risky drivers have 40% crash risk on a $10,000 loss. Insurer offers Plan A (Full coverage, high premium) and Plan B ($2,000 deductible, lower premium).",
      steps: [
        {
          label: "Compare expected out-of-pocket deductible cost",
          calculation: "Safe driver expects 0.10 × $2,000 = $200 · Risky driver expects 0.40 × $2,000 = $800",
          explanation:
            "The exact same $2,000 deductible hurts Risky drivers 4× more than Safe drivers!",
        },
        {
          label: "Set the Plan B discount between $200 and $800 (e.g., $500 off)",
          calculation: "Safe saves $500 − $200 = +$300 (picks Plan B) · Risky loses $500 − $800 = −$300 (picks Plan A)",
          explanation:
            "Both driver types self-select honestly without the insurer ever asking them to confess their risk.",
        },
      ],
      resultTakeaway:
        "Smart screening menus attach a 'pain point' (deductible, restriction, wait time) that is far cheaper for one type to bear than the other.",
    },
    pauseAndCheck: {
      prompt:
        "Why do airlines often restrict cheaper fares with Saturday-night stays or non-refundable rules rather than simply asking passengers if they are business travelers?",
      options: [
        "To screen high-willingness-to-pay business flyers from leisure flyers using self-selection constraints",
        "Because business travelers prefer non-refundable tickets",
        "To signal that the airline's planes are newer",
      ],
      correctIndex: 0,
      correctFeedback:
        "Correct. Leisure flyers find fixed schedules cheap to tolerate, while flexible business flyers pay the premium—classic uninformed-party screening.",
      incorrectFeedback:
        "Ask who moves first: the airline (uninformed party) designs a menu of fare rules so high-value travelers voluntarily reveal themselves by paying for flexibility.",
    },
  },

  "w10-app-5": {
    plainIntuition:
      "In Spence's education model, a degree can earn a huge salary premium even if coursework taught zero job-specific skills—provided high-ability workers find earning the degree substantially less costly than low-ability workers.",
  },

  "w10-app-6": {
    plainIntuition:
      "IPO underpricing looks like issuers leaving free money on the table, yet asymmetric information explains why: informed institutional buyers only bid on good IPOs, leaving uninformed retail investors exposed to a Winner's Curse—unless average IPOs are intentionally discounted to keep everyone participating.",
  },

  "w10-app-7": {
    plainIntuition:
      "Keep three asymmetric-information errors off your radar: confusing adverse selection (hidden traits BEFORE contracting) with moral hazard (hidden effort AFTER contracting), forgetting single-crossing in signaling, and mixing up who moves first in signaling vs. screening.",
  },

  "w10-app-8": {
    plainIntuition:
      "Class 11's toolkit turns information gaps into solvable design choices: diagnose whether information is hidden before or after the deal, then deploy credible signals, self-selecting menus, or verification.",
  },

  // ── CLASS 12 (week11): Grand Synthesis & Strategic Architecture ─────────
  "w11-app-1": {
    plainIntuition:
      "This Phases I & II formula ledger compresses six classes into one exam-ready sheet: dominance inequalities, backward induction, best-response underlining, 2×2 indifference equations, commitment ceilings K_max, and the Grim-Trigger patience ratio δ*.",
    workedExample: {
      title: "Rapid 3-Formula Cross-Check on a Duopoly Strategy Memo",
      setup:
        "A market has stage payoffs (π_C = 10, π_D = 15, π_P = 5), entry deterrence value ($10M − $4M), and mixed-strategy rival payoffs (Top: 6 vs. 2; Bottom: 3 vs. 5).",
      steps: [
        {
          label: "Check Repeated Cooperation (Class 7)",
          calculation: "δ* = (15 − 10) / (15 − 5) = 5 / 10 = 0.50",
          explanation:
            "Immediate check of whether long-run interaction supports pricing discipline.",
        },
        {
          label: "Check Commitment Budget (Class 6)",
          calculation: "K_max = $10M − $4M = $6M",
          explanation:
            "Caps defensive capital spending before building capacity.",
        },
        {
          label: "Check Indifference Mixing (Class 5)",
          calculation: "2 + 4p = 5 − 2p  ⇒  p* = 0.50",
          explanation:
            "Pins down equilibrium promotion frequency when pure strategies cycle.",
        },
      ],
      resultTakeaway:
        "Having all Phase I–II thresholds side by side lets you verify which strategic lever actually binds in under two minutes.",
    },
  },

  "w11-app-2": {
    plainIntuition:
      "This Phase III ledger links market design, negotiation, and information economics: first-price shading b* = ((n−1)/n)v, reserve pricing, Nash Bargaining x₁ = d₁ + α(S − d₁ − d₂), Rubinstein shares (1 − δ₂)/(1 − δ₁δ₂), and signaling IC bounds.",
    workedExample: {
      title: "Linking Auction Shading and Bargaining Leverage Side by Side",
      setup:
        "Compare (A) bidding in a 5-bidder Uniform [0, $100] first-price auction with v = $80, vs. (B) bargaining over a $100M pie with BATNAs ($20M, $10M) and equal power.",
      steps: [
        {
          label: "Auction bid (Class 8)",
          calculation: "b* = (4/5) × $80 = $64 (shades by $16)",
          explanation:
            "Competition from 4 rivals forces you to bid 80% of value.",
        },
        {
          label: "Bargaining outcome (Class 10)",
          calculation: "Net surplus = 100 − 20 − 10 = $70M → x₁* = 20 + 35 = $55M",
          explanation:
            "One-on-one bilateral negotiation anchors directly on outside options instead of rival bid distributions.",
        },
      ],
      resultTakeaway:
        "Notice the strategic bridge: running an auction among 5 buyers is literally the seller's way of manufacturing a stronger BATNA!",
    },
  },

  "w11-app-3": {
    plainIntuition:
      "Great strategists don't merely play the given game well—they pick the right lever to RESHAPE it: change timing (Class 3), tie your own hands (Class 6), make interaction repeated (Class 7), switch from bargaining to an auction (Classes 8–10), or add a screening menu (Class 11).",
    pauseAndCheck: {
      prompt:
        "A seller currently negotiates one-on-one with a single buyer who has high patience and captures 75% of the ZOPA. Which structural move from the course best shifts leverage back to the seller?",
      options: [
        "Invite two additional qualified bidders and shift from bilateral bargaining to a structured auction with a reserve price",
        "Lower the seller's own reservation price to speed up agreement",
        "Share the seller's exact cost sheet without inviting other buyers",
      ],
      correctIndex: 0,
      correctFeedback:
        "Exactly! Adding even one or two competing bidders converts weak bilateral bargaining power into competitive auction leverage—and raises your BATNA simultaneously.",
      incorrectFeedback:
        "Remember the Bulow–Klemperer insight bridging Classes 8–10: attracting additional competing bidders typically outperforms fine-tuning bilateral haggling with a single buyer.",
    },
  },

  "w11-app-4": {
    plainIntuition:
      "The exact same patience parameter δ powers two seemingly unrelated classes: in Class 7, high δ makes rivals fear future retaliation (sustaining cooperation); in Class 10, high δ makes you willing to wait out low offers (raising your Rubinstein share).",
    workedExample: {
      title: "Tracing One Parameter (δ = 0.90) Across Classes 7 and 10",
      setup:
        "Suppose a well-capitalized firm has a low cost of capital, giving it a high patience factor δ₁ = 0.90, while a cash-tight rival has δ₂ = 0.60.",
      steps: [
        {
          label: "Effect in Repeated Competition (Class 7)",
          calculation: "δ₁ = 0.90 easily exceeds δ* = 0.50, while rival's δ₂ = 0.60 is closer to breaking",
          explanation:
            "Patience helps the strong firm value long-term peace, yet a financially stressed rival (low δ₂) is the likeliest to panic and cut prices.",
        },
        {
          label: "Effect in Bilateral Bargaining (Class 10)",
          calculation: "s₁* = (1 − 0.60) / (1 − 0.54) = 87.0% vs. s₂* = 13.0%",
          explanation:
            "In negotiations, that exact same patience asymmetry hands 87% of the pie to the patient firm.",
        },
      ],
      resultTakeaway:
        "Cash runway and low borrowing costs don't just help finance—they raise δ, which reshapes both tacit pricing stability and bargaining power.",
    },
    pauseAndCheck: {
      prompt:
        "When a competitor runs dangerously low on cash (its discount factor δ drops sharply), what are the dual predictions across Class 7 (repeated pricing) and Class 10 (bargaining)?",
      options: [
        "The competitor becomes MORE tempted to defect in repeated pricing AND WEAKER in Rubinstein bargaining",
        "The competitor becomes MORE cooperative in repeated pricing AND STRONGER in bargaining",
        "Lowering δ only affects bargaining and has no effect on repeated games",
      ],
      correctIndex: 0,
      correctFeedback:
        "Spot on! Impatience makes future punishment less scary (fueling short-term price cutting) while making delay in negotiations more painful (weakening bargaining share).",
      incorrectFeedback:
        "Trace low δ in both formulas: in Class 7, low δ falls below δ* (triggering defection); in Class 10, low δ₂ pushes s₁* = (1−δ₂)/(1−δ₁δ₂) up against the impatient firm.",
    },
  },

  "w11-app-5": {
    plainIntuition:
      "Hidden information is the common thread across the final third of the course: the Winner's Curse in common-value auctions (Class 8), reserve-price screening (Class 9), hidden BATNAs in bargaining (Class 10), and adverse selection / signaling (Class 11) are all faces of the exact same selection logic.",
    pauseAndCheck: {
      prompt:
        "What deep mechanism links the Winner's Curse in a common-value auction (Class 8) with Akerlof's Market for Lemons (Class 11)?",
      options: [
        "Both involve adverse selection: the fact that the other side is willing to trade (or that you outbid everyone) conveys negative statistical information about value",
        "Both occur only when players have identical valuations",
        "Both are solved automatically by switching to a first-price sealed auction",
      ],
      correctIndex: 0,
      correctFeedback:
        "Exact! Conditioning on the event of trade—'Why did they say yes to my price?'—is the unifying insight linking auctions and adverse selection.",
      incorrectFeedback:
        "Ask what winning or closing a trade tells you: in both settings, selection filters for cases where you overestimated or the counterparty holds a lower-quality asset.",
    },
  },

  "w11-app-6": {
    plainIntuition:
      "Reviewing the course's top recurring errors before an exam or real business decision works like a pilot's pre-flight checklist: verify timing vs. information, check unilateral deviations, test post-move credibility, respect single-crossing, and never ignore selection.",
  },

  "w11-app-7": {
    plainIntuition:
      "Use this master glossary as your final synthesis check: if you can explain each term in one plain-English sentence and link it to a real business mechanism, you own the full strategic toolkit of the course.",
  },
};
