import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK2_CURATED_DECK: CuratedWeekDeck = {
  weekId: 2,
  mainSlides: [
    // --- Frame 1 ---
    {
      id: "w2-f01",
      kind: "beamer-frame",
      sectionTag: "Class 3 · Sequential Moves",
      title: "Class 3: Games with Sequential Moves",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 3: Games with Sequential Moves",
          subtitle: "Backward Induction, Credibility, and Timing Advantage",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "When later players can observe and respond, timing changes the game.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Last week introduced strategic interdependence, strategic games, dominant strategies, and the Prisoner's Dilemma. Today, a later player observes an earlier action before responding.",
          "Our central tool is backward induction: determine the later player's response first, then use that response to solve the earlier decision.",
        ],
        bilingualCue: "序貫博弈的核心：當後來者能觀察先行者的行動並作出回應時，決策順序會改變整個博弈。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2 ---
    {
      id: "w2-f02",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Decision: Enter or Stay Out?",
      revealStages: [
        { label: "Situation & Tree", hint: "Introduce the entry decision tree without solving it yet" },
        { label: "Framing Question", hint: "Ask the class what the entrant should choose" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "A new firm decides whether to Enter. If it enters, the incumbent observes entry and chooses whether to Fight or Accommodate.",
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
          text: "What should the entrant do?",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Ask students for the entrant's decision and the incumbent's likely response. Do not solve the tree yet.",
          "Color is a reading aid; payoff order and player labels remain visible for grayscale printing and accessibility.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 3 ---
    {
      id: "w2-f03",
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
              "distinguish simultaneous from sequential strategic interaction;",
              { text: "read and construct a simple ", accent: { role: "strong", value: "game tree", after: ";" } },
              { text: "solve a sequential game using ", accent: { role: "strong", value: "backward induction", after: ";" } },
              { text: "distinguish an ", accent: { role: "strong", value: "action", after: " from a complete strategy;" } },
              "evaluate credibility and first- or second-mover advantage.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight Outcomes 3–5: backward induction is the method, credibility tests whether threats work, and timing advantage explains when moving early beats waiting (or vice versa).",
        ],
        suggestedMinutes: 2,
      },
    },

    // --- Frame 4 ---
    {
      id: "w2-f04",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Represent and Solve the Game",
      title: "From Class 2 to Class 3",
      revealStages: [
        { label: "Compare Frameworks", hint: "Contrast simultaneous strategic interaction with sequential moves" },
        { label: "Key Question", hint: "Highlight what each player knows when choosing" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 2: Strategic Interaction",
              paragraphs: [
                "A player's preferred choice may depend on what others choose.",
              ],
              list: {
                items: [
                  "Strategic interdependence",
                  "Players, strategies, and payoffs",
                  "Dominant strategies",
                  "Prisoner's Dilemma",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 3: Sequential Moves",
              paragraphs: [
                "A later player observes an earlier action before responding.",
              ],
              list: {
                items: [
                  "Decision order and observation",
                  "Game trees",
                  "Backward induction",
                  "Credible responses",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The key question is what each player knows when choosing.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Bridge directly from Class 2: just as 'simultaneous' meant unobserved moves, 'sequential' means a later player observes an earlier action before choosing.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 5 ---
    {
      id: "w2-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Represent and Solve the Game",
      title: "How to Read a Game Tree",
      revealStages: [
        { label: "Tree Elements", hint: "Walk through nodes, branches, terminals, and paths" },
        { label: "Observation Check", hint: "Emphasize checking what each player has observed at every node" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "list",
              items: [
                { text: "A ", accent: { role: "strong", value: "decision node", after: " shows who chooses." } },
                { text: "A ", accent: { role: "strong", value: "branch", after: " shows an available action." } },
                { text: "A ", accent: { role: "strong", value: "terminal node", after: " shows final payoffs." } },
                { text: "A ", accent: { role: "strong", value: "path", after: " records a sequence of actions." } },
                "Read forward, but solve backward.",
              ],
            },
          ],
          right: [
            {
              kind: "game-tree",
              compact: true,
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
            },
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Observation Check",
          paragraphs: [
            "At each decision node, ask what the player has observed before choosing.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Trace one path from top to bottom aloud: Entrant chooses Enter → Incumbent observes Enter and chooses Accommodate → terminal payoff (4, 3).",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 6 ---
    {
      id: "w2-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Represent and Solve the Game",
      title: "Backward Induction",
      revealStages: [
        { label: "Definition", hint: "State the core idea of backward induction" },
        { label: "Three Steps", hint: "Reveal the 3-step backward induction algorithm and closing rule" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Definition",
          paragraphs: [
            "Begin with the final decisions, determine what later players will choose, and then work backward to the initial move.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          revealAtStep: 1,
          items: [
            "Identify the last player required to decide.",
            "Determine that player's best action at each final decision point.",
            "Use those responses to solve the earlier decisions.",
          ],
        },
        {
          kind: "callout-line",
          text: "Anticipate the response before choosing the move.",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Contrast everyday intuition ('start at the beginning') with strategic backward reasoning ('start at the end so you know what each early move actually triggers').",
        ],
        bilingualCue: "向後歸納法：先預判最後一步的回應，再倒推第一步的最佳選擇。",
        suggestedMinutes: 3,
      },
    },

    // --- Frame 7 ---
    {
      id: "w2-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Represent and Solve the Game",
      title: "Solving the Entry Game",
      revealStages: [
        { label: "Unmarked Tree", hint: "Start from the Entry Game tree" },
        { label: "1. Incumbent Responds", hint: "Highlight Accommodate because 3 > 1 for Incumbent" },
        { label: "2. Entrant Anticipates", hint: "Highlight Enter because 4 > 2 and box (4, 3)" },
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
        },
        {
          kind: "list",
          ordered: true,
          items: [
            {
              text: "The incumbent prefers Accommodate because ",
              accent: { role: "col", value: "3 > 1", after: "." },
              revealAtStep: 1,
            },
            {
              text: "The entrant therefore expects entry to produce ",
              accent: { role: "row", value: "4", after: "." },
              revealAtStep: 2,
            },
            {
              text: "Because ",
              accent: { role: "row", value: "4 > 2", after: ", the entrant chooses Enter." },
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
          "Advance step by step: first highlight the Incumbent's bottom node (comparing red 3 vs. 1), then fold back to the Entrant's top node (comparing blue 4 vs. 2).",
          "Point out that the Incumbent's best outcome (2, 5) is NOT chosen because the Entrant anticipates accommodation after entry.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 8 ---
    {
      id: "w2-f08",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Represent and Solve the Game",
      title: "Would the Incumbent Really Fight?",
      revealStages: [
        { label: "Definitions", hint: "Contrast credible vs. non-credible threats" },
        { label: "Apply to Entry Game", hint: "Verify why the threat to fight is not credible (3 > 1)" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Credible Threat",
          paragraphs: [
            "Carrying out the threatened action would be rational when the decision point is reached.",
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Non-Credible Threat",
          paragraphs: [
            "The player would prefer not to carry out the announced action when the time came.",
          ],
        },
        {
          kind: "callout-line",
          text: "Fight gives the incumbent 1; Accommodate gives 3.",
          subtext: "Therefore, the threat to fight is not credible.",
          size: "lg",
          revealAtStep: 1,
        },
        {
          kind: "footnote",
          text: "Commitment may increase credibility by changing later payoffs or making retreat difficult.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Ask students: what if the incumbent holds a press conference promising to fight any entrant? Without changing payoffs (1 vs. 3), cheap talk does not deter a rational entrant.",
          "Preview Class 6 gently: strategic commitment changes future payoffs so carrying out the threat becomes optimal.",
        ],
        pitfallAlert: "Students often assume strong verbal warnings deter entry; remind them to check the moving player's payoff at the actual decision node.",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 9 ---
    {
      id: "w2-f09",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Represent and Solve the Game",
      title: "Action Versus Strategy: An Extended Entry Game",
      revealStages: [
        { label: "Extended Tree", hint: "Show the 3-level tree where Entrant moves twice" },
        { label: "Action vs. Strategy", hint: "Reveal the contrast between one action and a complete strategy" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "game-tree",
              compact: true,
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
                          child: {
                            kind: "decision",
                            player: "p1",
                            symbol: "E",
                            label: "Entrant",
                            branches: [
                              {
                                actionLabel: "Remain",
                                child: { kind: "terminal", p1: "-1", p2: "1" },
                              },
                              {
                                actionLabel: "Withdraw",
                                child: { kind: "terminal", p1: "0", p2: "3" },
                              },
                            ],
                          },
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
            },
          ],
          right: [
            {
              kind: "block",
              title: "Action",
              paragraphs: ["One choice at one decision node."],
              example: "Examples: Enter; Withdraw after Fight.",
              revealAtStep: 1,
            },
            {
              kind: "block",
              title: "Strategy",
              paragraphs: [
                "A complete plan for every decision point the player might face.",
              ],
              example: "Example: Enter; Withdraw if Fight occurs.",
              revealAtStep: 1,
            },
          ],
        },
        {
          kind: "callout-line",
          text: "An action answers one decision; a strategy answers every decision.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight why the Entrant now has TWO decision nodes: even if Accommodate happens on the predicted path, a complete strategy must still specify what the Entrant would do after Fight (Withdraw gives 0 > -1).",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 10 ---
    {
      id: "w2-f10",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Timing Advantage",
      title: "First-Mover Advantage: Shape the Follower's Response",
      revealStages: [
        { label: "Unmarked Tree", hint: "Introduce Firm A (Commit early / Wait) and Firm B (Imitate / Differentiate)" },
        { label: "1. Firm B Responds", hint: "Highlight Differentiate because 3 > 2 for Firm B" },
        { label: "2. Firm A Commits Early", hint: "Highlight Commit early because 5 > 2 and box (5, 3)" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "game-tree",
              compact: true,
              root: {
                kind: "decision",
                player: "p1",
                symbol: "A",
                label: "Firm A",
                branches: [
                  {
                    actionLabel: "Commit early",
                    highlight: "equilibrium",
                    revealHighlightAtStep: 2,
                    child: {
                      kind: "decision",
                      player: "p2",
                      symbol: "B",
                      label: "Firm B",
                      branches: [
                        {
                          actionLabel: "Imitate",
                          child: { kind: "terminal", p1: "3", p2: "2" },
                        },
                        {
                          actionLabel: "Differentiate",
                          highlight: "equilibrium",
                          revealHighlightAtStep: 1,
                          child: {
                            kind: "terminal",
                            p1: "5",
                            p2: "3",
                            highlight: "equilibrium",
                            revealHighlightAtStep: 2,
                          },
                        },
                      ],
                    },
                  },
                  {
                    actionLabel: "Wait",
                    child: { kind: "terminal", p1: "2", p2: "5" },
                  },
                ],
              },
            },
          ],
          right: [
            {
              kind: "list",
              ordered: true,
              items: [
                {
                  text: "Firm B prefers Differentiate: ",
                  accent: { role: "col", value: "3 > 2", after: "." },
                  revealAtStep: 1,
                },
                {
                  text: "Firm A then receives ",
                  accent: { role: "row", value: "5", after: " from committing early." },
                  revealAtStep: 2,
                },
                {
                  text: "Because ",
                  accent: { role: "row", value: "5 > 2", after: ", Firm A commits early." },
                  revealAtStep: 2,
                },
              ],
            },
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "First-Mover Advantage",
          paragraphs: [
            "Moving first helps because commitment changes the follower's best response and protects a valuable position.",
          ],
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Walk backward through the two-step tree: once Firm A commits early, imitating triggers costly head-to-head rivalry (Firm B gets 2), so Firm B prefers Differentiate (3). Anticipating this, Firm A secures 5 > 2.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 11 ---
    {
      id: "w2-f11",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Timing Advantage",
      title: "Second-Mover Advantage: Learn Before Committing",
      revealStages: [
        { label: "Value of Waiting", hint: "Discuss what information and flexibility waiting can provide" },
        { label: "Payoff Reversal", hint: "Show how raising Wait from 2 to 6 reverses Firm A's choice" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "What Waiting Can Provide",
              list: {
                items: [
                  "Information about customer demand",
                  "Evidence about technical reliability",
                  "Learning from the pioneer's experience",
                  "Flexibility to improve or change direction",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Revised Payoff Comparison",
              revealAtStep: 1,
              list: {
                items: [
                  { text: "Commit early: ", accent: { role: "row", value: "5" } },
                  { text: "Wait and learn: ", accent: { role: "row", value: "6" } },
                ],
              },
              callout: "Because 6 > 5, Firm A waits.",
            },
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Second-Mover Advantage",
          paragraphs: [
            "Moving later helps when information, learning, and flexibility outweigh the benefits of early commitment.",
          ],
          revealAtStep: 1,
        },
        {
          kind: "callout-line",
          text: "Move early when commitment is more valuable; wait when information is more valuable.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasize the clean one-number comparison: changing Firm A's waiting payoff from 2 to 6 reverses the strategic recommendation completely.",
          "Neither moving first nor moving second is universally superior—the mechanism determines the timing advantage.",
        ],
        bilingualCue: "先動優勢來自承諾與佔位；後動優勢來自資訊學習與靈活性。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 12 ---
    {
      id: "w2-f12",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Timing Advantage",
      title: "A Game Tree Is a Simplified Model",
      revealStages: [
        { label: "What a Tree Clarifies", hint: "Review the four modelling essentials" },
        { label: "Modelling Risk", hint: "Reveal why wrong sequences or payoffs mislead" },
      ],
      blocks: [
        {
          kind: "block",
          title: "A Useful Tree Should Make Clear",
          list: {
            items: [
              "who moves and in what order;",
              "what each player observes;",
              "which actions are realistically available;",
              "how each final outcome is ranked.",
            ],
          },
        },
        {
          kind: "block",
          tone: "alert",
          title: "Modelling Risk",
          paragraphs: [
            "An incorrect sequence, missing response, or unsupported payoff ranking can produce the wrong prediction.",
          ],
          revealAtStep: 1,
        },
        {
          kind: "callout-line",
          text: "Simplify the situation, but preserve the incentive driving the decision.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This echoes Class 2's 'Solve vs. Check the Model' discipline, now applied to extensive-form trees before the class applications.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 13 ---
    {
      id: "w2-f13",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application 1: Technology Launch Timing",
      revealStages: [
        { label: "Scenario & Business Logic", hint: "Discuss early launch vs. waiting intuitively first" },
        { label: "Build & Solve Tree", hint: "Reveal modeling tasks and timing-advantage diagnostic" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Discussion Scenario",
          paragraphs: [
            "A firm decides whether to launch a new technology early or wait. A rival observes the decision and chooses how to respond.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "list",
              heading: "Discuss the business logic:",
              items: [
                "What can an early launch secure?",
                "What can waiting reveal?",
                "How might the rival respond?",
              ],
            },
          ],
          right: [
            {
              kind: "list",
              heading: "Build the model:",
              revealAtStep: 1,
              items: [
                "Identify the decision order.",
                "Select two actions for each player.",
                "Rank the terminal outcomes.",
                "Draw and solve a simple tree.",
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Does your tree produce a first- or second-mover advantage, and why?",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Give groups 6–8 minutes to draw a clean 2-step tree and state explicitly whether switching costs/standards create first-mover advantage or technical uncertainty creates second-mover advantage.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 14 ---
    {
      id: "w2-f14",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application 2: Platform Entry and Regulation",
      revealStages: [
        { label: "Scenario & Options", hint: "Review entry methods and regulatory responses" },
        { label: "Group Task", hint: "Reveal the simplified 2x2 tree construction task" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Discussion Scenario",
          paragraphs: [
            "A platform chooses an entry method. The regulator observes that choice and then decides whether to approve, restrict, or challenge it.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "list",
              heading: "Possible entry methods:",
              items: [
                "Organic expansion",
                "Acquisition",
                "Partnership",
              ],
            },
          ],
          right: [
            {
              kind: "list",
              heading: "Possible regulatory responses:",
              items: [
                "Approve",
                "Approve with restrictions",
                "Challenge or block",
              ],
            },
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Group Task",
          paragraphs: [
            "Select two entry methods and two regulatory responses. Draw a tree, defend the payoffs, and solve by backward induction.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Remind groups that the regulator's payoff is NOT commercial profit—it reflects consumer welfare, competition, or policy objectives. Payoff clarity for non-market players is critical.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 15 ---
    {
      id: "w2-f15",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Checklist for the Two Application Trees",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Build the Tree",
              list: {
                items: [
                  "Correct decision order and observation",
                  "Feasible actions at each node",
                  "Defensible terminal payoffs",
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
                  "Correct backward-induction steps",
                  "Recommendation follows from the tree",
                  "Timing mechanism and limitation stated",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Final Check",
          paragraphs: [
            "Can another reader reproduce the solution and identify the assumption driving the recommendation?",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Keep this checklist on screen while groups finalize their two trees.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 16 ---
    {
      id: "w2-f16",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application Debrief",
      revealStages: [
        { label: "Debrief Questions", hint: "Compare anticipated responses across groups" },
        { label: "Managerial Lesson", hint: "Reveal why timing changes strategic outcomes" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "In each application, what did the later player choose, and why?",
            "How did that anticipated response change the earlier decision?",
            "Which payoff assumption created the timing advantage?",
          ],
        },
        {
          kind: "block",
          title: "Managerial Lesson",
          paragraphs: [
            "Timing matters because it changes information, commitment, or later incentives.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight how a credible regulatory challenge can steer a platform away from acquisition toward organic expansion or partnership—even before any lawsuit is filed.",
        ],
        suggestedMinutes: 6,
      },
    },

    // --- Frame 17 ---
    {
      id: "w2-f17",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Optional Extension: The Foldable-Phone Decision",
      blocks: [
        {
          kind: "block",
          title: "Use If Time Allows, or Continue Next Class",
          paragraphs: [
            "A smartphone producer decides whether to launch a foldable phone soon or wait. If it launches, an established producer observes the launch and chooses whether to imitate or differentiate.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Draw the decision order and state what each player observes.",
            "Explain and rank the terminal outcomes.",
            "Solve the later player's response first.",
            "Work backward to recommend Launch Soon or Wait.",
            "Identify the source of any timing advantage.",
            "State one assumption that could reverse the recommendation.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Great optional capstone exercise contrasting hardware reliability risk (second-mover waiting) against ecosystem/category leadership (first-mover commitment).",
        ],
        suggestedMinutes: 6,
      },
    },

    // --- Frame 18 ---
    {
      id: "w2-f18",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Class 3: Main Takeaways",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Later players observe earlier actions in a sequential game.",
            "A game tree represents decision order, actions, paths, and payoffs.",
            "Backward induction solves later decisions first.",
            "A threat matters only if carrying it out would be rational.",
            "A strategy is a complete plan; an action is one choice.",
            "First-mover advantage comes from commitment or position.",
            "Second-mover advantage comes from information or flexibility.",
          ],
        },
        {
          kind: "callout-line",
          text: "Read forward. Solve backward. Explain the timing mechanism.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close the core lesson with the three-part mantra: Read forward → Solve backward → Explain the timing mechanism.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 19 ---
    {
      id: "w2-f19",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "Why may the threat “If you enter, I will fight” fail to deter entry? What change in incentives could make it credible?",
          ],
        },
        {
          kind: "block",
          title: "Before Class 4",
          paragraphs: [
            "Complete the pre-reading on simultaneous games and best responses. Come ready to ask:",
          ],
          callout: "How can best responses identify stable outcomes when no dominant strategy exists?",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Collect the Exit Ticket in the final 3 minutes and point students to the Optional Supplementary slides for formal subgame definitions and component-by-component payoff breakdowns.",
        ],
        suggestedMinutes: 4,
      },
    },
  ],

  appendixSlides: [
    // --- Appendix S1 (Unnumbered Separator) ---
    {
      id: "w2-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Definitions, payoff construction, and equilibrium details",
          note: "These slides are not part of the main Class 3 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The main Class 3 lesson ends here. Everything after this separator is optional supplementary material.",
          "The following slides provide formal definitions, distinguish predicted paths from complete strategies, and explain how the entry-game and timing-advantage payoffs are constructed.",
          "Use these slides for independent revision or when students need a slower explanation of the assumptions behind the numerical payoffs.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix S2 ---
    {
      id: "w2-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Subgame & SPE",
      title: "Formal Definition of a Subgame",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "For a Perfect-Information Tree",
          paragraphs: [
            "A subgame begins at a decision node and includes that node, every successor node, every following branch, and all associated terminal payoffs.",
          ],
        },
        {
          kind: "list",
          items: [
            "The entire game is itself a subgame.",
            "A proper subgame begins after the initial node.",
            "A subgame cannot cut through an information set.",
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-subgame-boxes",
          compact: true,
          caption: "Dashed boxes isolate the two valid subgames of the Entry Game: the whole game (root E) and the proper subgame (node I).",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "In the simple Entry Game, there are 2 subgames: the whole game starting at Entrant, and the proper subgame starting at Incumbent after Entry.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S3 ---
    {
      id: "w2-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Subgame & SPE",
      title: "Predicted Path Versus Strategy Profile",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Predicted Path",
              paragraphs: ["The sequence expected to occur:"],
              mathLines: ["\\text{Enter, then Accommodate.}"],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Strategy Profile",
              paragraphs: ["One complete strategy for each player:"],
              mathLines: ["(\\text{Enter};\\ \\text{Accommodate after entry})."],
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Remind students that an exam question asking for 'the equilibrium strategy profile' requires specifying every player's complete contingency plan, not just the observed path.",
        ],
        suggestedMinutes: 2,
      },
    },

    // --- Appendix S4 ---
    {
      id: "w2-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Subgame & SPE",
      title: "Subgame-Perfect Equilibrium",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Definition",
          paragraphs: [
            "A strategy profile is a subgame-perfect equilibrium if it forms a Nash equilibrium in every subgame.",
          ],
        },
        {
          kind: "list",
          items: [
            "Planned actions remain optimal whenever their nodes are reached.",
            "The requirement applies after off-path histories.",
            "Backward induction finds a subgame-perfect equilibrium in finite perfect-information games.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connects backward induction to formal game theory vocabulary: eliminating non-credible threats is precisely what subgame perfection enforces.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S5 ---
    {
      id: "w2-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Timing & Players",
      title: "Sources of Timing Advantage",
      isUnnumbered: true,
      revealStages: [
        { label: "Mechanism Comparison", hint: "Compare sources of first-mover vs. second-mover advantage" },
        { label: "Diagnostic Question", hint: "Reveal the executive question to apply in cases" },
      ],
      blocks: [
        {
          kind: "table",
          headers: ["Moving First Can Help When...", "Moving Later Can Help When..."],
          rows: [
            [
              "commitment changes the follower's response;",
              "observation provides valuable information;",
            ],
            [
              "scarce customers or partners can be secured;",
              "imitation and improvement are inexpensive;",
            ],
            [
              "network effects reward an installed base;",
              "the pioneer bears education and testing costs;",
            ],
            [
              "switching costs protect early adoption.",
              "flexibility avoids obsolete commitments.",
            ],
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Diagnostic Question",
          paragraphs: [
            "What does moving early secure, and what does waiting allow the firm to learn?",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Handy checklist for evaluating real industry timing cases (hardware launches, platform expansion, capacity entry).",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S6 ---
    {
      id: "w2-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Timing & Players",
      title: "When Should the Tree Include More Players?",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Add a Player Only When That Player Makes a Strategic Choice",
          paragraphs: [
            "A stakeholder belongs in the tree when its action, observation, and incentives materially change the decision paths.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Keep Two Players When...",
              list: {
                items: [
                  "other stakeholders mainly affect payoffs;",
                  "one response drives the focal decision;",
                  "extra branches do not change the advice.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Add Another Player When...",
              list: {
                items: [
                  "that player chooses meaningful actions;",
                  "the choice depends on observed moves;",
                  "the response changes later incentives.",
                ],
              },
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Answers a common student question during Application 2 (Platform Entry & Regulation): treat consumers as payoffs unless consumers actively coordinate a strategic choice.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S7 ---
    {
      id: "w2-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Common Errors",
      title: "Common Errors in Game Trees",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Common Error", "Correction"],
          rows: [
            [
              "Begin with the first mover's preferred action.",
              "Solve the final decision first.",
            ],
            [
              "Compare both payoffs in one terminal node.",
              "Compare the moving player's payoff across branches.",
            ],
            [
              "Treat an announced threat as credible.",
              "Check whether carrying it out is optimal later.",
            ],
            [
              "Describe only the predicted path.",
              "A complete strategy includes other possible histories.",
            ],
            [
              "Assume moving first is always better.",
              "Identify the commitment, information, or flexibility mechanism.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Use this table as an exam-readiness self-check for sequential game problems.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S8 (Payoff Construction) ---
    {
      id: "w2-app-7",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Construction",
      title: "How the Illustrative Payoffs Are Built",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Interpretation",
          paragraphs: [
            "The numbers are illustrative payoff indices, not estimated accounting profits. Each terminal payoff is constructed from a transparent benchmark plus gains and costs.",
          ],
          mathLines: [
            "\\text{payoff} = \\text{benchmark value} + \\text{strategic gain} - \\text{competitive or action cost}",
          ],
        },
        {
          kind: "list",
          items: [
            "Only the ranking is needed for backward induction.",
            "A larger number means that the player prefers that terminal outcome.",
            "Alternative values give the same prediction if they preserve the relevant inequalities.",
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Modelling Discipline",
          paragraphs: [
            "Defend the components and rankings before solving the tree. The model's conclusion is conditional on those assumptions.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This appendix makes explicit where the numerical payoffs in the main lecture come from. They are deliberately simple indices chosen to encode the business logic.",
          "The exact cardinal distances are not needed in these pure-strategy trees. What matters is that the incumbent prefers accommodation to fighting after entry, and that the entrant prefers accommodated entry to staying out.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S9 ---
    {
      id: "w2-app-8",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Construction",
      title: "Entry-Game Payoffs, Component by Component",
      isUnnumbered: true,
      revealStages: [
        { label: "Component Breakdown", hint: "Review how each terminal payoff is constructed" },
        { label: "Driving Inequalities", hint: "Reveal the two inequalities (3 > 1 and 4 > 2)" },
      ],
      blocks: [
        {
          kind: "table",
          headers: ["Outcome", "Entrant payoff", "Incumbent payoff"],
          rows: [
            [
              "Stay out",
              "Outside-option value: 2",
              "Protected-market benchmark: 5",
            ],
            [
              "Enter, Accommodate",
              "Outside option 2 + market-entry gain 2 = 4",
              "Protected market 5 − entry loss 2 = 3",
            ],
            [
              "Enter, Fight",
              "Outside option 2 + entry gain 2 − conflict cost 3 = 1",
              "Protected market 5 − entry loss 2 − fighting cost 2 = 1",
            ],
          ],
        },
        {
          kind: "block",
          title: "The Two Inequalities Driving the Result",
          revealAtStep: 1,
          paragraphs: [
            "Incumbent after entry: 3 > 1, so Accommodate.   Entrant at the first node: 4 > 2, so Enter.",
          ],
        },
        {
          kind: "callout-line",
          text: "The conclusion comes from the component assumptions, not from the labels “Fight” and “Accommodate.”",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Walk across one row at a time. For the entrant, entry creates a two-point market opportunity; fighting destroys three points through price competition, legal expense, excess capacity, or another conflict cost represented in reduced form.",
          "For the incumbent, entry lowers the protected-market benchmark by two points. Fighting imposes a further two-point cost, so accommodation is the more profitable continuation.",
          "These components are illustrative modelling assumptions. In an applied analysis they should be estimated from market size, margin, acquisition cost, retaliation cost, and the value of the outside option.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S10 ---
    {
      id: "w2-app-9",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Construction",
      title: "Extended Entry Game After Fight",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Why the Entrant Withdraws After Fight",
          paragraphs: [
            "Once fighting has occurred, compare only the continuation consequences:",
            "Remaining preserves no additional benefit in this simplified continuation but creates one more unit of operating loss. Withdrawal avoids that loss.",
          ],
          mathLines: ["\\text{Remain: } 0 - 1 = -1, \\qquad \\text{Withdraw: } 0."],
        },
        {
          kind: "block",
          title: "Why the Incumbent Benefits When the Entrant Withdraws",
          paragraphs: [
            "The two-point difference represents recovery of market value after exit, net of the cost already incurred in fighting.",
          ],
          mathLines: [
            "\\text{Entrant remains: incumbent payoff } 1, \\qquad \\text{Entrant withdraws: incumbent payoff } 3.",
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Backward-Induction Link",
          paragraphs: [
            "The continuation payoffs (-1, 1) and (0, 3) make Withdraw optimal after Fight. A complete strategy must state this response even if Fight is not reached on the predicted path.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The zero attached to withdrawal is a normalized continuation payoff. Normalization is harmless because the comparison at this node depends on the difference between remaining and withdrawing.",
          "The incumbent's payoff is higher when withdrawal restores part of the protected market. The fighting cost is treated as already incurred at this final decision point.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S11 ---
    {
      id: "w2-app-10",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Construction",
      title: "Timing-Advantage Payoffs",
      isUnnumbered: true,
      revealStages: [
        { label: "Payoff Logic Table", hint: "Show how Firm A and Firm B payoffs are built" },
        { label: "Backward Induction & Reversal", hint: "Contrast Commit (5 > 2) against Wait & Learn (6 > 5)" },
      ],
      blocks: [
        {
          kind: "table",
          headers: ["Outcome", "Firm A payoff logic", "Firm B payoff logic"],
          rows: [
            [
              "A waits",
              "Baseline without an early position: 2",
              "Freedom to secure the attractive position: 5",
            ],
            [
              "A commits; B imitates",
              "Early-position value 5 − head-to-head rivalry cost 2 = 3",
              "Imitation value 4 − rivalry cost 2 = 2",
            ],
            [
              "A commits; B differentiates",
              "Early-position value: 5",
              "Differentiated-position value: 3",
            ],
          ],
        },
        {
          kind: "block",
          title: "Backward-Induction Comparisons",
          revealAtStep: 1,
          paragraphs: [
            "Firm B differentiates because 3 > 2. Firm A anticipates this response and commits because 5 > 2.",
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "When Waiting Becomes Better",
          revealAtStep: 1,
          paragraphs: [
            "Slide 11 replaces A's waiting payoff 2 with 6. The additional 4 is an illustrative information-and-flexibility benefit. Since 6 > 5, the recommendation reverses.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The first-mover example assumes commitment secures a valuable position and differentiation is preferable to costly imitation for the follower.",
          "The second-mover example changes one assumption: waiting creates enough learning and flexibility value to raise Firm A's payoff from two to six. The reversal shows that mover advantage is conditional on the payoff-generating mechanism.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S12 (Shared Key Terms Quick Reference) ---
    {
      id: "w2-app-11",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 3 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Plain-English Meaning"],
          rows: [
            [
              "Game tree",
              "A visual representation showing who moves, in what order, what they observe, and the payoffs at each terminal outcome.",
            ],
            [
              "Backward induction",
              "Solving a sequential game by determining the last player's best choice first and working backward to the opening move.",
            ],
            [
              "Credible threat",
              "An announced future response that the player would actually find rational to carry out if that decision node is reached.",
            ],
            [
              "Action vs. strategy",
              "An action is one choice at one decision node; a strategy is a complete plan specifying a choice at every node the player might face.",
            ],
            [
              "First- vs. second-mover advantage",
              "Moving early wins when commitment shapes the follower's response; waiting wins when information and flexibility outweigh early commitment.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Revision Tip",
          paragraphs: [
            "Always read the game tree forward to verify who observes what, then solve backward one node at a time comparing only the moving player's payoffs.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared quick-reference slide appearing identically at the end of both the website notes and the Presenter Mode Appendix.",
          "Useful as a 2-minute recap before moving to Class 4's simultaneous games without dominant strategies.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
