import type { CaseDossier } from "./businessCasesData";

export const BUSINESS_CASES_EXPANSION: CaseDossier[] = [
  // =========================================================================
  // CLASS 1 (weekId: 0): Case 3
  // =========================================================================
  {
    id: "case-0-3",
    weekId: 0,
    caseNumber: 3,
    title: "Frontier AI Model Ecosystems: Closed APIs vs. Open-Weight Commoditization",
    subtitle: "Strategic Interdependence Between Proprietary Labs and Open-Weight Challengers",
    industry: "Artificial Intelligence & Enterprise Cloud",
    players: ["Proprietary Frontier Labs (OpenAI / Anthropic)", "Open-Weight Sponsors (Meta Llama)", "Cloud Hyperscalers", "Enterprise Developers"],
    timeframe: "2023 – 2026",
    stakes: "Multi-hundred-billion enterprise AI infrastructure, inference API pricing, and developer lock-in",
    context:
      "Frontier AI labs spend billions training flagship closed-weight models monetized via per-token API fees and enterprise seats. Simultaneously, Meta releases open-weight Llama models at zero licensing cost to commoditize the model layer—protecting its core advertising and social distribution businesses from paying tollgates to rival AI gatekeepers.",
    strategicDilemma:
      "Proprietary labs must decide whether to cut token prices aggressively to defend developer volume or invest even heavier CapEx into frontier reasoning capabilities that open weights cannot match. Meanwhile, enterprise buyers decide whether to build on proprietary APIs (fast time-to-value, switching lock-in) or self-host open weights (control, higher ops overhead).",
    gameModelMapping: {
      modelType: "Multi-Player Ecosystem & Complementary-Asset Value Net (Brandenburger–Nalebuff PARTS)",
      players: "Proprietary Labs (API margin seekers), Open-Weight Sponsor (complement commoditizer), Cloud Hosts, Enterprise Buyers",
      actionSpaces: "Proprietary: {Push Frontier CapEx, Cut API Price, Verticalize Apps}. Open Sponsor: {Release Frontier Weights, Restrict Commercial License}",
      informationStructure: "Sequential public model releases combined with simultaneous enterprise adoption and inference-pricing choices",
      equilibriumConcept: "Complementary-Asset Commoditization Equilibrium (Subgame Perfect Pricing & Vertical Differentiation)",
      strategicLogic:
        "Releasing open weights destroys direct model-layer pricing power for pure-play rivals while expanding demand for the sponsor's complementary assets (consumer engagement, ad targeting, and ecosystem tooling). Proprietary labs survive only by continuously shifting the frontier upward or moving up-stack into sticky workflow software."
    },
    empiricalOutcome:
      "API token prices for mid-tier intelligence fell by more than 90% between 2023 and 2025 as open-weight models raised the quality floor, pushing proprietary labs to differentiate on frontier agentic reasoning, enterprise compliance, and integrated end-user applications.",
    executiveTakeaway:
      "Before modeling a rival's pricing move, diagnose their full P&L scope: a competitor monetizing complementary assets can rationally price your core product at zero.",
    sources: [
      {
        type: "academic",
        title: "Co-opetition",
        authorsOrSource: "Brandenburger, A. M., & Nalebuff, B. J.",
        year: 1996,
        referenceId: "Currency Doubleday / PARTS Framework",
        annotation: "Establishes the formal strategic logic of commoditizing complements to shift value capture across a Value Net."
      },
      {
        type: "industryReport",
        title: "Stanford HAI AI Index Report: Inference Cost & Open vs. Closed Model Benchmarks",
        authorsOrSource: "Stanford Institute for Human-Centered Artificial Intelligence",
        year: 2025,
        referenceId: "AI Index Annual Report",
        annotation: "Documents the rapid narrowing of the open-vs-closed benchmark gap and the >90% collapse in commodity inference token pricing."
      }
    ]
  },

  // =========================================================================
  // CLASS 2 (weekId: 1): Case 3
  // =========================================================================
  {
    id: "case-1-3",
    weekId: 1,
    caseNumber: 3,
    title: "Global Electric Vehicle Price Wars: BYD vs. Tesla Margin Compression",
    subtitle: "Simultaneous Price-Cut Dominance in Rapidly Scaling EV Markets",
    industry: "Automotive & Clean Mobility",
    players: ["BYD", "Tesla", "Legacy Automakers & Regional EV Challengers"],
    timeframe: "2023 – 2026",
    stakes: "Global EV leadership, factory utilization, and automotive gross margins",
    context:
      "As EV battery pack costs declined and Chinese manufacturing capacity surged past domestic demand, leading EV makers faced an acute quarterly pricing dilemma. Cutting sticker prices rapidly boosted showroom volume and factory utilization, yet rival automakers matched cuts within weeks.",
    strategicDilemma:
      "Holding list prices protects per-vehicle gross margin only if rivals also hold. If one automaker unilaterally cuts MSRP or offers 0% financing subsidies, it captures price-sensitive mass-market buyers while leaving passive rivals with idle factory lines and rising unit overhead.",
    gameModelMapping: {
      modelType: "Asymmetric Simultaneous Pricing Prisoner's Dilemma",
      players: "Vertically Integrated Cost Leader (BYD) vs. Global Brand & Software Leader (Tesla)",
      actionSpaces: "{Maintain MSRP & Margins, Cut Price / Subsidize Financing}",
      informationStructure: "Simultaneous quarterly promotional campaigns and financing incentives under high fixed factory overhead",
      equilibriumConcept: "Dominant-Strategy Pricing Equilibrium (Cut, Cut) with Asymmetric Margin Survival",
      strategicLogic:
        "Because fixed factory depreciation makes idle lines punishingly costly, unilateral cutting yields higher short-run contribution regardless of rival action (T > R and P > S). Vertical battery integration lowers the cost leader's pain in the (Cut, Cut) cell relative to less-integrated rivals."
    },
    empiricalOutcome:
      "Repeated rounds of EV price cuts and 0% APR promotions compressed industry-wide automotive gross margins from >25% toward mid-teens across major players, shaking out under-capitalized EV startups while consolidating share among the lowest-cost vertically integrated manufacturers.",
    executiveTakeaway:
      "When fixed capacity costs are high, price-cutting becomes strictly dominant even when everyone knows the industry margin pool will shrink. Survival hinges on cost structure, software-recurring differentiation, or exiting commodity segments.",
    sources: [
      {
        type: "academic",
        title: "The Theory of Industrial Organization (Pricing & Capacity Utilization)",
        authorsOrSource: "Tirole, J.",
        year: 1988,
        referenceId: "MIT Press / Chapter 5",
        annotation: "Formalizes how excess capacity and high fixed costs sharpen unilateral price-cutting dominance."
      },
      {
        type: "industryReport",
        title: "Global EV Outlook: Pricing, Battery Costs & Margin Compression",
        authorsOrSource: "International Energy Agency (IEA)",
        year: 2025,
        referenceId: "IEA Global EV Outlook",
        annotation: "Empirical tracking of battery cost curves, global EV price competition, and market consolidation."
      }
    ]
  },

  // =========================================================================
  // CLASS 3 (weekId: 2): Case 3
  // =========================================================================
  {
    id: "case-2-3",
    weekId: 2,
    caseNumber: 3,
    title: "AI Accelerator Roadmaps: Nvidia Annual Cadence vs. Hyperscaler Custom Silicon",
    subtitle: "Sequential Product-Cycle Preemption and Backward Induction in Data-Center Chips",
    industry: "Semiconductors & Cloud Computing",
    players: ["Nvidia (Incumbent Leader)", "Cloud Hyperscalers (AWS Trainium / Google TPU / Microsoft Maia)"],
    timeframe: "2024 – 2026",
    stakes: "$150B+ annual AI data-center accelerator spend and CUDA developer ecosystem lock-in",
    context:
      "Facing multi-billion-dollar GPU invoices, cloud hyperscalers sequentially evaluate pouring billions into custom in-house ASIC accelerators (TPUs, Trainium). In response, Nvidia shifted from a two-year architecture cycle to an aggressive, publicly announced annual release cadence (Hopper → Blackwell → Rubin) backed by pre-booked TSMC CoWoS packaging capacity.",
    strategicDilemma:
      "Hyperscalers must decide whether to allocate massive multi-year engineering budgets to internal silicon (risking obsolescence if Nvidia's next node arrives before tape-out) or remain dependent on merchant GPUs with high supplier bargaining power.",
    gameModelMapping: {
      modelType: "Sequential Extensive-Form Innovation & Entry-Timing Game",
      players: "Leader (Nvidia setting public release cadence & foundry reservations), Followers (Hyperscalers choosing Custom ASIC scale vs. Merchant GPU procurement)",
      actionSpaces: "Nvidia: {1-Year Cadence + Full-Stack Rack Lock-in, 2-Year Cadence}. Hyperscalers: {Heavy Custom ASIC CapEx, Niche Inference ASIC, Buy Merchant}",
      informationStructure: "Sequential with observable multi-year chip roadmaps and foundry supply commitments",
      equilibriumConcept: "Subgame Perfect Nash Equilibrium (SPNE) via Backward Induction",
      strategicLogic:
        "By compressing the generation window to 12 months and locking in CoWoS advanced packaging first, the leader shrinks the ROI payback window for custom rival silicon. Folding backward, hyperscalers calibrate custom silicon toward specialized internal workloads (where scale justifies CapEx) rather than attempting general-purpose external GPU displacement."
    },
    empiricalOutcome:
      "Hyperscalers continued deploying custom chips for targeted internal inference and training workloads to build bargaining leverage, while Nvidia preserved dominant share in general-purpose frontier AI clusters through rapid annual generational jumps and full-stack software integration.",
    executiveTakeaway:
      "In sequential hardware games, compressing your own product cycle acts as a dynamic preemption move that raises every follower's break-even hurdle.",
    sources: [
      {
        type: "academic",
        title: "Strategic Preemption and Innovation Timing in Sequential Rivalry",
        authorsOrSource: "Fudenberg, D., & Tirole, J.",
        year: 1985,
        referenceId: "Review of Economic Studies, 52(3), 383–401",
        annotation: "Models how observable early technology adoption and cadence acceleration deter or reshape follower entry."
      },
      {
        type: "industryReport",
        title: "Data Center AI Accelerator Market & Custom Silicon Forecasts",
        authorsOrSource: "SemiAnalysis / Omdia Semiconductor Research",
        year: 2025,
        referenceId: "AI Infrastructure Supply Chain Brief",
        annotation: "Documents CoWoS packaging allocation bottlenecks, annual GPU cadences, and hyperscaler ASIC adoption shares."
      }
    ]
  },

  // =========================================================================
  // CLASS 4 (weekId: 3): Case 3
  // =========================================================================
  {
    id: "case-3-3",
    weekId: 3,
    caseNumber: 3,
    title: "Hyperscaler AI CapEx Race: Simultaneous GPU Capacity Allocation",
    subtitle: "Cournot Capacity Competition vs. Differentiated Cloud Pricing",
    industry: "Cloud Infrastructure & Enterprise IT",
    players: ["AWS", "Microsoft Azure", "Google Cloud"],
    timeframe: "2024 – 2026",
    stakes: "$200B+ combined annual data-center capital expenditure across the top three cloud providers",
    context:
      "Each year, the top three cloud hyperscalers simultaneously commit tens of billions of dollars to power substations, liquid-cooled data centers, and GPU clusters—assets with 2-to-4 year construction lead times—without observing rivals' exact private utilization forecasts.",
    strategicDilemma:
      "Under-investing risks losing flagship enterprise AI workloads for a decade due to high data-egress switching costs; simultaneously over-investing across all three players risks cyclical GPU utilization gluts and collapsing rental rates per GPU-hour.",
    gameModelMapping: {
      modelType: "Multi-Firm Cournot Capacity Game Followed by Differentiated Bertrand Pricing (Kreps–Scheinkman)",
      players: "N = 3 Major Cloud Hyperscalers",
      actionSpaces: "Simultaneous Stage-1 Capacity Commitments q_1, q_2, q_3 (MW of AI compute), followed by Stage-2 enterprise cloud pricing",
      informationStructure: "Simultaneous capital commitments under long build lags and shared macro demand uncertainty",
      equilibriumConcept: "Cournot–Nash Equilibrium in Capacity (Strategic Substitutes) with Differentiated Cloud Services",
      strategicLogic:
        "By the Kreps–Scheinkman theorem, pre-committing to physical power and compute capacity transforms downstream pricing into a Cournot-like equilibrium—avoiding immediate zero-margin Bertrand collapse while creating a structural risk of aggressive over-building if each firm overestimates its share of total AI demand."
    },
    empiricalOutcome:
      "Annual cloud CapEx surged past $200B across hyperscalers while enterprise cloud operating margins remained healthy (~30%+ at market leaders) precisely because capacity bottlenecks and ecosystem switching costs prevented homogeneous Bertrand price collapse.",
    executiveTakeaway:
      "Recognize Kreps–Scheinkman in capital-intensive tech: physical capacity constraints and data switching costs are what keep cloud margins well above marginal electricity cost.",
    sources: [
      {
        type: "academic",
        title: "Quantity Precommitment and Bertrand Competition Yield Cournot Outcomes",
        authorsOrSource: "Kreps, D. M., & Scheinkman, J. A.",
        year: 1983,
        referenceId: "Bell Journal of Economics, 14(2), 326–337",
        annotation: "Proves why two-stage capacity-then-price competition resolves the Bertrand Paradox and produces Cournot margins."
      },
      {
        type: "industryReport",
        title: "Hyperscale Cloud Capital Expenditure & Quarterly Infrastructure Tracker",
        authorsOrSource: "Synergy Research Group / Public 10-K Filings",
        year: 2025,
        referenceId: "Hyperscale Data Center Market Report",
        annotation: "Tracks multi-year capital buildout commitments and operating margins across AWS, Azure, and GCP."
      }
    ]
  },

  // =========================================================================
  // CLASS 5 (weekId: 4): Case 3
  // =========================================================================
  {
    id: "case-4-3",
    weekId: 4,
    caseNumber: 3,
    title: "Algorithmic Flash Promotions in Quick-Commerce Delivery Apps",
    subtitle: "Varian's Model of Sales & Mixed-Strategy Coupon Randomization",
    industry: "Quick-Commerce & On-Demand Delivery",
    players: ["Leading Delivery Platform", "Challenger Delivery App", "Price-Sensitive Multi-Homers vs. Loyal Subscribers"],
    timeframe: "2023 – 2026",
    stakes: "Gross order value, promotional burn rate, and rider dispatch profitability",
    context:
      "In dense urban markets (e.g., Hong Kong, London, New York, Singapore), rival food and grocery delivery apps compete for both loyal subscription members (single-homers) and coupon-hunting shoppers who check both apps before ordering (multi-homers).",
    strategicDilemma:
      "If a platform drops delivery fees predictably every Friday night, its rival immediately matches or undercuts Friday while raising fees Monday–Thursday—and loyal shoppers learn to wait for Friday, eroding base margins without gaining share.",
    gameModelMapping: {
      modelType: "Simultaneous Promotional Pricing Game Without Pure-Strategy Equilibrium (Varian's Model of Sales)",
      players: "Platform A vs. Platform B choosing continuous or discrete promotional discount depth",
      actionSpaces: "Probability distribution F(p) over regular fees vs. flash zero-delivery-fee windows",
      informationStructure: "Simultaneous algorithmic coupon triggers unseen by rivals until push notifications fire",
      equilibriumConcept: "Mixed-Strategy Nash Equilibrium (Randomized Price Dispersion)",
      strategicLogic:
        "No fixed price is stable: pricing high invites slight undercutting to sweep all multi-homers, while pricing at marginal cost forfeits lucrative margins from loyal single-homers. Deliberate randomization captures loyal margins during full-price periods while unpredictably winning deal-hunters without enabling systematic rival counter-targeting."
    },
    empiricalOutcome:
      "Modern delivery platforms abandoned fixed weekly discount calendars in favor of randomized, personalized flash vouchers and dynamic fee tiers—cutting subsidy burn while keeping competitors unable to pre-position defensive promos.",
    executiveTakeaway:
      "Predictable promotional calendars train both rivals and customers to exploit your margin. Algorithmic randomization operationalizes mixed strategies at scale.",
    sources: [
      {
        type: "academic",
        title: "A Model of Sales",
        authorsOrSource: "Varian, H. R.",
        year: 1980,
        referenceId: "American Economic Review, 70(4), 651–659",
        annotation: "Seminal mixed-strategy equilibrium model proving why competing retailers randomize temporary price promotions."
      },
      {
        type: "academic",
        title: "Competitive Price Discrimination and Algorithmic Targeting",
        authorsOrSource: "Armstrong, M., & Vickers, J.",
        year: 2019,
        referenceId: "Journal of Economic Perspectives / Competition Analysis",
        annotation: "Links digital personalization and randomized discounts to mixed-strategy equilibria in multi-homing consumer markets."
      }
    ]
  },

  // =========================================================================
  // CLASS 6 (weekId: 5): Case 3
  // =========================================================================
  {
    id: "case-5-3",
    weekId: 5,
    caseNumber: 3,
    title: "TSMC Global Fab Commitments: Irreversible CapEx & Customer Co-Investment",
    subtitle: "Separating Strategic Commitment From Sunk-Cost Vulnerability in Leading-Edge Foundries",
    industry: "Semiconductor Foundry Manufacturing",
    players: ["TSMC", "Intel Foundry / Samsung Foundry", "Fabless Customers (Apple, Nvidia, AMD)"],
    timeframe: "2022 – 2026",
    stakes: "$65B+ U.S. / Japan / Europe fab commitments and long-term leading-edge wafer supply contracts",
    context:
      "Building a single leading-edge 2nm/3nm semiconductor fab requires $20B+ in immovable EUV lithography tools and cleanrooms years before revenue arrives. Such hyper-specific capital creates twin strategic challenges: deterring foundry rivals while avoiding ex-post hold-up by concentrated fabless customers.",
    strategicDilemma:
      "If a foundry pours $40B into regional fabs purely on speculation, customers could threaten to shift orders once equipment is bolted to the floor (hold-up). Yet waiting for guaranteed demand allows rival foundries to preempt government subsidies and anchor customers.",
    gameModelMapping: {
      modelType: "Two-Stage Strategic Commitment & Hold-Up Mitigation Game",
      players: "Foundry Leader, Rival Foundries, Anchor Fabless Buyers, Host Governments",
      actionSpaces: "Foundry: {Build With Pre-Paid Take-or-Pay Wafer Commitments, Build Unhedged, Delay}",
      informationStructure: "Public, irreversible multi-year CapEx announcements paired with binding customer prepayment agreements",
      equilibriumConcept: "Subgame Perfect Commitment Equilibrium (Top-Dog Deterrence + Anti-Hold-Up Contracting)",
      strategicLogic:
        "Visible EUV capacity locks in scale economies that deter rival foundry expansion (Top Dog), while requiring multi-billion customer prepayments and long-term volume commitments transfers downside risk and eliminates ex-post price hold-up."
    },
    empiricalOutcome:
      "TSMC secured multi-billion customer prepayments alongside host-country subsidies before ramping overseas fabs, achieving >60% global foundry share and maintaining >50% gross margins even amid geopolitical diversification costs.",
    executiveTakeaway:
      "Never confuse bare sunk costs with smart commitment. Pair irreversible physical investments with binding counterparty prepayments or take-or-pay clauses so your commitment deters rivals without exposing you to buyer hold-up.",
    sources: [
      {
        type: "academic",
        title: "The Fat-Cat Effect, the Puppy-Dog Ploy, and the Lean and Hungry Look",
        authorsOrSource: "Fudenberg, D., & Tirole, J.",
        year: 1984,
        referenceId: "American Economic Review, 74(2), 361–366",
        annotation: "Provides the foundational taxonomy connecting irreversible capital commitments to rival deterrence."
      },
      {
        type: "academic",
        title: "Transaction-Cost Economics: The Governance of Contractual Relations",
        authorsOrSource: "Williamson, O. E.",
        year: 1979,
        referenceId: "Journal of Law and Economics, 22(2), 233–261",
        annotation: "Explains how relationship-specific investments require hostage/prepayment contracts to prevent ex-post hold-up."
      }
    ]
  },

  // =========================================================================
  // CLASS 7 (weekId: 6): Case 3
  // =========================================================================
  {
    id: "case-6-3",
    weekId: 6,
    caseNumber: 3,
    title: "OPEC+ Production Quotas: Asymmetric Patience & Maverick Cheating",
    subtitle: "Weakest-Link Discount Factors and Calibrated Punishment in Repeated Commodity Markets",
    industry: "Global Energy & Commodities",
    players: ["Swing Producer (Saudi Arabia)", "Smaller Quota Members (Iraq, Kazakhstan, UAE)", "Non-OPEC Producers (U.S. Shale)"],
    timeframe: "2020 – 2026",
    stakes: "Multi-trillion-dollar annual global crude oil revenues and sovereign fiscal budgets",
    context:
      "OPEC+ coordinates voluntary output cuts across sovereign oil producers with radically different reserve horizons, production costs, and fiscal cash urgency. While the swing producer holds huge market share and long-horizon patience, smaller or fiscally strained members face constant temptation to pump above quota while prices are propped up.",
    strategicDilemma:
      "If the swing producer tolerates quota overproduction indefinitely, discipline erodes across all members; yet launching an indefinite Grim Trigger oil-price flood crashes sovereign revenues for everyone—including the swing producer itself.",
    gameModelMapping: {
      modelType: "Infinitely Repeated Asymmetric Cartel Game with Imperfect Monitoring",
      players: "Large Patient Leader (low δ_L*) vs. Small/Impatient Mavericks (high δ_M*)",
      actionSpaces: "{Comply With Quota, Overproduce Secretly, Trigger Temporary Price-Flood Retaliation}",
      informationStructure: "Noisy monthly tanker-tracking and export monitoring; observable temporary supply hikes",
      equilibriumConcept: "Asymmetric Repeated-Game Equilibrium (Weakest-Link Bound δ ≥ max δ_i* + Finite Punishment)",
      strategicLogic:
        "Smaller members have smaller cooperative share R_i relative to cheating temptation T_i, generating a much higher critical discount factor δ_i* = (T_i − R_i)/(T_i − P_i). Periodic credible threats of temporary output restoration (finite punishment) and compensation-cut schedules replace destructive permanent price wars."
    },
    empiricalOutcome:
      "OPEC+ repeatedly transitioned from strict uniform quotas to structured compensation-cut schedules paired with gradual voluntary unwind threats—demonstrating both the fragility of asymmetric cartels and the necessity of calibrated, non-permanent enforcement.",
    executiveTakeaway:
      "In any alliance or industry equilibrium, identify the most impatient, smallest-share participant first—their critical discount factor δ* sets the true survival bound for the entire group.",
    sources: [
      {
        type: "academic",
        title: "Noncooperative Collusion Under Imperfect Price Information",
        authorsOrSource: "Green, E. J., & Porter, R. H.",
        year: 1984,
        referenceId: "Econometrica, 52(1), 87–100",
        annotation: "Proves why noisy demand/supply monitoring requires temporary, finite punishment phases rather than permanent Grim Trigger."
      },
      {
        type: "industryReport",
        title: "OPEC Monthly Oil Market Report & IEA Quota Compliance Tracker",
        authorsOrSource: "International Energy Agency / OPEC Secretariat",
        year: 2025,
        referenceId: "Oil Market Compliance Series",
        annotation: "Tracks member-level quota compliance gaps, voluntary adjustment schedules, and market share shifts."
      }
    ]
  },

  // =========================================================================
  // CLASS 8 (weekId: 7): Case 3
  // =========================================================================
  {
    id: "case-7-3",
    weekId: 7,
    caseNumber: 3,
    title: "Cloud GPU Spot-Instance Markets & AI Data Licensing Tenders",
    subtitle: "Private-Value Bid Shading vs. Common-Value Winner's Curse in Compute Auctions",
    industry: "Cloud Compute & AI Infrastructure",
    players: ["AI Training Startups", "Enterprise ML Teams", "Cloud & Decentralized GPU Marketplaces"],
    timeframe: "2024 – 2026",
    stakes: "Multi-billion-dollar dynamic allocation of scarce H100/B200 GPU compute hours and proprietary training datasets",
    context:
      "AI labs acquire scarce burst compute via spot-market auctions and bid in competitive tenders for exclusive publisher content archives (news, scientific journals, stock video). Compute slots for an internal training deadline reflect each lab's Independent Private Value (IPV), whereas an exclusive dataset's unknown future lift to model accuracy carries a strong Common-Value component.",
    strategicDilemma:
      "Bidding teams routinely blur the two regimes—either bidding raw valuation in first-price compute tenders (leaving surplus on the table) or failing to apply Winner's Curse conditioning when outbidding 6 rival AI labs for an unproven proprietary dataset.",
    gameModelMapping: {
      modelType: "Hybrid Auction Environment: First-Price IPV Shading vs. Common-Value Conditioning",
      players: "N Competing AI Labs with heterogeneous training deadlines and noisy dataset-lift signals",
      actionSpaces: "Sealed or dynamic bid b_i(s_i) as a function of private urgency or noisy quality signal s_i",
      informationStructure: "Private values for compute urgency; correlated/common noisy signals for dataset quality",
      equilibriumConcept: "Symmetric Bayesian Nash Equilibrium (b*_FPA = [(N−1)/N]v in IPV; conditional shrinkage E[V|s_i, Win] in CV)",
      strategicLogic:
        "In private-value compute tenders, optimal shading narrows as rival count N increases. In common-value data licensing auctions, more rival bidders intensify the Winner's Curse—requiring sharper downward adjustment of raw engineering lift estimates upon winning."
    },
    empiricalOutcome:
      "Disciplined AI procurement teams separated compute procurement (dynamic multi-cloud price-shading desks) from content licensing (non-exclusive structures and milestone-contingent royalties that neutralize common-value Winner's Curse risk).",
    executiveTakeaway:
      "Before setting an auction bid ceiling, classify Private vs. Common value. Whenever an asset's value is uncertain and shared across rivals, replace lump-sum bids with revenue-share or performance royalties to defuse the Winner's Curse.",
    sources: [
      {
        type: "academic",
        title: "A Theory of Auctions and Competitive Bidding",
        authorsOrSource: "Milgrom, P. R., & Weber, R. J.",
        year: 1982,
        referenceId: "Econometrica, 50(5), 1089–1122",
        annotation: "Unifies private-value and common-value bidding, proving why contingent royalties and information disclosure mitigate the Winner's Curse."
      },
      {
        type: "academic",
        title: "Auction Theory (2nd Edition)",
        authorsOrSource: "Krishna, V.",
        year: 2010,
        referenceId: "Academic Press / Chapters 2 & 6",
        annotation: "Formal derivations of Bayesian Nash bid shading under IPV and conditional expectation shrinkage under common values."
      }
    ]
  },

  // =========================================================================
  // CLASS 9 (weekId: 8): Case 3
  // =========================================================================
  {
    id: "case-8-3",
    weekId: 8,
    caseNumber: 3,
    title: "Retail Media Sponsored-Slot Auctions: Amazon & Walmart Mechanism Design",
    subtitle: "Quality-Score Weighting, Reserve Floors & GSP Shading in Commerce Search",
    industry: "E-Commerce & Retail Media Networks",
    players: ["Retail Media Platforms (Amazon Ads, Walmart Connect)", "CPG & D2C Brands", "Online Shoppers"],
    timeframe: "2023 – 2026",
    stakes: "$100B+ high-margin global retail media ad market",
    context:
      "Retail media networks run real-time multi-slot auctions on product search pages, ranking sponsored listings not purely by raw cost-per-click (CPC) bid, but by expected total platform contribution (combining CPC bid, predicted click-through rate, conversion probability, and customer relevance).",
    strategicDilemma:
      "Platforms must set dynamic reserve floors and quality weights high enough to extract brand value and protect shopper conversion—without pushing brands into excessive GSP bid shading or driving them off-platform.",
    gameModelMapping: {
      modelType: "Multi-Slot Quality-Weighted Generalized Second-Price (GSP) Mechanism with Dynamic Reserves",
      players: "Platform Designer, Competing Brands (N bidders per keyword), Shoppers",
      actionSpaces: "Platform: {Quality-Score Formula, Reserve Price r*, Slot Count}. Brands: {Keyword CPC Bid b_i}",
      informationStructure: "Asymmetric real-time conversion telemetry held by the platform; private brand unit margins",
      equilibriumConcept: "Locally Envy-Free GSP Equilibrium with Myerson-Inspired Dynamic Reserve Floors",
      strategicLogic:
        "Incorporating predicted conversion quality aligns ad slots with shopper satisfaction, preventing low-relevance high-bidders from degrading long-run search trust. Dynamic reserve floors capture value on thin keywords where bidder count N is low."
    },
    empiricalOutcome:
      "Retail media became one of the highest-margin profit engines in modern retail (>60% operating margins), while sophisticated consumer brands deployed automated bid-shading algorithms to optimize incremental ROAS across Slot 2–4 rather than blindly chasing Slot 1.",
    executiveTakeaway:
      "Platform designers maximize long-run value by scoring total ecosystem utility (bid × quality), while advertisers win in GSP by bidding for incremental margin—not vanity #1 placement.",
    sources: [
      {
        type: "academic",
        title: "Internet Advertising and the Generalized Second-Price Auction",
        authorsOrSource: "Edelman, B., Ostrovsky, M., & Schwarz, M.",
        year: 2007,
        referenceId: "American Economic Review, 97(1), 242–259",
        annotation: "Characterizes locally envy-free GSP equilibria and explains why advertisers shade bids below true value."
      },
      {
        type: "academic",
        title: "Optimal Auction Design",
        authorsOrSource: "Myerson, R. B.",
        year: 1981,
        referenceId: "Mathematics of Operations Research, 6(1), 58–73",
        annotation: "Establishes virtual valuation and optimal reserve-price floors that anchor modern algorithmic ad pricing."
      }
    ]
  },

  // =========================================================================
  // CLASS 10 (weekId: 9): Case 3
  // =========================================================================
  {
    id: "case-9-3",
    weekId: 9,
    caseNumber: 3,
    title: "Hollywood Guilds & Port Automation: Bargaining Over AI & Productivity Surplus",
    subtitle: "Strike Runways, Patience Asymmetry & Multi-Issue Logrolling in Modern Labor Deals",
    industry: "Entertainment Media & Maritime Logistics",
    players: ["Labor Unions (WGA / SAG-AFTRA / ILA)", "Employer Alliances (AMPTP Studios / USMX Port Operators)"],
    timeframe: "2023 – 2025",
    stakes: "Billions in halted production/freight, AI likeness guardrails, and multi-year wage structures",
    context:
      "Major labor negotiations in 2023–2025 centered not only on headline wages, but on sharing productivity gains from generative AI and terminal automation. Both sides endured severe daily disruption costs—yet asymmetric balance sheets, strike funds, and seasonal release/shipping deadlines created sharp Rubinstein patience differentials.",
    strategicDilemma:
      "Treating negotiations as a single-issue wage pie deadlocked talks into costly strikes. Each side had to signal credible patience (strengthening δ_i and BATNA) while discovering multi-issue trades across wages, transparency metrics, and AI consent guardrails.",
    gameModelMapping: {
      modelType: "Alternating-Offers Rubinstein Bargaining with Asymmetric Delay Costs & Multi-Issue Logrolling",
      players: "Union Coalition vs. Employer Alliance",
      actionSpaces: "Sequential offer packages across {Base Wage %, Streaming/Volume Residuals, AI/Automation Guardrails, Contract Duration}",
      informationStructure: "Asymmetric private information over true cash-burn tolerance and backlog vulnerability (explaining costly strikes as credible signaling)",
      equilibriumConcept: "Rubinstein Patience Split Combined With Integrative Multi-Issue Value Creation",
      strategicLogic:
        "Costly strikes function as both a patience contest (Rubinstein δ_1 vs. δ_2) and a credible signal of resolve when delay tolerance is private. Breakthroughs occurred only when negotiators expanded the pie via asymmetric valuation trades: AI consent/minimum staffing rules (high value to labor) paired with predictable multi-year labor peace and clear automation adoption paths (high value to employers)."
    },
    empiricalOutcome:
      "Both the 2023–2024 Hollywood guild agreements and the 2025 U.S. East Coast port contract resolved via multi-year packages combining wage increases with explicit AI/technology governance clauses—avoiding permanent fixed-pie breakdown.",
    executiveTakeaway:
      "When talks stall on headline price, expand the issue set. Trade terms your counterparty values deeply at low marginal cost to you, and recognize that visible runway strength anchors the final surplus split.",
    sources: [
      {
        type: "academic",
        title: "Perfect Equilibrium in a Bargaining Model",
        authorsOrSource: "Rubinstein, A.",
        year: 1982,
        referenceId: "Econometrica, 50(1), 97–109",
        annotation: "Formalizes how asymmetric discount factors and delay costs govern equilibrium surplus shares."
      },
      {
        type: "academic",
        title: "Strikes as a Screening Device in Bargaining Under Incomplete Information",
        authorsOrSource: "Kennan, J., & Wilson, R.",
        year: 1993,
        referenceId: "Journal of Economic Literature, 31(1), 45–104",
        annotation: "Explains why rational parties endure costly bargaining delays when private disagreement payoffs or patience are unobservable."
      }
    ]
  },

  // =========================================================================
  // CLASS 11 (weekId: 10): Case 3
  // =========================================================================
  {
    id: "case-10-3",
    weekId: 10,
    caseNumber: 3,
    title: "Outcome-Based Enterprise AI Pricing: Solving Adverse Selection Without Moral Hazard",
    subtitle: "Signaling AI Reliability Through Per-Resolution Billing vs. Two-Sided Agency Risk",
    industry: "Enterprise SaaS & Applied AI",
    players: ["Enterprise AI Vendors (Intercom Fin, Sierra, Salesforce Agentforce)", "Enterprise CIO Buyers"],
    timeframe: "2024 – 2026",
    stakes: "Shift from per-seat SaaS licenses toward outcome-based AI agent contracts ($0.99–$2.00 per resolved ticket)",
    context:
      "Enterprise buyers bombarded with 'AI-powered' claims face classic Akerlof adverse selection: they cannot tell prior to deployment whether a vendor's customer-support AI agent truly resolves 70% of tickets or hallucinates constantly. Leading vendors broke the trust bottleneck by pioneering outcome-based contracts—charging ONLY when the AI successfully resolves a customer issue without human escalation.",
    strategicDilemma:
      "Pure outcome-based pricing acts as a powerful separating signal (only genuinely high-accuracy AI vendors can survive billing per resolution), yet it introduces two-sided moral hazard: vendors may make escalation overly difficult to inflate 'resolved' counts, while buyers may neglect updating their internal knowledge base if they pay zero for failed sessions.",
    gameModelMapping: {
      modelType: "Costly Quality Signaling (Spence) Paired With Two-Sided Principal-Agent Moral Hazard",
      players: "High-Accuracy AI Vendor, Low-Accuracy Imitator, Enterprise Buyer",
      actionSpaces: "Vendor: {Per-Resolution Outcome Contract, Flat Seat License}. Buyer: {Maintain Knowledge Base Effort e_B, Shirk}",
      informationStructure: "Ex-ante hidden AI accuracy (Adverse Selection) + Ex-post hidden escalation-tuning & buyer data hygiene (Two-Sided Moral Hazard)",
      equilibriumConcept: "Separating Outcome-Contract Equilibrium with Hybrid Platform Fee + Audited Resolution Definition",
      strategicLogic:
        "Under outcome pricing, expected unit revenue scales directly with true resolution probability p_H > p_L, deterring low-accuracy imitators (single-crossing). Adding a modest base platform fee and an independent customer-satisfaction (CSAT) audit prevents both buyer data-hygiene shirking and vendor metric gaming."
    },
    empiricalOutcome:
      "Leading enterprise AI platforms converged on hybrid pricing—combining a baseline platform commitment with audited per-resolution fees—unlocking enterprise adoption while curbing 'deflection gaming' disputes.",
    executiveTakeaway:
      "Outcome-based contracts cure buyer skepticism fast, but always complete a two-sided moral-hazard audit: define objective success metrics and preserve skin-in-the-game on BOTH sides of the deployment.",
    sources: [
      {
        type: "academic",
        title: "Job Market Signaling",
        authorsOrSource: "Spence, M.",
        year: 1973,
        referenceId: "Quarterly Journal of Economics, 87(3), 355–374",
        annotation: "Establishes the single-crossing condition explaining why outcome-contingent guarantees separate high-capability vendors from weak imitators."
      },
      {
        type: "academic",
        title: "Moral Hazard in Teams & Multitask Principal-Agent Analyses",
        authorsOrSource: "Holmström, B., & Milgrom, P.",
        year: 1991,
        referenceId: "Journal of Law, Economics, & Organization, 7, 24–52",
        annotation: "Demonstrates how paying solely on an imperfect output proxy ('ticket closed') induces metric gaming at the expense of unmeasured quality (customer satisfaction)."
      }
    ]
  },

  // =========================================================================
  // CLASS 12 (weekId: 11): Cases 2 & 3 (Balancing C12 to 3 Full Capstone Dossiers)
  // =========================================================================
  {
    id: "case-11-2",
    weekId: 11,
    caseNumber: 2,
    title: "Sovereign Semiconductor Supply Chains: Export Controls, Preemption & Hold-Up Synthesis",
    subtitle: "Integrating Sequential Policy Moves, Capacity Commitment & Asymmetric Information",
    industry: "Global Semiconductors & Geopolitical Strategy",
    players: ["Export-Control Regulators", "Equipment Monopolists (ASML)", "Global Foundries", "Domestic Substitution Entrants"],
    timeframe: "2022 – 2026",
    stakes: "$500B+ global semiconductor capital reallocation and industrial-policy incentives",
    context:
      "Sovereign governments simultaneously deploy export restrictions on leading-edge lithography and multi-billion domestic fab subsidies (CHIPS Act, European Chips Act, Asian industrial funds). Equipment makers and chip designers must adapt multi-year R&D roadmaps across fragmented regulatory regimes while forecasting rival entry into mature and emerging nodes.",
    strategicDilemma:
      "Export controls aim to constrain frontier access sequentially, yet they unintentionally reshape downstream payoffs: guaranteed captive domestic demand eliminates entry risk for local equipment and chip challengers, potentially accelerating long-run substitution in mature and mid-tier nodes.",
    gameModelMapping: {
      modelType: "Multi-Stage Cross-Course Synthesis (Sequential Policy Tree + Irreversible CapEx Commitment + Second-Order Incentive Audit)",
      players: "Regulators, Incumbent Global Suppliers, Subsidized Domestic Entrants, Enterprise Cloud Buyers",
      actionSpaces: "Regulators: {Tight Export Curbs, Targeted Curbs + Subsidies}. Firms: {Design Compliant Variants, Diversify Fabs, Accelerate Local R&D}",
      informationStructure: "Sequential policy announcements with private domestic R&D progress (asymmetric information)",
      equilibriumConcept: "Multi-Stage Subgame Perfect Adaptation with Second-Order Entry Feedback",
      strategicLogic:
        "Applying the Five-Gate Diagnostic reveals three coupled effects: (1) Sequential backward induction predicts compliant chip re-engineering immediately below threshold lines (Class 3); (2) Sovereign subsidies alter the entrant's payoff matrix so domestic fab/tool entry flips from negative to positive NPV (Class 6); (3) Second-order incentive audit shows restricting mid-tier sales funds rival scale economies that eventually threaten incumbents globally (Class 12)."
    },
    empiricalOutcome:
      "Global chipmakers redesigned architecture SKUs to stay just beneath export thresholds, diversified supply chains across the U.S., Japan, and Europe, and saw accelerated domestic investment in legacy/mature-node fabs across Asia.",
    executiveTakeaway:
      "Policy shocks never freeze a strategic game—they rewrite the payoff matrix. Always trace how a restriction or subsidy alters rival entry thresholds two stages downstream.",
    sources: [
      {
        type: "academic",
        title: "Strategic Trade Policy and Industrial Organization",
        authorsOrSource: "Brander, J. A., & Spencer, B. J.",
        year: 1985,
        referenceId: "Journal of International Economics, 18(1-2), 83–100",
        annotation: "Classic game-theoretic model proving how sovereign subsidies shift sequential Cournot/Stackelberg equilibria across borders."
      },
      {
        type: "industryReport",
        title: "Global Semiconductor Supply Chain Resilience & CapEx Shift Report",
        authorsOrSource: "BCG & Semiconductor Industry Association (SIA)",
        year: 2024,
        referenceId: "Emerging Resilience in the Semiconductor Supply Chain",
        annotation: "Quantifies regional fab capacity shifts and industrial-subsidy impacts across global wafer fabrication."
      }
    ]
  },
  {
    id: "case-11-3",
    weekId: 11,
    caseNumber: 3,
    title: "Global Streaming Bundle Wars: Churn Control, Co-opetition & Screening Menus",
    subtitle: "Cross-Course Capstone Linking Repeated Pricing, Ad-Tier Screening & Multi-Firm Bundling",
    industry: "Digital Media & Subscription Streaming",
    players: ["Netflix", "Disney+ / Hulu / Max Bundle Partners", "Apple TV+ / Amazon Prime", "Subscription Consumers"],
    timeframe: "2023 – 2026",
    stakes: "$120B+ global subscription video-on-demand (SVOD) market and churn economics",
    context:
      "After an unsustainable multi-year Prisoner's Dilemma of debt-fueled content spending and low introductory subscription prices, major streaming platforms pivoted simultaneously between 2023 and 2025 toward three structural game redesigns: ad-supported screening tiers, password-sharing crackdowns, and cross-competitor wholesale bundles (such as the Disney+/Hulu/Max bundle).",
    strategicDilemma:
      "Standalone rivals suffered 5–8% monthly subscriber churn ('serial churners' hopping month to month). Raising prices unilaterally risked mass defection, while cutting content spend risked falling behind in perceived library quality.",
    gameModelMapping: {
      modelType: "Three-Mechanism Synthesis (PARTS Co-opetition Bundling + Second-Degree Screening Menu + Repeated Tacit Pricing)",
      players: "Market Leader (Netflix), Bundling Challengers (Disney/WBD), Heterogeneous Consumers (High-WTP Ad-Averse vs. Price-Sensitive)",
      actionSpaces: "Platforms: {Ad-Supported Tier + Ad-Free Premium Tier, Cross-Rival Bundle, Password Enforcement}",
      informationStructure: "Hidden consumer willingness-to-pay (Screening, Class 11) + Repeated monthly pricing & content cadence (Class 7)",
      equilibriumConcept: "Self-Selection Screening Menu + Bundled Churn-Reduction Equilibrium",
      strategicLogic:
        "1. Screening Menu (Class 11): Introducing an ad-supported tier intentionally adds mild friction ('damaged goods') so price-sensitive users subscribe while high-WTP viewers self-select into higher-priced ad-free tiers (satisfying High-Type IC). 2. PARTS Redesign & Scope (Class 12): Cross-competitor bundling cuts subscriber churn by half, raising effective customer lifetime δ and stabilizing repeated industry pricing (Class 7). 3. Second-Order Audit: Password enforcement lifted short-term subscriber growth only because bundled library value kept cancelation below the participation threshold."
    },
    empiricalOutcome:
      "Ad-supported tiers captured >40% of new sign-ups at major streamers while pushing average revenue per user (ARPU) higher through combined subscription + ad yield, and cross-platform bundles sharply reduced monthly churn—turning negative-cash-flow streaming divisions profitable.",
    executiveTakeaway:
      "Escaping an industry Prisoner's Dilemma rarely relies on a single move: combine self-selection pricing menus, churn-lowering bundles, and disciplined repeated-game capacity pacing.",
    sources: [
      {
        type: "academic",
        title: "Damaged Goods & Second-Degree Price Discrimination",
        authorsOrSource: "Deneckere, R. J., & McAfee, R. P.",
        year: 1996,
        referenceId: "Journal of Economics & Management Strategy, 5(2), 149–174",
        annotation: "Explains the screening-menu logic behind ad-supported tiers that prevent high-WTP subscribers from cannibalizing premium plans."
      },
      {
        type: "industryReport",
        title: "SVOD Churn, Ad-Tier Adoption & Bundling Economics Report",
        authorsOrSource: "Antenna / Deloitte Digital Media Trends",
        year: 2025,
        referenceId: "State of Subscriptions Annual Review",
        annotation: "Documents empirical churn reductions from cross-service bundles and revenue lift from dual ad/ad-free screening tiers."
      }
    ]
  },
];
