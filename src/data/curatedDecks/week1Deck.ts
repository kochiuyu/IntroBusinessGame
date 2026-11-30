import type { BeamerFrameSlide } from "./types";

export interface CuratedWeekDeck {
  weekId: number;
  mainSlides: BeamerFrameSlide[];
  appendixSlides: BeamerFrameSlide[];
}

export const WEEK1_CURATED_DECK: CuratedWeekDeck = {
  weekId: 1,
  mainSlides: [
    // --- Frame 1 ---
    {
      id: "w1-f01",
      kind: "beamer-frame",
      sectionTag: "Class 2 · Strategic Interaction",
      title: "Class 2: The Nature of Strategic Interaction",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 2: The Nature of Strategic Interaction",
          subtitle: "Strategic Games, Dominant Strategies, and the Prisoner's Dilemma",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "When your best decision depends on what someone else decides.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 1 introduced strategic interdependence. Today we return to the pricing decision and learn how to solve it systematically.",
        ],
        bilingualCue: "策略互動的本質：當你的最佳決策取決於對手的選擇。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2 ---
    {
      id: "w1-f02",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Return to the Pricing Decision",
      revealStages: [
        { label: "Setup & Matrix", hint: "Present the simultaneous pricing game and payoffs" },
        { label: "Framing Question", hint: "Reveal the central problem for today's class" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "Two competing firms choose prices simultaneously. Neither observes the other's current choice before deciding.",
          ],
        },
        {
          kind: "matrix",
          colHeaders: ["Rival: Maintain", "Rival: Cut"],
          rowHeaders: ["You: Maintain", "You: Cut"],
          cells: [
            [
              { row: "8", col: "8" },
              { row: "2", col: "12" },
            ],
            [
              { row: "12", col: "2" },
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
          text: "Can we solve this without guessing what the rival will do?",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Color is a reading aid. Payoff position, player labels, and later bold marks preserve meaning in grayscale and for students with color-vision differences.",
          "Pause on the opening question before introducing formal vocabulary: ask students what they would choose and why.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 3 ---
    {
      id: "w1-f03",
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
              "define a strategic game using players, strategies, and payoffs;",
              "read and construct a two-player payoff matrix;",
              "identify each player's best responses;",
              "identify whether a player has a dominant strategy;",
              "explain the Prisoner's Dilemma and defend its payoff assumptions.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight Outcome 5 upfront: solving a 2×2 matrix is only half the skill—constructing and defending the payoff assumptions is what separates strong executive analysis from mechanical arithmetic.",
        ],
        suggestedMinutes: 2,
      },
    },

    // --- Frame 4 ---
    {
      id: "w1-f04",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Diagnose the Game",
      title: "Diagnose the Pricing Game",
      revealStages: [
        { label: "Core Elements", hint: "Identify players, strategies, payoffs, and structure" },
        { label: "Simultaneous Rule", hint: "Clarify that simultaneous means unobserved choices, not the clock" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Players and Strategies",
              list: {
                items: [
                  { lead: "Players:", text: "two competing firms" },
                  { lead: "Strategies:", text: "maintain or cut price" },
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Payoffs and Structure",
              list: {
                items: [
                  { lead: "Payoffs:", text: "profits from each outcome" },
                  { lead: "Structure:", text: "one-shot and simultaneous" },
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Simultaneous Does Not Mean the Same Clock Time",
          paragraphs: [
            "It means that neither firm observes the other's current choice before deciding.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasize the information meaning of 'simultaneous': two firms can submit sealed bids on different days and still play a simultaneous game if neither sees the other's bid first.",
        ],
        pitfallAlert: "Students often equate 'simultaneous' with the exact same timestamp; reinforce that observability—not the clock—defines the game structure.",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 5 ---
    {
      id: "w1-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Diagnose the Game",
      title: "How to Read a Payoff Matrix",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "matrix",
              compact: true,
              colHeaders: ["Maintain", "Cut"],
              rowHeaders: ["Maintain", "Cut"],
              cells: [
                [
                  { row: "8", col: "8" },
                  { row: "2", col: "12" },
                ],
                [
                  { row: "12", col: "2" },
                  { row: "4", col: "4" },
                ],
              ],
            },
          ],
          right: [
            {
              kind: "list",
              items: [
                "The row player chooses a row.",
                "The column player chooses a column.",
                { text: "", accent: { role: "row", value: "Blue is the row player's payoff." } },
                { text: "", accent: { role: "col", value: "Red is the column player's payoff." } },
                "Compare one player's payoffs at a time.",
              ],
            },
          ],
        },
        {
          kind: "footnote",
          text: "Payoffs may be profits or ordinal numbers representing how players rank outcomes.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Walk through one off-diagonal cell aloud: (2, 12) means Row chose Maintain and got 2, while Column chose Cut and got 12.",
          "Remind students never to compare Row's number directly against Column's number when checking best responses—always compare one player's own payoffs across their available actions.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 6 ---
    {
      id: "w1-f06",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Game",
      title: "Best Response: Hold the Rival's Choice Fixed",
      revealStages: [
        { label: "Definition", hint: "Introduce the best-response rule before checking columns" },
        { label: "Case 1: Rival Maintains", hint: "Hold Rival = Maintain fixed and compare 8 vs. 12" },
        { label: "Case 2: Rival Cuts", hint: "Hold Rival = Cut fixed and compare 2 vs. 4" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Definition",
          paragraphs: [
            "A player's best response is the action giving the highest payoff for a particular action chosen by the rival.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "list",
              heading: "If the rival maintains:",
              revealAtStep: 1,
              items: [
                { text: "Maintain gives ", accent: { role: "row", value: "8", after: "." } },
                { text: "Cut gives ", accent: { role: "row", value: "12", after: "." } },
                { text: "Best response: ", accent: { role: "strong", value: "Cut", after: "." } },
              ],
            },
          ],
          right: [
            {
              kind: "list",
              heading: "If the rival cuts:",
              revealAtStep: 2,
              items: [
                { text: "Maintain gives ", accent: { role: "row", value: "2", after: "." } },
                { text: "Cut gives ", accent: { role: "row", value: "4", after: "." } },
                { text: "Best response: ", accent: { role: "strong", value: "Cut", after: "." } },
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Fix the rival's action. Then compare your own payoffs.",
          size: "lg",
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Cover one column at a time physically or with the Laser Pointer (press L) so students see we only compare blue numbers vertically within a single column.",
          "Step through Case 1 (Rival Maintains) first, let the class call out 12 > 8, then reveal Case 2 (Rival Cuts).",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 7 ---
    {
      id: "w1-f07",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Game",
      title: "Dominant Strategy",
      revealStages: [
        { label: "Definition", hint: "Introduce strict dominance" },
        { label: "Apply to Pricing Game", hint: "Verify Cut beats Maintain against every rival action" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Definition",
          paragraphs: [
            "A strategy is strictly dominant if it gives a higher payoff than every alternative, whatever the other player chooses.",
          ],
        },
        {
          kind: "list",
          revealAtStep: 1,
          items: [
            { text: "If the rival maintains, cutting gives ", accent: { role: "row", value: "12 > 8", after: "." } },
            { text: "If the rival cuts, cutting gives ", accent: { role: "row", value: "4 > 2", after: "." } },
            { text: "Therefore, ", accent: { role: "strong", value: "Cut", after: " is your strictly dominant strategy." } },
            { text: "A player may have no dominant strategy in another game." },
          ],
        },
        {
          kind: "callout-line",
          text: "Best against every rival action = dominant strategy",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Answer Frame 2's opening question explicitly here: because Cut is optimal in BOTH columns, you do not need to guess what the rival will do.",
          "Flag the fourth bullet gently: many real games have no dominant strategy, which we will analyze in Class 4.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 8 ---
    {
      id: "w1-f08",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Game",
      title: "Solving Both Firms' Decisions",
      revealStages: [
        { label: "Plain Matrix", hint: "Start with unmarked payoffs" },
        { label: "Row Best Responses", hint: "Highlight Row's best responses (12 and 4 in blue)" },
        { label: "Column Best Responses", hint: "Highlight Column's best responses (12 and 4 in red)" },
        { label: "Resulting Outcome", hint: "Box (4, 4) where both firms' best responses meet" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Rival: Maintain", "Rival: Cut"],
          rowHeaders: ["You: Maintain", "You: Cut"],
          cells: [
            [
              { row: "8", col: "8" },
              {
                row: "2",
                col: "12",
                colBestResponse: true,
                revealAtStep: { colBR: 2 },
              },
            ],
            [
              {
                row: "12",
                col: "2",
                rowBestResponse: true,
                revealAtStep: { rowBR: 1 },
              },
              {
                row: "4",
                col: "4",
                rowBestResponse: true,
                colBestResponse: true,
                highlight: "equilibrium",
                revealAtStep: { rowBR: 1, colBR: 2, highlight: 3 },
              },
            ],
          ],
          caption: "Bold colored numbers mark best responses; the green box marks the resulting outcome.",
        },
        {
          kind: "list",
          items: [
            {
              text: "",
              accent: { role: "row", value: "Cut", after: " is the row player's best response in both columns." },
              revealAtStep: 1,
            },
            {
              text: "",
              accent: { role: "col", value: "Cut", after: " is the column player's best response in both rows." },
              revealAtStep: 2,
            },
            {
              text: "Both firms therefore cut, producing payoffs ",
              payoffPair: { row: "4", col: "4", after: "." },
              revealAtStep: 3,
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Use the step-reveal button below the slide to mark Row's best responses first (compare vertically in each column), then Column's best responses (compare horizontally in each row), and finally box (4, 4).",
          "Point out that bolding + underlining + the green callout box ensure accessibility even without color.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 9 ---
    {
      id: "w1-f09",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Game",
      title: "The Prisoner's Dilemma",
      revealStages: [
        { label: "Dominant Outcome", hint: "Focus on where individual incentives lead: (4, 4)" },
        { label: "Compare Mutual Maintenance", hint: "Contrast (4, 4) against mutual price maintenance (8, 8)" },
      ],
      blocks: [
        {
          kind: "matrix",
          colHeaders: ["Rival: Maintain", "Rival: Cut"],
          rowHeaders: ["You: Maintain", "You: Cut"],
          cells: [
            [
              {
                row: "8",
                col: "8",
                highlight: "mutual",
                revealAtStep: { highlight: 1 },
              },
              { row: "2", col: "12" },
            ],
            [
              { row: "12", col: "2" },
              {
                row: "4",
                col: "4",
                highlight: "equilibrium",
              },
            ],
          ],
        },
        {
          kind: "list",
          items: [
            "Each firm has an individual incentive to cut.",
            {
              text: "Both firms therefore end at mutual price cutting: ",
              payoffPair: { row: "4", col: "4", after: "." },
            },
            {
              text: "Yet both would earn more under mutual price maintenance: ",
              payoffPair: { row: "8", col: "8", after: "." },
              revealAtStep: 1,
            },
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "The Strategic Dilemma",
          paragraphs: [
            "Individually sensible choices can produce an outcome that is worse for everyone.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Pause and ask: did either firm make a mistake? No—each firm made the best possible individual decision given the matrix, yet both landed at 4 instead of 8.",
          "Highlight that calling this a Prisoner's Dilemma requires TWO things: (1) Cut is dominant, AND (2) Mutual Maintain (8, 8) beats Mutual Cut (4, 4).",
        ],
        bilingualCue: "囚徒困境的核心：個體理性的選擇，可能導致集體較差的結果。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 10 ---
    {
      id: "w1-f10",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Game",
      title: "Individual Incentives Versus Collective Performance",
      revealStages: [
        { label: "Two Perspectives", hint: "Contrast individual incentives against collective performance" },
        { label: "Core Principle", hint: "Reveal the central takeaway line" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Individual Incentives",
              paragraphs: [
                "Each firm prefers to cut regardless of the rival's action.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              tone: "alert",
              title: "Collective Performance",
              paragraphs: [
                "Both firms would earn more if both maintained their prices.",
              ],
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "pd-pareto-space",
          compact: true,
          caption: "Payoff space: mutual price cutting (4, 4) is Nash-stable yet lies strictly inside the Pareto frontier.",
        },
        {
          kind: "callout-line",
          text: "Individually rational choices need not produce the best collective outcome.",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Keep this slide crisp and unhurried—it is the conceptual pivot of Class 2.",
          "Connect briefly to later weeks: escaping this tension requires changing the game (timing, commitment, repetition, or differentiation), not lecturing managers to be nicer.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 11 ---
    {
      id: "w1-f11",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Solve the Game",
      title: "Solving the Model Versus Checking the Model",
      revealStages: [
        { label: "Solve the Model", hint: "Mechanical step: best responses and dominance" },
        { label: "Check the Model", hint: "Executive judgment: question assumptions and payoff rankings" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Solve the Model",
              paragraphs: [
                "What follows if the stated strategies and payoffs are correct?",
                "Identify best responses and determine whether a dominant strategy exists.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              tone: "alert",
              title: "Check the Model",
              paragraphs: [
                "Are the strategies and payoff rankings credible in the actual business setting?",
                "What evidence or changed assumption could reverse the conclusion?",
              ],
              revealAtStep: 1,
            },
          ],
        },
        {
          kind: "callout-line",
          text: "A correct solution can still produce poor advice if the assumptions are wrong.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This distinction transitions us directly into the class applications.",
          "In executive consulting and MBA case exams, students earn credit not only for solving a matrix accurately, but for defending why one outcome ranks above another and stating what assumption could flip the recommendation.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 12 ---
    {
      id: "w1-f12",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application 1: Food-Delivery Vouchers",
      revealStages: [
        { label: "Scenario & Business Logic", hint: "Discuss intuitive gains and margin impact first" },
        { label: "Build & Test Model", hint: "Reveal modeling tasks and the Prisoner's-Dilemma check" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Discussion Scenario",
          paragraphs: [
            "Two delivery platforms simultaneously decide whether to offer a costly weekend voucher. A unilateral voucher may attract users, but matching vouchers reduce both platforms' margins.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "list",
              heading: "Discuss the business logic:",
              items: [
                "What can a unilateral voucher gain?",
                "What happens when both offer vouchers?",
                "What happens when neither does?",
              ],
            },
          ],
          right: [
            {
              kind: "list",
              heading: "Build the model:",
              revealAtStep: 1,
              items: [
                "Identify players and strategies.",
                "Rank the four outcomes.",
                "Construct a payoff matrix.",
                "Test for dominant strategies.",
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Does your matrix have a Prisoner's-Dilemma structure? Why?",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Give groups 6–8 minutes to rank the four outcomes in words BEFORE assigning numbers.",
          "Ask one group to argue why it IS a Prisoner's Dilemma (high switching, subsidy war) and another group to identify when it might NOT be (e.g., if vouchers expand total weekend dining demand enough that mutual vouchers still beat no vouchers).",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 13 ---
    {
      id: "w1-f13",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application 2: Investment in AI Hardware",
      revealStages: [
        { label: "Scenario & Incentives", hint: "Discuss unilateral upside and falling-behind risk first" },
        { label: "Construct & Compare", hint: "Reveal modeling steps and comparison with vouchers" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Discussion Scenario",
          paragraphs: [
            "Two competing firms simultaneously decide whether to make a large AI-hardware investment. Investing may improve capability, but matching investments are costly and may leave relative positions unchanged.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "list",
              heading: "Discuss the incentives:",
              items: [
                "What is gained by investing alone?",
                "What is lost by not matching a rival?",
                "How costly is mutual investment?",
              ],
            },
          ],
          right: [
            {
              kind: "list",
              heading: "Construct and analyse:",
              revealAtStep: 1,
              items: [
                "Define two strategies for each firm.",
                "Explain the four payoff rankings.",
                "Draw the payoff matrix.",
                "Identify any dominant strategy.",
              ],
            },
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Comparison Question",
          paragraphs: [
            "Which assumption makes this game similar to, or different from, the voucher game?",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Push students on the comparison with vouchers: vouchers are short-term price transfers, whereas AI hardware can permanently lower costs or create new industry value—so mutual investment might outperform no investment depending on productivity gains versus capex.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 14 ---
    {
      id: "w1-f14",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Checklist for the Two Application Matrices",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Construct the Game",
              list: {
                items: [
                  "Clear players and strategies",
                  "Four outcomes explained before numbered",
                  "Payoffs linked to business logic",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Analyse the Game",
              list: {
                items: [
                  "Compare one player's payoffs at a time",
                  "Test every rival action for dominance",
                  "State whether the PD label is justified",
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
            "Can another reader reconstruct the payoff ranking and identify the assumption driving your conclusion?",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Project this checklist while groups finalize their matrices on the board or worksheets.",
          "Reinforce: explain the four outcomes in words BEFORE writing numbers into the cells.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 15 ---
    {
      id: "w1-f15",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application Debrief",
      revealStages: [
        { label: "Debrief Questions", hint: "Discuss structural comparisons across groups" },
        { label: "Managerial Lesson", hint: "Reveal the key modeling takeaway" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Did the two applications produce the same strategic structure?",
            "Which payoff assumption created or removed a dominant strategy?",
            "When was the Prisoner's-Dilemma label justified?",
            "What evidence would a manager need before acting?",
          ],
        },
        {
          kind: "block",
          title: "Managerial Lesson",
          paragraphs: [
            "Solving a matrix is often easy. Constructing and defending the payoff ranking is the demanding part.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Solicit contrasting matrices from different groups to prove that different business assumptions legitimately yield different game structures.",
          "Close the debrief with the Managerial Lesson—it anchors the rest of the term.",
        ],
        suggestedMinutes: 7,
      },
    },

    // --- Frame 16 ---
    {
      id: "w1-f16",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Optional Extension: Airline Baggage Policy",
      blocks: [
        {
          kind: "block",
          title: "Use If Time Allows, or Continue Next Class",
          paragraphs: [
            "Two airlines simultaneously decide whether to charge separately for checked baggage. A fee generates ancillary revenue but may affect demand, brand position, and customer retention.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Define the players and their two strategies.",
            "Explain how each airline ranks the four outcomes.",
            "Construct a payoff matrix and test for dominant strategies.",
            "Decide whether the game is a Prisoner's Dilemma.",
            "Identify one assumption that could reverse the conclusion.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "If running short on time, assign this as a quick 5-minute reflection or jump to Appendix S2 ('Why Assumptions Matter') to contrast symmetric low-cost carriers against an asymmetric premium vs. budget pair (like Southwest's historic free-bags positioning).",
        ],
        suggestedMinutes: 6,
      },
    },

    // --- Frame 17 ---
    {
      id: "w1-f17",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Class 2: Main Takeaways",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "A strategic game identifies players, strategies, and payoffs.",
            "A payoff matrix represents the outcomes of interacting choices.",
            "A best response is the best action against a particular rival action.",
            "A dominant strategy is best against every rival action.",
            "Individually rational choices may be collectively poor.",
            "Business recommendations depend on defensible payoff assumptions.",
          ],
        },
        {
          kind: "callout-line",
          text: "Model the game. Compare payoffs. Identify dominance. Question the assumptions.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Recap the four-verb closing mantra cleanly: Model → Compare → Identify → Question.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 18 ---
    {
      id: "w1-f18",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "Give one business example of strategic interdependence. Identify the players and strategies, and explain how one player's action changes the other's payoff.",
          ],
        },
        {
          kind: "block",
          title: "Before Class 3",
          paragraphs: ["Complete the pre-reading on sequential moves. Come ready to ask:"],
          callout: "What changes when one player moves first and the other observes that action?",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Collect the Exit Ticket in the final 3 minutes of class.",
          "Point students to the Optional Appendix (switch to Appendix in the top bar) for independent revision on payoff construction, strict vs. weak dominance, and sensitivity checks.",
        ],
        suggestedMinutes: 4,
      },
    },
  ],

  appendixSlides: [
    // --- Appendix Separator (Unnumbered) ---
    {
      id: "w1-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Payoff interpretation, dominance checks, and common modelling errors",
          note: "These slides are not part of the main Class 2 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The main Class 2 lesson ends here. Everything after this separator is optional supplementary material.",
          "The following slides explain where the pricing-game payoffs come from, verify the dominant-strategy comparisons, and clarify the assumptions behind the Prisoner's-Dilemma classification.",
          "Use these slides for independent revision or when students need a slower explanation of payoff construction and dominance.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix S1 ---
    {
      id: "w1-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Dominance Taxonomy",
      title: "Strict, Weak, and No Dominance",
      isUnnumbered: true,
      revealStages: [
        { label: "Dominance Cases", hint: "Compare strict, weak, and no dominance" },
        { label: "Common Error", hint: "Reveal the frequent single-cell trap" },
      ],
      blocks: [
        {
          kind: "table",
          headers: ["Case", "Comparison of A with B", "Conclusion"],
          rows: [
            [
              "Strict dominance",
              "A gives a higher payoff than B against every rival choice.",
              "A is strictly dominant.",
            ],
            [
              "Weak dominance",
              "A is never worse and is better against at least one rival choice.",
              "A is weakly dominant.",
            ],
            [
              "No dominance",
              "A is better against one rival choice, while B is better against another.",
              "Neither dominates.",
            ],
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-dominance-comparison",
          compact: true,
          caption: "Strict dominance stays strictly above across all columns; weak dominance ties at least once; crossing lines mean no dominance.",
        },
        {
          kind: "block",
          tone: "alert",
          title: "Common Error",
          paragraphs: [
            "A strategy is not dominant merely because it produces the single highest payoff somewhere in the matrix.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasize the Common Error: students frequently spot the largest number in the whole table and mistakenly call that row 'dominant' without checking the other column.",
        ],
        pitfallAlert: "Always test EVERY column (for Row) or EVERY row (for Column) before declaring dominance.",
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S2 ---
    {
      id: "w1-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Modelling Judgment",
      title: "Why Assumptions Matter",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Possible Logic A",
              paragraphs: [
                "Fee revenue is large, switching is limited, and both airlines face similar incentives.",
                "Charging may be dominant and generate a Prisoner's-Dilemma-type outcome.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Possible Logic B",
              paragraphs: [
                "One airline has premium positioning and gains differentiation value from including baggage.",
                "The airlines may have asymmetric payoffs and different best responses.",
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Same question, different defensible models, different recommendations.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Pairs directly with Frame 16 (Airline Baggage Policy): show how identical industry questions support distinct matrices once brand positioning and switching costs are stated explicitly.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S3 ---
    {
      id: "w1-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Construction",
      title: "Where Do the Pricing Payoffs Come From?",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Payoffs Are a Model, Not Raw Facts",
          paragraphs: [
            "The values summarise how each firm ranks the four pricing outcomes. They may be interpreted as illustrative profit indices, but they are not estimated accounting profits.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Start from the profit under mutual price maintenance.",
            "Add the gain from cutting while the rival maintains.",
            "Subtract the loss from maintaining while the rival cuts.",
            "Account for the margin damage when both firms cut.",
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Important",
          paragraphs: [
            "The strategic result depends on the ranking 12 > 8 > 4 > 2, not on a claim that these exact values have been measured.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This slide makes explicit that the matrix is illustrative. The numbers encode a business story about customer capture and margin erosion.",
          "For pure best-response and dominance analysis, another set of values gives the same result if it preserves every relevant conditional comparison.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S4 ---
    {
      id: "w1-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Decomposition",
      title: "Building the Pricing Payoffs",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          numericLastCol: true,
          headers: ["Outcome for one firm", "Illustrative business interpretation", "Payoff"],
          rows: [
            [
              "Cut while rival maintains",
              "Mutual-maintenance benchmark 8 plus a customer-capture gain of 4.",
              "12",
            ],
            [
              "Both maintain",
              "Both preserve price and margin; use this as the benchmark outcome.",
              "8",
            ],
            [
              "Both cut",
              "Competitive discounting reduces the benchmark by 4 through lower margins.",
              "4",
            ],
            [
              "Maintain while rival cuts",
              "Margin is preserved partly, but lost demand reduces the benchmark by 6.",
              "2",
            ],
          ],
        },
        {
          kind: "block",
          title: "What the Numbers Encode",
          paragraphs: [
            "The firm prefers unilateral cutting most, mutual maintenance next, mutual cutting next, and maintaining against a price-cutting rival least.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The decomposition is illustrative and chosen to reproduce the stated payoffs. It is not an empirical estimate of a particular market.",
          "In an applied case, the components should be supported by evidence on demand response, margin, capacity, customer loyalty, and the duration of the price change.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S5 ---
    {
      id: "w1-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Formal Verification",
      title: "Dominance and Prisoner's-Dilemma Verification",
      isUnnumbered: true,
      revealStages: [
        { label: "Best-Response Checks", hint: "Verify strict dominance via 12 > 8 and 4 > 2" },
        { label: "Dilemma Check & Ordering", hint: "Verify collective loss 8 > 4 and T > R > P > S" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Best-Response Checks",
              paragraphs: [
                "If the rival maintains:",
                "If the rival cuts:",
                "Cut is therefore strictly dominant.",
              ],
              mathLines: ["12 > 8", "4 > 2"],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Dilemma Check",
              revealAtStep: 1,
              paragraphs: [
                "Mutual maintenance gives each firm 8. Mutual cutting gives each firm 4.",
                "Both prefer mutual maintenance to the dominant-strategy outcome.",
              ],
              mathLines: ["8 > 4"],
            },
          ],
        },
        {
          kind: "block",
          tone: "alert",
          title: "Complete Ordering",
          revealAtStep: 1,
          mathLines: ["T = 12 > R = 8 > P = 4 > S = 2"],
          paragraphs: [
            "This is the ordering required by the illustrated Prisoner's Dilemma.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The two conditional comparisons establish strict dominance. The comparison between mutual maintenance and mutual cutting establishes the collective loss.",
          "Do not label a real price competition a Prisoner's Dilemma until all four rankings are defended.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S6 ---
    {
      id: "w1-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Sensitivity Analysis",
      title: "What Could Reverse the Pricing Result?",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Changed assumption", "Possible effect on the payoff ranking"],
          rows: [
            [
              "Customers respond weakly to a unilateral price cut",
              "The payoff 12 may fall, so cutting may no longer beat maintaining when the rival maintains.",
            ],
            [
              "Capacity limits prevent serving captured demand",
              "The gain from unilateral cutting may be smaller.",
            ],
            [
              "Discounting causes severe margin or brand damage",
              "Mutual cutting may become still less attractive, and unilateral cutting may also lose appeal.",
            ],
            [
              "Strong differentiation or customer loyalty",
              "Maintaining against a cutting rival may be less damaging than represented by payoff 2.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Managerial Lesson",
          paragraphs: [
            "Solve the stated matrix first. Then test the customer-response, margin, capacity, and positioning assumptions that generated it.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "These are modelling sensitivity checks, not factual claims about a named firm or market.",
          "The purpose is to identify which business evidence would be required before turning the illustrative matrix into managerial advice.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S7 (Shared Key Terms Quick Reference) ---
    {
      id: "w1-app-7",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 2 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Plain-English Meaning"],
          rows: [
            [
              "Strategic game",
              "A situation defined by players, available strategies, and payoffs where each player's outcome depends on what others choose.",
            ],
            [
              "Simultaneous move",
              "Each player chooses without observing the other player's current action (about information, not clock time).",
            ],
            [
              "Best response",
              "The action giving a player the highest payoff for a specific action chosen by the rival.",
            ],
            [
              "Strictly dominant strategy",
              "An action that gives a strictly higher payoff than every alternative, no matter what the rival chooses.",
            ],
            [
              "Prisoner's Dilemma",
              "A game where individual dominant strategies lead to an outcome that leaves every player worse off than mutual cooperation.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Revision Tip",
          paragraphs: [
            "Every concept in Class 2 connects back to one discipline: write down the players, actions, and payoffs first, then check best responses one rival action at a time.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared quick-reference slide appearing identically at the end of both the website notes and the Presenter Mode Appendix.",
          "Useful as a 2-minute recap before transitioning into Class 3's sequential-move games.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
