import type { CuratedWeekDeck } from "./week1Deck";

export const WEEK7_CURATED_DECK: CuratedWeekDeck = {
  weekId: 7,
  mainSlides: [
    // --- Frame 1: Title ---
    {
      id: "w7-f01",
      kind: "beamer-frame",
      sectionTag: "Class 8 · Auctions I",
      title: "Class 8: Auctions I",
      blocks: [
        {
          kind: "beamer-title",
          courseTitle: "Class 8: Auctions I",
          subtitle: "Bidding, Information, and Auction Rules",
          author: "Chiu Yu Ko",
          term: "Semester 2026–27 Term 1",
          hook: "When values are private, auction rules shape what bidders reveal and how aggressively they compete.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Class 7 studied how anticipated future rewards and punishments change current behaviour. Class 8 introduces a different source of strategic complexity: private information.",
          "The central question is how an auction rule maps bids into an allocation and a payment.",
        ],
        bilingualCue: "拍賣機制的本質：當估值屬於私有資訊時，規則會決定競標者揭露什麼資訊以及競價的激烈程度。",
        suggestedMinutes: 2,
      },
    },

    // --- Frame 2: Transition ---
    {
      id: "w7-f02",
      kind: "beamer-frame",
      sectionTag: "Transition",
      title: "From Class 7 to Class 8",
      revealStages: [
        { label: "Repeated Games vs. Auctions", hint: "Compare Class 7 time-based incentives with Class 8 rule-based incentives" },
        { label: "Core Shift", hint: "Highlight that auctions shape incentives through mechanism rules" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Class 7: Repeated Games",
              list: {
                items: [
                  "Future rewards and punishments",
                  "History-dependent strategies",
                  "Discount factors and patience",
                  "Cooperation over time",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Class 8: Auctions",
              list: {
                items: [
                  "Private information",
                  "Allocation and payment rules",
                  "Strategic bidding",
                  "Mechanism choice",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Repetition changes incentives across time; auctions change incentives through rules.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight the shift from complete-information games (Classes 2–7) to private-information mechanism design.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 3: Opening Decision ---
    {
      id: "w7-f03",
      kind: "beamer-frame",
      sectionTag: "Opening Problem",
      title: "Opening Decision: A Licence Worth HK$100,000",
      revealStages: [
        { label: "Situation & Two Rules", hint: "Compare First Price vs. Second Price before voting" },
        { label: "Class Discussion Prompt", hint: "Ask whether students would submit the same bid under both rules" },
      ],
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "You and a rival submit sealed bids for one licence. The highest bid wins. You value the licence at HK$100,000, but you do not know the rival's value or bid.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Rule A: First Price",
              list: {
                items: [
                  "Highest bid wins.",
                  "Winner pays own bid.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Rule B: Second Price",
              list: {
                items: [
                  "Highest bid wins.",
                  "Winner pays the highest losing bid.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Would you submit the same bid under both rules?",
          size: "xl",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Collect an initial vote before explaining either bidding strategy.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 4: Learning Outcomes ---
    {
      id: "w7-f04",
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
              "define an auction as an allocation-and-payment mechanism;",
              "distinguish first-price, second-price, English, and Dutch auctions;",
              "distinguish private-value and common-value settings;",
              "explain truthful bidding in a second-price auction;",
              "explain bid shading in a first-price auction;",
              "interpret revenue equivalence and the winner's curse;",
              "apply auction design to platforms, spectrum, and procurement.",
            ],
          },
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Frame Class 8 as both a bidder's guide (how to bid under each rule) and a seller/platform designer's introduction (how rules shape revenue and allocation).",
        ],
        suggestedMinutes: 2,
      },
    },

    // ==================================================
    // SECTION 1: Auction Environments
    // ==================================================

    // --- Frame 5: What Is an Auction? ---
    {
      id: "w7-f05",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Auction Environments",
      title: "What Is an Auction?",
      blocks: [
        {
          kind: "block",
          title: "Definition",
          paragraphs: [
            "An auction is a mechanism that maps participants' bids or messages into an allocation and a payment.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "The allocation problem",
              list: {
                items: [
                  "One seller may face many buyers.",
                  "The object or right is scarce.",
                  "Individual bargaining may be impractical.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "The information problem",
              list: {
                items: [
                  "The seller does not know each buyer's value.",
                  "Each bidder knows more about its own value.",
                  "Rules must elicit enough information to allocate the object.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Who receives the object, and how much does the winner pay?",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Always decompose any real auction into its two core rules: the allocation rule (who wins) and the payment rule (who pays how much).",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 6: Private Information ---
    {
      id: "w7-f06",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Auction Environments",
      title: "Why Private Information Changes the Game",
      blocks: [
        {
          kind: "list",
          items: [
            "A bidder knows its own valuation, cost, or budget.",
            "Rivals' valuations are not directly observed.",
            "If every valuation were known, bidding would often become straightforward.",
            "With uncertainty, a bidder must reason about both rivals and the auction rule.",
          ],
        },
        {
          kind: "block",
          title: "Strategic Question",
          tone: "alert",
          paragraphs: [
            "Do not ask only, “What is the object worth to me?” Also ask, “How does the mechanism use my bid?”",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Knowing your own willingness to pay is necessary, but optimal bidding always depends on how the mechanism maps that bid into winning and paying.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 7: Private Value vs. Common Value ---
    {
      id: "w7-f07",
      kind: "beamer-frame",
      sectionTag: "Section 1 · Auction Environments",
      title: "Private Value Versus Common Value",
      revealStages: [
        { label: "Private vs. Common Value", hint: "Compare personal preferences against shared underlying asset value" },
        { label: "Diagnostic Test", hint: "Ask whether learning rivals' information would change your own estimate" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Private Value",
              paragraphs: [
                "A bidder's value depends primarily on its own preferences or use.",
              ],
              list: {
                items: [
                  "Collectibles",
                  "Personal-use items",
                  "Art valued for enjoyment",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Common Value",
              paragraphs: [
                "The underlying asset value is broadly shared, but bidders have different estimates or signals.",
              ],
              list: {
                items: [
                  "Extraction rights",
                  "Resale opportunities",
                  "Some spectrum licences",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "Would learning rivals' information change your estimate of the object's value?",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The diagnostic question is crisp: if learning a rival's signal wouldn't change what the item is worth to you, it's private value; if it would, there is a common-value component.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 2: Four Standard Formats
    // ==================================================

    // --- Frame 8: First-Price vs. Second-Price Sealed Bids ---
    {
      id: "w7-f08",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Four Standard Formats",
      title: "First-Price Versus Second-Price Sealed Bids",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "First-Price Sealed Bid",
              list: {
                items: [
                  "Each bidder submits one confidential bid.",
                  "The highest bid wins.",
                  "The winner pays its own bid.",
                  "Typical incentive: bid below value.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Second-Price Sealed Bid",
              list: {
                items: [
                  "Each bidder submits one confidential bid.",
                  "The highest bid wins.",
                  "The winner pays the highest losing bid.",
                  "Standard incentive: bid true value.",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Key Difference",
          tone: "alert",
          paragraphs: [
            "The allocation rule is the same, but the payment rule changes the bidding incentive.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Stress that both formats award the item to the highest bid—the entire difference in bidding incentives comes purely from the payment rule.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 9: Open Auctions ---
    {
      id: "w7-f09",
      kind: "beamer-frame",
      sectionTag: "Section 2 · Four Standard Formats",
      title: "Open Auctions: English and Dutch",
      blocks: [
        {
          kind: "table",
          headers: ["Format", "Process", "Standard Private-Value Logic"],
          rows: [
            [
              "English",
              "Price rises until only one bidder remains.",
              "Resembles a second-price auction: the winner pays near the point at which the second-highest bidder exits.",
            ],
            [
              "Dutch",
              "Price falls until one bidder accepts.",
              "Resembles a first-price auction: the bidder chooses when to stop and pays that price.",
            ],
          ],
        },
        {
          kind: "callout-line",
          text: "English ≈ second price; Dutch ≈ first price.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The equivalence is strategic under the standard private-value model; the information revealed during an open auction may matter in richer environments.",
        ],
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 3: Bidding Incentives
    // ==================================================

    // --- Frame 10: Second-Price Auction ---
    {
      id: "w7-f10",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Bidding Incentives",
      title: "Second-Price Auction: Bid Your Value",
      revealStages: [
        { label: "True Value Anchor", hint: "Show why truthful bidding bᵢ = vᵢ = 100 wins whenever profitable" },
        { label: "Underbidding Risk", hint: "Reveal the amber zone where bidding 70 misses a profitable win at rival bid 80" },
        { label: "Overbidding Danger", hint: "Reveal the crimson zone where bidding 120 wins at a loss when rival bids 110" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Standard Result",
          paragraphs: [
            "In a private-value second-price auction, bidding your true valuation is a weakly dominant strategy.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Highest Rival Bid Below Your Value",
              list: {
                items: [
                  "You want to win.",
                  "Bidding your value wins.",
                  "You pay the rival's lower bid.",
                  "Your surplus is positive.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Highest Rival Bid Above Your Value",
              list: {
                items: [
                  "You want to lose.",
                  "Bidding your value loses.",
                  "Winning would require paying too much.",
                  "Truthful bidding avoids the loss.",
                ],
              },
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "second-price-regions",
          compact: true,
          caption: "Deviating below vᵢ = 100 sacrifices profitable wins; deviating above vᵢ risks winning at a negative surplus.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasize weak dominance: you don't even need beliefs about how rivals bid to know that truthful bidding b = v cannot be beaten.",
        ],
        bilingualCue: "次價拍賣的核心性質：在私有估值環境下，誠實報出真實估值是弱佔優策略。",
        suggestedMinutes: 4,
      },
    },

    // --- Frame 11: Worked Check Underbidding ---
    {
      id: "w7-f11",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Bidding Incentives",
      title: "Worked Check: Underbidding",
      revealStages: [
        { label: "Compare Bid 100 vs. Bid 70", hint: "Walk through payoffs when value = 100 and highest rival bid = 80" },
        { label: "Why Underbidding Hurts", hint: "Show that shading never reduces payment when you win—it only risks losing surplus" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Your Value Is 100; Highest Rival Bid Is 80",
          list: {
            items: [
              {
                text: "Bid 100: you win, pay 80, and receive surplus",
                math: "100 - 80 = 20.",
              },
              "Bid 70: you lose even though buying at 80 would have been profitable.",
            ],
          },
        },
        {
          kind: "block",
          title: "Why Underbidding Can Hurt",
          tone: "alert",
          paragraphs: [
            "A lower bid does not reduce the second-price payment when you win. It can only cause you to lose an outcome you wanted.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Ask students: what if you bid 90 instead of 100? You still win and still pay 80—so bidding 90 never improves on 100, and risks losing whenever the rival bids between 90 and 100.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 12: Worked Check Overbidding ---
    {
      id: "w7-f12",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Bidding Incentives",
      title: "Worked Check: Overbidding",
      revealStages: [
        { label: "Compare Bid 100 vs. Bid > 110", hint: "Walk through payoffs when value = 100 and highest rival bid = 110" },
        { label: "Cutoff vs. Payment Rule", hint: "Reveal why your bid sets the winning cutoff while the rival's bid sets payment" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Your Value Is 100; Highest Rival Bid Is 110",
          list: {
            items: [
              "Bid 100: you lose and pay nothing.",
              {
                text: "Bid above 110: you may win and pay 110, producing surplus",
                math: "100 - 110 = -10.",
              },
            ],
          },
        },
        {
          kind: "block",
          title: "Why Overbidding Can Hurt",
          tone: "alert",
          paragraphs: [
            "A bid above value can make you win precisely when you would prefer to lose.",
          ],
          revealAtStep: 1,
        },
        {
          kind: "callout-line",
          text: "Your bid selects the winning cutoff; a rival's bid determines the payment.",
          size: "lg",
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "This single sentence explains Vickrey auctions completely: your bid controls the win/lose threshold, while someone else's bid controls the price you pay.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 13: First-Price Bid Shading ---
    {
      id: "w7-f13",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Bidding Incentives",
      title: "First-Price Auction: The Bid-Shading Trade-off",
      revealStages: [
        { label: "Margin vs. Win Probability", hint: "Compare conditional margin (vᵢ − b) against rising win probability P(win | b)" },
        { label: "Expected Surplus Curve", hint: "Multiply margin by win probability to trace expected surplus E[π(b)]" },
        { label: "Optimal Bid Shade b*", hint: "Reveal the optimal shaded bid b* < vᵢ and the Bid Shading rule" },
      ],
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Bid Higher",
              list: {
                items: [
                  "Greater probability of winning",
                  "Useful against aggressive rivals",
                  "Lower surplus if you win",
                ],
              },
            },
            {
              kind: "block",
              title: "Bid Lower",
              list: {
                items: [
                  "Greater surplus if you win",
                  "Useful against conservative rivals",
                  "Greater probability of losing",
                ],
              },
            },
            {
              kind: "block",
              title: "Bid Shading",
              tone: "alert",
              paragraphs: [
                "A bidder normally submits less than its value because bidding the full value leaves no surplus when it wins.",
              ],
              revealAtStep: 2,
            },
          ],
          right: [
            {
              kind: "tikz-diagram",
              diagramId: "first-price-shading",
              caption: "Expected surplus E[π(b)] = (vᵢ − b)·P(win) peaks strictly below true value vᵢ, creating an optimal bid shade.",
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Unlike second price, there is no dominant strategy in a first-price auction—your optimal shade depends directly on beliefs about competitors.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 14: What Determines a First-Price Bid? ---
    {
      id: "w7-f14",
      kind: "beamer-frame",
      sectionTag: "Section 3 · Bidding Incentives",
      title: "What Determines a First-Price Bid?",
      blocks: [
        {
          kind: "list",
          items: [
            "Your valuation of the object",
            "The number of competitors",
            "Beliefs about rivals' valuations and bids",
            "Risk attitudes",
            "Reserve prices and minimum increments",
            "Information revealed during the auction",
          ],
        },
        {
          kind: "callout-line",
          text: "Balance the probability of winning against the profit conditional on winning.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Ask intuitively: how does adding more bidders affect your bid shade? More competitors push you to shade less (bid closer to value).",
        ],
        suggestedMinutes: 3,
      },
    },

    // ==================================================
    // SECTION 4: Seller Revenue and Common Values
    // ==================================================

    // --- Frame 15: Revenue Equivalence ---
    {
      id: "w7-f15",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Seller Revenue and Common Values",
      title: "Revenue Equivalence: A Benchmark",
      blocks: [
        {
          kind: "block",
          title: "Benchmark Result",
          paragraphs: [
            "Under standard assumptions, common auction formats can generate the same expected seller revenue.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Standard assumptions",
              list: {
                items: [
                  "Risk-neutral bidders",
                  "Symmetric bidders",
                  "Independent private values",
                  "Highest-value bidder receives the object",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Why formats can differ",
              tone: "alert",
              list: {
                items: [
                  "Risk aversion",
                  "Bidder asymmetry",
                  "Common or affiliated values",
                  "Reserve prices or platform rules",
                ],
              },
            },
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Treat revenue equivalence as a benchmark, not a universal rule.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 16: Revenue Equivalence Intuition ---
    {
      id: "w7-f16",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Seller Revenue and Common Values",
      title: "Revenue Equivalence: Simple Intuition",
      blocks: [
        {
          kind: "block",
          title: "Suppose Valuations Are 10, 9, 8, and 7",
          list: {
            items: [
              "In a second-price auction, truthful bids make the value-10 bidder win and pay 9.",
              "In a first-price auction, the highest-value bidder shades its bid because it pays its own bid.",
              "Under the benchmark model, equilibrium bid shading adjusts so that expected revenue matches the relevant competing valuation.",
            ],
          },
        },
        {
          kind: "block",
          title: "Interpretation",
          tone: "alert",
          paragraphs: [
            "The payment rules differ, but strategic adjustment can offset the apparent revenue difference on average.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Emphasize why sellers cannot trivially assume 'first price always raises more than second price'—bidders anticipate the rule and shade downward accordingly.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 17: Winner's Curse ---
    {
      id: "w7-f17",
      kind: "beamer-frame",
      sectionTag: "Section 4 · Seller Revenue and Common Values",
      title: "Winner's Curse",
      revealStages: [
        { label: "Common-Value Logic", hint: "Explain why winning reveals that every rival estimated or bid lower" },
        { label: "Managerial Warning", hint: "Highlight why winning is not success when payment exceeds underlying value" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Common-Value Logic",
          paragraphs: [
            "When bidders estimate the same underlying asset value, the winner is often the bidder with the most optimistic estimate.",
          ],
        },
        {
          kind: "list",
          items: [
            "Winning is informative: every rival estimated less or bid less.",
            "The unconditional estimate may therefore be too optimistic conditional on winning.",
            "A rational bidder should adjust for the information contained in the event of winning.",
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "winners-curse",
          compact: true,
          caption: "Even with unbiased estimates centered at true value V, the winning (maximum) estimate systematically overshoots V.",
        },
        {
          kind: "block",
          title: "Managerial Warning",
          tone: "alert",
          paragraphs: [
            "Winning is not success if the payment exceeds the asset's underlying value.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Classic intuition: imagine bidding on a jar of coins—even if every bidder's estimate is unbiased on average, the highest estimate is almost always an overestimate.",
        ],
        bilingualCue: "贏家詛咒：在共同估值拍賣中，得標本身就意味著你的估計比所有對手都更樂觀，因此理性出價必須事前向下修正。",
        suggestedMinutes: 4,
      },
    },

    // ==================================================
    // SECTION 5: Auction Design in Practice
    // ==================================================

    // --- Frame 18: Proxy Bidding ---
    {
      id: "w7-f18",
      kind: "beamer-frame",
      sectionTag: "Section 5 · Auction Design in Practice",
      title: "Proxy Bidding on a Platform",
      blocks: [
        {
          kind: "block",
          title: "How It Works",
          paragraphs: [
            "A bidder enters a maximum willingness to pay. The platform raises the standing bid only as needed and stops at the stated limit.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Enter the maximum amount the item is worth to you.",
            "The system raises your standing bid by the required increment.",
            "If a rival remains below your maximum, you stay in front.",
            "If a rival exceeds your maximum, the system stops bidding for you.",
          ],
        },
        {
          kind: "block",
          title: "Design Details",
          tone: "alert",
          paragraphs: [
            "Bid increments, closing rules, reserve prices, and information disclosure can change behaviour.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Connect proxy bidding (e.g., eBay) directly to the English / second-price mechanism—and note how hard closing deadlines can trigger last-second 'sniping'.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 19: Digital Advertising Auctions ---
    {
      id: "w7-f19",
      kind: "beamer-frame",
      sectionTag: "Section 5 · Auction Design in Practice",
      title: "Digital Advertising Auctions",
      blocks: [
        {
          kind: "block",
          title: "The Allocation Problem",
          paragraphs: [
            "A platform has limited advertising positions. Multiple advertisers value a position differently and compete through bids.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Bidder questions",
              list: {
                items: [
                  "What is a click or conversion worth?",
                  "How much should the bid be shaded?",
                  "How valuable is a particular keyword?",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Platform questions",
              list: {
                items: [
                  "First-price or second-price payment?",
                  "How should relevance or quality enter ranking?",
                  "What if bidders are highly asymmetric?",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "A theoretically elegant rule may perform differently when competition is thin or bidders are asymmetric.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Highlight how real ad exchanges weigh both bid size and ad quality/click-through relevance when ranking slots.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 20: Spectrum Auctions ---
    {
      id: "w7-f20",
      kind: "beamer-frame",
      sectionTag: "Section 5 · Auction Design in Practice",
      title: "Spectrum Auctions: Multiple Related Licences",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Complementarity",
              list: {
                items: [
                  "Neighbouring regions may be more valuable together.",
                  "A consistent band may support network deployment.",
                  "Winning one licence can raise another licence's value.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Substitutability",
              list: {
                items: [
                  "Some licences perform similar functions.",
                  "Technical constraints may reduce joint value.",
                  "Winning one licence can lower another licence's value.",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Design Challenge",
          tone: "alert",
          paragraphs: [
            "Selling related licences is a package-design problem, not merely a sequence of independent single-item auctions.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Point out the exposure risk when complementary licences are sold one by one: a carrier might overpay for licence A and then fail to win neighbouring licence B.",
        ],
        suggestedMinutes: 4,
      },
    },

    // --- Frame 21: Reverse Auctions ---
    {
      id: "w7-f21",
      kind: "beamer-frame",
      sectionTag: "Section 5 · Auction Design in Practice",
      title: "Reverse Auctions and Procurement",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Ordinary Auction",
              list: {
                items: [
                  "One seller, many buyers",
                  "Highest acceptable bid wins",
                  "Used to sell an asset or right",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Reverse Auction",
              list: {
                items: [
                  "One buyer, many suppliers",
                  "Lowest acceptable offer wins",
                  "Used for sourcing and procurement",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Reverse Second Price",
          paragraphs: [
            "The lowest-cost supplier wins but is paid the second-lowest offer.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "In a reverse second-price procurement auction, bidding your true production cost is the mirror-image weakly dominant strategy.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 22: Procurement (3-Column Layout) ---
    {
      id: "w7-f22",
      kind: "beamer-frame",
      sectionTag: "Section 5 · Auction Design in Practice",
      title: "Procurement: Price Is Not the Only Dimension",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Price Score",
              list: {
                items: [
                  "Lower price",
                  "Announced formula",
                  "Delivery risk",
                ],
              },
            },
          ],
          middle: [
            {
              kind: "block",
              title: "Quality Score",
              list: {
                items: [
                  "Technical capability",
                  "Reliability",
                  "Verifiable evidence",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Combined Award",
              list: {
                items: [
                  "Stated weights",
                  "Minimum standards",
                  "Best evaluated offer",
                ],
              },
            },
          ],
        },
        {
          kind: "block",
          title: "Managerial Lesson",
          tone: "alert",
          paragraphs: [
            "A low bid is valuable only if the supplier can deliver the required quality.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Scoring auctions combine price and verifiable technical quality so buyers avoid selecting under-qualified low-ball bidders.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 23: Open vs. Sealed Bidding ---
    {
      id: "w7-f23",
      kind: "beamer-frame",
      sectionTag: "Section 5 · Auction Design in Practice",
      title: "Open Versus Sealed Bidding",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Open Bidding",
              list: {
                items: [
                  "Participants observe the price path.",
                  "Rival behaviour may reveal information.",
                  "Useful when others' signals affect value estimates.",
                  "May intensify rivalry or anchoring.",
                ],
              },
            },
          ],
          right: [
            {
              kind: "block",
              title: "Sealed Bidding",
              list: {
                items: [
                  "Bids are submitted privately.",
                  "Less information is revealed during bidding.",
                  "Natural when values are largely independent.",
                  "Requires beliefs about rivals before submission.",
                ],
              },
            },
          ],
        },
        {
          kind: "callout-line",
          text: "The information rule can matter as much as the payment rule.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Bridge directly toward Class 9: open bidding helps reduce winner's curse when values are affiliated, whereas sealed bidding can better deter collusion and protect weak bidders.",
        ],
        suggestedMinutes: 3,
      },
    },

    // ==================================================
    // SECTION 6: Applications
    // ==================================================

    // --- Frame 24: Application for Next Class ---
    {
      id: "w7-f24",
      kind: "beamer-frame",
      sectionTag: "Section 6 · Applications",
      title: "Application for Next Class: Digital Ad Opportunity",
      blocks: [
        {
          kind: "block",
          title: "The Situation",
          paragraphs: [
            "A digital advertising opportunity is worth HK$50 per click to your company.",
          ],
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "What would you bid in a second-price auction, and why?",
            "Why can bidding HK$30 lose a profitable opportunity?",
            "Why can bidding HK$70 create a loss?",
            "What would you bid in a first-price auction?",
            "Which platform rules or market conditions change your answer?",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Questions 4 and 5 need not have one universal numerical answer. Students should state beliefs, risk assumptions, and relevant platform rules.",
        ],
        suggestedMinutes: 6,
      },
    },

    // --- Frame 25: Checklist ---
    {
      id: "w7-f25",
      kind: "beamer-frame",
      sectionTag: "Section 6 · Applications",
      title: "Checklist for an Auction Analysis",
      blocks: [
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "Define the Environment",
              list: {
                items: [
                  "What is being allocated?",
                  "Who are the bidders?",
                  "Private value or common value?",
                  "Single item or related package?",
                  "What information is observed?",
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
                  "Who wins?",
                  "What does the winner pay?",
                  "Is truthful bidding optimal?",
                  "What assumptions drive revenue?",
                  "What rule changes behaviour?",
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
            "Can you explain both the bidder's strategy and the seller's design choice?",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Encourage students to always wear both hats: the bidder's optimal response AND the auction designer's objective.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 26: Application Debrief ---
    {
      id: "w7-f26",
      kind: "beamer-frame",
      sectionTag: "Section 6 · Applications",
      title: "Application Debrief",
      revealStages: [
        { label: "Debrief Questions", hint: "Walk through the five auction analysis debrief questions" },
        { label: "Managerial Lesson", hint: "Reveal how incentives, information, competition, and rules interact" },
      ],
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Which part of the rule determines allocation?",
            "Which part determines payment?",
            "Does the bid affect only winning, or also the amount paid?",
            "What must the bidder believe about competitors?",
            "Which assumption could reverse the recommendation?",
          ],
        },
        {
          kind: "block",
          title: "Managerial Lesson",
          paragraphs: [
            "Auction performance depends on incentives, information, competition, and implementation details.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Question 3 is the heart of auction theory: decoupling payment from your own bid (as in second price) is what makes truthful revelation incentive-compatible.",
        ],
        suggestedMinutes: 5,
      },
    },

    // ==================================================
    // SECTION 7: Consolidate
    // ==================================================

    // --- Frame 27: Main Takeaways ---
    {
      id: "w7-f27",
      kind: "beamer-frame",
      sectionTag: "Section 7 · Consolidate",
      title: "Class 8: Main Takeaways",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "An auction maps bids into allocation and payment.",
            "Private information makes the auction rule strategically important.",
            "In a second-price auction, truthful bidding is weakly dominant under the standard model.",
            "In a first-price auction, bidders trade off winning probability against surplus.",
            "English auctions resemble second-price auctions; Dutch auctions resemble first-price auctions.",
            "Common-value settings create winner's-curse concerns.",
            "Revenue equivalence is a benchmark whose assumptions must be checked.",
            "Real mechanisms add reserve prices, increments, quality rules, and information policies.",
          ],
        },
        {
          kind: "callout-line",
          text: "Identify the value environment. Read the payment rule. Derive the incentive. Test the assumptions.",
          size: "lg",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Close the core lesson with the four-step habit: Identify the value environment → Read the payment rule → Derive the incentive → Test the assumptions.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Frame 28: Exit Ticket ---
    {
      id: "w7-f28",
      kind: "beamer-frame",
      sectionTag: "Section 7 · Consolidate",
      title: "Exit Ticket and Looking Ahead",
      blocks: [
        {
          kind: "block",
          title: "Exit Ticket",
          paragraphs: [
            "Why is bidding true value sensible in a second-price auction? Why does the same reasoning fail in a first-price auction?",
          ],
        },
        {
          kind: "block",
          title: "Looking Ahead",
          paragraphs: [
            "Compare auction formats from the seller's perspective and examine how bidder asymmetry, risk, and platform rules change the benchmark predictions.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "A strong exit-ticket answer highlights that your bid affects only whether you win in second price, whereas it directly raises your own payment in first price.",
        ],
        suggestedMinutes: 4,
      },
    },
  ],

  // ==================================================
  // OPTIONAL SUPPLEMENTARY SLIDES (Shared Website + Slides Appendix)
  // Excluded from main 28-slide count
  // ==================================================
  appendixSlides: [
    // --- Appendix S1 (Unnumbered Separator) ---
    {
      id: "w7-app-0",
      kind: "beamer-frame",
      sectionTag: "Optional Supplementary Slides",
      title: "Optional Supplementary Slides",
      isUnnumbered: true,
      blocks: [
        {
          kind: "separator",
          title: "Optional Supplementary Slides",
          subtitle: "Second-price dominance check, common auction errors, and auction-rule design checklist",
          note: "These slides are not part of the main Class 8 slide count.",
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "The main Class 8 lesson ends here. Everything after this separator is optional supplementary material.",
          "The following slides give the formal weak-dominance proof for second-price auctions, review five common auction errors, and provide an 8-point auction-rule design checklist.",
        ],
        suggestedMinutes: 1,
      },
    },

    // --- Appendix S2 (Beamer Appendix 1) ---
    {
      id: "w7-app-1",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Dominance Proof",
      title: "Second-Price Dominance Check",
      isUnnumbered: true,
      revealStages: [
        { label: "Case Split (r < v vs. r > v)", hint: "Check payoffs against any highest rival bid r" },
        { label: "Weak Dominance Conclusion", hint: "Conclude that b = v is at least as good as every alternative bid" },
      ],
      blocks: [
        {
          kind: "block",
          title: "Notation",
          paragraphs: [
            "Let your value be v, your bid be b, and the highest rival bid be r.",
          ],
        },
        {
          kind: "columns",
          left: [
            {
              kind: "block",
              title: "If r < v",
              paragraphs: [
                "You want to win and receive payoff v − r > 0. Bidding v wins. An underbid below r loses this surplus.",
              ],
            },
          ],
          right: [
            {
              kind: "block",
              title: "If r > v",
              paragraphs: [
                "You want to lose. Bidding v loses. An overbid above r wins and produces payoff v − r < 0.",
              ],
            },
          ],
        },
        {
          kind: "tikz-diagram",
          diagramId: "app-vickrey-dominance",
          compact: true,
          caption: "Comparing payoffs against any rival bid r shows b = v captures surplus whenever r < v and avoids losses whenever r > v.",
        },
        {
          kind: "block",
          title: "Conclusion",
          tone: "alert",
          paragraphs: [
            "Bidding b = v is at least as good as every alternative bid for every possible highest rival bid.",
          ],
          revealAtStep: 1,
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Note also the knife-edge case r = v: winning or losing both yield zero surplus (v − r = 0), so b = v remains weakly dominant in every case.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S3 (Beamer Appendix 2) ---
    {
      id: "w7-app-2",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Common Errors",
      title: "Common Auction Errors",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Common Error", "Better Check"],
          rows: [
            [
              "Call the auction “second price” because there are two bidders.",
              "Identify the payment rule: does the winner pay the highest losing bid?",
            ],
            [
              "Bid true value in every auction.",
              "Truthful bidding is the standard result for second price, not first price.",
            ],
            [
              "Assume winning is always good.",
              "Compare the payment with value and consider the winner's curse.",
            ],
            [
              "Apply revenue equivalence without qualifications.",
              "Check risk neutrality, symmetry, independence, and allocation assumptions.",
            ],
            [
              "Evaluate procurement on price alone.",
              "State minimum quality and the price–quality scoring rule.",
            ],
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Review these five misconceptions before Class 9—especially confusing the number of bidders with the second-price payment rule.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S4 (Beamer Appendix 3) ---
    {
      id: "w7-app-3",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Design Checklist",
      title: "Auction-Rule Design Checklist",
      isUnnumbered: true,
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Define the eligible bidders and object or package being allocated.",
            "State whether bids are open or sealed.",
            "State the allocation rule and tie-breaking rule.",
            "State the payment rule.",
            "Decide whether to use a reserve price and minimum increment.",
            "Specify the closing or activity rule.",
            "Explain what information is disclosed before, during, and after bidding.",
            "Identify quality, reliability, or non-price requirements.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Handy blueprint for any procurement, ad-platform, or licensing auction design assignment.",
        ],
        suggestedMinutes: 3,
      },
    },

    // --- Appendix S5 (Shared Key Terms Quick Reference) ---
    {
      id: "w7-app-4",
      kind: "beamer-frame",
      sectionTag: "Supplementary · Key Terms Quick Reference",
      title: "Class 8 Key Terms Quick Reference",
      isUnnumbered: true,
      blocks: [
        {
          kind: "table",
          headers: ["Term", "Plain-English Meaning"],
          rows: [
            [
              "Allocation & payment rules",
              "The two components of any auction mechanism: who receives the item and how much each participant pays.",
            ],
            [
              "Private vs. common value",
              "Private value depends on a bidder's own use; common value reflects a shared asset value estimated with noisy signals.",
            ],
            [
              "Second-price truthful bidding",
              "Bidding your true value (b = v) is weakly dominant in a private-value second-price auction because rivals' bids set the price.",
            ],
            [
              "First-price bid shading",
              "Bidding below true value to trade off a slightly lower win probability for positive surplus upon winning.",
            ],
            [
              "Revenue equivalence & winner's curse",
              "Benchmark where standard formats yield equal expected revenue; winner's curse warns that winning a common-value auction implies your estimate was the most optimistic.",
            ],
          ],
        },
        {
          kind: "block",
          title: "Revision Tip",
          paragraphs: [
            "Always check the payment rule first: ask whether your own bid changes the price you pay if you win.",
          ],
        },
      ],
      speakerNotes: {
        talkingPoints: [
          "Shared quick-reference slide appearing identically at the end of both the website notes and the Presenter Mode Appendix.",
          "Prepares students for Class 9's deeper dive into seller mechanism design, reserve prices, and collusion.",
        ],
        suggestedMinutes: 2,
      },
    },
  ],
};
