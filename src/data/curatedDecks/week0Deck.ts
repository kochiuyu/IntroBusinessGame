import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK0_CURATED_DECK: CuratedWeekDeck = {
  weekId: 0,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w0-f01",
      kind: "beamer-frame",
      sectionTag: "Class 1 · Course Orientation",
      title: "Class 1: Course Overview and Strategic Diagnosis",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 1: Course Overview & Strategic Diagnosis",
          subtitle: "Methodological Foundations and the Whole-Course Roadmap",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "Make better decisions when other decision-makers are thinking too.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 1 establishes the guiding mental model and five-step strategic diagnosis discipline applied across all 10 core modules and the Class 12 Executive Synthesis.",
          "Anchor the entire course on one motto: make better decisions when other decision-makers are thinking too.",
        ],
        bilingualCue: "課程全景導覽核心宗旨：當其他決策者也在深謀遠慮時，做出更優決策。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: Opening Problem ---
    {
      id: "w0-f02",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Question: Why Does Strategy Fail in Isolation?",
      revealStages: [
        { label: "Isolated vs. Interactive", hint: "Compare single-actor optimization with interdependent strategy" },
        { label: "Core Premise", hint: "Highlight how your move shifts rivals' incentives and loops back to you" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Decisions in Isolation",
              tone: "alert",
              list: {
                items: [
                  "Assumes prices, competitors, and partner behaviour stay fixed.",
                  "Standard financial DCF or static SWOT treats market conditions as passive.",
                  "Often triggers unexpected price wars, retaliation, or adverse selection.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Strategic Interaction",
              list: {
                items: [
                  "Recognizes that rivals, suppliers, and customers are rational thinkers too.",
                  "Your action changes what others want to do next.",
                  "Their optimal response changes what is best for you today.",
                ],
              },
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "decision-vs-game",
          compact: true,
          caption: "Decision theory optimizes against a passive world; game theory closes the strategic feedback loop.",
        },
        {
          kind: "callout-line",
          text: "Your decision changes the incentives of others; their strategic response changes your optimal decision.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Ask executives to recall a time a promising pricing cut or capacity expansion failed because a competitor reacted immediately. That gap is why strategic diagnosis precedes spreadsheets.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 3: Learning Outcomes ---
    {
      id: "w0-f03",
      kind: "beamer-frame",
      sectionTag: "Learning Outcomes",
      title: "Course Orientation Objectives",
      blocks: [
        {
          kind: "block",
          title: "By the end of Class 1, you should be able to:",
          list: {
            ordered: true,
            items: [
              "explain what game theory is—and clear away common misconceptions;",
              "apply the 5-Step Strategic Diagnosis Framework before picking any model;",
              "choose between a Payoff Matrix (Normal Form) and a Game Tree (Extensive Form);",
              "see how Classes 2–11 and Class 12 fit into one three-phase executive playbook;",
              "adopt the course study discipline, assessment standards, and academic integrity policy.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Keep Class 1 crisp and operational: students leave knowing how every weekly module is structured and how to prepare for class.",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: STRATEGIC MINDSET
    // ==================================================

    // --- Frame 4: What Game Theory Is (and Is Not) ---
    {
      id: "w0-f04",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Strategic Mindset",
      title: "What Game Theory Is — and Is Not",
      revealStages: [
        { label: "Core Contrast", hint: "Compare disciplined strategic reasoning against three common myths" },
        { label: "Bottom Line", hint: "Reinforce that game theory is a diagnostic framework" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "What Game Theory IS",
              list: {
                items: [
                  "A disciplined conceptual and analytical framework for interacting decisions.",
                  "A way to anticipate rational responses before committing capital.",
                  "A tool to detect stable equilibria and destructive traps (like price wars).",
                  "A method to structure incentives, commitments, auctions, and deals.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "What Game Theory Is NOT",
              tone: "alert",
              list: {
                items: [
                  "Not a bag of manipulative tricks to 'defeat' rivals at all costs.",
                  "Not a magical guarantee that one winning move always exists.",
                  "Not abstract mathematics detached from executive P&L realities.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Game theory is a disciplined diagnostic framework, not a collection of tricks.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Dispel both extremes early: game theory is neither cynical manipulation nor pure abstract math—it is practical executive reasoning under interdependence.",
        ],
        bilingualCue: "博弈論既不是操縱對手的權謀技巧，也不是脫離商業現實的純數學，而是分析互動決策的嚴謹診斷框架。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 5: Six Strategic Questions Driving This Course ---
    {
      id: "w0-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Strategic Mindset",
      title: "Six Business Questions Driving This Course",
      blocks: [
        {
          kind: "table",
          headers: ["Strategic Arena", "Core Executive Question", "Modules"],
          rows: [
            [
              "Price Wars",
              "Why do rational firms cut prices even when a price war destroys joint industry profits?",
              "Classes 2 & 4",
            ],
            [
              "Preemption & Commitment",
              "When does a billion-dollar capital investment deter rival entry, and when does it backfire?",
              "Classes 3 & 6",
            ],
            [
              "Auctions & Allocations",
              "How should a company bid for spectrum, land, or search ads—and how should sellers design rules?",
              "Classes 8 & 9",
            ],
            [
              "Bargaining Power",
              "What determines value capture in M&A acquisitions, supplier negotiations, or VC term sheets?",
              "Class 10",
            ],
            [
              "Asymmetric Information",
              "How do markets prevent lemons collapse and design credible warranties, screening, and effort pay?",
              "Class 11",
            ],
            [
              "Whole-Course Integration",
              "How do executives diagnose which model governs a complex live dilemma across stages?",
              "Class 12",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Show students that every single week answers a concrete boardroom question rather than an artificial puzzle.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 2: THE DIAGNOSTIC FRAMEWORK
    // ==================================================

    // --- Frame 6: The 5-Step Strategic Diagnosis Framework ---
    {
      id: "w0-f06",
      kind: "beamer-frame",
      sectionTag: "Section 2 · The Diagnostic Framework",
      title: "The 5-Step Strategic Diagnosis Framework",
      revealStages: [
        { label: "Steps 1–3: Setup", hint: "Define Decision, Game, and Structure before calculating" },
        { label: "Steps 4–5: Solve & Advise", hint: "Predict Equilibrium and state a Recommendation with boundary check" },
        { label: "Modelling Principle", hint: "State the core discipline: diagnose first, model second" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            {
              lead: "Decision:",
              text: "Who must decide what? Pin down the exact strategic choice facing the leader.",
            },
            {
              lead: "Game:",
              text: "Who are the players, and what actions are realistically available to each?",
            },
            {
              lead: "Structure:",
              text: "What are the timing (simultaneous vs. sequential), information transparency, and payoffs?",
            },
            {
              lead: "Analysis:",
              text: "What responses, dominant strategies, or equilibria does the model predict?",
              revealAtStep: 1,
            },
            {
              lead: "Recommendation:",
              text: "What should the decision-maker do, and what critical assumption could reverse the conclusion?",
              revealAtStep: 1,
            },
          ],
        },
        {
          kind: "block",
          title: "Modelling Discipline Principle",
          tone: "alert",
          paragraphs: [
            "Select the model only after diagnosing the strategic problem.",
          ],
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Every case from Class 2 through Class 12 follows this exact five-step cadence: Decision → Game → Structure → Analysis → Recommendation.",
        ],
        bilingualCue: "五步驟策略診斷框架：決策焦點 → 參與者與行動 → 時序與資訊結構 → 均衡推演 → 建議與關鍵假設檢驗。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 7: Two Core Strategic Representations ---
    {
      id: "w0-f07",
      kind: "beamer-frame",
      sectionTag: "Section 2 · The Diagnostic Framework",
      title: "Two Core Representations: Payoff Matrix vs. Game Tree",
      revealStages: [
        { label: "Matrix vs. Tree", hint: "Compare Normal Form simultaneous tables with Extensive Form sequential trees" },
        { label: "Selection Rule", hint: "Emphasize that representation must mirror actual timing and information" },
      ],
      blocks: [
        {
          kind: "table",
          headers: ["Tool", "Formal Representation", "When to Use", "Introduced"],
          rows: [
            [
              "Payoff Matrix",
              "Normal / Strategic Form table of interacting choices",
              "Players choose without observing one another's current moves (simultaneous decisions)",
              "Class 2",
            ],
            [
              "Game Tree",
              "Extensive Form decision nodes, branches, and terminal payoffs",
              "Decisions occur in sequence, and later players observe earlier actions",
              "Class 3",
            ],
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "matrix-vs-tree",
          compact: true,
          caption: "Normal Form maps simultaneous moves into a payoff matrix; Extensive Form maps sequential moves into a decision tree.",
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Simultaneous Examples",
              paragraphs: [
                "Quarterly price cuts, sealed-bid tenders, competing ad budgets, or parallel R&D capex.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Sequential Examples",
              paragraphs: [
                "Market entry followed by incumbent retaliation, capacity preemption, or alternating-offer bargaining.",
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The representation must match the timing and information structure of the actual business decision.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasize early that 'simultaneous' means choosing without observing the rival's move—not necessarily acting at the exact same minute on the clock.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 8: Orientation Case ---
    {
      id: "w0-f08",
      kind: "beamer-frame",
      sectionTag: "Section 2 · The Diagnostic Framework",
      title: "Orientation Case: Allocating $20M in a Software Duopoly",
      revealStages: [
        { label: "Scenario & Map", hint: "Present the $20M capital allocation dilemma between incumbent and startup" },
        { label: "Diagnostic Insight", hint: "Reveal why backward inducting rival responses changes the capital plan" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "As CSO of a mid-sized enterprise software firm, you must allocate $20M in R&D and go-to-market capital. A well-capitalized incumbent dominates enterprise accounts with high switching costs, while a venture-backed startup aggressively discounts in SMB.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "1. Diagnose Players & Responses",
              list: {
                items: [
                  "Attack enterprise → incumbent's dominant response is defensive bundling.",
                  "Chase SMB on price → triggers a destructive Bertrand price war with the startup.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "2. Strategic Positioning",
              revealAtStep: 1,
              list: {
                items: [
                  "Target mid-market workflow automation where neither rival holds a dominant incentive to match.",
                  "Align capital with a defensible equilibrium niche rather than static DCF assumptions.",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Key Diagnosis Lesson",
          tone: "alert",
          paragraphs: [
            "Never evaluate capital investments in a vacuum. Always backward induct each rival's best response to your entry.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This orientation mini-case previews the Class 1 Case Challenge tab so students immediately experience how the 5-Step Diagnosis Framework outperforms isolated SWOT or DCF projections.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 9: Why Assumptions Matter ---
    {
      id: "w0-f09",
      kind: "beamer-frame",
      sectionTag: "Section 2 · The Diagnostic Framework",
      title: "Why Assumptions Matter as Much as Solutions",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "What a Clear Model Does",
              list: {
                items: [
                  "Strips away noise to expose the core tension.",
                  "Reveals exact conditions under which an outcome is stable.",
                  "Makes hidden executive beliefs explicit and testable.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "What Reverses a Prediction",
              tone: "alert",
              list: {
                items: [
                  "Changing timing from simultaneous to sequential.",
                  "Moving from a one-shot deal to repeated interaction.",
                  "Introducing private quality, asymmetric patience, or commitment costs.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Always pair your recommendation with the one boundary assumption that could reverse it.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Throughout Classes 2–12, Step 5 of every recommendation asks students to state what assumption could overturn their advice. That habit is what turns models into executive judgment.",
        ],
        suggestedMinutes: 3,
      },
    },

    // ==================================================
    // SECTION 3: COURSE ROADMAP & STANDARDS
    // ==================================================

    // --- Frame 10: Whole-Course Architecture ---
    {
      id: "w0-f10",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Course Roadmap & Standards",
      title: "Whole-Course Architecture: Three Phases + Synthesis",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Phase I: Map the Game (C2–C4)",
              list: {
                items: [
                  "C2: Interdependence & dilemmas",
                  "C3: Sequential trees & SPE",
                  "C4: Simultaneous Nash & oligopoly",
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
                  "C5: Mixed strategies & indifference",
                  "C6: Commitment & credibility",
                  "C7: Repeated games & patience (δ)",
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
                  "C8–C9: Auctions & smart design",
                  "C10: Bargaining & package deals",
                  "C11: Asymmetric information",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Class 12 · Course Conclusion & Executive Synthesis",
          paragraphs: [
            "Integrates Classes 2–11 through the Five-Gate Master Diagnostic Checklist, 10-Class Formula Ledger, Multi-Stage Capstone Integration, and Second-Order Incentive Audits.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Give students the 30,000-foot view of the 12-module journey from Class 1 orientation through Class 12 capstone synthesis.",
        ],
        bilingualCue: "全課程四大支柱：建立賽局地圖（第2–4課）、重塑對手行為（第5–7課）、設計拍賣談判與資訊機制（第8–11課）、全局實戰整合（第12課）。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 11: Assessment & Academic Integrity ---
    {
      id: "w0-f11",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Course Roadmap & Standards",
      title: "Assessment Architecture and Academic Integrity",
      blocks: [
        {
          kind: "table",
          headers: ["Component", "Focus & Format", "Weight"],
          rows: [
            [
              "Continuous Assessment",
              "Weekly in-class cases, strategic mapping, simulations, negotiations, and discussions",
              "40%",
            ],
            [
              "Team Project",
              "Strategic interaction analysis of a recent real-world business news event",
              "20%",
            ],
            [
              "Final Examination",
              "Open-book, case-based examination testing diagnosis, modelling, and judgment",
              "40%",
            ],
          ],
          numericLastCol: true,
        },
        {
          kind: "block",
          title: "AI Policy (Approach 1)",
          tone: "alert",
          paragraphs: [
            "AI tools may not be used in graded learning activities or assessments. All submitted analysis must reflect independent student reasoning.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Be explicit about both the assessment weights (40 / 20 / 40) and Approach 1 AI policy on Day 1 so expectations are completely transparent.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 12: How to Study & Master Game Theory ---
    {
      id: "w0-f12",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Course Roadmap & Standards",
      title: "How to Study and Master Game Theory",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            {
              lead: "Attempt before reading:",
              text: "Answer every visible strategic dilemma yourself before revealing the solution or step-by-step walk-through.",
            },
            {
              lead: "Reconstruct from scratch:",
              text: "Rebuild the payoff matrix, game tree, or equilibrium calculation on blank paper without looking.",
            },
            {
              lead: "Perturb one assumption:",
              text: "Change timing, patience, or payoffs and test whether the predicted equilibrium flips.",
            },
            {
              lead: "Write the executive sentence:",
              text: "End every exercise with a crisp one-sentence recommendation plus its critical boundary condition.",
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Fluency comes from building matrices and trees yourself, not from passively reading finished answers.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Encourage students to use the website's Step-by-Step mode and Interactive Labs actively—testing parameter changes themselves builds intuition far faster than passive reading.",
        ],
        suggestedMinutes: 3,
      },
    },

    // ==================================================
    // SECTION 4: CONSOLIDATE
    // ==================================================

    // --- Frame 13: Class 1 Main Takeaways ---
    {
      id: "w0-f13",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Class 1: Main Takeaways",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Core Strategic Mindset",
              list: {
                items: [
                  "Strategy fails when you ignore rival responses.",
                  "Game theory is disciplined diagnosis, not manipulation.",
                  "Representations must match real timing and information.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Analytical Habit",
              list: {
                items: [
                  "Apply the 5-Step Diagnosis Framework every week.",
                  "Diagnose structure before selecting a model.",
                  "Always state the assumption that could reverse your call.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Diagnose the game. Match the timing. Test the assumptions. State a clear executive recommendation.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Summarize Class 1 cleanly before launching directly into Class 2's Pricing Game and Prisoner's Dilemma.",
        ],
        suggestedMinutes: 2,
      },
    },

    // --- Frame 14: Before Class 2 ---
    {
      id: "w0-f14",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Before Class 2: Preparation Checklist",
      blocks: [
        {
          kind: "block",
          title: "Before Our First Core Session",
          paragraphs: [
            "Review the 5-Step Strategic Diagnosis Framework and try the Class 1 Software Duopoly Case Challenge before inspecting the solution.",
          ],
        },
        {
          kind: "block",
          title: "Looking Ahead to Class 2: The Nature of Strategic Interaction",
          paragraphs: [
            "We enter Phase I with a 2×2 Pricing Game—learning how to map players, actions, and payoffs, solve best responses, identify strictly dominant strategies, and diagnose the Prisoner's Dilemma.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Point students directly to Class 2 so the transition from Course Orientation to Module 1 is seamless.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],

  // ==================================================
  // OPTIONAL SUPPLEMENTARY SLIDES (SHARED ACROSS WEB & PRESENTER)
  // ==================================================
  appendixSlides: [
    // --- Appendix Separator ---
    {
      id: "w0-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Complete 12-module roadmap, timing test, case memo template, and orientation terms",
          note: "These slides are not part of the main Class 1 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Reference slides for students reviewing the complete syllabus map, timing diagnostics, memo structure, and beginner pitfalls.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix 1: Complete 12-Module Syllabus Map ---
    {
      id: "w0-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Syllabus & Roadmap",
      title: "Supplementary: Complete 12-Module Syllabus Map (Classes 1–12)",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Phase", "Modules", "Core Focus"],
          rows: [
            [
              "Orientation",
              "Class 1",
              "Strategic diagnosis mindset, 5-Step Framework, matrix vs. tree, assessment & AI policy",
            ],
            [
              "Phase I · Map",
              "Classes 2–4",
              "Dominance & Prisoner's Dilemma (C2), Sequential Trees & SPE (C3), Simultaneous Nash, IESDS & Oligopoly (C4)",
            ],
            [
              "Phase II · Shape",
              "Classes 5–7",
              "Mixed Strategies & Indifference (C5), Commitment & Credibility (C6), Repeated Play, δ & Forgiveness (C7)",
            ],
            [
              "Phase III · Design",
              "Classes 8–11",
              "Auction Bidding (C8), Smart Auction Design (C9), Bargaining & Deal Packages (C10), Asymmetric Information (C11)",
            ],
            [
              "Synthesis",
              "Class 12",
              "Five-Gate Diagnostic Tree, 10-Class Formula Ledger, Multi-Stage Capstone & Second-Order Incentive Audits",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Quick orientation map showing how every week connects to the course arc.",
        ],
        suggestedMinutes: 2,
      },
    },

    // --- Appendix 2: Simultaneous vs. Sequential Timing Test ---
    {
      id: "w0-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Representation Guide",
      title: "Supplementary: Simultaneous vs. Sequential — Quick Timing Test",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Question to Ask", "If YES → Use Normal Form (Matrix)", "If YES → Use Extensive Form (Tree)"],
          rows: [
            [
              "Do players choose without observing the rival's current action?",
              "Simultaneous game — even if decisions occur on different days.",
              "—",
            ],
            [
              "Does a later mover observe an earlier action before choosing?",
              "—",
              "Sequential game — solve backward from the final decision node.",
            ],
            [
              "Does one player make an irreversible, visible move first?",
              "—",
              "Sequential commitment — check subgame credibility (C3 & C6).",
            ],
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-timing-diagnostic",
          compact: true,
          caption: "Use information flow—whether a player observes the rival's move first—to choose Matrix, Tree, or Commitment analysis.",
        },
        {
          kind: "block",
          title: "Key Distinction",
          tone: "alert",
          paragraphs: [
            "Timing in game theory is about information flow, not wall-clock timestamps.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "A sealed tender submitted Monday by Firm A and Wednesday by Firm B is still simultaneous because neither sees the other's bid.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix 3: Weekly Case Memo Template ---
    {
      id: "w0-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Study & Assessment Guide",
      title: "Supplementary: How to Structure Every Weekly Case Memo",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Step", "What to Write in 1–2 Crisp Sentences"],
          rows: [
            ["1. Decision", "Name the focal executive and the concrete choice on the table."],
            ["2. Game", "List the interacting players and their realistic strategic options."],
            ["3. Structure", "State timing (simultaneous/sequential), horizon, information, and payoff logic."],
            ["4. Analysis", "Show best responses, backward induction, or equilibrium conditions clearly."],
            ["5. Recommendation", "Give one actionable decision plus the key assumption that could flip it."],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Students who follow this five-line structure consistently outperform long unstructured essays on both weekly memos and the open-book final exam.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix 4: Common Early Pitfalls ---
    {
      id: "w0-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Study & Assessment Guide",
      title: "Supplementary: Common Early Pitfalls to Avoid",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Early Pitfall", "Better Executive Habit"],
          rows: [
            [
              "Treating every business game as zero-sum.",
              "Look for joint surplus creation and mutual gains (C2, C7, C10).",
            ],
            [
              "Assuming rivals stay passive after you act.",
              "Check every rival's best response to your proposed move.",
            ],
            [
              "Choosing matrix vs. tree by calendar time.",
              "Check who observes what before deciding.",
            ],
            [
              "Jumping to a model before diagnosing the problem.",
              "Always run Steps 1–3 (Decision, Game, Structure) first.",
            ],
            [
              "Stopping after finding one equilibrium.",
              "Test which underlying assumption could reverse your recommendation.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Catching these five habits in Class 1 saves weeks of confusion across the term.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix 5: Shared Class 1 Key Terms Quick Reference ---
    {
      id: "w0-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 1 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Precise Meaning in Class 1"],
          rows: [
            [
              "Strategic Interdependence",
              "A setting where your optimal choice depends on what other rational decision-makers choose.",
            ],
            [
              "5-Step Strategic Diagnosis",
              "Standardized workflow: Decision → Game → Structure → Analysis → Recommendation.",
            ],
            [
              "Normal Form (Payoff Matrix)",
              "Tabular representation for simultaneous moves where players act without seeing rivals' current actions.",
            ],
            [
              "Extensive Form (Game Tree)",
              "Branching node representation for sequential moves where later players observe earlier actions.",
            ],
            [
              "Equilibrium",
              "A stable outcome in which each player's chosen action is a best response to the others' actions.",
            ],
            [
              "Boundary Condition",
              "The critical underlying assumption (timing, payoffs, horizon, or information) whose shift reverses the recommendation.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared orientation glossary aligned identically across the website Lecture Material page and Presenter Mode.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
