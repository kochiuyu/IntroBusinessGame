import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK3_CURATED_DECK: CuratedWeekDeck = {
  weekId: 3,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w3-f01",
      kind: "beamer-frame",
      sectionTag: "Class 4 · Simultaneous Competition",
      title: "Class 4: Simultaneous Competition",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 4: Simultaneous Competition",
          subtitle: "Best Responses, Nash Equilibrium, and Iterated Elimination",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "Choose without observing the rival, but reason about the rival's incentives.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 3 studied sequential games, in which a later player observes an earlier action and responds. Today, neither player observes the rival's current choice before committing.",
          "Our main tools are best responses, Nash equilibrium, and iterated elimination of strictly dominated strategies.",
        ],
        bilingualCue: "同時競爭的核心：在無法觀察對手當下決策的情況下，透過推演對手誘因做出最佳回應。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: Transition ---
    {
      id: "w3-f02",
      kind: "beamer-frame",
      sectionTag: "Transition",
      title: "From Class 3 to Class 4",
      revealStages: [
        { label: "Sequential vs. Simultaneous", hint: "Compare Class 3 sequential moves with Class 4 simultaneous moves" },
        { label: "Key Distinction", hint: "Reveal why observation—not clock time—defines simultaneity" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 3: Sequential Moves",
              paragraphs: [
                "A later player observes an earlier action before responding.",
              ],
              list: {
                items: [
                  "Game trees",
                  "Backward induction",
                  "Credible responses",
                  "Timing advantage",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 4: Simultaneous Moves",
              paragraphs: [
                "Players choose without observing one another's current actions.",
              ],
              list: {
                items: [
                  "Payoff matrices",
                  "Best responses",
                  "Nash equilibrium",
                  "Dominated strategies",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The key distinction is observation, not clock time.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Decisions can occur on different dates and still be strategically simultaneous if neither player observes the other's relevant choice before committing.",
        ],
        bilingualCue: "關鍵不在於是否同一秒鐘行動，而在於決策前能否觀察到對手的選擇。",
        suggestedMinutes: 3,
      },
    },

    // --- Frame 3: Opening game ---
    {
      id: "w3-f03",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Decision: Capacity Competition",
      revealStages: [
        { label: "Situation & Matrix", hint: "Present the capacity game without marking best responses yet" },
        { label: "Class Discussion Prompt", hint: "Ask what you would choose and what you expect the rival to choose" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "Two competing firms simultaneously choose High Capacity or Low Capacity. Neither observes the other's decision before committing.",
          ],
        },
        {
          kind: "matrix",
          colHeaders: ["Rival: High", "Rival: Low"],
          rowHeaders: ["You: High", "You: Low"],
          cells: [
            [
              { row: "2", col: "2" },
              { row: "5", col: "1" },
            ],
            [
              { row: "1", col: "5" },
              { row: "4", col: "4" },
            ],
          ],
          legend: {
            rowLegend: "First payoff: row player (you)",
            colLegend: "Second payoff: column player (rival)",
          },
        },
        {
          kind: "callout-line",
          text: "What would you choose? What do you expect the rival to choose?",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Give students one minute before discussing. Ask for both the choice and the reasoning.",
          "Some students may focus on obtaining 5. Use this to distinguish wishing for a particular cell from asking what the rival has an incentive to choose.",
          "Use color as a reading aid, but retain the payoff order and bold best-response marks so that the analysis remains understandable when printed in grayscale or viewed by students with color-vision differences.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 4: Outcomes ---
    {
      id: "w3-f04",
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
              {
                text: "identify each player's ",
                accent: { role: "strong", value: "best responses", after: ";" },
              },
              {
                text: "find and interpret a ",
                accent: { role: "strong", value: "pure-strategy Nash equilibrium", after: ";" },
              },
              "recognise games with one, several, or no pure equilibria;",
              {
                text: "simplify a game through ",
                accent: {
                  role: "strong",
                  value: "iterated elimination",
                  after: " of strictly dominated strategies;",
                },
              },
              "construct and defend a payoff matrix for a business situation.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The formal calculations are simple. The more demanding task is constructing a defensible model and explaining why the payoff rankings fit the business situation.",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: Best Responses and Nash Equilibrium
    // ==================================================

    // --- Frame 5: Best response ---
    {
      id: "w3-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Best Responses and Nash Equilibrium",
      title: "Best Response: Conditional on the Rival's Choice",
      blocks: [
        {
          kind: "block",
          title: "Definition",
          paragraphs: [
            "A player's best response is a strategy that gives the highest payoff, given the strategy chosen by the other player.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Row player",
              list: {
                items: [
                  "Hold each column fixed.",
                  {
                    text: "Compare the ",
                    accent: { role: "row", value: "first numbers", after: " vertically." },
                  },
                  "Mark every highest payoff.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Column player",
              list: {
                items: [
                  "Hold each row fixed.",
                  {
                    text: "Compare the ",
                    accent: { role: "col", value: "second numbers", after: " horizontally." },
                  },
                  "Mark every highest payoff.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "If the rival chooses this, what should I choose?",
          subtext: "Blue = row player's payoff · Red = column player's payoff",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Analyse one player at a time. Never compare the first and second payoff inside the same cell.",
          "Mark all ties. A player may have more than one best response to the same rival strategy.",
        ],
        pitfallAlert: "Remind students never to compare a row payoff with a column payoff inside the same cell.",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 6: Nash equilibrium ---
    {
      id: "w3-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Best Responses and Nash Equilibrium",
      title: "Nash Equilibrium: Mutual Best Responses",
      revealStages: [
        { label: "Definition & Player 1 BR", hint: "Define Nash equilibrium and plot Player 1's best-response curve" },
        { label: "Player 2 Best Response", hint: "Overlay Player 2's reaction curve against Player 1's choices" },
        { label: "Mutual Best-Response NE", hint: "Reveal the Nash equilibrium intersection and adjustment arrows" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Definition",
              paragraphs: [
                "A Nash equilibrium is a strategy profile in which every player's strategy is a best response to the strategies chosen by the others.",
              ],
            },
            {
              kind: "list",
              items: [
                {
                  text: "No player can gain by changing strategy ",
                  accent: { role: "strong", value: "alone", after: "." },
                },
                "Hold the other player's strategy fixed when checking a deviation.",
                {
                  text: "A game may have one, several, or no ",
                  accent: { role: "strong", value: "pure-strategy", after: " Nash equilibria." },
                },
                "Equilibrium means strategically stable, not necessarily efficient or desirable.",
              ],
            },
          ],
          right: [
            {
              kind: "tikz-diagram",
              diagramId: "cournot-br",
              caption: "Best-response curves intersect at (q₁*, q₂*), where neither player gains from a unilateral move.",
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Look for cells (or curve intersections) where best responses overlap.",
          size: "lg",
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Each cell is a strategy profile. Test whether either player would want to leave that cell while the other player remains fixed.",
        ],
        bilingualCue: "納什均衡代表「互相最佳回應」，沒有任何單一方可以透過單方面改變策略而獲利。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 7: Solve opening game ---
    {
      id: "w3-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Best Responses and Nash Equilibrium",
      title: "Solving the Capacity Game",
      revealStages: [
        { label: "Unmarked Matrix", hint: "Show the capacity payoffs before marking best responses" },
        { label: "Row Best Responses", hint: "Compare blue payoffs vertically: 2 > 1 and 5 > 4" },
        { label: "Column Best Responses", hint: "Compare red payoffs horizontally: 2 > 1 and 5 > 4" },
        { label: "Overlap & Equilibrium", hint: "Box High–High (2,2) and contrast with Low–Low (4,4)" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Rival: High", "Rival: Low"],
          rowHeaders: ["You: High", "You: Low"],
          cells: [
            [
              {
                row: "2",
                col: "2",
                rowBestResponse: true,
                colBestResponse: true,
                highlight: "equilibrium",
                revealAtStep: { rowBR: 1, colBR: 2, highlight: 3 },
              },
              {
                row: "5",
                col: "1",
                rowBestResponse: true,
                revealAtStep: { rowBR: 1 },
              },
            ],
            [
              {
                row: "1",
                col: "5",
                colBestResponse: true,
                revealAtStep: { colBR: 2 },
              },
              { row: "4", col: "4" },
            ],
          ],
          legend: {
            rowLegend: "First payoff: row player (you)",
            colLegend: "Second payoff: column player (rival)",
          },
        },
        {
          kind: "list",
          items: [
            {
              text: "High is the best response to both rival choices for each firm.",
              revealAtStep: 2,
            },
            {
              text: "High is therefore a strictly dominant strategy for each firm.",
              revealAtStep: 2,
            },
            {
              text: "The best-response marks overlap at High–High.",
              revealAtStep: 3,
            },
            {
              text: "High–High is the unique Nash equilibrium.",
              revealAtStep: 3,
            },
          ],
        },
        {
          kind: "block",
          title: "Important",
          tone: "alert",
          paragraphs: [
            "Low–Low gives both firms 4, but either firm can gain by switching alone to High and receiving 5.",
          ],
          revealAtStep: 3,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This example reviews dominance and introduces mutual best responses. It also shows that a Nash equilibrium can be collectively inferior.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 8: Dominance vs Nash ---
    {
      id: "w3-f08",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Best Responses and Nash Equilibrium",
      title: "Dominant Strategy Versus Nash Equilibrium",
      revealStages: [
        { label: "Side-by-Side Definitions", hint: "Compare a single-player dominant strategy with a full-profile Nash equilibrium" },
        { label: "Relationship", hint: "Reveal why Nash equilibrium is strictly more general" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Dominant Strategy",
              paragraphs: [
                "A strategy is best against every strategy the rival might choose.",
                "This is a property of one player's strategy.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Nash Equilibrium",
              paragraphs: [
                "Each player's selected strategy is best against the strategy actually selected by the rival.",
                "This is a property of the full strategy profile.",
              ],
            },
          ],
        },
        {
          kind: "block",
          title: "Relationship",
          tone: "alert",
          paragraphs: [
            "Every dominant-strategy equilibrium is a Nash equilibrium, but many Nash equilibria do not use dominant strategies.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The absence of a dominant strategy does not mean that the game has no prediction. Nash equilibrium is more general because best responses may depend on the rival's selected action.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 2: Three Equilibrium Patterns
    // ==================================================

    // --- Frame 9: One equilibrium ---
    {
      id: "w3-f09",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Three Equilibrium Patterns",
      title: "One Pure Equilibrium: Price Competition",
      revealStages: [
        { label: "Price Competition Matrix", hint: "Examine payoffs for Cut vs. Maintain before marking" },
        { label: "Unique Equilibrium & Lesson", hint: "Reveal Cut–Cut (2,2) and distinguish stability from desirability" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Rival: Cut", "Rival: Maintain"],
          rowHeaders: ["You: Cut", "You: Maintain"],
          cells: [
            [
              {
                row: "2",
                col: "2",
                rowBestResponse: true,
                colBestResponse: true,
                highlight: "equilibrium",
                revealAtStep: { rowBR: 1, colBR: 1, highlight: 1 },
              },
              {
                row: "4",
                col: "1",
                rowBestResponse: true,
                revealAtStep: { rowBR: 1 },
              },
            ],
            [
              {
                row: "1",
                col: "4",
                colBestResponse: true,
                revealAtStep: { colBR: 1 },
              },
              { row: "3", col: "3" },
            ],
          ],
          legend: {
            rowLegend: "First payoff: row player (you)",
            colLegend: "Second payoff: column player (rival)",
          },
        },
        {
          kind: "list",
          revealAtStep: 1,
          items: [
            "Cut is strictly dominant for both firms.",
            "Cut–Cut is the unique Nash equilibrium.",
            "Maintain–Maintain is better for both, but either firm can gain by cutting alone.",
          ],
        },
        {
          kind: "block",
          title: "Lesson",
          paragraphs: [
            "Strategic stability and collective desirability are different ideas.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This connects Nash equilibrium to the Prisoner's Dilemma from Class 2. The equilibrium is stable but inefficient.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 10: Two equilibria ---
    {
      id: "w3-f10",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Three Equilibrium Patterns",
      title: "Two Pure Equilibria: Product Standards",
      revealStages: [
        { label: "Standards Matrix", hint: "Show the compatibility game before marking best responses" },
        { label: "Two Equilibria & Prediction Problem", hint: "Reveal both coordinated equilibria (4,3) and (3,4)" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Partner: Standard A", "Partner: Standard B"],
          rowHeaders: ["You: Standard A", "You: Standard B"],
          cells: [
            [
              {
                row: "4",
                col: "3",
                rowBestResponse: true,
                colBestResponse: true,
                highlight: "equilibrium",
                revealAtStep: { rowBR: 1, colBR: 1, highlight: 1 },
              },
              { row: "1", col: "1" },
            ],
            [
              { row: "1", col: "1" },
              {
                row: "3",
                col: "4",
                rowBestResponse: true,
                colBestResponse: true,
                highlight: "equilibrium",
                revealAtStep: { rowBR: 1, colBR: 1, highlight: 1 },
              },
            ],
          ],
          legend: {
            rowLegend: "First payoff: row player (you)",
            colLegend: "Second payoff: column player (partner)",
          },
        },
        {
          kind: "list",
          revealAtStep: 1,
          items: [
            "Both coordinated outcomes are Nash equilibria.",
            "Neither player has a dominant strategy.",
            "Both prefer compatibility, but they disagree about which standard to adopt.",
          ],
        },
        {
          kind: "block",
          title: "Prediction Problem",
          tone: "alert",
          paragraphs: [
            "Equilibrium analysis identifies two stable outcomes but does not by itself determine which one will occur.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Installed base, expectations, communication, contracts, partnerships, or a focal standard may select one equilibrium.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 11: No pure equilibrium ---
    {
      id: "w3-f11",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Three Equilibrium Patterns",
      title: "No Pure Equilibrium: Competitive Positioning",
      revealStages: [
        { label: "Positioning Matrix", hint: "Show the opposing incentives before marking best responses" },
        { label: "Best-Response Cycle", hint: "Reveal that no cell has overlapping marks—no pure equilibrium exists" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Rival: Segment A", "Rival: Segment B"],
          rowHeaders: ["You: Segment A", "You: Segment B"],
          cells: [
            [
              {
                row: "1",
                col: "3",
                colBestResponse: true,
                revealAtStep: { colBR: 1 },
              },
              {
                row: "3",
                col: "1",
                rowBestResponse: true,
                revealAtStep: { rowBR: 1 },
              },
            ],
            [
              {
                row: "3",
                col: "1",
                rowBestResponse: true,
                revealAtStep: { rowBR: 1 },
              },
              {
                row: "1",
                col: "3",
                colBestResponse: true,
                revealAtStep: { colBR: 1 },
              },
            ],
          ],
          legend: {
            rowLegend: "First payoff: row player (you)",
            colLegend: "Second payoff: column player (rival)",
          },
        },
        {
          kind: "list",
          revealAtStep: 1,
          items: [
            "You prefer to target a different segment from the rival.",
            "The rival prefers to target the same segment as you.",
            "Every cell gives at least one player an incentive to change.",
            "There is no pure-strategy Nash equilibrium.",
          ],
        },
        {
          kind: "footnote",
          text: "Class 5 introduces mixed strategies for situations in which predictable pure actions cannot be stable.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "To establish that no pure equilibrium exists, check every cell and identify the profitable unilateral deviation.",
        ],
        bilingualCue: "沒有任何格子同時出現兩個最佳回應標記——每一種結果都有一方想單獨改變，為第5課混合策略鋪路。",
        suggestedMinutes: 5,
      },
    },

    // ==================================================
    // SECTION 3: Iterated Elimination
    // ==================================================

    // --- Frame 12: Elimination method ---
    {
      id: "w3-f12",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Iterated Elimination",
      title: "Iterated Elimination of Strictly Dominated Strategies",
      revealStages: [
        { label: "Core Idea & 4 Steps", hint: "Introduce the four-step IESDS procedure" },
        { label: "Key Precaution", hint: "Reveal the warning on whole strategies and weak dominance" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Core Idea",
          paragraphs: [
            "If one strategy always gives a lower payoff than another strategy, remove it and analyse the smaller game again.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Compare one player's complete strategies across every rival strategy.",
            {
              text: "Remove a ",
              accent: { role: "strong", value: "strictly dominated", after: " strategy." },
            },
            "Reconsider the reduced game for both players.",
            "Repeat until no further strict dominance is available.",
          ],
        },
        {
          kind: "block",
          title: "Important",
          tone: "alert",
          paragraphs: [
            "Eliminate an entire strategy, not an unattractive cell. Weak dominance requires more care.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The procedure can simplify a larger matrix even when no strategy is initially dominant. A strategy may become dominated only after another strategy has been removed.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 13: Worked elimination (3x3 IESDS progressive walkthrough) ---
    {
      id: "w3-f13",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Iterated Elimination",
      title: "Worked Example: Eliminate and Reconsider",
      revealStages: [
        { label: "Full 3×3 Matrix", hint: "Inspect all nine cells before eliminating any strategy" },
        { label: "Step 1: Remove Down", hint: "Down (1, 1, 0) is strictly dominated by Up (4, 3, 2)" },
        { label: "Step 2: Remove Right", hint: "With Down gone, Right (1, 3) is strictly dominated by Centre (2, 4)" },
        { label: "Step 3: Remove Middle", hint: "In the 2×2 game, Middle (3, 2) is strictly dominated by Up (4, 3)" },
        { label: "Step 4: Surviving Outcome", hint: "With Up remaining, Column chooses Left → Up–Left (4, 3)" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Left", "Centre", "Right"],
          rowHeaders: ["Up", "Middle", "Down"],
          cells: [
            [
              {
                row: "4",
                col: "3",
                highlight: "equilibrium",
                revealAtStep: { highlight: 4 },
              },
              { row: "3", col: "2" },
              { row: "2", col: "1" },
            ],
            [
              { row: "3", col: "1" },
              { row: "2", col: "4" },
              { row: "1", col: "3" },
            ],
            [
              { row: "1", col: "2" },
              { row: "1", col: "1" },
              { row: "0", col: "0" },
            ],
          ],
          eliminatedRowAtStep: [undefined, 3, 1],
          eliminatedColAtStep: [undefined, undefined, 2],
          compact: true,
        },
        {
          kind: "list",
          ordered: true,
          items: [
            {
              text: "Down is strictly dominated by Up.",
              revealAtStep: 1,
            },
            {
              text: "After removing Down, Right is strictly dominated by Centre.",
              revealAtStep: 2,
            },
            {
              text: "In the reduced game, Middle is strictly dominated by Up.",
              revealAtStep: 3,
            },
            {
              text: "With Up remaining, the column player chooses Left.",
              revealAtStep: 4,
            },
          ],
        },
        {
          kind: "block",
          title: "Surviving Prediction",
          list: {
            items: [
              {
                text: "Up–Left, with payoffs ",
                payoffPair: { row: "4", col: "3", after: "." },
              },
            ],
          },
          revealAtStep: 4,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Write the reduced matrix after every deletion. Each deletion may create a new dominance comparison that did not hold in the original game.",
        ],
        bilingualCue: "每刪除一個嚴格劣勢策略後都要重新檢視縮減後的矩陣——原本不被支配的策略可能因此變成嚴格劣勢。",
        suggestedMinutes: 6,
      },
    },

    // ==================================================
    // SECTION 4: Apply the Tools
    // ==================================================

    // --- Frame 14: Application 1 ---
    {
      id: "w3-f14",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Apply the Tools",
      title: "Application 1: A Real Pricing Battle",
      revealStages: [
        { label: "Group Task & Workflow", hint: "Assign the two-column model construction and analysis steps" },
        { label: "Guiding Question", hint: "Prompt groups to identify the business assumption driving the prediction" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Group Task",
          paragraphs: [
            "Select two real competing firms that choose prices without observing one another's current decision.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Construct the game",
              list: {
                items: [
                  "Define two or three price strategies.",
                  "Explain the payoff drivers.",
                  "Allow asymmetric firms if appropriate.",
                  "Build the payoff matrix.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Analyse the game",
              list: {
                items: [
                  "Mark best responses.",
                  "Identify dominant strategies, if any.",
                  "Identify all pure Nash equilibria.",
                  "Compare the prediction with reality.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Which business assumption drives your prediction?",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Actual student examples included delivery platforms, local food shops, electric vehicles, supermarkets, and GPU producers. The key lesson was that cost, capacity, quality, reputation, and customer sensitivity can make firms asymmetric.",
          "Students should revise the payoff ranking if the model's prediction conflicts with the business logic or observed outcome.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 15: Application 2 ---
    {
      id: "w3-f15",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Apply the Tools",
      title: "Application 2: Capacity or Product Features",
      revealStages: [
        { label: "Group Task & Dimension", hint: "Choose one strategic dimension and model the matrix" },
        { label: "Modelling Discipline", hint: "Remind groups to keep one strategic dimension unless extra choices change the prediction" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Group Task",
          paragraphs: [
            "Select two real firms and model one important competitive choice.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Choose one dimension",
              list: {
                items: [
                  "Large or small capacity",
                  "Compatible or differentiated features",
                  "Broad or focused product range",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Analyse the game",
              list: {
                items: [
                  "Construct and explain the matrix.",
                  "Mark best responses and simplify if useful.",
                  "State the prediction and managerial advice.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Keep one strategic dimension unless additional choices materially change the prediction.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Students may choose another strategic dimension if it fits their case. The examples on the slide are prompts rather than restrictions.",
          "If combining capacity and product features creates an unnecessarily large matrix, focus on the one choice that drives the managerial question.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 16: Checklist ---
    {
      id: "w3-f16",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Apply the Tools",
      title: "Checklist for the Two Application Matrices",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Build the Model",
              list: {
                items: [
                  "Real players and feasible strategies",
                  "Timing and observation stated",
                  "Payoffs supported by business logic",
                  "Asymmetry included when relevant",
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
                  "All best responses marked",
                  "Every pure equilibrium identified",
                  "Dominance or elimination justified",
                  "Prediction compared with reality",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Final Check",
          tone: "alert",
          paragraphs: [
            "Can you explain the matrix, solve it, and translate the prediction into managerial advice?",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "A strong business analysis tells the story behind the payoffs. Solving the matrix is not enough if the audience cannot understand why the ranking is reasonable.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 17: Debrief ---
    {
      id: "w3-f17",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Apply the Tools",
      title: "Application Debrief",
      revealStages: [
        { label: "Debrief Questions", hint: "Walk through the five structured debrief questions" },
        { label: "Managerial Lesson", hint: "Highlight that defending the model is harder than mechanical solving" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Did the firms have dominant strategies?",
            "How many pure-strategy Nash equilibria did the game have?",
            "Which payoff assumption created that equilibrium pattern?",
            "Did asymmetry between the firms matter?",
            "Did the prediction fit the observed market outcome?",
          ],
        },
        {
          kind: "block",
          title: "Managerial Lesson",
          paragraphs: [
            "Best-response marking is mechanical; constructing and defending the model is the demanding part.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Compare different group matrices and locate the first payoff comparison at which they disagree. That disagreement identifies the assumption that needs evidence.",
        ],
        suggestedMinutes: 6,
      },
    },

    // --- Frame 18: Optional extension ---
    {
      id: "w3-f18",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Apply the Tools",
      title: "Optional Extension: Subscription Pricing Battle",
      blocks: [
        {
          kind: "block",
          title: "Use If Time Allows, or Continue Next Class",
          paragraphs: [
            "Two streaming services simultaneously choose Premium Price or Discount Price. A discount may attract subscribers but lowers margin; premium pricing protects margin but may lose price-sensitive customers.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Construct and explain a plausible payoff matrix.",
            "Mark both players' best responses.",
            "Identify every pure-strategy Nash equilibrium.",
            "If no pure equilibrium exists, explain the cycle of deviations.",
            "State one assumption that could reverse the result.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This case may be saved for the beginning of Class 5. It provides a bridge to mixed strategies if the constructed game has no pure equilibrium.",
        ],
        suggestedMinutes: 6,
      },
    },

    // ==================================================
    // SECTION 5: Consolidate
    // ==================================================

    // --- Frame 19: Summary ---
    {
      id: "w3-f19",
      kind: "beamer-frame",
      sectionTag: "Section 5 · Consolidate",
      title: "Class 4: Main Takeaways",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Simultaneous means choosing without observing the rival's relevant action.",
            "A best response is conditional on the rival's strategy.",
            "A Nash equilibrium is a profile of mutual best responses.",
            "A game may have one, several, or no pure-strategy equilibria.",
            "Strictly dominated strategies can be removed iteratively.",
            "Equilibrium means stable, not necessarily efficient or desirable.",
            "Managerial conclusions depend on defensible payoff assumptions.",
          ],
        },
        {
          kind: "callout-line",
          text: "Construct the matrix. Mark best responses. Find every stable outcome. Defend the business logic.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close the core lesson with the four-step habit: Construct the matrix → Mark best responses → Find every stable outcome → Defend the business logic.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 20: Exit ---
    {
      id: "w3-f20",
      kind: "beamer-frame",
      sectionTag: "Section 5 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "Explain the difference between a dominant strategy and a Nash equilibrium. Why can a Nash equilibrium be undesirable?",
          ],
        },
        {
          kind: "block",
          title: "Before Class 5",
          paragraphs: [
            "Complete the assigned pre-reading on mixed strategies. Come ready to ask:",
          ],
          callout: "What should a manager do when being predictable makes the firm exploitable?",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "A good answer distinguishes a strategy that is best against every rival action from a profile in which all selected strategies are mutual best responses.",
        ],
        suggestedMinutes: 4,
      },
    },
  ],

  // ==================================================
  // OPTIONAL SUPPLEMENTARY SLIDES (Shared Website + Slides Appendix)
  // Excluded from main 20-slide count
  // ==================================================
  appendixSlides: [
    // --- Appendix S1 (Unnumbered Separator) ---
    {
      id: "w3-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Payoff interpretation, equilibrium verification, and common errors",
          note: "These slides are not part of the main Class 4 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The main Class 4 lesson ends here. Everything after this separator is optional supplementary material.",
          "The following slides explain how to read payoff pairs, distinguish ordinal rankings from monetary values, verify best responses and Nash equilibrium, and avoid common matrix-analysis errors.",
          "Use these slides for independent revision or when students need a slower explanation of what the numbers in a payoff matrix mean.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix S2 (Beamer Appendix 1) ---
    {
      id: "w3-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Meaning",
      title: "How to Read a Payoff Pair",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "General Form",
          paragraphs: [
            "In each cell, the payoff pair is written as",
          ],
          mathLines: ["(u_R, u_C),"],
          example: "where u_R is the row player's payoff and u_C is the column player's payoff.",
        },
        {
          kind: "matrix",
          colHeaders: ["Rival: High", "Rival: Low"],
          rowHeaders: ["You: High", "You: Low"],
          cells: [
            [
              { row: "2", col: "2" },
              { row: "5", col: "1" },
            ],
            [
              { row: "1", col: "5" },
              { row: "4", col: "4" },
            ],
          ],
          compact: true,
        },
        {
          kind: "list",
          items: [
            "At High–Low, the row player receives 5 and the column player receives 1.",
            "Never compare the two numbers inside one cell to decide who should change.",
            "Follow one player's payoff position while holding the rival's action fixed.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Read a cell as a complete outcome: identify the row action, the column action, the row payoff, and the column payoff.",
          "The first and second numbers belong to different players. Their scales need not be directly comparable, so 5 > 1 inside a cell does not itself identify a best response.",
          "To analyse incentives, compare first numbers vertically for the row player and second numbers horizontally for the column player.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S3 (Beamer Appendix 2) ---
    {
      id: "w3-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Meaning",
      title: "Where Do the Payoff Numbers Come From?",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Payoffs Are a Model, Not Raw Facts",
          paragraphs: [
            "The numbers summarise how much each player values each outcome, given the assumptions of the model.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Identify what each player cares about: profit, demand, capacity cost, market position, risk, or another stated objective.",
            "For each action pair, describe the business outcome before assigning a number.",
            "Rank the four outcomes separately for each player, from least to most preferred.",
            "Choose simple numbers that preserve those rankings.",
            "Revise the rankings or numbers if evidence or assumptions change.",
          ],
        },
        {
          kind: "block",
          title: "Important",
          tone: "alert",
          paragraphs: [
            "The labels 1, 2, 4, and 5 are illustrative utility scores. They are not automatically dollars, profit forecasts, or measured data.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Start with the business story, not the arithmetic. A payoff matrix compresses several consequences into one value for each player at each outcome.",
          "For the capacity example, the intended ranking is visible from the matrix: each firm values choosing High when the rival chooses Low most, Low–Low next, High–High next, and choosing Low against a High rival least.",
          "The exact numerical gaps are not derived in the current deck. For pure best-response analysis, simple scores can represent the ranking. Do not present them as empirical estimates unless a data source and measurement method are supplied.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S4 (Beamer Appendix 3) ---
    {
      id: "w3-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Meaning",
      title: "Building the Capacity Payoffs",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Outcome for one firm", "Business interpretation", "Payoff"],
          numericLastCol: true,
          rows: [
            [
              "High while rival chooses Low",
              "The firm gains the strongest position against a less aggressive rival.",
              "5",
            ],
            [
              "Low while rival chooses Low",
              "Both avoid aggressive capacity, producing a mutually preferred outcome relative to High–High.",
              "4",
            ],
            [
              "High while rival chooses High",
              "Both choose aggressively, so the outcome is stable but less attractive than mutual Low.",
              "2",
            ],
            [
              "Low while rival chooses High",
              "The firm is in the weakest position against an aggressive rival.",
              "1",
            ],
          ],
        },
        {
          kind: "block",
          title: "What the Numbers Encode",
          paragraphs: [
            "For each firm, the ranking is 5 > 4 > 2 > 1. The strategic conclusions come from these conditional rankings, not from a claim that the gaps have been estimated precisely.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This slide makes explicit the assumptions already embedded in the opening matrix. It does not add empirical claims about capacity competition.",
          "A different industry story could justify a different ordering. For example, severe excess-capacity costs or strong scale advantages could change one or more comparisons and therefore change the predicted equilibrium.",
          "If using real firms, replace illustrative scores with justified estimates or explain clearly why an ordinal ranking is the appropriate level of analysis.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S5 (Beamer Appendix 4) ---
    {
      id: "w3-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Meaning",
      title: "What Does a Payoff Number Mean?",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Ordinal Interpretation",
              paragraphs: [
                "The numbers rank outcomes from less preferred to more preferred.",
                "Only the ordering is essential for pure best-response analysis.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Cardinal or Monetary Interpretation",
              paragraphs: [
                "The numerical differences have meaning, for example utility points or profit measured in stated units.",
                "This stronger interpretation is needed for expected-payoff calculations.",
              ],
            },
          ],
        },
        {
          kind: "block",
          title: "Modelling Discipline",
          tone: "alert",
          paragraphs: [
            "A payoff matrix does not prove that its numbers are factually correct. The analyst must justify the ranking and explain the assumptions behind it.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "For pure best responses and pure Nash equilibrium, the ranking of a player's payoffs is usually sufficient. Replacing 1, 2, 4, 5 with another set that preserves every relevant ranking leaves the pure best-response structure unchanged.",
          "Class 5 averages payoffs using probabilities. That requires the numbers to support meaningful weighted averages, not merely an ordinal ranking.",
          "If the entries represent profit, revenue, market share, or a composite score, state the unit and which relevant effects are included or omitted.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S6 (Beamer Appendix 5) ---
    {
      id: "w3-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Equilibrium Verification",
      title: "Best-Response Payoff Comparisons",
      isUnnumbered: true,
      revealStages: [
        { label: "Row & Column Inequalities", hint: "Verify all four conditional comparisons explicitly" },
        { label: "Strict Dominance Conclusion", hint: "Reveal why High is strictly dominant for both players" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Row Player",
              paragraphs: [
                "Hold each column fixed and compare the first payoffs:",
              ],
              mathLines: [
                "\\text{Rival High: } 2 > 1,",
                "\\text{Rival Low: } 5 > 4.",
              ],
              example: "High is the row player's best response to either rival action.",
            },
          ],
          right: [
            {
              kind: "block",
              title: "Column Player",
              paragraphs: [
                "Hold each row fixed and compare the second payoffs:",
              ],
              mathLines: [
                "\\text{Row High: } 2 > 1,",
                "\\text{Row Low: } 5 > 4.",
              ],
              example: "High is the column player's best response to either row action.",
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-capacity-br-flow",
          compact: true,
          caption: "Visualizing all four conditional inequalities: Row (blue) and Column (rose) best-response arrows converge uniquely at (High, High).",
        },
        {
          kind: "callout-line",
          text: "The same strategy wins every conditional comparison, so High is strictly dominant for both players.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This slide makes every payoff comparison explicit. Students should be able to reproduce the four inequalities without relying only on bold formatting or colour.",
          "Strict dominance is a comparison of complete strategies. High must outperform Low against every possible action of the rival.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S7 (Beamer Appendix 6) ---
    {
      id: "w3-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Equilibrium Verification",
      title: "Nash-Equilibrium Verification",
      isUnnumbered: true,
      revealStages: [
        { label: "Unilateral Deviation Check", hint: "Test each player's unilateral deviation from (High, High)" },
        { label: "Uniqueness Conclusion", hint: "Conclude why High–High is the unique pure Nash equilibrium" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Candidate Outcome: High–High",
          paragraphs: [
            "At (High, High), each player receives 2.",
          ],
        },
        {
          kind: "list",
          items: [
            "If the row player changes alone from High to Low, its payoff falls from 2 to 1.",
            "If the column player changes alone from High to Low, its payoff falls from 2 to 1.",
            "Neither player has a profitable unilateral deviation.",
          ],
        },
        {
          kind: "block",
          title: "Conclusion",
          paragraphs: [
            "High–High is a Nash equilibrium. Because High is strictly dominant for both players, it is the unique Nash equilibrium in pure strategies.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "A Nash check starts from one cell, holds the other player's action fixed, and asks whether a unilateral change improves the deviator's own payoff.",
          "The comparison is local to the proposed outcome. Do not move both players at once when checking equilibrium.",
          "Strict dominance also establishes uniqueness here because neither player can rationally select Low in a best-response profile.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S8 (Beamer Appendix 7) ---
    {
      id: "w3-app-7",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Equilibrium Verification",
      title: "Stability Versus Joint Payoff",
      isUnnumbered: true,
      revealStages: [
        { label: "Compare High–High vs. Low–Low", hint: "Show why Low–Low pays 4 > 2 yet is unstable" },
        { label: "Key Distinction", hint: "Highlight that Nash equilibrium tests unilateral incentives, not joint payoff sum" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Rival: High", "Rival: Low"],
          rowHeaders: ["You: High", "You: Low"],
          cells: [
            [
              {
                row: "2",
                col: "2",
                rowBestResponse: true,
                colBestResponse: true,
              },
              {
                row: "5",
                col: "1",
                rowBestResponse: true,
              },
            ],
            [
              {
                row: "1",
                col: "5",
                colBestResponse: true,
              },
              { row: "4", col: "4" },
            ],
          ],
          compact: true,
        },
        {
          kind: "list",
          items: [
            "High–High is stable because neither player wants to change alone.",
            "Low–Low gives both players a higher payoff: 4 instead of 2.",
            "Low–Low is not stable because either player can switch alone to High and obtain 5.",
          ],
        },
        {
          kind: "block",
          title: "Key Distinction",
          tone: "alert",
          paragraphs: [
            "Nash equilibrium evaluates unilateral incentives. It does not maximise the sum of payoffs or guarantee that every player prefers the equilibrium to every other outcome.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This comparison explains how an equilibrium can be Pareto inferior to another outcome without ceasing to be an equilibrium.",
          "Moving from High–High to Low–Low requires both firms to change. Nash equilibrium asks whether one player can profit by changing alone while the rival stays fixed.",
          "Do not interpret the matrix as endorsing coordination between real competitors. Legal and institutional constraints remain outside this simple numerical example unless explicitly modelled.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S9 (Beamer Appendix 8) ---
    {
      id: "w3-app-8",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Common Errors",
      title: "Common Payoff Errors",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Common Error", "Better Check"],
          rows: [
            [
              "Compare the two numbers inside a cell.",
              "Compare one player's payoffs while holding the rival's action fixed.",
            ],
            [
              "Treat the largest number as a dominant strategy.",
              "A dominant strategy must win every conditional comparison.",
            ],
            [
              "Assume payoff numbers are automatically profit.",
              "State whether they are rankings, utility values, or monetary outcomes.",
            ],
            [
              "Call the highest joint payoff an equilibrium.",
              "Check each player's unilateral deviation from that cell.",
            ],
            [
              "Treat an illustrative matrix as verified fact.",
              "Defend the payoff ordering and identify assumptions that could reverse it.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Use this slide as a final revision checklist. Most errors come from reading payoff pairs incorrectly or confusing a desirable outcome with a stable one.",
          "The strongest answers separate solving the stated matrix from validating whether the matrix is a credible representation of the business situation.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S10 (Shared Key Terms Quick Reference) ---
    {
      id: "w3-app-9",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 4 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Plain-English Meaning"],
          rows: [
            [
              "Simultaneous move",
              "Players commit to actions without observing one another's current choice—defined by observation, not clock time.",
            ],
            [
              "Best response",
              "A strategy yielding the highest payoff for a player given a specific strategy chosen by the rival.",
            ],
            [
              "Pure-strategy Nash equilibrium",
              "A strategy profile of mutual best responses where no player can gain by changing strategy alone.",
            ],
            [
              "Strictly dominated strategy",
              "A strategy that yields a strictly lower payoff than another available strategy against every rival choice.",
            ],
            [
              "Iterated elimination (IESDS)",
              "Repeatedly removing strictly dominated strategies and reconsidering the reduced game until no further strict dominance remains.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Revision Tip",
          paragraphs: [
            "Always hold the rival's action fixed when marking best responses: compare first (blue) numbers vertically for Row, and second (red) numbers horizontally for Column.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared quick-reference slide appearing identically at the end of both the website notes and the Presenter Mode Appendix.",
          "Useful as a 2-minute recap before transitioning to Class 5's mixed strategies.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
