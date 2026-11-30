import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK10_CURATED_DECK: CuratedWeekDeck = {
  weekId: 10,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w10-f01",
      kind: "beamer-frame",
      sectionTag: "Class 11 · Asymmetric Information",
      title: "Class 11: Asymmetric Information",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 11: Asymmetric Information",
          subtitle: "Adverse Selection, Moral Hazard, Signalling, and Screening",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "When one side knows something the other side cannot observe, markets and contracts can change dramatically.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The actual class introduced asymmetric information after the Class 10 bargaining exercise and interactive game review.",
          "The main Class 11 focus was qualitative: adverse selection, moral hazard, signalling, screening, warranties, certification, reputation, and incentive design.",
        ],
        bilingualCue: "當一方掌握對方無法觀察的關鍵資訊時，市場配置與合約結構會發生根本改變。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: Transition ---
    {
      id: "w10-f02",
      kind: "beamer-frame",
      sectionTag: "Transition",
      title: "From Class 10 to Class 11",
      revealStages: [
        { label: "Bargaining vs. Hidden Info", hint: "Contrast known bargaining structure with hidden quality or effort" },
        { label: "Core Question", hint: "Ask whether parties even know the same relevant facts before dividing value" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 10: Bargaining",
              list: {
                items: [
                  "Parties know the bargaining structure.",
                  "They divide value through offers and packages.",
                  "Patience and fallback options affect bargaining power.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 11: Hidden Information",
              list: {
                items: [
                  "One side may know quality, risk, or ability.",
                  "Effort or risk-taking may be hidden after agreement.",
                  "Contracts and institutions try to reveal or control information.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Before dividing value, ask whether the parties even know the same relevant facts.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 10 assumed complete information about the surplus and structure. Class 11 relaxes that assumption to examine what happens when critical facts are private.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 3: Class 10 Application Debrief ---
    {
      id: "w10-f03",
      kind: "beamer-frame",
      sectionTag: "Debrief",
      title: "Class 10 Application Debrief: The Fintech Bargain",
      revealStages: [
        { label: "Class Discussion", hint: "Compare what students modelled with the hidden uncertainties revealed" },
        { label: "Bridge to Class 11", hint: "Connect fintech quality and action uncertainty to asymmetric information" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "What Students Modelled",
              list: {
                items: [
                  "Technology value and cooperative surplus",
                  "Startup runway and bank patience",
                  "Alternative financing or buyers",
                  "Acquisition, minority investment, or partnership",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "What the Discussion Revealed",
              list: {
                items: [
                  "Technology quality is uncertain.",
                  "Management quality is uncertain.",
                  "The bank cannot observe every future action.",
                  "Deal structure can shift risk and incentives.",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Bridge to Class 11",
          tone: "alert",
          paragraphs: [
            "Bargaining becomes harder when one side knows more about quality, risk, or future behaviour than the other side.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The recording began with student fintech presentations. Students discussed runway, alternative finance, acquisition structure, staged payments, licensing, and management quality. Those examples naturally motivate asymmetric information.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 4: Opening Decision ---
    {
      id: "w10-f04",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Decision: What Would You Pay for an Unknown Used Device?",
      revealStages: [
        { label: "Pooled Expected Value", hint: "Compute the 50–50 expected buyer value of HK$6,000" },
        { label: "Selection Question", hint: "Ask who stays in the market once buyers offer HK$6,000" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "Half the devices are high quality and worth HK$10,000 to buyers. Half are low quality and worth HK$2,000. Buyers cannot observe quality before purchase.",
          ],
        },
        {
          kind: "math",
          tex: "0.5(10{,}000) + 0.5(2{,}000) = \\text{HK}\\$6{,}000.",
          caption: "Expected value before anyone exits:",
        },
        {
          kind: "block",
          title: "Question",
          tone: "alert",
          paragraphs: [
            "If high-quality owners require more than HK$6,000 to sell, who remains in the market after buyers offer HK$6,000?",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This follows the used-car and two-quality examples discussed in class. The key insight is that the original average changes when high-quality sellers exit.",
        ],
        bilingualCue: "在沒有人退出前，買家的期望價值是 HK$6,000；但如果高品質賣家不願以 HK$6,000 出售，留在市場裡的樣本結構就會改變。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 5: Learning Outcomes ---
    {
      id: "w10-f05",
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
              "identify who knows what and when;",
              "explain the lemons mechanism and adverse selection;",
              "distinguish adverse selection from moral hazard;",
              "explain signalling and screening in business settings;",
              "distinguish pooling from separating outcomes;",
              "recommend practical institutions or contracts that reduce information problems.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The actual class explicitly skipped detailed Bayesian updating and advanced mathematical contract design. Those are therefore supplementary rather than main-deck requirements.",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: WHY INFORMATION MATTERS
    // ==================================================

    // --- Frame 6: Markets Work Differently ---
    {
      id: "w10-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Information Matters",
      title: "Markets Work Differently When Quality Is Hidden",
      revealStages: [
        { label: "Standard vs. Friction", hint: "Compare transparent price allocation with expected-quality pricing" },
        { label: "Feedback Loop", hint: "Reveal how price shifts participation and average quality" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Standard Market Logic",
          paragraphs: [
            "When buyers and sellers can evaluate what they trade, prices help allocate goods and support mutually beneficial exchange.",
          ],
        },
        {
          kind: "block",
          title: "Information Friction",
          tone: "alert",
          paragraphs: [
            "If sellers know quality but buyers cannot observe it, the market price must reflect expected quality rather than the true quality of each individual item.",
          ],
        },
        {
          kind: "callout-line",
          text: "The price changes participation; participation then changes average quality.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The lecture began the asymmetric-information section by contrasting standard supply-and-demand efficiency with markets containing information frictions.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 7: The Lemons Mechanism ---
    {
      id: "w10-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Information Matters",
      title: "The Lemons Mechanism: Quality Can Unravel",
      revealStages: [
        { label: "Step 1: Pooled Market", hint: "Start with hidden quality and buyers offering an average pooled price" },
        { label: "Step 2: High Quality Exits", hint: "Show good sellers refusing the pooled offer and lowering average remaining quality" },
        { label: "Step 3: Adverse Selection Collapse", hint: "Reveal full unraveling to lemons only and the adverse selection takeaway" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "list",
              ordered: true,
              items: [
                "Buyers cannot identify each item's quality, so they pay for expected quality.",
                "Sellers with sufficiently high quality refuse the pooled price and exit.",
                "Once good sellers leave, the average quality of remaining items falls.",
                "Buyers lower willingness to pay again.",
                "Further high-quality sellers may exit, shrinking trade even more.",
              ],
            },
            {
              kind: "block",
              title: "Adverse Selection",
              tone: "alert",
              paragraphs: [
                "The terms of trade change who chooses to participate, and the remaining pool becomes worse from the uninformed side's perspective.",
              ],
              revealAtStep: 2,
            },
          ],
          right: [
            {
              kind: "tikz-diagram",
              diagramId: "lemons-unraveling",
              caption: "Three-round unraveling: a pooled HK$6k bid pushes HK$10k sellers out until only HK$2k lemons trade.",
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The recording first used a continuous quality example from 0 to 100, where an average-price offer removes above-average sellers and causes repeated downward revision.",
        ],
        bilingualCue: "逆向選擇（檸檬市場效應）：價格改變了誰願意參與交易，品質較好的賣家退出後，市場平均品質下降，導致價格進一步崩跌。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 8: Worked Example ---
    {
      id: "w10-f08",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Information Matters",
      title: "Worked Example: From HK$6,000 to a Worse Pool",
      revealStages: [
        { label: "Initial vs. After Offer", hint: "Compare the initial 50–50 pool with post-offer participation" },
        { label: "Key Mistake", hint: "Highlight the error of treating the original 50–50 pool as fixed" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Initial Population",
              list: {
                items: [
                  "50% high quality: HK$10,000",
                  "50% low quality: HK$2,000",
                  "Initial expected buyer value: HK$6,000",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "After the HK$6,000 Offer",
              list: {
                items: [
                  "High-quality owners may refuse to sell.",
                  "Low-quality owners are more willing to accept.",
                  "Buyers infer that the remaining pool is worse.",
                  "Willingness to pay therefore falls.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The key mistake is treating the original 50–50 population as fixed after the price changes participation.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Stress the equilibrium logic: rational buyers anticipate that high-quality owners will not sell at HK$6,000, so willingness to pay drops toward HK$2,000.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 9: Adverse Selection Versus Moral Hazard ---
    {
      id: "w10-f09",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Information Matters",
      title: "Adverse Selection Versus Moral Hazard",
      blocks: [
        {
          kind: "table",
          headers: ["", "Adverse Selection", "Moral Hazard"],
          rows: [
            ["Hidden problem", "Type or quality", "Action or effort"],
            ["Timing", "Before agreement", "After agreement"],
            [
              "Example",
              "Risky borrowers seek generous loans",
              "Borrower takes more risk after receiving funds",
            ],
            [
              "Typical response",
              "Signal, screen, certify",
              "Monitor, reward output, share risk",
            ],
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "asymmetric-info-timeline",
          compact: true,
          caption: "Contract signing divides pre-deal hidden type (Adverse Selection) from post-deal hidden action (Moral Hazard).",
        },
        {
          kind: "callout-line",
          text: "First diagnose the timing: hidden type before the contract or hidden action afterward?",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Timing is the cleanest diagnostic test: before signing = hidden type (adverse selection); after signing = hidden action (moral hazard).",
        ],
        bilingualCue: "先判斷時間點：簽約前隱藏「類型或品質」是逆向選擇；簽約後隱藏「行動或努力」是道德風險。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 10: Moral Hazard: Monitor Inputs or Reward Outputs? ---
    {
      id: "w10-f10",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Why Information Matters",
      title: "Moral Hazard: Monitor Inputs or Reward Outputs?",
      blocks: [
        {
          kind: "block",
          title: "Problem",
          paragraphs: [
            "A manager wants a worker or agent to exert effort, but direct monitoring may be costly or incomplete.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Monitor the Input",
              list: {
                items: [
                  "Observe attendance or activity",
                  "Install monitoring technology",
                  "Audit actions directly",
                  "More information, but often costly",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Reward the Output",
              list: {
                items: [
                  "Sales commission",
                  "Performance bonus",
                  "Service quality or complaint metrics",
                  "Cheaper, but output may be noisy",
                ],
              },
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The recording repeatedly used sales staff and output-based incentives to explain why firms often measure results rather than observing every action.",
        ],
        suggestedMinutes: 5,
      },
    },

    // ==================================================
    // SECTION 2: SIGNALLING AND SCREENING
    // ==================================================

    // --- Frame 11: Signalling ---
    {
      id: "w10-f11",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Signalling and Screening",
      title: "Signalling: The Informed Side Tries to Prove Its Type",
      revealStages: [
        { label: "Single-Crossing Costs", hint: "Define signalling and contrast steep low-type vs. flatter high-type cost curves" },
        { label: "Market Wage Premium Δw", hint: "Add the wage jump from w_L to w_H rewarded at threshold e*" },
        { label: "Credible Separation e*", hint: "Reveal the separating zone where C_H(e*) < Δw < C_L(e*) and the Credibility Test" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Signal",
              paragraphs: [
                "An informed party chooses an observable action that changes what the uninformed party believes.",
              ],
            },
            {
              kind: "list",
              items: [
                "Warranty or guarantee",
                "Collateral or retained financial exposure",
                "Audited financial statements or certification",
                "Education, credentials, or reputation",
                "A costly action that is easier for a strong type to sustain",
              ],
            },
            {
              kind: "block",
              title: "Credibility Test",
              tone: "alert",
              paragraphs: [
                "A signal separates types only when the strong type wants to use it and imitation is unattractive for the weak type.",
              ],
              revealAtStep: 2,
            },
          ],
          right: [
            {
              kind: "tikz-diagram",
              diagramId: "spence-signaling",
              caption: "Single-crossing: a signal e* separates types only when C_H(e*) < Δw < C_L(e*).",
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The lecture stressed that an effective signal must be costly or differentially attractive. If everyone can make the same claim cheaply, it does not reveal type.",
        ],
        bilingualCue: "有效的信號必須滿足「差異化成本」：強類型負擔得起且願意做，弱類型模仿則得不償失。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 12: Screening ---
    {
      id: "w10-f12",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Signalling and Screening",
      title: "Screening: The Uninformed Side Designs the Choice",
      blocks: [
        {
          kind: "block",
          title: "Screening",
          paragraphs: [
            "The uninformed party creates tests, requirements, or contract menus so that different types reveal themselves through their choices.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Lending Example",
              list: {
                items: [
                  "Low interest / high collateral",
                  "High interest / low collateral",
                  "Financial statements and certification",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Employment Example",
              list: {
                items: [
                  "Different KPI contracts",
                  "Probation or performance targets",
                  "Higher reward with tougher requirements",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Signalling is initiated by the informed side; screening is designed by the uninformed side.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight who moves first: informed party initiates a signal; uninformed party designs a screening test or menu.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 13: Pooling and Separating Outcomes ---
    {
      id: "w10-f13",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Signalling and Screening",
      title: "Pooling and Separating Outcomes",
      revealStages: [
        { label: "Pooling vs. Separating", hint: "Contrast identical actions across types with type-revealing choices" },
        { label: "Key Insight", hint: "Emphasize that imitation destroys a signal's informational value" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Pooling",
              tone: "alert",
              paragraphs: [
                "Good and bad types choose the same observable action.",
                "The action does not reveal which type is present.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Separating",
              paragraphs: [
                "Different types choose different observable actions.",
                "The action allows the uninformed side to distinguish types.",
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "A signal loses informational value when everyone can imitate it.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class used education as a signalling example: credentials are informative only when they help distinguish capability rather than becoming a common credential held by almost everyone.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 3: INSTITUTIONS AND BUSINESS APPLICATIONS
    // ==================================================

    // --- Frame 14: Warranty ---
    {
      id: "w10-f14",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Institutions and Business Applications",
      title: "Warranty: Signal, Risk Transfer, and New Incentives",
      revealStages: [
        { label: "Benefits vs. Side Effects", hint: "Compare how warranties reassure buyers yet invite carelessness" },
        { label: "Core Trade-off", hint: "Show how fixing adverse selection can simultaneously trigger moral hazard" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Why a Warranty Helps",
              list: {
                items: [
                  "Reassures buyers about hidden quality",
                  "Transfers defect risk back to the seller",
                  "Can be cheaper for genuinely high-quality firms",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Why a Warranty Creates Problems",
              tone: "alert",
              list: {
                items: [
                  "Customers may use the product less carefully",
                  "Generous returns can attract abuse",
                  "Claim costs can make the policy unsustainable",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "A rule that reduces adverse selection can simultaneously create moral hazard.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The recording discussed product warranties, generous return policies, customer abuse, phone protection, and long warranties as quality signals.",
        ],
        bilingualCue: "保固條款能緩解買家對隱藏品質的疑慮（逆向選擇），卻也可能誘發消費者疏忽使用或濫用退換貨（道德風險）。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 15: Reviews, Certification, Audit, and Reputation ---
    {
      id: "w10-f15",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Institutions and Business Applications",
      title: "Reviews, Certification, Audit, and Reputation",
      blocks: [
        {
          kind: "table",
          headers: ["Institution", "How It Reduces the Information Problem"],
          rows: [
            ["Customer reviews", "Reveal past experience to future buyers"],
            ["Certification", "Provides independent evidence of quality or capability"],
            ["Audit", "Verifies information that the informed party reports"],
            ["Reputation", "Uses a history of performance to support future trust"],
          ],
        },
        {
          kind: "block",
          title: "Institutional Requirement",
          tone: "alert",
          paragraphs: [
            "Verification matters only when the reviewer, certifier, or auditor is itself credible.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class connected reviews to platforms such as OpenRice and e-commerce sites, auditing to public-company financial statements, and reputation to repeated good performance.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 16: One Problem Can Create Another ---
    {
      id: "w10-f16",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Institutions and Business Applications",
      title: "One Problem Can Create Another",
      blocks: [
        {
          kind: "block",
          title: "Design Trade-off",
          paragraphs: [
            "Information remedies change behaviour. A mechanism should therefore be evaluated both before and after contracting.",
          ],
        },
        {
          kind: "table",
          headers: ["Mechanism", "Problem It Helps", "New Problem to Check"],
          rows: [
            [
              "Generous warranty",
              "Hidden product quality",
              "Carelessness or claim abuse",
            ],
            [
              "Collateral",
              "Borrower screening / lender protection",
              "Excludes good but asset-poor borrowers",
            ],
            [
              "Output-based pay",
              "Hidden effort",
              "Gaming or neglect of unmeasured tasks",
            ],
            [
              "Tough KPI menu",
              "Self-selection",
              "Excessive risk or valuable-worker exit",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "Solve the information problem without creating a larger incentive problem.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Walk across each row to emphasize that every real-world mechanism trades off ex-ante screening against ex-post distortions or exclusion.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 17: A Practical Information-Problem Canvas ---
    {
      id: "w10-f17",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Institutions and Business Applications",
      title: "A Practical Information-Problem Canvas",
      revealStages: [
        { label: "Diagnose & Design", hint: "Review the 3 Diagnose steps and 3 Design steps" },
        { label: "Answer Standard", hint: "State the required 4-part structured memo standard" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Diagnose",
              list: {
                ordered: true,
                items: [
                  "Who knows what that the other side does not?",
                  "Does the hidden problem arise before or after agreement?",
                  "How does it change price, participation, effort, or risk?",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Design",
              list: {
                items: [
                  { lead: "4.", text: "Signal, screen, monitor, or certify?" },
                  { lead: "5.", text: "Why can the wrong type not imitate cheaply?" },
                  { lead: "6.", text: "What new moral-hazard or participation problem appears?" },
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Answer Standard",
          tone: "alert",
          paragraphs: [
            "State the information friction, explain the behavioural response, recommend one mechanism, and identify one unintended consequence.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This six-step Diagnose + Design canvas structures both class discussions and the next-class HK Phone recommendation.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 18: Next-Class Application: HK Phone ---
    {
      id: "w10-f18",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Institutions and Business Applications",
      title: "Next-Class Application: Rebuild Trust in the HK Phone",
      blocks: [
        {
          kind: "block",
          title: "Scenario",
          paragraphs: [
            "A smartphone brand has improved product quality, but customers remember earlier reliability problems and cannot observe today's true quality before purchase.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Diagnose",
              list: {
                ordered: true,
                items: [
                  "What quality information is hidden?",
                  "Why may buyers still expect low quality?",
                  "Adverse selection, moral hazard, or both?",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Design",
              list: {
                items: [
                  { lead: "4.", text: "Choose one credible signal or guarantee." },
                  { lead: "5.", text: "Why is imitation harder for a low-quality brand?" },
                  { lead: "6.", text: "What unintended incentive or participation problem may arise?" },
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Bring to the Next Class",
          tone: "alert",
          paragraphs: [
            "hidden information → market problem → mechanism → credibility → unintended consequence.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Use the same six-part information-problem canvas introduced on the previous slide.",
          "The compact tabular layout avoids the large vertical gaps created by itemize and enumerate environments.",
        ],
        suggestedMinutes: 5,
      },
    },

    // ==================================================
    // SECTION 4: CONSOLIDATE
    // ==================================================

    // --- Frame 19: Main Takeaways ---
    {
      id: "w10-f19",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Class 11: Main Takeaways",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Diagnose the Friction",
              list: {
                items: [
                  "Hidden quality can create adverse selection.",
                  "Hidden action can create moral hazard.",
                  "Participation changes the composition of the market.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Design the Response",
              list: {
                items: [
                  "Informed parties can signal.",
                  "Uninformed parties can screen or monitor.",
                  "Verification, incentives, and unintended effects matter.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Identify hidden information. Predict selection or behaviour. Design a credible mechanism. Check the new incentives.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close by reinforcing the four-step executive discipline: diagnose the hidden fact, predict selection/behaviour, design a credible mechanism, and audit unintended consequences.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 20: Exit Ticket and Looking Ahead ---
    {
      id: "w10-f20",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "Explain the difference between adverse selection and moral hazard. Then give one example of signalling and one example of screening.",
          ],
        },
        {
          kind: "block",
          title: "Before the Next Class",
          paragraphs: [
            "Prepare the one-page HK Phone recommendation. Focus on the information problem, the mechanism, credibility, and one unintended consequence.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Collect the Exit Ticket to confirm every student cleanly separates hidden type vs. hidden action and signalling vs. screening.",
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
      id: "w10-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Continuous lemons example, incentives, Bayes' rule, and contract menus",
          note: "These slides are not part of the main Class 11 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "These optional supplementary slides provide the continuous lemons unraveling, formal separating incentive conditions, Bayes' rule, screening contract menus, education signalling, IPO asymmetry, and common errors.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix 1: Continuous Lemons Example ---
    {
      id: "w10-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Unraveling & Incentives",
      title: "Supplementary: Continuous Lemons Example",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Illustrative Quality Distribution",
          paragraphs: [
            "Suppose quality is uniformly distributed from 0 to 100 and buyers cannot observe individual quality.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Initial average quality is 50, so buyers offer 50.",
            "Sellers with quality above 50 reject the offer.",
            "Remaining quality is now between 0 and 50, with average 25.",
            "Buyers revise the offer to 25; sellers above 25 exit.",
            "Repeating the logic can make the market shrink toward the lowest qualities.",
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-continuous-lemons",
          compact: true,
          caption: "Each average-quality offer drives out the upper half of remaining sellers, halving the surviving quality pool (100 → 50 → 25 → 12.5 → 0).",
        },
        {
          kind: "block",
          title: "Teaching Point",
          tone: "alert",
          paragraphs: [
            "Price affects participation, and participation changes the expected quality underlying the next price.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "50 → 25 → 12.5 → … illustrates complete Akerlof unraveling when sellers value items at quality and buyers pay only the pool average.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 2: Separating Incentive Conditions ---
    {
      id: "w10-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Unraveling & Incentives",
      title: "Supplementary: Separating Incentive Conditions",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Candidate Separation",
          paragraphs: [
            "High type chooses signal s; low type chooses no signal n.",
          ],
        },
        {
          kind: "math",
          tex: "\\begin{aligned}U_H(s) &\\geq U_H(n),\\\\[4pt] U_L(n) &\\geq U_L(s).\\end{aligned}",
        },
        {
          kind: "list",
          items: [
            "The high type must want to send the signal.",
            "The low type must prefer not to imitate it.",
            "Receiver response must make these incentives internally consistent.",
            "Participation constraints also matter if signalling is optional.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Both incentive-compatibility inequalities must hold simultaneously for a separating equilibrium to survive.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 3: Bayes' Rule ---
    {
      id: "w10-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Bayes & Contract Menus",
      title: "Supplementary: Bayes' Rule—Not Required in the Main Lesson",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "If a Later Application Requires Belief Updating",
          mathLines: [
            "P(H \\mid S) = \\frac{P(S \\mid H)P(H)}{P(S \\mid H)P(H) + P(S \\mid L)P(L)}.",
          ],
        },
        {
          kind: "list",
          items: [
            "P(H) is the prior probability of high quality.",
            "Signal likelihoods describe how often each type generates the evidence.",
            "The posterior belief can then affect price, lending, hiring, or contract terms.",
          ],
        },
        {
          kind: "block",
          title: "Course Scope",
          tone: "alert",
          paragraphs: [
            "The actual Class 11 class explicitly told students that the deferred HK Phone exercise did not require the Bayesian question.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Keep Bayes' rule available for students curious about noisy signals, while making course scope crystal clear.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix 4: Screening with a Contract Menu ---
    {
      id: "w10-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Bayes & Contract Menus",
      title: "Supplementary: Screening with a Contract Menu",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Illustrative Loan Menu",
          list: {
            items: [
              "Contract A: lower interest, higher collateral.",
              "Contract B: higher interest, lower collateral.",
            ],
          },
        },
        {
          kind: "math",
          tex: "\\begin{aligned}U_{\\text{safe}}(A) &\\geq U_{\\text{safe}}(B),\\\\[4pt] U_{\\text{risky}}(B) &\\geq U_{\\text{risky}}(A).\\end{aligned}",
        },
        {
          kind: "list",
          items: [
            "The menu screens only if intended types self-select.",
            "Collateral can also protect the lender after default.",
            "Wealth may confound screening because good borrowers can be asset poor.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Safe borrowers are less likely to forfeit collateral, making Contract A relatively more attractive to them than to risky borrowers—unless wealth constraints block safe borrowers from posting collateral.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 5: Education as a Signal ---
    {
      id: "w10-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Applications & Errors",
      title: "Supplementary: Education as a Signal",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Separating Logic",
          paragraphs: [
            "Education can signal ability when high-ability workers find obtaining the credential less costly than low-ability workers and employers reward the credential.",
          ],
        },
        {
          kind: "list",
          items: [
            "If everyone obtains the same credential, the signal can become less informative.",
            "The credential need not itself create all of the productivity difference for signalling to matter.",
            "Real educational returns combine signalling, human-capital accumulation, networks, access, and institutional reputation.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connect Spence's job-market signalling insight back to Frame 13 (pooling vs. separating).",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 6: IPOs and Information Asymmetry ---
    {
      id: "w10-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Applications & Errors",
      title: "Supplementary: IPOs and Information Asymmetry",
      isUnnumbered: true,
      blocks: [
        {
          kind: "list",
          items: [
            "Sellers or insiders may know more about firm quality than outside investors.",
            "Disclosure, auditing, underwriters, lockups, retained ownership, and governance can reduce information problems.",
            "IPO underpricing has multiple proposed explanations; information asymmetry is only one family of explanations.",
          ],
        },
        {
          kind: "block",
          title: "Modelling Discipline",
          tone: "alert",
          paragraphs: [
            "Do not interpret an IPO, retained ownership, or underpricing as proof of quality without specifying the mechanism and competing explanations.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Remind students not to treat any single corporate finance event as automatic proof of a signalling story without checking competing mechanisms.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix 7: Common Errors ---
    {
      id: "w10-app-7",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Applications & Errors",
      title: "Supplementary: Common Errors",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Common Error", "Better Check"],
          rows: [
            [
              "Treat expected quality as fixed after sellers exit.",
              "Recalculate beliefs after participation changes.",
            ],
            [
              "Call every expensive action a credible signal.",
              "Check whether weak types would imitate profitably.",
            ],
            [
              "Treat adverse selection and moral hazard as identical.",
              "Diagnose hidden type before contract versus hidden action afterward.",
            ],
            [
              "Assume monitoring is always superior.",
              "Compare monitoring cost with the value and noise of output measures.",
            ],
            [
              "Solve one information problem and stop.",
              "Check whether the remedy creates a new participation or incentive problem.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "These five errors are the most common mistakes in asymmetric-information exam answers and case memos.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Appendix 8: Shared Class 11 Key Terms Quick Reference ---
    {
      id: "w10-app-8",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 11 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Precise Meaning in Class 11"],
          rows: [
            [
              "Adverse Selection",
              "Hidden type or quality before agreement; terms of trade shift participation and worsen the remaining pool.",
            ],
            [
              "Moral Hazard",
              "Hidden action, effort, or risk-taking after agreement when direct monitoring is costly or incomplete.",
            ],
            [
              "Signalling",
              "Observable action chosen by the informed side that separates types only when weak types prefer not to imitate.",
            ],
            [
              "Screening",
              "Tests, requirements, or contract menus designed by the uninformed side to trigger self-selection.",
            ],
            [
              "Pooling vs. Separating",
              "Pooling occurs when types take identical actions (no revelation); separating occurs when distinct actions reveal type.",
            ],
            [
              "Unintended Consequence",
              "New moral-hazard, gaming, or exclusion distortion created by a remedy meant to fix an initial information friction.",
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
