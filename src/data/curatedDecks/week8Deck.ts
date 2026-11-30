import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK8_CURATED_DECK: CuratedWeekDeck = {
  weekId: 8,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w8-f01",
      kind: "beamer-frame",
      sectionTag: "Class 9 · Auction Design",
      title: "Class 9: Auctions Part 2",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 9: Auctions Part 2",
          subtitle: "Smart Auction Design for Sellers, Buyers, and Platforms",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "The designer chooses rules that shape entry, information, allocation, payment, and trust.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 8 treated auction rules as given from the bidder perspective. Class 9 changes perspective: the designer chooses the rules and predicts bidder responses.",
          "The designer must anticipate how bidders respond to the rules rather than selecting a format in isolation.",
        ],
        bilingualCue: "拍賣設計的視角轉換：設計者透過選擇規則，同時影響參與門檻、資訊揭露、配置結果、支付方式與市場信任。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: Transition ---
    {
      id: "w8-f02",
      kind: "beamer-frame",
      sectionTag: "Transition",
      title: "From Class 8 to Class 9",
      revealStages: [
        { label: "Bidder vs. Designer", hint: "Compare Class 8 bidder response with Class 9 mechanism design" },
        { label: "Core Perspective Shift", hint: "Highlight that the designer asks how rules change behaviour" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 8: Bidder Perspective",
              list: {
                items: [
                  "Estimate value and winning risk.",
                  "Understand the payment rule.",
                  "Decide how aggressively to bid.",
                  "Treat the auction rules as given.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 9: Designer Perspective",
              list: {
                items: [
                  "Define the design objective.",
                  "Choose the auction rules.",
                  "Predict bidder responses.",
                  "Protect participation, quality, and trust.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The bidder asks how to respond to the rules; the designer asks how the rules change behaviour.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This transition restores the course sequence explicitly. Class 8 treated the mechanism as fixed; Class 9 makes the mechanism itself the strategic choice.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 3: Opening Decision ---
    {
      id: "w8-f03",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Decision: Should the Seller Set a Reserve?",
      revealStages: [
        { label: "Situation & Options", hint: "Contrast No Reserve against Reserve at HK$60M" },
        { label: "Class Discussion Prompt", hint: "Ask whether the reserve protects value, discourages entry, or screens bidders" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "A seller values an asset at HK$60 million. Two bidders submit HK$40 million and HK$50 million.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "No Reserve",
              tone: "alert",
              paragraphs: [
                "The asset may be sold below the seller's fallback value.",
                "A transaction is more likely, but the seller may regret the sale.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Reserve at HK$60M",
              paragraphs: [
                "The asset remains unsold unless a bid reaches the floor.",
                "The seller is protected, but the auction may fail.",
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Is the reserve protecting value, discouraging entry, or screening for stronger bidders?",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The recording used this HK$60 million seller value and the HK$40 million and HK$50 million bids.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 4: Learning Outcomes ---
    {
      id: "w8-f04",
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
              "define the designer's objective, fallback option, and constraints;",
              "choose an appropriate auction format and reserve rule;",
              "balance learning, privacy, participation, and integrity;",
              "combine price with quality or predicted performance;",
              "recommend a design by predicting bidder responses and trade-offs.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class focused on economic reasoning rather than advanced mechanism-design mathematics.",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: Design Foundations
    // ==================================================

    // --- Frame 5: Why Use an Auction Instead of a Posted Price? (3 columns) ---
    {
      id: "w8-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Design Foundations",
      title: "Why Use an Auction Instead of a Posted Price?",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Posted Price Fits When",
              list: {
                items: [
                  "demand is stable;",
                  "the seller has reliable history;",
                  "the product is standardised;",
                  "the demand curve can be estimated.",
                ],
              },
            },
          ],
          middle: [
            {
              kind: "block",
              title: "Auction Fits When",
              list: {
                items: [
                  "the item is unique;",
                  "bidder values change quickly;",
                  "new bidders or uses emerge;",
                  "the seller lacks a reliable price.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Platform Example",
              tone: "alert",
              paragraphs: [
                "Keyword value changes with new products, entrants, locations, and conversion opportunities.",
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "If the seller knew current willingness to pay reliably, it could simply set a price.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class asked why Google auctions keywords despite having extensive historical data. The market changes too quickly for a fixed price to capture current demand consistently.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 6: Design Objective ---
    {
      id: "w8-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Design Foundations",
      title: "Start with the Design Objective",
      blocks: [
        {
          kind: "table",
          headers: ["Objective", "Design Question"],
          rows: [
            [
              "Revenue",
              "How can the seller capture value without driving bidders away?",
            ],
            [
              "Efficiency",
              "How can the item reach the bidder who values it most?",
            ],
            [
              "Procurement value",
              "How should price, quality, delivery, and risk be combined?",
            ],
            [
              "Market health",
              "Will the rules sustain entry, trust, and repeated participation?",
            ],
            [
              "Integrity",
              "Can collusion, favouritism, and manipulation be deterred and detected?",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "A rule cannot be judged without first stating what the designer is trying to achieve.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Remind students that a public spectrum agency, a commercial ad platform, and a hospital procurement office weight these five objectives very differently.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 7: Map the Auction Environment ---
    {
      id: "w8-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Design Foundations",
      title: "Map the Auction Environment",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "list",
              items: [
                "What is allocated: one unit, identical units, ranked slots, packages, or a contract?",
                "Are values private, common, or interdependent?",
                "How many serious bidders can participate, and how costly is entry?",
                "Are bidders symmetric in budget, information, scale, and capability?",
                "What information can be disclosed without revealing sensitive demand?",
                "What happens if no acceptable bid is received?",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class Examples",
              list: {
                items: [
                  "Keyword and ad slots",
                  "Gourmet coffee batches",
                  "Fish-market auctions",
                  "Land and licence sales",
                  "Procurement contracts",
                  "IPO investor rounds",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The environment determines which rules are useful and which risks become important.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Notice how each of the six class examples stresses a different environmental feature (perishability in fish markets, common values in IPOs, multi-attribute quality in procurement).",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 8: Format Choice ---
    {
      id: "w8-f08",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Design Foundations",
      title: "Format Choice: Open, Sealed, or Multi-Round?",
      blocks: [
        {
          kind: "table",
          headers: ["Dimension", "Open / Ascending", "Sealed Bid", "Multi-Round"],
          rows: [
            [
              "Learning",
              "Observe rivals and update",
              "No direct learning from rival bids",
              "Disclose information in stages",
            ],
            [
              "Common values",
              "Can reduce uncertainty",
              "Relies more on private estimates",
              "Due diligence can improve estimates",
            ],
            [
              "Privacy",
              "Reveals activity",
              "Protects bids more strongly",
              "Later rounds identify selected bidders",
            ],
            [
              "Collusion",
              "May facilitate signals",
              "Harder to monitor a ring",
              "Dropouts and rounds can still be manipulated",
            ],
            [
              "Process",
              "May take time",
              "Fast submission",
              "Longer but supports screening",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "Choose the format by asking whether learning is valuable enough to justify greater visibility.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The recording compared open bidding with simultaneous sealed bids and described multi-round processes in which lower bidders are screened before receiving additional information.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 9: Reserve Prices ---
    {
      id: "w8-f09",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Design Foundations",
      title: "Reserve Prices: Two Effects on Competition",
      revealStages: [
        { label: "Two Effects & Baseline", hint: "Compare fewer bidders against stronger selection relative to no-reserve baseline R(0)" },
        { label: "Price-Floor Lift Curve", hint: "Plot expected revenue E[R(r)] rising when the reserve captures surplus above v₂" },
        { label: "Optimal Reserve r* vs. No-Sale", hint: "Reveal optimal reserve r* and the revenue collapse when r exceeds v₁" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Effect 1: Fewer Bidders",
              tone: "alert",
              paragraphs: [
                "A higher reserve discourages bidders whose values are unlikely to reach the floor.",
                "Fewer rivals can reduce competitive pressure among those who remain.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Effect 2: Stronger Selection",
              paragraphs: [
                "Entrants know that the remaining field contains relatively high-value bidders.",
                "Conditional on entry, bidding may become more aggressive.",
              ],
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "reserve-tradeoff",
          compact: true,
          caption: "Expected seller revenue rises up to optimal reserve r* before falling sharply as no-sale risk dominates.",
        },
        {
          kind: "callout-line",
          text: "A reserve may reduce participation but select a stronger competitive field.",
          size: "lg",
          revealAtStep: 2,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "These two competing effects were developed explicitly in the class after the opening reserve example.",
        ],
        bilingualCue: "保留價的雙重效應：一方面減少低估值參與者，另一方面卻篩選出更高估值、競爭更激烈的對手群。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 10: Information Disclosure ---
    {
      id: "w8-f10",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Design Foundations",
      title: "Information Disclosure: Learning Versus Exposure",
      revealStages: [
        { label: "Reveal vs. Limit Information", hint: "Compare learning benefits against privacy and signalling risks" },
        { label: "Repeated Platform Warning", hint: "Show why reusing today's truthful bid undermines truthfulness tomorrow" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Why Reveal Information?",
              list: {
                items: [
                  "support bidder updating;",
                  "reduce winner's-curse fear;",
                  "improve valuation quality;",
                  "encourage common-value participation.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Why Limit Information?",
              tone: "alert",
              list: {
                items: [
                  "protect identity and demand;",
                  "reduce signalling and coordination;",
                  "avoid exposing urgency;",
                  "protect future bargaining position.",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Repeated Platform Auctions",
          paragraphs: [
            "If a platform can reuse today's truthful bid to raise tomorrow's floor or price, bidders may shade despite a nominally truthful rule.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class linked open-auction learning to common-value settings and linked privacy to repeated advertising auctions and large purchases split across time.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 11: Participation and Market Boundary ---
    {
      id: "w8-f11",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Design Foundations",
      title: "Design Participation and the Market Boundary",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Participation Rules",
              list: {
                items: [
                  "Bid preparation is costly.",
                  "Complex qualification can deter capable bidders.",
                  "More invited bidders do not guarantee more effective competition.",
                  "Serious bidders need sufficient expected surplus.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Packaging Rules",
              list: {
                items: [
                  "Too narrow may leave only one serious bidder.",
                  "Too broad may exclude smaller firms.",
                  "Balance rivalry with targeting and bidder fit.",
                  "Define product, geography, audience, time, and frequency.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The designer chooses both who can enter and what they compete for.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connect packaging directly to ad platforms and public tenders: splitting or bundling contracts changes how many serious firms show up to compete.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 12: Collusion and Bid-Rigging (3 columns) ---
    {
      id: "w8-f12",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Design Foundations",
      title: "Collusion and Bid-Rigging",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Common Patterns",
              tone: "alert",
              list: {
                items: [
                  "Bid rotation",
                  "Cover bids",
                  "Market allocation",
                  "Suspicious subcontracting",
                  "Coordinated withdrawal",
                ],
              },
            },
          ],
          middle: [
            {
              kind: "block",
              title: "Why It Can Persist",
              paragraphs: [
                "Repeated tenders allow firms to sacrifice one contract today in return for being allowed to win another later.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Design Response",
              list: {
                items: [
                  "Expand credible entry",
                  "Secure independent submission",
                  "Screen repeated patterns",
                  "Audit ownership and subcontracting",
                  "Enforce penalties",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Format alone does not eliminate collusion; design, detection, and enforcement must work together.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The class used building-renovation procurement and alternating tender winners to explain bidding rings and cover bids.",
        ],
        bilingualCue: "圍標與輪流得標本質上是重複博弈（第7課）的共謀延伸；單靠拍賣形式無法杜絕，必須結合擴大參與、監測與執法。",
        suggestedMinutes: 5,
      },
    },

    // --- Frame 13: Price Alone Is Often the Wrong Ranking Rule ---
    {
      id: "w8-f13",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Design Foundations",
      title: "Price Alone Is Often the Wrong Ranking Rule",
      blocks: [
        {
          kind: "table",
          headers: ["Component", "Why It Matters", "Possible Measure"],
          rows: [
            [
              "Bid or price",
              "Direct auction revenue or procurement cost",
              "Bid amount or evaluated price",
            ],
            [
              "Predicted performance",
              "Expected click, purchase, or delivery value",
              "Click-through rate, conversion, expected value",
            ],
            [
              "Quality and relevance",
              "Protect user experience and platform trust",
              "Ad relevance, landing-page quality",
            ],
            [
              "Capability and compliance",
              "Reduce delivery and integrity risk",
              "Reviews, certification, minimum standard",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "Reward the outcome the platform or buyer values, not merely the largest bid.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Student presentations emphasized predicted performance, ad relevance, review thresholds, social acceptance, and own-content fallback value.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 2: Apply the Design Logic
    // ==================================================

    // --- Frame 14: Application ---
    {
      id: "w8-f14",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Apply the Design Logic",
      title: "Application: Build an Advertising-Auction Recommendation",
      revealStages: [
        { label: "Diagnose & Choose One Rule", hint: "Map the four diagnostic questions to one focused rule choice" },
        { label: "Causal Prediction Prompt", hint: "Require every group to complete the behaviour → benefit → risk sentence" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "1. Diagnose Objective and Environment",
              list: {
                ordered: true,
                items: [
                  { lead: "Goal & fallback:", text: "Value beyond price; unsold option?" },
                  { lead: "Unit:", text: "What exact slot or package is allocated?" },
                  { lead: "Bidders:", text: "How many serious entrants and how symmetric?" },
                  { lead: "Information:", text: "Does learning or privacy matter more?" },
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "2. Recommend One Rule (Choose One)",
              list: {
                items: [
                  { lead: "Scoring:", text: "price-only or quality-adjusted ranking;" },
                  { lead: "Packaging:", text: "narrow or broad market boundary;" },
                  { lead: "Reserve:", text: "reserve price or no reserve floor;" },
                  { lead: "Format:", text: "open, sealed-bid, or multi-round." },
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "3. Predict Behaviour and Trade-off",
          tone: "alert",
          paragraphs: [
            "Complete this sentence: Because the rule changes bidder behaviour by ______, it improves ______, but may create ______.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This is the guided practice for the public-tender question. Require each group to focus on one design choice rather than redesigning the entire platform.",
          "Notice how the 4 diagnostic questions in Block 1 map directly to the 4 rules in Block 2 and preview the Five-Part Design Canvas on the next slide.",
        ],
        suggestedMinutes: 10,
      },
    },

    // --- Frame 15: Five-Part Design Canvas ---
    {
      id: "w8-f15",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Apply the Design Logic",
      title: "The Five-Part Design Canvas",
      revealStages: [
        { label: "Five Design Steps", hint: "Walk through Objective, Environment, Rule, Response, and Trade-off" },
        { label: "Causal Answer Standard", hint: "Emphasise the chain: rule → bidder response → outcome → risk" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            {
              lead: "Objective and fallback:",
              text: "What outcome is valued, and what happens if no acceptable bid is received?",
            },
            {
              lead: "Environment:",
              text: "What is allocated, who can bid, and what information or asymmetry matters?",
            },
            {
              lead: "Rule:",
              text: "Choose format, reserve, disclosure, packaging, qualification, and scoring.",
            },
            {
              lead: "Behavioural response:",
              text: "How will the rule change entry, bidding, quality, privacy, or coordination?",
            },
            {
              lead: "Trade-off and safeguard:",
              text: "What can go wrong, and what proportionate safeguard addresses it?",
            },
          ],
        },
        {
          kind: "block",
          title: "Answer Standard",
          tone: "alert",
          paragraphs: [
            "Do not list many rules. Recommend one coherent mechanism and explain the causal chain: rule → bidder response → outcome → risk.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This five-part canvas is the core grading standard for auction design recommendations.",
        ],
        suggestedMinutes: 5,
      },
    },

    // --- Frame 16: Next-Class Application ---
    {
      id: "w8-f16",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Apply the Design Logic",
      title: "Next-Class Application: Redesign a Public Tender",
      blocks: [
        {
          kind: "block",
          title: "Scenario",
          paragraphs: [
            "A public buyer faces few qualified firms, costly bid preparation, quality uncertainty, collusion risk, and post-award delivery risk.",
          ],
        },
        {
          kind: "list",
          heading: "Questions:",
          ordered: true,
          items: [
            {
              text: "What are the buyer's ",
              accent: {
                role: "strong",
                value: "primary objective, minimum standard, and fallback",
                after: " if no bid qualifies?",
              },
            },
            {
              text: "Which ",
              accent: {
                role: "strong",
                value: "single rule change",
                after: " (format, packaging, qualification, or scoring) do you recommend?",
              },
            },
            {
              text: "How will this rule change ",
              accent: {
                role: "strong",
                value: "entry, bidding aggressiveness, and collusion incentives",
                after: "?",
              },
            },
            {
              text: "What is the main ",
              accent: {
                role: "strong",
                value: "downside risk",
                after: " of your rule, and what safeguard addresses it?",
              },
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Students apply the Five-Part Design Canvas from the previous slide to answer these four focused questions in a one-page brief.",
        ],
        suggestedMinutes: 6,
      },
    },

    // ==================================================
    // SECTION 3: Consolidate
    // ==================================================

    // --- Frame 17: Main Takeaways ---
    {
      id: "w8-f17",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Consolidate",
      title: "Class 9: Main Takeaways",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Choose the Mechanism",
              list: {
                items: [
                  "Start with the objective and fallback.",
                  "Match the format to information needs.",
                  "Use reserves with entry effects in mind.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Protect the Market",
              list: {
                items: [
                  "Keep participation worthwhile.",
                  "Combine price with quality where needed.",
                  "Anticipate privacy, collusion, and manipulation.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Define the objective. Choose the rule. Predict the response. Stress-test the mechanism.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close the core lesson with the four-step designer mantra: Define the objective → Choose the rule → Predict the response → Stress-test the mechanism.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 18: Exit Ticket ---
    {
      id: "w8-f18",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "Give one reason an open auction might help and one reason it might hurt. What feature of the environment determines the balance?",
          ],
        },
        {
          kind: "block",
          title: "Before the Next Class",
          paragraphs: [
            "Prepare the one-page public-tender recommendation using the five-part design canvas: objective, environment, rule, behavioural response, and trade-off with safeguard.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "A good answer identifies the bidder response caused by the rule, not merely the rule itself.",
        ],
        suggestedMinutes: 4,
      },
    },
  ],

  // ==================================================
  // OPTIONAL SUPPLEMENTARY SLIDES (Shared Website + Slides Appendix)
  // Excluded from main 18-slide count
  // ==================================================
  appendixSlides: [
    // --- Appendix S1 (Unnumbered Separator) ---
    {
      id: "w8-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Reserve trade-offs, scoring rules, and integrity checks",
          note: "These slides are not part of the main Class 9 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The main Class 9 lesson ends here. Everything after this separator is optional supplementary material.",
          "The following slides expand on privacy in repeated auctions, packaging boundaries, class application insights, formal reserve and scoring expressions, multi-unit payment rules, collusion diagnosis, and common design errors.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix S2 (Beamer Appendix 1) ---
    {
      id: "w8-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Privacy & Market Boundary",
      title: "Privacy in Repeated Auctions",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "One-Shot Incentive",
          paragraphs: [
            "A second-price private-value rule can make truthful bidding simple because payment is determined by a rival's bid.",
          ],
        },
        {
          kind: "block",
          title: "Repeated-Use Concern",
          tone: "alert",
          paragraphs: [
            "A platform may learn the bidder's value and later raise floors, prices, or targeting terms.",
          ],
        },
        {
          kind: "list",
          items: [
            "Protect identities and commercially sensitive bid data.",
            "Use clear data-governance and retention rules.",
            "Separate current allocation data from future personalised pricing where appropriate.",
            "Recognise that trust affects whether nominally truthful rules work in practice.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Explains why long-run platform trust and data firewalls are essential to preserve truthful bidding in repeated digital auctions.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S3 (Beamer Appendix 2 - 3 columns) ---
    {
      id: "w8-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Privacy & Market Boundary",
      title: "Packaging, Geography, and Time",
      isUnnumbered: true,
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Too Narrow",
              tone: "alert",
              paragraphs: [
                "A highly specific keyword, location, or time slot may attract only one serious bidder.",
              ],
            },
          ],
          middle: [
            {
              kind: "block",
              title: "Balanced",
              paragraphs: [
                "Combine related opportunities to create rivalry while preserving targeting and bidder fit.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Too Broad",
              tone: "alert",
              paragraphs: [
                "Large packages may exclude smaller firms and force bidders to buy unwanted inventory.",
              ],
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The market boundary is a design choice, not a fixed fact.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Illustrates the Goldilocks problem of defining auction lot sizes across keywords, districts, and time windows.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S4 (Beamer Appendix 3) ---
    {
      id: "w8-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Privacy & Market Boundary",
      title: "Lessons from the Class Applications",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Application Insight", "Design Implication"],
          rows: [
            [
              "Maps: review threshold and geographic grouping",
              "Screen for quality and choose the radius or district carefully.",
            ],
            [
              "TV ads: price, quality, and social acceptance",
              "Use multidimensional scoring and an own-content fallback.",
            ],
            [
              "Search ads: bid, quality, and predicted performance",
              "Protect users and smaller high-quality advertisers.",
            ],
            [
              "YouTube: language, region, creator, and frequency",
              "Segment inventory without creating unusable bundles.",
            ],
            [
              "Empty slot or organic result",
              "No award can be better than accepting a low-value or harmful ad.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Synthesizes five recurring lessons from class advertising-auction presentations.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S5 (Beamer Appendix 4) ---
    {
      id: "w8-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Reserves & Scoring",
      title: "Reserve-Price Trade-off",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Expected Seller Value",
          mathLines: [
            "E[\\text{seller payoff}] = \\Pr(\\text{sale})E[\\text{payment}\\mid\\text{sale}] + \\Pr(\\text{no sale})V_S,",
          ],
          paragraphs: ["where V_S is the seller's fallback value."],
        },
        {
          kind: "list",
          items: [
            "Raising the reserve may increase payment conditional on sale.",
            "Raising the reserve also increases the probability of no sale.",
            "Entry may change when bidders anticipate a higher floor.",
            "The best reserve depends on bidder values and the seller's fallback option.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Gives the clean expected-payoff decomposition behind every reserve-price decision.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S6 (Beamer Appendix 5) ---
    {
      id: "w8-app-5",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Reserves & Scoring",
      title: "Procurement or Ad Scoring Rule",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Illustrative Weighted Score",
          mathLines: ["S_i = w_P P_i + w_Q Q_i + w_D D_i - w_R R_i,"],
          paragraphs: [
            "where the components represent price, quality, delivery or performance, and risk.",
          ],
        },
        {
          kind: "list",
          items: [
            "Weights should reflect actual buyer or platform value.",
            "Components measured on different scales must be normalised.",
            "Measures should be auditable and difficult to manipulate.",
            "Test the formula using sample bids before implementation.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Remind designers to dry-run any weighted scoring formula on extreme edge-case bids before publishing a tender.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S7 (Beamer Appendix 6) ---
    {
      id: "w8-app-6",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Reserves & Scoring",
      title: "Multi-Unit Payment Rules",
      isUnnumbered: true,
      blocks: [
        {
          kind: "block",
          title: "Illustrative Bids",
          paragraphs: [
            "Two units are available, and three bidders submit 10, 9, and 8.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Uniform Price",
              paragraphs: [
                "The bidders offering 10 and 9 win. Both pay the highest losing bid, 8.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "Discriminatory Pricing",
              paragraphs: [
                "Payment can depend on the bidder's own or individually relevant submitted bid, creating stronger incentives to shade.",
              ],
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-multi-unit-clearing",
          compact: true,
          caption: "With 2 units and bids 10, 9, and 8, Uniform Price clears at 8 (highest losing bid), while Discriminatory charges each winner's own bid.",
        },
        {
          kind: "block",
          title: "Scope",
          tone: "alert",
          paragraphs: [
            "Multi-unit incentives are more complex than the single-unit second-price result and were treated only intuitively in class.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Notes that even in uniform-price multi-unit auctions, bidders demanding multiple units may have an incentive to reduce demand on marginal units.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S8 (Beamer Appendix 7) ---
    {
      id: "w8-app-7",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Integrity & Errors",
      title: "Collusion Diagnosis",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Warning Pattern", "Alternative Explanations to Test"],
          rows: [
            [
              "Bid rotation",
              "Capacity cycles, specialisation, or geographic cost differences",
            ],
            [
              "Identical bids or errors",
              "Common templates, shared consultants, or coordination",
            ],
            [
              "Suspicious subcontracting",
              "Legitimate capability needs or compensation within a ring",
            ],
            [
              "Coordinated withdrawals",
              "Changed costs, common shocks, or strategic pressure",
            ],
          ],
        },
        {
          kind: "block",
          title: "Important",
          tone: "alert",
          paragraphs: [
            "These patterns are warning signs, not proof. Investigation should combine bidding history, ownership, costs, capacity, communications, and subcontracting.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasizes forensic discipline: statistical red flags trigger deeper audit rather than automatic accusations.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S9 (Beamer Appendix 8) ---
    {
      id: "w8-app-8",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Integrity & Errors",
      title: "Common Errors",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Common Error", "Better Check"],
          rows: [
            [
              "Open auctions eliminate winner's curse.",
              "They may support learning, but common-value risk remains.",
            ],
            [
              "Sealed bids automatically break cartels.",
              "Combine format with entry, monitoring, and enforcement.",
            ],
            [
              "A higher reserve always helps.",
              "Include no-sale probability and bidder participation.",
            ],
            [
              "Lowest procurement bid creates best value.",
              "Include quality, delivery, risk, and whole-life cost.",
            ],
            [
              "More invited bidders always improve competition.",
              "Account for entry cost and expected winning probability.",
            ],
            [
              "One format maximises every objective.",
              "State priorities and evaluate trade-offs explicitly.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Final revision checklist covering the six most frequent auction-design oversimplifications.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S10 (Shared Key Terms Quick Reference) ---
    {
      id: "w8-app-9",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 9 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Plain-English Meaning"],
          rows: [
            [
              "Reserve price",
              "Minimum acceptable price that protects seller fallback value and screens for stronger bidders, while risking fewer entrants and no sale.",
            ],
            [
              "Market boundary / packaging",
              "How the designer defines units, geography, audience, and time slots to balance competitive rivalry against bidder fit.",
            ],
            [
              "Multidimensional scoring",
              "Combining price with auditable quality, predicted performance, and delivery risk so awards reward total buyer/platform value.",
            ],
            [
              "Collusion & bid-rigging",
              "Coordinated bidding rings (rotation, cover bids, subcontracting) sustained by repeated tenders; requires entry, monitoring, and enforcement.",
            ],
            [
              "Five-Part Design Canvas",
              "Structured recommendation method: Objective & fallback → Environment → Rule → Behavioural response → Trade-off & safeguard.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Revision Tip",
          paragraphs: [
            "Every strong auction-design recommendation traces the causal chain: rule → bidder response → outcome → risk and safeguard.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared quick-reference slide appearing identically at the end of both the website notes and the Presenter Mode Appendix.",
          "Completes the two-week Auctions arc before transitioning to Class 10's Bargaining & Negotiation.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
