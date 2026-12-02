import type { GlossaryEntry } from "./expositionData";

// ============================================================================
// COMPREHENSIVE 12-CLASS GLOSSARY EXPANSION (+56 TERMS => 108 TOTAL)
// ============================================================================
// Every entry below is distinct from the 52 core entries in expositionData.ts
// and expositionExpansionData.ts, grounded directly in Classes 1–12 lecture
// decks, Key Terms Quick Reference tables, and Appendix self-study extensions.
// Aliases use exact multi-word domain phrases or unambiguous uppercase acronyms
// to preserve calm inline highlighting density across slides and notes.
// ============================================================================

export const COMPREHENSIVE_GLOSSARY_EXPANSION: GlossaryEntry[] = [
  // --------------------------------------------------------------------------
  // Class 1 (weekId: 0) — Strategic Diagnosis & Foundations (+5 => 9 total)
  // --------------------------------------------------------------------------
  {
    id: "five-step-strategic-diagnosis",
    term: "5-Step Strategic Diagnosis",
    aliases: ["strategic diagnosis framework", "5-step diagnosis", "five-step diagnosis"],
    shortDefinition:
      "The structured modeling sequence applied before choosing any action: identify players, map available actions, verify move timing and information, specify payoffs, and check equilibrium stability.",
    formulaLatex:
      "\\text{Players} \\to \\text{Actions} \\to \\text{Timing \\& Info} \\to \\text{Payoffs} \\to \\text{Equilibrium}",
    strategicTakeaway:
      "Never jump straight to a solution concept; most costly business forecasting errors stem from misdiagnosing who the active players are or whether moves are truly sequential.",
    relatedWeekId: 0,
  },
  {
    id: "payoff-matrix",
    term: "Payoff Matrix",
    aliases: ["bimatrix", "payoff table"],
    shortDefinition:
      "A tabular grid summarizing a two-player simultaneous game where rows represent Player 1's strategies, columns represent Player 2's strategies, and each cell lists the payoff pair (Row, Column).",
    formulaLatex:
      "(u_1(r_i, c_j),\\; u_2(r_i, c_j)) \\quad \\text{for } r_i \\in S_1,\\; c_j \\in S_2",
    strategicTakeaway:
      "Read a payoff matrix one player at a time: hold a column fixed and compare first (Row) numbers vertically, then hold a row fixed and compare second (Column) numbers horizontally.",
    relatedWeekId: 0,
  },
  {
    id: "boundary-condition",
    term: "Boundary Condition",
    aliases: ["boundary conditions", "assumption sensitivity", "reversal condition"],
    shortDefinition:
      "The critical parameter threshold or structural assumption beyond which a game's equilibrium prediction flips to a different strategic regime.",
    formulaLatex:
      "\\theta \\ge \\theta^* \\implies s^* = s_A, \\qquad \\theta < \\theta^* \\implies s^* = s_B",
    strategicTakeaway:
      "A rigorous executive recommendation never stops at one equilibrium—it names the exact cost, patience, or demand threshold that would reverse the verdict.",
    relatedWeekId: 0,
  },
  {
    id: "cardinal-vs-ordinal-payoffs",
    term: "Cardinal vs. Ordinal Payoffs",
    aliases: ["ordinal payoffs", "cardinal payoffs", "ordinal ranking"],
    shortDefinition:
      "Ordinal payoffs capture only preference rankings (which outcome beats which), whereas cardinal payoffs measure exact numeric intervals needed for expected-value calculations and risk trade-offs.",
    formulaLatex:
      "u(A) > u(B) \\text{ (ordinal)} \\quad \\text{vs.} \\quad \\mathbb{E}[u] = p\\,u(A) + (1-p)\\,u(B) \\text{ (cardinal)}",
    strategicTakeaway:
      "Strict dominance and backward induction require only ordinal rankings, but mixed strategies, auctions, and bargaining splits depend critically on exact cardinal dollar gaps.",
    relatedWeekId: 0,
  },
  {
    id: "zero-sum-vs-non-zero-sum",
    term: "Zero-Sum vs. Non-Zero-Sum Game",
    aliases: ["zero-sum game", "constant-sum game", "non-zero-sum", "variable-sum game"],
    shortDefinition:
      "In a zero-sum game, one player's gain equals the rival's exact loss; in a non-zero-sum game, total surplus can grow through cooperation or shrink through destructive conflict.",
    formulaLatex:
      "\\text{Zero-sum: } \\sum_{i \\in N} u_i(s) = 0 \\quad \\text{vs.} \\quad \\text{Non-zero-sum: } \\sum_{i \\in N} u_i(s) \\text{ varies with } s",
    strategicTakeaway:
      "Most business competition is non-zero-sum: treating a partner negotiation or mature duopoly as pure zero-sum warfare destroys joint surplus you could have shared.",
    relatedWeekId: 0,
  },

  // --------------------------------------------------------------------------
  // Class 2 (weekId: 1) — Dominance & Prisoner's Dilemma (+5 => 9 total)
  // --------------------------------------------------------------------------
  {
    id: "strictly-dominated-strategy",
    term: "Strictly Dominated Strategy",
    aliases: ["strictly dominated", "strictly dominated action", "dominated strategy"],
    shortDefinition:
      "An action that yields a strictly lower payoff than some alternative strategy regardless of what rivals choose, so a rational player will never select it.",
    formulaLatex:
      "\\exists\\, s_i' \\in S_i : u_i(s_i', s_{-i}) > u_i(s_i, s_{-i}) \\quad \\forall s_{-i} \\in S_{-i}",
    strategicTakeaway:
      "Before estimating rival probabilities, eliminate strictly dominated options first—crossing out no-win moves simplifies both your own choices and your forecast of competitors.",
    relatedWeekId: 1,
  },
  {
    id: "simultaneous-move",
    term: "Simultaneous Move",
    aliases: ["simultaneous-move game", "simultaneous moves", "simultaneous game"],
    shortDefinition:
      "A strategic timing structure in which players commit to their actions without observing the rival's current choice—even if decisions occur on different calendar dates.",
    formulaLatex:
      "I_2 = \\{h(a_1) : a_1 \\in A_1\\} \\implies a_2 \\text{ cannot condition on } a_1",
    strategicTakeaway:
      "Simultaneity is about information, not clock time: two firms setting annual ad budgets weeks apart still play a simultaneous game if neither sees the other's finalized spend.",
    relatedWeekId: 1,
  },
  {
    id: "tragedy-of-the-commons",
    term: "Tragedy of the Commons",
    aliases: ["common-pool dilemma", "commons dilemma", "over-extraction"],
    shortDefinition:
      "A multi-player Prisoner's Dilemma over a shared finite resource where each user captures the full private gain of extra usage while externalizing depletion costs onto everyone else.",
    formulaLatex:
      "MR_i(q_i) = MC_i^{\\text{private}} < MC^{\\text{social}} \\implies Q^{\\text{NE}} > Q^{\\text{efficient}}",
    strategicTakeaway:
      "Shared resources—from fisheries and ad-impression clutter to cloud bandwidth—degrade unless governed by clear property rights, quotas, usage fees, or mutual monitoring.",
    relatedWeekId: 1,
  },
  {
    id: "free-rider-problem",
    term: "Free-Rider Problem",
    aliases: ["free riding", "free-riding", "public-good dilemma"],
    shortDefinition:
      "Under-provision of a shared benefit because each participant can enjoy the collective outcome without paying the private cost of contributing.",
    formulaLatex:
      "u_i(\\text{Shirk}, C_{-i}) > u_i(\\text{Contribute}, C_{-i}) \\implies \\text{under-investment in public good}",
    strategicTakeaway:
      "When industry standards, dealer showrooms, or team projects invite free riding, align incentives via exclusive territories, co-op rebates, or verifiable contribution milestones.",
    relatedWeekId: 1,
  },
  {
    id: "efficiency-vs-stability",
    term: "Individual Incentives vs. Collective Performance",
    aliases: ["incentive-efficiency gap", "collective optimality", "price of anarchy"],
    shortDefinition:
      "The structural tension in strategic games where individually rational best responses produce a stable equilibrium whose total joint payoff is strictly lower than the cooperative optimum.",
    formulaLatex:
      "\\sum_{i \\in N} u_i(s^{\\text{NE}}) < \\max_{s \\in S} \\sum_{i \\in N} u_i(s)",
    strategicTakeaway:
      "Never assume profit-maximizing rivals automatically land on the highest-margin industry outcome; diagnose whether unilateral deviation incentives force everyone into a worse equilibrium.",
    relatedWeekId: 1,
  },

  // --------------------------------------------------------------------------
  // Class 3 (weekId: 2) — Sequential Games & Backward Induction (+5 => 9 total)
  // --------------------------------------------------------------------------
  {
    id: "credible-threat",
    term: "Credible vs. Non-Credible Threat",
    aliases: ["credible threat", "non-credible threat", "empty threat"],
    shortDefinition:
      "A threat is credible only if carrying it out remains optimal for the threatener once the rival actually triggers the relevant decision node; otherwise it is an empty bluff that rational rivals ignore.",
    formulaLatex:
      "u_I(\\text{Fight} \\mid \\text{Enter}) \\ge u_I(\\text{Accommodate} \\mid \\text{Enter})",
    strategicTakeaway:
      "Test every competitor warning at the moment of truth: if executing a price war would hurt the incumbent more than accommodating entry, a sophisticated entrant will call the bluff.",
    relatedWeekId: 2,
  },
  {
    id: "action-vs-strategy",
    term: "Action vs. Strategy (Contingent Plan)",
    aliases: ["contingent plan", "complete contingent plan", "action vs. strategy"],
    shortDefinition:
      "An action is a single choice at one decision node, whereas a strategy is a complete contingent plan specifying what a player will do at every information set they could ever reach—even off the equilibrium path.",
    formulaLatex:
      "s_i : \\mathcal{I}_i \\to A_i, \\quad s_i(I) \\in A(I) \\;\\forall I \\in \\mathcal{I}_i",
    strategicTakeaway:
      "Off-equilibrium contingencies still shape on-equilibrium behavior: what a rival expects you to do if they deviate determines whether they deviate in the first place.",
    relatedWeekId: 2,
  },
  {
    id: "first-mover-advantage",
    term: "First-Mover Advantage",
    aliases: ["first-mover", "pioneer advantage", "leader advantage"],
    shortDefinition:
      "A structural payoff gain earned by moving first when an early visible commitment locks in scarce capacity, customers, or standards and forces followers into a less profitable best response.",
    formulaLatex:
      "u_1\\big(a_1^*, BR_2(a_1^*)\\big) > u_1^{\\text{simultaneous}}",
    strategicTakeaway:
      "Moving first pays off only when your early move is observable, difficult to reverse, and induces rivals to accommodate rather than undercut you.",
    relatedWeekId: 2,
  },
  {
    id: "second-mover-advantage",
    term: "Second-Mover Advantage",
    aliases: ["second-mover", "fast-follower advantage", "wait-and-see advantage"],
    shortDefinition:
      "A structural payoff gain earned by moving second when waiting resolves demand or technology uncertainty, reveals the pioneer's commitment, or lets the follower undercut a rigid leader.",
    formulaLatex:
      "\\mathbb{E}\\big[u_2\\big(a_1, BR_2(a_1)\\big)\\big] > u_2^{\\text{lead}}",
    strategicTakeaway:
      "Do not rush to be first in price-sensitive or uncertain-demand markets; letting a pioneer educate the market and reveal pricing lets a nimble follower capture superior margin.",
    relatedWeekId: 2,
  },
  {
    id: "centipede-game",
    term: "Centipede Game",
    aliases: ["centipede paradox", "multi-stage stopping game"],
    shortDefinition:
      "A finite sequential game where two players alternate between passing to grow a shared pot or grabbing the larger share immediately; backward induction predicts immediate defection at Node 1 despite large mutual gains from continuing.",
    formulaLatex:
      "\\text{SPNE: Grab at } t = 1 \\quad \\text{despite } u_i(\\text{Pass to } T) \\gg u_i(\\text{Grab at } 1)",
    strategicTakeaway:
      "The Centipede Game exposes the fragility of long backward-induction chains: even a tiny probability that a partner reciprocates can unlock substantial multi-round cooperation.",
    relatedWeekId: 2,
  },

  // --------------------------------------------------------------------------
  // Class 4 (weekId: 3) — Simultaneous Nash & Oligopoly (+4 => 11 total)
  // --------------------------------------------------------------------------
  {
    id: "stag-hunt",
    term: "Stag Hunt (Payoff vs. Risk Dominance)",
    aliases: ["Stag Hunt", "risk dominance", "payoff dominance", "assurance game"],
    shortDefinition:
      "A coordination game with two pure Nash Equilibria—a high-payoff cooperative equilibrium (Stag, Stag) and a safer low-payoff equilibrium (Hare, Hare)—creating a tension between reward and strategic risk.",
    formulaLatex:
      "\\text{NE} = \\{(\\text{Stag}, \\text{Stag}),\\; (\\text{Hare}, \\text{Hare})\\}, \\quad u(\\text{Stag}, \\text{Stag}) > u(\\text{Hare}, \\text{Hare})",
    strategicTakeaway:
      "Unlike a Prisoner's Dilemma, Stag Hunt players want to cooperate if they trust each other; clear public milestones, co-investment, and communication shift expectations to the high-value equilibrium.",
    relatedWeekId: 3,
  },
  {
    id: "battle-of-the-sexes",
    term: "Battle of the Sexes (Standards Coordination)",
    aliases: ["Battle of the Sexes", "standards battle", "asymmetric coordination"],
    shortDefinition:
      "A coordination game with two pure Nash Equilibria where both players prefer coordinating on the same standard over mismatching, yet disagree on which standard is better.",
    formulaLatex:
      "\\text{NE} = \\{(A, A),\\; (B, B)\\} \\text{ with } u_1(A,A) > u_1(B,B) \\text{ and } u_2(B,B) > u_2(A,A)",
    strategicTakeaway:
      "In format wars (EV chargers, streaming codecs, enterprise protocols), early installed base, alliance endorsements, or side payments break the deadlock before rivals fracture the market.",
    relatedWeekId: 3,
  },
  {
    id: "game-of-chicken",
    term: "Game of Chicken (Hawk–Dove)",
    aliases: ["Game of Chicken", "Hawk-Dove", "Hawk–Dove", "brinkmanship game"],
    shortDefinition:
      "An anti-coordination game where mutual aggression causes disaster for both players, creating two asymmetric pure equilibria in which one player stands firm and the other yields.",
    formulaLatex:
      "\\text{NE} = \\{(\\text{Hawk}, \\text{Dove}),\\; (\\text{Dove}, \\text{Hawk})\\}, \\quad u(\\text{Hawk}, \\text{Hawk}) \\text{ worst}",
    strategicTakeaway:
      "In high-stakes brinkmanship—such as two entrants fighting over a one-firm market—credibly removing your own steering wheel forces a rational rival to swerve.",
    relatedWeekId: 3,
  },
  {
    id: "hotelling-differentiation",
    term: "Hotelling Product Differentiation",
    aliases: ["Hotelling model", "spatial differentiation", "linear city model"],
    shortDefinition:
      "A model of horizontal differentiation along a spectrum of customer tastes where firms balance locating near the dense center to capture share against separating to soften price competition.",
    formulaLatex:
      "p_1^* = p_2^* = c + t, \\qquad \\pi_i^* = \\frac{t}{2} \\quad \\text{(maximal differentiation)}",
    strategicTakeaway:
      "Differentiating along product features, brand identity, or geography raises customer switching friction (t) and rescues margins from Bertrand price collapse.",
    relatedWeekId: 3,
  },

  // --------------------------------------------------------------------------
  // Class 5 (weekId: 4) — Mixed Strategies & Indifference (+4 => 8 total)
  // --------------------------------------------------------------------------
  {
    id: "pure-strategy",
    term: "Pure Strategy",
    aliases: ["pure strategies", "pure-strategy", "deterministic strategy"],
    shortDefinition:
      "A deterministic choice that selects one specific action with 100% probability at every decision point, without intentional randomization.",
    formulaLatex:
      "\\sigma_i(s_i^*) = 1 \\quad \\text{and} \\quad \\sigma_i(s_i) = 0 \\;\\forall s_i \\ne s_i^*",
    strategicTakeaway:
      "Pure strategies work when an equilibrium is self-enforcing even when fully anticipated; switch to mixing only when being predictable allows a rival to counter-exploit you.",
    relatedWeekId: 4,
  },
  {
    id: "expected-payoff",
    term: "Expected Payoff",
    aliases: ["expected utility", "expected payoffs", "probability-weighted payoff"],
    shortDefinition:
      "The probability-weighted average of a player's payoffs across all possible outcomes induced by mixed strategies or uncertainty.",
    formulaLatex:
      "\\mathbb{E}[u_i(\\sigma_i, \\sigma_{-i})] = \\sum_{s \\in S} \\left(\\prod_{j \\in N} \\sigma_j(s_j)\\right) u_i(s)",
    strategicTakeaway:
      "In randomized promotion schedules and uncertain tenders, evaluate candidate strategies by their expected payoff across scenarios rather than best-case outcomes alone.",
    relatedWeekId: 4,
  },
  {
    id: "minimax-security-level",
    term: "Minimax & Security Level",
    aliases: ["minimax strategy", "maximin strategy", "security level", "minimax theorem"],
    shortDefinition:
      "A player's maximin (security) strategy maximizes the worst-case guaranteed payoff against any rival action; in two-player zero-sum games, von Neumann's Minimax Theorem guarantees this coincides with Nash Equilibrium.",
    formulaLatex:
      "v_i = \\max_{\\sigma_i \\in \\Delta(S_i)} \\min_{\\sigma_{-i} \\in \\Delta(S_{-i})} \\mathbb{E}[u_i(\\sigma_i, \\sigma_{-i})]",
    strategicTakeaway:
      "Use security-level thinking for worst-case risk floors and zero-sum adversarial defense, while remembering that in non-zero-sum business games maximin can be overly defensive.",
    relatedWeekId: 4,
  },
  {
    id: "matching-pennies",
    term: "Matching Pennies",
    aliases: ["purely antagonistic game", "cycling best responses"],
    shortDefinition:
      "The canonical 2×2 zero-sum game with strictly opposite interests and cycling pure best responses, possessing no pure-strategy Nash Equilibrium and a unique 50/50 mixed-strategy equilibrium.",
    formulaLatex:
      "p^* = q^* = \\frac{1}{2}, \\qquad \\mathbb{E}[u_1] = \\mathbb{E}[u_2] = 0",
    strategicTakeaway:
      "Whenever best responses form a closed loop around a payoff matrix, no deterministic playbook is stable—look immediately for the mixed-strategy indifference point.",
    relatedWeekId: 4,
  },

  // --------------------------------------------------------------------------
  // Class 6 (weekId: 5) — Strategic Commitment & Credibility (+5 => 9 total)
  // --------------------------------------------------------------------------
  {
    id: "sunk-cost",
    term: "Sunk Cost & Irreversibility",
    aliases: ["sunk cost", "sunk costs", "pure sunk cost", "sunk-cost fallacy"],
    shortDefinition:
      "An expenditure already incurred that cannot be recovered regardless of future actions; while irrelevant once spent in isolation, visibly sinking capacity costs beforehand can credibly alter future marginal incentives.",
    formulaLatex:
      "MC_{\\text{post}}(q \\le K) < MC_{\\text{uncommitted}}(q) \\implies \\text{shifts } BR_I \\text{ outward}",
    strategicTakeaway:
      "Never throw good money after bad because of past sunk costs—yet recognize that deliberately sinking irreversible capacity upfront can deter rivals by lowering your future marginal cost of fighting.",
    relatedWeekId: 5,
  },
  {
    id: "commitment-device",
    term: "Commitment Device",
    aliases: ["commitment devices", "irreversible commitment", "hostage exchange"],
    shortDefinition:
      "A concrete contractual, operational, or financial mechanism—such as irreversible plant capacity, penalty clauses, escrow bonds, or public reputation stakes—that binds your future self to follow through.",
    formulaLatex:
      "K \\text{ is effective} \\iff \\text{visible, irreversible, and alters } BR_I(\\cdot)",
    strategicTakeaway:
      "Check three tests before funding any commitment device: can the rival observe it, is it genuinely costly to unwind, and does it actually change your post-entry optimal action?",
    relatedWeekId: 5,
  },
  {
    id: "entry-deterrence",
    term: "Entry Deterrence & Limit Pricing",
    aliases: ["entry deterrence", "limit pricing", "predatory pricing", "blockaded entry"],
    shortDefinition:
      "Strategic actions by an incumbent—such as pre-emptive capacity expansion, long-term customer lock-in, or low limit pricing—designed to make post-entry profits negative for potential rivals.",
    formulaLatex:
      "\\pi_E\\big(q_E^*(K_I), K_I\\big) - F_E \\le 0 \\implies \\text{Entry Deterred}",
    strategicTakeaway:
      "Entry deterrence is not always optimal: always compare the profit of accommodating entry against the cost of holding excess capacity or slashing prices to keep the entrant out.",
    relatedWeekId: 5,
  },
  {
    id: "commitment-profitability",
    term: "Commitment Profitability Condition",
    aliases: ["profitability condition", "net commitment payoff", "deterrence profitability"],
    shortDefinition:
      "The economic test requiring that a strategic commitment not only credibly changes the rival's behavior, but also leaves the committing firm with higher net profit after paying the commitment cost.",
    formulaLatex:
      "\\pi_I(\\text{Commit, Rival Deterred}) - C_{\\text{commit}} > \\pi_I(\\text{No Commit, Accommodate})",
    strategicTakeaway:
      "Credibility alone is not enough to justify a strategic move—an expensive war chest or oversized factory that deters entry at a net loss is a Pyrrhic victory.",
    relatedWeekId: 5,
  },
  {
    id: "most-favored-customer",
    term: "Most-Favored-Customer & Price-Matching Clauses",
    aliases: ["price-matching guarantee", "most-favored-nation clause", "MFN clause", "meet-or-release"],
    shortDefinition:
      "Contractual commitments promising to match any rival's lower price or refund existing customers if prices drop—which counterintuitively soften competition by punishing rivals' incentives to undercut.",
    formulaLatex:
      "p_j < p_i \\implies p_i \\text{ auto-matches } p_j \\implies \\text{undercutting gain } \\to 0",
    strategicTakeaway:
      "Price-matching guarantees look consumer-friendly on the surface, but strategically they act as an automatic retaliation commitment that sustains higher industry prices.",
    relatedWeekId: 5,
  },

  // --------------------------------------------------------------------------
  // Class 7 (weekId: 6) — Repeated Games & Patience (+4 => 9 total)
  // --------------------------------------------------------------------------
  {
    id: "stage-vs-repeated-game",
    term: "Stage Game vs. Repeated Game",
    aliases: ["stage game", "repeated game", "supergame"],
    shortDefinition:
      "A stage game is the single-period strategic interaction, whereas a repeated game links the same players across multiple periods so future rewards and punishments can condition on past history.",
    formulaLatex:
      "U_i = \\sum_{t=0}^{\\infty} \\delta^t \\, u_i(a^t), \\qquad a_i^t = \\sigma_i(h^{t-1})",
    strategicTakeaway:
      "Changing from a one-shot transaction to a recurring supply relationship transforms the strategic landscape by allowing history-dependent reciprocity.",
    relatedWeekId: 6,
  },
  {
    id: "finite-horizon-unraveling",
    term: "Finite-Horizon Unraveling (Endgame Effect)",
    aliases: ["endgame effect", "finite unraveling", "known final period"],
    shortDefinition:
      "When a repeated Prisoner's Dilemma has a known final period T, both players defect at T (no future left to punish), which causes defection to unravel backward to Period 1.",
    formulaLatex:
      "a^T = (D, D) \\implies a^{T-1} = (D, D) \\implies \\cdots \\implies a^1 = (D, D)",
    strategicTakeaway:
      "Avoid broadcasting hard exit dates or lame-duck contract expirations to partners; open-ended renewals or end-of-term performance bonds prevent endgame defection.",
    relatedWeekId: 6,
  },
  {
    id: "tacit-collusion",
    term: "Tacit Collusion & Cooperation Threshold",
    aliases: ["tacit collusion", "cooperation threshold", "critical discount factor"],
    shortDefinition:
      "Self-enforcing parallel restraint (such as avoiding price wars) sustained purely by the threat of future punishment—viable whenever players' discount factor exceeds the critical threshold δ*.",
    formulaLatex:
      "\\frac{R}{1 - \\delta} \\ge T + \\frac{\\delta P}{1 - \\delta} \\iff \\delta \\ge \\delta^* = \\frac{T - R}{T - P}",
    strategicTakeaway:
      "Tacit discipline is easiest to sustain with few symmetric rivals, transparent prices, frequent billing cycles, and high growth—and breaks down fastest when orders are lumpy and secret.",
    relatedWeekId: 6,
  },
  {
    id: "renegotiation-proofness",
    term: "Renegotiation-Proofness",
    aliases: ["renegotiation-proof", "credible punishment", "optimal penal code"],
    shortDefinition:
      "A refinement requiring that after a deviation occurs, the prescribed punishment phase does not hurt the punisher so severely that both players would mutually agree to abandon it and restart cooperation.",
    formulaLatex:
      "v^{\\text{punish}} \\text{ cannot be strictly Pareto-dominated by another continuation equilibrium}",
    strategicTakeaway:
      "Permanent all-out price wars (Grim Trigger) are often too costly to sustain in practice; targeted, temporary retaliation is both more realistic and more credible.",
    relatedWeekId: 6,
  },

  // --------------------------------------------------------------------------
  // Class 8 (weekId: 7) — Auctions I · Formats & Bidding (+5 => 10 total)
  // --------------------------------------------------------------------------
  {
    id: "first-price-auction",
    term: "First-Price Sealed-Bid Auction (FPA)",
    aliases: ["FPA", "first-price auction", "first-price sealed bid", "first-price sealed-bid"],
    shortDefinition:
      "A sealed-bid auction format in which the highest bidder wins the item and pays their own exact bid, creating a direct trade-off between winning probability and profit margin.",
    formulaLatex:
      "u_i(b_i; v_i) = (v_i - b_i)\\,\\Pr\\big(b_i > \\max_{j \\ne i} b_j\\big)",
    strategicTakeaway:
      "In a first-price tender, never bid your full valuation—shade your bid downward, and tighten your shade as the number of serious rival bidders rises.",
    relatedWeekId: 7,
  },
  {
    id: "second-price-auction",
    term: "Second-Price (Vickrey) Auction (SPA)",
    aliases: ["SPA", "Vickrey auction", "second-price auction", "second-price sealed bid"],
    shortDefinition:
      "A sealed-bid format where the highest bidder wins and pays the second-highest bid; under independent private values, bidding your exact true value is a weakly dominant strategy.",
    formulaLatex:
      "b_i^*(v_i) = v_i, \\qquad p_{\\text{win}} = \\max_{j \\ne i} b_j",
    strategicTakeaway:
      "Because your bid determines only whether you win—not the price you pay—second-price rules strip out strategic guesswork and align honesty with profit.",
    relatedWeekId: 7,
  },
  {
    id: "english-and-dutch-auctions",
    term: "English & Dutch Open Auctions",
    aliases: ["English auction", "Dutch auction", "ascending auction", "descending auction"],
    shortDefinition:
      "In an English (ascending) auction, price rises until one bidder remains (strategically equivalent to a Second-Price auction under IPV); in a Dutch (descending) auction, price falls until the first bidder stops the clock (strategically identical to a First-Price auction).",
    formulaLatex:
      "\\text{English} \\equiv_{\\text{IPV}} \\text{SPA}, \\qquad \\text{Dutch} \\equiv \\text{FPA}",
    strategicTakeaway:
      "When valuations have a common-value component, open English bidding reveals rivals' exit prices and reduces Winner's Curse shading—lifting seller revenue above sealed bids.",
    relatedWeekId: 7,
  },
  {
    id: "common-value-auction",
    term: "Common-Value Auction",
    aliases: ["common value", "common values", "affiliated values"],
    shortDefinition:
      "An auction environment where the asset has the same true underlying value to every bidder (e.g., mineral rights, spectrum, or an M&A target), but each bidder holds only a noisy private estimate.",
    formulaLatex:
      "V_i = V \\;\\forall i, \\qquad X_i = V + \\varepsilon_i",
    strategicTakeaway:
      "In common-value sales, more competing bidders increases the risk of over-optimistic winning signals—so rational bidders must shade bids harder as competition grows.",
    relatedWeekId: 7,
  },
  {
    id: "allocation-and-payment-rules",
    term: "Allocation & Payment Rules",
    aliases: ["allocation rule", "payment rule", "auction rules"],
    shortDefinition:
      "The two formal building blocks of any auction or market mechanism: the allocation rule maps submitted bids to who receives the item, and the payment rule determines what each participant pays.",
    formulaLatex:
      "\\mathcal{M} = \\big(x(b_1, \\dots, b_n),\\; t(b_1, \\dots, b_n)\\big)",
    strategicTakeaway:
      "Decoupling who wins from how price is computed is the core insight of auction design—letting sellers engineer truthful bidding, efficiency, or higher revenue.",
    relatedWeekId: 7,
  },

  // --------------------------------------------------------------------------
  // Class 9 (weekId: 8) — Auctions II · Mechanism Design (+5 => 9 total)
  // --------------------------------------------------------------------------
  {
    id: "revelation-principle",
    term: "Revelation Principle",
    aliases: ["direct mechanism", "truthful direct mechanism"],
    shortDefinition:
      "A foundational mechanism-design theorem stating that any equilibrium outcome achievable by any complex indirect game or bidding rule can be replicated by an incentive-compatible direct mechanism where participants truthfully report their private types.",
    formulaLatex:
      "\\forall \\text{ mechanism } \\mathcal{M} \\text{ with eq. } \\sigma^*,\\; \\exists \\text{ truthful direct } \\mathcal{M}' \\text{ yielding identical } (x, t)",
    strategicTakeaway:
      "When designing a pricing scheme or procurement auction, benchmark against the best truthful direct mechanism first—it defines the theoretical ceiling of what any rule can achieve.",
    relatedWeekId: 8,
  },
  {
    id: "individual-rationality",
    term: "Individual Rationality (Participation Constraint)",
    aliases: ["participation constraint", "voluntary participation", "IR constraint"],
    shortDefinition:
      "The requirement that every participant expects at least as much utility from joining a mechanism or signing a contract as from walking away to their outside option.",
    formulaLatex:
      "\\mathbb{E}\\big[u_i(t_i)\\big] \\ge \\bar{u}_i \\quad \\forall t_i \\in T_i",
    strategicTakeaway:
      "An incentive-compatible contract still fails if participation constraints are violated—suppliers will simply skip the tender or exit the platform.",
    relatedWeekId: 8,
  },
  {
    id: "smra-spectrum-auction",
    term: "Simultaneous Multi-Round Auction (SMRA)",
    aliases: ["SMRA", "spectrum auction", "activity rule", "combinatorial auction"],
    shortDefinition:
      "An iterative multi-item auction format used for telecom spectrum where multiple licenses are auctioned simultaneously across rounds with activity rules, enabling price discovery and cross-license substitution.",
    formulaLatex:
      "\\text{Round } r: \\text{bid on bundle } B_i^r \\text{ s.t. activity } \\ge \\alpha_r \\cdot \\text{eligibility}_i^r",
    strategicTakeaway:
      "SMRA lowers Winner's Curse via transparent round-by-round price discovery, but designers must watch for exposure risk (winning incomplete bundles) and tacit bid signaling.",
    relatedWeekId: 8,
  },
  {
    id: "multidimensional-scoring-auction",
    term: "Multidimensional Scoring Auction",
    aliases: ["scoring auction", "quality-price scoring", "procurement scoring", "scoring rule"],
    shortDefinition:
      "A procurement auction where suppliers bid on both price and non-price attributes (quality, delivery speed, SLA, warranty), ranked by a pre-announced buyer scoring function.",
    formulaLatex:
      "S(q, p) = V(q) - p \\quad \\text{with winner } i^* = \\arg\\max_i S(q_i, p_i)",
    strategicTakeaway:
      "Publishing transparent scoring weights prevents lowest-price procurement traps and directs bidders to invest in the exact quality upgrades the buyer values most.",
    relatedWeekId: 8,
  },
  {
    id: "bid-rigging-collusion",
    term: "Auction Collusion & Bid-Rigging Safeguards",
    aliases: ["bid-rigging", "bidding ring", "cover bidding", "bid rotation"],
    shortDefinition:
      "Coordinated schemes among bidders—such as bid rotation, cover bidding, or market division—to suppress competitive prices, countered by sealed bids, reserve prices, anonymous bidding, and statistical audits.",
    formulaLatex:
      "p_{\\text{ring}} = r < p_{\\text{competitive}} \\implies \\text{counter with binding } r^* \\text{ \\& entry}",
    strategicTakeaway:
      "Open multi-round formats can inadvertently help cartels police defectors in real time; when collusion risk is high, favor sealed bids, strict bidder anonymity, and credible reserves.",
    relatedWeekId: 8,
  },

  // --------------------------------------------------------------------------
  // Class 10 (weekId: 9) — Bargaining & Deal Structuring (+5 => 9 total)
  // --------------------------------------------------------------------------
  {
    id: "cooperative-surplus",
    term: "Cooperative Surplus",
    aliases: ["gains from trade", "joint surplus", "bargaining surplus", "value created"],
    shortDefinition:
      "The total net economic value created by reaching an agreement above the sum of both parties' disagreement payoffs (BATNAs), which negotiation divides.",
    formulaLatex:
      "X = F - (d_1 + d_2) > 0",
    strategicTakeaway:
      "Separate value creation from value claiming: expanding cooperative surplus X through creative terms gives both sides a larger payoff than fighting over a fixed pie.",
    relatedWeekId: 9,
  },
  {
    id: "ultimatum-game",
    term: "Ultimatum Game",
    aliases: ["take-it-or-leave-it offer", "ultimatum offer"],
    shortDefinition:
      "A one-round sequential bargaining game where a proposer offers a split of a pie and a responder either accepts or rejects (leaving both with zero); pure SPNE predicts the proposer keeps almost everything, while fairness norms trigger rejections of lopsided offers.",
    formulaLatex:
      "\\text{SPNE (self-interested)}: (F - \\varepsilon,\\; \\varepsilon), \\qquad \\text{Empirical rejection if } s_2 < 0.25\\,F",
    strategicTakeaway:
      "Holding take-it-or-leave-it power grants enormous theoretical leverage, but pushing a counterparty below perceived fairness thresholds risks spiteful deal collapse.",
    relatedWeekId: 9,
  },
  {
    id: "package-trade",
    term: "Package Trade (Integrative Bargaining)",
    aliases: ["package trade", "integrative bargaining", "distributive bargaining", "logrolling"],
    shortDefinition:
      "Negotiating across multiple issues simultaneously—such as price, payment timing, exclusivity, volume commitments, and earnouts—so each side trades low-cost concessions for high-value gains.",
    formulaLatex:
      "\\Delta u_1 + \\Delta u_2 > 0 \\quad \\text{when } \\frac{\\text{MRS}_1}{\\text{MRS}_2} \\ne 1",
    strategicTakeaway:
      "Whenever a single-issue price negotiation hits an impasse, unbundle the deal: differences in risk tolerance, cash urgency, or capacity utilization create positive-sum trades.",
    relatedWeekId: 9,
  },
  {
    id: "anchoring-and-delay-costs",
    term: "Bargaining Delay Costs & Asymmetric Patience",
    aliases: ["cost of delay", "asymmetric patience", "impatience penalty"],
    shortDefinition:
      "Differences in how fast each party's value erodes while talks stall—driven by cash burn, financing costs, or expiring opportunities—which determine equilibrium bargaining shares in alternating-offer models.",
    formulaLatex:
      "\\frac{\\partial x_1^*}{\\partial \\delta_1} > 0, \\qquad \\frac{\\partial x_1^*}{\\partial \\delta_2} < 0",
    strategicTakeaway:
      "Before tough negotiations, extend your own cash runway and avoid artificial public deadlines while highlighting the counterparty's ongoing cost of delay.",
    relatedWeekId: 9,
  },
  {
    id: "bilateral-monopoly",
    term: "Bilateral Monopoly",
    aliases: ["double marginalization", "vertical bargaining"],
    shortDefinition:
      "A market structure with a single upstream supplier and a single downstream buyer; sequential linear pricing causes double marginalization (too-high retail prices and lost profit), solvable via two-part tariffs or revenue sharing.",
    formulaLatex:
      "\\Pi_{\\text{integrated}} > \\Pi_{\\text{upstream}} + \\Pi_{\\text{downstream}} \\text{ under linear wholesale } w > c",
    strategicTakeaway:
      "In exclusive supplier–distributor partnerships, replace simple per-unit markups with marginal-cost transfer pricing plus a negotiated fixed fee to maximize and split total chain profit.",
    relatedWeekId: 9,
  },

  // --------------------------------------------------------------------------
  // Class 11 (weekId: 10) — Asymmetric Information & Incentives (+5 => 10 total)
  // --------------------------------------------------------------------------
  {
    id: "market-for-lemons",
    term: "Market for Lemons (Akerlof)",
    aliases: ["Akerlof lemons", "quality unraveling", "lemons mechanism"],
    shortDefinition:
      "George Akerlof's classic adverse-selection model showing how unobserved quality forces buyers to offer average prices, causing top-quality sellers to exit until average quality collapses further and trade unravels.",
    formulaLatex:
      "p = \\mathbb{E}[v \\mid \\text{offered}] < v_H^{\\text{reserve}} \\implies \\text{high types exit}",
    strategicTakeaway:
      "Markets with hidden quality (used goods, M&A targets, freelance platforms) cannot clear on price alone—they require warranties, third-party inspection, escrow, or reputation systems.",
    relatedWeekId: 10,
  },
  {
    id: "costly-signalling",
    term: "Signalling (Costly Credible Signal)",
    aliases: ["costly signal", "Spence signaling", "credible signal", "signalling"],
    shortDefinition:
      "An observable action taken by the privately informed party (such as offering a comprehensive warranty, earning an elite credential, or retaining founder equity) that credibly proves high quality because mimicking it is too costly for low types.",
    formulaLatex:
      "c_H(e^*) < \\Delta \\text{Payoff} < c_L(e^*)",
    strategicTakeaway:
      "Evaluate every quality claim by the mimicry test: if a low-quality competitor can copy your marketing message just as cheaply as you can, it is cheap talk, not a credible signal.",
    relatedWeekId: 10,
  },
  {
    id: "information-rent",
    term: "Information Rent",
    aliases: ["informational rent", "private-information rent"],
    shortDefinition:
      "The extra surplus a privately informed high-value or low-cost agent retains in an optimal screening contract—paid by the principal to stop the agent from pretending to be a weaker type.",
    formulaLatex:
      "U_H^* = (\\theta_H - \\theta_L)\\, q_L^* > 0",
    strategicTakeaway:
      "Private information is an economic asset: when designing tiered pricing or supplier contracts, expect to leave some rent on the table for top types rather than trying to extract 100%.",
    relatedWeekId: 10,
  },
  {
    id: "incentive-contract-risk-tradeoff",
    term: "Risk–Incentive Trade-Off (Principal–Agent)",
    aliases: ["risk-incentive trade-off", "high-powered incentives", "linear incentive contract"],
    shortDefinition:
      "In moral-hazard contracts with noisy performance metrics and risk-averse agents, stronger pay-for-performance bonuses elicit greater effort but force the principal to pay a higher risk premium.",
    formulaLatex:
      "\\beta^* = \\frac{1}{1 + r\\, c'' \\, \\sigma^2}",
    strategicTakeaway:
      "Tie variable bonuses tightly to metrics the employee genuinely controls; when external noise (σ²) is large, moderate bonus slopes paired with clearer KPIs outperform extreme commissions.",
    relatedWeekId: 10,
  },
  {
    id: "bayes-rule-updating",
    term: "Bayes' Rule & Belief Updating",
    aliases: ["Bayes' rule", "Bayesian updating", "posterior belief", "prior belief"],
    shortDefinition:
      "The formal probability rule governing how an uninformed player updates prior beliefs about a rival's hidden type after observing an action, signal, or market outcome.",
    formulaLatex:
      "\\Pr(\\theta \\mid m) = \\frac{\\Pr(m \\mid \\theta)\\,\\Pr(\\theta)}{\\sum_{\\theta'} \\Pr(m \\mid \\theta')\\,\\Pr(\\theta')}",
    strategicTakeaway:
      "In dynamic markets with hidden costs or quality, update your assumptions systematically from observed behavior—especially actions that would be irrational for a weak type.",
    relatedWeekId: 10,
  },

  // --------------------------------------------------------------------------
  // Class 12 (weekId: 11) — Executive Synthesis & Audits (+4 => 6 total)
  // --------------------------------------------------------------------------
  {
    id: "five-gate-checklist",
    term: "Five-Gate Master Game-Selection Checklist",
    aliases: ["Five-Gate Checklist", "game-selection checklist", "model selection checklist"],
    shortDefinition:
      "The whole-course diagnostic sequence matching real business cases to the right strategic lens across five gates: timing, repetition, commitment, allocation/bargaining, and hidden information.",
    formulaLatex:
      "\\text{G1 Timing} \\to \\text{G2 Repetition} \\to \\text{G3 Commitment} \\to \\text{G4 Market/Bargain} \\to \\text{G5 Info Friction}",
    strategicTakeaway:
      "Before building a spreadsheet or writing a strategy memo, pass the situation through all five gates so you never apply a simultaneous one-shot tool to a repeated or asymmetric-information problem.",
    relatedWeekId: 11,
  },
  {
    id: "coopetition-value-net",
    term: "Value Net & Coopetition",
    aliases: ["coopetition", "Value Net", "complementors"],
    shortDefinition:
      "An ecosystem map encompassing Customers, Suppliers, Competitors, and Complementors—highlighting that firms often cooperate to grow the total market pie while competing sharply to divide it.",
    formulaLatex:
      "\\text{Added Value}_i = V(N) - V(N \\setminus \\{i\\})",
    strategicTakeaway:
      "Your highest-leverage move is frequently subsidizing a complementor (hardware + software, payments + merchants) to raise your own Added Value rather than attacking a rival head-on.",
    relatedWeekId: 11,
  },
  {
    id: "unintended-consequence",
    term: "Unintended Consequence (Perverse Incentive)",
    aliases: ["perverse incentive", "unintended consequence", "unintended consequences", "Goodhart's law"],
    shortDefinition:
      "An equilibrium side effect in which a new bonus, warranty, penalty, or rule shifts behavior in an unexpected direction—such as gaming narrow metrics, inviting riskier customers, or provoking rival retaliation.",
    formulaLatex:
      "\\text{Policy } \\pi \\implies \\text{target metric } \\uparrow \\;\\text{ yet true welfare } W(s^*(\\pi)) \\downarrow",
    strategicTakeaway:
      "Whenever a metric becomes a high-stakes target, rational agents optimize the metric rather than the mission; always run a red-team incentive audit before launch.",
    relatedWeekId: 11,
  },
  {
    id: "executive-decision-memo",
    term: "Executive Decision Memo Standard",
    aliases: ["executive decision memo", "boardroom memo standard", "case memo structure"],
    shortDefinition:
      "The structured communication discipline for strategic recommendations: state the decision and game diagnosis upfront, derive the equilibrium and rival best responses, quantify key thresholds, and close with second-order risks and safeguards.",
    formulaLatex:
      "\\text{Diagnosis} \\to \\text{Equilibrium \\& BR} \\to \\text{Action \\& Thresholds} \\to \\text{Risks \\& Safeguards}",
    strategicTakeaway:
      "Decision-makers rarely reward abstract theory; translate every equilibrium proof into a clear action, the competitor reaction it accounts for, and the monitoring trigger that would force a pivot.",
    relatedWeekId: 11,
  },
];
