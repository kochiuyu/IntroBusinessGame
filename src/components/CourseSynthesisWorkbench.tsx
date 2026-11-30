import React, { useMemo, useRef, useState } from "react";
import katex from "katex";
import { formatClassShort } from "../utils/classLabeling";

interface CourseSynthesisWorkbenchProps {
  onNavigateToWeek?: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
}

type WorkbenchTab = "flowchart" | "cheatsheet" | "capstone";

interface DiagnosticOption {
  id: string;
  label: string;
  shortChoice: string;
  detail: string;
  nextNodeId?: string;
  resultId?: string;
}

interface DiagnosticNode {
  id: string;
  stepTitle: string;
  shortTitle: string;
  question: string;
  hint: string;
  options: DiagnosticOption[];
}

interface DiagnosticResult {
  id: string;
  weekId: number;
  weekLabel: string;
  frameworkName: string;
  shortModel: string;
  shortStrategy: string;
  phase: string;
  formulaLatex: string;
  diagnosisSummary: string;
  actionRule: string;
  primaryTrap: string;
}

interface DiagnosticHistoryStep {
  nodeId: string;
  optionId: string;
  optionLabel: string;
  shortChoice: string;
}

const renderMath = (latex: string, displayMode = false): string => {
  try {
    return katex.renderToString(latex, { displayMode, throwOnError: false });
  } catch {
    return latex;
  }
};

const DIAGNOSTIC_NODES: Record<string, DiagnosticNode> = {
  root: {
    id: "root",
    stepTitle: "Step 1: Primary Strategic Friction",
    shortTitle: "Strategic Friction",
    question: "What fundamental force governs the business decision right now?",
    hint: "Identify whether timing, market allocation, bilateral division, or hidden facts sit at the core of the problem.",
    options: [
      {
        id: "competitive_moves",
        label: "Rival Competition (Pricing, Capacity, Entry, Campaigns)",
        shortChoice: "Rival Competition",
        detail: "Direct rivalry over market share, capacity, entry deterrence, or timing.",
        nextNodeId: "timing_check",
      },
      {
        id: "auction_allocation",
        label: "Competitive Bidding, Tendering & Market Allocation",
        shortChoice: "Auction & Tendering",
        detail: "Procurement, spectrum rights, M&A bidding, or digital ad slot auctions.",
        nextNodeId: "auction_focus",
      },
      {
        id: "bargaining_split",
        label: "Bilateral Negotiation & Surplus Division",
        shortChoice: "Bilateral Bargaining",
        detail: "Two parties dividing value created by a joint venture, wage deal, or M&A term sheet.",
        resultId: "res_w9",
      },
      {
        id: "hidden_info",
        label: "Hidden Quality, Risk, Effort, or Incentive Misalignment",
        shortChoice: "Asymmetric Info",
        detail: "One side knows quality, risk type, or post-deal behavior that the other cannot observe.",
        nextNodeId: "info_timing",
      },
    ],
  },
  timing_check: {
    id: "timing_check",
    stepTitle: "Step 2: Order of Moves",
    shortTitle: "Order of Moves",
    question: "Do competitors move blindly at the same time, or does one side observe an earlier move first?",
    hint: "Simultaneous means acting without seeing the rival's current decision—not necessarily at the same clock second.",
    options: [
      {
        id: "simultaneous",
        label: "Simultaneous Moves (Neither Sees Rival Choice First)",
        shortChoice: "Simultaneous Moves",
        detail: "Sealed bids, holiday promo calendars, simultaneous capacity or price cuts.",
        nextNodeId: "sim_horizon",
      },
      {
        id: "sequential",
        label: "Sequential Moves (Staged Entry, Investment, or Commitments)",
        shortChoice: "Sequential Moves",
        detail: "One player commits capital, capacity, or contract terms before the follower reacts.",
        nextNodeId: "seq_commitment",
      },
    ],
  },
  sim_horizon: {
    id: "sim_horizon",
    stepTitle: "Step 3: Repetition & Stability",
    shortTitle: "Horizon & Stability",
    question: "Is this a one-shot encounter, an ongoing relationship, or a zero-sum cat-and-mouse duel?",
    hint: "Check whether best responses settle into a pure stable cell or keep cycling.",
    options: [
      {
        id: "oneshot_dilemma",
        label: "One-Shot Dominance / Mutual Price War Trap",
        shortChoice: "One-Shot Dilemma",
        detail: "Individual rationality pushes both firms into cutthroat discounting or capex waste.",
        resultId: "res_w1",
      },
      {
        id: "multi_action_matrix",
        label: "Multi-Action Market Matrix (Cournot, Bertrand, Coordination)",
        shortChoice: "Multi-Action Matrix",
        detail: "Need iterated elimination of dominated strategies (IESDS) and best-response mapping.",
        resultId: "res_w3",
      },
      {
        id: "cyclic_predictability",
        label: "Cyclic Exploitation (Promotions, Audits, Inspections)",
        shortChoice: "Cyclic Counterplay",
        detail: "Being predictable lets rivals counter you; no pure-strategy equilibrium exists.",
        resultId: "res_w4",
      },
      {
        id: "repeated_horizon",
        label: "Ongoing / Infinitely Repeated Market Competition",
        shortChoice: "Repeated Horizon",
        detail: "Firms interact week after week and can reward restraint or punish defectors tomorrow.",
        resultId: "res_w6",
      },
    ],
  },
  seq_commitment: {
    id: "seq_commitment",
    stepTitle: "Step 3: Incentives & Commitment Power",
    shortTitle: "Commitment Power",
    question: "Are payoffs fixed along the tree, or must you take a costly upfront action to alter future incentives?",
    hint: "Empty threats fail backward induction unless sunk commitments change what is profitable later.",
    options: [
      {
        id: "pure_tree",
        label: "Pure Sequential Tree (Look Ahead, Reason Backward)",
        shortChoice: "Fixed-Payoff Tree",
        detail: "Evaluate first-mover vs. fast-follower timing and spot non-credible bluff threats.",
        resultId: "res_w2",
      },
      {
        id: "strategic_move",
        label: "Credible Commitment (Capacity Build, Burning Bridges, MFC)",
        shortChoice: "Upfront Commitment K",
        detail: "Pay upfront capital K or restrict flexibility so aggressive response becomes credible.",
        resultId: "res_w5",
      },
    ],
  },
  auction_focus: {
    id: "auction_focus",
    stepTitle: "Step 2: Auction Architecture & Risks",
    shortTitle: "Auction Role",
    question: "What is your strategic role and central risk in the bidding environment?",
    hint: "Distinguish bidding rules under independent private values from mechanism design, common values, or cartels.",
    options: [
      {
        id: "bidder_rules",
        label: "Choose Optimal Bid (First-Price vs. Vickrey vs. English/Dutch)",
        shortChoice: "Optimal Bidding",
        detail: "Compute bid shading, truthful dominance, procurement quality weights, or basic Winner's Curse.",
        resultId: "res_w7",
      },
      {
        id: "mechanism_design",
        label: "Design Rules, Set Reserves, Stop Cartels, or Run Ad Slots",
        shortChoice: "Mechanism Design",
        detail: "Optimize Myerson reserves, audit collusion rings, run GSP ad auctions, or SMRA spectrum rules.",
        resultId: "res_w8",
      },
    ],
  },
  info_timing: {
    id: "info_timing",
    stepTitle: "Step 2: Information Timing Diagnosis",
    shortTitle: "Info Timing",
    question: "Does the hidden fact exist BEFORE the contract is signed, or does hidden behavior happen AFTER?",
    hint: "Timing separates hidden types (Adverse Selection) from hidden actions (Moral Hazard).",
    options: [
      {
        id: "ex_ante_lemons",
        label: "Before Agreement: Hidden Type / Quality (Adverse Selection)",
        shortChoice: "Ex-Ante Hidden Type",
        detail: "Buyers fear lemons or insurers face hidden high-risk pools before signing.",
        resultId: "res_w10_adverse",
      },
      {
        id: "ex_post_effort",
        label: "After Agreement: Hidden Effort / Carelessness (Moral Hazard)",
        shortChoice: "Ex-Post Hidden Effort",
        detail: "Agents shirk, game metrics, or act recklessly once insulated from downside risk.",
        resultId: "res_w10_moral",
      },
    ],
  },
};

const DIAGNOSTIC_RESULTS: Record<string, DiagnosticResult> = {
  res_w1: {
    id: "res_w1",
    weekId: 1,
    weekLabel: "Class 2",
    frameworkName: "Prisoner's Dilemma & Strictly Dominant Strategies",
    shortModel: "Prisoner's Dilemma",
    shortStrategy: "Reshape payoffs or repeat play",
    phase: "Phase I · Map the Game",
    formulaLatex: "u_i(s_i^D, s_{-i}) > u_i(s_i, s_{-i}) \\quad \\forall s_{-i}",
    diagnosisSummary:
      "Each firm holds a strictly dominant incentive to undercut, producing an individually rational but collectively damaging equilibrium.",
    actionRule:
      "Do not rely on goodwill to sustain cooperative prices; change the payoff structure via differentiation, repeated penalties, or binding contracts.",
    primaryTrap:
      "Confusing joint profit maximization with individual equilibrium stability—rational rivals will defect from unbacked agreements.",
  },
  res_w2: {
    id: "res_w2",
    weekId: 2,
    weekLabel: "Class 3",
    frameworkName: "Extensive-Form Game Trees & Backward Induction",
    shortModel: "Backward Induction (SPNE)",
    shortStrategy: "Fold back from terminal nodes",
    phase: "Phase I · Map the Game",
    formulaLatex: "\\max_{a_1} \\; u_1\\big(a_1, BR_2(a_1)\\big)",
    diagnosisSummary:
      "Sequential moves allow later players to observe earlier choices, stripping away threats that are unprofitable to execute when reached.",
    actionRule:
      "Map the terminal nodes first, determine the follower's rational choice at each branch, and fold backward to choose your optimal opening move.",
    primaryTrap:
      "Believing cheap-talk threats at the root node when the rival's subgame payoff favors accommodation.",
  },
  res_w3: {
    id: "res_w3",
    weekId: 3,
    weekLabel: "Class 4",
    frameworkName: "IESDS, Nash Equilibrium, Cournot & Bertrand",
    shortModel: "IESDS & Cournot/Bertrand",
    shortStrategy: "Prune dominated moves; avoid price war",
    phase: "Phase I · Map the Game",
    formulaLatex: "s_i^* \\in BR_i(s_{-i}^*) \\iff u_i(s_i^*, s_{-i}^*) \\ge u_i(s_i, s_{-i}^*)",
    diagnosisSummary:
      "Simultaneous oligopoly games balance mutual best responses; competing on homogeneous price collapses margins toward cost (Bertrand), unlike capacity choices (Cournot).",
    actionRule:
      "Iteratively prune strictly dominated actions (IESDS), mark overlapping best-response pairs, and compete on capacity or differentiation rather than raw price.",
    primaryTrap:
      "Playing a dominated action hoping a rival makes an irrational mistake, or underpricing homogeneous goods to zero margin.",
  },
  res_w4: {
    id: "res_w4",
    weekId: 4,
    weekLabel: "Class 5",
    frameworkName: "Mixed Strategies & The Indifference Principle",
    shortModel: "Mixed Strategy Nash",
    shortStrategy: "Randomize to make rival indifferent",
    phase: "Phase II · Shape Behavior",
    formulaLatex: "E[u_{-i}(\\text{Action A} \\mid p^*)] = E[u_{-i}(\\text{Action B} \\mid p^*)]",
    diagnosisSummary:
      "When best responses cycle with no pure Nash equilibrium, deterministic schedules become an open target for rival counter-moves.",
    actionRule:
      "Compute your equilibrium mixing probability p* by equalising the OTHER player's expected payoffs across their choices.",
    primaryTrap:
      "Assuming 50-50 coin flips or using your own payoffs instead of the rival's payoffs to derive your randomization weights.",
  },
  res_w5: {
    id: "res_w5",
    weekId: 5,
    weekLabel: "Class 6",
    frameworkName: "Strategic Moves & Irreversible Commitment",
    shortModel: "Strategic Commitment (K)",
    shortStrategy: "Commit visible, irreversible K",
    phase: "Phase II · Shape Behavior",
    formulaLatex: "u_{\\text{commit}} - K > u_{\\text{accommodate}}",
    diagnosisSummary:
      "An observable, prior, costly-to-reverse action reshapes your own future payoffs so aggressive defense becomes credible and deters rivals.",
    actionRule:
      "Ensure four pillars—Prior, Observable, Irreversible, and Net-Profitable after deducting upfront capital K—before eliminating optionality.",
    primaryTrap:
      "Issuing unobservable or reversible pledges that fail to move the rival's anticipation, or over-investing K > benefit.",
  },
  res_w6: {
    id: "res_w6",
    weekId: 6,
    weekLabel: "Class 7",
    frameworkName: "Repeated Games, Discount Factor & Trigger Punishments",
    shortModel: "Repeated Trigger Games",
    shortStrategy: "Enforce δ ≥ δ* & calibrate forgiveness",
    phase: "Phase II · Shape Behavior",
    formulaLatex: "\\delta \\ge \\delta^* = \\frac{T - R}{T - P}",
    diagnosisSummary:
      "Ongoing competition sustains tacit cooperation only if the discounted future loss from triggering retaliation outweighs today's temptation gain.",
    actionRule:
      "Raise interaction frequency, strengthen transparency, and match tolerance/forgiveness rules to noisy monitoring environments.",
    primaryTrap:
      "Expecting cooperation with a known fixed end date (finite backward unraveling) or when an impatient partner fails the weakest-link delta bound.",
  },
  res_w7: {
    id: "res_w7",
    weekId: 7,
    weekLabel: "Class 8",
    frameworkName: "Auctions I: Truthful Vickrey vs. Bid Shading & Winner's Curse",
    shortModel: "Auctions I (FPA / SPA)",
    shortStrategy: "Shade FPA; bid truth in Vickrey",
    phase: "Phase III · Design Deals & Information",
    formulaLatex: "b^*_{FPA}(v) = \\frac{n-1}{n}v, \\qquad b^*_{SPA}(v) = v",
    diagnosisSummary:
      "Private-value second-price/English auctions make truthful valuation dominant, whereas first-price/Dutch auctions require shading bids below true value.",
    actionRule:
      "Shade strictly in First-Price formats, bid true value in Second-Price private formats, and apply adverse-selection conditioning in common-value auctions.",
    primaryTrap:
      "Bidding unconditional asset estimates in common-value auctions—winning signals you were the most optimistic bidder (Winner's Curse).",
  },
  res_w8: {
    id: "res_w8",
    weekId: 8,
    weekLabel: "Class 9",
    frameworkName: "Auctions II: Myerson Reserves, Collusion, GSP & SMRA",
    shortModel: "Mechanism Design & GSP",
    shortStrategy: "Set Myerson reserves; break cartels",
    phase: "Phase III · Design Deals & Information",
    formulaLatex: "r^* = \\frac{V_{\\max} + v_0}{2}",
    diagnosisSummary:
      "Auction architecture controls cartel breakdown (sealed FPA triggers defection), optimal reserve revenue, and multi-slot ad bidding behavior.",
    actionRule:
      "Use sealed bids against bidder rings, set reserve prices strictly above seller cost (Myerson), and run SMRA activity rules for multi-lot packages.",
    primaryTrap:
      "Bidding truthfully in Generalized Second Price (GSP) search ad auctions where dropping one slot can yield far higher margin per click.",
  },
  res_w9: {
    id: "res_w9",
    weekId: 9,
    weekLabel: "Class 10",
    frameworkName: "Nash & Rubinstein Bargaining + Multi-Issue Deal Design",
    shortModel: "Nash & Rubinstein Bargaining",
    shortStrategy: "Boost BATNA/runway; bundle issues",
    phase: "Phase III · Design Deals & Information",
    formulaLatex: "x_1^* = \\frac{1 - \\delta_2}{1 - \\delta_1 \\delta_2}, \\qquad u_1^* = d_1 + \\alpha(F - d_1 - d_2)",
    diagnosisSummary:
      "Bargaining power stems from disagreement outside options (BATNA) and relative patience; impatience shrinks first-mover leverage.",
    actionRule:
      "Fortify credible outside alternatives, lengthen cash runway before opening talks, and bundle asymmetric non-price issues to create positive ZOPA.",
    primaryTrap:
      "Splitting the gross pie 50-50 instead of splitting net surplus above threat points, or arguing over single-issue price until talks collapse.",
  },
  res_w10_adverse: {
    id: "res_w10_adverse",
    weekId: 10,
    weekLabel: "Class 11",
    frameworkName: "Adverse Selection, Lemons Unraveling, Signalling & Screening",
    shortModel: "Adverse Selection & Signals",
    shortStrategy: "Separate types via costly signal/menu",
    phase: "Phase III · Design Deals & Information",
    formulaLatex: "c_H \\le p_H - p_L \\le c_L",
    diagnosisSummary:
      "Hidden pre-contract types trigger unraveling when high-quality sellers exit pooled pricing; separation requires a mechanism cheaper for strong types than weak types.",
    actionRule:
      "Deploy costly warranties/certifications (if informed moves first) or tiered contract menus (if uninformed moves first), auditing wealth exclusion limits.",
    primaryTrap:
      "Treating expected pool quality as constant after high-quality exit, or mistaking uniform advertising spend for a credible separating signal.",
  },
  res_w10_moral: {
    id: "res_w10_moral",
    weekId: 10,
    weekLabel: "Class 11",
    frameworkName: "Moral Hazard, Input Monitoring vs. Output Rewards",
    shortModel: "Moral Hazard & Agency",
    shortStrategy: "Balance output pay, deductibles & audits",
    phase: "Phase III · Design Deals & Information",
    formulaLatex: "w = \\alpha + \\beta Y \\quad \\text{(Balance } \\beta^2\\sigma^2 \\text{ risk vs. audit cost } M\\text{)}",
    diagnosisSummary:
      "Hidden post-deal actions invite shirking, recklessness, or metric gaming whenever risk or cost is shifted onto counterparties.",
    actionRule:
      "Pair output incentives with deductibles/exclusions (to preserve buyer care) or direct input audits when output noise is high or metrics are gameable.",
    primaryTrap:
      "Fixing ex-ante adverse selection (e.g. a full replacement warranty) while ignoring newly triggered ex-post buyer carelessness.",
  },
};

const QUICK_SCENARIOS = [
  {
    label: "Price War Trap",
    path: [
      { nodeId: "root", optId: "competitive_moves" },
      { nodeId: "timing_check", optId: "simultaneous" },
      { nodeId: "sim_horizon", optId: "repeated_horizon" },
    ],
    resultId: "res_w6",
  },
  {
    label: "Upfront Plant Investment",
    path: [
      { nodeId: "root", optId: "competitive_moves" },
      { nodeId: "timing_check", optId: "sequential" },
      { nodeId: "seq_commitment", optId: "strategic_move" },
    ],
    resultId: "res_w5",
  },
  {
    label: "M&A Runway Split",
    path: [{ nodeId: "root", optId: "bargaining_split" }],
    resultId: "res_w9",
  },
  {
    label: "Warranty vs. Lemons",
    path: [
      { nodeId: "root", optId: "hidden_info" },
      { nodeId: "info_timing", optId: "ex_ante_lemons" },
    ],
    resultId: "res_w10_adverse",
  },
  {
    label: "Search Ad Slots & Cartels",
    path: [
      { nodeId: "root", optId: "auction_allocation" },
      { nodeId: "auction_focus", optId: "mechanism_design" },
    ],
    resultId: "res_w8",
  },
];

interface CheatSheetItem {
  weekId: number;
  cluster: "map" | "shape" | "design";
  clusterLabel: string;
  title: string;
  diagnosticCue: string;
  solutionConcept: string;
  formulaLatex: string;
  executiveRule: string;
  workedExample: string;
}

const CHEAT_SHEET_ROWS: CheatSheetItem[] = [
  {
    weekId: 1,
    cluster: "map",
    clusterLabel: "Map the Game",
    title: "Strategic Interdependence & Prisoner's Dilemma",
    diagnosticCue: "Simultaneous one-shot choices where each firm gains individually by undercutting rivals.",
    solutionConcept: "Strictly Dominant Strategy Equilibrium",
    formulaLatex: "u_i(D, s_{-i}) > u_i(C, s_{-i}) \\;\\forall s_{-i}, \\quad (D,D) \\prec (C,C)",
    executiveRule: "Never assume mutual restraint holds in a one-shot dilemma without changing payoffs or repeating play.",
    workedExample: "Coca-Cola vs. Pepsi: Both net $4B if high price, $2B if both discount, $5B/$0.5B on unilateral cut -> both discount ($2B each).",
  },
  {
    weekId: 2,
    cluster: "map",
    clusterLabel: "Map the Game",
    title: "Sequential Moves & Backward Induction",
    diagnosticCue: "Staged decisions where followers observe earlier actions before choosing.",
    solutionConcept: "Subgame Perfect Nash Equilibrium (SPNE)",
    formulaLatex: "\\text{Solve } a_T^* \\text{ at terminal nodes } \\to \\text{ fold back to } a_1^*",
    executiveRule: "Evaluate threats by checking whether carrying them out is rational at the future decision node.",
    workedExample: "Market entry: If fighting after entry yields -1 vs. accommodate +2, entrant ignores 'we will crush you' threat and enters.",
  },
  {
    weekId: 3,
    cluster: "map",
    clusterLabel: "Map the Game",
    title: "Simultaneous Equilibria: IESDS, Cournot & Bertrand",
    diagnosticCue: "Multi-action matrices or simultaneous output (Cournot) vs. price (Bertrand) competition.",
    solutionConcept: "IESDS & Pure Nash Equilibrium",
    formulaLatex: "P_{\\text{monopoly}} > P_{\\text{Cournot}} > P_{\\text{Bertrand}} = MC",
    executiveRule: "Prune strictly dominated options iteratively; compete via differentiation or capacity to avoid Bertrand margin collapse.",
    workedExample: "Airbus vs. Boeing duopoly sets capacity q_i to equalize marginal revenue with marginal cost, maintaining positive duopoly margins above MC.",
  },
  {
    weekId: 4,
    cluster: "shape",
    clusterLabel: "Shape Behavior",
    title: "Mixed Strategies & Unpredictability",
    diagnosticCue: "Best-response cycles (Matching Pennies, promotional defense, regulatory inspections).",
    solutionConcept: "Mixed Strategy Nash Equilibrium (Indifference Principle)",
    formulaLatex: "E[u_2(\\text{Mon} \\mid p^*)] = E[u_2(\\text{Wed} \\mid p^*)] \\implies p^* = 0.25",
    executiveRule: "Derive YOUR mixing weight p* by keeping the RIVAL indifferent—never guess 50-50 blindly.",
    workedExample: "Coffee Chain: Rival defends busy Monday 60% (q*=0.60), so rational chain hits quieter Wednesday 75% (1-p*=0.75).",
  },
  {
    weekId: 5,
    cluster: "shape",
    clusterLabel: "Shape Behavior",
    title: "Credible Commitment & Strategic Moves",
    diagnosticCue: "Can an irreversible upfront investment K transform an empty threat into deterrence?",
    solutionConcept: "Commitment-Altered Subgame Perfection",
    formulaLatex: "u_{\\text{Fight}}(K) > u_{\\text{Accom}}(K) \\;\\&\\; \\pi_{\\text{Deter}} - K > \\pi_{\\text{Share}}",
    executiveRule: "Spend upfront capital K only if it is observable, irreversible, flips your future node incentive, and pays net returns.",
    workedExample: "Spending K=1 on dedicated plant capacity cuts war losses from -1 to 0 (> -1 accommodate), deterring entrant and netting 5-1 = 4 (>2).",
  },
  {
    weekId: 6,
    cluster: "shape",
    clusterLabel: "Shape Behavior",
    title: "Repeated Games & Tacit Cooperation",
    diagnosticCue: "Indefinite horizon interactions where today's defection triggers tomorrow's retaliation.",
    solutionConcept: "Grim Trigger & Tit-for-Tat Sustainability",
    formulaLatex: "\\delta \\ge \\delta^* = \\frac{T - R}{T - P}, \\qquad \\delta \\ge \\max(\\delta_1^*, \\delta_2^*)",
    executiveRule: "Cooperation is constrained by the most impatient player (weakest link); noisy monitoring needs calibrated forgiveness.",
    workedExample: "With R=10, T=14, P=8: threshold delta* = (14-10)/(14-8) = 4/6 = 2/3. Cooperation holds if both partners' delta >= 0.67.",
  },
  {
    weekId: 7,
    cluster: "design",
    clusterLabel: "Deals & Information",
    title: "Auctions I: Canonical Formats & Winner's Curse",
    diagnosticCue: "Choosing optimal bids across First-Price, Second-Price, English, Dutch, or procurement scoring.",
    solutionConcept: "Vickrey Dominance, Bayesian Shading & Common-Value Conditioning",
    formulaLatex: "b^*_{FPA}(v) = \\frac{n-1}{n}v, \\qquad \\mathbb{E}[R] = \\frac{n-1}{n+1}V_{\\max}",
    executiveRule: "Bid truthfully in Vickrey private auctions, shade (n-1)/n in First-Price, and shade for adverse selection on common assets.",
    workedExample: "With n=4 bidders uniform on [0,100] and private value v=80: optimal FPA bid is (3/4)*80 = 60, yielding margin 20 upon winning.",
  },
  {
    weekId: 8,
    cluster: "design",
    clusterLabel: "Deals & Information",
    title: "Auctions II: Reserves, Cartels, GSP Ads & SMRA",
    diagnosticCue: "Seller rule design: breaking bidding rings, setting reserves, pricing search ad slots.",
    solutionConcept: "Myerson Reserve, Linkage Principle & GSP Equilibrium",
    formulaLatex: "r^* = \\frac{V_{\\max} + v_0}{2} \\quad \\text{(Revenue-maximizing reserve)}",
    executiveRule: "Use sealed First-Price bids to break cartels via secret defection incentives; never bid naively at valuation in GSP ads.",
    workedExample: "GSP Search Ads: Bidding $10 wins Slot 1 (200 clicks @ $2 margin = $400), whereas shading to $7 wins Slot 2 (120 clicks @ $6 margin = $720).",
  },
  {
    weekId: 9,
    cluster: "design",
    clusterLabel: "Deals & Information",
    title: "Bargaining, Patience & Package Structuring",
    diagnosticCue: "Bilateral surplus division F with outside options d_1, d_2, time pressure, and multi-issue terms.",
    solutionConcept: "Nash Bargaining Solution & Rubinstein Alternating Offers",
    formulaLatex: "x_1^* = d_1 + \\frac{1}{2}(F - d_1 - d_2), \\qquad x_{1,\\text{Rub}}^* = \\frac{1-\\delta_2}{1-\\delta_1\\delta_2}",
    executiveRule: "Divide NET surplus above threat points, fortify cash runway to boost delta, and bundle asymmetric non-price issues.",
    workedExample: "Fintech startup (delta_1=0.50) vs. bank (delta_2=0.95) over $100M: startup captures (1-0.95)/(1-0.475) = 9.52% ($9.52M) despite moving first.",
  },
  {
    weekId: 10,
    cluster: "design",
    clusterLabel: "Deals & Information",
    title: "Asymmetric Information, Signalling & Screening",
    diagnosticCue: "Hidden quality before deal (Adverse Selection) vs. hidden effort after deal (Moral Hazard).",
    solutionConcept: "Single-Crossing Separating Equilibrium & Principal-Agent Menus",
    formulaLatex: "c_H \\le p_H - p_L \\le c_L \\quad \\text{(Separating Signal Window)}",
    executiveRule: "Test whether imitators fail profitability under your signal, and audit remedies for buyer carelessness or asset-poor exclusion.",
    workedExample: "HK Phone 2-yr warranty (W=HK$4,000): 5%-defect firm pays HK$200/unit vs. 40%-defect imitator HK$1,600/unit (8x higher -> separates cleanly).",
  },
];

interface CapstoneDrill {
  id: string;
  title: string;
  frameworksCombined: string;
  scenario: string;
  prompt: string;
  options: string[];
  correctIdx: number;
  synthesisBreakdown: string;
}

const CAPSTONE_DRILLS: CapstoneDrill[] = [
  {
    id: "cap-1",
    title: "Case I: Sovereign 5G Spectrum Tender & Telecom Post-Auction Pricing",
    frameworksCombined: "Class 9 (SMRA Mechanism) + Class 7 (Repeated Duopoly) + Class 6 (Capacity Commitment)",
    scenario:
      "A national telecom regulator shifts from single-round sealed bidding to a Simultaneous Multi-Round Ascending (SMRA) auction with strict activity rules for regional 5G licenses. Afterward, the two winning carriers will compete monthly in retail mobile plans for the next 10 years, though churn monitoring makes rival discounts noisy.",
    prompt:
      "Why does the SMRA format mitigate exposure risk compared to sequential auctions, and what discipline must both winning carriers adopt in retail pricing afterward?",
    options: [
      "SMRA lets carriers assemble complementary regional bundles simultaneously while observing price discovery; afterward, because retail discount detection is noisy, carriers should pair monitoring with calibrated forgiveness (not rigid Grim Trigger) so accidental shocks do not trigger permanent price wars.",
      "SMRA guarantees every bidder pays zero above reserve price, and Grim Trigger is ideal in noisy markets because it punishes forever on the first churn fluctuation.",
      "SMRA forces bidders to bid blind without seeing any rival rounds, turning post-auction retail competition into a one-shot Prisoner's Dilemma.",
      "Carriers should bid twice their true common valuation in SMRA to enjoy the Winner's Curse, then use mixed 50-50 random pricing forever.",
    ],
    correctIdx: 0,
    synthesisBreakdown:
      "Integration Map: (1) Class 9 SMRA prevents stranded regional licenses (exposure risk) through simultaneous rounds and activity rules preventing sniping. (2) Class 7 Repeated Games warns that harsh Grim Trigger destroys long-term cooperation in noisy retail churn environments—bounded punishment + forgiveness (Tit-for-Two-Tats / Win-Stay Lose-Shift) stabilizes long-horizon duopoly margins.",
  },
  {
    id: "cap-2",
    title: "Case II: Enterprise SaaS Acquisition During Quality Skepticism & Cash Runway Crunch",
    frameworksCombined: "Class 10 (Rubinstein Patience & BATNA) + Class 11 (Adverse Selection & Earnouts)",
    scenario:
      "A fast-growing cybersecurity SaaS startup with 4 months of cash runway (delta = 0.55) seeks a buyout from a patient strategic acquirer (delta = 0.96). Worse, the acquirer fears legacy code vulnerabilities (hidden quality before signing) and worries the founders might stop shipping roadmap features after payout (hidden effort after signing).",
    prompt:
      "Which combined financial and contractual architecture solves both the startup's weak bargaining position and the two asymmetric-information frictions?",
    options: [
      "Secure a bridge credit line or rival term sheet first to raise BATNA and patience, then bridge remaining valuation gaps via a multi-issue package: independent code certification + verifiable milestone earnouts tied to post-close retention and uptime.",
      "Accept a flat 50-50 split immediately before disclosing anything, and ask the acquirer to trust a verbal guarantee that code defects are zero.",
      "Pay the acquirer a large refundable deposit without third-party audits, eliminating both cash runway pressure and post-close developer effort concerns.",
      "Switch from Rubinstein bargaining to a Dutch descending auction where only the current acquirer participates.",
    ],
    correctIdx: 0,
    synthesisBreakdown:
      "Integration Map: (1) Class 10 Rubinstein shows that negotiating with 4 months of cash transfers ~88% of net surplus to the patient buyer—securing a bridge facility raises d_1 and delta_1 before opening. (2) Class 11 separates two timing risks: pre-deal hidden code quality (Adverse Selection -> independent security audit/certification) vs. post-deal founder effort (Moral Hazard -> milestone-linked earnout incentives with clear non-gameable retention metrics).",
  },
  {
    id: "cap-3",
    title: "Case III: Launching Certified Hardware With Preemptive Capacity & Anti-Imitation Warranty",
    frameworksCombined: "Class 6 (Sunk Commitment K) + Class 11 (Costly Warranty Signal) + Class 5 (Promo Randomization)",
    scenario:
      "An electronics OEM wants to launch a flagship rugged handset against cheap low-reliability imitators (40% defect rate vs. OEM's 5% defect rate) while deterring a rival OEM from cloning its retail channel and running predictable holiday counter-promotions.",
    prompt:
      "How do Commitment, Signalling, and Mixed Strategies divide responsibilities cleanly across this three-part launch?",
    options: [
      "Commit dedicated component capacity upfront (Class 6) to deter rival channel entry, offer a 2-year replacement warranty with abuse exclusions (Class 11) that imitators find 8x costlier to copy, and randomize retail promo windows via the Indifference Principle (Class 5) so rivals cannot pre-defend peak weeks.",
      "Spend heavily on identical celebrity ads (Class 11) to prove hardware reliability, hide all capacity plans (Class 6), and always discount on the exact same holiday Friday (Class 5).",
      "Eliminate all warranties so imitators exit automatically, then apply backward induction to a simultaneous zero-sum matrix.",
      "Use a Myerson reserve price on retail phone units while requiring employees to work without monitoring or output metrics.",
    ],
    correctIdx: 0,
    synthesisBreakdown:
      "Integration Map: Each strategic lever targets a distinct game structure—(1) Class 6 visible irreversible capacity alters rivals' entry payoffs; (2) Class 11 warranty with differential defect cost (HK$200 vs. HK$1,600) + abuse exclusions cures Adverse Selection without creating Buyer Moral Hazard; (3) Class 5 asymmetric promo scheduling avoids rival defensive clustering.",
  },
];

export const CourseSynthesisWorkbench: React.FC<CourseSynthesisWorkbenchProps> = ({
  onNavigateToWeek,
}) => {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("flowchart");

  // Flowchart state
  const [history, setHistory] = useState<DiagnosticHistoryStep[]>([]);
  const [currentNodeId, setCurrentNodeId] = useState<string>("root");
  const [selectedResultId, setSelectedResultId] = useState<string | null>(null);
  const prescriptionDeckRef = useRef<HTMLDivElement | null>(null);

  // Cheat sheet state
  const [clusterFilter, setClusterFilter] = useState<"all" | "map" | "shape" | "design">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedWeekExample, setExpandedWeekExample] = useState<number | null>(1);

  // Capstone drill state
  const [capstoneAnswers, setCapstoneAnswers] = useState<Record<string, number>>({});

  const currentNode = DIAGNOSTIC_NODES[currentNodeId];
  const activeResult = selectedResultId ? DIAGNOSTIC_RESULTS[selectedResultId] : null;

  const handleChooseOption = (option: DiagnosticOption) => {
    const nextHist: DiagnosticHistoryStep[] = [
      ...history,
      {
        nodeId: currentNodeId,
        optionId: option.id,
        optionLabel: option.label,
        shortChoice: option.shortChoice,
      },
    ];
    setHistory(nextHist);
    if (option.resultId) {
      setSelectedResultId(option.resultId);
    } else if (option.nextNodeId) {
      setCurrentNodeId(option.nextNodeId);
    }
  };

  const handleBackStep = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setCurrentNodeId(prev.nodeId);
    setSelectedResultId(null);
  };

  const handleJumpToStep = (stepIndex: number) => {
    if (stepIndex < 0 || stepIndex >= history.length) return;
    const target = history[stepIndex];
    setHistory(history.slice(0, stepIndex));
    setCurrentNodeId(target.nodeId);
    setSelectedResultId(null);
  };

  const handleResetFlowchart = () => {
    setHistory([]);
    setCurrentNodeId("root");
    setSelectedResultId(null);
  };

  const handleLoadQuickScenario = (preset: (typeof QUICK_SCENARIOS)[number]) => {
    const builtHistory: DiagnosticHistoryStep[] = preset.path.map((step) => {
      const node = DIAGNOSTIC_NODES[step.nodeId];
      const opt = node.options.find((o) => o.id === step.optId);
      return {
        nodeId: step.nodeId,
        optionId: step.optId,
        optionLabel: opt ? opt.label : step.optId,
        shortChoice: opt ? opt.shortChoice : step.optId,
      };
    });
    setHistory(builtHistory);
    setCurrentNodeId(preset.path[preset.path.length - 1].nodeId);
    setSelectedResultId(preset.resultId);
  };

  // Visual step-by-step logic path bridging diagnostic nodes -> model match -> strategy recommendation
  const logicFlowNodes = useMemo(() => {
    type FlowNodeStatus = "completed" | "active" | "pending" | "resolved";
    interface FlowStepNode {
      key: string;
      indexLabel: string;
      stageKind: "diagnosis" | "model" | "strategy";
      title: string;
      subtitle: string;
      status: FlowNodeStatus;
      rewindToStepIndex?: number;
      scrollToPrescription?: boolean;
    }

    const steps: FlowStepNode[] = [];

    // 1. Completed diagnostic choices (clickable to rewind & explore alternate paths)
    history.forEach((h, idx) => {
      const node = DIAGNOSTIC_NODES[h.nodeId];
      steps.push({
        key: `hist-${idx}-${h.nodeId}`,
        indexLabel: String(idx + 1).padStart(2, "0"),
        stageKind: "diagnosis",
        title: node?.shortTitle ?? `Step ${idx + 1}`,
        subtitle: h.shortChoice,
        status: "completed",
        rewindToStepIndex: idx,
      });
    });

    // 2. Active diagnostic node + upcoming branch indicator (while still diagnosing)
    if (!activeResult) {
      const activeIdx = history.length + 1;
      steps.push({
        key: `active-${currentNode.id}`,
        indexLabel: String(activeIdx).padStart(2, "0"),
        stageKind: "diagnosis",
        title: currentNode.shortTitle,
        subtitle: "Choose branch below",
        status: "active",
      });

      const hasFurtherSubNode = currentNode.options.some((opt) => Boolean(opt.nextNodeId));
      if (hasFurtherSubNode) {
        steps.push({
          key: `projected-${activeIdx + 1}`,
          indexLabel: String(activeIdx + 1).padStart(2, "0"),
          stageKind: "diagnosis",
          title:
            currentNode.id === "timing_check"
              ? "Horizon or Commitment"
              : "Structural Refinement",
          subtitle: "Determined by choice",
          status: "pending",
        });
      }
    }

    // 3. Model Identification node
    const modelIndex = steps.length + 1;
    steps.push({
      key: "stage-model",
      indexLabel: String(modelIndex).padStart(2, "0"),
      stageKind: "model",
      title: activeResult ? `${activeResult.weekLabel} Model` : "Model Diagnosis",
      subtitle: activeResult ? activeResult.shortModel : "Awaiting structural path",
      status: activeResult ? "completed" : "pending",
      scrollToPrescription: Boolean(activeResult),
    });

    // 4. Final Strategy Recommendation node
    const strategyIndex = steps.length + 1;
    steps.push({
      key: "stage-strategy",
      indexLabel: String(strategyIndex).padStart(2, "0"),
      stageKind: "strategy",
      title: "Final Strategy",
      subtitle: activeResult ? activeResult.shortStrategy : "Action rule & trap audit",
      status: activeResult ? "resolved" : "pending",
      scrollToPrescription: Boolean(activeResult),
    });

    return steps;
  }, [history, currentNode, activeResult]);

  const filteredCheatRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CHEAT_SHEET_ROWS.filter((row) => {
      const matchesCluster = clusterFilter === "all" || row.cluster === clusterFilter;
      if (!matchesCluster) return false;
      if (!q) return true;
      return (
        row.title.toLowerCase().includes(q) ||
        row.diagnosticCue.toLowerCase().includes(q) ||
        row.solutionConcept.toLowerCase().includes(q) ||
        row.executiveRule.toLowerCase().includes(q) ||
        `week ${row.weekId}`.includes(q)
      );
    });
  }, [clusterFilter, searchQuery]);

  const capstoneScore = useMemo(() => {
    const answered = Object.keys(capstoneAnswers).length;
    const correct = CAPSTONE_DRILLS.filter((d) => capstoneAnswers[d.id] === d.correctIdx).length;
    return { answered, correct, total: CAPSTONE_DRILLS.length };
  }, [capstoneAnswers]);

  return (
    <div className="bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-200/90 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
            Class 12 · Course Conclusion &amp; Executive Synthesis (Classes 2–11 Integration)
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-950 dark:text-slate-50 tracking-tight text-balance">
            Strategic Playbook Workbench: Diagnose, Cross-Reference &amp; Synthesize
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Course synthesis workbench tools"
          className="flex items-center p-1 bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 rounded-lg text-xs font-medium shrink-0 self-start lg:self-auto overflow-x-auto max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "flowchart"}
            onClick={() => setActiveTab("flowchart")}
            className={`px-3 py-1.5 min-h-[34px] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "flowchart"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                : "text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
            }`}
          >
            1. Master Diagnostic Flowchart
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "cheatsheet"}
            onClick={() => setActiveTab("cheatsheet")}
            className={`px-3 py-1.5 min-h-[34px] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "cheatsheet"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                : "text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
            }`}
          >
            2. 10-Class Formula Cheat Sheet
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "capstone"}
            onClick={() => setActiveTab("capstone")}
            className={`px-3 py-1.5 min-h-[34px] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "capstone"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                : "text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
            }`}
          >
            3. Mixed-Topic Capstone Lab
          </button>
        </div>
      </div>

      {/* TAB 1: MASTER GAME-SELECTION DIAGNOSTIC FLOWCHART */}
      {activeTab === "flowchart" && (
        <div className="space-y-5">
          {/* Quick Scenario Jump Bar */}
          <div className="flex flex-wrap items-center gap-2 text-xs pb-3 border-b border-stone-200/80 dark:border-slate-800">
            <span className="text-stone-600 dark:text-slate-400 font-medium shrink-0">Quick Case Trace:</span>
            {QUICK_SCENARIOS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handleLoadQuickScenario(preset)}
                className="px-2.5 py-1.5 min-h-[34px] rounded-md border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/85 dark:bg-slate-950/60 hover:bg-[#F0ECE3] dark:hover:bg-slate-800 text-stone-700 dark:text-slate-300 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Visual Step-by-Step Diagnostic Breadcrumb & Logic Flow Pathing Indicator */}
          <nav
            aria-label="Diagnostic logic flow from model diagnosis to strategy recommendation"
            className="bg-[#F7F5F0]/80 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold">
                <span>Logic Flow Path</span>
                <span aria-hidden="true" className="text-stone-400 dark:text-slate-600">·</span>
                <span className="font-normal text-stone-600 dark:text-slate-400">
                  {activeResult
                    ? `Complete (${history.length} diagnostic ${history.length === 1 ? "step" : "steps"} → ${activeResult.weekLabel} strategy)`
                    : `Diagnosing step ${history.length + 1} — click any completed node to rewind`}
                </span>
              </div>
              <div className="font-mono tabular-nums text-[11px] text-stone-600 dark:text-slate-400">
                {activeResult
                  ? "Status: Strategy Prescribed"
                  : history.length === 0
                    ? "Stage: Model Diagnosis"
                    : "Stage: Narrowing Equilibrium"}
              </div>
            </div>

            <ol className="flex items-stretch gap-1.5 overflow-x-auto pb-1">
              {logicFlowNodes.map((step, idx) => {
                const isLast = idx === logicFlowNodes.length - 1;
                const isClickableRewind = step.rewindToStepIndex !== undefined;
                const isClickableResult = Boolean(step.scrollToPrescription);
                const isInteractive = isClickableRewind || isClickableResult;

                const statusText =
                  step.status === "resolved"
                    ? "Recommended"
                    : step.status === "completed"
                      ? step.stageKind === "model"
                        ? "Matched"
                        : "✓ Confirmed"
                      : step.status === "active"
                        ? "Current"
                        : "Next";

                const cardClasses =
                  step.status === "resolved"
                    ? "bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-400 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100"
                    : step.status === "completed"
                      ? "bg-white dark:bg-slate-900 border-blue-300 dark:border-blue-800/90 text-slate-900 dark:text-slate-100 hover:border-blue-500 dark:hover:border-blue-600"
                      : step.status === "active"
                        ? "bg-white dark:bg-slate-900 border-blue-700 dark:border-blue-400 ring-1 ring-blue-700/20 dark:ring-blue-400/25 text-slate-950 dark:text-white"
                        : "bg-transparent border-dashed border-stone-300 dark:border-slate-700 text-stone-500 dark:text-slate-400";

                const badgeTextClasses =
                  step.status === "resolved"
                    ? "text-emerald-800 dark:text-emerald-300"
                    : step.status === "completed" || step.status === "active"
                      ? "text-blue-800 dark:text-blue-400"
                      : "text-stone-400 dark:text-slate-500";

                const nextStep = logicFlowNodes[idx + 1];
                const connectorColor =
                  nextStep?.status === "resolved"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : step.status === "completed"
                      ? "text-blue-700 dark:text-blue-400"
                      : "text-stone-300 dark:text-slate-700";

                const innerContent = (
                  <>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className={`font-mono tabular-nums font-bold ${badgeTextClasses}`}>
                        {step.indexLabel}
                      </span>
                      <span className={`font-medium whitespace-nowrap ${badgeTextClasses}`}>
                        {statusText}
                      </span>
                    </div>
                    <div className="text-xs font-semibold leading-snug truncate">
                      {step.title}
                    </div>
                    <div
                      className={`text-[11px] leading-snug truncate ${
                        step.status === "resolved"
                          ? "text-emerald-900/90 dark:text-emerald-200/90"
                          : step.status === "pending"
                            ? "text-stone-500 dark:text-slate-500"
                            : "text-stone-600 dark:text-slate-400"
                      }`}
                    >
                      {step.subtitle}
                    </div>
                  </>
                );

                return (
                  <li key={step.key} className="flex items-center gap-1.5 min-w-[148px] flex-1">
                    {isInteractive ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (isClickableRewind && step.rewindToStepIndex !== undefined) {
                            handleJumpToStep(step.rewindToStepIndex);
                          } else if (isClickableResult) {
                            prescriptionDeckRef.current?.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                            });
                          }
                        }}
                        aria-label={
                          isClickableRewind
                            ? `Rewind to ${step.title} (currently ${step.subtitle})`
                            : `View ${step.title}: ${step.subtitle}`
                        }
                        title={
                          isClickableRewind
                            ? `Click to rewind to ${step.title}`
                            : `${step.title}: ${step.subtitle}`
                        }
                        className={`w-full h-full text-left rounded-lg border px-3 py-2.5 space-y-0.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${cardClasses}`}
                      >
                        {innerContent}
                      </button>
                    ) : (
                      <div
                        aria-current={step.status === "active" ? "step" : undefined}
                        className={`w-full h-full rounded-lg border px-3 py-2.5 space-y-0.5 transition-colors ${cardClasses}`}
                      >
                        {innerContent}
                      </div>
                    )}

                    {!isLast && (
                      <svg
                        className={`w-4 h-4 shrink-0 transition-colors ${connectorColor}`}
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 10h11" />
                        <path d="m11 6 4 4-4 4" />
                      </svg>
                    )}
                  </li>
                );
              })}
            </ol>

            {/* Concise Deduction Summary Line */}
            {history.length > 0 && (
              <div className="pt-2.5 border-t border-stone-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-stone-700 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Deduction Trace:
                </span>
                {history.map((h, idx) => (
                  <React.Fragment key={`trace-${idx}-${h.nodeId}`}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-stone-400 dark:text-slate-600">
                        &rarr;
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleJumpToStep(idx)}
                      className="font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      {h.shortChoice}
                    </button>
                  </React.Fragment>
                ))}
                {activeResult ? (
                  <>
                    <span aria-hidden="true" className="text-stone-400 dark:text-slate-600">
                      &rArr;
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {activeResult.weekLabel} ({activeResult.shortModel})
                    </span>
                    <span aria-hidden="true" className="text-stone-400 dark:text-slate-600">
                      &rarr;
                    </span>
                    <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                      {activeResult.shortStrategy}
                    </span>
                  </>
                ) : (
                  <>
                    <span aria-hidden="true" className="text-stone-400 dark:text-slate-600">
                      &rarr;
                    </span>
                    <span className="italic text-stone-500 dark:text-slate-400">
                      {currentNode.shortTitle}...
                    </span>
                  </>
                )}
              </div>
            )}
          </nav>

          {/* Two-Zone Sandbox Layout (~65% Interactive Tree Stage / ~35% Result Readout) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Stage: Interactive Decision Tree */}
            <div
              className="lg:col-span-7 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-5"
              aria-live="polite"
            >
              {/* Step Controls Header */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-stone-200/90 dark:border-slate-800 text-xs">
                <div className="font-mono tabular-nums text-stone-700 dark:text-slate-300 font-semibold">
                  Step {activeResult ? history.length : history.length + 1} · Diagnostic Path
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleBackStep}
                    disabled={history.length === 0}
                    className="px-2.5 py-1.5 min-h-[34px] rounded-md border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleResetFlowchart}
                    disabled={history.length === 0 && !selectedResultId}
                    className="px-2.5 py-1.5 min-h-[34px] rounded-md border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Confirmed Diagnostic Criteria (Clickable to Rewind) */}
              {history.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                    Confirmed Structure:
                  </div>
                  <div className="space-y-1.5">
                    {history.map((h, idx) => (
                      <button
                        key={`${h.nodeId}-${idx}`}
                        type="button"
                        onClick={() => handleJumpToStep(idx)}
                        title="Click to revisit and change this diagnostic choice"
                        className="w-full text-left flex items-center justify-between gap-2 text-xs bg-white dark:bg-slate-900 hover:bg-blue-50/40 dark:hover:bg-slate-800/80 border border-stone-200/90 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-lg px-3 py-2 text-stone-700 dark:text-slate-300 transition-colors cursor-pointer group"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="font-mono tabular-nums font-bold text-blue-800 dark:text-blue-400 shrink-0">
                            0{idx + 1}.
                          </span>
                          <span className="font-medium truncate">{h.optionLabel}</span>
                        </span>
                        <span className="text-[11px] font-medium text-stone-400 dark:text-slate-500 group-hover:text-blue-800 dark:group-hover:text-blue-400 shrink-0 whitespace-nowrap">
                          Change
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Question Prompt OR Complete Banner */}
              {!activeResult ? (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                      {currentNode.stepTitle}
                    </div>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-slate-950 dark:text-slate-50 leading-snug">
                      {currentNode.question}
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                      {currentNode.hint}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {currentNode.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleChooseOption(opt)}
                        className="w-full text-left p-3.5 bg-white dark:bg-slate-900 hover:bg-blue-50/50 dark:hover:bg-blue-950/40 border border-stone-200/90 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-700 rounded-lg transition-colors space-y-1 group cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-semibold text-slate-950 dark:text-slate-100 group-hover:text-blue-800 dark:group-hover:text-blue-300">
                            {opt.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className="text-xs font-mono text-stone-500 dark:text-slate-400 group-hover:text-blue-800 dark:group-hover:text-blue-400 shrink-0"
                          >
                            &rarr;
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                          {opt.detail}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                      Diagnosis Complete · Matched to {activeResult.weekLabel}
                    </span>
                    <button
                      type="button"
                      onClick={handleResetFlowchart}
                      className="text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Diagnose Another Problem
                    </button>
                  </div>
                  <p className="text-xs text-stone-700 dark:text-slate-300 leading-relaxed">
                    Follow the prescription panel on the right, or jump straight to the {activeResult.weekLabel} interactive simulator and formal derivations.
                  </p>
                </div>
              )}
            </div>

            {/* Right Zone: Model Prescription Deck */}
            <div
              ref={prescriptionDeckRef}
              className="lg:col-span-5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-4"
              aria-live="polite"
            >
              {activeResult ? (
                <>
                  <div className="space-y-1 border-b border-stone-200/80 dark:border-slate-800 pb-3">
                    <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
                      {activeResult.phase} · {activeResult.weekLabel}
                    </div>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-slate-950 dark:text-slate-50 leading-snug">
                      {activeResult.frameworkName}
                    </h4>
                  </div>

                  {/* Governing Condition (KaTeX) */}
                  <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-3 space-y-1.5">
                    <div className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                      Governing Equilibrium Condition
                    </div>
                    <div
                      className="text-slate-950 dark:text-slate-100 overflow-x-auto py-1"
                      dangerouslySetInnerHTML={{
                        __html: renderMath(activeResult.formulaLatex, true),
                      }}
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-950 dark:text-slate-100">
                      Structural Summary
                    </div>
                    <p className="text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                      {activeResult.diagnosisSummary}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      Recommended Action Rule
                    </div>
                    <p className="text-xs text-stone-700 dark:text-slate-300 leading-relaxed">
                      {activeResult.actionRule}
                    </p>
                  </div>

                  <div className="bg-amber-50/75 dark:bg-amber-950/35 border border-amber-200/90 dark:border-amber-900/60 rounded-lg p-3 space-y-1">
                    <div className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                      Key Analytical Trap
                    </div>
                    <p className="text-xs text-amber-950 dark:text-amber-100 leading-relaxed">
                      {activeResult.primaryTrap}
                    </p>
                  </div>

                  {onNavigateToWeek && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigateToWeek(activeResult.weekId, "simulator")}
                        className="flex-1 px-4 py-2 min-h-[38px] bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Open {activeResult.weekLabel} Simulator
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigateToWeek(activeResult.weekId, "notes")}
                        className="px-4 py-2 min-h-[38px] bg-[#F7F5F0] dark:bg-slate-800 hover:bg-[#EFECE4] dark:hover:bg-slate-700 border border-stone-200/90 dark:border-slate-700 text-slate-900 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Lecture Notes
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-1 border-b border-stone-200/80 dark:border-slate-800 pb-3">
                    <div className="text-xs font-medium text-stone-600 dark:text-slate-400">
                      Live Prescription Preview
                    </div>
                    <h4 className="font-serif text-base font-bold text-slate-950 dark:text-slate-100">
                      Select your game structure on the left
                    </h4>
                  </div>
                  <p className="text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                    Game theory starts with diagnosis: identify whether players move simultaneously or sequentially, whether relationships repeat, and whether critical facts are hidden before or after signing.
                  </p>
                  <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-3.5 space-y-2 text-xs text-stone-700 dark:text-slate-300">
                    <div className="font-semibold text-slate-950 dark:text-slate-100">Coverage Across 10 Core Modules:</div>
                    <ul className="space-y-1 list-disc pl-4">
                      <li><strong>Classes 2–4:</strong> Dilemmas, Game Trees, IESDS, Nash, Cournot/Bertrand</li>
                      <li><strong>Classes 5–7:</strong> Mixing, Commitment K, Repeated Trigger Thresholds</li>
                      <li><strong>Classes 8–9:</strong> Auctions, Vickrey Dominance, Myerson Reserves &amp; GSP</li>
                      <li><strong>Classes 10–11:</strong> Rubinstein Bargaining, Lemons, Signalling &amp; Screening</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 10-WEEK FORMULA & FRAMEWORK CHEAT SHEET */}
      {activeTab === "cheatsheet" && (
        <div className="space-y-4">
          {/* Controls: Cluster Filter + Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-3">
            <div
              role="group"
              aria-label="Filter formulas by course phase"
              className="flex items-center gap-1 overflow-x-auto text-xs font-medium"
            >
              {[
                { id: "all", label: "All 10 Classes" },
                { id: "map", label: "Phase I: Map (C2–C4)" },
                { id: "shape", label: "Phase II: Shape (C5–C7)" },
                { id: "design", label: "Phase III: Design (C8–C11)" },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={clusterFilter === btn.id}
                  onClick={() => setClusterFilter(btn.id as typeof clusterFilter)}
                  className={`px-3 py-1.5 min-h-[34px] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    clusterFilter === btn.id
                      ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                      : "text-stone-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="cheat-sheet-search" className="sr-only">
                Search formula, concept, or week
              </label>
              <input
                id="cheat-sheet-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formula, concept, or week..."
                className="w-full md:w-64 px-3 py-1.5 min-h-[34px] text-xs bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-200 focus:outline-none focus:border-blue-700"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-2.5 py-1.5 min-h-[34px] text-xs font-medium text-stone-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-100 bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Ledger Table / Rows */}
          {filteredCheatRows.length === 0 ? (
            <div className="p-8 text-center bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl text-xs text-stone-600 dark:text-slate-400 space-y-2">
              <p>No frameworks match &quot;{searchQuery}&quot;.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setClusterFilter("all");
                }}
                className="px-3 py-1.5 min-h-[34px] bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 rounded-md font-semibold text-stone-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
              >
                Show All 10 Classes
              </button>
            </div>
          ) : (
            <div className="divide-y divide-stone-200/90 dark:divide-slate-800 border border-stone-200/90 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
              {filteredCheatRows.map((row) => {
                const isExpanded = expandedWeekExample === row.weekId;
                return (
                  <div key={row.weekId} className="p-4 sm:p-5 hover:bg-[#F7F5F0]/45 dark:hover:bg-slate-800/40 transition-colors space-y-3">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                      {/* Module & Concept */}
                      <div className="lg:col-span-4 space-y-1">
                        <div className="text-xs text-stone-600 dark:text-slate-400 font-medium">
                          <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-slate-200">
                            {formatClassShort(row.weekId)}
                          </span>
                          {" · "}
                          <span>{row.clusterLabel}</span>
                          {" · "}
                          <span>{row.solutionConcept}</span>
                        </div>
                        <h4 className="font-serif text-sm sm:text-base font-bold text-slate-950 dark:text-slate-100">{row.title}</h4>
                        <p className="text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                          {row.diagnosticCue}
                        </p>
                      </div>

                      {/* Key Formula (KaTeX) */}
                      <div className="lg:col-span-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-3 overflow-x-auto">
                        <div className="text-xs font-medium text-stone-600 dark:text-slate-400 mb-1">
                          Key Condition &amp; Formula
                        </div>
                        <div
                          className="text-xs sm:text-sm text-slate-950 dark:text-slate-100"
                          dangerouslySetInnerHTML={{
                            __html: renderMath(row.formulaLatex, false),
                          }}
                        />
                      </div>

                      {/* Executive Rule & Actions */}
                      <div className="lg:col-span-4 space-y-2">
                        <div className="text-xs text-stone-700 dark:text-slate-300 leading-relaxed">
                          <strong className="text-slate-950 dark:text-slate-100">Executive Rule:</strong> {row.executiveRule}
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setExpandedWeekExample(isExpanded ? null : row.weekId)
                            }
                            className="px-2.5 py-1.5 min-h-[34px] text-xs font-medium bg-[#F7F5F0] dark:bg-slate-800 hover:bg-[#EFECE4] dark:hover:bg-slate-700 border border-stone-200/90 dark:border-slate-700 text-slate-900 dark:text-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {isExpanded ? "Hide Worked Example" : "Show Worked Example"}
                          </button>
                          {onNavigateToWeek && (
                            <button
                              type="button"
                              onClick={() => onNavigateToWeek(row.weekId, "simulator")}
                              className="px-2.5 py-1.5 min-h-[34px] text-xs font-medium bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 hover:border-blue-600 text-blue-800 dark:text-blue-400 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Open Simulator &rarr;
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="bg-blue-50/60 dark:bg-blue-950/35 border border-blue-200/90 dark:border-blue-900/60 rounded-lg p-3 text-xs text-slate-800 dark:text-slate-200">
                        <strong className="text-blue-950 dark:text-blue-200">Worked Example:</strong>{" "}
                        <span className="font-mono tabular-nums">{row.workedExample}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: MIXED-TOPIC EXECUTIVE CAPSTONE LAB */}
      {activeTab === "capstone" && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4">
            <div className="space-y-0.5">
              <h4 className="font-serif text-base font-bold text-slate-950 dark:text-slate-100">
                Multi-Framework Executive Strategy Drills
              </h4>
              <p className="text-xs text-stone-600 dark:text-slate-400">
                Real boardroom decisions rarely isolate one chapter. Diagnose how bidding, commitment, bargaining, and hidden information interact together.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 text-xs font-mono tabular-nums" aria-live="polite">
              <span className="font-bold text-slate-950 dark:text-slate-100">
                Score: {capstoneScore.correct} / {capstoneScore.total}
              </span>
              {capstoneScore.answered > 0 && (
                <button
                  type="button"
                  onClick={() => setCapstoneAnswers({})}
                  className="px-2.5 py-1.5 min-h-[34px] bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 text-stone-700 dark:text-slate-300 rounded-md font-sans font-medium cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="space-y-5">
            {CAPSTONE_DRILLS.map((drill) => {
              const chosen = capstoneAnswers[drill.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = isAnswered && chosen === drill.correctIdx;

              return (
                <div
                  key={drill.id}
                  className="border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 bg-white dark:bg-slate-900 space-y-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs text-blue-800 dark:text-blue-400 font-medium">
                      {drill.frameworksCombined}
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h5 className="font-serif text-base font-bold text-slate-950 dark:text-slate-100">
                        {drill.title}
                      </h5>
                      {isAnswered && (
                        <span
                          role="status"
                          className={`text-xs font-semibold shrink-0 ${
                            isCorrect ? "text-emerald-700 dark:text-emerald-400" : "text-rose-700 dark:text-rose-400"
                          }`}
                        >
                          {isCorrect ? "Correct Synthesis" : "Review Multi-Week Logic"}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-stone-700 dark:text-slate-300 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-lg p-3.5 leading-relaxed">
                    {drill.scenario}
                  </p>

                  <div className="text-xs sm:text-sm font-semibold text-slate-950 dark:text-slate-100">
                    {drill.prompt}
                  </div>

                  <div className="space-y-2">
                    {drill.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-pressed={chosen === idx}
                        onClick={() =>
                          setCapstoneAnswers((prev) => ({ ...prev, [drill.id]: idx }))
                        }
                        className={`w-full text-left p-3 rounded-lg border text-xs transition-colors flex items-start gap-2.5 cursor-pointer ${
                          chosen === idx
                            ? idx === drill.correctIdx
                              ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100 font-semibold"
                              : "bg-rose-50/80 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100 font-semibold"
                            : "bg-white dark:bg-slate-900 hover:bg-[#F7F5F0]/70 dark:hover:bg-slate-800 border-stone-200/90 dark:border-slate-800 text-stone-700 dark:text-slate-300"
                        }`}
                      >
                        <span className="font-mono font-bold text-stone-500 dark:text-slate-400 shrink-0">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    ))}
                  </div>

                  {isAnswered && (
                    <div
                      aria-live="polite"
                      className="bg-blue-50/60 dark:bg-blue-950/35 border border-blue-200/90 dark:border-blue-900/60 rounded-lg p-3.5 text-xs text-blue-950 dark:text-blue-100 leading-relaxed"
                    >
                      <strong>Synthesis Derivation:</strong> {drill.synthesisBreakdown}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
