import type {
  GlossaryEntry,
  IntuitionMathPair,
  WorkedDerivation,
} from "./expositionData";

// ============================================================================
// 1. EXPANDED GLOSSARY LEXICON (+27 TERMS => 52 TOTAL ACROSS CLASSES 1–12)
// ============================================================================
export const ADDITIONAL_GLOSSARY_ENTRIES: GlossaryEntry[] = [
  // Class 1 (weekId: 0) — Foundations & Strategic Diagnosis
  {
    id: "strategic-interdependence",
    term: "Strategic Interdependence",
    aliases: ["interdependent decisions", "mutual interdependence"],
    shortDefinition:
      "A market environment in which your optimal decision depends on what rivals, customers, or partners choose—and their optimal choices depend on yours.",
    formulaLatex: "\\pi_i = \\pi_i(s_i, s_{-i}), \\quad \\frac{\\partial^2 \\pi_i}{\\partial s_i \\partial s_{-i}} \\ne 0",
    strategicTakeaway:
      "Never forecast revenues holding competitor behavior constant; always map how rivals will react to your move before approving a business case.",
    relatedWeekId: 0,
  },
  {
    id: "normal-form-game",
    term: "Normal-Form Game",
    aliases: ["strategic form", "payoff matrix representation"],
    shortDefinition:
      "A compact representation of a simultaneous-move game specifying players, strategy sets, and payoff functions—usually displayed as a payoff matrix.",
    formulaLatex: "\\Gamma = \\langle N,\\; (S_i)_{i \\in N},\\; (u_i)_{i \\in N} \\rangle",
    strategicTakeaway:
      "Use a normal-form matrix whenever players commit without observing rivals' current actions—even if decisions happen on different calendar days.",
    relatedWeekId: 0,
  },
  {
    id: "extensive-form-game",
    term: "Extensive-Form Game",
    aliases: ["game tree", "sequential tree"],
    shortDefinition:
      "A tree-based representation of a sequential game showing the exact order of moves, what each player observes at each decision node, and terminal payoffs.",
    formulaLatex: "\\Gamma_{\\text{ext}} = \\langle N,\\; H,\\; P(\\cdot),\\; \\mathcal{I},\\; (u_i)_{i \\in N} \\rangle",
    strategicTakeaway:
      "Use an extensive-form tree whenever timing, observability, or early commitments let later movers condition their actions on earlier ones.",
    relatedWeekId: 0,
  },
  {
    id: "common-knowledge-rationality",
    term: "Common Knowledge of Rationality",
    aliases: ["CKR", "mutual rationality"],
    shortDefinition:
      "Every player is rational, knows all rivals are rational, knows rivals know everyone is rational, and so on indefinitely.",
    formulaLatex: "K_i(R) \\land K_i\\big(K_j(R)\\big) \\land \\cdots \\quad \\forall i, j \\in N",
    strategicTakeaway:
      "Multi-step elimination proofs rely on common knowledge; in real negotiations, test whether a boundedly rational rival stops after 1–2 steps of reasoning.",
    relatedWeekId: 0,
  },

  // Class 2 (weekId: 1) — Dominance & Dilemmas
  {
    id: "pareto-efficiency",
    term: "Pareto Efficiency",
    aliases: ["Pareto optimal", "Pareto improvement", "Pareto-inferior"],
    shortDefinition:
      "An outcome is Pareto efficient if no player can be made strictly better off without making at least one other player strictly worse off.",
    formulaLatex: "\\nexists s' : u_i(s') \\ge u_i(s) \\; \\forall i \\;\\text{ and }\\; \\exists j : u_j(s') > u_j(s)",
    strategicTakeaway:
      "Equilibrium stability does not guarantee efficiency; Prisoner's Dilemma equilibria are stable yet Pareto-inferior, signaling an opportunity to redesign the game.",
    relatedWeekId: 1,
  },
  {
    id: "weakly-dominated-strategy",
    term: "Weakly Dominated Strategy",
    aliases: ["weak dominance", "weakly dominant"],
    shortDefinition:
      "A strategy that never yields a strictly higher payoff than an alternative and yields a strictly lower payoff against at least one rival action.",
    formulaLatex: "u_i(s_i', s_{-i}) \\ge u_i(s_i, s_{-i}) \\; \\forall s_{-i} \\;\\text{ with strict } > \\text{ for some } s_{-i}",
    strategicTakeaway:
      "Unlike strict elimination, removing weakly dominated strategies can depend on elimination order—verify whether an equilibrium disappears before pruning.",
    relatedWeekId: 1,
  },

  // Class 3 (weekId: 2) — Sequential Games
  {
    id: "information-set",
    term: "Information Set",
    aliases: ["imperfect information", "decision nodes"],
    shortDefinition:
      "A collection of decision nodes in a game tree that a player cannot distinguish between when making a move, requiring the same action across all nodes in the set.",
    formulaLatex: "h, h' \\in I_i \\implies A(h) = A(h') \\;\\text{ and }\\; \\sigma_i(h) = \\sigma_i(h')",
    strategicTakeaway:
      "Information sets bridge simultaneous and sequential games: connecting nodes with a dashed line models hidden moves inside a multi-stage business launch.",
    relatedWeekId: 2,
  },
  {
    id: "stackelberg-leadership",
    term: "Stackelberg Leadership",
    aliases: ["Stackelberg competition", "first-mover quantity"],
    shortDefinition:
      "A sequential quantity-setting duopoly in which the leader commits to output first and the follower observes it before choosing its best-response quantity.",
    formulaLatex: "q_L^* = \\frac{a - c}{2b}, \\quad q_F^* = \\frac{a - c}{4b}, \\quad \\pi_L^* > \\pi_{\\text{Cournot}} > \\pi_F^*",
    strategicTakeaway:
      "In strategic-substitute markets like capacity expansion, visible early commitment lets the leader expand share and force the follower to scale back.",
    relatedWeekId: 2,
  },

  // Class 4 (weekId: 3) — Simultaneous Games & Oligopoly
  {
    id: "focal-point",
    term: "Focal Point (Schelling Point)",
    aliases: ["focal point", "Schelling point", "coordination focal point"],
    shortDefinition:
      "A salient equilibrium that players naturally gravitate toward in a multi-equilibrium coordination game without explicit communication.",
    formulaLatex: "s^* \\in \\text{NE}(\\Gamma) \\text{ selected via shared salience or industry convention}",
    strategicTakeaway:
      "In standards battles or joint-venture splits, public roadmaps, round numbers, and consortium endorsements create focal points that prevent costly miscoordination.",
    relatedWeekId: 3,
  },
  {
    id: "strategic-complements-substitutes",
    term: "Strategic Complements vs. Substitutes",
    aliases: ["strategic complements", "strategic substitutes"],
    shortDefinition:
      "Actions are strategic complements if a rival's aggressive move makes you want to respond aggressively (upward-sloping BR, like differentiated prices), and strategic substitutes if it makes you retreat (downward-sloping BR, like Cournot capacities).",
    formulaLatex: "\\text{Complements: } \\frac{\\partial^2 \\pi_i}{\\partial a_i \\partial a_j} > 0, \\quad \\text{Substitutes: } \\frac{\\partial^2 \\pi_i}{\\partial a_i \\partial a_j} < 0",
    strategicTakeaway:
      "Always check the slope of your rival's best-response curve before committing aggressively—what deters a rival under Cournot can provoke a price war under Bertrand.",
    relatedWeekId: 3,
  },

  // Class 5 (weekId: 4) — Mixed Strategies
  {
    id: "support-of-mixed-strategy",
    term: "Support of a Mixed Strategy",
    aliases: ["strategy support", "positive probability actions"],
    shortDefinition:
      "The set of pure strategies assigned strictly positive probability in a player's mixed strategy.",
    formulaLatex: "\\text{supp}(\\sigma_i) = \\{s_i \\in S_i : \\sigma_i(s_i) > 0\\}",
    strategicTakeaway:
      "Every pure action in your support must earn the exact same expected payoff; any pure action earning strictly less must receive zero probability.",
    relatedWeekId: 4,
  },
  {
    id: "auditing-paradox",
    term: "The Inspection & Auditing Paradox",
    aliases: ["inspection game", "deterrence paradox"],
    shortDefinition:
      "In a mixed-strategy compliance game, raising the penalty on violators leaves the equilibrium violation rate unchanged—and instead lowers the regulator's equilibrium audit frequency.",
    formulaLatex: "\\frac{\\partial q^*_{\\text{audit}}}{\\partial F} < 0, \\quad \\frac{\\partial p^*_{\\text{violate}}}{\\partial F} = 0",
    strategicTakeaway:
      "When evaluating compliance reforms, check whose payoffs changed: altering the agent's fine changes the principal's equilibrium monitoring mix, not the agent's.",
    relatedWeekId: 4,
  },

  // Class 6 (weekId: 5) — Strategic Commitment
  {
    id: "cheap-talk",
    term: "Cheap Talk",
    aliases: ["costless announcement", "non-binding claim"],
    shortDefinition:
      "Costless, non-binding, unverifiable communication that does not directly affect payoffs and therefore cannot make a non-credible threat believable when interests conflict.",
    formulaLatex: "u_i(a, m) = u_i(a) \\quad \\forall m \\in M",
    strategicTakeaway:
      "Press releases promising to 'defend market share at any cost' fail against rational entrants unless backed by irreversible contracts, capacity, or pricing rules.",
    relatedWeekId: 5,
  },
  {
    id: "top-dog-puppy-dog",
    term: "Top Dog & Puppy Dog Taxonomy",
    aliases: ["Fudenberg-Tirole taxonomy", "Top Dog", "Puppy Dog", "Fat Cat", "Lean and Hungry"],
    shortDefinition:
      "The Fudenberg–Tirole framework classifying whether an incumbent should overinvest (Top Dog / Lean-and-Hungry) or underinvest (Puppy Dog / Fat Cat) based on whether investment makes the incumbent tough or soft and whether competition involves strategic substitutes or complements.",
    formulaLatex: "\\frac{d\\pi_1}{dK_1} = \\underbrace{\\frac{\\partial \\pi_1}{\\partial K_1}}_{\\text{direct}} + \\underbrace{\\frac{\\partial \\pi_1}{\\partial a_2}\\frac{da_2^*}{dK_1}}_{\\text{strategic effect}}",
    strategicTakeaway:
      "Aggressive capacity expansion works to deter or shrink Cournot rivals (Top Dog), whereas staying small and non-threatening avoids triggering a Bertrand price war (Puppy Dog).",
    relatedWeekId: 5,
  },
  {
    id: "hold-up-problem",
    term: "Hold-Up Problem",
    aliases: ["relationship-specific investment", "ex-post opportunism"],
    shortDefinition:
      "Underinvestment that occurs when one party makes a relationship-specific sunk investment and fears the partner will later renegotiate to appropriate the quasi-rents.",
    formulaLatex: "\\pi_1^{\\text{reneg}} - I < 0 < \\pi_1^{\\text{efficient}} - I",
    strategicTakeaway:
      "Solve supplier hold-up before sinking capital using long-term take-or-pay contracts, joint equity stakes, co-funded tooling, or vertical integration.",
    relatedWeekId: 5,
  },

  // Class 7 (weekId: 6) — Repeated Games
  {
    id: "tit-for-tat",
    term: "Tit-for-Tat (Forgiving Reciprocity)",
    aliases: ["Tit-for-Tat", "Tit for Tat", "TFT", "limited punishment", "forgiving trigger"],
    shortDefinition:
      "A repeated-game strategy that cooperates initially and then mirrors the rival's previous action—combining clarity, prompt retaliation, and forgiveness after a mistake.",
    formulaLatex: "a_i^t = a_{-i}^{t-1} \\text{ for } t \\ge 2, \\quad a_i^1 = C",
    strategicTakeaway:
      "In noisy markets where demand dips can look like secret discounting, finite punishment or generous Tit-for-Tat prevents permanent profit-destroying price wars.",
    relatedWeekId: 6,
  },
  {
    id: "multimarket-contact",
    term: "Multimarket Contact",
    aliases: ["mutual forbearance", "cross-market retaliation"],
    shortDefinition:
      "When the same rivals compete simultaneously across multiple regions or product lines, pooling incentive constraints so retaliation in a profitable core market deters cheating in a weaker market.",
    formulaLatex: "\\sum_{m=1}^{M} \\frac{\\delta}{1 - \\delta}(R_m - P_m) \\ge \\sum_{m=1}^{M} (T_m - R_m)",
    strategicTakeaway:
      "Before launching a localized discount against a multi-region competitor, audit whether they can punish you across your highest-margin hub markets.",
    relatedWeekId: 6,
  },

  // Class 8 (weekId: 7) — Auctions I
  {
    id: "bayesian-nash-equilibrium",
    term: "Bayesian Nash Equilibrium (BNE)",
    aliases: ["BNE", "Bayes-Nash equilibrium"],
    shortDefinition:
      "A strategy profile in a game of incomplete information where each player's type-contingent strategy maximizes expected payoff given rivals' strategies and beliefs about their private types.",
    formulaLatex: "b_i^*(v_i) \\in \\arg\\max_{b_i} \\; \\mathbb{E}_{v_{-i}}\\big[u_i(b_i, b_{-i}^*(v_{-i}); v_i)\\big]",
    strategicTakeaway:
      "In sealed-bid tenders, you never optimize against a single known rival bid—you optimize against the probability distribution of rival bids induced by their private costs or values.",
    relatedWeekId: 7,
  },
  {
    id: "independent-private-values",
    term: "Independent Private Values (IPV)",
    aliases: ["IPV", "IPV model", "private value auction", "independent private values"],
    shortDefinition:
      "An auction setting where each bidder knows their own valuation with certainty and learning a rival's valuation would not change their own.",
    formulaLatex: "v_i \\stackrel{\\text{i.i.d.}}{\\sim} F(\\cdot), \\quad v_i \\perp v_{-i}",
    strategicTakeaway:
      "Verify whether valuations are private (custom software needs) or common (oil leases / M&A targets) before deciding whether to apply Winner's Curse shading.",
    relatedWeekId: 7,
  },

  // Class 9 (weekId: 8) — Mechanism Design & Auctions II
  {
    id: "myerson-reserve-price",
    term: "Myerson Optimal Reserve Price",
    aliases: ["reserve price", "optimal reserve", "virtual valuation"],
    shortDefinition:
      "A binding minimum selling price chosen where a bidder's marginal revenue (virtual valuation) equals the seller's own value, trading off a small risk of no sale for higher winning revenue.",
    formulaLatex: "\\psi(r^*) = r^* - \\frac{1 - F(r^*)}{f(r^*)} = v_0 \\;\\xrightarrow{\\text{Uniform }[0, V]}\\; r^* = \\frac{V + v_0}{2}",
    strategicTakeaway:
      "Even with one bidder, a credible reserve price prevents fire-sale extraction—and remarkably, the optimal IPV reserve does not depend on the number of bidders.",
    relatedWeekId: 8,
  },
  {
    id: "generalized-second-price",
    term: "Generalized Second-Price (GSP) Auction",
    aliases: ["GSP", "ad slot auction"],
    shortDefinition:
      "A multi-slot digital advertising auction where bidders are ranked by bid (or quality-adjusted bid) and each winner pays the minimum bid needed to stay above the next-ranked advertiser.",
    formulaLatex: "p_k = \\frac{b_{k+1} \\cdot q_{k+1}}{q_k} + \\epsilon",
    strategicTakeaway:
      "Unlike single-item Vickrey auctions, truthful bidding is NOT a dominant strategy in GSP; advertisers rationally shade bids to avoid overpaying for marginal top-slot clicks.",
    relatedWeekId: 8,
  },

  // Class 10 (weekId: 9) — Bargaining & Negotiations
  {
    id: "zopa",
    term: "Zone of Possible Agreement (ZOPA)",
    aliases: ["ZOPA", "Zone of Possible Agreement", "bargaining range", "surplus zone"],
    shortDefinition:
      "The range of contract terms where both negotiating parties earn strictly more than their respective outside options (BATNAs), generating positive joint gains from trade.",
    formulaLatex: "\\text{ZOPA} = [d_S,\\; d_B] \\iff F - (d_1 + d_2) > 0",
    strategicTakeaway:
      "Before haggling over price, verify that a positive ZOPA exists—and if it doesn't, introduce non-price issues (timing, exclusivity, volume) to expand the pie.",
    relatedWeekId: 9,
  },
  {
    id: "batna",
    term: "BATNA (Disagreement Payoff)",
    aliases: ["BATNA", "disagreement point", "outside option", "best alternative to a negotiated agreement"],
    shortDefinition:
      "A negotiator's Best Alternative to a Negotiated Agreement—the guaranteed fallback payoff if talks collapse, which anchors the minimum acceptable split.",
    formulaLatex: "x_1^* = d_1 + \\alpha\\big(F - d_1 - d_2\\big), \\quad \\frac{\\partial x_1^*}{\\partial d_1} = 1 - \\alpha > 0",
    strategicTakeaway:
      "The highest-ROI move before entering a term-sheet or supplier negotiation is cultivating a credible competing offer to lift your disagreement payoff d_i.",
    relatedWeekId: 9,
  },

  // Class 11 (weekId: 10) — Asymmetric Information
  {
    id: "separating-vs-pooling",
    term: "Separating vs. Pooling Equilibrium",
    aliases: ["separating equilibrium", "pooling equilibrium", "Perfect Bayesian Equilibrium"],
    shortDefinition:
      "In a signaling game, a separating equilibrium occurs when high and low types choose distinct actions so observers infer type accurately; a pooling equilibrium occurs when both types choose the same action and remain indistinguishable.",
    formulaLatex: "\\text{Separating: } e_H^* \\ne e_L^* \\;\\text{ with }\\; c_H(e^*) \\le \\Delta w \\le c_L(e^*)",
    strategicTakeaway:
      "Check whether a warranty or certification fee sits inside the separating band: too cheap invites low-quality mimics (pooling), while too costly destroys high-type value.",
    relatedWeekId: 10,
  },
  {
    id: "screening-menu",
    term: "Screening Menu",
    aliases: ["self-selection menu", "second-degree price discrimination"],
    shortDefinition:
      "A contract menu designed by the uninformed party (seller or insurer) so privately informed counterparties voluntarily reveal their type through their tier choice.",
    formulaLatex: "\\text{High-type IC binds: } \\theta_H q_H - t_H = \\theta_H q_L - t_L; \\quad \\text{Low-type IR binds: } \\theta_L q_L - t_L = 0",
    strategicTakeaway:
      "SaaS tiers, airline cabins, and deductible menus intentionally cap entry-tier quality ('damaged goods') to prevent high-WTP buyers from downgrading.",
    relatedWeekId: 10,
  },

  // Class 12 (weekId: 11) — Executive Synthesis & Capstone
  {
    id: "parts-game-redesign",
    term: "PARTS Value-Net Redesign",
    aliases: ["PARTS", "Brandenburger-Nalebuff", "changing the game", "PARTS framework"],
    shortDefinition:
      "The five strategic levers for reshaping an unfavorable market game: Players, Added Values, Rules, Tactics (perceptions/information), and Scope (boundaries across markets).",
    formulaLatex: "\\Gamma' = \\mathcal{T}_{\\text{PARTS}}(\\Gamma) \\implies u_i\\big(\\sigma^*(\\Gamma')\\big) > u_i\\big(\\sigma^*(\\Gamma)\\big)",
    strategicTakeaway:
      "When the equilibrium of the current game destroys margin, stop optimizing inside the box and change at least one PARTS lever—new complementors, contract rules, or scope linkage.",
    relatedWeekId: 11,
  },
  {
    id: "second-order-incentive-audit",
    term: "Second-Order Incentive Audit",
    aliases: ["unintended equilibrium effect", "mechanism side-effect"],
    shortDefinition:
      "Testing whether a strategic remedy designed to fix one market failure (e.g., strict monitoring or high collateral) inadvertently triggers adverse selection, moral hazard, or rival retaliation elsewhere.",
    formulaLatex: "\\Delta \\Pi_{\\text{net}} = \\Delta \\Pi_{\\text{primary}} + \\Delta \\Pi_{\\text{rival BR}} + \\Delta \\Pi_{\\text{agency/selection}}",
    strategicTakeaway:
      "Every executive recommendation on an exam or in a boardroom should close with the single assumption or side effect that could reverse the verdict.",
    relatedWeekId: 11,
  },
];

// ============================================================================
// 2. EXPANDED INTUITION-TO-MATH PAIRS (+24 CARDS => 60 TOTAL, 5 PER CLASS)
// ============================================================================
export const ADDITIONAL_INTUITION_MATH_PAIRS: Record<number, IntuitionMathPair[]> = {
  0: [
    {
      id: "w0-payoff-audit",
      conceptTitle: "Cardinal vs. Ordinal Payoff Robustness",
      managerialIntuition:
        "Pure-strategy dominance and backward induction depend only on payoff rankings (ordinal order), whereas mixed strategies, bargaining splits, and risk-averse contracts require exact dollar magnitudes (cardinal scale).",
      formalLatex: "u_i(A) > u_i(B) \\text{ (ordinal)} \\quad \\text{vs.} \\quad \\mathbb{E}[u_i] = p\\,u_i(A) + (1-p)\\,u_i(B) \\text{ (cardinal)}",
      formalReadingGuide:
        "Ordinal comparisons preserve ranking under any increasing transform; cardinal expected values depend on exact numeric gaps.",
      commonTrap:
        "Using arbitrary 1-to-4 ordinal ranks inside a mixed-strategy expected-value calculation, which generates invalid probabilities.",
    },
    {
      id: "w0-decision-vs-game",
      conceptTitle: "Single-Agent Decision Theory vs. Strategic Game Theory",
      managerialIntuition:
        "In decision theory, nature's probabilities are exogenous; in game theory, the 'uncertainty' is an intelligent rival whose action shifts directly in response to your plan.",
      formalLatex: "\\text{Decision: } \\max_a \\mathbb{E}_\\omega[u(a,\\omega)] \\quad \\text{vs.} \\quad \\text{Game: } \\max_{a_i} u_i\\big(a_i, BR_{-i}(a_i)\\big)",
      formalReadingGuide:
        "Game theory replaces fixed state probabilities ω with endogenous rival best responses BR_{-i}(a_i).",
      commonTrap:
        "Running a spreadsheet NPV sensitivity assuming competitors hold prices fixed after you launch a 20% discount.",
    },
  ],
  1: [
    {
      id: "w1-escape-levers",
      conceptTitle: "Escaping a Prisoner's Dilemma via Payoff Transformation",
      managerialIntuition:
        "A one-shot Prisoner's Dilemma breaks only when a contract penalty, loyalty switching cost, or differentiation shift drops the temptation payoff below mutual cooperation.",
      formalLatex: "T - \\text{Penalty} < R \\implies (C, C) \\text{ becomes a Nash Equilibrium}",
      formalReadingGuide:
        "Reducing the unilateral defection payoff T below the mutual-cooperation payoff R flips the best response against C.",
      commonTrap:
        "Assuming executive workshops or non-binding industry pledges alone convert (D, D) into (C, C) without changing payoffs.",
    },
    {
      id: "w1-asymmetric-dominance",
      conceptTitle: "One-Sided Dominance (Solving via Rival's Dominant Move)",
      managerialIntuition:
        "Even when you have no dominant strategy, if your rival has one, you can lock in their move and immediately pick your unique best response against it.",
      formalLatex: "s_2^D \\text{ strictly dominant} \\implies s_1^* = BR_1(s_2^D)",
      formalReadingGuide:
        "When Player 2 has a dominant action s_2^D, Player 1's problem collapses to a single-column optimization.",
      commonTrap:
        "Stopping analysis after seeing you have no dominant strategy without checking whether the rival has one.",
    },
  ],
  2: [
    {
      id: "w2-stackelberg-formulas",
      conceptTitle: "Stackelberg Sequential Duopoly vs. Cournot",
      managerialIntuition:
        "By committing to a larger factory first, the Stackelberg leader expands to the monopoly output and forces the follower to shrink along its downward-sloping reaction curve.",
      formalLatex: "q_L^* = \\frac{a - c}{2b}, \\quad q_F^* = \\frac{a - c}{4b}, \\quad Q_{\\text{Stack}} = \\frac{3(a-c)}{4b} > Q_{\\text{Cournot}} = \\frac{2(a-c)}{3b}",
      formalReadingGuide:
        "Leader output doubles follower output, total industry supply rises, market price drops slightly, and leader profit rises by 12.5% over Cournot.",
      commonTrap:
        "Assuming Stackelberg always raises prices; it actually raises total output and lowers price relative to Cournot while transferring profit to the leader.",
    },
    {
      id: "w2-strategy-vs-action",
      conceptTitle: "Complete Contingent Strategy vs. Single Action",
      managerialIntuition:
        "In an extensive-form tree, a strategy must specify what a player would do at EVERY decision node—including off-equilibrium nodes that are never reached in play.",
      formalLatex: "s_i \\in \\prod_{I \\in \\mathcal{I}_i} A(I), \\quad \\text{even when } \\Pr(I \\mid s^*) = 0",
      formalReadingGuide:
        "A complete strategy assigns a valid action at every information set belonging to player i.",
      commonTrap:
        "Omitting the incumbent's post-entry response when writing a Subgame Perfect Equilibrium—the off-path action is exactly what deters or invites entry.",
    },
  ],
  3: [
    {
      id: "w3-cournot-n-firms",
      conceptTitle: "Symmetric N-Firm Cournot Convergence to Competition",
      managerialIntuition:
        "As more symmetric capacity competitors enter a Cournot market, each firm shrinks individually while aggregate output rises and price glides smoothly toward marginal cost.",
      formalLatex: "q_i^* = \\frac{a - c}{(N + 1)b}, \\quad P^* = \\frac{a + N c}{N + 1}, \\quad \\pi_i^* = \\frac{(a - c)^2}{(N + 1)^2 b}",
      formalReadingGuide:
        "Set N=1 for monopoly, N=2 for duopoly, and let N→∞ to recover competitive pricing P*→c.",
      commonTrap:
        "Confusing total industry profit with individual firm profit; adding a third symmetric firm cuts each incumbent's profit by nearly 44% (from 1/9 to 1/16 of monopoly surplus).",
    },
    {
      id: "w3-differentiated-bertrand",
      conceptTitle: "Differentiated Bertrand: Strategic Complements Escape",
      managerialIntuition:
        "When products are imperfect substitutes, price reaction curves slope upward—allowing firms to sustain positive markups above marginal cost and pass through rival price hikes.",
      formalLatex: "q_i = \\alpha - \\beta p_i + \\gamma p_j \\implies BR_i(p_j) = \\frac{\\alpha + \\beta c + \\gamma p_j}{2\\beta} \\quad (\\gamma > 0)",
      formalReadingGuide:
        "Positive cross-price parameter γ > 0 makes prices strategic complements (higher rival price raises your optimal price).",
      commonTrap:
        "Concluding that every simultaneous price-setting market collapses to P = MC; the Bertrand Paradox strictly requires homogeneous goods and zero capacity limits.",
    },
  ],
  4: [
    {
      id: "w4-2x2-closed-form",
      conceptTitle: "Closed-Form 2×2 Mixed Equilibrium Formula",
      managerialIntuition:
        "In any 2×2 game with cyclic best responses, a player's equilibrium probability depends solely on the cross-diagonal payoff differences of the opposing player.",
      formalLatex: "q^* = \\frac{u_{1}(B,R) - u_{1}(T,R)}{\\big(u_1(T,L) - u_1(B,L)\\big) + \\big(u_1(B,R) - u_1(T,R)\\big)}",
      formalReadingGuide:
        "Numerator: Row's swing in column R; denominator: sum of Row's swings across both columns—guarantees 0 < q* < 1 when best responses cycle.",
      commonTrap:
        "Swapping Row's and Column's payoff matrices when plugging into the formula, which solves for the wrong player's mixing probability.",
    },
    {
      id: "w4-expected-payoff-verify",
      conceptTitle: "Mixed-Strategy Expected Payoff Verification",
      managerialIntuition:
        "Once you compute your opponent's equilibrium mix, evaluating EITHER of your supported pure actions against that mix must produce the identical equilibrium expected payoff.",
      formalLatex: "E[u_1(\\sigma^*)] = q^* u_1(T,L) + (1 - q^*) u_1(T,R) = q^* u_1(B,L) + (1 - q^*) u_1(B,R)",
      formalReadingGuide:
        "Use this equality as a built-in exam error check: if the two pure actions yield different expected values, your q* algebra has an arithmetic slip.",
      commonTrap:
        "Multiplying all four cells by p* and q* before verifying indifference—checking each pure action separately is faster and immediately catches sign errors.",
    },
  ],
  5: [
    {
      id: "w5-commitment-roi-band",
      conceptTitle: "Feasible Commitment Cost Band (K_min to K_max)",
      managerialIntuition:
        "A deterrent investment only works inside a two-sided cost window: large enough to flip your post-entry incentive to Fight, yet cheap enough to beat peaceful duopoly.",
      formalLatex: "K_{\\min} \\text{ flips } u_I(\\text{Fight} \\mid K) > u_I(\\text{Accom} \\mid K) \\quad \\text{and} \\quad K < \\pi_I^{\\text{Monopoly}} - \\pi_I^{\\text{Duopoly}}",
      formalReadingGuide:
        "Check both inequalities: credibility (post-entry flip) AND profitability (deterrence payoff minus K beats accommodation).",
      commonTrap:
        "Recommending a commitment that deters entry but costs more than the profit lost from accommodating the entrant.",
    },
    {
      id: "w5-strategic-effect-sign",
      conceptTitle: "Sign of the Strategic Commitment Effect",
      managerialIntuition:
        "Whether you want to look tough or soft depends on the product of two signs: how your commitment shifts the rival's move and whether that rival shift helps or hurts you.",
      formalLatex: "\\text{Strategic Effect} = \\underbrace{\\frac{\\partial \\pi_1}{\\partial a_2}}_{\\text{rival impact}} \\cdot \\underbrace{\\frac{da_2^*}{dK_1}}_{\\text{rival reaction}}",
      formalReadingGuide:
        "Positive strategic effect justifies overinvestment (Top Dog / Fat Cat); negative strategic effect recommends restraint (Puppy Dog / Lean-and-Hungry).",
      commonTrap:
        "Equating 'toughness' with optimal strategy in Bertrand markets—aggressive R&D or cost-cutting can provoke fierce rival price cuts that shrink both firms' profits.",
    },
  ],
  6: [
    {
      id: "w6-asymmetric-weakest-link",
      conceptTitle: "Asymmetric Cartel Stability (Weakest-Link Constraint)",
      managerialIntuition:
        "Tacit cooperation among unequal rivals collapses unless EVERY firm—especially the small maverick with high temptation to steal share—satisfies its own patience bound.",
      formalLatex: "\\delta \\ge \\max_{i \\in N} \\; \\delta_i^* = \\max_{i \\in N} \\frac{T_i - R_i}{T_i - P_i}",
      formalReadingGuide:
        "Compute each firm's individual critical discount factor; industry stability is governed by the highest (most demanding) threshold.",
      commonTrap:
        "Checking only the market leader's patience threshold while ignoring a small rival whose temptation ratio (T-R)/(T-P) is far higher.",
    },
    {
      id: "w6-finite-punishment",
      conceptTitle: "T-Period Limited-Punishment Trigger Condition",
      managerialIntuition:
        "Firms do not need eternal Grim Trigger wars to deter cheating; a temporary T-period price war sustains cooperation whenever the T-period profit loss outweighs the one-shot gain.",
      formalLatex: "T_{\\text{cheat}} - R \\le \\sum_{t=1}^{L} \\delta^t (R - P) = \\frac{\\delta(1 - \\delta^L)}{1 - \\delta}(R - P)",
      formalReadingGuide:
        "L is the punishment duration in periods; as L→∞, the formula converges smoothly to the standard Grim Trigger condition.",
      commonTrap:
        "Assuming shorter punishments are always unstable—when δ is high, even a 2- or 3-quarter retaliation window can fully deter defection while avoiding permanent ruin.",
    },
  ],
  7: [
    {
      id: "w7-revenue-equivalence-expected",
      conceptTitle: "Expected Seller Revenue Under IPV Uniform [0, V]",
      managerialIntuition:
        "With N risk-neutral symmetric bidders on Uniform [0, V], every standard efficient auction (English, Dutch, First-Price, Second-Price) delivers the exact same expected seller revenue.",
      formalLatex: "\\mathbb{E}[R] = \\mathbb{E}[v_{(2)}] = \\frac{N - 1}{N + 1}\\,V_{\\max}",
      formalReadingGuide:
        "Expected revenue equals the expected second-highest valuation; adding one extra bidder from N=2 to N=3 jumps expected revenue from 33% to 50% of V_max.",
      commonTrap:
        "Assuming First-Price auctions beat Second-Price auctions because winners pay their own bid—optimal bid shading exactly offsets the payment rule difference.",
    },
    {
      id: "w7-risk-aversion-fpa",
      conceptTitle: "Risk Aversion Breaks Revenue Equivalence",
      managerialIntuition:
        "When bidders are risk-averse, Second-Price bidding stays truthful, but First-Price bidders shade less aggressively to insure against losing—raising First-Price seller revenue.",
      formalLatex: "\\text{Risk-Averse Bidders:} \\quad b^*_{\\text{FPA, RA}}(v) > b^*_{\\text{FPA, RN}}(v) \\implies \\mathbb{E}[R_{\\text{FPA}}] > \\mathbb{E}[R_{\\text{SPA}}]",
      formalReadingGuide:
        "In FPA, bidding slightly higher trades a small certain profit reduction for a higher win probability, which risk-averse buyers value.",
      commonTrap:
        "Treating Revenue Equivalence as unconditional; risk aversion, correlated values, asymmetry, or budget constraints all break revenue equivalence.",
    },
  ],
  8: [
    {
      id: "w8-gsp-vs-vcg",
      conceptTitle: "GSP Locally Envy-Free Equilibrium vs. VCG Pivot Payment",
      managerialIntuition:
        "In VCG, each advertiser pays the exact click value denied to lower-ranked bidders so truth-telling is dominant; in GSP, advertisers shade bids until no one wants to swap slots.",
      formalLatex: "p_k^{\\text{VCG}} = \\sum_{j > k} v_j (\\text{CTR}_{j-1} - \\text{CTR}_j), \\quad \\text{GSP Envy-Free: } (v_k - p_k)\\text{CTR}_k \\ge (v_k - p_{k-1})\\text{CTR}_{k-1}",
      formalReadingGuide:
        "VCG charges the externality imposed on others; GSP charges the next bidder's bid per click, creating shading incentives.",
      commonTrap:
        "Claiming advertisers should bid their exact profit-per-click in Google/Amazon GSP auctions—that strategy only holds for single-slot Vickrey or VCG.",
    },
    {
      id: "w8-bulow-klemperer",
      conceptTitle: "Bulow–Klemperer Theorem (Competition vs. Mechanism Tuning)",
      managerialIntuition:
        "Recruiting just ONE additional serious symmetric bidder to a plain no-reserve auction generates higher expected revenue than running the mathematically optimal Myerson reserve with N bidders.",
      formalLatex: "\\mathbb{E}[R_{\\text{No-Reserve}}(N + 1)] \\ge \\mathbb{E}[R_{\\text{Myerson Optimal}}(N)]",
      formalReadingGuide:
        "Under regular symmetric IPV distributions, adding a bidder (N→N+1) beats optimal reserve-price engineering with N bidders.",
      commonTrap:
        "Spending months tuning complex reserve rules while neglecting business development to bring another qualified buyer into the deal room.",
    },
  ],
  9: [
    {
      id: "w9-asymmetric-nash-product",
      conceptTitle: "Asymmetric Nash Bargaining Product",
      managerialIntuition:
        "When bargaining weights α and (1−α) differ due to institutional leverage or patience, the negotiated split maximizes the weighted geometric mean of net gains above each party's BATNA.",
      formalLatex: "(x_1^*, x_2^*) = \\arg\\max_{x_1 + x_2 \\le F} \\; (x_1 - d_1)^{\\alpha}(x_2 - d_2)^{1 - \\alpha} \\implies x_1^* = d_1 + \\alpha(F - d_1 - d_2)",
      formalReadingGuide:
        "First pay each side its disagreement value d_i, then divide the remaining net surplus (F − d_1 − d_2) according to weight α.",
      commonTrap:
        "Splitting total deal value F by 50/50 before subtracting disagreement payoffs d_1 and d_2—which misallocates surplus whenever BATNAs are unequal.",
    },
    {
      id: "w9-outside-option-principle",
      conceptTitle: "The Outside Option Principle in Alternating Offers",
      managerialIntuition:
        "In Rubinstein bargaining, an outside option only improves your share if it EXCEEDS what you would already win through patient haggling; an inferior fallback is a non-credible threat.",
      formalLatex: "x_1^* = \\max\\!\\left\\{\\frac{1 - \\delta_2}{1 - \\delta_1 \\delta_2}\\,F,\\; d_1^{\\text{opt}}\\right\\}",
      formalReadingGuide:
        "Contrast continuous disagreement flow (which shifts the split smoothly) with a one-time walk-away outside option (which acts as a floor constraint).",
      commonTrap:
        "Assuming a weak competing bid ($30M) automatically adds leverage when your Rubinstein patience share of a $100M deal is already $55M.",
    },
  ],
  10: [
    {
      id: "w10-lemons-unraveling",
      conceptTitle: "Akerlof Lemons Unraveling Threshold",
      managerialIntuition:
        "When buyers cannot observe quality, they pay only the average value of cars on the market; if that average falls below high-quality sellers' reservation price, top sellers exit and the market unravels.",
      formalLatex: "\\bar{v} = \\lambda v_H + (1 - \\lambda) v_L < r_H \\implies \\text{High-quality sellers exit; only } L \\text{ trades}",
      formalReadingGuide:
        "λ is the share of high-quality sellers; whenever pooled buyer willingness to pay v̄ drops below r_H, pooling collapses.",
      commonTrap:
        "Assuming raising price fixes adverse selection—higher prices attract even more sellers but do not solve quality sorting without warranties, audits, or screening.",
    },
    {
      id: "w10-moral-hazard-bonus",
      conceptTitle: "Optimal Linear Incentive Slope Under Risk Aversion",
      managerialIntuition:
        "In linear principal-agent contracts (w = α + βy), optimal bonus intensity β* falls when the employee is more risk-averse or when output noise σ² is large.",
      formalLatex: "\\beta^* = \\frac{1}{1 + r\\,\\sigma^2\\,c''(e)} \\in (0, 1]",
      formalReadingGuide:
        "r = agent risk aversion, σ² = outcome variance, c''(e) = curvature of effort cost; zero noise (σ²=0) yields full franchising β*=1.",
      commonTrap:
        "Paying 100% commission on noisy macro-driven metrics—excess risk exposure forces you to pay a huge risk premium or drives talented managers away.",
    },
  ],
  11: [
    {
      id: "w11-five-gate-triage",
      conceptTitle: "Five-Gate Exam Diagnostic Formula",
      managerialIntuition:
        "Every MBA case compresses to five binary structural checks—Timing, Repetition, Pure Stability, Allocation Mechanism, and Information Asymmetry—that pinpoint the governing theorem in under 60 seconds.",
      formalLatex: "\\text{Case} \\xrightarrow{\\text{Timing, } \\delta, \\text{ Pure NE?, Format, } \\mathcal{I}} \\text{Unique Equilibrium Model}",
      formalReadingGuide:
        "Follow the gates in order so you never apply a one-shot matrix formula to a repeated or asymmetric-information case.",
      commonTrap:
        "Jumping straight into algebra before verifying whether moves are simultaneous vs. sequential or whether valuations are private vs. common.",
    },
    {
      id: "w11-boundary-sensitivity",
      conceptTitle: "Executive Boundary-Condition Reversal Test",
      managerialIntuition:
        "A rigorous strategic recommendation always names the exact critical parameter—discount factor δ*, commitment cost K*, or signaling cost gap—whose shift reverses the optimal move.",
      formalLatex: "\\text{Recommend } a^* \\iff \\theta > \\theta^* \\quad \\text{(state } \\theta^* \\text{ explicitly)}",
      formalReadingGuide:
        "Quantifying the tipping threshold θ* turns a static textbook answer into an actionable boardroom monitoring metric.",
      commonTrap:
        "Ending a case analysis with a blanket 'Enter' or 'Cooperate' recommendation without stating what empirical assumption would flip the advice.",
    },
  ],
};

// ============================================================================
// 3. COMPANION STEP-BY-STEP WORKED DERIVATIONS (+12 => 24 TOTAL, 2 PER CLASS)
// ============================================================================
export const WEEKLY_COMPANION_DERIVATIONS: Record<number, WorkedDerivation> = {
  0: {
    weekId: 0,
    title: "Decision Tree vs. Game Tree: When Rival Reactions Flip NPV",
    subtitle: "Comparing naive single-firm NPV against endogenous competitor best-response modeling",
    problemPrompt:
      "A regional coffee chain evaluates cutting latte prices by $1. Holding its rival's price fixed, cutting raises quarterly profit from $400K to $520K (+$120K). However, if the rival matches the $1 cut, both chains earn $310K; if the rival cuts while you hold, you earn $240K and the rival earns $520K. Show quantitatively why naive NPV fails and diagnose the true game.",
    steps: [
      {
        stepNumber: 1,
        label: "Naive Single-Firm Forecast (Exogenous Rival Error)",
        goal: "Compute the spreadsheet recommendation that assumes the rival keeps its price unchanged.",
        mathLatex: "\\Delta \\pi_{\\text{naive}} = \\pi(\\text{Cut}, \\text{Hold}) - \\pi(\\text{Hold}, \\text{Hold}) = \\$520\\text{K} - \\$400\\text{K} = +\\$120\\text{K}",
        intuition:
          "A finance analyst modeling demand elasticity alone sees a +30% profit jump and approves the price cut immediately.",
        checkpointNote: "Notice this calculation treats rival pricing as a passive constant rather than an optimizing decision-maker.",
      },
      {
        stepNumber: 2,
        label: "Map Timing & Endogenous Rival Payoffs",
        goal: "Determine whether the rival reacts sequentially after observing your menu change.",
        mathLatex: "\\text{If you Cut, Rival compares: } \\pi_R(\\text{Match}) = \\$310\\text{K} > \\pi_R(\\text{Hold}) = \\$240\\text{K}",
        intuition:
          "Menu prices are public within hours. Once you cut, the rival loses $70K more by standing still than by matching your discount.",
        checkpointNote: "Because rival moves are observable and fast, a sequential game tree—not a fixed-demand spreadsheet—governs the outcome.",
      },
      {
        stepNumber: 3,
        label: "Compute True Endogenous Profit Under Rival Best Response",
        goal: "Replace the naive payoff with the profit realized after the rival matches.",
        mathLatex: "\\Delta \\pi_{\\text{strategic}} = \\pi\\big(\\text{Cut}, BR_R(\\text{Cut})\\big) - \\pi(\\text{Hold}, \\text{Hold}) = \\$310\\text{K} - \\$400\\text{K} = -\\$90\\text{K}",
        intuition:
          "Factoring in the rival's rational reaction flips a projected +$120K gain into a -$90K quarterly loss—a $210K strategic swing.",
      },
      {
        stepNumber: 4,
        label: "Identify the Boundary Condition That Could Reverse the Verdict",
        goal: "Solve for the minimum rival matching lag or capacity constraint required to break even.",
        mathLatex: "\\text{Break-even probability of rival staying Hold: } 520p + 310(1 - p) = 400 \\implies p^* = \\frac{90}{210} \\approx 42.9\\%",
        intuition:
          "Only if structural barriers (such as capacity limits or brand positioning) keep the rival from matching at least 43% of the time can the price cut justify itself.",
      },
    ],
    finalResultLatex: "\\Delta \\pi_{\\text{naive}} = +\\$120\\text{K} \\;\\neq\\; \\Delta \\pi_{\\text{strategic}} = -\\$90\\text{K} \\quad (p_{\\text{break-even}} = 42.9\\%)",
    finalTakeaway:
      "Strategic diagnosis starts by testing whether rivals will hold still. Replacing exogenous spreadsheets with endogenous best responses prevents costly price wars before launch.",
  },
  1: {
    weekId: 1,
    title: "Asymmetric Dominance & Escaping a Pricing Trap via Loyalty Rebates",
    subtitle: "Solving an asymmetric 2×2 matrix and computing the minimum switching-cost shift to restore cooperation",
    problemPrompt:
      "Two cloud backup vendors—ScaleCloud (Row) and VaultNet (Column)—choose simultaneously between Standard Pricing and Discounting. Payoffs ($M) are: (Standard, Standard)=(18, 12); (Standard, Discount)=(6, 15); (Discount, Standard)=(22, 5); (Discount, Discount)=(11, 7). Find the equilibrium, then compute the minimum loyalty lock-in retention gain L that eliminates ScaleCloud's incentive to discount.",
    steps: [
      {
        stepNumber: 1,
        label: "Check ScaleCloud's (Row) Best Responses",
        goal: "Hold VaultNet's action fixed column by column.",
        mathLatex: "BR_{\\text{Scale}}(\\text{Std}) = \\text{Disc } (22 > 18); \\quad BR_{\\text{Scale}}(\\text{Disc}) = \\text{Disc } (11 > 6)",
        intuition:
          "Discounting gives ScaleCloud +$4M when VaultNet holds and +$5M when VaultNet discounts—so Discount is strictly dominant for ScaleCloud.",
      },
      {
        stepNumber: 2,
        label: "Check VaultNet's (Column) Best Responses",
        goal: "Hold ScaleCloud's action fixed row by row.",
        mathLatex: "BR_{\\text{Vault}}(\\text{Std}) = \\text{Disc } (15 > 12); \\quad BR_{\\text{Vault}}(\\text{Disc}) = \\text{Disc } (7 > 5)",
        intuition:
          "Discounting is also strictly dominant for VaultNet (+$3M vs. Std; +$2M vs. Disc), confirming an asymmetric Prisoner's Dilemma.",
        checkpointNote: "Notice both firms earn strictly less at (11, 7) than at (18, 12)—a combined $12M industry profit destruction.",
      },
      {
        stepNumber: 3,
        label: "Redesign Payoffs via Multi-Year Loyalty Lock-In",
        goal: "Suppose an annual enterprise loyalty program shifts L dollars from unilateral price-poaching back to Standard retention: (Std, Std) stays 18, while (Disc, Std) drops to 22 - L.",
        mathLatex: "\\text{Make Std a BR to Std for ScaleCloud: } 18 \\ge 22 - L \\implies L_{\\text{Scale}}^* \\ge \\$4\\text{M}",
        intuition:
          "Once switching friction reduces ScaleCloud's poaching windfall by at least $4M, ScaleCloud prefers maintaining Standard pricing if VaultNet does.",
      },
      {
        stepNumber: 4,
        label: "Check VaultNet's Matching Threshold",
        goal: "Ensure VaultNet also has no incentive to undercut (Std, Std).",
        mathLatex: "\\text{For VaultNet: } 12 \\ge 15 - L_{\\text{Vault}} \\implies L_{\\text{Vault}}^* \\ge \\$3\\text{M}",
        intuition:
          "Because ScaleCloud's temptation gap ($4M) exceeds VaultNet's ($3M), locking in at least $4M of switching value converts (Standard, Standard) into a self-enforcing Nash Equilibrium.",
      },
    ],
    finalResultLatex: "\\text{Original NE: (Disc, Disc)} = (11, 7) \\;\\xrightarrow{L \\ge \\$4\\text{M}}\\; \\text{New NE: (Std, Std)} = (18, 12)",
    finalTakeaway:
      "Asymmetric Prisoner's Dilemmas require targeting the player with the larger temptation gap (T − R) when designing switching costs, contractual penalties, or product differentiation.",
  },
  2: {
    weekId: 2,
    title: "Deriving Stackelberg Sequential Quantity Leadership",
    subtitle: "Folding back a continuous-action sequential duopoly to quantify the first-mover advantage",
    problemPrompt:
      "Market inverse demand for industrial batteries is P(Q) = 100 - 2(q_L + q_F), with constant marginal cost c = 20 for both Leader (L) and Follower (F). L commits to irreversible capacity q_L first; F observes q_L and chooses q_F. Solve for the Subgame Perfect Equilibrium quantities, price, and profits, and compare with simultaneous Cournot.",
    steps: [
      {
        stepNumber: 1,
        label: "Solve the Follower's Second-Stage Best Response",
        goal: "Maximize F's profit taking L's observed output q_L as given.",
        mathLatex: "\\pi_F = \\big(100 - 2q_L - 2q_F - 20\\big)q_F = (80 - 2q_L)q_F - 2q_F^2 \\implies \\frac{\\partial \\pi_F}{\\partial q_F} = 80 - 2q_L - 4q_F = 0",
        intuition:
          "Solving the first-order condition gives F's reaction curve q_F*(q_L) = 20 - 0.5 q_L. Every 2 units L adds forces F to retreat by 1 unit.",
        checkpointNote: "Backward induction always starts at the final decision-maker (the Follower).",
      },
      {
        stepNumber: 2,
        label: "Substitute F's Best Response into the Leader's Objective",
        goal: "Fold F's rational reaction back into L's Stage-1 profit function.",
        mathLatex: "P = 100 - 2q_L - 2(20 - 0.5q_L) = 60 - q_L \\implies \\pi_L(q_L) = (60 - q_L - 20)q_L = 40q_L - q_L^2",
        intuition:
          "Anticipating F's pullback flattens the effective demand curve facing L from slope -2 to slope -1.",
      },
      {
        stepNumber: 3,
        label: "Maximize Leader Profit & Back Out Follower Quantity",
        goal: "Differentiate π_L with respect to q_L and evaluate q_F*(q_L*).",
        mathLatex: "\\frac{d\\pi_L}{dq_L} = 40 - 2q_L = 0 \\implies q_L^* = 20, \\quad q_F^* = 20 - 0.5(20) = 10",
        intuition:
          "The Leader builds twice the Follower's capacity (20 vs. 10 units), expanding total output to Q = 30 and setting market price P* = 100 - 2(30) = $40.",
      },
      {
        stepNumber: 4,
        label: "Compare Stackelberg vs. Simultaneous Cournot Profits",
        goal: "Quantify the exact dollar value of credible first-mover commitment.",
        mathLatex: "\\pi_L^* = (40 - 20)(20) = \\$400, \\quad \\pi_F^* = (40 - 20)(10) = \\$200 \\quad (\\text{vs. Cournot: } \\pi_1 = \\pi_2 = \\$355.56)",
        intuition:
          "Moving first irreversibly lifts the Leader's profit by +12.5% ($400 vs. $355.56) while cutting the Follower's profit by 43.8% ($200 vs. $355.56).",
        checkpointNote: "If L's capacity announcement were non-binding cheap talk, F would ignore it and play Cournot (13.33 units).",
      },
    ],
    finalResultLatex: "q_L^* = 20,\\; q_F^* = 10,\\; P^* = \\$40,\\; \\pi_L^* = \\$400 > \\pi_{\\text{Cournot}} = \\$355.56 > \\pi_F^* = \\$200",
    finalTakeaway:
      "In capacity-driven strategic-substitute markets, observable first-mover commitment captures monopoly output volume and forces rational followers into a subordinate market share.",
  },
  3: {
    weekId: 3,
    title: "Escaping the Bertrand Paradox via Product Differentiation",
    subtitle: "Deriving simultaneous price-setting Nash equilibrium when brands are imperfect substitutes",
    problemPrompt:
      "Two specialty cloud analytics vendors face symmetric differentiated demand curves: q_1 = 60 - 2p_1 + p_2 and q_2 = 60 - 2p_2 + p_1, with marginal cost c = 12 per seat. Solve for the simultaneous Bertrand-Nash prices, quantities, and profits, and show why price stays strictly above marginal cost.",
    steps: [
      {
        stepNumber: 1,
        label: "Write Firm 1's Profit Function",
        goal: "Express π_1(p_1, p_2) taking rival price p_2 as fixed.",
        mathLatex: "\\pi_1(p_1, p_2) = (p_1 - 12)(60 - 2p_1 + p_2) = -2p_1^2 + (84 + p_2)p_1 - 12(60 + p_2)",
        intuition:
          "Because buyers view the two platforms as imperfect substitutes, raising p_1 loses some—but not 100%—of your customer base.",
      },
      {
        stepNumber: 2,
        label: "Derive Firm 1's Upward-Sloping Price Best Response",
        goal: "Set ∂π_1/∂p_1 = 0 to isolate BR_1(p_2).",
        mathLatex: "\\frac{\\partial \\pi_1}{\\partial p_1} = -4p_1 + 84 + p_2 = 0 \\implies p_1 = BR_1(p_2) = 21 + 0.25\\,p_2",
        intuition:
          "Notice the positive slope (+0.25): prices are strategic complements. Every $4 price increase by your rival motivates you to raise your own price by $1.",
        checkpointNote: "Contrast this positive slope with Cournot's negative slope (-0.5).",
      },
      {
        stepNumber: 3,
        label: "Solve the Symmetric Fixed Point for Equilibrium Prices",
        goal: "By symmetry, impose p_1* = p_2* = p*.",
        mathLatex: "p^* = 21 + 0.25\\,p^* \\implies 0.75\\,p^* = 21 \\implies p_1^* = p_2^* = \\$28",
        intuition:
          "Equilibrium price settles at $28—a $16 markup (133%) above the $12 marginal cost, completely escaping the zero-profit Bertrand Paradox.",
      },
      {
        stepNumber: 4,
        label: "Compute Equilibrium Volumes & Profit Margins",
        goal: "Substitute p* = 28 back into demand and profit equations.",
        mathLatex: "q_1^* = q_2^* = 60 - 2(28) + 28 = 32 \\text{ seats}, \\quad \\pi_1^* = \\pi_2^* = (28 - 12)(32) = \\$512",
        intuition:
          "Differentiation creates localized pricing power. The weaker the cross-price coefficient relative to own-price sensitivity, the higher the sustainable margin.",
      },
    ],
    finalResultLatex: "p_1^* = p_2^* = \\$28 > c = \\$12, \\quad q_1^* = q_2^* = 32, \\quad \\pi_1^* = \\pi_2^* = \\$512",
    finalTakeaway:
      "The Bertrand Paradox (P = MC) is an artifact of pure commodity competition. Investing in switching costs, integrations, and brand differentiation restores positive Nash profits.",
  },
  4: {
    weekId: 4,
    title: "The Compliance & Auditing Paradox (Mixed-Strategy Comparative Statics)",
    subtitle: "Proving why raising fines reduces equilibrium audit rates rather than corporate violations",
    problemPrompt:
      "A financial regulator (Column: Audit with prob q, Skip with 1-q) monitors a trading desk (Row: Violate with prob p, Comply with 1-p). Payoffs are: (Comply, Audit)=(0, -2); (Comply, Skip)=(0, 0); (Violate, Audit)=(-F, 6); (Violate, Skip)=(4, -10), where F > 0 is the compliance fine. Solve for (p*, q*) as functions of F and compare F = 6 vs. F = 16.",
    steps: [
      {
        stepNumber: 1,
        label: "Verify No Pure-Strategy Nash Equilibrium Exists",
        goal: "Trace best responses around the 2×2 payoff matrix.",
        mathLatex: "(\\text{Comply},\\text{Skip}) \\to (\\text{Violate},\\text{Skip}) \\to (\\text{Violate},\\text{Audit}) \\to (\\text{Comply},\\text{Audit}) \\to \\cdots",
        intuition:
          "If the regulator never audits, the desk violates (4 > 0); if the desk violates, the regulator audits (6 > -10); if the regulator always audits, the desk complies (0 > -F); if the desk complies, auditing wastes cost (-2 < 0).",
      },
      {
        stepNumber: 2,
        label: "Solve the Desk's Violation Probability p* Using Regulator Payoffs",
        goal: "Equalize the regulator's expected payoff from Audit vs. Skip.",
        mathLatex: "E[u_R(\\text{Audit})] = 6p - 2(1 - p) = 8p - 2; \\quad E[u_R(\\text{Skip})] = -10p",
        intuition:
          "Setting 8p - 2 = -10p yields 18p = 2, so p* = 1/9 ≈ 11.1%. Crucially, notice that the fine F does not even appear in the regulator's payoff equations!",
        checkpointNote: "Exam gold: your own mixing probability is pinned down by your OPPONENT's payoffs.",
      },
      {
        stepNumber: 3,
        label: "Solve the Regulator's Audit Probability q* Using Desk Payoffs",
        goal: "Equalize the desk's expected payoff from Violate vs. Comply (0).",
        mathLatex: "E[u_D(\\text{Violate})] = -F q + 4(1 - q) = 0 \\implies q^*(F) = \\frac{4}{4 + F}",
        intuition:
          "To keep the desk indifferent between violating and complying, the regulator's audit rate must fall whenever the penalty F rises.",
      },
      {
        stepNumber: 4,
        label: "Evaluate Comparative Statics: F = 6 vs. F = 16",
        goal: "Plug both penalty regimes into (p*, q*) to observe the Deterrence Paradox.",
        mathLatex: "F = 6 \\implies (p^* = 11.1\\%,\\; q^* = 40\\%); \\quad F = 16 \\implies (p^* = 11.1\\%,\\; q^* = 20\\%)",
        intuition:
          "Raising the fine from 6 to 16 cuts audit workload in half (40% to 20%) while leaving the equilibrium violation rate stuck at 11.1%! To actually lower p*, the regulator must cut audit cost or raise its own reward for catching violations.",
      },
    ],
    finalResultLatex: "p^* = \\frac{1}{9} \\;(\\text{invariant to } F), \\qquad q^*(F) = \\frac{4}{4 + F} \\;(\\text{falls as } F \\uparrow)",
    finalTakeaway:
      "In mixed-strategy games, changing Player A's payoffs changes Player B's equilibrium probabilities. Always check cross-player comparative statics before promising policy outcomes.",
  },
  5: {
    weekId: 5,
    title: "Puppy-Dog Restraint vs. Top-Dog Aggression in Bertrand Markets",
    subtitle: "Quantifying when underinvesting in capacity avoids a margin-destroying price war",
    problemPrompt:
      "An incumbent software firm faces a differentiated entrant in a simultaneous price-setting post-entry market (strategic complements: BR_2(p_1) slopes upward). A heavy upfront sales-automation investment K = $3M lowers the incumbent's marginal cost, shifting its own best-response price down by $6. Because prices are strategic complements, the entrant responds by slashing its price by $4, costing the incumbent $5M in gross revenue while saving only $3.5M in direct cost. Determine whether the incumbent should invest (Top Dog) or hold back (Puppy Dog).",
    steps: [
      {
        stepNumber: 1,
        label: "Decompose the Total Profit Effect of Investment K",
        goal: "Apply the envelope decomposition separating direct cost savings from the strategic rival response.",
        mathLatex: "\\frac{d\\pi_1}{dK} = \\underbrace{\\frac{\\partial \\pi_1}{\\partial K}}_{\\text{Direct Effect}} + \\underbrace{\\frac{\\partial \\pi_1}{\\partial p_2}\\cdot\\frac{dp_2^*}{dK}}_{\\text{Strategic Effect}}",
        intuition:
          "A naive cost-reduction business case looks only at the direct cost savings and ignores how the rival changes price once your lower cost becomes observable.",
      },
      {
        stepNumber: 2,
        label: "Sign Each Component Under Strategic Complements",
        goal: "Evaluate whether making yourself 'tough' helps or hurts when accommodation occurs.",
        mathLatex: "\\frac{\\partial \\pi_1}{\\partial p_2} > 0 \\;(\\text{higher rival price helps you}), \\quad \\frac{dp_2^*}{dK} < 0 \\;(\\text{lower } c_1 \\text{ triggers rival cut})",
        intuition:
          "The product of a positive term and a negative term is strictly NEGATIVE: investing to look tough provokes an aggressive rival price cut.",
        checkpointNote: "This is the exact opposite of Cournot quantity competition, where looking tough makes the rival shrink.",
      },
      {
        stepNumber: 3,
        label: "Evaluate Net Profit Impact Against Investment Cost K",
        goal: "Sum direct savings, strategic revenue loss, and upfront capital cost K = $3M.",
        mathLatex: "\\Delta \\pi_{\\text{net}} = \\underbrace{+\\$3.5\\text{M}}_{\\text{direct cost savings}} \\;\\underbrace{-\\;\\$5.0\\text{M}}_{\\text{strategic price-war loss}} - \\$3.0\\text{M} = -\\$4.5\\text{M}",
        intuition:
          "Even though the $3.5M cost savings exceeded the $3.0M investment on a standalone spreadsheet (+$0.5M naive NPV), rival price retaliation turns it into a -$4.5M loss.",
      },
      {
        stepNumber: 4,
        label: "Formulate the Puppy-Dog Accommodation Strategy",
        goal: "Identify when holding back (staying small/high-margin) maximizes incumbent value.",
        mathLatex: "\\text{Accommodated Bertrand} \\implies \\text{Puppy Dog (underinvest to keep } p_2^* \\text{ high)}",
        intuition:
          "When entry cannot be deterred cheaply and competition is in prices, visibly committing to a premium niche (Puppy Dog) reassures the entrant and sustains high industry margins.",
      },
    ],
    finalResultLatex: "\\Delta \\pi_{\\text{naive}} = +\\$0.5\\text{M} \\;\\text{ vs. }\\; \\Delta \\pi_{\\text{strategic}} = -\\$4.5\\text{M} \\implies \\text{Play Puppy Dog}",
    finalTakeaway:
      "Strategic commitment is not always about aggression. When accommodating a rival in a price-setting market, visible restraint prevents price wars and protects margin.",
  },
  6: {
    weekId: 6,
    title: "Asymmetric Cartel Stability & Finite-Punishment Retaliation",
    subtitle: "Finding the binding weakest-link discount factor and minimum retaliation window L",
    problemPrompt:
      "Two cloud storage providers—Leader (70% share) and Challenger (30% share)—compete infinitely with common discount factor δ = 0.75. Quarterly payoffs ($M): Leader earns R_L = 70 (cooperate), T_L = 90 (cheat), P_L = 40 (price war); Challenger earns R_C = 30 (cooperate), T_C = 55 (cheat), P_C = 15 (price war). Determine whether tacit cooperation survives under Grim Trigger, and check if a 3-quarter limited price war suffices.",
    steps: [
      {
        stepNumber: 1,
        label: "Compute Leader's Critical Patience Threshold δ_L*",
        goal: "Apply the Grim Trigger inequality to the dominant firm.",
        mathLatex: "\\delta_L^* = \\frac{T_L - R_L}{T_L - P_L} = \\frac{90 - 70}{90 - 40} = \\frac{20}{50} = 0.40",
        intuition:
          "Because the Leader already holds 70% of the market, cheating only adds $20M while triggering a -$30M/quarter war loss—so the Leader is highly stable (δ = 0.75 > 0.40).",
      },
      {
        stepNumber: 2,
        label: "Compute Challenger's Critical Patience Threshold δ_C*",
        goal: "Apply the exact same inequality to the smaller maverick firm.",
        mathLatex: "\\delta_C^* = \\frac{T_C - R_C}{T_C - P_C} = \\frac{55 - 30}{55 - 15} = \\frac{25}{40} = 0.625",
        intuition:
          "The smaller Challenger has much more share to steal by secretly discounting (+$25M gain vs. only -$15M/quarter loss), pushing its stability threshold up to 0.625.",
        checkpointNote: "Weakest-link rule: industry cooperation requires δ ≥ max(0.40, 0.625) = 0.625. Since 0.75 ≥ 0.625, Grim Trigger works!",
      },
      {
        stepNumber: 3,
        label: "Test a Finite L = 3 Quarter Retaliation Window on the Challenger",
        goal: "Check whether 3 quarters of price-war punishment deter the binding Challenger at δ = 0.75.",
        mathLatex: "\\text{PV of 3-quarter loss} = (R_C - P_C)\\sum_{t=1}^{3} \\delta^t = 15\\,(0.75 + 0.5625 + 0.4219) = 15(1.7344) = \\$26.02\\text{M}",
        intuition:
          "Comparing the present value of punishment ($26.02M) against the one-shot cheating windfall ($25.00M): $26.02M > $25.00M!",
      },
      {
        stepNumber: 4,
        label: "Verify That L = 2 Quarters Would Fail",
        goal: "Check the boundary duration L = 2 to pinpoint the minimum credible punishment length.",
        mathLatex: "\\text{PV of 2-quarter loss} = 15(0.75 + 0.5625) = \\$19.69\\text{M} < \\$25.00\\text{M} \\implies L_{\\min} = 3 \\text{ quarters}",
        intuition:
          "A 2-quarter price war is too mild to stop the Challenger, but a 3-quarter calibrated retaliation fully enforces cooperation without risking an eternal Grim Trigger spiral.",
      },
    ],
    finalResultLatex: "\\delta^*_{\\text{binding}} = \\max(0.40,\\; 0.625) = 0.625 \\le 0.75; \\qquad L_{\\min} = 3 \\text{ quarters}",
    finalTakeaway:
      "Small maverick rivals—not market leaders—determine whether tacit industry discipline holds. Calibrated finite punishment achieves deterrence while preserving forgiveness.",
  },
  7: {
    weekId: 7,
    title: "Quantifying the Winner's Curse in Common-Value M&A Bidding",
    subtitle: "Computing conditional valuation shrinkage when competing bidders hold noisy signals",
    problemPrompt:
      "Three private-equity firms bid in a sealed auction for a distressed logistics network whose true common value V is unknown. Each bidder receives an independent unbiased estimate s_i = V + ε_i where ε_i is uniformly distributed on [-$20M, +$20M]. Your analyst's estimate is s_1 = $140M. Quantify the expected Winner's Curse if all three firms bid naively at their raw estimates, and find the adjusted break-even bid.",
    steps: [
      {
        stepNumber: 1,
        label: "Recognize Why E[V | s_1] Differs From E[V | s_1, Win]",
        goal: "Distinguish unconditional accuracy from conditioning on having the highest signal.",
        mathLatex: "\\mathbb{E}[V \\mid s_1] = s_1 = \\$140\\text{M}, \\quad \\text{but } \\mathbb{E}[V \\mid s_1,\\; s_1 = \\max(s_1, s_2, s_3)] < \\$140\\text{M}",
        intuition:
          "Your analyst is unbiased on average—yet you only WIN the auction when your analyst was the most optimistic of all three teams.",
      },
      {
        stepNumber: 2,
        label: "Compute the Expected Maximum Noise Term for N = 3 Bidders",
        goal: "For N i.i.d. uniform draws on [-a, +a], find the expected highest error ε_(1).",
        mathLatex: "\\mathbb{E}[\\max(\\varepsilon_1, \\varepsilon_2, \\varepsilon_3)] = -a + \\frac{N}{N + 1}(2a) = \\frac{N - 1}{N + 1}\\,a",
        intuition:
          "With a = $20M and N = 3 bidders, the highest signal overstates true value V by an average of (2/4) × $20M = +$10M!",
        checkpointNote: "Notice that as N grows from 3 to 9 bidders, the overestimation bias jumps from $10M to (8/10)×$20M = $16M!",
      },
      {
        stepNumber: 3,
        label: "Compute the Conditional Value Given Winning",
        goal: "Subtract the Winner's Curse optimism bias from the raw estimate s_1 = $140M.",
        mathLatex: "\\mathbb{E}[V \\mid s_1 = \\$140\\text{M},\\; \\text{Win}] = s_1 - \\frac{N - 1}{N + 1}\\,a = \\$140\\text{M} - \\$10\\text{M} = \\$130\\text{M}",
        intuition:
          "If all three funds bid their raw estimates, the winner pays $140M for an asset worth only $130M on average—an immediate -$10M loss on closing day.",
      },
      {
        stepNumber: 4,
        label: "Derive the Optimal Bid Adjustment Rule",
        goal: "Combine Winner's Curse conditioning with competitive bid shading.",
        mathLatex: "b^*(s_i) \\le \\mathbb{E}[V \\mid s_i,\\; \\text{Win}] = s_i - \\frac{N - 1}{N + 1}\\,a = \\$130\\text{M}",
        intuition:
          "Unlike private-value auctions—where more rivals make you bid MORE aggressively—in common-value auctions, more rivals worsen the Winner's Curse and often force you to bid MORE conservatively.",
      },
    ],
    finalResultLatex: "\\text{Winner's Curse Bias} = \\frac{N-1}{N+1}\\,a = \\$10\\text{M} \\implies \\text{Break-Even Ceiling} = \\$130\\text{M}",
    finalTakeaway:
      "In common-value M&A and resource auctions, winning is bad news about your own valuation error. Always condition your bid on the event of winning before setting a deal ceiling.",
  },
  8: {
    weekId: 8,
    title: "Sponsored-Search Ad Auctions: VCG Externality Pricing vs. GSP Shading",
    subtitle: "Comparing truthful VCG slot payments against equilibrium bidding in Generalized Second-Price auctions",
    problemPrompt:
      "A search engine auctions 2 ad slots: Slot 1 gets 100 clicks/hr and Slot 2 gets 60 clicks/hr. Three advertisers value a click at v_1 = $10, v_2 = $6, and v_3 = $2. Compute exact hourly payments under (a) truthful VCG mechanism, (b) naive truthful bidding in GSP, and (c) the lowest envy-free GSP equilibrium bids.",
    steps: [
      {
        stepNumber: 1,
        label: "Compute Truthful VCG Externality Payments",
        goal: "Charge each winner the exact click-value loss imposed on lower-ranked advertisers.",
        mathLatex: "P_2^{\\text{VCG}} = (60 - 0)\\cdot v_3 = 60(\\$2) = \\$120/\\text{hr}; \\quad P_1^{\\text{VCG}} = (100 - 60)v_2 + (60 - 0)v_3 = 40(\\$6) + 120 = \\$360/\\text{hr}",
        intuition:
          "Advertiser 2 displaces Advertiser 3 by 60 clicks ($120). Advertiser 1 shifts Advertiser 2 down 40 clicks ($240) and pushes Advertiser 3 out by 60 clicks ($120), paying $360 total ($3.60/click).",
      },
      {
        stepNumber: 2,
        label: "Test Why Truthful Bidding Fails Under GSP",
        goal: "Compute Advertiser 1's profit under naive truth-telling (b = v) in GSP vs. deviating to Slot 2.",
        mathLatex: "\\text{GSP Truthful Slot 1: } \\pi_1 = 100(10 - 6) = \\$400; \\quad \\text{Deviate to Slot 2: } \\pi_1' = 60(10 - 2) = \\$480 > \\$400!",
        intuition:
          "If everyone bids truthfully in GSP, Advertiser 1 pays $6/click ($600 total) for Slot 1 and earns $400—whereas shading down to $5 drops to Slot 2, pays only $2/click, and earns $480!",
        checkpointNote: "This 1-line numerical check proves why truthful bidding is NOT a Nash equilibrium in GSP!",
      },
      {
        stepNumber: 3,
        label: "Solve the Locally Envy-Free GSP Bid Shading Condition",
        goal: "Find the bid b_2* that makes Advertiser 1 indifferent between Slot 1 and dropping to Slot 2.",
        mathLatex: "100(10 - b_2^*) \\ge 60(10 - 2) = 480 \\implies 10 - b_2^* \\ge 4.80 \\implies b_2^* \\le \\$5.20",
        intuition:
          "For Slot 1 to stay stable, Advertiser 2's bid must be shaded down from $6.00 to at most $5.20 (and at least $3.60 to match VCG revenue).",
      },
      {
        stepNumber: 4,
        label: "Compare Platform Revenue Across VCG and GSP",
        goal: "Verify total hourly platform revenue at the VCG-equivalent GSP equilibrium (b_2* = $3.60, b_3* = $2.00).",
        mathLatex: "R_{\\text{VCG}} = \\$360 + \\$120 = \\$480/\\text{hr}; \\quad R_{\\text{GSP}}(b_2^* = 5.20) = 100(5.20) + 60(2.00) = \\$640/\\text{hr}",
        intuition:
          "In envy-free equilibrium, GSP matches or exceeds VCG revenue—explaining why Google and Meta initially scaled GSP while later adopting VCG variants where strategic shading caused volatility.",
      },
    ],
    finalResultLatex: "P_1^{\\text{VCG}} = \\$3.60/\\text{click}, \\quad \\text{GSP Truthful Unstable } (\\$480 > \\$400), \\quad b_2^{\\text{GSP}} \\in [\\$3.60,\\; \\$5.20]",
    finalTakeaway:
      "Multi-slot ad auctions reward smart bid shading, not blind truth-telling. Always test whether dropping one slot lowers your CPC enough to boost net contribution profit.",
  },
  9: {
    weekId: 9,
    title: "Asymmetric Nash Bargaining vs. Binding Outside Options",
    subtitle: "Separating continuous BATNA shifts from walk-away competing offers in M&A term sheets",
    problemPrompt:
      "A biotech startup (Seller) and a pharma acquirer (Buyer) negotiate over a synergy pie of F = $120M. If negotiations stall, Buyer retains $20M in standalone value and Seller retains $10M (disagreement payoffs d_B = 20, d_S = 10). Under symmetric bargaining power (α = 0.5), solve the Nash Bargaining split. Then suppose a rival pharma firm makes Seller a binding walk-away offer of $72M. Determine the new equilibrium split under both Nash Bargaining and the Rubinstein Outside Option Principle.",
    steps: [
      {
        stepNumber: 1,
        label: "Compute Baseline Net Surplus (ZOPA) & Symmetric Split",
        goal: "Subtract both disagreement payoffs before dividing net gains from trade.",
        mathLatex: "\\text{Net Surplus} = F - d_B - d_S = 120 - 20 - 10 = \\$90\\text{M}",
        intuition:
          "Splitting the $90M net surplus 50/50 gives each side $45M on top of its disagreement floor: Seller receives 10 + 45 = $55M; Buyer receives 20 + 45 = $65M.",
        checkpointNote: "Notice Seller's share ($55M) is NOT 50% of $120M ($60M) because Buyer's disagreement floor is $10M higher.",
      },
      {
        stepNumber: 2,
        label: "Re-Evaluate Under Nash Bargaining If d_S Rises to $72M",
        goal: "Test how the symmetric Nash formula reacts if $72M becomes Seller's disagreement point.",
        mathLatex: "x_S^{\\text{NBS}} = 72 + 0.5(120 - 20 - 72) = 72 + 14 = \\$86\\text{M}, \\quad x_B^{\\text{NBS}} = \\$34\\text{M}",
        intuition:
          "Under Nash Bargaining, every $1 increase in Seller's disagreement payoff lifts Seller's price by $0.50 (a $62M BATNA jump adds $31M to Seller's take).",
      },
      {
        stepNumber: 3,
        label: "Apply the Rubinstein Outside Option Principle (Discrete Walk-Away)",
        goal: "Compare Seller's endogenous Rubinstein share ($55M) against the rival walk-away bid ($72M).",
        mathLatex: "x_S^{\\text{OOP}} = \\max(\\$55\\text{M},\\; \\$72\\text{M}) = \\$72\\text{M}, \\quad x_B^{\\text{OOP}} = 120 - 72 = \\$48\\text{M}",
        intuition:
          "In alternating offers, because $72M exceeds Seller's $55M patience share, the rival offer is CREDIBLE and binds—forcing Buyer to match $72M (but not $86M) to keep Seller at the table.",
      },
      {
        stepNumber: 4,
        label: "Contrast With a Non-Binding $45M Rival Bid",
        goal: "Verify why a weak competing offer adds zero leverage under alternating offers.",
        mathLatex: "d_S^{\\text{weak}} = \\$45\\text{M} < \\$55\\text{M} \\implies x_S^* = \\max(\\$55\\text{M},\\; \\$45\\text{M}) = \\$55\\text{M}",
        intuition:
          "Buyer knows Seller would never actually walk away from a $55M equilibrium deal to accept $45M—so weak competing offers are ignored as non-credible bluffs.",
      },
    ],
    finalResultLatex: "\\text{Baseline: } (\\$55\\text{M}, \\$65\\text{M}); \\quad \\text{With } \\$72\\text{M Rival Bid: } \\$72\\text{M (OOP)} \\text{ vs. } \\$86\\text{M (NBS)}",
    finalTakeaway:
      "Distinguish ongoing stall costs (which shift the split smoothly) from discrete walk-away offers (which only move the needle when they beat your endogenous patience share).",
  },
  10: {
    weekId: 10,
    title: "Principal-Agent Moral Hazard: Designing an Effort-Inducing Bonus Contract",
    subtitle: "Solving Participation (IR) and Incentive Compatibility (IC) constraints for an executive sales plan",
    problemPrompt:
      "A SaaS company hires a risk-neutral sales director whose reservation wage is U_0 = $100K. High effort (e_H, personal cost c_H = $30K) produces $500K revenue with prob 0.8 and $200K with prob 0.2. Low effort (e_L, cost c_L = $0) produces $500K with prob 0.3 and $200K with prob 0.7. Effort is unobservable, and limited liability requires base salary w_L ≥ $80K. Derive the minimum-cost compensation contract (w_L, w_H) that induces High effort.",
    steps: [
      {
        stepNumber: 1,
        label: "Write the Incentive Compatibility (IC) Constraint for High Effort",
        goal: "Ensure expected utility from High effort at least equals Low effort.",
        mathLatex: "0.8 w_H + 0.2 w_L - 30 \\ge 0.3 w_H + 0.7 w_L - 0 \\implies 0.5(w_H - w_L) \\ge 30",
        intuition:
          "Simplifying yields the required bonus spread: Δw = w_H − w_L ≥ $60K. Because High effort lifts the success probability by 0.50, the bonus must be twice the $30K effort cost.",
        checkpointNote: "Any bonus below $60K guarantees the director shirks and chooses Low effort.",
      },
      {
        stepNumber: 2,
        label: "Write the Participation (IR) & Limited-Liability Constraints",
        goal: "Ensure the director accepts the job and base salary stays at or above $80K.",
        mathLatex: "\\text{(IR): } 0.8 w_H + 0.2 w_L - 30 \\ge 100 \\implies 0.8 w_H + 0.2 w_L \\ge 130; \\quad \\text{(LL): } w_L \\ge 80",
        intuition:
          "If we set w_L = $80K and binding IC spread w_H = w_L + 60 = $140K, expected pay is 0.8(140) + 0.2(80) = $128K—which is $2K SHORT of the $130K IR floor!",
      },
      {
        stepNumber: 3,
        label: "Bind Both IR and IC to Minimize Expected Wage Cost",
        goal: "Solve the two simultaneous equations 0.8 w_H + 0.2 w_L = 130 and w_H - w_L = 60.",
        mathLatex: "0.8(w_L + 60) + 0.2 w_L = 130 \\implies w_L + 48 = 130 \\implies w_L^* = \\$82\\text{K}, \\quad w_H^* = \\$142\\text{K}",
        intuition:
          "Verify Limited Liability: w_L* = $82K ≥ $80K holds! Total expected pay is exactly $130K ($100K outside wage + $30K effort reimbursement), extracting zero excess rent.",
      },
      {
        stepNumber: 4,
        label: "Verify Firm Profit Under High Effort vs. Low Effort",
        goal: "Confirm paying for High effort is actually profitable for the company.",
        mathLatex: "\\Pi_H = [0.8(500) + 0.2(200)] - 130 = 440 - 130 = \\$310\\text{K} \\quad \\text{vs.} \\quad \\Pi_L = [0.3(500) + 0.7(200)] - 100 = \\$190\\text{K}",
        intuition:
          "Inducing High effort adds +$150K in expected revenue for only +$30K in extra expected compensation, netting +$120K in incremental firm profit.",
      },
    ],
    finalResultLatex: "w_L^* = \\$82\\text{K}, \\quad w_H^* = \\$142\\text{K} \\;(\\text{Bonus } \\$60\\text{K}), \\quad \\Pi_H = \\$310\\text{K} > \\Pi_L = \\$190\\text{K}",
    finalTakeaway:
      "Always solve IC first to set the bonus spread (c / Δp), then pin base salary using whichever floor binds higher—Participation (IR) or Limited Liability (LL).",
  },
  11: {
    weekId: 11,
    title: "Cross-Course Capstone: Joint Commitment, Repeated Pricing & Signaling Audit",
    subtitle: "Synthesizing Classes 6, 7, and 11 on a single integrated enterprise platform launch",
    problemPrompt:
      "An enterprise AI platform launches a high-reliability tier (True High Type) into a duopoly. It must simultaneously: (1) decide whether to offer a $15M SLA penalty warranty (costing $4M for High Type vs. $22M for a Low-Type rival) to capture a $18M enterprise price premium; (2) check if its duopoly pricing survives tacitly with δ = 0.72 given quarterly payoffs R = 40, T = 52, P = 24; and (3) audit whether the SLA warranty triggers buyer moral hazard. Solve all three linked gates.",
    steps: [
      {
        stepNumber: 1,
        label: "Gate 1 — Signaling Separation Check (Class 11)",
        goal: "Test whether the $18M price premium sits strictly inside the Spence separating cost band.",
        mathLatex: "c_H = \\$4\\text{M} \\le \\Delta P = \\$18\\text{M} \\le c_L = \\$22\\text{M} \\implies \\text{Separating Equilibrium Holds!}",
        intuition:
          "The High Type nets +$14M from the warranty while any Low-Type imitator loses -$4M ($18M − $22M), credibly proving enterprise reliability.",
      },
      {
        stepNumber: 2,
        label: "Gate 2 — Repeated-Game Tacit Pricing Stability (Class 7)",
        goal: "Compute the critical discount factor δ* for post-launch duopoly pricing.",
        mathLatex: "\\delta^* = \\frac{T - R}{T - P} = \\frac{52 - 40}{52 - 24} = \\frac{12}{28} \\approx 0.429 \\le \\delta = 0.72",
        intuition:
          "With δ = 0.72 comfortably above 0.429, repeated quarterly enterprise renewals sustain stable margins without triggering a Bertrand collapse.",
        checkpointNote: "Always check how a signaling launch shifts the downstream competitive game.",
      },
      {
        stepNumber: 3,
        label: "Gate 3 — Second-Order Moral Hazard Audit (Class 11 + Class 12)",
        goal: "Audit whether a full 100% SLA payout creates customer carelessness in data hygiene.",
        mathLatex: "\\text{Full Payout } (100\\%) \\implies \\text{Buyer Effort } e_B \\to 0; \\quad \\text{Co-Insurance Cap } (80\\% / \\text{deductible}) \\implies e_B > 0",
        intuition:
          "If the vendor absorbs 100% of outage losses regardless of customer misconfiguration, buyers stop investing in clean deployment pipelines—driving up vendor SLA payouts.",
      },
      {
        stepNumber: 4,
        label: "Synthesize the Executive Recommendation & Tipping Threshold",
        goal: "Combine all three gates into a single robust boardroom contract with boundary conditions.",
        mathLatex: "\\text{Launch SLA Warranty with Shared-Responsibility Deductible; monitor } \\delta > 0.43 \\text{ and } c_L > \\Delta P",
        intuition:
          "The final design solves adverse selection (via the SLA signal), preserves repeated-game pricing stability, and neutralizes buyer moral hazard via a shared-responsibility clause.",
      },
    ],
    finalResultLatex: "\\text{Separating: } 4 \\le 18 \\le 22 \\;\\land\\; \\delta = 0.72 \\ge 0.43 \\;\\land\\; \\text{Add SLA Deductible}",
    finalTakeaway:
      "Capstone mastery means solving linked games together: a signaling move that fixes adverse selection must also pass repeated-game stability and second-order moral-hazard audits.",
  },
};
