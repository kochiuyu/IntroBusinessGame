import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK11_CURATED_DECK: CuratedWeekDeck = {
  weekId: 11,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w11-f01",
      kind: "beamer-frame",
      sectionTag: "Class 12 · Course Synthesis",
      title: "Class 12: Course Conclusion and Executive Synthesis",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 12: Course Conclusion and Executive Synthesis",
          subtitle: "Unifying Strategic Diagnosis, Mechanism Design, and Incentive Audits",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "Diagnose the strategic architecture before selecting the model—and audit how every remedy shifts secondary incentives.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 12 concludes Strategic Thinking by unifying Classes 2 through 10 into a single operational executive playbook.",
          "Our goal today is not to introduce isolated new mechanics, but to show how managers diagnose unfamiliar multi-stage problems, connect tools across weeks, and run second-order incentive audits.",
        ],
        bilingualCue: "課程總結的核心紀律：先精準診斷局勢的時序、重複度與資訊結構，再挑選對應模型；並始終檢驗方案是否引發次生激勵扭曲。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: Transition ---
    {
      id: "w11-f02",
      kind: "beamer-frame",
      sectionTag: "Transition",
      title: "From Class 11 to Whole-Course Synthesis",
      revealStages: [
        { label: "Module-by-Module vs. Integrated", hint: "Compare learning isolated models with real executive diagnosis" },
        { label: "Core Reality", hint: "Highlight that real business problems rarely carry a chapter label" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Classes 2–11: Individual Lenses",
              list: {
                items: [
                  "Each week isolated one core strategic friction.",
                  "The structure of the game was largely given upfront.",
                  "Focus was on solving one model accurately.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 12: Executive Integration",
              list: {
                items: [
                  "Real cases combine timing, repetition, deals, and hidden facts.",
                  "The manager must first diagnose which game is being played.",
                  "Every fix must be checked for second-order distortions.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Real business problems rarely announce which textbook chapter they belong to.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "In the boardroom, nobody tells you whether a pricing move is a simultaneous Bertrand game, a repeated trigger problem, or an asymmetric-information signal. Diagnosis comes first.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 3: Class 11 Application Debrief ---
    {
      id: "w11-f03",
      kind: "beamer-frame",
      sectionTag: "Debrief",
      title: "Class 11 Application Debrief: Rebuilding Trust in the HK Phone",
      revealStages: [
        { label: "Signals vs. Side Effects", hint: "Review credible quality signals and the new risks they introduce" },
        { label: "Bridge to Synthesis", hint: "Show how one product launch links Classes 2–11 together" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Credible Quality Signals",
              list: {
                items: [
                  "Extended replacement warranty (cheaper for low-defect brands)",
                  "Independent third-party lab testing and certification",
                  "Verified trial periods or transparent performance guarantees",
                  "Clear separation: imitation is too costly for low-quality rivals",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Unintended Risks & Safeguards",
              tone: "alert",
              list: {
                items: [
                  "Generous warranties invite careless handling (moral hazard)",
                  "No-questions return policies attract opportunistic abuse",
                  "Safeguards: abuse exclusions, serial tracking, and deductibles",
                  "Repeated quality delivery converts signals into reputation",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Bridge to Whole-Course Synthesis",
          tone: "alert",
          paragraphs: [
            "Even a single smartphone relaunch connects hidden quality (Class 11), buyer moral hazard (Class 11), long-run reputation (Class 7), and competitive pricing responses (Classes 2–4).",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Use the HK Phone debrief to demonstrate why Class 11 naturally bridges into whole-course synthesis: fixing ex-ante trust immediately interacts with ex-post customer incentives and repeated-game reputation.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 4: Learning Outcomes ---
    {
      id: "w11-f04",
      kind: "beamer-frame",
      sectionTag: "Learning Outcomes",
      title: "Today's Learning Outcomes",
      blocks: [
        {
          kind: "block",
          title: "By the end of this synthesis, you should be able to:",
          list: {
            ordered: true,
            items: [
              "organize Classes 2–11 into the Three-Phase Strategic Architecture (Map, Shape, Design);",
              "classify unfamiliar business dilemmas using the Five-Gate Master Diagnostic Checklist;",
              "connect recurring game-theoretic forces across modules (credibility, patience, selection);",
              "run a Second-Order Incentive Audit before approving any contract or market rule;",
              "build an integrated multi-stage executive recommendation across auctions, trust, bargaining, and competition.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "These five outcomes define the lasting managerial toolkit students carry out of the course.",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: THE THREE-PHASE ARCHITECTURE
    // ==================================================

    // --- Frame 5: Three-Phase Overview ---
    {
      id: "w11-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · The Three-Phase Architecture",
      title: "The Three-Phase Strategic Architecture (Classes 2–11)",
      revealStages: [
        { label: "Three Phases", hint: "Show Map the Game, Shape Behaviour, and Design Deals & Info side by side" },
        { label: "Executive Progression", hint: "Reveal the progression from mapping rules to engineering rules" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Phase I: Map the Game (C2–C4)",
              list: {
                items: [
                  "Identify players, actions, payoffs, and timing",
                  "Dominance, dilemmas & IESDS",
                  "Sequential trees & backward induction",
                  "Cournot vs. Bertrand oligopoly",
                ],
              },
            },
          ],
          middle: [
            {
              kind: "block",
              title: "Phase II: Shape Behaviour (C5–C7)",
              list: {
                items: [
                  "Mixed strategies & indifference",
                  "Costly, irreversible commitment (K)",
                  "Credible deterrence vs. empty bluffs",
                  "Repeated play, patience (δ) & forgiveness",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Phase III: Design Deals & Info (C8–C11)",
              list: {
                items: [
                  "Auction bidding & Winner's Curse",
                  "Smart auction rules, reserves & scoring",
                  "Bargaining surplus, patience & packages",
                  "Signalling, screening & moral hazard",
                ],
              },
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "three-phase-architecture",
          compact: true,
          caption: "Course progression from mapping fixed rules (C2–C4) to shaping behaviour (C5–C7) to designing market rules (C8–C11).",
        },
        {
          kind: "callout-line",
          text: "First map incentives as given; next reshape rival expectations; finally design the rules of the market.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Point out the logical arc of the entire 10-class syllabus: Phase I takes the game as given, Phase II alters strategic choices within the game, and Phase III designs the rules of allocation, contracting, and information.",
        ],
        bilingualCue: "課程三大階段：第一階段看懂賽局結構，第二階段重塑對手預期與行為，第三階段主動設計拍賣、談判與資訊機制。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 6: Phase I Recap ---
    {
      id: "w11-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · The Three-Phase Architecture",
      title: "Phase I Recap: Mapping Strategic Interdependence (C2–C4)",
      blocks: [
        {
          kind: "table",
          headers: ["Week", "Core Analytical Tool", "Executive Question Answered", "Classic Trap Avoided"],
          rows: [
            [
              "C2 · Foundations",
              "Payoff matrix & dominant strategies",
              "Why do individually rational moves produce collective losses?",
              "Treating a rival's choice as fixed when incentives conflict",
            ],
            [
              "C3 · Sequential",
              "Game trees & backward induction (SPE)",
              "Which moves work when rivals observe actions before responding?",
              "Believing non-credible threats that fail the subgame check",
            ],
            [
              "C4 · Simultaneous",
              "Best responses, IESDS & Nash equilibrium",
              "How do capacity (Cournot) vs. price (Bertrand) rivals settle?",
              "Ignoring differentiation and sliding into Bertrand price collapse",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "Phase I rule: Never predict an outcome until you check every player's best response at the point of decision.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Phase I establishes the grammar of game theory: players, timing, payoffs, dominance, backward induction, and mutual best responses.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 7: Phase II Recap ---
    {
      id: "w11-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · The Three-Phase Architecture",
      title: "Phase II Recap: Shaping Strategic Behaviour (C5–C7)",
      blocks: [
        {
          kind: "table",
          headers: ["Week", "Core Analytical Tool", "Executive Question Answered", "Primary Managerial Lever"],
          rows: [
            [
              "C5 · Mixed Strategies",
              "Indifference principle & randomization",
              "How should firms act when predictability is exploited?",
              "Choose your mix using the rival's payoffs, not your own",
            ],
            [
              "C6 · Commitment",
              "Sunk capital K & commitment credibility test",
              "How do you turn a cheap threat into credible deterrence?",
              "Make moves prior, observable, irreversible, and net-profitable",
            ],
            [
              "C7 · Repeated Play",
              "Discount factor δ, Grim Trigger & forgiveness",
              "When can ongoing rivals sustain cooperation without a contract?",
              "Ensure δ ≥ δ* for the least patient player; calibrate forgiveness for noise",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "Phase II rule: Changing what rivals expect requires changing either predictability, irreversible payoffs, or future consequences.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight the unifying theme of Phase II: managers stop passively accepting bad one-shot equilibria and deliberately alter the strategic environment.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 8: Phase III Recap ---
    {
      id: "w11-f08",
      kind: "beamer-frame",
      sectionTag: "Section 1 · The Three-Phase Architecture",
      title: "Phase III Recap: Designing Deals and Information (C8–C11)",
      blocks: [
        {
          kind: "table",
          headers: ["Week", "Core Analytical Tool", "Executive Question Answered", "Primary Managerial Lever"],
          rows: [
            [
              "C8 · Auctions I",
              "Vickrey truth-telling, FPA shading & Winner's Curse",
              "How should a bidder respond to given auction rules?",
              "Shade in first-price; condition bids on the news of winning",
            ],
            [
              "C9 · Auctions II",
              "Reserves, entry, scoring rules & anti-collusion",
              "How should a designer choose rules to shape bidder behaviour?",
              "Balance participation, quality measurement, and collusion risk",
            ],
            [
              "C10 · Bargaining",
              "Nash benchmark, Rubinstein patience & packages",
              "How do identified parties divide and expand cooperative surplus?",
              "Protect runway (δ), strengthen BATNA, and bundle non-price terms",
            ],
            [
              "C11 · Asymmetric Info",
              "Adverse selection, moral hazard, signalling & screening",
              "How do contracts function when key facts or efforts are hidden?",
              "Verify separating credibility and audit unintended side effects",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "Phase III rule: Rules are never neutral—allocation formats, deal terms, and guarantees all reshape who participates and how they behave.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Phase III moves the executive into the architect's chair: designing tenders, deal packages, and information institutions.",
        ],
        suggestedMinutes: 5,
      },
    },

    // ==================================================
    // SECTION 2: MASTER DIAGNOSTIC FRAMEWORK
    // ==================================================

    // --- Frame 9: Five-Gate Master Diagnostic Checklist ---
    {
      id: "w11-f09",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Master Diagnostic Framework",
      title: "The Five-Gate Master Game-Selection Checklist",
      revealStages: [
        { label: "Gates 1–3: Structure", hint: "Diagnose Timing, Horizon, and Equilibrium Stability" },
        { label: "Gates 4–5: Deals & Info", hint: "Diagnose Allocation vs. Bargaining and Information Symmetry" },
        { label: "Diagnostic Discipline", hint: "Reveal why structure must always precede math" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            {
              lead: "Gate 1 — Timing:",
              text: "Are moves simultaneous (Normal Form Matrix, C2/C4) or observed in sequence (Extensive Form Tree, C3/C6)?",
            },
            {
              lead: "Gate 2 — Horizon:",
              text: "Is the interaction one-shot or ongoing with future retaliation and reputation (Repeated Games δ, C7)?",
            },
            {
              lead: "Gate 3 — Stability:",
              text: "Does IESDS or pure Nash settle the game, or do cyclic best responses require Indifference randomization (C5)?",
            },
            {
              lead: "Gate 4 — Allocation vs. Split:",
              text: "Are multiple rivals competing under preset rules (Auctions, C8–C9) or are identified parties negotiating terms (Bargaining, C10)?",
              revealAtStep: 1,
            },
            {
              lead: "Gate 5 — Information:",
              text: "Do parties share the same facts, or is type hidden before signing (Adverse Selection) vs. effort hidden afterward (Moral Hazard, C11)?",
              revealAtStep: 1,
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "five-gate-tree",
          compact: true,
          caption: "Sequencing all five structural gates routes any strategic problem directly to the right equilibrium framework.",
        },
        {
          kind: "block",
          title: "Diagnostic Discipline",
          tone: "alert",
          paragraphs: [
            "Run all five gates before writing a single equation. Misclassifying timing, horizon, or hidden information guarantees solving the wrong problem.",
          ],
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Walk students through the five sequential gates slowly—this is the single highest-value checklist to keep on a desk during case analysis or strategic planning.",
        ],
        bilingualCue: "五道實戰診斷關卡：時序（同時或先後）、期數（一次性或重複）、均衡穩定性（純策略或混合）、機制類型（拍賣或談判）、資訊對稱性（簽約前或簽約後隱藏資訊）。",
        suggestedMinutes: 6,
      },
    },

    // --- Frame 10: Five Cross-Course Integration Principles ---
    {
      id: "w11-f10",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Master Diagnostic Framework",
      title: "Five Cross-Course Integration Principles",
      blocks: [
        {
          kind: "table",
          headers: ["Cross-Class Link", "Integration Principle", "Managerial Implication"],
          rows: [
            [
              "C3 + C6",
              "Commitment without credibility fails",
              "Announcements never deter rivals unless a visible sunk cost K alters future marginal payoffs.",
            ],
            [
              "C7 + C10",
              "Patience (δ) governs both markets and deals",
              "The same discount factor δ that sustains tacit cooperation also determines whether you keep 10% or 90% of a deal.",
            ],
            [
              "C8 + C9 + C11",
              "Price changes participation and information",
              "In common-value auctions (Winner's Curse) and hidden-quality markets (Lemons), transacting reveals adverse news.",
            ],
            [
              "C8 + C9",
              "Sealed vs. open rules trade off information and collusion",
              "Open rounds reduce the Winner's Curse via price discovery, yet also help bidding rings police defectors.",
            ],
            [
              "C6 + C7 + C11",
              "Every remedy creates a secondary incentive",
              "Warranties invite carelessness, collateral excludes good asset-poor borrowers, and rigid triggers spark needless price wars.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Notice that game theory is not ten unrelated tricks—three unifying forces (credibility, patience, and selection/information) reappear across the entire course.",
        ],
        suggestedMinutes: 6,
      },
    },

    // --- Frame 11: The Second-Order Incentive Audit ---
    {
      id: "w11-f11",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Master Diagnostic Framework",
      title: "The Second-Order Incentive Audit",
      revealStages: [
        { label: "Audit Matrix", hint: "Inspect how well-intended first-order remedies create secondary distortions" },
        { label: "Boardroom Rule", hint: "State the sign-off rule before deploying any mechanism" },
      ],
      blocks: [
        {
          kind: "table",
          headers: ["Strategic Remedy", "First-Order Problem Solved", "Second-Order Distortion to Audit", "Balancing Safeguard"],
          rows: [
            [
              "Irreversible capacity (C6)",
              "Deters rival entry credibly",
              "Stranded assets if demand shifts downward",
              "Stress-test net profit π_Deter − K across demand states",
            ],
            [
              "Grim Trigger retaliation (C7)",
              "Deters intentional price cutting",
              "Noisy demand drops trigger permanent price wars",
              "Use bounded punishment & calibrated forgiveness",
            ],
            [
              "High reserve price (C9)",
              "Protects seller from lowball bids",
              "Discourages costly bidder entry & competition",
              "Pair realistic reserve with low entry friction",
            ],
            [
              "Warranty / Output pay (C11)",
              "Signals quality / motivates effort",
              "Triggers buyer carelessness or metric gaming",
              "Add abuse exclusions & multi-metric audits",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "Never sign off on a mechanism until you check who exits, who games the metric, and who retaliates.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This second-order incentive audit separates novice game-theory users from seasoned executives.",
        ],
        bilingualCue: "次生激勵審計：在核准任何機制之前，必須追問三個問題——誰會因此退出？誰會鑽指標漏洞？誰會啟動報復？",
        suggestedMinutes: 5,
      },
    },

    // ==================================================
    // SECTION 3: MULTI-STAGE CAPSTONE INTEGRATION
    // ==================================================

    // --- Frame 12: Capstone Case Setup ---
    {
      id: "w11-f12",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Multi-Stage Capstone Integration",
      title: "Capstone Case: Telecom Spectrum, OEM Trust & Retail Duopoly",
      blocks: [
        {
          kind: "block",
          title: "Integrated Multi-Stage Scenario",
          paragraphs: [
            "Carrier ApexTel competes for regional 5G spectrum licenses, then negotiates network hardware supply with OEM CoreEquip, and finally launches retail 5G plans against one rival carrier under noisy customer churn.",
          ],
        },
        {
          kind: "list",
          heading: "Four Coupled Strategic Challenges:",
          ordered: true,
          items: [
            {
              lead: "Stage 1 — Spectrum Tender (C9):",
              text: "Regional licenses are complementary; winning only half a corridor creates stranded exposure risk.",
            },
            {
              lead: "Stage 2 — Hardware Quality Doubt (C11):",
              text: "CoreEquip cut defect rates to 5% (vs. 40% for discount clones), but ApexTel cannot observe build quality before purchase.",
            },
            {
              lead: "Stage 3 — Bilateral Supply Bargain (C10):",
              text: "ApexTel has deep financing runway (δ = 0.94), while CoreEquip faces tight liquidity (δ = 0.65).",
            },
            {
              lead: "Stage 4 — Retail Duopoly (C7):",
              text: "After launch, ApexTel and its rival compete monthly with noisy churn shocks that mimic secret price cuts.",
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This capstone mirrors the exact Class 12 Case Challenge so class discussion directly prepares students for the integrated executive analysis.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 13: Solving the Capstone Stage by Stage ---
    {
      id: "w11-f13",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Multi-Stage Capstone Integration",
      title: "Solving the Capstone: Stage by Stage",
      revealStages: [
        { label: "Stages 1–2: Tender & Trust", hint: "Resolve SMRA exposure and warranty signalling separation" },
        { label: "Stages 3–4: Deal & Duopoly", hint: "Resolve Rubinstein runway asymmetry and noisy repeated competition" },
        { label: "Second-Order Check", hint: "Verify every stage against secondary distortions" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Stages 1 & 2: Spectrum & OEM Trust",
              list: {
                items: [
                  {
                    lead: "SMRA / Package Bidding (C9):",
                    text: "Simultaneous multi-round ascending rounds with activity rules let ApexTel assemble contiguous regional bundles.",
                  },
                  {
                    lead: "Warranty Signal (C11):",
                    text: "A 2-year free replacement warranty costs CoreEquip 8× less per claim (0.05W vs. 0.40W) than a 40%-defect clone, achieving clean separation.",
                  },
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Stages 3 & 4: Bargain & Retail Play",
              revealAtStep: 1,
              list: {
                items: [
                  {
                    lead: "Multi-Issue Package (C10):",
                    text: "To counter CoreEquip's low patience (δ = 0.65), trade upfront milestone cash for multi-year volume commitments—expanding joint surplus X.",
                  },
                  {
                    lead: "Forgiving Trigger (C7):",
                    text: "Use bounded punishment and calibrated forgiveness instead of permanent Grim Trigger so noisy churn shocks do not ignite endless price wars.",
                  },
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Integrated Second-Order Check",
          tone: "alert",
          paragraphs: [
            "Pair CoreEquip's warranty with physical-abuse exclusions (blocking buyer moral hazard), tie milestone cash to verified lab acceptance (blocking ex-post shirking), and enforce SMRA activity rules (blocking bid parking).",
          ],
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Walk through each stage explicitly showing how a naive single-week solution would fail unless coordinated with the adjacent stages.",
        ],
        suggestedMinutes: 7,
      },
    },

    // --- Frame 14: The Executive Decision Memo Standard ---
    {
      id: "w11-f14",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Multi-Stage Capstone Integration",
      title: "The Executive Decision Memo Standard",
      revealStages: [
        { label: "Five-Step Memo", hint: "Review the universal 5-step strategic memo framework" },
        { label: "Boardroom Standard", hint: "Summarize the causal chain expected in executive recommendations" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            {
              lead: "Map the Strategic Architecture:",
              text: "Specify players, timing, horizon, allocation rules, and who knows what.",
            },
            {
              lead: "State the Baseline Benchmark:",
              text: "Predict what happens if no one intervenes (dilemma, bluff failure, unraveling, or Rubinstein concession).",
            },
            {
              lead: "Select the Primary Mechanism:",
              text: "Choose one coherent lever—commitment, forgiveness rule, auction format, deal package, or separating signal.",
            },
            {
              lead: "Prove Credibility & Incentives:",
              text: "Verify best-response, imitation-cost, or patience conditions so rivals or counterparties actually comply.",
            },
            {
              lead: "Audit Second-Order Effects:",
              text: "Identify one unintended participation, moral-hazard, or retaliation risk and attach a concrete safeguard.",
            },
          ],
        },
        {
          kind: "block",
          title: "Boardroom Standard",
          tone: "alert",
          paragraphs: [
            "Every rigorous executive memo follows one causal chain: architecture → baseline failure → credible mechanism → second-order safeguard.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This five-step memo structure generalizes the Class 9 Five-Part Design Canvas, Class 10 Five-Part Negotiation Canvas, and Class 11 Information-Problem Canvas into one universal framework.",
        ],
        suggestedMinutes: 5,
      },
    },

    // ==================================================
    // SECTION 4: CONSOLIDATE
    // ==================================================

    // --- Frame 15: Whole-Course Main Takeaways ---
    {
      id: "w11-f15",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Whole-Course Main Takeaways",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Strategic Analysis Discipline",
              list: {
                items: [
                  "Always look forward and reason backward.",
                  "Evaluate rivals from their payoffs, not yours.",
                  "Separate credible commitments from cheap talk.",
                  "Account for patience (δ) and hidden facts.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Mechanism & Deal Design Discipline",
              list: {
                items: [
                  "Design rules expecting rational adaptation.",
                  "Expand cooperative surplus before fighting over shares.",
                  "Require differential cost for credible signals.",
                  "Always audit second-order distortions before launch.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Map the structure. Test credibility. Design the rules. Audit the new incentives.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close the core lecture with these four verbs—Map, Test, Design, Audit—as the lasting executive cadence of the course.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 16: Final Reflection and Going Forward ---
    {
      id: "w11-f16",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Final Reflection and Going Forward",
      blocks: [
        {
          kind: "block",
          title: "Final Exit Reflection",
          paragraphs: [
            "Across Classes 2–11, which single strategic concept—backward induction, indifference mixing, credible commitment, patience (δ), auction design, package bargaining, or separating signals—most changed how you evaluate real business decisions?",
          ],
        },
        {
          kind: "block",
          title: "Beyond the Classroom",
          paragraphs: [
            "Keep the Five-Gate Diagnostic Checklist and Second-Order Incentive Audit close whenever you price products, design tenders, negotiate partnerships, or structure compensation.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Invite two or three executives to share a real workplace decision they now see differently after completing Classes 2–11.",
        ],
        suggestedMinutes: 4,
      },
    },
  ],

  // ==================================================
  // OPTIONAL SUPPLEMENTARY SLIDES (SHARED ACROSS WEB & PRESENTER)
  // ==================================================
  appendixSlides: [
    // --- Appendix Separator ---
    {
      id: "w11-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Master formula ledger, cross-model comparisons, and recurring strategic errors",
          note: "These slides are not part of the main Class 12 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "These optional supplementary slides assemble the full 10-class formula ledger, cross-class conceptual bridges, top recurring errors, and master key terms quick reference.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix 1: Master Formula Ledger (Phases I & II) ---
    {
      id: "w11-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Master Formula Ledger",
      title: "Supplementary: Master Formula Ledger — Phases I & II (C2–C7)",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Week", "Core Domain", "Governing Condition", "Managerial Discipline"],
          rows: [
            [
              "C2",
              "Intro & Dilemmas",
              "uᵢ(D, s₋ᵢ) > uᵢ(C, s₋ᵢ) ⇒ (D, D)",
              "Escaping price-war traps requires changing payoffs or horizon.",
            ],
            [
              "C3",
              "Sequential Trees",
              "max u₁(a₁, BR₂(a₁)) via backward induction",
              "Ignore empty threats that fail the rival's subgame check.",
            ],
            [
              "C4",
              "Simultaneous & Oligopoly",
              "sᵢ* ∈ BRᵢ(s₋ᵢ*); P_mon > P_Cournot > P_Bertrand = MC",
              "Prune dominated options; differentiate to evade Bertrand collapse.",
            ],
            [
              "C5",
              "Mixed Strategies",
              "E[u₋ᵢ(A | p*)] = E[u₋ᵢ(B | p*)]",
              "Solve your mix probability using the other player's payoffs.",
            ],
            [
              "C6",
              "Strategic Commitment",
              "u_Fight(K) > u_Accom(K) & π_Deter − K > π_Share",
              "Works only if prior, observable, irreversible, and net-positive.",
            ],
            [
              "C7",
              "Repeated Games",
              "δ ≥ δ* = (T − R)/(T − P); asymmetric δ ≥ max(δ₁*, δ₂*)",
              "Weakest-link patience bounds cooperation; noise needs forgiveness.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Single-glance executive ledger covering all quantitative benchmarks from Phases I and II (Classes 2–7).",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 2: Master Formula Ledger (Phase III) ---
    {
      id: "w11-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Master Formula Ledger",
      title: "Supplementary: Master Formula Ledger — Phase III (C8–C11)",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Week", "Core Domain", "Governing Condition", "Managerial Discipline"],
          rows: [
            [
              "C8",
              "Auctions I",
              "b*_SPA(v) = v; b*_FPA(v) = [(n−1)/n]v; E[R] = [(n−1)/(n+1)]V_max",
              "Shade in first-price; bid true value in Vickrey; adjust for Winner's Curse.",
            ],
            [
              "C9",
              "Auctions II",
              "Reserve trade-off; Weighted score S = w_Q·Q − w_P·P",
              "Match format to entry, quality verification, and collusion threats.",
            ],
            [
              "C10",
              "Bargaining",
              "x₁* = d₁ + (X − d₁ − d₂)/2; Rubinstein x₁* = (1−δ₂)/(1−δ₁δ₂)",
              "Protect runway (δ), strengthen BATNA, and bundle multi-issue trades.",
            ],
            [
              "C11",
              "Asymmetric Info",
              "Separating IC: U_H(s) ≥ U_H(n) & U_L(n) ≥ U_L(s)",
              "Diagnose hidden type vs. hidden action; audit secondary distortions.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Single-glance ledger covering all auction, bargaining, and information-incentive benchmarks from Phase III (Classes 8–11).",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 3: Comparing Strategic Levers ---
    {
      id: "w11-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Cross-Model Comparisons",
      title: "Supplementary: Comparing Strategic Levers Across the Course",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Strategic Lever", "What It Changes", "Credibility Requirement", "Primary Failure Mode"],
          rows: [
            [
              "Commitment (C6)",
              "Own future payoffs via sunk cost K",
              "Prior, observable, irreversible, net-profitable",
              "Reversible promises or costly over-investment",
            ],
            [
              "Repeated Play (C7)",
              "Future payoff stream via trigger rules",
              "Patience δ ≥ δ* for the least patient player",
              "Noisy shocks igniting permanent price wars",
            ],
            [
              "Auction Design (C9)",
              "Bidding rules, reserves, and scoring",
              "Enforceable payment & quality verification",
              "Bidder exit, bid rigging, or metric gaming",
            ],
            [
              "Package Deal (C10)",
              "Total cooperative surplus X via trades",
              "Asymmetric valuation across deal dimensions",
              "Single-issue price deadlock or weak runway",
            ],
            [
              "Signal / Screen (C11)",
              "Uninformed beliefs via costly actions",
              "Weak types strictly prefer not to imitate",
              "Pooling collapse or post-deal moral hazard",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This matrix helps executives pick the right lever by comparing what each lever changes and how it fails.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 4: Patience (δ) Across Repeated Games and Bargaining ---
    {
      id: "w11-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Cross-Model Comparisons",
      title: "Supplementary: How Patience (δ) Unifies Classes 7 and 10",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 7: Repeated Cooperation",
              paragraphs: [
                "Patience determines whether future cooperation outweighs a one-period deviation gain:",
              ],
              mathLines: [
                "\\delta \\geq \\delta^* = \\frac{T - R}{T - P}.",
              ],
              mathPosition: "after",
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 10: Rubinstein Bargaining",
              paragraphs: [
                "Relative patience governs how much cooperative surplus each side captures in Round 1:",
              ],
              mathLines: [
                "\\textcolor{#2563eb}{x_1 = \\frac{1 - \\delta_2}{1 - \\delta_1\\delta_2}}, \\quad \\textcolor{#e11d48}{x_2 = \\frac{\\delta_2(1 - \\delta_1)}{1 - \\delta_1\\delta_2}}.",
              ],
              mathPosition: "after",
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-patience-unifier",
          compact: true,
          caption: "The same discount factor δ governs both self-enforcing cooperation thresholds (Class 7) and Round-1 bargaining shares (Class 10).",
        },
        {
          kind: "callout-line",
          text: "Cash runway, financing access, and cost of delay quietly dictate power in both market rivalry and deal rooms.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight how extending cash runway or securing backup financing raises δ—simultaneously strengthening market discipline (Class 7) and bargaining share (Class 10).",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 5: Selection & Information Across Auctions and Markets ---
    {
      id: "w11-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Cross-Model Comparisons",
      title: "Supplementary: Selection & Information Across Classes 8, 9, and 10",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Winner's Curse (C8)",
              paragraphs: [
                "Winning a common-value auction reveals that your estimate was the highest—likely too optimistic.",
              ],
            },
          ],
          middle: [
            {
              kind: "block",
              title: "Reserve & Entry (C9)",
              paragraphs: [
                "Setting a stricter reserve or costly bid process screens out marginal entrants, shifting competition.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Lemons Unraveling (C11)",
              paragraphs: [
                "Offering a pooled price causes high-quality owners to exit, lowering the expected quality of sellers who accept.",
              ],
            },
          ],
        },
        {
          kind: "block",
          title: "Unifying Principle",
          tone: "alert",
          paragraphs: [
            "Whenever private information exists, the very fact that a counterparty accepts your price or loses to your bid is informative—always condition expectations on selection.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connect Akerlof's lemons directly to Milgrom and Weber's Winner's Curse: both are manifestations of adverse selection under private information.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 6: Recurring Strategic Errors ---
    {
      id: "w11-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Diagnostic Errors",
      title: "Supplementary: Recurring Strategic Errors Across Classes 2–11",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Recurring Error", "Better Executive Check"],
          rows: [
            [
              "Assuming rivals stay passive when you move (C2–C4)",
              "Check mutual best responses and subgame reactions before acting.",
            ],
            [
              "Using your own payoffs to solve mixed strategies (C5)",
              "Make the rival indifferent using the rival's payoff table.",
            ],
            [
              "Treating announcements as credible commitments (C3, C6)",
              "Verify prior, observable, irreversible sunk cost K.",
            ],
            [
              "Applying Grim Trigger in noisy markets (C7)",
              "Distinguish intentional defection from demand noise; calibrate forgiveness.",
            ],
            [
              "Treating pool quality or bidder entry as fixed (C8, C9, C11)",
              "Update beliefs for Winner's Curse, reserve exit, and seller unraveling.",
            ],
            [
              "Fixing one problem without checking side effects (C9–C11)",
              "Always complete a Second-Order Incentive Audit before sign-off.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Review these six cross-course mistakes as a final pre-exam and pre-boardroom sanity check.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 7: Shared Class 12 Master Key Terms Quick Reference ---
    {
      id: "w11-app-7",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 12 Master Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Core Concept", "Unified Meaning Across the Course"],
          rows: [
            [
              "Strategic Interdependence",
              "Outcomes depend jointly on your choices and rational rivals' best responses (C2–C4).",
            ],
            [
              "Subgame Perfect Equilibrium (SPE)",
              "Sequential strategy profile that remains optimal in every subgame, ruling out empty threats (C3, C6).",
            ],
            [
              "Indifference & Commitment",
              "Randomize to prevent exploitation (C5); sink irreversible cost K to make deterrence credible (C6).",
            ],
            [
              "Discount Factor (δ)",
              "Patience parameter governing sustained repeated cooperation (C7) and Rubinstein bargaining shares (C10).",
            ],
            [
              "Mechanism & Deal Design",
              "Choosing auction rules (C8–C9) or multi-issue packages (C10) to shape entry, allocation, and surplus.",
            ],
            [
              "Second-Order Incentive Audit",
              "Testing whether a remedy for adverse selection, pricing, or bidding creates new moral hazard or exit (C11–C12).",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared whole-course master glossary aligned identically across the website Lecture Material page and Presenter Mode.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
