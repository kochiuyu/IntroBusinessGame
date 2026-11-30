import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK4_CURATED_DECK: CuratedWeekDeck = {
  weekId: 4,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w4-f01",
      kind: "beamer-frame",
      sectionTag: "Class 5 · Mixed Strategies",
      title: "Class 5: Mixed Strategies",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 5: Mixed Strategies",
          subtitle: "Strategic Randomisation, Expected Payoffs, and Indifference",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "When predictability makes you exploitable, randomisation can be rational.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 4 introduced best responses, pure-strategy Nash equilibrium, and games with no pure equilibrium. Today we enlarge the strategy set to include probability distributions over actions.",
        ],
        bilingualCue: "混合策略的核心：當可預測的純策略會被對手針對利用時，有計畫地隨機化即是理性選擇。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: Transition ---
    {
      id: "w4-f02",
      kind: "beamer-frame",
      sectionTag: "Transition",
      title: "From Class 4 to Class 5",
      revealStages: [
        { label: "Pure vs. Mixed Tools", hint: "Compare Class 4 pure strategies with Class 5 mixed strategies" },
        { label: "Guiding Question", hint: "Ask what pattern can remain stable when every predictable action is exploitable" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 4: Pure Strategies",
              list: {
                items: [
                  "Mark best responses",
                  "Find stable cells",
                  "Allow one or several equilibria",
                  "Recognise when no pure equilibrium exists",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 5: Mixed Strategies",
              list: {
                items: [
                  "Randomise over pure actions",
                  "Calculate expected payoffs",
                  "Apply indifference conditions",
                  "Interpret equilibrium frequencies",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "If every predictable action can be exploited, what pattern can remain stable?",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connect directly back to Class 4's Competitive Positioning game where best-response marks cycled without overlapping.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 3: Opening Intuition ---
    {
      id: "w4-f03",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Intuition: Rock, Paper, Scissors",
      revealStages: [
        { label: "Why Pure Actions Fail", hint: "Show why always playing any single pure action is exploitable" },
        { label: "Stable Randomisation", hint: "Reveal the 1/3 uniform mix that removes the exploitable pattern" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Why No Pure Action Is Stable",
          paragraphs: [
            "Rock is beaten by Paper, Paper is beaten by Scissors, and Scissors is beaten by Rock.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "list",
              items: [
                "Always Rock is exploitable.",
                "Always Paper is exploitable.",
                "Always Scissors is exploitable.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Stable Behaviour",
              paragraphs: [
                "Use each action with probability 1/3 so that the opponent cannot profit from predicting one action.",
              ],
              revealAtStep: 1,
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Randomisation removes the exploitable pattern.",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class used rock-paper-scissors to motivate unpredictability and expected payoff before turning to the two-by-two coffee-promotion game.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 4: Learning Outcomes ---
    {
      id: "w4-f04",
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
              "distinguish pure and mixed strategies;",
              "explain why strategic randomisation can prevent exploitation;",
              "calculate expected payoffs;",
              "apply the indifference condition;",
              "solve a two-by-two mixed-strategy Nash equilibrium;",
              "construct and interpret a defensible business application.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Walk through the progression: intuition → expected payoff → indifference algebra → real managerial application and interpretation.",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: Why Mix?
    // ==================================================

    // --- Frame 5: Opening Decision ---
    {
      id: "w4-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Mix?",
      title: "Opening Decision: Promotion Timing",
      revealStages: [
        { label: "Situation & Matrix", hint: "Present the coffee-chain promotion game without solving it yet" },
        { label: "Class Discussion Prompt", hint: "Ask whether either player can choose one day with certainty and remain stable" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "A coffee chain chooses whether to promote on Monday or Wednesday. Its rival simultaneously chooses which day to prepare a defensive campaign.",
          ],
        },
        {
          kind: "matrix",
          colHeaders: ["Rival: Prepare Mon", "Rival: Prepare Wed"],
          rowHeaders: ["Promote Mon", "Promote Wed"],
          cells: [
            [
              { row: "3", col: "3" },
              { row: "6", col: "0" },
            ],
            [
              { row: "5", col: "1" },
              { row: "3", col: "2" },
            ],
          ],
          legend: {
            rowLegend: "First payoff: coffee chain",
            colLegend: "Second payoff: rival",
          },
        },
        {
          kind: "callout-line",
          text: "Can either player choose one day with certainty and remain stable?",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Interpret one payoff unit as approximately HK$10,000 of contribution profit. Monday offers greater promotional demand, while Wednesday is cheaper and easier for the rival to defend.",
          "If the rival prepares on the correct day, it protects sales but incurs campaign cost. Preparing on the wrong day incurs cost while failing to neutralise the promotion.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 6: Payoff Foundation ---
    {
      id: "w4-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Mix?",
      title: "Why Do These Payoffs Differ?",
      blocks: [
        {
          kind: "block",
          title: "Business Assumptions",
          list: {
            items: [
              "Monday offers greater potential demand than Wednesday.",
              "A correctly prepared rival reduces the promotion's effectiveness.",
              "Preparing a defensive campaign is costly.",
              "Preparing on the wrong day wastes resources and loses customers.",
            ],
          },
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Rival predicts correctly",
              list: {
                items: [
                  { text: "Mon–Mon: ", payoffPair: { row: "3", col: "3" } },
                  { text: "Wed–Wed: ", payoffPair: { row: "3", col: "2" } },
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Rival prepares on the wrong day",
              list: {
                items: [
                  { text: "Mon–Wed: ", payoffPair: { row: "6", col: "0" } },
                  { text: "Wed–Mon: ", payoffPair: { row: "5", col: "1" } },
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Monday offers the larger opportunity, but it also attracts more defensive attention.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The main deck explains the payoff ranking. A fuller profit decomposition is available in the supplementary slides.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 7: Best Responses Cycle ---
    {
      id: "w4-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Mix?",
      title: "Best Responses Cycle",
      revealStages: [
        { label: "Unmarked Matrix", hint: "Show the promotion matrix before marking best responses" },
        { label: "Chain Best Responses", hint: "Compare blue payoffs vertically: 5 > 3 and 6 > 3" },
        { label: "Rival Best Responses", hint: "Compare red payoffs horizontally: 3 > 0 and 2 > 1" },
        { label: "Cycle & Diagnosis", hint: "Walk through all four deviations—no cell overlaps" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Prepare Mon", "Prepare Wed"],
          rowHeaders: ["Promote Mon", "Promote Wed"],
          cells: [
            [
              {
                row: "3",
                col: "3",
                colBestResponse: true,
                revealAtStep: { colBR: 2 },
              },
              {
                row: "6",
                col: "0",
                rowBestResponse: true,
                revealAtStep: { rowBR: 1 },
              },
            ],
            [
              {
                row: "5",
                col: "1",
                rowBestResponse: true,
                revealAtStep: { rowBR: 1 },
              },
              {
                row: "3",
                col: "2",
                colBestResponse: true,
                revealAtStep: { colBR: 2 },
              },
            ],
          ],
          legend: {
            rowLegend: "First payoff: coffee chain",
            colLegend: "Second payoff: rival",
          },
        },
        {
          kind: "list",
          ordered: true,
          revealAtStep: 3,
          items: [
            {
              text: "At Mon–Mon, the ",
              accent: { role: "row", value: "chain", after: " wants Wednesday." },
            },
            {
              text: "At Wed–Mon, the ",
              accent: { role: "col", value: "rival", after: " wants Wednesday." },
            },
            {
              text: "At Wed–Wed, the ",
              accent: { role: "row", value: "chain", after: " wants Monday." },
            },
            {
              text: "At Mon–Wed, the ",
              accent: { role: "col", value: "rival", after: " wants Monday." },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "No cell contains both players' best responses.",
          size: "lg",
          revealAtStep: 3,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The cycle is a diagnostic picture, not a literal time path. It shows that no deterministic action pair is mutually stable.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 8: Pure and Mixed Strategies ---
    {
      id: "w4-f08",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Mix?",
      title: "Pure and Mixed Strategies",
      revealStages: [
        { label: "Pure vs. Mixed Definitions", hint: "Contrast choosing with probability 1 against assigning probabilities summing to 1" },
        { label: "Unpredictability Requirement", hint: "Highlight why an inferable hidden rule can still be exploited" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Pure Strategy",
              paragraphs: ["Choose one action with probability 1."],
              example: "Example: always promote Monday.",
            },
          ],
          right: [
            {
              kind: "block",
              title: "Mixed Strategy",
              paragraphs: [
                "Assign probabilities to pure actions, with probabilities summing to 1.",
              ],
              example: "Example: Monday with p, Wednesday with 1 − p.",
            },
          ],
        },
        {
          kind: "block",
          title: "Important",
          tone: "alert",
          paragraphs: [
            "Randomisation must be sufficiently unpredictable to the rival. A hidden but inferable rule can still be exploited.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasize that alternating Monday–Wednesday–Monday–Wednesday is NOT a mixed strategy if the rival detects the alternation pattern.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 9: Expected Payoff ---
    {
      id: "w4-f09",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Mix?",
      title: "Expected Payoff",
      revealStages: [
        { label: "Definition & Formula", hint: "Define expected payoff as a probability-weighted average" },
        { label: "Worked Calculation", hint: "Show the numerical example E(u) = 0.4(5) + 0.6(2) = 3.2" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Definition",
          paragraphs: [
            "Expected payoff is a probability-weighted average of the payoffs from uncertain outcomes.",
          ],
        },
        {
          kind: "math",
          tex: "E(u) = \\Pr(1)u_1 + \\Pr(2)u_2 + \\cdots",
        },
        {
          kind: "block",
          title: "Simple Example",
          paragraphs: [
            "If an action gives payoff 5 with probability 0.4 and payoff 2 with probability 0.6, then",
          ],
          mathLines: ["E(u) = 0.4(5) + 0.6(2) = 3.2."],
          mathPosition: "after",
          revealAtStep: 1,
        },
        {
          kind: "footnote",
          text: "The numerical payoffs must be treated as cardinal utility values for expected-payoff calculations.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Recall Class 4's supplementary distinction: pure best responses only needed ordinal rankings, whereas expected payoffs require cardinal values whose weighted averages are meaningful.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 10: Indifference Condition ---
    {
      id: "w4-f10",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Mix?",
      title: "The Indifference Condition",
      revealStages: [
        { label: "Principle & E(R_M)", hint: "State the indifference principle and plot Rival's expected payoff for R_M" },
        { label: "Compare E(R_W)", hint: "Overlay E(R_W) to show where each pure strategy strictly dominates" },
        { label: "Indifference Crossing p*", hint: "Reveal the unique mixing probability p* = 0.25 and why indifference is required" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Core Principle",
              paragraphs: [
                "In a fully mixed equilibrium, every pure strategy used with positive probability gives the player the same expected payoff.",
              ],
            },
            {
              kind: "list",
              items: [
                {
                  text: "Find the chain's probability p by equalising the ",
                  accent: { role: "col", value: "rival's", after: " expected payoffs." },
                },
                {
                  text: "Find the rival's probability q by equalising the ",
                  accent: { role: "row", value: "chain's", after: " expected payoffs." },
                },
                {
                  text: "Your mix is determined by the ",
                  accent: { role: "strong", value: "other player's payoff entries", after: "." },
                },
              ],
            },
          ],
          right: [
            {
              kind: "tikz-diagram",
              diagramId: "mixed-indifference",
              caption: "The chain's mix p* = 0.25 equalises the rival's expected payoffs at 1.5, keeping the rival willing to mix.",
            },
          ],
        },
        {
          kind: "block",
          title: "Why?",
          tone: "alert",
          paragraphs: [
            "If one supported action gave the opponent a strictly higher expected payoff, the opponent would choose it with certainty rather than mix.",
          ],
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This is the single most counter-intuitive step for students: pause and verify everyone understands why your own p solves the rival's indifference equation.",
        ],
        bilingualCue: "無差異原則的關鍵：你的混合概率 p 是用來讓「對手」在各個純策略之間無差異，因此要用對手的報酬來列式。",
        suggestedMinutes: 5,
      },
    },

    // ==================================================
    // SECTION 2: Solve the Mixed Equilibrium
    // ==================================================

    // --- Frame 11: Step 1 Find p ---
    {
      id: "w4-f11",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Mixed Equilibrium",
      title: "Step 1: Find the Chain's Mix p",
      revealStages: [
        { label: "Setup & Rival Expected Payoffs", hint: "Write E(R_M) and E(R_W) using the rival's red payoffs" },
        { label: "Solve for p = 0.25", hint: "Set 1 + 2p = 2 − 2p to obtain p = 0.25 (25% Mon, 75% Wed)" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Let p be the probability of Promote Monday.",
          list: {
            items: [
              {
                text: "Choose p so that the ",
                accent: {
                  role: "col",
                  value: "rival",
                  after: " is indifferent between its two preparation days.",
                },
              },
            ],
          },
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Prepare Monday",
              mathLines: [
                "E(R_M) = 3p + 1(1 - p)",
                "\\phantom{E(R_M)} = 1 + 2p",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Prepare Wednesday",
              mathLines: [
                "E(R_W) = 0p + 2(1 - p)",
                "\\phantom{E(R_W)} = 2 - 2p",
              ],
            },
          ],
        },
        {
          kind: "math",
          tex: "1 + 2p = 2 - 2p \\quad\\Rightarrow\\quad \\boxed{p = 0.25}",
          caption: "The chain uses Monday 25% and Wednesday 75%.",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Point to the red (second) numbers in the matrix: column 1 has rival payoffs 3 and 1; column 2 has rival payoffs 0 and 2.",
          "Check arithmetic aloud: 4p = 1 gives p = 0.25, so 1 − p = 0.75.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 12: Step 2 Find q ---
    {
      id: "w4-f12",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Mixed Equilibrium",
      title: "Step 2: Find the Rival's Mix q",
      revealStages: [
        { label: "Setup & Chain Expected Payoffs", hint: "Write E(C_M) and E(C_W) using the chain's blue payoffs" },
        { label: "Solve for q = 0.6", hint: "Set 6 − 3q = 3 + 2q to obtain q = 0.6 (60% Mon, 40% Wed)" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Let q be the probability of Prepare Monday.",
          list: {
            items: [
              {
                text: "Choose q so that the ",
                accent: {
                  role: "row",
                  value: "chain",
                  after: " is indifferent between its two promotion days.",
                },
              },
            ],
          },
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Promote Monday",
              mathLines: [
                "E(C_M) = 3q + 6(1 - q)",
                "\\phantom{E(C_M)} = 6 - 3q",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Promote Wednesday",
              mathLines: [
                "E(C_W) = 5q + 3(1 - q)",
                "\\phantom{E(C_W)} = 3 + 2q",
              ],
            },
          ],
        },
        {
          kind: "math",
          tex: "6 - 3q = 3 + 2q \\quad\\Rightarrow\\quad \\boxed{q = 0.6}",
          caption: "The rival prepares Monday 60% and Wednesday 40%.",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Point to the blue (first) numbers in the matrix: row 1 has chain payoffs 3 and 6; row 2 has chain payoffs 5 and 3.",
          "Check arithmetic aloud: 3 = 5q gives q = 0.6, so 1 − q = 0.4.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 13: Interpret and Verify ---
    {
      id: "w4-f13",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Mixed Equilibrium",
      title: "Interpret and Verify the Equilibrium",
      revealStages: [
        { label: "Equilibrium Probabilities & Payoffs", hint: "Verify E(Chain) = 4.2 and E(Rival) = 1.5" },
        { label: "Strategic Interpretation", hint: "Explain why the chain promotes more often on Wednesday despite Monday's higher peak" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Mixed-Strategy Nash Equilibrium",
          list: {
            items: [
              {
                text: "",
                accent: {
                  role: "row",
                  value: "Chain:",
                  after: " Promote Mon with 0.25, Promote Wed with 0.75.",
                },
              },
              {
                text: "",
                accent: {
                  role: "col",
                  value: "Rival:",
                  after: " Prepare Mon with 0.6, Prepare Wed with 0.4.",
                },
              },
            ],
          },
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Chain's expected payoff",
              mathLines: ["6 - 3(0.6) = 4.2"],
              example: "Check: 3 + 2(0.6) = 4.2 as well.",
            },
          ],
          right: [
            {
              kind: "block",
              title: "Rival's expected payoff",
              mathLines: ["1 + 2(0.25) = 1.5"],
              example: "Check: 2 − 2(0.25) = 1.5 as well.",
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "mixed-br-square",
          compact: true,
          caption: "Best-response step functions intersect uniquely at (p*, q*) = (0.25, 0.60) with no pure-strategy corner crossing.",
        },
        {
          kind: "block",
          title: "Interpret Carefully",
          tone: "alert",
          paragraphs: [
            "Monday is the larger opportunity, so the rival prepares Monday more often. Anticipating this heavier defence, the chain promotes more often on Wednesday.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight the counter-intuitive business takeaway: bigger Monday traffic draws heavier Monday defense (60%), which pushes the coffee chain toward Wednesday (75%).",
          "Always substitute into BOTH expected-payoff expressions to catch algebra slips immediately.",
        ],
        bilingualCue: "週一商機較大，因此對手更常在週一佈防（60%）；預見這一點後，連鎖咖啡反而更常選擇在週三促銷（75%）。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 14: Reliable Workflow ---
    {
      id: "w4-f14",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Mixed Equilibrium",
      title: "A Reliable Mixed-Strategy Workflow",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Mark pure best responses and confirm that no pure equilibrium exists.",
            "Define p, 1 − p, q, and 1 − q in words.",
            {
              text: "Use the ",
              accent: { role: "col", value: "column player's payoffs", after: " to solve p." },
            },
            {
              text: "Use the ",
              accent: { role: "row", value: "row player's payoffs", after: " to solve q." },
            },
            "Check that probabilities lie between 0 and 1 and sum to 1.",
            "Substitute back to verify indifference and calculate expected payoffs.",
          ],
        },
        {
          kind: "block",
          title: "Common Error",
          tone: "alert",
          paragraphs: [
            "Do not assume 50–50, and do not use your own payoffs to calculate your own probability.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Remind students that writing down the verbal definitions of p and q first eliminates 90% of sign and swap mistakes under exam pressure.",
        ],
        suggestedMinutes: 3,
      },
    },

    // ==================================================
    // SECTION 3: Apply the Method
    // ==================================================

    // --- Frame 15: Application 1 ---
    {
      id: "w4-f15",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Apply the Method",
      title: "Application 1: Design a Promotion or Positioning Game",
      blocks: [
        {
          kind: "block",
          title: "Group Task",
          paragraphs: [
            "Create a real two-firm case in which one player wants to avoid or surprise the rival, while the rival wants to anticipate or neutralise the move.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Possible strategic dimensions",
              list: {
                items: [
                  "Promotion day or channel",
                  "Customer segment",
                  "Product-launch timing",
                  "Location or offer type",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Required analysis",
              list: {
                items: [
                  "Defend the payoff matrix.",
                  "Show best-response cycling.",
                  "Solve p and q.",
                  "Interpret the expected payoffs.",
                ],
              },
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Actual class examples included food-delivery coupons, sports-brand customer segments, smartphone promotions, and supermarket discount timing.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 16: Application 2 ---
    {
      id: "w4-f16",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Apply the Method",
      title: "Application 2: Inspection and Deterrence",
      revealStages: [
        { label: "Inspection Structure", hint: "Outline why neither 100% auditing nor 0% auditing is stable" },
        { label: "Discussion Question", hint: "Ask whose payoffs determine the audit probability vs. compliance probability" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Illustrative Structure",
          paragraphs: [
            "An inspector chooses Audit or Do Not Audit; an organisation chooses Comply or Violate.",
          ],
        },
        {
          kind: "list",
          items: [
            "Auditing every case is costly.",
            "Never auditing may encourage violation.",
            "A random audit probability can create deterrence while controlling inspection cost.",
            "The probability depends on audit cost, penalties, detection, and the benefits of violation.",
          ],
        },
        {
          kind: "block",
          title: "Discussion Question",
          tone: "alert",
          paragraphs: [
            "Whose payoffs determine the audit probability, and whose payoffs determine the compliance probability?",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class connected this logic to homework checks, ticket inspection, security patrols, quality control, and auditing.",
          "Guide students to the cross-player insight: the organisation's violation gains and fines determine the inspector's audit probability; the inspector's audit cost and catch value determine the organisation's compliance probability.",
        ],
        suggestedMinutes: 8,
      },
    },

    // --- Frame 17: Managerial Interpretation ---
    {
      id: "w4-f17",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Apply the Method",
      title: "Managerial Interpretation: When Is Randomisation Useful?",
      revealStages: [
        { label: "Benefits vs. Costs", hint: "Weigh strategic surprise against operational and customer friction" },
        { label: "Diagnostic Caution", hint: "Warn that observed variation alone does not prove strategic mixing" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Potential Benefit",
              list: {
                items: [
                  "Reduce competitor pre-emption",
                  "Preserve surprise or deterrence",
                  "Test demand across times or segments",
                  "Prevent exploitation of a fixed pattern",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Potential Cost",
              tone: "alert",
              list: {
                items: [
                  "Operational complexity",
                  "Customer confusion",
                  "Information leakage",
                  "Legal or platform constraints",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Variation alone does not prove mixing: prices may also change with demand, inventory, or new information.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Encourage managers to distinguish deliberate strategic randomisation from reactive pricing driven by inventory shocks, seasonal demand, or new competitor data.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 18: Checklist ---
    {
      id: "w4-f18",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Apply the Method",
      title: "Checklist for a Strong Business Application",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Build the Model",
              list: {
                items: [
                  "Real players and feasible actions",
                  "Payoffs grounded in demand, cost, or market position",
                  "No pure equilibrium established",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Solve and Interpret",
              list: {
                items: [
                  "Variables defined clearly",
                  "Correct cross-player equations",
                  "Probabilities verified by substitution",
                  "Implementation risk identified",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Take the Payoffs One Step Further",
          tone: "alert",
          paragraphs: [
            "Explain where the numbers come from using customer demand, profit margins, costs, or another simple economic model.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Remind groups that because mixed strategies rely on cardinal payoffs, grounding the numbers in demand, margins, and costs matters even more than in pure-strategy games.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 19: Optional Extension ---
    {
      id: "w4-f19",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Apply the Method",
      title: "Optional Extension: The BOGO Promotion Game",
      blocks: [
        {
          kind: "block",
          title: "Save for the Start of Next Class",
          paragraphs: [
            "Two coffee chains choose between a Monday and Friday buy-one-get-one-free promotion. One chain wants to promote when the rival is unprepared; the rival wants to anticipate and match it.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Construct a defendable two-by-two payoff matrix.",
            "Use a simple demand or profit calculation to justify the numbers.",
            "Mark best responses and confirm whether mixing is required.",
            "Define and solve both equilibrium probabilities.",
            "Verify expected payoffs and state one implementation risk.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The transcript explicitly saved this activity for the beginning of the next class and asked students to provide a deeper economic basis for the payoff numbers.",
        ],
        suggestedMinutes: 6,
      },
    },

    // ==================================================
    // SECTION 4: Consolidate
    // ==================================================

    // --- Frame 20: Main Takeaways ---
    {
      id: "w4-f20",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Class 5: Main Takeaways",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "A mixed strategy is a probability distribution over pure strategies.",
            "Mixing is relevant when deterministic behaviour is unstable or exploitable.",
            "Expected payoff is a probability-weighted average.",
            "Supported strategies must give equal maximum expected payoffs.",
            "Your probability is found by making the other player indifferent.",
            "Equilibrium probabilities need not be equal or 50–50.",
            "Business value depends on payoff foundations and implementation feasibility.",
          ],
        },
        {
          kind: "callout-line",
          text: "Check pure actions. Define probabilities. Equalise the opponent. Verify. Interpret.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close the core lesson with the five-step mantra: Check pure actions → Define probabilities → Equalise the opponent → Verify → Interpret.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 21: Exit Ticket ---
    {
      id: "w4-f21",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "Why is your equilibrium probability calculated using the other player's payoffs? Why must the other player be indifferent?",
          ],
        },
        {
          kind: "block",
          title: "Before Class 6",
          paragraphs: [
            "Complete the pre-reading on commitment. Come ready to ask:",
          ],
          callout: "How can an observable, difficult-to-reverse action change a rival's response?",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Collect exit tickets and preview Class 6: moving from managing unpredictability (mixed strategies) to harnessing deliberate, visible irreversibility (commitment).",
        ],
        suggestedMinutes: 4,
      },
    },
  ],

  // ==================================================
  // OPTIONAL SUPPLEMENTARY SLIDES (Shared Website + Slides Appendix)
  // Excluded from main 21-slide count
  // ==================================================
  appendixSlides: [
    // --- Appendix S1 (Unnumbered Separator) ---
    {
      id: "w4-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Expected-payoff proofs, payoff derivation, general 2×2 formulas, verification, and common errors",
          note: "These slides are not part of the main Class 5 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The main Class 5 lesson ends here. Everything after this separator is optional supplementary material.",
          "The following slides verify Rock–Paper–Scissors expected payoffs, unpack the coffee-promotion payoff derivation, state the general 2×2 indifference equations, provide a full verification checklist, and review common errors.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix S2 (Beamer Appendix 1) ---
    {
      id: "w4-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Expected Payoff",
      title: "Rock–Paper–Scissors Expected Payoff",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Opponent Mixes Equally",
          paragraphs: [
            "Against probabilities (1/3, 1/3, 1/3), choosing Rock gives",
          ],
          mathLines: [
            "\\frac{1}{3}(0) + \\frac{1}{3}(-1) + \\frac{1}{3}(1) = 0.",
          ],
          mathPosition: "after",
        },
        {
          kind: "list",
          items: [
            "Paper also gives expected payoff 0.",
            "Scissors also gives expected payoff 0.",
            "Every pure action is a best response, so the player is willing to mix.",
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-rps-cycle",
          compact: true,
          caption: "Because pure best responses cycle endlessly, symmetry pins the unique mixed equilibrium at (1/3, 1/3, 1/3) with expected payoff 0.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Because Rock, Paper, and Scissors all yield 0 against (1/3, 1/3, 1/3), any probability distribution over them also yields 0—including (1/3, 1/3, 1/3) itself.",
        ],
        suggestedMinutes: 2,
      },
    },

    // --- Appendix S3 (Beamer Appendix 2) ---
    {
      id: "w4-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Construction",
      title: "Deriving the Promotion Payoffs",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Illustrative Logic",
          callout: "Payoff = customer contribution − promotion or defence cost",
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Rival predicts correctly",
              list: {
                items: [
                  {
                    text: "Mon–Mon, ",
                    payoffPair: {
                      row: "3",
                      col: "3",
                      after: ": high demand, but the defence limits the promotion.",
                    },
                  },
                  {
                    text: "Wed–Wed, ",
                    payoffPair: {
                      row: "3",
                      col: "2",
                      after: ": the defence works, but protects a smaller opportunity.",
                    },
                  },
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Rival prepares on the wrong day",
              list: {
                items: [
                  {
                    text: "Mon–Wed, ",
                    payoffPair: {
                      row: "6",
                      col: "0",
                      after: ": the chain captures the larger Monday opportunity.",
                    },
                  },
                  {
                    text: "Wed–Mon, ",
                    payoffPair: {
                      row: "5",
                      col: "1",
                      after: ": the chain gains, but Wednesday demand is lower.",
                    },
                  },
                ],
              },
            },
          ],
        },
        {
          kind: "footnote",
          text: "The values are illustrative; their ranking should follow from demand, margins, customer movement, and preparation costs.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connects each cell of the promotion matrix directly to customer contribution minus promotion or defence cost.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S4 (Beamer Appendix 3) ---
    {
      id: "w4-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · General 2×2 Formula",
      title: "General Two-by-Two Setup",
      isUnnumbered: true,
      revealStages: [
        { label: "Symbolic 2×2 Matrix", hint: "Show the general payoff letters (a,e), (b,f), (c,g), (d,h)" },
        { label: "Cross-Player Indifference Equations", hint: "Reveal the general equations for p and q" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Column: Left", "Column: Right"],
          rowHeaders: ["Row: Up", "Row: Down"],
          cells: [
            [
              { row: "a", col: "e" },
              { row: "b", col: "f" },
            ],
            [
              { row: "c", col: "g" },
              { row: "d", col: "h" },
            ],
          ],
          compact: true,
        },
        {
          kind: "list",
          revealAtStep: 1,
          items: [
            "Row plays Up with p; Column plays Left with q.",
            {
              text: "Find p from Column's indifference:",
              math: "pe + (1 - p)g = pf + (1 - p)h.",
            },
            {
              text: "Find q from Row's indifference:",
              math: "qa + (1 - q)b = qc + (1 - q)d.",
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Encourage students to understand the indifference logic rather than memorise a solved fraction formula, so they never misplace a letter.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S5 (Beamer Appendix 4) ---
    {
      id: "w4-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Equilibrium Verification",
      title: "Full Verification Checklist",
      isUnnumbered: true,
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Confirm that 0 ≤ p, q ≤ 1.",
            "Confirm that each player's probabilities sum to 1.",
            "Supported strategies give equal expected payoffs.",
            "Supported strategies achieve the maximum expected payoff.",
            "Unsupported strategies give no higher expected payoff.",
          ],
        },
        {
          kind: "block",
          title: "Warning",
          tone: "alert",
          paragraphs: [
            "Algebra can produce a number even when the assumed support is wrong.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "In 3×3 or larger games, solving indifference for two actions can yield valid probabilities between 0 and 1 even though an excluded third action delivers a strictly higher payoff. Step 5 catches that error.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S6 (Beamer Appendix 5) ---
    {
      id: "w4-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Common Errors",
      title: "Common Errors",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Common Error", "Correction"],
          rows: [
            [
              "Assume mixed strategy means 50–50.",
              "Solve the indifference equations.",
            ],
            [
              "Use your own payoffs to find your probability.",
              "Your mix makes the other player indifferent.",
            ],
            [
              "Mix despite a strictly better action.",
              "Only best responses receive positive probability.",
            ],
            [
              "Call the opponent “paralysed.”",
              "The opponent is indifferent, not inactive.",
            ],
            [
              "Treat changing prices as proof of mixing.",
              "Separate strategic randomisation from demand-based change.",
            ],
            [
              "Accept arbitrary payoff numbers.",
              "Ground them in demand, cost, margin, or market position.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Review these six traps before exams and group presentations—especially mixing up whose payoffs determine p versus q.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S7 (Shared Key Terms Quick Reference) ---
    {
      id: "w4-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 5 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Plain-English Meaning"],
          rows: [
            [
              "Pure vs. mixed strategy",
              "A pure strategy chooses one action with probability 1; a mixed strategy assigns probabilities summing to 1 across pure actions.",
            ],
            [
              "Expected payoff",
              "The probability-weighted average of payoffs across uncertain outcomes, requiring cardinal payoff values.",
            ],
            [
              "Indifference condition",
              "In a mixed equilibrium, every pure action played with positive probability must yield the same maximum expected payoff.",
            ],
            [
              "Cross-player calculation",
              "Row's probability p is solved by equalising Column's expected payoffs; Column's probability q is solved by equalising Row's expected payoffs.",
            ],
            [
              "Support verification",
              "Checking that 0 ≤ p, q ≤ 1, supported actions achieve equal maximum expected payoff, and no unsupported action pays strictly more.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Revision Tip",
          paragraphs: [
            "Never guess 50–50: write down the opponent's expected payoffs, equate them, solve, and substitute back into both sides to verify.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared quick-reference slide appearing identically at the end of both the website notes and the Presenter Mode Appendix.",
          "Useful as a 2-minute recap before moving to Class 6's commitment and strategic moves.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
