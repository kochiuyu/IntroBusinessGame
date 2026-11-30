import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK9_CURATED_DECK: CuratedWeekDeck = {
  weekId: 9,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w9-f01",
      kind: "beamer-frame",
      sectionTag: "Class 10 · Bargaining and Negotiation",
      title: "Class 10: Bargaining and Negotiation",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 10: Bargaining and Negotiation",
          subtitle: "Surplus, Patience, and Deal Structure",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "Parties may agree that trade creates value but disagree about how to divide it.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 9 asked how a designer allocates an opportunity among competing bidders. Class 10 asks how identified parties negotiate the terms of cooperation.",
        ],
        bilingualCue: "談判與價值分配的核心張力：雙方同意合作能創造剩餘，卻在如何分配合作成果上存在分歧。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: From Class 9 to Class 10 ---
    {
      id: "w9-f02",
      kind: "beamer-frame",
      sectionTag: "Transition",
      title: "From Class 9 to Class 10",
      revealStages: [
        { label: "Auctions vs. Bargaining", hint: "Contrast Class 9 auction design with Class 10 bilateral bargaining" },
        { label: "Core Contrast", hint: "Highlight that auctions select among offers while bargaining shapes the offer" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 9: Auction Design",
              list: {
                items: [
                  "Several potential bidders",
                  "Rules select an allocation",
                  "Entry, information, and collusion",
                  "Price and quality scoring",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 10: Bargaining",
              list: {
                items: [
                  "Identified negotiating parties",
                  "Terms are negotiated, not preset",
                  "Proposal order and patience (δ)",
                  "Multi-issue deal packages",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Auctions select among offers; bargaining shapes the offer and divides the gains.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Move cleanly from multi-bidder mechanism design to bilateral negotiation where identified parties co-create and divide surplus.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 3: Class 9 Application Debrief ---
    {
      id: "w9-f03",
      kind: "beamer-frame",
      sectionTag: "Debrief",
      title: "Class 9 Application Debrief: Public Tender Design",
      revealStages: [
        { label: "Class Recommendations", hint: "Review competing tender rules and practical safeguards" },
        { label: "Class Lesson", hint: "Reveal why there is no universal rule without stating objectives and trade-offs" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Competing Recommendations",
              list: {
                items: [
                  "Multi-stage qualification, then detailed bids",
                  "One-stage sealed tender to preserve entry",
                  "Highest quality within budget",
                  "Lowest price above a quality threshold",
                  "Weighted price-quality scoring",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Strong Safeguards",
              list: {
                items: [
                  "Past-project and financial checks",
                  "Performance bonds",
                  "Non-collusion declarations",
                  "Bid-pattern and cost investigation",
                  "Bid-preparation support for credible entrants",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Class Lesson",
          tone: "alert",
          paragraphs: [
            "There is no universal rule. A good recommendation states the objective, defends the mechanism, and acknowledges its participation, measurement, and integrity trade-offs.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class contrasted quality maximisation subject to budget with cost minimisation subject to a quality threshold. The preferred rule depends partly on whether quality can be measured reliably.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 4: Opening Decision ---
    {
      id: "w9-f04",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Decision: How Should HK$100M Be Split?",
      revealStages: [
        { label: "The Split Dilemma", hint: "Introduce the HK$100M cooperative surplus and two competing intuitions" },
        { label: "Driving Question", hint: "Prompt the class on what determines how jointly created value is divided" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "A buyer and seller can create HK$100 million only if they reach agreement. If talks fail, both receive zero.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Equal Split?",
              paragraphs: [
                "HK$50M for the buyer and HK$50M for the seller.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Unequal Split?",
              paragraphs: [
                "Could proposal order, patience, or deal structure justify a different division?",
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "What determines how jointly created value is divided?",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Begin with the simplest bargaining problem: a fixed transferable surplus and zero payoffs if talks fail. This provides a clean entry into both Nash and Rubinstein bargaining.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 5: Learning Outcomes ---
    {
      id: "w9-f05",
      kind: "beamer-frame",
      sectionTag: "Learning Outcomes",
      title: "Today's Learning Outcomes",
      blocks: [
        {
          kind: "block",
          title: "By the end of class, you should be able to:",
          list: {
            ordered: true,
            items: [
              "identify negotiating parties, feasible agreements, and cooperative surplus;",
              "use Nash bargaining as a static division benchmark;",
              "solve one-, two-, and three-round offers by backward induction;",
              "explain the Rubinstein limit and how patience affects bargaining power;",
              "compare what Nash and Rubinstein bargaining teach managers;",
              "structure a multi-issue deal package and negotiation recommendation.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "We move from static Nash symmetry, to finite-round backward induction and the infinite Rubinstein limit, and finally to multi-issue deal packaging.",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: BARGAINING FOUNDATIONS
    // ==================================================

    // --- Frame 6: What Is a Bargaining Problem? ---
    {
      id: "w9-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Bargaining Foundations",
      title: "What Is a Bargaining Problem?",
      blocks: [
        {
          kind: "block",
          title: "Core Setup",
          paragraphs: [
            "Two or more parties can cooperate to create total value X > 0. If they fail to agree, both receive zero in our baseline model.",
          ],
        },
        {
          kind: "list",
          items: [
            {
              lead: "Parties:",
              text: "the people or organisations negotiating an agreement.",
            },
            {
              lead: "Feasible agreements:",
              text: "the possible payoff splits or contract terms.",
            },
            {
              lead: "Cooperative surplus (X):",
              text: "the joint value created only if an agreement is reached.",
            },
            {
              lead: "Bargaining solution:",
              text: "a static benchmark (Nash) or dynamic offer process (Rubinstein) that predicts the split.",
            },
          ],
        },
        {
          kind: "zopa-diagram",
          sellerLabel: "Seller's\nminimum",
          buyerLabel: "Buyer's\nmaximum",
          zopaLabel: "Surplus X (ZOPA)",
          caption: "Bargaining exists whenever cooperation creates positive surplus between both parties' walk-away points.",
        },
        {
          kind: "callout-line",
          text: "Cooperation creates the pie X; bargaining determines how X is divided.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Keeping the no-agreement baseline at zero throughout the main deck lets students focus on the core contrast between static symmetry and dynamic offer processes. Nonzero disagreement points are covered in the supplementary slides.",
        ],
        bilingualCue: "合作創造總剩餘 X（做大蛋糕）；談判決定如何分配 X（切分蛋糕）。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 7: Nash Bargaining ---
    {
      id: "w9-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Bargaining Foundations",
      title: "Nash Bargaining: A Static Benchmark for Dividing Surplus",
      revealStages: [
        { label: "Symmetric Benchmark", hint: "Show equal 50-50 division formula and HK$100M example" },
        { label: "What It Omits", hint: "Highlight that static Nash does not model offer order or delay cost" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Symmetric Benchmark",
          paragraphs: [
            "If the parties create total value X, receive zero without agreement, and have equal bargaining weight, the Nash bargaining benchmark splits the surplus equally:",
          ],
          mathLines: [
            "\\textcolor{#2563eb}{x_1} = \\textcolor{#e11d48}{x_2} = \\frac{X}{2}.",
          ],
          mathPosition: "after",
        },
        {
          kind: "math",
          tex: "\\text{For } X = \\text{HK\\$100M}: \\qquad \\textcolor{#2563eb}{x_1 = \\text{HK\\$50M}} \\qquad \\textcolor{#e11d48}{x_2 = \\text{HK\\$50M}}",
        },
        {
          kind: "block",
          title: "What This Benchmark Does",
          tone: "alert",
          paragraphs: [
            "It gives a clean 50–50 baseline for sharing jointly created value, but it does not model who proposes first or the cost of delay.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The formal Nash-product definition, asymmetric weights, and nonzero disagreement payoffs remain in the supplementary section.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 2: DYNAMIC BARGAINING
    // ==================================================

    // --- Frame 8: One Round: The Ultimatum Game ---
    {
      id: "w9-f08",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Dynamic Bargaining",
      title: "One Round: The Ultimatum Game",
      revealStages: [
        { label: "Setup", hint: "State the take-it-or-leave-it offer structure" },
        { label: "Backward Induction", hint: "Walk through Responder acceptance and Proposer's optimal offer" },
        { label: "Benchmark Result", hint: "Reveal why the sole proposer holds extreme power" },
      ],
      blocks: [
        {
          kind: "block",
          title: "HK$100M to Divide",
          paragraphs: [
            "Player 1 proposes a division. Player 2 accepts or rejects. Rejection gives both players zero.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          revealAtStep: 1,
          items: [
            {
              text: "",
              accent: {
                role: "col",
                value: "Player 2",
                after: " accepts any strictly positive amount (≈ 0) rather than receiving zero.",
              },
            },
            {
              text: "",
              accent: {
                role: "row",
                value: "Player 1",
                after: " anticipates this and offers the smallest acceptable amount.",
              },
            },
            {
              lead: "Equilibrium split:",
              text: "",
              payoffPair: { row: "100", col: "0", after: "." },
            },
          ],
        },
        {
          kind: "block",
          title: "Benchmark Result",
          tone: "alert",
          paragraphs: [
            "The sole proposer has extreme bargaining power because the responder has no future opportunity to make a counteroffer.",
          ],
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This is the ultimatum-game benchmark under complete information and standard monetary preferences. Real responders may reject very unequal offers because of fairness, reputation, or other preferences.",
        ],
        pitfallAlert: "Emphasize that (100, 0) is the subgame-perfect monetary benchmark—not a prediction that real humans ignore fairness.",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 9: Two Rounds ---
    {
      id: "w9-f09",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Dynamic Bargaining",
      title: "Two Rounds: Patience (δ) Creates Counteroffer Power",
      revealStages: [
        { label: "Timing & Discounting", hint: "Introduce Round 1 → Round 2 alternation and discount factor δ" },
        { label: "Step 1: Round 2", hint: "Solve the final round first where Player 2 gets (0, 100)" },
        { label: "Step 2 & Round 1 Split", hint: "Roll back to Round 1 and check δ = 0.9" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Timing and Discount Factor δ ∈ (0, 1)",
          paragraphs: [
            "Player 1 proposes in Round 1. If rejected, Player 2 makes the final offer in Round 2. Next-round payoffs are discounted by δ (higher δ = more patient / lower delay cost).",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Step 1: Solve Round 2 First",
              paragraphs: [
                "In Round 2, Player 2 is the final proposer and gets almost all HK$100M: (0, 100).",
              ],
              revealAtStep: 1,
            },
          ],
          right: [
            {
              kind: "block",
              title: "Step 2: Roll Back to Round 1",
              paragraphs: [
                "Waiting for HK$100M in Round 2 is worth 100δ to Player 2 today. Player 1 offers exactly that.",
              ],
              revealAtStep: 2,
            },
          ],
        },
        {
          kind: "math",
          tex: "\\boxed{\\text{Round 1 Agreement: }\\quad \\textcolor{#2563eb}{x_1 = 100(1-\\delta)}, \\qquad \\textcolor{#e11d48}{x_2 = 100\\delta}.}",
          caption: "Numerical check (δ = 0.9): Player 1 gets HK$10M, Player 2 gets HK$90M.",
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Player 1 offers exactly Player 2's discounted continuation value. Under complete information, agreement occurs immediately in Round 1.",
        ],
        bilingualCue: "兩輪談判中，第二輪出價者擁有最後通牒權，令其在第一輪的續玩價值高達 100δ。",
        suggestedMinutes: 6,
      },
    },

    // --- Frame 10: Three Rounds ---
    {
      id: "w9-f10",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Dynamic Bargaining",
      title: "Three Rounds: Work Backward Step by Step",
      revealStages: [
        { label: "Timing", hint: "Player 1 proposes in Rounds 1 & 3; Player 2 proposes in Round 2" },
        { label: "Backward Induction", hint: "Work backward from Round 3 → Round 2 → Round 1" },
        { label: "Numerical Check & Principle", hint: "Verify δ = 0.9 shifts split back to HK$19M vs. HK$81M" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Timing",
          paragraphs: [
            "Player 1 proposes in Rounds 1 and 3; Player 2 proposes in Round 2. Both discount each round by δ.",
          ],
        },
        {
          kind: "math",
          tex: "\\begin{aligned}\\text{Round 3 (}\\textcolor{#2563eb}{\\text{P1}}\\text{ final offer): } &\\bigl(\\textcolor{#2563eb}{100},\\ \\textcolor{#e11d48}{0}\\bigr) \\\\[4pt]\\text{Round 2 (}\\textcolor{#e11d48}{\\text{P2}}\\text{ offers }\\delta\\times 100\\text{ to P1): } &\\bigl(\\textcolor{#2563eb}{100\\delta},\\ \\textcolor{#e11d48}{100(1-\\delta)}\\bigr) \\\\[4pt]\\text{Round 1 (}\\textcolor{#2563eb}{\\text{P1}}\\text{ offers }\\delta\\times\\text{P2's R2 payoff): } &\\bigl(\\textcolor{#2563eb}{100[1-\\delta+\\delta^2]},\\ \\textcolor{#e11d48}{100[\\delta-\\delta^2]}\\bigr)\\end{aligned}",
          revealAtStep: 1,
        },
        {
          kind: "callout-line",
          text: "Each proposer gives the responder its discounted value of waiting one round.",
          subtext: "Numerical check (δ = 0.9): Round 1 split shifts back to HK$19M vs. HK$81M.",
          size: "lg",
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Showing δ × P2's R2 payoff makes the algebra transparent: Player 2 gets δ × 100(1 − δ) = 100(δ − δ²), and Player 1 keeps 100 − 100(δ − δ²) = 100(1 − δ + δ²).",
        ],
        suggestedMinutes: 6,
      },
    },

    // --- Frame 11: More Rounds: Pattern Approaches a Limit ---
    {
      id: "w9-f11",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Dynamic Bargaining",
      title: "More Rounds: The Pattern Approaches a Limit",
      revealStages: [
        { label: "Horizon Table", hint: "Compare 1, 2, 3 rounds and the infinite limit at δ = 0.9" },
        { label: "Key Intuition", hint: "Show how the artificial last-offer effect disappears as horizon grows" },
      ],
      blocks: [
        {
          kind: "table",
          headers: ["Horizon", "Player 1 Share", "Player 2 Share", "Example (δ = 0.9)"],
          rows: [
            ["One round", "1", "0", "100.0 vs. 0.0"],
            ["Two rounds", "1 − δ", "δ", "10.0 vs. 90.0"],
            ["Three rounds", "1 − δ + δ²", "δ − δ²", "19.0 vs. 81.0"],
            ["Infinite limit", "1 / (1 + δ)", "δ / (1 + δ)", "52.6 vs. 47.4"],
          ],
          numericLastCol: true,
        },
        {
          kind: "block",
          title: "Intuition",
          paragraphs: [
            "In short horizons, whoever has the last offer holds huge leverage. As the horizon grows, that artificial end-game effect disappears.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Notice the alternating geometric series 1 − δ + δ² − δ³ + … = 1 / (1 + δ). At δ = 0.9, Player 1's share settles cleanly at 52.6% versus 47.4%.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 12: Rubinstein Bargaining ---
    {
      id: "w9-f12",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Dynamic Bargaining",
      title: "Rubinstein Bargaining: The Infinite-Horizon Limit",
      revealStages: [
        { label: "Limit Formula", hint: "Present the stationary shares 1/(1+δ) and δ/(1+δ)" },
        { label: "Three Core Properties", hint: "Unpack immediate agreement, first-mover edge, and patience" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Alternating Offers Continue Indefinitely",
          paragraphs: [
            "When offers can continue without an arbitrary final round, shares under common patience δ converge to:",
          ],
          mathLines: [
            "\\boxed{\\textcolor{#2563eb}{x_1 = \\frac{1}{1+\\delta}}, \\qquad \\textcolor{#e11d48}{x_2 = \\frac{\\delta}{1+\\delta}}.}",
          ],
          mathPosition: "after",
        },
        {
          kind: "tikz-diagram",
          diagramId: "rubinstein-shrinking-pie",
          compact: true,
          caption: "Because delay shrinks the pie by δ each round, both sides agree immediately in Round 1.",
        },
        {
          kind: "list",
          revealAtStep: 1,
          items: [
            {
              lead: "Immediate agreement:",
              text: "Deals are reached in Round 1 without costly delay.",
            },
            {
              lead: "First-mover edge:",
              text: "Proposing first gives an advantage (1/(1+δ) > 1/2), which vanishes as δ → 1.",
            },
            {
              lead: "Patience improves share:",
              text: "Holding the proposal structure fixed, becoming more patient improves a party's share; the first-proposer advantage may still matter.",
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The exact formula for unequal discount factors (δ₁ ≠ δ₂) is provided in the supplementary slides.",
        ],
        bilingualCue: "魯賓斯坦無限期模型顯示：完全資訊下雙方會在第一輪即時成交，且耐心程度與先出價優勢共同決定分配比例。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 13: What Do the Two Models Teach? ---
    {
      id: "w9-f13",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Dynamic Bargaining",
      title: "What Do the Two Models Teach?",
      blocks: [
        {
          kind: "table",
          headers: ["", "Nash Bargaining (Static)", "Rubinstein Bargaining (Dynamic)"],
          rows: [
            [
              "Main question",
              "How should cooperative surplus X be divided?",
              "What offer is accepted in an alternating-offer process?",
            ],
            [
              "Main drivers",
              "Total surplus X and bargaining weights",
              "Proposal order, continuation value, and patience (δ)",
            ],
            [
              "Managerial lever",
              "Expand total surplus (X)",
              "Shape proposal timing and protect your patience (δ)",
            ],
            [
              "Main caution",
              "Silent on how offers are made over time",
              "Assumes complete information (no costly bluffing)",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "Nash gives the static 50–50 benchmark; Rubinstein shows how proposal order and patience shift the split.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Use this comparison table as the pivot between theory and deal design: managers use Nash to benchmark surplus and Rubinstein to manage timing and patience.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 3: CREATE AND APPLY VALUE
    // ==================================================

    // --- Frame 14: Beyond a Fixed Pie ---
    {
      id: "w9-f14",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Create and Apply Value",
      title: "Beyond a Fixed Pie: Create Value Through Package Trades",
      revealStages: [
        { label: "Fixed Pie vs. Package", hint: "Contrast single-issue price traps against multi-issue expansion" },
        { label: "Trade Table & Rule", hint: "Show concrete timing, risk, and control trades across issues" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Single-Issue Trap (Fixed X)",
              tone: "alert",
              paragraphs: [
                "Bargaining over price alone treats surplus X as fixed—every dollar gained by one side is lost by the other.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Multi-Issue Package (Expanding X)",
              paragraphs: [
                "Parties often value non-price terms differently—trading across issues increases total surplus X for both sides.",
              ],
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "expanding-pie-frontier",
          compact: true,
          caption: "Trading asymmetrically valued terms shifts the feasible frontier outward beyond the fixed-pie diagonal.",
        },
        {
          kind: "table",
          headers: ["Deal Dimension", "What One Side May Want", "What Can Be Traded in Return"],
          rows: [
            [
              "Timing & Financing",
              "Faster launch or upfront cash",
              "Staged payments or milestone tranches",
            ],
            [
              "Risk Allocation",
              "Downside protection / return rights",
              "Minimum volume guarantee or lower price",
            ],
            [
              "Control & Scope",
              "Regional exclusivity or board seat",
              "Higher marketing commitment or performance target",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "Trade issues that parties value asymmetrically, and use contingent milestones when expectations differ.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Point out that contingent milestones (earnouts, performance-triggered tranches) bridge divergent forecasts without forcing an upfront price deadlock.",
        ],
        bilingualCue: "單談價格會陷入零和僵局；把時程、風險分擔與控制權納入打包交易，才能把合作蛋糕做大。",
        suggestedMinutes: 6,
      },
    },

    // --- Frame 15: In-Class Application ---
    {
      id: "w9-f15",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Create and Apply Value",
      title: "Application: Negotiate a Distribution Partnership",
      revealStages: [
        { label: "Scenario & Diagnosis", hint: "Frame the HK$100M distribution deal and the two analysis blocks" },
        { label: "Defense Sentence", hint: "Reveal the required causal recommendation template" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Scenario",
          paragraphs: [
            "A producer and a regional distributor can create HK$100M of joint value (and zero if talks fail). They must negotiate wholesale price, launch timing, marketing support, inventory risk, and exclusivity.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "1. Diagnose Benchmark and Process",
              list: {
                ordered: true,
                items: [
                  { lead: "Joint surplus (X):", text: "What creates the HK$100M value?" },
                  { lead: "Nash benchmark:", text: "Why start at a 50–50 split?" },
                  { lead: "Proposal order:", text: "Who anchors the first offer?" },
                  { lead: "Patience (δ):", text: "Whose cost of delay is higher?" },
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "2. Package the Deal Terms (Choose Trade)",
              list: {
                items: [
                  { lead: "Price:", text: "wholesale margin or revenue share;" },
                  { lead: "Timing:", text: "fast launch or staged rollout;" },
                  { lead: "Risk:", text: "minimum guarantee or return rights;" },
                  { lead: "Control:", text: "exclusivity or marketing commitment." },
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "3. Defend the Recommendation",
          tone: "alert",
          paragraphs: [
            "Complete this sentence: While the baseline model predicts __________, trading __________ for __________ creates more value, protected by __________.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This in-class application mirrors Class 9's Slide 16 structure: Block 1 diagnoses the model parameters (Nash and Rubinstein), Block 2 selects the deal package levers, and Block 3 states the causal recommendation.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 16: The Five-Part Negotiation Canvas ---
    {
      id: "w9-f16",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Create and Apply Value",
      title: "The Five-Part Negotiation Canvas",
      revealStages: [
        { label: "Five Steps", hint: "Walk through Surplus, Nash, Rubinstein, Deal Package, and Safeguard" },
        { label: "Answer Standard", hint: "Emphasize the causal chain from benchmark to safeguard" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            {
              lead: "Cooperative surplus (X):",
              text: "What joint value does cooperation create if an agreement is reached?",
            },
            {
              lead: "Static benchmark (Nash):",
              text: "What is the symmetric 50–50 baseline split?",
            },
            {
              lead: "Offer process (Rubinstein):",
              text: "How do proposal sequence and patience (δ) shift bargaining power?",
            },
            {
              lead: "Deal package:",
              text: "Which non-price terms (timing, risk, control, milestones) can be traded to expand total value?",
            },
            {
              lead: "Assumption and safeguard:",
              text: "Which model assumption may fail in practice, and what contract clause protects against it?",
            },
          ],
        },
        {
          kind: "block",
          title: "Answer Standard",
          tone: "alert",
          paragraphs: [
            "Do not argue over a single headline number. State the model benchmark and explain the causal chain: benchmark → process advantage → package trade → safeguard.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This five-part canvas is the course grading standard for negotiation memos and case recommendations.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 17: Next-Class Application ---
    {
      id: "w9-f17",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Create and Apply Value",
      title: "Next-Class Application: The Fintech Financing Bargain",
      blocks: [
        {
          kind: "block",
          title: "Scenario",
          paragraphs: [
            "A Hong Kong fintech startup and a bank can create joint value through financing and commercial distribution, but the startup has only three months of cash runway.",
          ],
        },
        {
          kind: "list",
          heading: "Prepare a one-page recommendation answering:",
          ordered: true,
          items: [
            {
              text: "What is the ",
              accent: {
                role: "strong",
                value: "cooperative surplus (X)",
                after: " created by the partnership, and what is the static Nash benchmark?",
              },
            },
            {
              text: "How do ",
              accent: {
                role: "strong",
                value: "proposal order and the startup's three-month runway (δ)",
                after: " shift the Rubinstein prediction?",
              },
            },
            {
              text: "Which ",
              accent: {
                role: "strong",
                value: "package trade",
                after: " across valuation, staged funding, governance control, and commercial milestones do you recommend?",
              },
            },
            {
              text: "Which ",
              accent: {
                role: "strong",
                value: "real-world risk or information gap",
                after: " departs from the baseline model, and what contract safeguard addresses it?",
              },
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Students apply the Five-Part Negotiation Canvas from the previous slide to answer these four focused questions.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 4: CONSOLIDATE
    // ==================================================

    // --- Frame 18: Main Takeaways ---
    {
      id: "w9-f18",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Class 10: Main Takeaways",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Nash Bargaining (Static)",
              list: {
                items: [
                  "Focuses on jointly created surplus (X).",
                  "Sets a clean 50–50 symmetric benchmark.",
                  "Separates value creation from offer timing.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Rubinstein & Deal Design (Dynamic)",
              list: {
                items: [
                  "Models alternating offers and continuation values.",
                  "Shows why patience (δ) and proposal order matter.",
                  "Trades multi-issue terms to expand and protect value.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Set the benchmark. Solve the offer process. Design a package that creates and divides value.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close by linking the static benchmark, dynamic patience mechanics, and multi-issue packaging into one coherent executive workflow.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 19: Exit Ticket and Looking Ahead ---
    {
      id: "w9-f19",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "What does Nash bargaining explain that Rubinstein bargaining does not? What does Rubinstein bargaining add?",
          ],
        },
        {
          kind: "block",
          title: "Before the Next Class",
          paragraphs: [
            "Prepare the one-page fintech recommendation using the five-part negotiation canvas: cooperative surplus, Nash benchmark, Rubinstein process, deal package, and safeguard.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Collect the Exit Ticket to confirm students distinguish static benchmark intuition from dynamic patience and counteroffer leverage.",
        ],
        suggestedMinutes: 3,
      },
    },
  ],

  // ==================================================
  // OPTIONAL SUPPLEMENTARY SLIDES (SHARED ACROSS WEB & PRESENTER)
  // ==================================================
  appendixSlides: [
    // --- Appendix Separator ---
    {
      id: "w9-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Outside options, Nash geometry, Rubinstein formulas, and common errors",
          note: "These slides are not part of the main Class 10 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "These supplementary slides extend the baseline model with BATNA/ZOPA, nonzero disagreement points, graphical Nash geometry, weighted Nash, unequal-patience Rubinstein, business applications, and common errors.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix 1: BATNA, Reservation Value, and Aspiration ---
    {
      id: "w9-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Outside Options & ZOPA",
      title: "BATNA, Reservation Value, and Aspiration",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Concept", "Meaning"],
          rows: [
            ["BATNA", "Best feasible course if the current negotiation fails"],
            ["Disagreement payoff", "Modelled value received if no agreement is reached"],
            ["Reservation value", "Worst acceptable complete deal after cost, delay, and risk"],
            ["Aspiration", "Desired target; it may be much better than the minimum acceptable deal"],
          ],
        },
        {
          kind: "block",
          title: "Credibility Test",
          tone: "alert",
          paragraphs: [
            "An outside option matters only if it is feasible and preferable to accepting the proposed deal.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Distinguish clearly between reservation value (walk-away floor) and aspiration (ambitious target). Confusing the two causes avoidable deadlocks.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 2: The Zone of Possible Agreement ---
    {
      id: "w9-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Outside Options & ZOPA",
      title: "The Zone of Possible Agreement",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "ZOPA",
          paragraphs: [
            "Agreements that both parties prefer to their reservation values.",
          ],
        },
        {
          kind: "zopa-diagram",
          sellerLabel: "Seller's\nminimum",
          buyerLabel: "Buyer's\nmaximum",
          zopaLabel: "ZOPA",
        },
        {
          kind: "list",
          items: [
            "If the ranges overlap, a mutually acceptable price may exist.",
            "If they do not overlap, change the package, improve information, or walk away.",
            "Multiple issues can create agreement even when price alone does not.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "When Seller's minimum exceeds Buyer's maximum on price alone, adding non-price terms can open a positive ZOPA.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 3: Add Disagreement Payoffs to Nash Bargaining ---
    {
      id: "w9-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Outside Options & ZOPA",
      title: "Add Disagreement Payoffs to Nash Bargaining",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Total Value X, Disagreement Payoffs d₁ and d₂",
          paragraphs: [
            "Under symmetric Nash bargaining with transferable value:",
          ],
          mathLines: [
            "\\textcolor{#2563eb}{x_1 = d_1 + \\frac{X - d_1 - d_2}{2}}, \\qquad \\textcolor{#e11d48}{x_2 = d_2 + \\frac{X - d_1 - d_2}{2}}.",
          ],
          mathPosition: "after",
        },
        {
          kind: "block",
          title: "Example: X = 100, d₁ = 20, d₂ = 0",
          paragraphs: [
            "Protect HK$20M and HK$0, then split the remaining HK$80M:",
          ],
          mathLines: [
            "\\boxed{\\textcolor{#2563eb}{x_1 = 60}, \\qquad \\textcolor{#e11d48}{x_2 = 40}.}",
          ],
          mathPosition: "after",
        },
        {
          kind: "callout-line",
          text: "In Nash bargaining, disagreement payoffs define the baseline from which gains are divided.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Notice that raising d₁ by HK$20M increases Player 1's Nash share by HK$10M (half the increase) relative to (50, 50), because the net cooperative surplus shrinks from 100 to 80 before the 50–50 split.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 4: Credibility, Information, and Practical Offers ---
    {
      id: "w9-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Outside Options & ZOPA",
      title: "Credibility, Information, and Practical Offers",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Structural Leverage",
              list: {
                items: [
                  "genuine competing offer;",
                  "financing or operational runway;",
                  "alternative supplier, buyer, or channel;",
                  "real authority or deadline constraint.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Information Risk",
              tone: "alert",
              list: {
                items: [
                  "reservation values are private;",
                  "parties may appear more patient;",
                  "unsupported extreme offers can end talks;",
                  "fabricated alternatives destroy trust.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "A serious opening offer should be ambitious but connected to a plausible agreement range.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connects Class 10 bargaining directly toward Class 11 asymmetric information: private reservation values explain why real negotiations sometimes experience delay or breakdown.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 5: Nash-Product Definition ---
    {
      id: "w9-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Nash Geometry & Weights",
      title: "Supplementary: Nash-Product Definition",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Symmetric Nash Bargaining Solution",
          paragraphs: [
            "Choose the feasible allocation that maximises",
            "subject to feasibility and xᵢ ≥ dᵢ.",
          ],
          mathLines: [
            "(x_1 - d_1)(x_2 - d_2),",
          ],
        },
        {
          kind: "list",
          items: [
            "The product uses gains over disagreement, not absolute payoffs.",
            "The selected point is Pareto efficient under standard assumptions.",
            "With transferable value, the additional surplus is split equally.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The Nash product is invariant to positive affine transformations of utility, which is why maximizing gains over disagreement (x₁ − d₁)(x₂ − d₂) is axiomatically unique.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 6: Graphical Nash Bargaining ---
    {
      id: "w9-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Nash Geometry & Weights",
      title: "Supplementary: Graphical Nash Bargaining",
      isUnnumbered: true,
      blocks: [
        {
          kind: "nash-bargaining-diagram",
        },
        {
          kind: "block",
          title: "Geometric Interpretation",
          paragraphs: [
            "Move Nash-product contours outward from the disagreement point d until the highest contour is tangent to the efficient frontier.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The tangency between the concave Pareto frontier and the convex hyperbolic contour (x₁ − d₁)(x₂ − d₂) = c* geometrically locates the unique Nash bargaining solution.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 7: Weighted Nash Bargaining ---
    {
      id: "w9-app-7",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Nash Geometry & Weights",
      title: "Supplementary: Weighted Nash Bargaining",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Asymmetric Bargaining Weights",
          mathLines: [
            "\\max\\; (x_1 - d_1)^{\\alpha}(x_2 - d_2)^{1-\\alpha}, \\qquad 0 < \\alpha < 1.",
          ],
        },
        {
          kind: "list",
          items: [
            "With transferable utility, Player 1 receives fraction α of the net surplus.",
            "Player 2 receives fraction 1 − α.",
            "Bargaining weights and disagreement payoffs both affect the final allocation.",
            "The weight requires a contextual justification; it is not simply confidence or personality.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Warn students against inventing an arbitrary α to justify any outcome; α should be grounded in structural patience, institutional rules, or risk attitudes.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix 8: Unequal-Patience Rubinstein Shares ---
    {
      id: "w9-app-8",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Rubinstein & Theory",
      title: "Supplementary: Unequal-Patience Rubinstein Shares",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Player 1 Proposes First",
          paragraphs: [
            "With unit surplus and discount factors δ₁ and δ₂,",
          ],
          mathLines: [
            "\\textcolor{#2563eb}{x_1 = \\frac{1 - \\delta_2}{1 - \\delta_1\\delta_2}}, \\qquad \\textcolor{#e11d48}{x_2 = \\frac{\\delta_2(1 - \\delta_1)}{1 - \\delta_1\\delta_2}}.",
          ],
          mathPosition: "after",
        },
        {
          kind: "list",
          items: [
            "Greater responder impatience (smaller δ₂) increases the first proposer's share.",
            "Greater proposer impatience (smaller δ₁) increases the responder's share.",
            "With equal patience δ, Player 1 receives 1/(1 + δ).",
            "As both parties become very patient, the split approaches one-half each.",
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-rubinstein-patience",
          compact: true,
          caption: "Player 1's Round-1 share x₁ rises smoothly with own patience δ₁ and shifts upward whenever the responder is less patient (lower δ₂).",
        },
        {
          kind: "block",
          title: "Scope",
          tone: "alert",
          paragraphs: [
            "This formula requires the standard complete-information alternating-offer model.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connect directly to the Fintech Financing Bargain: if the startup has a 3-month runway (low δ) while the bank is very patient (high δ), the bank captures a much larger share of the surplus unless the startup secures bridge options or restructures the deal.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Appendix 9: Axiomatic Versus Strategic Foundations ---
    {
      id: "w9-app-9",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Rubinstein & Theory",
      title: "Supplementary: Axiomatic Versus Strategic Foundations",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Dimension", "Nash (Axiomatic)", "Rubinstein (Strategic)"],
          rows: [
            [
              "Core method",
              "Imposes fairness and efficiency axioms",
              "Solves subgame-perfect equilibrium",
            ],
            [
              "Role of time",
              "Static (timeless outcome)",
              "Dynamic (explicit rounds and discounting)",
            ],
            [
              "Role of alternatives",
              "Enters directly as disagreement point d",
              "Enters only if credible to walk away",
            ],
            [
              "Link between models",
              "With equal patience approaching one, Rubinstein converges to the symmetric Nash split.",
              "Different relative rates of convergence can support asymmetric bargaining weights.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This summarizes the Nash program: Rubinstein's non-cooperative alternating-offer game provides strategic micro-foundations for Nash's axiomatic solution.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 10: Business Applications ---
    {
      id: "w9-app-10",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Practice & Errors",
      title: "Supplementary: Business Applications",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Setting", "Main Sources of Surplus", "Bargaining Levers"],
          rows: [
            [
              "Mergers and acquisitions",
              "Synergy, technology, distribution",
              "Price, stock, control, approvals, break terms",
            ],
            [
              "Buyer–supplier",
              "Volume, quality, innovation, forecasting",
              "Alternatives, capacity, payment, switching cost",
            ],
            [
              "Venture financing",
              "Capital plus growth opportunity",
              "Runway, valuation, dilution, control, milestones",
            ],
            [
              "Employment",
              "Match-specific productivity",
              "Competing offer, timing, salary, role, flexibility",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Across M&A, procurement, venture financing, and executive hiring, the highest-value deals combine clear outside-option discipline with creative multi-issue packaging.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 11: Common Errors ---
    {
      id: "w9-app-11",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Practice & Errors",
      title: "Supplementary: Common Errors",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Common Error", "Better Check"],
          rows: [
            [
              "BATNA equals aspiration.",
              "Evaluate the best feasible alternative net of cost, risk, and delay.",
            ],
            [
              "Any outside option changes the result.",
              "Compare it with the continuation payoff from bargaining.",
            ],
            [
              "Slow communication proves patience.",
              "Measure the economic cost of delay.",
            ],
            [
              "A firmly stated threat is credible.",
              "Test whether the threatened action will actually be carried out.",
            ],
            [
              "The highest headline price is the best deal.",
              "Compare full terms, risk, control, timing, and implementation.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight the outside-option principle: an outside option below your equilibrium continuation payoff does not change the Rubinstein split.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 12: Shared Class 10 Key Terms Quick Reference ---
    {
      id: "w9-app-12",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 10 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Precise Meaning in Class 10"],
          rows: [
            [
              "Cooperative Surplus (X)",
              "Joint economic value created only if the negotiating parties reach an agreement.",
            ],
            [
              "Nash Bargaining Solution",
              "Static axiomatic benchmark maximizing (x₁ − d₁)^α (x₂ − d₂)^(1−α); splits net surplus 50–50 when symmetric.",
            ],
            [
              "Discount Factor (δ)",
              "Patience parameter ∈ (0, 1) capturing the economic cost of waiting one bargaining round.",
            ],
            [
              "Rubinstein Equilibrium",
              "Infinite-horizon alternating-offer SPE yielding immediate Round 1 shares (1 − δ₂)/(1 − δ₁δ₂) and δ₂(1 − δ₁)/(1 − δ₁δ₂).",
            ],
            [
              "BATNA & Disagreement Point",
              "Best feasible alternative if talks fail (d₁, d₂), establishing the floor for mutually beneficial gains.",
            ],
            [
              "ZOPA & Package Trade",
              "Overlap of reservation values (ZOPA); trading asymmetrically valued non-price terms expands total surplus X.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared quick-reference glossary aligned identically across the website Lecture Material page and Presenter Mode.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
