import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK6_CURATED_DECK: CuratedWeekDeck = {
  weekId: 6,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w6-f01",
      kind: "beamer-frame",
      sectionTag: "Class 7 · Repeated Games",
      title: "Class 7: Repeated Games",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 7: Repeated Games",
          subtitle: "Cooperation, Punishment, and the Value of the Future",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "Future interaction can change what is rational today.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 6 studied actions today that change future payoffs. Class 7 reverses the perspective: anticipated future rewards and punishments change current behaviour.",
        ],
        bilingualCue: "重複博弈的核心：未來的策略互動，會反過來改變今天的理性選擇。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: Transition ---
    {
      id: "w6-f02",
      kind: "beamer-frame",
      sectionTag: "Transition",
      title: "From Class 6 to Class 7",
      revealStages: [
        { label: "Commitment vs. Repetition", hint: "Compare Class 6 upfront commitment with Class 7 repeated interaction" },
        { label: "Core Contrast", hint: "Highlight how repetition makes the future discipline the present" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 6: Commitment",
              list: {
                items: [
                  "Act now",
                  "Change future incentives",
                  "Influence a later response",
                  "Restrict future flexibility",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 7: Repetition",
              list: {
                items: [
                  "Play a stage game repeatedly",
                  "Observe past behaviour",
                  "Reward cooperation",
                  "Punish deviation",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Commitment changes the future game; repetition makes the future discipline the present.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Contrast the direction of influence: Class 6 acts today to change tomorrow; Class 7 uses tomorrow's stakes to discipline today.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 3: Opening Decision ---
    {
      id: "w6-f03",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Decision: Price Competition Again",
      revealStages: [
        { label: "Stage Game Matrix", hint: "Present the Maintain vs. Discount payoffs before recalling the one-shot result" },
        { label: "One-Shot vs. Repeated Question", hint: "Contrast Discount–Discount equilibrium with Maintain–Maintain cooperation" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Stage Game",
          paragraphs: [
            "Two firms simultaneously choose Maintain or Discount in every period.",
          ],
        },
        {
          kind: "matrix",
          colHeaders: ["Rival: Maintain", "Rival: Discount"],
          rowHeaders: ["You: Maintain", "You: Discount"],
          cells: [
            [
              {
                row: "4",
                col: "4",
                highlight: "mutual",
                revealAtStep: { highlight: 1 },
              },
              {
                row: "1",
                col: "5",
                colBestResponse: true,
                revealAtStep: { colBR: 1 },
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
                row: "2",
                col: "2",
                rowBestResponse: true,
                colBestResponse: true,
                highlight: "equilibrium",
                revealAtStep: { rowBR: 1, colBR: 1, highlight: 1 },
              },
            ],
          ],
          legend: {
            rowLegend: "First payoff: row player",
            colLegend: "Second payoff: column player",
          },
        },
        {
          kind: "list",
          revealAtStep: 1,
          items: [
            "In a one-shot game, Discount is strictly dominant.",
            "Discount–Discount is the unique Nash equilibrium.",
            "Maintain–Maintain gives both firms a higher payoff.",
          ],
        },
        {
          kind: "callout-line",
          text: "Can future interaction sustain Maintain–Maintain today?",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Briefly confirm the one-shot Prisoner's Dilemma result: 5 > 4 and 2 > 1 make Discount strictly dominant, trapping both firms at (2, 2).",
          "Pose the central question of Class 7: when this same stage game is played period after period, can future stakes sustain (4, 4)?",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 4: Learning Outcomes ---
    {
      id: "w6-f04",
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
              "distinguish a stage game from a repeated game;",
              "explain why a known final period unravels cooperation;",
              "compare finite, indefinite, and infinite horizons;",
              "describe grim trigger and tit for tat;",
              "interpret the discount factor δ;",
              "calculate the minimum δ that sustains cooperation.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight the arc: stage vs. repeated game → finite unraveling → indefinite/infinite horizon → grim trigger & tit for tat → discount factor math → real buyer–supplier applications.",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: Repeated Interaction
    // ==================================================

    // --- Frame 5: Stage Game vs. Repeated Game ---
    {
      id: "w6-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Repeated Interaction",
      title: "Stage Game Versus Repeated Game",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Stage Game",
              paragraphs: ["The strategic interaction played in one period."],
              list: {
                items: [
                  "Same players",
                  "Same available actions",
                  "One-period payoffs",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Repeated Game",
              paragraphs: ["The stage game is played again over time."],
              list: {
                items: [
                  "Past actions are observed",
                  "Current actions affect future responses",
                  "Total payoff includes future periods",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The linkage across periods creates reputation, reward, and punishment.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasise that repeating a game without observing past actions would just be separate one-shot games; observability across periods is what connects today to tomorrow.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 6: Finite Unraveling ---
    {
      id: "w6-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Repeated Interaction",
      title: "Why a Known Final Period Unravels Cooperation",
      revealStages: [
        { label: "Final Period", hint: "No future punishment exists in the final period, so both Discount" },
        { label: "Unraveling Backward", hint: "Step backward from the final period all the way to period 1" },
        { label: "Backward-Induction Result", hint: "Reveal the general finite-horizon Prisoner's Dilemma conclusion" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "In the final period, there is no future punishment, so both firms Discount.",
            {
              text: "One period earlier, both know the final period will end in Discount–Discount.",
              revealAtStep: 1,
            },
            {
              text: "Therefore, maintaining today cannot protect tomorrow's cooperation.",
              revealAtStep: 1,
            },
            {
              text: "The same reasoning moves backward to the first period.",
              revealAtStep: 1,
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "finite-unraveling",
          compact: true,
          caption: "Backward induction propagates defection from known final period T all the way back to Period 1.",
        },
        {
          kind: "block",
          title: "Backward-Induction Result",
          tone: "alert",
          paragraphs: [
            "In a finitely repeated Prisoner's Dilemma with a known final period, the one-shot outcome repeats in every period.",
          ],
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class applied the same backward-induction logic from sequential games to a two-day, three-day, and general finite repeated game.",
        ],
        bilingualCue: "已知最後一期沒有未來的懲罰，雙方必會降價；向後歸納層層回推，導致每一期的合作全面瓦解。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 7: Three Horizons ---
    {
      id: "w6-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Repeated Interaction",
      title: "Three Ways to Model the Horizon",
      blocks: [
        {
          kind: "table",
          headers: ["Horizon", "Meaning", "Strategic Implication"],
          rows: [
            [
              "Finite, known end",
              "Everyone knows the final period",
              "Last-period logic can unravel cooperation",
            ],
            [
              "Indefinite",
              "Interaction continues next period with some probability",
              "No certain final period; future discipline may matter",
            ],
            [
              "Infinite",
              "A theoretical model with no terminal period",
              "Convenient representation of an ongoing relationship",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "The key is not literal immortality; it is the absence of a known final interaction.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Reassure practical business students: infinite horizon is simply the mathematical shorthand for an ongoing relationship whose exact ending date is unknown.",
        ],
        suggestedMinutes: 3,
      },
    },

    // ==================================================
    // SECTION 2: Strategies and Patience
    // ==================================================

    // --- Frame 8: Two Strategies ---
    {
      id: "w6-f08",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Strategies and Patience",
      title: "Two Repeated-Game Strategies",
      revealStages: [
        { label: "Grim Trigger vs. Tit for Tat", hint: "Compare permanent punishment with responsive mirroring" },
        { label: "Core Trade-off", hint: "Contrast stronger deterrence against easier recovery from mistakes" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Grim Trigger",
              list: {
                items: [
                  "Begin by cooperating.",
                  "Continue while nobody deviates.",
                  "After any deviation, punish forever.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Tit for Tat",
              list: {
                items: [
                  "Begin by cooperating.",
                  "Copy the rival's previous action.",
                  "Punishment can end after cooperation resumes.",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Trade-off",
          tone: "alert",
          paragraphs: [
            "Grim trigger creates a stronger deterrent; tit for tat is more forgiving and may recover more easily from mistakes.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight that both strategies are history-dependent rules, not fixed one-period actions.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 9: Discount Factor ---
    {
      id: "w6-f09",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Strategies and Patience",
      title: "The Discount Factor δ",
      blocks: [
        {
          kind: "block",
          title: "Interpretation",
          paragraphs: [
            "The discount factor measures how strongly a player values future payoffs relative to current payoffs.",
          ],
        },
        {
          kind: "list",
          items: [
            { text: "", math: "0 \\leq \\delta \\leq 1." },
            "A larger δ means greater patience or a more likely continuation.",
            "A smaller δ means short-sightedness or an uncertain future relationship.",
            { text: "A payoff next period worth 4 today contributes", math: "4\\delta." },
            { text: "A payoff two periods later contributes", math: "4\\delta^2." },
          ],
        },
        {
          kind: "callout-line",
          text: "Cooperation is easier when the future matters more.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Point out both economic interpretations of δ: time preference (patience / cost of capital) AND probability that the relationship continues next period.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 10: Value of Cooperating Forever ---
    {
      id: "w6-f10",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Strategies and Patience",
      title: "The Value of Cooperating Forever",
      revealStages: [
        { label: "Discounted Stream", hint: "Write the infinite stream 4 + 4δ + 4δ² + ..." },
        { label: "Geometric Sum", hint: "Reveal the closed form V_C = 4 / (1 − δ)" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Maintain–Maintain Gives 4 Every Period",
          paragraphs: [
            "Discounted cooperation stream:",
          ],
          mathLines: ["V_C = 4 + 4\\delta + 4\\delta^2 + 4\\delta^3 + \\cdots"],
          mathPosition: "after",
        },
        {
          kind: "math",
          tex: "\\boxed{V_C = \\frac{4}{1 - \\delta}}",
          caption: "Solving for geometric sum",
          revealAtStep: 1,
        },
        {
          kind: "list",
          items: [
            "The first 4 is today's payoff.",
            "Future 4s are discounted by increasing powers of δ.",
            "This is an infinite geometric series.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class showed the subtraction proof for the geometric-series formula. The detailed proof is retained in the appendix rather than the main lesson.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 11: Value of Deviating Once ---
    {
      id: "w6-f11",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Strategies and Patience",
      title: "The Value of Deviating Once",
      revealStages: [
        { label: "Deviation Path", hint: "Gain 5 today, then face Grim Trigger punishment (2 every period after)" },
        { label: "Discounted Value V_D", hint: "Reveal V_D = 5 + 2δ / (1 − δ) and the immediacy vs. delay insight" },
      ],
      blocks: [
        {
          kind: "block",
          title: "One-Time Gain Followed by Grim Punishment",
          paragraphs: [
            "A unilateral Discount gives 5 today. From the next period onward, both firms Discount and the deviator receives 2 each period.",
          ],
        },
        {
          kind: "math",
          tex: "\\begin{aligned} V_D &= 5 + 2\\delta + 2\\delta^2 + 2\\delta^3 + \\cdots \\\\ &= 5 + \\frac{2\\delta}{1 - \\delta}. \\end{aligned}",
          revealAtStep: 1,
        },
        {
          kind: "callout-line",
          text: "Temptation is immediate; punishment is delayed.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Check why the second term has 2δ in the numerator: punishment begins next period (period 1), not today (period 0).",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 12: Minimum Discount Factor ---
    {
      id: "w6-f12",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Strategies and Patience",
      title: "When Can Grim Trigger Sustain Cooperation?",
      revealStages: [
        { label: "V_C(δ) vs. V_D(δ)", hint: "Compare present values of cooperation and one-shot deviation across δ" },
        { label: "Threshold δ* = 1/3", hint: "Solve for the exact crossing point δ ≥ 1/3 where V_C = V_D = 6" },
        { label: "Cooperation Zone", hint: "Highlight the patient cooperation zone and economic interpretation" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "No-Deviation Condition",
              paragraphs: [
                "Cooperation is sustainable when its value is at least as large as the value of deviating:",
              ],
              mathLines: [
                "\\frac{4}{1 - \\delta} \\geq 5 + \\frac{2\\delta}{1 - \\delta}.",
              ],
              mathPosition: "after",
            },
            {
              kind: "math",
              tex: "\\boxed{\\delta \\geq \\frac{1}{3}}",
              caption: "Solving for critical patience δ*",
              revealAtStep: 1,
            },
            {
              kind: "block",
              title: "Interpretation",
              tone: "alert",
              paragraphs: [
                "If the future is important enough, the loss of future cooperation outweighs the one-period gain from discounting.",
              ],
              revealAtStep: 2,
            },
          ],
          right: [
            {
              kind: "tikz-diagram",
              diagramId: "grim-delta",
              caption: "Cooperation value V_C(δ) overtakes defection value V_D(δ) at δ* = 1/3 (present value = 6).",
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Point students to the Optional Supplementary slides for the full line-by-line algebra and the general formula δ ≥ (T − R)/(T − P).",
        ],
        bilingualCue: "當折現因子 δ ≥ 1/3，未來長期合作價值的損失將大於今日單次降價的短期暴利，合作得以維持。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 13: Why Focus on Grim Trigger? ---
    {
      id: "w6-f13",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Strategies and Patience",
      title: "Why Focus on Grim Trigger?",
      revealStages: [
        { label: "Harshness Benchmark", hint: "Explain why Grim Trigger sets the benchmark minimum discount factor" },
        { label: "Cost of Harshness", hint: "Highlight fragility under imperfect observation or mistakes" },
      ],
      blocks: [
        {
          kind: "list",
          items: [
            "It uses the harshest simple punishment in the pricing game.",
            "A harsher punishment can sustain cooperation at a lower discount factor.",
            "Therefore, grim trigger provides a clean benchmark for the minimum patience needed under severe punishment.",
            "A forgiving rule changes the recovery path; its threshold must be calculated rather than assumed.",
          ],
        },
        {
          kind: "block",
          title: "But Harshness Has a Cost",
          tone: "alert",
          paragraphs: [
            "If actions are observed imperfectly, permanent punishment can destroy cooperation after a mistake or false signal.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Remind students not to assume a forgiving strategy automatically has a strictly higher or lower threshold without computing its exact payoff stream—see the Tit-for-Tat calculation in the Appendix!",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 14: Monitoring and Recovery ---
    {
      id: "w6-f14",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Strategies and Patience",
      title: "Monitoring and Recovery",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Monitoring Problem",
              list: {
                items: [
                  "Secret discounts may be hidden.",
                  "Low demand may resemble cheating.",
                  "Quality or effort may be difficult to verify.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Recovery Problem",
              list: {
                items: [
                  "Permanent punishment may be excessive.",
                  "Forgiveness helps recover from errors.",
                  "Measurable performance supports credible responses.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Effective repeated relationships need observation, attribution, and a workable path back to cooperation.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connect monitoring noise directly to real business practice: transparent KPIs, third-party audits, and time-limited warning stages prevent accidental permanent price wars.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 3: Applications
    // ==================================================

    // --- Frame 15: Application 1 ---
    {
      id: "w6-f15",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application 1: Long-Term Buyer–Supplier Relationship",
      blocks: [
        {
          kind: "block",
          title: "Group Task",
          paragraphs: [
            "Model a buyer choosing Pay on Time or Delay Payment and a supplier choosing High Quality or Low Quality.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Build the stage game",
              list: {
                items: [
                  "Explain all four payoff cells.",
                  "Identify the cooperative outcome.",
                  "Identify each player's temptation.",
                  "Identify the punishment outcome.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Analyse repetition",
              list: {
                items: [
                  "Calculate the minimum δ.",
                  "Use two conditions if payoffs are asymmetric.",
                  "Identify which player is more likely to deviate.",
                  "Compare the threshold with the business setting.",
                ],
              },
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Prompt groups to explain why Pay on Time / High Quality is mutually beneficial yet vulnerable to short-term cheating on either side.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 16: Application 2 ---
    {
      id: "w6-f16",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application 2: Asymmetric Relationships",
      revealStages: [
        { label: "Dual Conditions", hint: "Explain why asymmetric buyer and supplier payoffs require two separate δ checks" },
        { label: "Managerial Question", hint: "Ask which side is tempted more now vs. loses more if the relationship ends" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Why Two Conditions May Be Needed",
          paragraphs: [
            "A powerful buyer and a dependent supplier may have different cooperative payoffs, temptation gains, punishment payoffs, and discount factors.",
          ],
        },
        {
          kind: "list",
          items: [
            "Calculate the buyer's no-deviation condition.",
            "Calculate the supplier's no-deviation condition.",
            "Cooperation requires both conditions to hold.",
            "The player with the higher threshold is harder to discipline.",
          ],
        },
        {
          kind: "block",
          title: "Managerial Question",
          tone: "alert",
          paragraphs: [
            "Which side has more to gain from cheating now, and which side has more to lose from ending the relationship?",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Student presentations applied this logic to branded buyers and manufacturers, technology buyers and memory suppliers, construction contracts, supermarkets, fitness services, and outsourced video editing.",
        ],
        suggestedMinutes: 8,
      },
    },

    // --- Frame 17: Checklist ---
    {
      id: "w6-f17",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Checklist for a Strong Repeated-Game Application",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Build the Model",
              list: {
                items: [
                  "Real players and repeated action",
                  "Defensible stage-game payoffs",
                  "Clear cooperative and punishment outcomes",
                  "Monitoring assumptions stated",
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
                  "Cooperation and deviation values correct",
                  "Minimum δ calculated",
                  "Asymmetry handled when relevant",
                  "Threshold compared with the real relationship",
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
            "Can you explain where the payoff numbers come from and why the proposed punishment is credible and observable?",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Remind groups that computing δ* is only half the answer—interpreting whether the firm's real-world patience and continuation probability exceed δ* is what creates managerial value.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 18: Application Debrief ---
    {
      id: "w6-f18",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Application Debrief",
      revealStages: [
        { label: "Debrief Questions", hint: "Walk through the five repeated-game debrief questions" },
        { label: "Managerial Lesson", hint: "Highlight that cooperation requires both incentives and institutions" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "What is the one-period temptation to deviate?",
            "What future payoff is lost after deviation?",
            "Which player requires the larger discount factor?",
            "Is the proposed punishment credible and sufficiently observable?",
            "Would forgiveness improve the relationship under noisy information?",
          ],
        },
        {
          kind: "block",
          title: "Managerial Lesson",
          paragraphs: [
            "Cooperation depends on both incentives and institutions: future value, monitoring, punishment, and recovery.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Draw out institutional levers students discover: escrow/milestone payments, faster order frequency (raising effective δ), quality audits, and clear grace periods.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 19: Optional Extension ---
    {
      id: "w6-f19",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Applications",
      title: "Optional Extension: Design a Repeated Relationship",
      blocks: [
        {
          kind: "block",
          title: "Use If Time Allows, or Continue Next Class",
          paragraphs: [
            "Select a real repeated relationship, such as retailer–supplier, platform–creator, employer–contractor, government–vendor, or competing firms.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Construct and defend the stage-game payoff matrix.",
            "Specify grim trigger or a more forgiving response rule.",
            "Calculate the minimum discount factor for every tempted player.",
            "Explain monitoring errors and how cooperation can recover.",
            "Recommend one change that lowers the required threshold.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Great synthesis exercise: ask groups specifically for item 5—an operational change that lowers the binding player's threshold δ*.",
        ],
        suggestedMinutes: 6,
      },
    },

    // ==================================================
    // SECTION 4: Consolidate
    // ==================================================

    // --- Frame 20: Main Takeaways ---
    {
      id: "w6-f20",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Class 7: Main Takeaways",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "A repeated game links today's action to future responses.",
            "A known final period can unravel cooperation through backward induction.",
            "An indefinite or infinite horizon allows future discipline to matter.",
            "Grim trigger is harsh; tit for tat is more forgiving.",
            "The discount factor captures patience and continuation value.",
            "Cooperation is sustainable when its discounted value exceeds deviation value.",
            "Monitoring and recovery determine whether the strategy works in practice.",
          ],
        },
        {
          kind: "callout-line",
          text: "Define the stage game. Specify punishment. Compare future values. Interpret the threshold.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close the core lesson with the four-step workflow: Define the stage game → Specify punishment → Compare future values → Interpret the threshold.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 21: Exit Ticket ---
    {
      id: "w6-f21",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "Why does a known final period undermine cooperation? In the pricing game, what does δ ≥ 1/3 mean economically?",
          ],
        },
        {
          kind: "block",
          title: "Managerial Reflection",
          paragraphs: [
            "What can a firm change to make cooperation easier without relying on an excessively harsh punishment?",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "A strong exit-ticket answer links δ ≥ 1/3 directly to weighing the immediate gain (5 − 4 = 1) against the discounted stream of lost future cooperation (4 − 2 = 2 per period).",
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
      id: "w6-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Pricing payoff derivation, geometric-series & threshold proofs, Tit-for-Tat analysis, and common errors",
          note: "These slides are not part of the main Class 7 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The main Class 7 lesson ends here. Everything after this separator is optional supplementary material.",
          "The following slides unpack the pricing payoffs, prove the geometric series and threshold algebra step by step, compare Grim Trigger vs. Tit for Tat (including the exact Tit-for-Tat calculation and subgame-perfection caveat), and review common errors.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix S2 (Beamer Appendix 1) ---
    {
      id: "w6-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Payoff Construction",
      title: "Deriving the Pricing Payoffs",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Maintain outcomes",
              list: {
                items: [
                  {
                    text: "Maintain–Maintain, ",
                    payoffPair: {
                      row: "4",
                      col: "4",
                      after: ": both protect margin and share demand.",
                    },
                  },
                  {
                    text: "Maintain–Discount, ",
                    payoffPair: {
                      row: "1",
                      col: "5",
                      after: ": the discounter captures customers; the maintainer loses demand.",
                    },
                  },
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Discount outcomes",
              list: {
                items: [
                  {
                    text: "Discount–Maintain, ",
                    payoffPair: {
                      row: "5",
                      col: "1",
                      after: ": the row firm captures customers through a unilateral discount.",
                    },
                  },
                  {
                    text: "Discount–Discount, ",
                    payoffPair: {
                      row: "2",
                      col: "2",
                      after: ": both protect volume but sacrifice margin.",
                    },
                  },
                ],
              },
            },
          ],
        },
        {
          kind: "footnote",
          text: "The values are illustrative rankings; a real application should derive them from price, demand, margin, and customer switching.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connects each cell of the pricing stage game directly to margin protection, customer switching, and volume preservation.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S3 (Beamer Appendix 2) ---
    {
      id: "w6-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Discounting & Thresholds",
      title: "Geometric-Series Derivation",
      isUnnumbered: true,
      revealStages: [
        { label: "Write V_C and δV_C", hint: "Align the two infinite series so terms from δ onward match" },
        { label: "Subtract & General Formula", hint: "Solve (1 − δ)V_C = 4 and state the general geometric-series rule" },
      ],
      blocks: [
        {
          kind: "math",
          tex: "\\begin{aligned} V_C &= 4 + 4\\delta + 4\\delta^2 + \\cdots, \\\\ \\delta V_C &= 4\\delta + 4\\delta^2 + 4\\delta^3 + \\cdots. \\end{aligned}",
        },
        {
          kind: "math",
          tex: "(1 - \\delta)V_C = 4, \\qquad \\boxed{V_C = \\frac{4}{1 - \\delta}}.",
          caption: "Subtracting gives",
          revealAtStep: 1,
        },
        {
          kind: "block",
          title: "General Formula",
          paragraphs: ["For |r| < 1,"],
          mathLines: ["a + ar + ar^2 + \\cdots = \\frac{a}{1 - r}."],
          mathPosition: "after",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Walk through the subtraction trick once slowly—it also immediately explains why 2δ + 2δ² + ⋯ equals 2δ/(1 − δ) with first term a = 2δ.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S4 (Beamer Appendix 3) ---
    {
      id: "w6-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Discounting & Thresholds",
      title: "Solving the Threshold Step by Step",
      isUnnumbered: true,
      blocks: [
        {
          kind: "math",
          tex: "\\begin{aligned} \\frac{4}{1 - \\delta} &\\geq 5 + \\frac{2\\delta}{1 - \\delta} \\\\ 4 &\\geq 5(1 - \\delta) + 2\\delta \\\\ 4 &\\geq 5 - 3\\delta \\\\ 3\\delta &\\geq 1 \\\\ \\delta &\\geq \\frac{1}{3}. \\end{aligned}",
        },
        {
          kind: "block",
          title: "Interpretation",
          tone: "alert",
          paragraphs: [
            "The continuation value must be large enough to offset the immediate gain of 5 − 4 = 1.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Multiplying both sides by (1 − δ) preserves the inequality because 0 ≤ δ < 1 implies 1 − δ > 0.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S5 (Beamer Appendix 4) ---
    {
      id: "w6-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Discounting & Thresholds",
      title: "General Grim-Trigger Threshold",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Let",
          paragraphs: [
            "R be the cooperative payoff, T the one-period temptation payoff, and P the punishment payoff.",
          ],
        },
        {
          kind: "math",
          tex: "\\frac{R}{1 - \\delta} \\geq T + \\frac{\\delta P}{1 - \\delta} \\quad\\Longleftrightarrow\\quad \\delta \\geq \\frac{T - R}{T - P}.",
        },
        {
          kind: "list",
          items: [
            "Cooperation is easier when R is larger.",
            "Cooperation is harder when the temptation gain T − R is larger.",
            "A lower punishment payoff P strengthens deterrence.",
          ],
        },
        {
          kind: "block",
          title: "Scope",
          tone: "alert",
          paragraphs: [
            "This formula applies to grim trigger with a constant punishment payoff. A different response rule requires its own continuation-value calculation.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Check comparative statics intuitively: raising R or lowering P lowers the minimum δ; raising short-term temptation T raises the minimum δ.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S6 (Beamer Appendix 5) ---
    {
      id: "w6-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Discounting & Thresholds",
      title: "Symmetric and Asymmetric Thresholds",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Symmetric Game",
              paragraphs: [
                "Both players have the same R, T, and P.",
                "One condition checks both players.",
              ],
              mathLines: ["\\delta \\geq \\frac{T - R}{T - P}."],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Asymmetric Game",
              paragraphs: ["Calculate separately:"],
              mathLines: [
                "\\delta_1 \\geq \\frac{T_1 - R_1}{T_1 - P_1},",
                "\\delta_2 \\geq \\frac{T_2 - R_2}{T_2 - P_2}.",
              ],
              mathPosition: "after",
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Both players' conditions must hold for mutual cooperation to persist.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Directly supports Application 2 (asymmetric buyer–supplier relationships): if both share a common δ, cooperation requires δ ≥ max(δ₁*, δ₂*).",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S7 (Beamer Appendix 6) ---
    {
      id: "w6-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Tit for Tat",
      title: "Grim Trigger Versus Tit for Tat",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["", "Grim Trigger", "Tit for Tat"],
          rows: [
            ["Initial action", "Cooperate", "Cooperate"],
            [
              "Response",
              "Punish forever after deviation",
              "Copy the rival's previous action",
            ],
            ["Strength", "Strong deterrence", "Forgiving and responsive"],
            [
              "Weakness",
              "Fragile under mistakes",
              "May create retaliation cycles",
            ],
            [
              "Threshold",
              "Lower under severe punishment",
              "Often requires greater patience",
            ],
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-grim-vs-tft",
          compact: true,
          caption: "After a single-period deviation at t = 2, Grim Trigger punishes permanently whereas Tit for Tat retaliates once and restores cooperation.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Side-by-side summary table comparing deterrence strength, error resilience, and patience requirements.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S8 (Beamer Appendix 7) ---
    {
      id: "w6-app-7",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Tit for Tat",
      title: "Exact Tit-for-Tat Calculation",
      isUnnumbered: true,
      revealStages: [
        { label: "Alternating Stream", hint: "Show the alternating payoff sequence 5, 1, 5, 1, ... under exact Tit for Tat" },
        { label: "Threshold Check", hint: "Compare V_C against V_D^TFT = (5 + δ)/(1 − δ²) to obtain δ ≥ 1/3" },
      ],
      blocks: [
        {
          kind: "block",
          title: "After One Unilateral Deviation",
          paragraphs: [
            "Exact Tit for Tat makes each player copy the rival's previous action. The original deviator's payoff stream becomes",
            "because play alternates between (D, M) and (M, D).",
          ],
          mathLines: ["5,\\ 1,\\ 5,\\ 1,\\ldots"],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Continue cooperating",
              mathLines: ["V_C = \\frac{4}{1 - \\delta}"],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Deviate under exact Tit for Tat",
              mathLines: [
                "V_D^{TFT} = 5 + \\delta + 5\\delta^2 + \\delta^3 + \\cdots = \\frac{5 + \\delta}{1 - \\delta^2}",
              ],
            },
          ],
        },
        {
          kind: "math",
          tex: "V_C \\geq V_D^{TFT} \\quad\\Longleftrightarrow\\quad \\boxed{\\delta \\geq \\frac{1}{3}}",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The punishment payoff for the original deviator is 1 in the next period, not 2. A payoff of 2 would describe mutual Discount rather than exact Tit for Tat.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix S9 (Beamer Appendix 8) ---
    {
      id: "w6-app-8",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Tit for Tat",
      title: "What the Tit-for-Tat Check Establishes",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Cooperative-Path Incentive Check",
          paragraphs: [
            "The calculation shows when a player prefers not to initiate a deviation from mutual cooperation.",
          ],
        },
        {
          kind: "block",
          title: "Important Qualification",
          tone: "alert",
          paragraphs: [
            "This condition alone does not establish that exact Tit for Tat is subgame perfect. Incentives must also be checked after asymmetric histories and along the alternating punishment path.",
          ],
        },
        {
          kind: "list",
          items: [
            "Exact Tit for Tat may create repeated retaliation after one deviation or mistake.",
            "A reset or forgiveness convention changes the strategy and its payoff stream.",
            "Always specify the complete history-dependent response rule before calculating a threshold.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Crucial rigor note for advanced students: verifying no deviation on the cooperative path is necessary, while subgame perfection also requires verifying incentives after a deviation occurs.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S10 (Beamer Appendix 9) ---
    {
      id: "w6-app-9",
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
              "Repeat the one-shot matrix without a history-dependent strategy.",
              "Specify how future play changes after cooperation or deviation.",
            ],
            [
              "Ignore the final period in a finite game.",
              "Solve the final period and work backward.",
            ],
            [
              "Add future payoffs without discounting.",
              "Weight period t by δ^t.",
            ],
            [
              "Use one condition in an asymmetric relationship.",
              "Check every player with an incentive to deviate.",
            ],
            [
              "Assume punishment is perfectly triggered.",
              "State monitoring, attribution, and recovery assumptions.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Final revision checklist: the most common mistakes are forgetting to specify the history-dependent strategy or omitting the second player's δ threshold in asymmetric cases.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S11 (Shared Key Terms Quick Reference) ---
    {
      id: "w6-app-10",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 7 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Plain-English Meaning"],
          rows: [
            [
              "Stage vs. repeated game",
              "A stage game is one period's interaction; a repeated game plays it over time with observed history linking today to future responses.",
            ],
            [
              "Finite unraveling",
              "With a known final period, one-shot defection in the last round ripples backward to period 1 via backward induction.",
            ],
            [
              "Discount factor (δ)",
              "Weight between 0 and 1 capturing patience and continuation probability; period-t payoffs are weighted by δ^t.",
            ],
            [
              "Grim Trigger vs. Tit for Tat",
              "Grim Trigger punishes forever after any deviation (strong deterrence, fragile to noise); Tit for Tat mirrors the rival's last move (more forgiving).",
            ],
            [
              "Cooperation threshold",
              "Under Grim Trigger, cooperation holds when δ ≥ (T − R)/(T − P); in asymmetric games, every tempted player's condition must hold.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Revision Tip",
          paragraphs: [
            "Always write V_C and V_D explicitly from the specified response rule rather than blindly plugging into (T − R)/(T − P).",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared quick-reference slide appearing identically at the end of both the website notes and the Presenter Mode Appendix.",
          "Wraps up the first six weeks of complete-information strategic interaction before moving to asymmetric information and bargaining.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
