import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK5_CURATED_DECK: CuratedWeekDeck = {
  weekId: 5,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w5-f01",
      kind: "beamer-frame",
      sectionTag: "Class 6 · Commitment Strategies",
      title: "Class 6: Commitment and Strategic Moves",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 6: Commitment and Strategic Moves",
          subtitle: "Credibility, Irreversibility, and Changing Future Incentives",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "A commitment is powerful only when it changes what will be rational later.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 5 preserved flexibility through randomisation. Class 6 studies the opposite strategic move: deliberately restricting future flexibility to change another player's response.",
        ],
        bilingualCue: "戰略承諾的核心：唯有當行動真正改變了未來的理性選擇時，承諾才具備威懾或改變局勢的力量。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: Transition ---
    {
      id: "w5-f02",
      kind: "beamer-frame",
      sectionTag: "Transition",
      title: "From Class 5 to Class 6",
      revealStages: [
        { label: "Preserve vs. Restrict Flexibility", hint: "Contrast Class 5 randomisation with Class 6 strategic commitment" },
        { label: "Core Shift", hint: "Highlight that today's earlier action reshapes the future game" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 5: Preserve Flexibility",
              list: {
                items: [
                  "Randomise over actions",
                  "Avoid predictable patterns",
                  "Keep the rival indifferent",
                  "Reduce exploitation",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 6: Restrict Flexibility",
              list: {
                items: [
                  "Act before the rival",
                  "Make reversal costly",
                  "Change future incentives",
                  "Influence the rival's response",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Today, an action taken now changes how the future game is played.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Contrast the two levers: in Class 5 flexibility prevented exploitation; in Class 6 visibly binding yourself reshapes how the rival behaves.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 3: Opening Decision ---
    {
      id: "w5-f03",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Decision: Can a Threat Deter Entry?",
      revealStages: [
        { label: "Situation & Baseline Tree", hint: "Show the sequential entry game before evaluating the verbal threat" },
        { label: "Class Discussion Prompt", hint: "Ask whether saying 'I will fight' changes the outcome" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "An entrant chooses Enter or Stay out. After entry, the incumbent chooses Fight or Accommodate.",
          ],
        },
        {
          kind: "game-tree",
          root: {
            kind: "decision",
            player: "p1",
            symbol: "E",
            label: "Entrant",
            branches: [
              {
                actionLabel: "Enter",
                child: {
                  kind: "decision",
                  player: "p2",
                  symbol: "I",
                  label: "Incumbent",
                  branches: [
                    {
                      actionLabel: "Fight",
                      child: { kind: "terminal", p1: "1", p2: "1" },
                    },
                    {
                      actionLabel: "Accommodate",
                      child: { kind: "terminal", p1: "4", p2: "3" },
                    },
                  ],
                },
              },
              {
                actionLabel: "Stay out",
                child: { kind: "terminal", p1: "2", p2: "5" },
              },
            ],
          },
          legend: {
            p1Legend: "First payoff: entrant",
            p2Legend: "Second payoff: incumbent",
          },
        },
        {
          kind: "callout-line",
          text: "Does saying “I will fight” change the outcome?",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Backward induction gives Enter followed by Accommodate. A verbal threat does not alter the tree.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 4: Learning Outcomes ---
    {
      id: "w5-f04",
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
              "distinguish commitment from cheap talk or ordinary expenditure;",
              "test whether a threat or promise is credible;",
              "explain why observability and reversibility matter;",
              "distinguish sunk cost from a change in future incentives;",
              "solve a game before and after commitment;",
              "recommend commitment only when its benefit exceeds its cost.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight outcome 6: deterrence is only valuable when the net benefit after commitment cost beats the baseline outcome and flexible alternatives.",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: Core Concepts
    // ==================================================

    // --- Frame 5: What Is Strategic Commitment? ---
    {
      id: "w5-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Core Concepts",
      title: "What Is Strategic Commitment?",
      revealStages: [
        { label: "Definition & Four Pillars", hint: "Introduce the four defining elements of strategic commitment" },
        { label: "Commitment vs. Cheap Talk", hint: "Reveal the contrast between changing the game and wishful rhetoric" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Definition",
          paragraphs: [
            "A strategic commitment is an observable earlier action that changes a player's future incentives or feasible choices and therefore changes how others respond.",
          ],
        },
        {
          kind: "list",
          items: [
            "It occurs before the rival's relevant response.",
            "The rival can observe or reliably infer it.",
            "Reversal is sufficiently costly or constrained.",
            "It changes future payoffs, information, constraints, or actions.",
          ],
        },
        {
          kind: "callout-line",
          text: "Commitment changes the game; cheap talk describes the game you wish existed.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Pause on all four elements: prior timing, observability, costly reversal, and actual change in continuation incentives or options.",
        ],
        bilingualCue: "承諾改變了博弈結構；空談只是描述你一廂情願期待的博弈。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 6: Credibility ---
    {
      id: "w5-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Core Concepts",
      title: "Credibility: Test the Future Decision",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Credible",
              paragraphs: [
                "The promised or threatened action will be optimal, or unavoidable, when the future decision point is reached.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Not Credible",
              tone: "alert",
              paragraphs: [
                "The player will prefer to abandon the announcement after the other side has acted.",
              ],
            },
          ],
        },
        {
          kind: "list",
          items: [
            "Test the action at the future node.",
            "Use backward induction, not confidence or rhetoric.",
            "Threats and promises face the same time-consistency problem.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasize symmetry: both threats ('I will fight if you enter') and promises ('I will reward you after you invest') must be tested at the future decision node.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 7: Costly Signal or Strategic Commitment? ---
    {
      id: "w5-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Core Concepts",
      title: "Costly Signal or Strategic Commitment?",
      revealStages: [
        { label: "Compare Mechanisms", hint: "Contrast changing beliefs (signal) with changing the continuation game (commitment)" },
        { label: "Key Distinction", hint: "Highlight why spending alone does not guarantee future rationality" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Costly Signal",
              paragraphs: [
                "Changes what others believe about your type, resources, or willingness.",
              ],
              example: "Example: visible spending may signal determination.",
            },
          ],
          right: [
            {
              kind: "block",
              title: "Commitment Device",
              paragraphs: [
                "Changes future payoffs, constraints, information, or available actions.",
              ],
              example: "Example: a contract adds a future penalty.",
            },
          ],
        },
        {
          kind: "block",
          title: "Key Distinction",
          tone: "alert",
          paragraphs: [
            "Cost can communicate seriousness, but spending alone does not necessarily make a future action rational.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class discussed visible costly actions as signals. Keep the distinction clear: signalling changes beliefs; commitment changes the continuation game. One action may do both.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 8: Sunk Costs ---
    {
      id: "w5-f08",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Core Concepts",
      title: "Sunk Costs: Important but Often Misunderstood",
      blocks: [
        {
          kind: "block",
          title: "Sunk Cost",
          paragraphs: [
            "A cost already incurred and unrecoverable at the time of a later decision.",
          ],
        },
        {
          kind: "block",
          title: "Decision Rule",
          tone: "alert",
          paragraphs: [
            "Ignore a common past cost when choosing later. Ask whether the earlier action changed future revenues, costs, constraints, information, or options.",
          ],
        },
        {
          kind: "list",
          items: [
            "“We spent too much to stop” can be a sunk-cost fallacy.",
            "A factory matters if it changes capacity or marginal cost.",
            "A contract matters if withdrawal triggers a future penalty.",
            "The mechanism is the changed continuation game, not the historical expense.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Point to the supplementary proof showing how a pure common sunk cost K cancels out of u_I(F) − u_I(A).",
        ],
        bilingualCue: "沉沒成本不該左右未來的邊際決策；早期投入唯有在改變未來邊際成本、產能或違約罰金時才構成承諾。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 9: Four Commitment Devices ---
    {
      id: "w5-f09",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Core Concepts",
      title: "Four Commitment Devices",
      blocks: [
        {
          kind: "table",
          headers: ["Device", "How It Changes the Game", "Illustration"],
          rows: [
            [
              "Capacity",
              "Changes future capability or marginal cost",
              "Factory, computing power",
            ],
            [
              "Contract",
              "Adds future rewards, duties, or penalties",
              "Supply agreement, guarantee",
            ],
            [
              "Delegation",
              "Transfers control or removes discretion",
              "Pricing mandate, automatic trigger",
            ],
            [
              "Architecture",
              "Makes reversal or incompatibility costly",
              "Dedicated system, smart contract",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "The best device is the least costly reliable change to the future game.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Walk through one quick real example of each device—notice that delegation and system architecture often achieve credibility far more cheaply than building excess physical capacity.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 10: How to Analyse a Commitment ---
    {
      id: "w5-f10",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Core Concepts",
      title: "How to Analyse a Commitment",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            {
              text: "Solve the game ",
              accent: { role: "strong", value: "without", after: " commitment." },
            },
            "Specify the earlier commitment and its cost.",
            "State what future payoff, constraint, information, or action changes.",
            "Confirm that the relevant player observes the change.",
            "Solve the altered game by backward induction.",
            "Compare net payoffs with commitment, without commitment, and under alternatives.",
          ],
        },
        {
          kind: "block",
          title: "Important",
          tone: "alert",
          paragraphs: [
            "A commitment can be credible but still unprofitable.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Steps 1–6 provide the exact rubric for grading any commitment case analysis.",
        ],
        suggestedMinutes: 3,
      },
    },

    // ==================================================
    // SECTION 2: Before and After Commitment
    // ==================================================

    // --- Frame 11: Without Commitment ---
    {
      id: "w5-f11",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Before and After Commitment",
      title: "Without Commitment: Entry Is Accommodated",
      revealStages: [
        { label: "Baseline Tree", hint: "Show the entry tree before applying backward induction" },
        { label: "Step 1: Incumbent Accommodates", hint: "Incumbent compares 3 vs. 1 and chooses Accommodate" },
        { label: "Step 2: Entrant Enters", hint: "Entrant compares 4 vs. 2 and chooses Enter → (4, 3)" },
      ],
      blocks: [
        {
          kind: "game-tree",
          root: {
            kind: "decision",
            player: "p1",
            symbol: "E",
            label: "Entrant",
            branches: [
              {
                actionLabel: "Enter",
                highlight: "equilibrium",
                revealHighlightAtStep: 2,
                child: {
                  kind: "decision",
                  player: "p2",
                  symbol: "I",
                  label: "Incumbent",
                  branches: [
                    {
                      actionLabel: "Fight",
                      child: { kind: "terminal", p1: "1", p2: "1" },
                    },
                    {
                      actionLabel: "Accommodate",
                      highlight: "equilibrium",
                      revealHighlightAtStep: 1,
                      child: {
                        kind: "terminal",
                        p1: "4",
                        p2: "3",
                        highlight: "equilibrium",
                        revealHighlightAtStep: 2,
                      },
                    },
                  ],
                },
              },
              {
                actionLabel: "Stay out",
                child: { kind: "terminal", p1: "2", p2: "5" },
              },
            ],
          },
          legend: {
            p1Legend: "First payoff: entrant",
            p2Legend: "Second payoff: incumbent",
          },
        },
        {
          kind: "list",
          items: [
            {
              text: "The ",
              accent: { role: "col", value: "incumbent", after: " accommodates because 3 > 1." },
              revealAtStep: 1,
            },
            {
              text: "The ",
              accent: { role: "row", value: "entrant", after: " therefore enters because 4 > 2." },
              revealAtStep: 2,
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Predicted path: Enter, then Accommodate.",
          size: "lg",
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Baseline benchmark: incumbent ends up with payoff 3 under accommodation.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 12: With Commitment ---
    {
      id: "w5-f12",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Before and After Commitment",
      title: "With Commitment: Future Incentives Change",
      revealStages: [
        { label: "Contract & Altered Tree", hint: "Show the new payoffs net of commitment cost 1" },
        { label: "Step 1: Incumbent Fights", hint: "After entry, Incumbent now prefers Fight (4 > 2)" },
        { label: "Step 2: Entrant Stays Out", hint: "Anticipating Fight, Entrant chooses Stay out (2 > 0) → (2, 4)" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Illustrative Commitment",
          paragraphs: [
            "The incumbent pays 1 for a visible supply contract. The contract expands capacity, raises the return from fighting, and reduces the value of accommodating entry.",
          ],
        },
        {
          kind: "game-tree",
          root: {
            kind: "decision",
            player: "p1",
            symbol: "E",
            label: "Entrant",
            branches: [
              {
                actionLabel: "Enter",
                child: {
                  kind: "decision",
                  player: "p2",
                  symbol: "I",
                  label: "Incumbent",
                  branches: [
                    {
                      actionLabel: "Fight",
                      highlight: "equilibrium",
                      revealHighlightAtStep: 1,
                      child: { kind: "terminal", p1: "0", p2: "4" },
                    },
                    {
                      actionLabel: "Accommodate",
                      child: { kind: "terminal", p1: "4", p2: "2" },
                    },
                  ],
                },
              },
              {
                actionLabel: "Stay out",
                highlight: "equilibrium",
                revealHighlightAtStep: 2,
                child: {
                  kind: "terminal",
                  p1: "2",
                  p2: "4",
                  highlight: "equilibrium",
                  revealHighlightAtStep: 2,
                },
              },
            ],
          },
          legend: {
            p1Legend: "First payoff: entrant",
            p2Legend: "Second payoff: incumbent",
          },
        },
        {
          kind: "list",
          items: [
            {
              text: "After entry, the incumbent now fights because ",
              accent: { role: "col", value: "4 > 2", after: "." },
              revealAtStep: 1,
            },
            {
              text: "Anticipating Fight, the entrant stays out because ",
              accent: { role: "row", value: "2 > 0", after: "." },
              revealAtStep: 2,
            },
          ],
        },
        {
          kind: "footnote",
          text: "The displayed incumbent payoffs are net of the commitment cost of 1.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Notice that the threat to Fight is now credible—even though in equilibrium Fight is never actually executed because the entrant stays out.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 13: The Complete Game (6-leaf 3-level backward-induction tree) ---
    {
      id: "w5-f13",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Before and After Commitment",
      title: "The Complete Game: Should the Incumbent Commit?",
      revealStages: [
        { label: "Full Multi-Stage Tree", hint: "Show both Commit and Do not commit subgames before solving" },
        { label: "Step 1: Post-Entry Nodes", hint: "Solve both final Incumbent nodes: Fight (4 > 2) vs. Accommodate (3 > 1)" },
        { label: "Step 2: Entrant Nodes", hint: "Solve both Entrant nodes: Stay out (2 > 0) under Commit; Enter (4 > 2) without" },
        { label: "Step 3: Root Choice (4 > 3)", hint: "Incumbent compares 4 vs. 3 and chooses Commit → (2, 4)" },
      ],
      blocks: [
        {
          kind: "game-tree",
          root: {
            kind: "decision",
            player: "p2",
            symbol: "I",
            label: "Incumbent",
            branches: [
              {
                actionLabel: "Commit",
                highlight: "equilibrium",
                revealHighlightAtStep: 3,
                child: {
                  kind: "decision",
                  player: "p1",
                  symbol: "E",
                  label: "Entrant",
                  branches: [
                    {
                      actionLabel: "Enter",
                      child: {
                        kind: "decision",
                        player: "p2",
                        symbol: "I",
                        label: "Incumbent",
                        branches: [
                          {
                            actionLabel: "Fight",
                            highlight: "equilibrium",
                            revealHighlightAtStep: 1,
                            child: { kind: "terminal", p1: "0", p2: "4" },
                          },
                          {
                            actionLabel: "Accommodate",
                            child: { kind: "terminal", p1: "4", p2: "2" },
                          },
                        ],
                      },
                    },
                    {
                      actionLabel: "Stay out",
                      highlight: "equilibrium",
                      revealHighlightAtStep: 2,
                      child: {
                        kind: "terminal",
                        p1: "2",
                        p2: "4",
                        highlight: "equilibrium",
                        revealHighlightAtStep: 3,
                      },
                    },
                  ],
                },
              },
              {
                actionLabel: "Do not commit",
                child: {
                  kind: "decision",
                  player: "p1",
                  symbol: "E",
                  label: "Entrant",
                  branches: [
                    {
                      actionLabel: "Enter",
                      highlight: "equilibrium",
                      revealHighlightAtStep: 2,
                      child: {
                        kind: "decision",
                        player: "p2",
                        symbol: "I",
                        label: "Incumbent",
                        branches: [
                          {
                            actionLabel: "Fight",
                            child: { kind: "terminal", p1: "1", p2: "1" },
                          },
                          {
                            actionLabel: "Accommodate",
                            highlight: "equilibrium",
                            revealHighlightAtStep: 1,
                            child: { kind: "terminal", p1: "4", p2: "3" },
                          },
                        ],
                      },
                    },
                    {
                      actionLabel: "Stay out",
                      child: { kind: "terminal", p1: "2", p2: "5" },
                    },
                  ],
                },
              },
            ],
          },
          legend: {
            p1Legend: "First payoff: entrant",
            p2Legend: "Second payoff: incumbent",
          },
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Commit branch",
              revealAtStep: 2,
              list: {
                items: [
                  "Fight is credible, so the entrant stays out.",
                  {
                    text: "Incumbent payoff: ",
                    accent: { role: "col", value: "4", after: ", net of cost." },
                  },
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Do-not-commit branch",
              revealAtStep: 2,
              list: {
                items: [
                  "The incumbent accommodates, so the entrant enters.",
                  {
                    text: "Incumbent payoff: ",
                    accent: { role: "col", value: "3", after: "." },
                  },
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Because 4 > 3, the incumbent commits.",
          size: "lg",
          revealAtStep: 3,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Solve every continuation node first. Under Commit, Fight is optimal after entry, so the entrant stays out. Under Do Not Commit, Accommodate is optimal, so the entrant enters.",
          "Return to the initial incumbent node only after solving both subgames. The incumbent compares 4 from Commit with 3 from Do Not Commit and therefore commits.",
          "The green branches identify optimal actions at the relevant decision nodes. This includes the Enter–Accommodate continuation in the Do-not-commit subgame, even though the incumbent chooses Commit in the complete game.",
        ],
        bilingualCue: "完整向後歸納：先解左右兩個子博弈，再回到起點比較淨收益（承諾得 4 > 不承諾得 3），故現有企業選擇承諾。",
        suggestedMinutes: 6,
      },
    },

    // --- Frame 14: Commitment Quality Checklist ---
    {
      id: "w5-f14",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Before and After Commitment",
      title: "Commitment Quality Checklist",
      blocks: [
        {
          kind: "list",
          items: [
            { lead: "Prior:", text: "Is the move made before the relevant response?" },
            { lead: "Observable:", text: "Can the other player verify it?" },
            { lead: "Difficult to reverse:", text: "Is withdrawal costly or constrained?" },
            { lead: "Payoff relevant:", text: "Does it change future incentives or actions?" },
            { lead: "Hard to imitate:", text: "Can the rival copy or bypass it quickly?" },
            { lead: "Proportionate:", text: "Does the strategic benefit exceed the cost?" },
            { lead: "Robust:", text: "Does the conclusion survive reasonable assumption changes?" },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Use these seven checks to stress-test any proposed real-world commitment before recommending it to executives.",
        ],
        suggestedMinutes: 3,
      },
    },

    // ==================================================
    // SECTION 3: Applications
    // ==================================================

    // --- Frame 15: Application 1 ---
    {
      id: "w5-f15",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application 1: Capacity or Supplier Commitment",
      blocks: [
        {
          kind: "block",
          title: "Group Task",
          paragraphs: [
            "Select a real firm considering early capacity, dedicated infrastructure, supplier exclusivity, or another observable commitment.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Build the story",
              list: {
                items: [
                  "What is the baseline game?",
                  "What is the commitment action?",
                  "What later payoff or option changes?",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Test the recommendation",
              list: {
                items: [
                  "Can the rival observe and imitate it?",
                  "How does the rival respond?",
                  "Is the benefit greater than the cost?",
                ],
              },
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Actual student cases included AI chips, beauty-product technology, semiconductor fabrication, food delivery, and logistics networks.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 16: Application 2 ---
    {
      id: "w5-f16",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application 2: When a Contract Backfires",
      revealStages: [
        { label: "Problem, Benefits & Costs", hint: "Weigh securing scarce resources against lock-in and moral hazard" },
        { label: "Key Warning", hint: "Highlight that a contract can work as written yet create the wrong incentives" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Illustrative Problem",
          paragraphs: [
            "A platform signs a long-term content or technology contract. The contract creates credibility, but it may also reduce quality incentives or lock the firm into an unattractive relationship.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Possible Benefit",
              list: {
                items: [
                  "Secures scarce content or technology",
                  "Aligns investment incentives",
                  "Limits future withdrawal",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Possible Cost",
              tone: "alert",
              list: {
                items: [
                  "Supplier reduces effort or quality",
                  "Buyer loses bargaining flexibility",
                  "Technology or demand changes",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "A commitment can work exactly as written and still create the wrong incentives.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class discussed long-term platform-producer and high-tech supplier contracts, including the risk of moral hazard after commitment.",
        ],
        suggestedMinutes: 6,
      },
    },

    // --- Frame 17: Commitment Versus Flexibility ---
    {
      id: "w5-f17",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Commitment Versus Flexibility",
      blocks: [
        {
          kind: "table",
          headers: [
            "Commitment Is More Valuable When...",
            "Flexibility Is More Valuable When...",
          ],
          rows: [
            [
              "rival response is sensitive to future incentives;",
              "demand, technology, or regulation is uncertain;",
            ],
            [
              "scarce resources can be secured early;",
              "assets can become obsolete quickly;",
            ],
            [
              "reversal would destroy credibility;",
              "staged learning is valuable;",
            ],
            [
              "the rival cannot imitate easily;",
              "the rival can copy or bypass cheaply.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Core Trade-off",
          paragraphs: [
            "Commitment can improve strategic influence while reducing the ability to adapt.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class used a large long-term property commitment near the airport as an example of overcommitment when the environment changed. The general lesson is retained without relying on case-specific claims.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 18: Application Debrief ---
    {
      id: "w5-f18",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application Debrief",
      revealStages: [
        { label: "Debrief Questions", hint: "Walk through the five structured application debrief questions" },
        { label: "Managerial Lesson", hint: "Reveal the minimum-cost reliable commitment principle" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "What future payoff, information, action, or constraint changed?",
            "Could the rival observe, verify, imitate, or bypass the commitment?",
            "Did backward induction actually change the predicted response?",
            "Was the commitment useful, ineffective, or harmful?",
            "Could a staged or contractual alternative preserve more flexibility?",
          ],
        },
        {
          kind: "block",
          title: "Managerial Lesson",
          paragraphs: [
            "The best commitment is not the largest expenditure; it is the least costly reliable change to the continuation game.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Ask groups whether a staged option or contractual clause could have delivered the same deterrent effect with less downside lock-in.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 19: Optional Extension ---
    {
      id: "w5-f19",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Optional Extension: The AI Infrastructure Decision",
      blocks: [
        {
          kind: "block",
          title: "Save for the Start of Next Class",
          paragraphs: [
            "A Hong Kong technology startup is considering dedicated AI infrastructure, a long-term cloud-capacity contract, or flexible on-demand services. A larger rival observes the decision.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Build the baseline game and explain the timing.",
            "Specify how each infrastructure option changes future cost, capacity, information, or control.",
            "Assign and defend the payoffs, including commitment cost.",
            "Solve the multi-stage game by backward induction.",
            "Recommend Commit, Contract, Stage, Partner, or Wait.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The actual class saved this activity for the beginning of the next class and asked students to work carefully on payoff foundations and timing.",
        ],
        suggestedMinutes: 6,
      },
    },

    // ==================================================
    // SECTION 4: Consolidate
    // ==================================================

    // --- Frame 20: Main Takeaways ---
    {
      id: "w5-f20",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Class 6: Main Takeaways",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Commitment is an earlier move that changes the future game.",
            "Credibility is tested at the future decision node.",
            "Observability and difficulty of reversal support commitment.",
            "A costly signal and a commitment device are not identical.",
            "Sunk expenditure alone does not determine a later action.",
            "Capacity, contracts, delegation, and architecture can change incentives.",
            "Strategic benefit must exceed commitment and flexibility costs.",
          ],
        },
        {
          kind: "callout-line",
          text: "Solve the baseline. Change the game. Solve again. Compare net value.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close the core lesson with the four-step habit: Solve the baseline → Change the game → Solve again → Compare net value.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 21: Exit Ticket ---
    {
      id: "w5-f21",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "Why is “We have already spent too much to stop” not a valid commitment argument by itself? What additional change could make continued action credible?",
          ],
        },
        {
          kind: "block",
          title: "Before Class 7",
          paragraphs: [
            "Complete the pre-reading on repeated games. Come ready to ask:",
          ],
          callout: "How can future rewards and punishments change today's behaviour?",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "A strong exit-ticket answer separates unrecoverable common past costs from changes to future marginal cost, capacity, or contractual penalties.",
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
      id: "w5-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Payoff derivation, formal credibility & sunk-cost proofs, profitability rule, signalling vs. commitment, and common errors",
          note: "These slides are not part of the main Class 6 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The main Class 6 lesson ends here. Everything after this separator is optional supplementary material.",
          "The following slides derive the entry-game payoffs before and after commitment, formalise credibility and pure sunk-cost cancellation, present the profitability rule, compare signalling against commitment, and review common errors.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix S2 (Beamer Appendix 1) ---
    {
      id: "w5-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Construction",
      title: "Deriving the Entry-Game Payoffs",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Without commitment",
              list: {
                items: [
                  {
                    text: "Fight, ",
                    payoffPair: {
                      row: "1",
                      col: "1",
                      after: ": a price or output war hurts both firms.",
                    },
                  },
                  {
                    text: "Accommodate, ",
                    payoffPair: {
                      row: "4",
                      col: "3",
                      after: ": both firms operate; the entrant gains more than under conflict.",
                    },
                  },
                  {
                    text: "Stay out, ",
                    payoffPair: {
                      row: "2",
                      col: "5",
                      after: ": the entrant keeps its outside option; the incumbent retains the market.",
                    },
                  },
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "With the supply contract",
              list: {
                items: [
                  {
                    text: "Fight, ",
                    payoffPair: {
                      row: "0",
                      col: "4",
                      after: ": expanded capacity makes aggressive output profitable and entry unattractive.",
                    },
                  },
                  {
                    text: "Accommodate, ",
                    payoffPair: {
                      row: "4",
                      col: "2",
                      after: ": unused contracted capacity makes accommodation less valuable.",
                    },
                  },
                  {
                    text: "Stay out, ",
                    payoffPair: {
                      row: "2",
                      col: "4",
                      after: ": the incumbent retains the market but still pays the contract cost of 1.",
                    },
                  },
                ],
              },
            },
          ],
        },
        {
          kind: "footnote",
          text: "The values are illustrative. The contract matters because it changes branch-specific future profits, not merely because money was spent.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight how the supply contract shifts incumbent payoffs asymmetrically: Fight rises from 1 to 4 (net), whereas Accommodate drops from 3 to 2 (net) due to unused contracted capacity.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S3 (Beamer Appendix 2) ---
    {
      id: "w5-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Credibility & Sunk Costs",
      title: "Formal Credibility Check",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Threat After Entry",
          paragraphs: [
            "Let u_I(F) be the incumbent's payoff from Fight and u_I(A) its payoff from Accommodate after entry.",
          ],
        },
        {
          kind: "list",
          items: [
            { text: "Fight is credible if", math: "u_I(F) \\geq u_I(A)." },
            { text: "Fight is an empty threat if", math: "u_I(F) < u_I(A)." },
            "Commitment works only if it changes this inequality or removes Accommodate.",
          ],
        },
        {
          kind: "callout-line",
          text: "Credibility is a property of future incentives, not present determination.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Provides the exact mathematical condition separating credible deterrence from empty threats.",
        ],
        suggestedMinutes: 2,
      },
    },

    // --- Appendix S4 (Beamer Appendix 3) ---
    {
      id: "w5-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Credibility & Sunk Costs",
      title: "Why a Pure Sunk Cost May Not Work",
      isUnnumbered: true,
      revealStages: [
        { label: "Payoffs With Common Cost K", hint: "Write Fight and Accommodate payoffs subtracting K from both" },
        { label: "Cancellation & Result", hint: "Show K cancels in the difference u_I(F) − u_I(A)" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Suppose a prior expenditure K is unrecoverable under both future actions.",
          mathLines: [
            "u_I(F) = R_F - C_F - K,",
            "u_I(A) = R_A - C_A - K.",
          ],
        },
        {
          kind: "math",
          tex: "u_I(F) - u_I(A) = (R_F - C_F) - (R_A - C_A).",
          revealAtStep: 1,
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-sunk-cost-shift",
          compact: true,
          caption: "Subtracting a common sunk cost K lowers both Accommodate and Fight equally, leaving their payoff gap Δ unchanged.",
        },
        {
          kind: "block",
          title: "Result",
          tone: "alert",
          paragraphs: [
            "The common sunk cost K cancels. It does not change the later preference between Fight and Accommodate.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Algebraic proof of why spending money alone cannot establish credibility unless it changes R_F − C_F relative to R_A − C_A.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S5 (Beamer Appendix 4) ---
    {
      id: "w5-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Profit & Value",
      title: "A Simple Profit Foundation",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Illustrative Components",
          mathLines: [
            "\\text{Profit} = \\text{market contribution} - \\text{competition cost} - \\text{capacity or contract cost}.",
          ],
        },
        {
          kind: "list",
          items: [
            {
              lead: "Fight:",
              text: "include retained demand, lower marginal cost from capacity, and the cost of aggressive output.",
            },
            {
              lead: "Accommodate:",
              text: "include shared demand and any cost of unused contracted capacity.",
            },
            {
              lead: "Stay out:",
              text: "include monopoly contribution minus the commitment cost already paid.",
            },
            {
              lead: "Entrant:",
              text: "include entry cost, expected operating contribution, and its outside option.",
            },
          ],
        },
        {
          kind: "block",
          title: "Modelling Discipline",
          tone: "alert",
          paragraphs: [
            "State the assumptions first, derive the payoff ranking second, and solve the tree only after the numbers are internally consistent.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Gives students a structured profit template for building their own real-firm commitment trees.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S6 (Beamer Appendix 5) ---
    {
      id: "w5-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Profit & Value",
      title: "Commitment Cost and Profitability",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Commit Only If",
          mathLines: [
            "V_{\\text{after rival response}} - K \\geq V_{\\text{without commitment}}.",
          ],
        },
        {
          kind: "list",
          items: [
            "K is the direct cost of creating the commitment.",
            "The commitment may change the rival's response and continuation value.",
            "Compare with staged, reversible, contractual, or partnership alternatives.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "In the complete entry game, V_after − K = 5 − 1 = 4 exceeds V_without = 3; if K were 2.5 instead of 1, deterrence would be credible yet unprofitable (2.5 < 3).",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S7 (Beamer Appendix 6) ---
    {
      id: "w5-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Signalling vs. Commitment",
      title: "Signalling Versus Commitment",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["", "Signalling", "Commitment"],
          rows: [
            [
              "Main effect",
              "Changes beliefs about type or intention",
              "Changes future incentives or feasible actions",
            ],
            [
              "Key requirement",
              "Cost or evidence differs across types",
              "Earlier move is observable and difficult to reverse",
            ],
            [
              "Test",
              "Does the observer update beliefs?",
              "Does the continuation game change?",
            ],
          ],
        },
        {
          kind: "block",
          title: "They May Coexist",
          tone: "alert",
          paragraphs: [
            "A visible capacity investment can both signal resources and change future production incentives.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Helpful comparative reference table bridging Class 6's commitment models to later asymmetric-information signalling topics.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S8 (Beamer Appendix 7) ---
    {
      id: "w5-app-7",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Common Errors",
      title: "Common Errors",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Common Error", "Better Check"],
          rows: [
            [
              "Large spending creates credibility.",
              "Show the changed future payoff, constraint, or action.",
            ],
            [
              "Sunk cost means the firm must continue.",
              "Ignore common past costs in the later decision.",
            ],
            [
              "The rival can only Fight or Concede.",
              "Include differentiation, partnership, delay, or imitation.",
            ],
            [
              "Successful deterrence is profitable.",
              "Subtract commitment cost and compare alternatives.",
            ],
            [
              "Irreversible means literally impossible to reverse.",
              "Ask whether reversal is sufficiently costly or constrained.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Review these five traps before exams and presentations—especially separating successful deterrence from profitable deterrence.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S9 (Shared Key Terms Quick Reference) ---
    {
      id: "w5-app-8",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 6 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Plain-English Meaning"],
          rows: [
            [
              "Strategic commitment",
              "An observable earlier action that is costly to reverse and changes future incentives or options, reshaping how rivals respond.",
            ],
            [
              "Credibility",
              "A threat or promise is credible only if carrying it out is optimal or unavoidable when the future decision node is reached.",
            ],
            [
              "Pure sunk cost",
              "A past unrecoverable expense incurred under all future choices; it cancels out of marginal comparisons and does not create credibility by itself.",
            ],
            [
              "Costly signal vs. commitment",
              "A signal changes others' beliefs about your type; a commitment changes the continuation game itself.",
            ],
            [
              "Profitability condition",
              "Commit only when net value after rival response minus commitment cost exceeds the baseline without commitment and flexible alternatives.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Revision Tip",
          paragraphs: [
            "Always solve both subgames (Commit and Do Not Commit) by backward induction first, then compare net payoffs at the opening node.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared quick-reference slide appearing identically at the end of both the website notes and the Presenter Mode Appendix.",
          "Useful as a 2-minute recap before moving to Class 7's repeated games.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
