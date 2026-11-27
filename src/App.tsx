import React, { useState, useEffect, useMemo, useRef } from "react";
import { LectureNotesView } from "./components/LectureNotesView";
import { GameTreeDiagram } from "./components/GameTreeDiagram";
import { DominanceSolvableMatrix } from "./components/DominanceSolvableMatrix";
import { CommitmentGameTree } from "./components/CommitmentGameTree";
import { MixedStrategyVisualizer } from "./components/MixedStrategyVisualizer";
import { RepeatedGameSimulator } from "./components/RepeatedGameSimulator";
import { AuctionSimulator } from "./components/AuctionSimulator";
import { MechanismDesignSimulator } from "./components/MechanismDesignSimulator";
import { BargainingSimulator } from "./components/BargainingSimulator";
import { AsymmetricInfoSimulator } from "./components/AsymmetricInfoSimulator";
import { CourseSynthesisWorkbench } from "./components/CourseSynthesisWorkbench";
import { GlobalSearchModal, SearchDestination } from "./components/GlobalSearchModal";
import { OligopolySimulator } from "./components/OligopolySimulator";
import {
  ExamAndMistakeWorkbench,
  QuizMode,
  MistakeEntry,
  ExamAttemptRecord,
} from "./components/ExamAndMistakeWorkbench";
import { MathTex } from "./components/MathTex";
import { OverviewRoadmapView } from "./components/OverviewRoadmapView";
import {
  computeStrategicRadarProfile,
  evaluateAllLeaderboardBadges,
  type BadgeHistoryRecord,
  type EvaluatedCompetencyBadge,
} from "./data/competencyBadges";
import {
  SidebarCompetencyPanel,
  BadgeUnlockToast,
} from "./components/SidebarCompetencyPanel";
import { PresenterModeModal } from "./components/PresenterModeModal";
import { CURATED_WEEK_DECKS } from "./data/curatedDecks";

// --- Clean Inline Lucide Icons ---
    const Icon = ({ name, className = "w-5 h-5", ...props }) => {
      const paths = {
        book: <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20M4 19.5V4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5" />,
        checkCircle: <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3" />,
        circle: <circle cx="12" cy="12" r="10" />,
        check: <polyline points="20 6 9 17 4 12" />,
        clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
        award: <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></>,
        chevronRight: <polyline points="9 18 15 12 9 6" />,
        chevronDown: <polyline points="6 9 12 15 18 9" />,
        download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
        upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>,
        externalLink: <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>,
        play: <polygon points="5 3 19 12 5 21 5 3" />,
        fileText: <><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></>,
        barChart: <><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></>,
        helpCircle: <><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
        refresh: <><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></>,
        save: <><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></>,
        target: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
        zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
        layers: <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
        eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
        eyeOff: <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></>,
        lightbulb: <><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></>,
        shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
        sparkles: <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />,
        x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
        printer: <><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></>,
        code: <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>,
        gitBranch: <><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></>,
        table: <><path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/></>,
        present: <><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></>
      };

      // Parse Tailwind width/height classes into explicit pixel dimensions for fallback safety
      let iconPx = 20;
      if (className.includes("w-2.5") || className.includes("h-2.5")) iconPx = 10;
      else if (className.includes("w-3 ") || className.endsWith("w-3") || className.includes("h-3")) iconPx = 12;
      else if (className.includes("w-3.5") || className.includes("h-3.5")) iconPx = 14;
      else if (className.includes("w-4") || className.includes("h-4")) iconPx = 16;
      else if (className.includes("w-5") || className.includes("h-5")) iconPx = 20;
      else if (className.includes("w-6") || className.includes("h-6")) iconPx = 24;
      else if (className.includes("w-7") || className.includes("h-7")) iconPx = 28;
      else if (className.includes("w-8") || className.includes("h-8")) iconPx = 32;
      else if (className.includes("w-10") || className.includes("h-10")) iconPx = 40;

      if (name === "xLogo") {
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconPx}
            height={iconPx}
            style={{ width: `${iconPx}px`, height: `${iconPx}px`, maxWidth: `${iconPx}px`, maxHeight: `${iconPx}px`, flexShrink: 0, display: "inline-block" }}
            fill="currentColor"
            className={className}
            {...props}
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        );
      }

      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width={iconPx}
          height={iconPx}
          style={{ width: `${iconPx}px`, height: `${iconPx}px`, maxWidth: `${iconPx}px`, maxHeight: `${iconPx}px`, flexShrink: 0, display: "inline-block" }}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          {...props}
        >
          {paths[name] || <circle cx="12" cy="12" r="8" />}
        </svg>
      );
    };

    // --- Official Course Recaps Data (Synthesized from Lecture Materials) ---
    const WEEK0_RECAP = {
      weekId: 0,
      title: "Course Overview & Strategic Diagnosis: Methodological Foundations and Whole-Course Roadmap",
      chineseTitle: "課程全景導覽：策略診斷框架與方法論基礎",
      duration: "14 Core Slides + 6 Supplementary • Lecture Material",
      markdownPath: "./recaps/week00-recap.md",
      academicTakeaway: "Make better decisions when other decision-makers are thinking too: diagnose the problem, define the players and payoffs, and choose the representation that matches reality.",
      chineseTakeaway: "當其他決策者也在深謀遠慮時，做出更優決策：先診斷策略問題，釐清參與者與回報，再選用符合真實時序與資訊結構的博弈模型。",
      readTime: "14 Core Slides + 6 Supplementary",
      intro: "Week 0 establishes the guiding mental model and 5-Step Strategic Diagnosis Framework applied across the entire executive course (Weeks 1–10 core modules plus Week 11 Course Conclusion & Executive Synthesis) in the exact unified web-notes and presentation format. Across four core sections—Strategic Mindset, The Diagnostic Framework, Course Roadmap & Standards, and Consolidate—students learn what game theory is and is not, match matrices vs. trees to timing, review the 40/20/40 assessment and AI policy, and access 6 shared Optional Supplementary slides.",
      sections: [
        {
          id: "w0-core-philosophy",
          title: "What Game Theory Is (and Is NOT)",
          chineseTitle: "博弈論的本質：科學思維 vs. 認識誤區",
          content: [
            "Game theory provides formal tools to anticipate strategic responses, detect stable equilibria, escape destructive traps (such as price wars), and structure credible commitments.",
            "It is NOT a manipulative handbook to defeat rivals at all costs, nor does it guarantee a single magic move in every situation. Its true value lies in disciplined diagnosis."
          ]
        },
        {
          id: "w0-diagnosis-framework",
          title: "The 5-Step Strategic Diagnosis Framework",
          chineseTitle: "五步驟策略診斷框架",
          steps: [
            { step: 1, title: "Decision", desc: "Who must decide what? Identify the primary strategic choice facing your firm." },
            { step: 2, title: "Game", desc: "Who are the players, and what actions are realistically available to each?" },
            { step: 3, title: "Structure", desc: "What is the timing (simultaneous vs. sequential), information transparency, and payoffs?" },
            { step: 4, title: "Analysis", desc: "What responses, dominant strategies, or equilibria does the model predict?" },
            { step: 5, title: "Recommendation", desc: "What should the executive do, and what critical assumption could reverse the conclusion?" }
          ]
        },
        {
          id: "w0-representations",
          title: "Two Core Strategic Representations",
          chineseTitle: "兩大核心表象：收益矩陣 vs. 博弈樹",
          comparison: [
            { form: "Payoff Matrix (Normal Form)", use: "Simultaneous moves: players act without knowing rivals' current choices (e.g. price competition, ad budgets, AI capex). Formalized in Week 1." },
            { form: "Game Tree (Extensive Form)", use: "Sequential moves: decisions occur in order, and later movers observe earlier actions (e.g. market entry, product launches, preemptive capacity). Formalized in Week 2." }
          ]
        }
      ]
    };

    const WEEK1_RECAP = {
      weekId: 1,
      title: "Course Recap: The Nature of Strategic Interaction",
      chineseTitle: "課堂精華回顧：策略互動的本質與囚徒困境",
      duration: "18 Core Slides + 8 Supplementary • Lecture Material",
      markdownPath: "./recaps/week01-recap.md",
      academicTakeaway: "When your best decision depends on what someone else decides, model the game first, compare payoffs through best responses, check for dominance, and question the assumptions.",
      chineseTakeaway: "當你的最佳決策取決於對手的選擇時，先為博弈建模，透過最佳反應比較報酬、識別優勢策略，並檢視模型背後的假設。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Week 1 introduces strategic interaction at a clear, practical level: situations where your best choice depends on what someone else chooses. Using a simple 2×2 Pricing Game and three real-world business cases, we learn how to structure a game into players, actions, and payoffs, solve it with best responses and strictly dominant strategies, and recognize when changing an assumption changes the entire prediction.",
      sections: [
        {
          id: "w1-elements",
          title: "1. Diagnose the Game: Players, Actions & Payoffs",
          chineseTitle: "診斷博弈：參與者、行動與報酬",
          summary: "Before debating what will happen, write down three core elements and check the information structure.",
          points: [
            { label: "Players", desc: "Who are the decision-makers whose choices interact? (e.g., Firm A and Firm B)" },
            { label: "Actions", desc: "What specific choices can each player make? (e.g., Keep High Price or Cut Price)" },
            { label: "Payoffs", desc: "What does each player get under every combination of choices? (profit, share, or value)" }
          ],
          insight: "Simultaneous moves are about information, not the clock. A game is simultaneous whenever each player must choose without seeing what the other player chose—even if the decisions happen on different days."
        },
        {
          id: "w1-responses",
          title: "2. Payoff Matrices & Best Responses",
          chineseTitle: "報酬矩陣與最佳反應分析",
          content: [
            "In a 2×2 payoff matrix, each cell lists a pair of numbers: the first (blue) number is the Row player's payoff, and the second (red) number is the Column player's payoff.",
            "In the Pricing Game—with payoffs (8, 8) if both keep High, (2, 12) or (12, 2) if only one cuts, and (4, 4) if both Cut—we solve by holding the rival's choice fixed and asking: what is my best response?",
            "If Firm B keeps High, Firm A compares Cut (12) vs. High (8), so Cut is Firm A's best response. If Firm B Cuts, Firm A compares Cut (4) vs. High (2), so Cut is again Firm A's best response."
          ]
        },
        {
          id: "w1-dilemma",
          title: "3. Strictly Dominant Strategies & The Prisoner's Dilemma",
          chineseTitle: "嚴格優勢策略與囚徒困境",
          content: [
            "An action is a strictly dominant strategy if it gives a strictly higher payoff than every other choice no matter what the other player does. In the Pricing Game, Cut is strictly dominant for both Firm A and Firm B.",
            "Because both firms follow their own individual incentive to Cut, the predicted outcome is (Cut, Cut) with payoffs (4, 4)—even though both firms would earn (8, 8) if both kept High prices.",
            "This is the essence of the Prisoner's Dilemma: the problem is not stupidity or confusion, but a conflict between individual rationality and joint interest."
          ],
          coreRule: "Individual incentives can push both sides into an outcome that leaves everyone worse off than cooperation."
        },
        {
          id: "w1-applications",
          title: "4. Three Business Applications",
          chineseTitle: "三大商業實戰應用案例",
          summary: "The same diagnostic lens applies across industries—and also shows when a situation is NOT a Prisoner's Dilemma.",
          cases: [
            {
              tag: "Platforms",
              name: "Food-Delivery Vouchers",
              detail: "Competing platforms face strong pressure to issue subsidies to steal orders. If both subsidize heavily, market shares remain roughly balanced while margins are burned—a classic Prisoner's Dilemma."
            },
            {
              tag: "Tech & AI",
              name: "AI Hardware Investment",
              detail: "Tech firms invest aggressively in compute and AI infrastructure because falling behind a rival carries severe strategic risk, even when mutual heavy spending squeezes near-term returns."
            },
            {
              tag: "Aviation",
              name: "Airline Baggage Policy",
              detail: "Not every competitive choice is a symmetric dilemma. When carriers differ in brand positioning, customer loyalty, or cost structure, one airline may profitably differentiate (e.g., keeping free bags) while rivals charge fees."
            }
          ]
        },
        {
          id: "w1-assumptions",
          title: "5. Solving the Game vs. Checking the Assumptions",
          chineseTitle: "求解博弈與檢視假設",
          content: [
            "Solving a payoff matrix is mechanical once the numbers are written down, but real strategic judgment comes from questioning whether those numbers and rules match reality.",
            "Ask what could change the prediction: What if one firm moves first and commits? What if firms compete repeatedly over time? What if customers reward reliability or capacity limits cap the upside of cutting price?"
          ],
          tools: [
            {
              tool: "Payoff Decomposition (報酬拆解)",
              desc: "In the Pricing Game, the dilemma arises because Temptation (12) > Reward (8) > Punishment (4) > Sucker (2). Change that ranking and the dilemma can disappear."
            },
            {
              tool: "Bridge to Week 2 (下週預告)",
              desc: "Next class relaxes simultaneous play: what happens when one player moves first and the rival observes that move before responding?"
            }
          ]
        }
      ]
    };

    const WEEK2_RECAP = {
      weekId: 2,
      title: "Course Recap: Games with Sequential Moves",
      chineseTitle: "課堂精華回顧：序貫博弈與向後歸納法",
      duration: "19 Core Slides + 12 Supplementary • Lecture Material",
      markdownPath: "./recaps/week02-recap.md",
      academicTakeaway: "When later players can observe and respond, timing changes the game. Read forward, solve backward via backward induction, and explain the timing mechanism.",
      chineseTakeaway: "當後來者能觀察先行者的行動並作出回應時，決策順序會改變博弈結果。正向閱讀博弈樹，逆向歸納求解，並釐清先動或後動優勢的機制。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Week 2 introduces sequential-move games where later players observe earlier actions before responding. Using the Entry Game, an Extended Entry Game, and a First- vs. Second-Mover timing comparison alongside three business applications, we learn how to read and solve game trees via backward induction, separate credible from non-credible threats, distinguish actions from complete strategies, and defend payoff assumptions.",
      sections: [
        {
          id: "w2-interdependence",
          title: "Review of Strategic Interdependence",
          chineseTitle: "策略依存性與合作困境回顧",
          content: [
            "The class began by revisiting the idea that a player's best decision depends on what other players are expected to do. Examples such as price competition illustrated how individually rational choices can produce poor outcomes for everyone.",
            "Although cooperation may improve the collective outcome, it can be difficult to sustain when each player has an incentive to act in their own short-term interest. Trust, shared norms, repeated interaction, and changes in incentives may help players avoid these outcomes."
          ]
        },
        {
          id: "w2-timing-types",
          title: "Simultaneous and Sequential Games",
          chineseTitle: "同時博弈 vs 序貫博弈",
          points: [
            { label: "Simultaneous Games", desc: "Players choose their actions without observing the current choices of others." },
            { label: "Sequential Games", desc: "Players move in turn, and later players observe earlier actions before making their decisions." }
          ],
          insight: "In a sequential game, the order of moves matters because an earlier action can influence how another player responds. Players must therefore look ahead and anticipate the consequences of each possible action. Business examples included product launches, market entry, pricing decisions, lending rates, and production decisions. These examples demonstrated that the value of moving first or waiting depends on the structure of the particular game."
        },
        {
          id: "w2-gametrees",
          title: "Representing Sequential Games with Game Trees",
          chineseTitle: "以博弈樹（Game Tree）呈現決策流程",
          elements: [
            "1. The players participating in the interaction",
            "2. The exact order in which they move",
            "3. The actions available at each decision point (nodes & branches)",
            "4. The possible paths generated by those actions",
            "5. The payoffs at the end of each path (terminal nodes)"
          ],
          warning: "Constructing the game tree requires careful judgment about who moves first, what later players observe, and which actions are realistically available. An incorrectly specified sequence of moves can lead to an incorrect strategic prediction."
        },
        {
          id: "w2-actions-vs-strategies",
          title: "Actions and Strategies",
          chineseTitle: "行動（Action）與策略（Strategy）的本質區別",
          definitions: [
            {
              term: "Action (行動)",
              desc: "A particular choice made at one single decision point."
            },
            {
              term: "Strategy (策略)",
              desc: "A complete plan describing what a player would do at every decision point at which they might be called upon to act."
            }
          ],
          detail: "When a player moves only once, the distinction between an action and a strategy may not appear important. When a player may move more than once or may need to respond to different earlier actions, however, a complete strategy must specify the player's intended response in every possible situation."
        },
        {
          id: "w2-backward-induction",
          title: "Backward Induction (向後歸納法)",
          chineseTitle: "向後歸納法的三步驟分析架構",
          summary: "Rather than beginning at the start of the game and simply predicting what might happen next, backward induction begins with the final decision.",
          steps: [
            { step: 1, title: "Identify the last player", desc: "Identify the last player required to make a decision at the terminal stages of the game." },
            { step: 2, title: "Determine final optimal action", desc: "Determine which action that player would choose at each possible final decision point by comparing terminal payoffs." },
            { step: 3, title: "Work backward through the tree", desc: "Work backward through the game tree, using these predicted choices to determine what earlier players should do." }
          ],
          takeaway: "By anticipating how later players will respond, an earlier player can select the action that produces the most favorable eventual outcome. Backward induction therefore connects present decisions with their future strategic consequences."
        },
        {
          id: "w2-market-entry",
          title: "Market Entry and the Incumbent's Response",
          chineseTitle: "市場進入與現有企業回應（對抗 vs 容納）",
          content: [
            "Market entry was used as a central example. A potential entrant first decides whether to enter a market. If entry occurs, the incumbent firm must decide whether to fight the entrant or accommodate its entry.",
            "The entrant should not base its decision only on the incumbent's stated threat to fight. Instead, it should examine the incumbent's payoffs after entry has already occurred. If accommodating entry would be more profitable than fighting, a rational incumbent would accommodate at that stage.",
            "The entrant can anticipate this response through backward induction. If entry followed by accommodation gives the entrant a favorable payoff, it may choose to enter despite the incumbent's threat.",
            "Core Lesson: Strategic decisions should be based on what another player will have an incentive to do when the relevant decision point is reached, rather than simply on what that player currently claims it will do."
          ]
        },
        {
          id: "w2-credibility",
          title: "Credible and Non-Credible Threats",
          chineseTitle: "可信威脅 vs 不可信威脅（廉價口頭威嚇）",
          content: [
            "The market-entry example introduced the importance of credibility. A threat can influence another player's behavior only if carrying it out would be rational when the time comes.",
            "An incumbent may announce that it will respond aggressively to any entrant. However, if fighting is costly and accommodation becomes more profitable after entry, the threat may not be credible. A rational entrant should therefore distinguish between the incumbent's words and its actual future incentives.",
            "A threat becomes more credible when the player has made a commitment that changes those incentives or makes retreat difficult. Investments in excess capacity, contractual obligations, established policies, and reputational concerns may make a threatened response more believable."
          ]
        },
        {
          id: "w2-mover-advantages",
          title: "First-Mover and Second-Mover Advantages",
          chineseTitle: "先行者優勢 vs 後發者優勢",
          comparison: [
            {
              side: "First-Mover Advantage (先行者)",
              benefits: [
                "Shaping the rules of the game by making an early commitment",
                "Securing early customers, key distributors, or scarce prime locations",
                "Preempting strategic capacity and erecting scale barriers",
                "Constraining the choices and strategic responses available to later entrants"
              ]
            },
            {
              side: "Second-Mover Advantage (後發者 / 快速跟隨者)",
              benefits: [
                "Observing the first mover's action and consumer adoption rates",
                "Learning from pioneer missteps, technical glitches, and regulatory friction",
                "Improving technology, features, and cost efficiency before launch",
                "Avoiding the enormous capital cost and uncertainty of pioneering a new market"
              ]
            }
          ],
          verdict: "Whether there is a first-mover advantage or second-mover advantage therefore depends on the specific payoffs, information, and available responses in the game."
        },
        {
          id: "w2-tech-launch",
          title: "Technology Launch Timing",
          chineseTitle: "科技新產品上市時機的權衡",
          tradeoffs: [
            {
              option: "Launching Early (搶先上市)",
              reasons: [
                "Establish a strong market position and user base",
                "Attract early adopters before competitors introduce substitutes",
                "Build an industry-leading reputation as an innovative pioneer",
                "Influence subsequent technical standards and ecosystem development"
              ]
            },
            {
              option: "Waiting (等待觀察後發制人)",
              reasons: [
                "Observe the performance and customer satisfaction of the early entrant",
                "Learn directly from competitor trial-and-error without paying the tuition",
                "Refine and harden the technology prior to commercial scale",
                "Avoid the severe risk and financial burn of market education"
              ]
            }
          ]
        },
        {
          id: "w2-platform-entry",
          title: "Platform Entry and Regulatory Responses",
          chineseTitle: "平台進入策略與監管回應博弈",
          content: [
            "The class also applied game-tree analysis to decisions involving platforms and regulators. A platform might choose among entry methods such as organic expansion, acquisition, or partnership, after which a regulator may approve, restrict, or challenge the chosen approach.",
            "To analyze such a situation, the model must clearly identify: (1) the platform and regulator as players, (2) the sequence of their decisions, (3) the entry methods available to the platform, (4) the possible regulatory responses, and (5) the payoffs associated with each final outcome.",
            "The platform should anticipate how the regulator is likely to respond to each entry method. This expected regulatory response then influences the platform's initial choice."
          ]
        },
        {
          id: "w2-role-of-models",
          title: "Practical Role of Economic Models",
          chineseTitle: "經濟學博弈模型的實踐價值與局限",
          takeaways: [
            "Game trees are simplified representations of business situations. Their purpose is not to reproduce every detail of reality, but to isolate the most important strategic relationships.",
            "A useful model should identify the relevant players, actions, timing, information, and payoffs clearly enough to explain the logic behind a decision.",
            "Assumptions and payoff assignments should be justified because different assumptions may generate different predicted outcomes."
          ]
        }
      ]
    };

    const WEEK3_RECAP = {
      weekId: 3,
      title: "Course Recap: Simultaneous Competition",
      chineseTitle: "課堂精華回顧：同時競爭、最佳回應與納什均衡",
      duration: "20 Core Slides + 10 Supplementary • Lecture Material",
      markdownPath: "./recaps/week03-recap.md",
      academicTakeaway: "Choose without observing the rival, but reason about the rival's incentives. Construct the matrix, mark best responses, find every stable outcome, and defend the business logic.",
      chineseTakeaway: "在無法觀察對手當下決策時，仍須推演對手的誘因。建立報酬矩陣、標記最佳回應、找出所有穩定均衡，並為背後的商業邏輯提出論證。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Week 3 transitions from sequential trees to simultaneous-move payoff matrices where neither player observes the rival's current choice before committing. Using Capacity Competition, Price Competition, Product Standards, Competitive Positioning, and a 3×3 Iterated Elimination walkthrough alongside two real-firm application workshops, we learn to mark best responses, identify one, several, or no pure-strategy Nash equilibria, prune strictly dominated strategies, and defend the business assumptions behind every payoff ranking.",
      sections: [
        {
          id: "w3-simultaneous-timing",
          title: "The Nature of Simultaneous Moves",
          chineseTitle: "同時博弈的本質：資訊不完全性而非鐘錶時間",
          content: [
            "In business decision-making, 'simultaneous' does not mean actions occur at the exact same second. Rather, it means that neither decision-maker observes the competitor's choice prior to committing resources.",
            "Examples include sealed-bid tenders, corporate annual R&D allocations, Black Friday promotional pricing, and console hardware launch pricing. Because you cannot react, you must formulate rational beliefs about rival actions and optimize against those expectations."
          ]
        },
        {
          id: "w3-best-response-dominance",
          title: "Best Responses & Strictly Dominated Strategies",
          chineseTitle: "最佳回應函數與嚴格劣勢策略",
          definition: "An action is player i's Best Response if it delivers the highest payoff given the rival's strategy: u_i(s_i*, s_{-i}) >= u_i(s_i, s_{-i}) for all available s_i.",
          rule: "Strictly Dominated Strategy: An action that delivers strictly lower payoffs than some alternative under EVERY conceivable rival choice. Rational executives NEVER play strictly dominated strategies."
        },
        {
          id: "w3-iesds",
          title: "Iterated Elimination of Strictly Dominated Strategies (IESDS)",
          chineseTitle: "嚴格劣勢策略的重複剔除（IESDS）",
          content: [
            "Pruning dominated actions reduces strategic noise. Rational players never play dominated moves, and knowing rivals are rational, you anticipate they will not play them either.",
            "Theorem: IESDS never eliminates any Nash Equilibrium. When IESDS reduces a game to a unique outcome, the game is Dominance Solvable without requiring communication or trust."
          ]
        },
        {
          id: "w3-nash-eq",
          title: "Nash Equilibrium & Strategic Stability",
          chineseTitle: "納什均衡與自我履約的穩定性",
          content: [
            "A Nash Equilibrium is a state where each player's strategy is simultaneously a best response to the strategies chosen by everyone else. No player has a unilateral incentive to deviate.",
            "Crucial Distinction: Strategic stability does NOT equal collective optimality. In the Prisoner's Dilemma, individually rational equilibrium produces mutual profit destruction."
          ]
        },
        {
          id: "w3-archetypes",
          title: "The 4 Classic 2x2 Simultaneous Game Archetypes",
          chineseTitle: "四大經典 2x2 同時博弈範式",
          archetypes: [
            { name: "Prisoner's Dilemma", eq: "1 Unique (Defect, Defect)", issue: "Pareto inefficient; price-war trap.", solution: "Binding contracts, repeated interaction." },
            { name: "Coordination Game", eq: "2 Pure Eq on diagonal", issue: "Risk of miscoordination (0, 0).", solution: "Focal points (Schelling points), pre-announcements." },
            { name: "Hawk-Dove / Chicken", eq: "2 Asymmetric Eq", issue: "Mutual aggression causes disaster.", solution: "Irreversible commitment to stand firm." },
            { name: "Matching Pennies", eq: "0 Pure Strategy Eq", issue: "Cyclic incentives; pure conflict.", solution: "Mixed strategies (Week 4 deliberate randomization)." }
          ]
        },
        {
          id: "w3-cournot-bertrand",
          title: "Oligopoly Competition: Cournot vs. Bertrand",
          chineseTitle: "寡頭競爭模型：古諾（產量）vs. 伯川德（價格）",
          comparison: [
            {
              model: "Cournot (Quantity / Capacity Competition)",
              mechanism: "Firms choose output simultaneously; market price clears total supply.",
              properties: "Quantities are strategic substitutes (rival expands -> you contract). Equilibrium price settles between monopoly and perfect competition.",
              domain: "Heavy asset industries with long lead times (Aircraft assembly, wafer fab allocation, oil quotas)."
            },
            {
              model: "Bertrand (Price Competition)",
              mechanism: "Firms set prices simultaneously for homogeneous goods; lowest price captures 100% market.",
              properties: "Bertrand Paradox: With only 2 firms, price collapses to Marginal Cost (P = MC), destroying all economic profit.",
              domain: "Commoditized digital goods or retail. Executives escape through differentiation, capacity constraints, and switching costs."
            }
          ]
        }
      ]
    };

    const WEEK4_RECAP = {
      weekId: 4,
      title: "Course Recap: Mixed Strategies",
      chineseTitle: "課堂精華回顧：混合策略、預期收益與無差異原則",
      duration: "21 Core Slides + 7 Supplementary • Lecture Material",
      markdownPath: "./recaps/week04-recap.md",
      academicTakeaway: "When predictability makes you exploitable, randomisation can be rational. Check pure actions, define probabilities, equalise the opponent, verify, and interpret.",
      chineseTakeaway: "當可預測性使你易受針對時，策略性隨機化即是理性選擇。先檢查純策略、定義概率、令對手無差異、代入驗證，再解讀商業含義。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Week 4 extends simultaneous-move games to mixed strategies when no pure-strategy Nash equilibrium exists. Starting from Rock–Paper–Scissors and solving the Coffee Chain Promotion Timing game step by step, we calculate expected payoffs, apply the cross-player indifference condition to find equilibrium probabilities (p = 0.25, q = 0.60), verify expected payoffs (4.2 and 1.5), and apply strategic randomisation to promotion timing, positioning, and inspection-deterrence cases.",
      sections: [
        {
          id: "w4-unpredictability",
          title: "The Strategic Necessity of Being Unpredictable",
          chineseTitle: "戰略不可預測性的必要性：零純策略均衡的困境",
          content: [
            "In zero-sum games, inspection environments, and discount wars, any fixed pure strategy creates an exploitable pattern. If your rival can forecast your move, they will position their resources to counter you.",
            "Matching Pennies, penalty kicks, and tennis serves demonstrate that when incentives cycle infinitely, true stability can only be achieved through calculated stochastic randomization."
          ]
        },
        {
          id: "w4-indifference-principle",
          title: "The Indifference Principle Engine",
          chineseTitle: "無差異原則：混合策略的核心數學引擎",
          definition: "A rational player will strictly randomize between two pure actions if and only if both actions yield the exact same expected payoff: E[U_i(Action 1)] = E[U_i(Action 2)] = E[U_i(sigma*)].",
          rule: "The Great Counter-Intuitive Truth: You do NOT choose p* to maximize your own immediate score; you choose p* to make your RIVAL indifferent among their pure actions!"
        },
        {
          id: "w4-algebra-derivation",
          title: "Algebraic Derivation of Mixing Probabilities (p* and q*)",
          chineseTitle: "混合均衡概率（p* 與 q*）的代數推導步驟",
          content: [
            "Equate Row's expected payoffs to solve for Column's probability q*: q* = (D - B) / ((A - B) - (C - D)).",
            "Equate Column's expected payoffs to solve for Row's probability p*: p* = (d - c) / ((a - c) - (b - d)).",
            "Nash's Theorem (1950): Every finite normal-form game has at least one Nash Equilibrium when mixed strategies are permitted."
          ]
        },
        {
          id: "w4-business-apps",
          title: "Corporate Applications: Sales Models, Audits & Dynamic Pricing",
          chineseTitle: "企業應用：促銷折扣模型、合規審計與動態算法定價",
          applications: [
            { name: "Varian's Model of Sales", domain: "Retail Pricing", insight: "Randomized discounts price-discriminate between informed bargain hunters and uninformed loyal shoppers. Predictable discount calendars destroy gross margins." },
            { name: "The Auditing Paradox", domain: "Tax & Compliance", insight: "Increasing fines does not reduce evasion directly; it allows regulators to reduce audit frequency while maintaining taxpayer indifference." },
            { name: "Amazon Algorithmic Repricing", domain: "E-Commerce", insight: "Deterministic pricing algorithms create automated death spirals; state-of-the-art repricers inject stochastic noise to probe elasticity." },
            { name: "Stackelberg Security Games", domain: "Resource Defense", insight: "LAX airport screening and cyber-patrols use randomized algorithms to prevent adversaries from finding surveillance blind spots." }
          ]
        },
        {
          id: "w4-human-biases",
          title: "Human Cognitive Traps in Randomness",
          chineseTitle: "人類直覺在隨機化中的認知偏差",
          biases: [
            { name: "Alternation Bias", desc: "Humans switch options too frequently, wrongly believing repetition is non-random." },
            { name: "Clustering Illusion", desc: "Misinterpreting true random streaks and streaks as intentional strategic trends." },
            { name: "Gambler's Fallacy", desc: "Erroneously assuming that after several promotions, a full-price period is 'due'." }
          ],
          takeaway: "Never allow human intuition to manage mixed strategy decisions. Formulate the matrix, calculate p* and q*, and delegate execution to automated cryptographic randomizers."
        }
      ]
    };

    const WEEK5_RECAP = {
      weekId: 5,
      title: "Course Recap: Commitment and Strategic Moves",
      chineseTitle: "課堂精華回顧：戰略承諾、可信度與改變未來誘因",
      duration: "21 Core Slides + 9 Supplementary • Lecture Material",
      markdownPath: "./recaps/week05-recap.md",
      academicTakeaway: "A commitment is powerful only when it changes what will be rational later. Solve the baseline, change the game, solve again, and compare net value.",
      chineseTakeaway: "唯有改變了未來的理性選擇，戰略承諾才真正有效。先解基準博弈、再改變未來誘因、重新向後歸納求解，最後比較淨價值。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Week 5 shifts from preserving flexibility (Week 4) to deliberately restricting flexibility through observable, costly-to-reverse strategic commitments. Using the sequential entry game before and after a supply-contract commitment alongside the complete multi-stage tree, we test credibility at future nodes, distinguish commitment from cheap talk, costly signals, and pure sunk costs, evaluate four commitment devices, and weigh strategic influence against flexibility.",
      sections: [
        {
          id: "w5-entry-deterrence",
          title: "The Baseline Entry Game: Why Empty Threats Fail",
          chineseTitle: "基準市場進入博弈：為何口頭威脅必定失敗",
          content: [
            "In a sequential entry game, an entrant chooses whether to Enter or Stay Out. If entry occurs, an incumbent chooses whether to Fight (price war) or Accommodate (duopoly).",
            "At the post-entry node, accommodating yields a higher payoff than fighting. Because a rational incumbent will always accommodate, the entrant backward-induces that the threat to fight is pure cheap talk, and safely enters the market."
          ],
          keyTakeaway: "Talk is cheap. Any threat or promise that is not in your self-interest when the future decision node is reached has zero deterrent power."
        },
        {
          id: "w5-commitment-transformation",
          title: "Transforming the Game with Upfront Commitment",
          chineseTitle: "透過事前戰略承諾重塑未來博弈結構",
          content: [
            "Suppose the incumbent pays an upfront capital cost K = 1 for dedicated capacity or long-term contracts. This lowers future marginal costs of fighting.",
            "Post-commitment, fighting becomes the dominant response if entry occurs. The entrant foresees a price war and chooses to Stay Out.",
            "Incumbent net profit rises from 2 (accommodated duopoly) to 4 (monopoly minus commitment cost 5 - 1 = 4)."
          ],
          keyTakeaway: "Optimal Commitment Rule: Invest in commitment if and only if V(after rival response) - K > V(without commitment)."
        },
        {
          id: "w5-four-pillars",
          title: "The Four Pillars of Strategic Commitment",
          chineseTitle: "戰略承諾的四大核心支柱",
          content: [
            "1. Prior: Executed before the rival's relevant response.",
            "2. Observable: The rival can clearly verify or reliably infer the move.",
            "3. Irreversible / Costly Reversal: Withdrawal triggers prohibitive operational or legal penalties.",
            "4. Payoff-Relevant: Fundamentally reshapes future continuation payoffs or action spaces."
          ],
          keyTakeaway: "Observability and irreversibility are the twin anchors of credible strategic moves."
        },
        {
          id: "w5-sunk-cost-distinction",
          title: "Sunk Costs vs. Strategic Commitment Devices",
          chineseTitle: "沉沒成本謬誤與真正戰略承諾工具的界線",
          content: [
            "Sunk Cost Fallacy: 'We spent too much to stop.' Past expenses unrecoverable under both actions drop out of marginal comparison.",
            "A past expenditure only acts as a strategic commitment if it changes future marginal costs, expanded capacity, or imposes contractual penalties."
          ],
          keyTakeaway: "The mechanism of commitment is the changed continuation game, NOT the historical expense."
        },
        {
          id: "w5-commitment-devices",
          title: "Four Primary Commitment Devices in Industry",
          chineseTitle: "四種產業實戰承諾工具",
          content: [
            "Capacity & Physical Infrastructure: Semiconductor fabs, distribution networks, GPU clusters.",
            "Contracts & Financial Penalties: Take-or-pay supply agreements, most-favored-nation clauses.",
            "Reputational Bonding: Public CEO stances, transparent refund guarantees, brand staking.",
            "Cutting Off Options: Deliberately burning retreat bridges (Cortés strategy)."
          ]
        },
        {
          id: "w5-flexibility-tradeoff",
          title: "The Strategic Trade-Off: Commitment vs. Flexibility",
          chineseTitle: "戰略權衡：承諾鎖定 vs. 靈活性保留",
          content: [
            "Commitment is more valuable when: rival responses are sensitive to incentives, first-mover advantages exist, assets cannot be bypassed.",
            "Flexibility is more valuable when: demand or technology is uncertain, assets face rapid obsolescence, staged learning creates real-option value."
          ],
          keyTakeaway: "Commitment purchases leverage by sacrificing optionality. Weigh the deterrence surplus against the option value of flexibility."
        }
      ]
    };

    const WEEK6_RECAP = {
      weekId: 6,
      title: "Course Recap: Repeated Games",
      chineseTitle: "課堂精華回顧：重複博弈、懲罰機制與未來的價值",
      duration: "21 Core Slides + 11 Supplementary • Lecture Material",
      markdownPath: "./recaps/week06-recap.md",
      academicTakeaway: "Future interaction can change what is rational today. Define the stage game, specify punishment, compare future values, and interpret the threshold.",
      chineseTakeaway: "未來的策略互動能改變今天的理性選擇。界定階段博弈、設定懲罰規則、比較折現後的未來價值，並解讀合作門檻。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Week 6 shifts from upfront commitment (Week 5) to repeated interaction over time, where future rewards and punishments discipline today's behaviour. Using repeated price competition (Maintain vs. Discount), we explain why a known final period unravels cooperation, compare finite, indefinite, and infinite horizons, contrast Grim Trigger with Tit for Tat, derive the minimum discount factor δ ≥ 1/3, and apply dual thresholds and monitoring/recovery principles to buyer–supplier relationships.",
      sections: [
        {
          id: "w6-opening-dilemma",
          title: "The Pricing Stage Game & The Cooperation Question",
          chineseTitle: "基準定價博弈：囚徒困境與重複互動的破局可能",
          content: [
            "In a single-period stage game, two firms choose between Maintain (4, 4) and Discount (2, 2). Unilateral discount yields 5 to the discounter and 1 to the victim.",
            "In a one-shot interaction, Discount is strictly dominant; [Discount, Discount] (2, 2) is the unique Nash equilibrium despite destroying industry profit.",
            "Can the prospect of repeated future interaction discipline firms into maintaining high margins today without explicit illegal cartels?"
          ]
        },
        {
          id: "w6-finite-unraveling",
          title: "Why a Known Final Period Unravels Cooperation",
          chineseTitle: "為何已知的終止期限會導致合作徹底瓦解",
          content: [
            "In period T (the final period), there is no tomorrow to punish bad behavior, so both firms defect (Discount).",
            "At period T-1, both foresee that period T will collapse regardless of today's actions. Cooperation at T-1 cannot protect tomorrow, so both discount at T-1.",
            "Backward induction cascades all the way to period 1: In any finitely repeated Prisoner's Dilemma with a known final round, the one-shot defection repeats in every period."
          ],
          keyTakeaway: "The key to sustaining cooperation is not literal immortality; it is the absence of a known final interaction."
        },
        {
          id: "w6-two-strategies",
          title: "Two Repeated-Game Strategies: Grim Trigger vs. Tit for Tat",
          chineseTitle: "兩大經典重複博弈策略：冷酷觸發 vs. 以牙還牙",
          comparison: [
            {
              strategy: "Grim Trigger (Friedman 1971)",
              rule: "Begin by cooperating; cooperate while nobody deviates; punish with defection FOREVER upon any violation.",
              properties: "Maximum deterrence; lowest required discount factor threshold; fragile under observation errors."
            },
            {
              strategy: "Tit for Tat (Axelrod 1984)",
              rule: "Begin by cooperating; in every subsequent period, exactly copy the rival's previous period action.",
              properties: "Forgiving and responsive; punishment stops once cooperation resumes; may trigger retaliation echo cycles."
            }
          ]
        },
        {
          id: "w6-discount-factor",
          title: "The Discount Factor δ & Geometric Series Derivations",
          chineseTitle: "貼現因子 δ（耐心程度）與無窮等比數列推導",
          formula: "δ = p / (1 + r), where p is continuation probability and r is cost of capital.",
          derivation: "V_Cooperate = 4 / (1 - δ). V_Deviate = 5 + 2δ / (1 - δ). Cooperation holds iff 4 / (1 - δ) >= 5 + 2δ / (1 - δ) <=> δ >= 1/3.",
          generalRule: "General Grim Trigger Rule: δ* = (T - R) / (T - P). Lower temptation gain (T - R) and harsher punishment (P) make cooperation easier."
        },
        {
          id: "w6-asymmetric-partnerships",
          title: "Asymmetric Relationships & Dual Thresholds",
          chineseTitle: "非對稱企業夥伴關係與雙重門檻檢驗",
          content: [
            "In supply chain partnerships (powerful buyer vs. dependent supplier), payoffs and outside options differ.",
            "Separate thresholds must be checked: δ_1* = (T_1 - R_1)/(T_1 - P_1) and δ_2* = (T_2 - R_2)/(T_2 - P_2).",
            "Cooperation requires BOTH conditions to hold: δ >= max(δ_1*, δ_2*). The player with the larger threshold is the weakest link."
          ]
        },
        {
          id: "w6-monitoring-recovery",
          title: "Monitoring Noise & Recovery Mechanisms",
          chineseTitle: "資訊監控噪音、歸因謬誤與合作修復機制",
          takeaways: [
            "Secret rebates, customized enterprise bundling, and demand slumps make detecting cheating noisy.",
            "Permanent Grim Trigger destroys viable alliances upon a false positive or external demand slump.",
            "Effective real-world governance requires verified industry transparency indices and structured forgiveness periods."
          ]
        }
      ]
    };

    const WEEK7_RECAP = {
      weekId: 7,
      title: "Course Recap: Auctions I",
      chineseTitle: "課堂精華回顧：拍賣與競價策略（上）— 競價、資訊與拍賣規則",
      duration: "28 Core Slides + 5 Supplementary • Lecture Material",
      markdownPath: "./recaps/week07-recap.md",
      academicTakeaway: "When values are private, auction rules shape what bidders reveal and how aggressively they compete. Identify the value environment, read the payment rule, derive the incentive, and test the assumptions.",
      chineseTakeaway: "當估值屬於私有資訊時，拍賣規則會塑造競標者揭露的資訊與競爭強度。先判斷估值環境、閱讀支付規則、推導競標誘因，再檢驗假設條件。",
      readTime: "7 min read • Aligned with Revised Slides",
      intro: "Week 7 shifts from repeated interaction over time (Week 6) to private information and auction mechanisms that map bids into allocation and payment. Comparing First-Price, Second-Price, English, and Dutch formats across private- and common-value settings, we verify why truthful bidding is weakly dominant in a second-price auction, analyse first-price bid shading, unpack revenue equivalence and the winner's curse, and examine proxy bidding, digital ads, spectrum packages, and multi-attribute reverse procurement.",
      sections: [
        {
          id: "w7-opening-dilemma",
          title: "Opening Decision: A License Worth HK$100,000",
          chineseTitle: "開篇抉擇：價值十萬港元的營運牌照競標",
          content: [
            "Your firm values an exclusive commercial operating license at HK$100,000. You submit a sealed bid against a rival whose valuation is unknown.",
            "Under Rule A (First-Price): Highest bid wins and pays their own bid. Bidding HK$100,000 guarantees zero profit upon winning; you must shade downward.",
            "Under Rule B (Second-Price): Highest bid wins and pays the highest losing bid. Bidding your exact HK$100,000 valuation is weakly dominant: your bid decides whether you win, but the rival's bid determines what you pay."
          ]
        },
        {
          id: "w7-canonical-formats",
          title: "The Four Canonical Auction Formats & Equivalence Pairs",
          chineseTitle: "四種經典拍賣機制與策略等價配對",
          comparison: [
            {
              format: "First-Price Sealed Bid (FPSB)",
              rule: "Confidential sealed bids; highest bid wins and pays own bid.",
              strategy: "Strategic bid shading: b*(v) = [(n-1)/n] · v under risk neutrality."
            },
            {
              format: "Second-Price Sealed Bid (Vickrey)",
              rule: "Confidential sealed bids; highest bid wins and pays second-highest bid.",
              strategy: "Truthful revelation: b*(v) = v is weakly dominant."
            },
            {
              format: "English Open Ascending",
              rule: "Price ticks upward continuously until only one bidder remains.",
              strategy: "Stay active until price reaches valuation; resembles Second-Price."
            },
            {
              format: "Dutch Open Descending Clock",
              rule: "Price ticks downward continuously until the first bidder accepts.",
              strategy: "Wait until price hits shaded target; strategically equivalent to First-Price."
            }
          ]
        },
        {
          id: "w7-vickrey-dominance",
          title: "Why Truthful Bidding is Weakly Dominant in Second-Price",
          chineseTitle: "為何在次價拍賣中「誠實報價」是弱佔優策略",
          content: [
            "If the highest rival bid r < v: Bidding v wins and yields positive surplus v - r. Underbidding below r forfeits this profitable transaction; underbidding above r does not reduce your payment (you still pay r).",
            "If the highest rival bid r > v: Bidding v loses and pays 0. Overbidding above r causes you to win at a price exceeding your valuation, resulting in negative surplus v - r < 0.",
            "Conclusion: Truthful bidding b = v is at least as good as any alternative bid for every conceivable rival bid!"
          ]
        },
        {
          id: "w7-first-price-shading",
          title: "First-Price Bid Shading: The Winning Prob vs Margin Trade-off",
          chineseTitle: "首價拍賣競價折讓：得標機率與利潤空間的精確權衡",
          formula: "b*(v) = [(n - 1) / n] · v",
          derivation: "Higher bid increases win probability P(win) = [b/V_max]^(n-1) but reduces margin (v - b). First-order condition of expected profit (v - b) · [b/V_max]^(n-1) yields b*(v) = [(n-1)/n] · v.",
          riskEffect: "Risk-averse bidders shade less aggressively (b*(v) = [(n-1)/(n-1+α)] · v) because the fear of losing outweighs marginal profit."
        },
        {
          id: "w7-revenue-equivalence",
          title: "The Revenue Equivalence Theorem & The 4 Strict Assumptions",
          chineseTitle: "收益等價定理及其四項嚴格前置假設",
          content: [
            "Benchmark Theorem: Under risk neutrality, symmetry, independent private values (IPV), and efficient allocation to the highest-valuing bidder, all 4 canonical formats generate identical expected seller revenue: E[Revenue] = [(n-1)/(n+1)] · V_max.",
            "Intuition: Strategic bid shading in First-Price exactly compensates for the lower payment rule in Second-Price on average.",
            "Breakdown Conditions: Risk aversion causes First-Price to yield higher revenue; common values cause English auctions to reveal information and yield higher revenue."
          ]
        },
        {
          id: "w7-winners-curse",
          title: "The Winner's Curse in Common-Value Settings",
          chineseTitle: "共同價值拍賣與「贏家詛咒」逆向選擇風險",
          content: [
            "When asset value V is shared (mineral reserves, spectrum, corporate acquisitions), private signals s_i = V + ε_i are noisy.",
            "The winner is systematically the bidder with the most optimistic positive estimation error max(ε_i).",
            "Winning is informative: every rival estimated less. Naive bidders who bid unconditional estimates E[V|s_i] overpay and suffer post-award losses.",
            "Rational Bidding Rule: Condition your bid on the hypothetical event of winning: b*(s_i) = E[V | s_i = max_j s_j] < s_i."
          ]
        },
        {
          id: "w7-procurement-scoring",
          title: "Reverse Auctions & Multi-Attribute Procurement Scoring",
          chineseTitle: "採購反向拍賣與價格-品質雙維度評分機制",
          takeaways: [
            "Ordinary auctions have 1 seller and many buyers (highest bid wins); reverse procurement auctions have 1 buyer and many suppliers (lowest acceptable offer wins).",
            "Awarding solely on the lowest price creates severe adverse selection, contractor default, and execution delay.",
            "Modern procurement mechanisms deploy formulaic two-dimensional scoring: Total Score = w_p · PriceScore + w_q · QualityScore to ensure operational delivery."
          ]
        }
      ]
    };

    const WEEK8_RECAP = {
      weekId: 8,
      title: "Course Recap: Auctions Part 2 — Smart Auction Design",
      chineseTitle: "課堂精華回顧：拍賣與機制設計（下）— 賣方、買方與平台的智慧拍賣設計",
      duration: "18 Core Slides + 10 Supplementary • Lecture Material",
      markdownPath: "./recaps/week08-recap.md",
      academicTakeaway: "The designer chooses rules that shape entry, information, allocation, payment, and trust. Define the objective, choose the rule, predict the response, and stress-test the mechanism.",
      chineseTakeaway: "設計者選擇的規則會塑造參與門檻、資訊揭露、配置、支付與市場信任。先界定目標、選擇規則、預測競標反應，並壓力測試機制風險。",
      readTime: "6 min read • Aligned with Revised Slides",
      intro: "Week 8 shifts from Week 7's bidder perspective to the mechanism designer's perspective. Starting with the HK$60M reserve-price trade-off, we compare posted prices against auctions, match open, sealed, and multi-round formats to information needs, balance learning against privacy in repeated platforms, design participation and packaging boundaries, combine price with quality or predicted performance, diagnose bid-rigging rings, and apply the Five-Part Design Canvas to ad platforms and public tenders.",
      sections: [
        {
          id: "w8-market-failures",
          title: "The Two Lethal Market Failures in Auction Design",
          chineseTitle: "拍賣機制設計面臨的兩大市場失靈：贏家詛咒與共謀集團",
          content: [
            "Market Failure 1 (The Winner's Curse): In common-value assets (oil fields, spectrum, M&A takeovers), bidders have noisy estimates s_i = V* + ε_i. Naive bidders who bid their unconditional estimate win only when their estimation error was the most optimistically biased, leading directly to post-award financial losses.",
            "Market Failure 2 (Cartels & Bid-Rigging): Bidders secretly form 'bidding rings' to designate a low winning bid and suppress auction revenues, sharing illicit surplus through internal knockout kickbacks.",
            "The Designer's Core Dilemma: The very auction format that cures the Winner's Curse (Open Ascending) happens to be the easiest format for cartels to sustain!"
          ]
        },
        {
          id: "w8-cartel-breakdown",
          title: "Cartel Breakdown: Open Ascending vs. Sealed-Bid First-Price",
          chineseTitle: "打破投標共謀：公開遞增拍賣 vs. 密封首價拍賣的囚徒困境",
          comparison: [
            {
              format: "Open English Ascending Auction",
              rule: "Bids and bidder actions are observable in real time.",
              stability: "Cartels are highly STABLE: If any ring member cheats by raising the bid, the designated winner observes it instantly and retaliates by bidding up to valuation, eliminating cheater profit."
            },
            {
              format: "First-Price Sealed-Bid (FPSB)",
              rule: "All bids are confidential and submitted simultaneously.",
              stability: "Cartels COLLAPSE: A member can secretly submit an overbid (e.g. $10.1M instead of $10M) and steal the entire contract without immediate retaliation. Since everyone has this incentive, paranoia causes the ring to disintegrate."
            }
          ]
        },
        {
          id: "w8-reserve-price",
          title: "The Optimal Reserve Price: Myerson Revenue Derivation",
          chineseTitle: "最佳底價策略：收益最大化與未售出風險的權衡",
          formula: "r* = (V_max + v_0) / 2",
          derivation: "A reserve price r excludes low-paying buyers to extract higher surplus from high-valuing buyers. For uniform buyer valuations [0, V_max] and seller valuation v_0, expected revenue E[R(r)] = r · (1 - r/V_max) peaks at r* = (V_max + v_0)/2.",
          managerialRule: "Crucially, the optimal reserve price depends only on the distribution of valuations and seller cost; it is completely independent of the number of competing bidders n!"
        },
        {
          id: "w8-gsp-search-ads",
          title: "Generalized Second Price (GSP) in Search Advertising",
          chineseTitle: "搜尋引擎廣告競價：廣義次價拍賣（GSP）與誠實出價失效",
          content: [
            "In digital search ads (Google, Bing), multiple ad slots are auctioned simultaneously with decaying click-through rates (CTR): Slot 1 delivers more clicks than Slot 2.",
            "Payment Rule: The winner of Slot k pays the per-click bid of the advertiser ranked immediately below them in Slot k+1: p_k = b_{k+1}.",
            "Truthful Bidding Breakdown: Unlike single-item Vickrey auctions, bidding your true value (b = v) is NOT dominant! An advertiser can earn higher total surplus by intentionally shading below a rival to drop into Slot 2 at a steep per-click discount."
          ]
        },
        {
          id: "w8-smra-spectrum",
          title: "Simultaneous Multi-Round Ascending (SMRA) Spectrum Auctions",
          chineseTitle: "多輪同時遞增拍賣（SMRA）與頻譜組合包裹設計",
          content: [
            "Telecom spectrum exhibits strong geographic complementarities: Region A + Region B together are worth more than individual sums.",
            "Sequential or independent single-item auctions expose carriers to 'exposure risk'—winning one region at high cost but losing the complementary license.",
            "SMRA solves this by keeping all licenses open simultaneously over multiple rounds, enforcing activity rules to prevent sniping, and allowing package bids."
          ]
        }
      ]
    };

    const WEEK9_RECAP = {
      weekId: 9,
      title: "Bargaining and Negotiation: Surplus, Patience, and Deal Structure",
      chineseTitle: "談判與協商：合作剩餘、耐心程度與協議結構",
      duration: "19 Core Slides + 13 Supplementary • Lecture Material",
      markdownPath: "./recaps/week09-recap.md",
      academicTakeaway: "Parties may agree that trade creates value but disagree about how to divide it—set the Nash benchmark, solve the Rubinstein offer process, and package non-price terms to expand and protect value.",
      chineseTakeaway: "雙方同意合作能創造價值卻在分配上存在分歧：先確立納許基準、解出輪流出價與耐心影響，再透過多維度條款打包做大並保護合作成果。",
      readTime: "19 Core Slides + 13 Supplementary",
      intro: "Week 9 moves from multi-bidder auction design to bilateral bargaining where identified parties negotiate terms and divide cooperative surplus X. Following the exact classroom deck, we compare the static symmetric Nash bargaining benchmark against dynamic alternating-offer games (one-, two-, and three-round backward induction converging to the infinite-horizon Rubinstein limit) and apply the Five-Part Negotiation Canvas to multi-issue package deals, with 13 shared Optional Supplementary slides covering BATNA/ZOPA, disagreement payoffs, graphical and weighted Nash bargaining, unequal-patience Rubinstein shares, business applications, and common errors.",
      sections: [
        {
          id: "w9-nash-solution",
          title: "Axiomatic Benchmark: Nash Bargaining Solution (1950)",
          chineseTitle: "公理化基準：納許談判解與威脅點移轉",
          formula: "x_1* = d_1 + (F - d_1 - d_2)/2,  x_2* = d_2 + (F - d_1 - d_2)/2",
          derivation: "Maximizes the Nash product (x_1 - d_1)^α · (x_2 - d_2)^(1-α) subject to x_1 + x_2 = F. With equal bargaining power (α = 0.5), each party secures their disagreement payoff (d_i) and they split the remaining net surplus equally 50-50.",
          managerialRule: "Improving your outside option (raising d_1) transfers value dollar-for-dollar from the counterparty's baseline while preserving your equal cut of the incremental gains."
        },
        {
          id: "w9-finite-horizon",
          title: "Finite Alternating Offers & Backward Induction",
          chineseTitle: "有限輪次輪流出價與逆向歸納法",
          content: [
            "T=1 (Ultimatum Game): Proposer makes a take-it-or-leave-it offer. The responder accepts any x_2 > 0. The proposer captures virtually the entire surplus (100, 0).",
            "T=2 Rounds: In Round 2, Player 2 would capture all 100 (worth 100δ in Round 1). Thus in Round 1, Player 1 must offer Player 2 at least 100δ. Player 1 keeps 100(1 - δ).",
            "T=3 Rounds: Player 1 keeps 100(1 - δ + δ^2) in Round 1.",
            "Immediate Agreement: In equilibrium, the first proposal in Round 1 is accepted immediately without costly delay because the proposer matches the responder's discounted continuation payoff."
          ]
        },
        {
          id: "w9-rubinstein-infinite",
          title: "Rubinstein Infinite-Horizon Alternating Offers (1982)",
          chineseTitle: "魯賓斯坦無限期輪流出價模型：耐心即權力",
          formula: "x_1* = (1 - δ_2) / (1 - δ_1 · δ_2),  x_2* = δ_2 · (1 - δ_1) / (1 - δ_1 · δ_2)",
          derivation: "Stationary subgame perfect equilibrium with discount factors δ_1, δ_2. When patience is symmetric (δ_1 = δ_2 = δ), x_1* = 1/(1+δ) and x_2* = δ/(1+δ).",
          managerialRule: "As offer delay approaches zero (δ -> 1), the first-mover advantage vanishes and shares converge to exactly 50-50, micro-founding Nash's static axiomatic split!"
        },
        {
          id: "w9-package-trades",
          title: "Multi-Issue Package Deals: Expanding the Fixed Pie",
          chineseTitle: "超越單一價格談判：多維度條款打包做大合作蛋糕",
          content: [
            "The Single-Issue Trap: Arguing over price alone treats the pie F as fixed, making every dollar gained by the buyer a dollar taken from the seller.",
            "Multi-Attribute Expansion: By trading terms where parties have asymmetric valuations (e.g. territorial exclusivity, milestone cash advances, marketing funds), negotiators unlock positive-sum synergies.",
            "ZOPA (Zone of Possible Agreement): Package bundling expands the reservation price gap, turning an impasse (RP_S > RP_B) into a feasible agreement."
          ]
        },
        {
          id: "w9-canvas",
          title: "The Five-Part Negotiation Canvas & Common Pitfalls",
          chineseTitle: "談判策略五維畫布與五大常見決策陷阱",
          content: [
            "1. Cooperative Surplus (F): Total value created through mutual agreement.",
            "2. Static Benchmark: Disagreement points d_i and Nash 50-50 net split.",
            "3. Offer Process: Rubinstein patience δ_i and proposal sequence.",
            "4. Deal Package: Non-price bundles that expand total joint value.",
            "5. Safeguards: Earnouts, escrow accounts, milestone audits, and non-competes.",
            "Avoid the 5 traps: Fixed-pie bias, revealing tight cash runways, failing to improve BATNA, anchor neglect, and omitting execution safeguards."
          ]
        }
      ]
    };

    const WEEK10_RECAP = {
      weekId: 10,
      title: "Asymmetric Information: Adverse Selection, Moral Hazard, Signalling, and Screening",
      chineseTitle: "資訊不對稱：逆向選擇、道德風險、信號傳遞與甄別機制",
      duration: "20 Core Slides + 9 Supplementary • Lecture Material",
      markdownPath: "./recaps/week10-recap.md",
      academicTakeaway: "When one side knows something the other side cannot observe, markets and contracts change dramatically—diagnose hidden type vs. hidden action, design a credible mechanism, and check new incentives.",
      chineseTakeaway: "當一方掌握對方無法觀察的關鍵資訊時，必須先診斷簽約前隱藏類型或簽約後隱藏行動，再設計具公信力的機制並檢視衍生誘因。",
      readTime: "20 Core Slides + 9 Supplementary",
      intro: "Week 10 moves from complete-information bargaining to markets and contracts shaped by hidden information. Following the exact classroom deck, we examine why hidden quality triggers the lemons unraveling mechanism, distinguish adverse selection (hidden type before agreement) from moral hazard (hidden action afterward), contrast signalling and screening alongside pooling vs. separating outcomes, evaluate real institutions (warranties, reviews, certification, audits, reputation), and apply the six-step Information-Problem Canvas to the HK Phone trust case—with 9 shared Optional Supplementary slides covering continuous lemons, separating incentive conditions, Bayes' rule, loan screening menus, education signalling, IPOs, and common errors.",
      sections: [
        {
          id: "w10-lemons",
          title: "Opening Decision: The Unknown Used Device Market & Unraveling",
          chineseTitle: "開篇抉擇：資訊不透明的二手手機市場與逆向淘汰崩潰",
          content: [
            "Suppose 50% of used phones are High Quality (worth HK$10,000) and 50% are Low Quality lemons (worth HK$2,000). Initial pooled expected value is HK$6,000.",
            "If high-quality owners require more than HK$6,000 to sell, they exit the market when buyers offer HK$6,000, leaving only lemons behind.",
            "Rational buyers anticipate this adverse selection, revise expectations to 100% lemons, and market price crashes to HK$2,000.",
            "Teaching Point: Price affects participation, and participation changes the expected quality underlying the next price."
          ]
        },
        {
          id: "w10-diagnosis",
          title: "Adverse Selection (Before Agreement) vs. Moral Hazard (After Agreement)",
          chineseTitle: "逆向選擇（簽約前隱藏類型）與道德風險（簽約後隱藏行動）",
          content: [
            "Adverse Selection (Ex-Ante Hidden Type): Hidden product quality, borrower risk, or worker ability before agreement. Remedies: Signal, Screen, Certify.",
            "Moral Hazard (Ex-Post Hidden Action): Unobservable effort, care, or reckless risk-taking after agreement. Remedies: Monitor Inputs, Reward Output, Share Risk.",
            "Monitoring vs. Rewards: Input monitoring gives direct verification at high audit cost; output pay reduces monitoring cost but exposes agents to noise and encourages metric gaming."
          ]
        },
        {
          id: "w10-signalling-screening",
          title: "Signalling vs. Screening (Pooling vs. Separating)",
          chineseTitle: "信號傳遞 vs. 甄別機制（混同均衡與分離均衡）",
          formula: "U_H(s) >= U_H(n)  AND  U_L(n) >= U_L(s)",
          derivation: "In Signalling, the informed side takes an observable costly action (warranty, collateral, certification, education) first. Separation succeeds iff the signal is affordable for High types yet prohibitively costly for Low types to imitate.",
          managerialRule: "In Screening, the uninformed side offers a choice menu (e.g. Contract A low rate + high collateral vs. Contract B high rate + low collateral) so types self-select—checking whether wealth limits exclude good asset-poor borrowers."
        },
        {
          id: "w10-unintended",
          title: "Unintended Consequences & Supporting Institutions",
          chineseTitle: "意外後果檢驗與四大市場信任制度",
          content: [
            "Generous Warranty solves hidden quality (adverse selection) but induces buyer carelessness & return abuse (moral hazard).",
            "High Collateral screens borrower safety but excludes creditworthy, asset-poor borrowers.",
            "Output-Based Pay induces effort but drives metric gaming and neglect of unmeasured quality dimensions.",
            "Institutions—Customer Reviews, Independent Certification, Auditing, and Repeat-Play Reputation—restore trust only if the verifier itself is credible and unconflicted."
          ]
        },
        {
          id: "w10-canvas",
          title: "The 6-Step Information-Problem Canvas & Common Errors",
          chineseTitle: "資訊不對稱實戰六步畫布與五大常見誤區",
          content: [
            "1. Who knows what? -> 2. Before or after agreement? -> 3. Behavioral prediction (price/participation/effort).",
            "4. Design mechanism (signal/screen/monitor/certify) -> 5. Credibility check (why wrong type can't imitate) -> 6. Unintended consequence check.",
            "Avoid 5 Errors: Treating pool quality as fixed after exit, calling any expense a credible signal, confusing adverse selection with moral hazard, assuming monitoring always beats output pay, and ignoring secondary distortions."
          ]
        }
      ]
    };

    const WEEK11_RECAP = {
      weekId: 11,
      title: "Course Conclusion and Executive Synthesis: Unifying Strategic Diagnosis, Mechanism Design, and Incentive Audits",
      chineseTitle: "課程總結與高階策略整合：策略診斷、機制設計與次生激勵審計",
      duration: "16 Core Slides + 8 Supplementary • Lecture Material",
      markdownPath: "./recaps/week11-recap.md",
      academicTakeaway: "Diagnose the strategic architecture before selecting the model—and audit how every remedy shifts secondary incentives.",
      chineseTakeaway: "先精準診斷局勢的時序、重複度與資訊結構，再挑選對應模型；並始終檢驗方案是否引發次生激勵扭曲。",
      readTime: "16 Core Slides + 8 Supplementary",
      intro: "Week 11 concludes Strategic Thinking in the exact unified web-notes and presentation architecture of Weeks 1–10. Across four core sections—The Three-Phase Architecture (Map, Shape, Design), the Five-Gate Master Diagnostic Framework & Second-Order Incentive Audit, Multi-Stage Capstone Integration, and Course Consolidation—executives unify Weeks 1–10 into one operational playbook, supported by 8 shared Optional Supplementary slides assembling the complete 10-week formula ledger, cross-model bridges, recurring strategic errors, and master key terms.",
      sections: [
        {
          id: "w11-three-phases",
          title: "The Three-Phase Executive Architecture (Weeks 1–10)",
          chineseTitle: "三大階段全局架構（第1至10週）",
          content: [
            "Phase I — Map the Game (Weeks 1–3): Identify players, actions, payoffs, timing, dominant strategies, IESDS, Cournot vs. Bertrand oligopoly, and backward induction.",
            "Phase II — Shape Behavior (Weeks 4–6): Deploy Indifference-principle mixing when pure strategies cycle, irreversible sunk capital K to establish credible threats, and discount-factor cooperation with calibrated forgiveness.",
            "Phase III — Design Deals & Information (Weeks 7–10): Select optimal auction formats, Myerson reserves, and SMRA rules; negotiate net cooperative surplus via BATNA and Rubinstein patience; solve hidden types (Adverse Selection) and hidden actions (Moral Hazard)."
          ]
        },
        {
          id: "w11-diagnostic",
          title: "Five-Gate Master Game-Selection Checklist",
          chineseTitle: "五道關卡實戰模型診斷樹",
          content: [
            "1. Timing: Are choices simultaneous (Normal Form Matrix) or observed in sequence (Extensive Form Tree)?",
            "2. Horizon: Is the encounter one-shot or ongoing with future retaliation power (Discount Factor delta)?",
            "3. Stability: Does IESDS or pure Nash settle the game, or do cyclic best responses require Indifference randomization?",
            "4. Allocation vs. Split: Are multiple rivals bidding via auction rules (FPA, Vickrey, GSP, SMRA) or are two parties dividing bilateral surplus (Nash / Rubinstein)?",
            "5. Information: Do parties share key facts, or is type hidden before signing (Signalling/Screening) vs. effort hidden after signing (Monitoring/Output Pay)?"
          ]
        }
      ]
    };

    // --- Complete 12-Module Curriculum Data Architecture (Week 0 + Weeks 1-10 + Week 11 Synthesis) ---

    const CURRICULUM_DATA = [
      {
        id: 0,
        title: "Course Overview & Strategic Diagnosis — Methodological Foundations and Roadmap",
        chineseTitle: "課程全景導覽：策略診斷框架與12單元全局架構",
        status: "active",
        duration: "14 Core Slides + 6 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040084294102929468",
        recap: WEEK0_RECAP,
        coreConcepts: [
          "Strategic Interdependence vs. Isolated Decision-Making",
          "What Game Theory Is (and Is NOT)",
          "The 5-Step Strategic Diagnosis Framework (Decision, Game, Structure, Analysis, Recommendation)",
          "Payoff Matrix (Normal Form) vs. Game Tree (Extensive Form) Timing Test",
          "Three-Phase Course Architecture (Map W1–W3, Shape W4–W6, Design W7–W10) + W11 Synthesis",
          "Assessment Architecture (40/20/40), AI Policy (Approach 1) & Active Study Discipline"
        ],
        businessCases: [
          "Orientation Case: Allocating $20M R&D Capital in an Enterprise Software Duopoly",
          "Six Core Business Inquiries Across Price Wars, Preemption, Auctions, Bargaining & Hidden Info",
          "Simultaneous vs. Sequential Timing Diagnostics & Weekly Case Memo Structure"
        ],
        slidePath: "./slides/week00.pdf",
        pageCount: 14,
        executiveSummary: [
          "Strategic Discipline: Business strategy without game theory reduces to wishful thinking—your move changes rivals' incentives, and their response changes your optimal decision.",
          "Diagnose Before Modelling: Apply the 5-Step Framework (Decision, Game, Structure, Analysis, Recommendation) and select a model only after diagnosing the strategic problem.",
          "Representation Matches Information Timing: Use simultaneous normal-form matrices when players choose without observing rivals' moves, and sequential extensive-form trees when later movers observe earlier actions.",
          "Course Roadmap & Active Mastery: Build matrices and trees yourself, stress-test one assumption to find boundary conditions, and follow Approach 1 independent reasoning standards."
        ],
        caseAnalysis: {
          title: "Executive Strategic Diagnosis: Launching in a Duopoly",
          subtitle: "Applying the 5-Step Diagnosis Framework to Market Positioning",
          scenario: "You are the Chief Strategy Officer of a mid-sized enterprise software provider. A well-capitalized incumbent dominates the high-end enterprise segment with high switching costs, while a venture-backed startup is aggressively discounting in the SMB market. You must allocate $20M in R&D and go-to-market capital. Using Week 0's 5-Step Strategic Diagnosis Framework, map the players, timing, and payoffs before committing resources.",
          prompt: "How does framing this strategic problem as an interactive game alter your capital allocation compared to an isolated SWOT or financial DCF analysis?",
          solution: {
            equilibrium: "Diagnosis Outcome: Differentiate into Mid-Market Workflow Automation",
            breakdown: "A traditional DCF assumes pricing power remains static. Game-theoretic diagnosis shows that attacking the incumbent triggers a retaliatory bundle (incumbent's dominant response), while racing the startup to the bottom leads to a Bertrand price war trap. The stable niche is mid-market integration where neither rival possesses a dominant response to match.",
            managerialTakeaway: "Do not evaluate capital investments in a vacuum. Always backward induct the rival's best response to your entry."
          }
        }
      },
      {
        id: 1,
        title: "The Nature of Strategic Interaction",
        chineseTitle: "策略互動的本質與囚徒困境",
        status: "active",
        duration: "3 Hours • Lecture & Case Seminar",
        preReadingUrl: "https://x.com/kochiuyu/status/2040035988567888116",
        recap: WEEK1_RECAP,
        coreConcepts: [
          "Strategic Interdependence (Players, Actions, Payoffs)",
          "Simultaneous Moves (Information, Not Clock Time)",
          "Reading a 2×2 Payoff Matrix",
          "Best Responses (Hold the Rival Fixed)",
          "Strictly Dominant Strategies",
          "The Prisoner's Dilemma & Price Wars",
          "Solving the Game vs. Checking the Assumptions"
        ],
        businessCases: [
          "Pricing Game: High Price vs. Cut Price",
          "Food-Delivery Vouchers & Subsidy Wars",
          "AI Hardware & Compute Investment",
          "Airline Baggage Policy & Asymmetric Payoffs"
        ],
        slidePath: "./slides/week01.pdf",
        pageCount: 18,
        executiveSummary: [
          "Model Before Guessing: Start every strategic problem by naming the players, their available actions, and the payoffs under every combination—remembering that simultaneous play means choosing without observing the rival's move.",
          "Think in Best Responses & Spot Dominance: Hold the rival's choice fixed to find your best response. When one move beats every alternative regardless of what the rival does, it is strictly dominant—which can lock both firms into a Prisoner's Dilemma like (Cut, Cut) = (4, 4) instead of (High, High) = (8, 8).",
          "Question the Payoffs Before Trusting the Model: Real cases like food-delivery vouchers, AI hardware spending, and airline baggage policies show that changing customer reactions, cost asymmetries, or timing can break the dilemma and change the right strategy."
        ],
        caseAnalysis: {
          title: "Coca-Cola vs. Pepsi: The Multi-Billion Dollar Advertising Dilemma",
          subtitle: "Duopoly Market Share Warfare & Joint Profit Destruction",
          scenario: "Imagine both Coca-Cola and Pepsi are deciding their annual advertising budgets in a mature beverage market with fixed consumer demand ($10B total gross margin). If both choose a 'Normal Budget' ($1B spend each), they split the market evenly and net $4B profit each. If one firm unilaterally doubles spend to 'Aggressive Ad Blitz' ($2.5B spend) while the other remains at Normal, the aggressive firm captures 70% share (netting $4.5B profit) and the quiet firm gets crushed to 30% share ($2B profit). If both run 'Aggressive Ad Blitz', market shares remain 50-50, but each burns $2.5B in ads, leaving each with only $2.5B profit.",
          matrix: {
            player1: "Coca-Cola",
            player2: "Pepsi",
            actions: ["Normal Ad Spend ($1B)", "Aggressive Blitz ($2.5B)"],
            payoffs: [
              [["$4.0B", "$4.0B"], ["$2.0B", "$4.5B"]],
              [["$4.5B", "$2.0B"], ["$2.5B", "$2.5B"]]
            ]
          },
          prompt: "As the Chief Strategy Officer, explain why both beverage giants inevitably spend billions on ads despite mutual recognition that both would be wealthier with a restrained ad budget. What mechanism can credibly de-escalate this race?",
          solution: {
            equilibrium: "Nash Equilibrium in Strictly Dominant Strategies: [Aggressive Blitz, Aggressive Blitz]",
            breakdown: "Regardless of whether Pepsi chooses Normal or Aggressive spend, Coca-Cola's strictly dominant move is Aggressive ($4.5B > $4.0B if Pepsi is Normal; $2.5B > $2.0B if Pepsi is Aggressive). Symmetric logic applies to Pepsi. Individual rationality forces both into the lower right quadrant ($2.5B, $2.5B), destroying $3.0B in cumulative industry surplus compared to the cooperative outcome ($4.0B, $4.0B).",
            managerialTakeaway: "To escape this trap, leading brands pivot from raw advertising share of voice to non-price competition: proprietary distribution exclusivity (fountain dispenser contracts at restaurant chains), high-barrier SKU innovations (RTD coffee, electrolyte water), and tacit territorial specialization."
          }
        }
      },
      {
        id: 2,
        title: "Games with Sequential Moves",
        chineseTitle: "序貫博弈與向後歸納法",
        status: "active",
        duration: "19 Core Slides + 12 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040208298969047342",
        recap: WEEK2_RECAP,
        coreConcepts: [
          "Simultaneous vs. Sequential Moves (Observation & Order)",
          "Reading & Constructing a Game Tree",
          "Backward Induction (Solve Later Decisions First)",
          "Credible vs. Non-Credible Threats",
          "Action vs. Complete Strategy",
          "First-Mover Advantage (Commitment & Position)",
          "Second-Mover Advantage (Information & Flexibility)"
        ],
        businessCases: [
          "Entry Game: Enter vs. Stay Out & Fight vs. Accommodate",
          "Extended Entry Game: Remain vs. Withdraw After Fight",
          "Technology Launch Timing (Commit Early vs. Wait & Learn)",
          "Platform Entry Modes & Regulatory Responses",
          "Optional Extension: The Foldable-Phone Decision"
        ],
        slidePath: "./slides/week02.pdf",
        pageCount: 19,
        executiveSummary: [
          "Read Forward, Solve Backward: A game tree records who moves, what they observe, and terminal payoffs. Solve the last player's decision first, then fold backward to choose the opening move.",
          "Test Threat Credibility at the Decision Node: An incumbent's threat to Fight fails when Accommodate gives a higher continuation payoff (3 > 1). A complete strategy must specify choices even at nodes off the predicted path.",
          "Timing Advantage Depends on the Mechanism: Moving first wins when early commitment reshapes the follower's response (5 > 2); moving later wins when information, learning, and flexibility outweigh early commitment (6 > 5)."
        ],
        caseAnalysis: {
          title: "Netflix vs. Blockbuster: The Backward Induction of Digital Distribution",
          subtitle: "Analyzing Strategic Inertia & Sunk Asset Attachment",
          scenario: "In the early 2000s, Netflix launched unlimited DVD mail subscriptions with no late fees. Blockbuster generated over $800M annually (nearly 16% of total revenue) from retail late fees. Netflix moved first by introducing a subscription model. Blockbuster faced a sequential choice at its decision node: (1) Ignore/Dismiss Netflix as a niche mailing service, (2) Launch a competing online subscription and eliminate in-store late fees (Blockbuster Total Access), cannibalizing its own high-margin core profit engine.",
          treeDescription: "Node 1 (Netflix): [Launch Mail Subscription]. Node 2 (Blockbuster): [Cannibalize Core & Eliminate Late Fees] vs. [Preserve In-Store Cash Flow]. Terminal Payoffs: If Blockbuster cannibalizes early: Blockbuster survives with $500M valuation, Netflix captured at $100M buyout. If Blockbuster delays and defends cash flow: Netflix scales network effects, Blockbuster enters Chapter 11 bankruptcy ($0M), Netflix dominates ($100B+ market cap).",
          prompt: "Apply backward induction: Why did Blockbuster's rational short-term incentive to defend immediate EBITDA lead to its long-term strategic collapse? How did Netflix anticipate Blockbuster's dilemma?",
          solution: {
            equilibrium: "Subgame-Perfect Dynamic: Delayed Response Due to Incumbent Sunk-Cost Asymmetry",
            breakdown: "Reed Hastings anticipated that Blockbuster's executive compensation and franchise store owners would treat retail store infrastructure as an un-abandonable asset. By pricing subscriptions below the replacement cost of retail distribution and abolishing late fees, Netflix chose a vector that Blockbuster could not counter without destroying its immediate quarterly earnings.",
            managerialTakeaway: "When entering against a dominant incumbent, design your business model so that the incumbent's optimal game-tree response requires them to destroy their most lucrative cash cow. Their internal governance and investor pressures will almost always induce strategic delay."
          }
        }
      },
      {
        id: 3,
        title: "Simultaneous Competition",
        chineseTitle: "同時競爭：最佳回應、納什均衡與重複剔除",
        status: "active",
        duration: "20 Core Slides + 10 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040209356831199262",
        recap: WEEK3_RECAP,
        coreConcepts: [
          "Simultaneous Moves (Observation vs. Clock Time)",
          "Best Response (Conditional on Rival's Choice)",
          "Pure-Strategy Nash Equilibrium (Mutual Best Responses)",
          "Dominant Strategy vs. Nash Equilibrium",
          "Three Patterns: One, Two, or No Pure Equilibrium",
          "Iterated Elimination of Strictly Dominated Strategies (IESDS)",
          "Strategic Stability vs. Collective Desirability"
        ],
        businessCases: [
          "Opening Decision: Capacity Competition (High vs. Low)",
          "One Pure Equilibrium: Price Competition (Cut vs. Maintain)",
          "Two Pure Equilibria: Product Standards (Standard A vs. B)",
          "No Pure Equilibrium: Competitive Positioning (Segment A vs. B)",
          "Worked 3×3 Matrix: Iterated Elimination & Real Pricing / Feature Battles"
        ],
        slidePath: "./slides/week03.pdf",
        pageCount: 20,
        executiveSummary: [
          "Mark Best Responses One Player at a Time: Hold the rival's strategy fixed, compare first (blue) payoffs vertically for Row and second (red) payoffs horizontally for Column; cells where marks overlap are pure-strategy Nash equilibria.",
          "Recognise Three Equilibrium Patterns & Prune Dominated Moves: Games can have one (Price Competition), two (Product Standards), or no pure equilibria (Competitive Positioning), and larger matrices can be simplified step by step via Iterated Elimination of Strictly Dominated Strategies.",
          "Defend the Business Logic Behind the Payoffs: Strategic stability does not guarantee collective desirability (High–High vs. Low–Low), and mechanical matrix solving is only persuasive when the underlying payoff rankings match real firm incentives."
        ],
        caseAnalysis: {
          title: "Airbus vs. Boeing: Wide-Body Capacity Allocation & Duopoly Preemption",
          subtitle: "Cournot Competition & Capacity Commitment in Global Aviation",
          scenario: "Airbus and Boeing are setting their annual wide-body production schedules (A350 vs. B787). The global commercial airline market can absorb 120 aircraft annually at premium lease yields ($8.0B profit each if both maintain Moderate Capacity). If one manufacturer unilaterally expands to High Capacity (80 aircraft) while the other stays Moderate (60 aircraft), the aggressive builder captures 65% market share ($10.0B profit) while the conservative builder suffers excess inventory ($2.0B profit). If both expand to High Capacity (160 total aircraft), oversupply depresses aircraft market prices, slashing profits to $4.0B each.",
          matrix: {
            player1: "Airbus",
            player2: "Boeing",
            actions: ["Moderate Capacity (60 Units)", "High Capacity (80 Units)"],
            payoffs: [
              [["$8.0B", "$8.0B"], ["$2.0B", "$10.0B"]],
              [["$10.0B", "$2.0B"], ["$4.0B", "$4.0B"]]
            ]
          },
          cellLabels: [
            ["Joint Welfare Max", "Boeing Preempts"],
            ["Airbus Preempts", "★ Nash Equilibrium"]
          ],
          cellDescriptions: [
            [
              "[Moderate, Moderate] — Joint Surplus Maximum ($8.0B, $8.0B): Both manufacturers exercise output discipline at 60 units each, sustaining high market lease yields. Total industry profit is maximized at $16.0B. However, this is NOT a Nash equilibrium: either manufacturer has an individual temptation to expand to 80 units to capture $10.0B.",
              "[Moderate, High] — Asymmetric Expansion ($2.0B, $10.0B): Boeing preempts the delivery slots by expanding to 80 units, generating $10.0B while leaving Airbus under-scaled at $2.0B. Airbus's immediate rational best response is to expand to High Capacity as well, moving the game to ($4.0B, $4.0B)."
            ],
            [
              "[High, Moderate] — Asymmetric Expansion ($10.0B, $2.0B): Airbus scales assembly lines to 80 units ($10.0B) while Boeing remains passive at 60 units ($2.0B). Boeing's rational best response is to retaliate with High Capacity, shifting the outcome to ($4.0B, $4.0B).",
              "[High, High] — Nash Equilibrium in Strictly Dominant Strategies ($4.0B, $4.0B): High Capacity is a strictly dominant strategy for both Airbus and Boeing ($10B > $8B; $4B > $2B). The commercial market becomes saturated with 160 aircraft, cutting profit in half and destroying $8.0B in cumulative industry surplus."
            ]
          ],
          prompt: "As Senior Vice President of Strategic Planning at Airbus, explain why High Capacity is your strictly dominant strategy, and what contractual or signaling mechanisms could credibly prevent mutual overcapacity in global aerospace.",
          solution: {
            equilibrium: "Nash Equilibrium in Strictly Dominant Strategies: [High Capacity, High Capacity] ($4.0B, $4.0B)",
            breakdown: "Regardless of whether Boeing selects Moderate or High capacity, Airbus earns strictly higher profit with High ($10.0B > $8.0B if Boeing is Moderate; $4.0B > $2.0B if Boeing is High). High Capacity is strictly dominant for both firms. Individual rationality forces the duopoly into [High, High], destroying $8.0B in joint industry surplus compared to the collusive outcome ($8.0B, $8.0B).",
            managerialTakeaway: "To escape destructive capacity flooding, leading aerospace duopolists utilize long-term customer purchase commitments with severe cancellation penalties, transparent multi-year order backlogs, and multi-sourced component bottlenecks (e.g. CFM International and Rolls-Royce jet engines) that act as natural capacity governors."
          }
        }
      },
      {
        id: 4,
        title: "Mixed Strategies",
        chineseTitle: "混合策略：隨機化、預期收益與無差異原則",
        status: "active",
        duration: "21 Core Slides + 7 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040211996885532677",
        recap: WEEK4_RECAP,
        coreConcepts: [
          "Pure vs. Mixed Strategies & Unpredictability",
          "Best-Response Cycling (No Pure Equilibrium)",
          "Expected Payoff & Cardinal Utility Values",
          "The Indifference Condition (Cross-Player Equations)",
          "Solving 2×2 Mixed-Strategy Nash Equilibria (p and q)",
          "Verification by Substitution & Support Checks",
          "Managerial Benefits, Costs & Implementation Risks of Randomisation"
        ],
        businessCases: [
          "Opening Intuition: Rock, Paper, Scissors (1/3 Uniform Mix)",
          "Coffee Chain Promotion Timing (Mon vs. Wed: p = 0.25, q = 0.60)",
          "Application 1: Real-Firm Promotion or Positioning Game",
          "Application 2: Inspection, Auditing & Deterrence",
          "Optional Extension: The BOGO Promotion Game"
        ],
        slidePath: "./slides/week04.pdf",
        pageCount: 21,
        executiveSummary: [
          "Randomisation Removes Exploitable Patterns: When best responses cycle with no overlapping cell (Rock–Paper–Scissors, Promotion Timing), choosing any single action deterministically invites counter-exploitation.",
          "Equalise the Opponent's Payoffs, Not Your Own: Your equilibrium mix p is solved from the column player's indifference equations (p = 0.25), and your rival's mix q is solved from your own payoffs (q = 0.60)—never assume 50–50.",
          "Interpret the Counter-Intuition & Weigh Implementation Costs: Because Monday offers larger traffic, the rival defends Monday more often (60%), leading the chain to promote more often on Wednesday (75%); in practice, weigh surprise against operational complexity and customer confusion."
        ],
        caseAnalysis: {
          title: "Coffee Chain Promotion Timing: Monday vs. Wednesday",
          subtitle: "Official Lecture Case (Slides 5–13) • Mixed Strategies & Indifference",
          scenario: "A prominent coffee chain chooses whether to launch its primary weekly discount promotion on Monday or Wednesday. Its main rival simultaneously chooses which day to deploy and staff a counter-promotional defensive campaign. Monday offers greater baseline foot-traffic demand than Wednesday. A prepared defense limits the promotion's effectiveness (yielding 3 each on Mon-Mon; 3 for chain and 2 for rival on Wed-Wed). However, preparing defensive campaigns is costly and fixed: if the rival prepares on the wrong day, it wastes resources, giving the chain a wide-open market (6, 0 on Mon-Wed; 5, 1 on Wed-Mon). Because every predictable choice can be counter-exploited, pure-strategy best responses cycle indefinitely.",
          matrix: {
            player1: "Coffee Chain",
            player2: "Rival Chain",
            actions: ["Promote Monday", "Promote Wednesday"],
            payoffs: [
              [["3", "3"], ["6", "0"]],
              [["5", "1"], ["3", "2"]]
            ]
          },
          cellLabels: [
            ["Mon Defense Active", "Chain Captures Mon Peak"],
            ["Rival Defends Wrong Day", "Wed Defense Active"]
          ],
          cellDescriptions: [
            [
              "[Promote Mon, Prepare Mon] — High Demand Defense Active (3, 3): Monday has peak baseline traffic. Both firms expend resources, resulting in balanced gains (3, 3). The chain wishes to switch to Wednesday to evade defense; the rival wishes to maintain Monday.",
              "[Promote Mon, Prepare Wed] — Chain Captures Monday Peak (6, 0): The coffee chain captures the full Monday demand peak completely undefended, generating payoff 6 while the rival earns 0 from wasted preparation."
            ],
            [
              "[Promote Wed, Prepare Mon] — Rival Defends Wrong Day (5, 1): The chain promotes on Wednesday when the rival is positioned on Monday. The chain earns 5 while the rival gets 1 from salvage customer traffic.",
              "[Promote Wed, Prepare Wed] — Wednesday Defense Active (3, 2): The rival anticipates Wednesday promotion, capping chain payoff at 3 and rival payoff at 2."
            ]
          ],
          prompt: "As Head of Strategic Marketing for the Coffee Chain, calculate your equilibrium promotion mix p* and the rival's defensive preparation mix q*. Explain why you promote more often on Wednesday despite Monday having larger customer traffic.",
          solution: {
            equilibrium: "Mixed Strategy Nash Equilibrium: Coffee Chain promotes Mon with p* = 0.25, Wed with 0.75. Rival prepares Mon with q* = 0.60, Wed with 0.40. Expected Payoffs: E[Chain] = 4.2, E[Rival] = 1.5.",
            breakdown: "Step 1 (Find Chain's mix p by equalising Rival's payoffs): E[Rival(Prepare Mon)] = 3p + 1(1-p) = 1 + 2p; E[Rival(Prepare Wed)] = 0p + 2(1-p) = 2 - 2p. Setting equal: 1 + 2p = 2 - 2p => 4p = 1 => p* = 0.25 (Promote Mon 25%, Wed 75%). Step 2 (Find Rival's mix q by equalising Chain's payoffs): E[Chain(Promote Mon)] = 3q + 6(1-q) = 6 - 3q; E[Chain(Promote Wed)] = 5q + 3(1-q) = 3 + 2q. Setting equal: 6 - 3q = 3 + 2q => 5q = 3 => q* = 0.60 (Prepare Mon 60%, Wed 40%). Step 3 (Expected Payoffs): E[Chain] = 6 - 3(0.60) = 4.2; E[Rival] = 1 + 2(0.25) = 1.5.",
            managerialTakeaway: "Strategic Counter-Intuition (Slide 13): Monday offers the larger market opportunity, so the rival defends Monday more heavily (q* = 0.60). Anticipating this heavier defensive wall, the rational coffee chain actually promotes more frequently on Wednesday (75% vs. 25%) to harvest unguarded demand."
          }
        }
      },
      {
        id: 5,
        title: "Commitment and Strategic Moves",
        chineseTitle: "戰略承諾、可信度與改變未來誘因",
        status: "active",
        duration: "21 Core Slides + 9 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040215057498620112",
        recap: WEEK5_RECAP,
        coreConcepts: [
          "Strategic Commitment vs. Cheap Talk",
          "Credibility & Backward Induction at Future Nodes",
          "Costly Signals vs. Commitment Devices",
          "Pure Sunk Costs vs. Changed Continuation Incentives",
          "Four Commitment Devices (Capacity, Contract, Delegation, Architecture)",
          "Complete Multi-Stage Entry-Commitment Game (Net Value 4 > 3)",
          "Commitment vs. Flexibility Trade-off & Quality Checklist"
        ],
        businessCases: [
          "Baseline Entry Game: Enter & Accommodate (4, 3)",
          "Supply-Contract Commitment & Complete Multi-Stage Tree (2, 4)",
          "Application 1: Capacity or Supplier Commitment",
          "Application 2: When a Long-Term Contract Backfires",
          "Optional Extension: The AI Infrastructure Decision"
        ],
        slidePath: "./slides/week05.pdf",
        pageCount: 21,
        executiveSummary: [
          "Commitment Changes the Game; Cheap Talk Does Not: A verbal threat to Fight fails when Accommodate yields a higher continuation payoff (3 > 1); credibility requires an earlier, observable, costly-to-reverse change to future payoffs or actions.",
          "Solve Before, Change the Game, Solve Again, Compare Net Value: A visible supply contract (cost 1) flips post-entry incentives to Fight (4 > 2), deters entry (2 > 0), and raises net incumbent payoff from 3 to 4.",
          "Separate Sunk Costs from Commitment & Weigh Flexibility: A common unrecoverable expense cancels out of later choices; the best commitment is the least costly reliable change that survives environmental uncertainty."
        ],
        caseAnalysis: {
          title: "Entry Deterrence & Credible Capacity Commitment",
          subtitle: "Official Lecture Case (Slides 3, 11–13, 22–26) • Sequential Move & Backward Induction",
          scenario: "A prospective Entrant decides whether to Enter or Stay Out of a profitable market dominated by an established Incumbent. If the entrant stays out, the incumbent retains monopoly profit (5, 0). If the entrant enters, the incumbent chooses whether to Fight (damaging price war) or Accommodate (duopoly). In the baseline game without commitment, Fighting yields (-1, -1) and Accommodating yields (2, 2) to each; since 2 > -1, accommodating is subgame-perfect, so the entrant enters. However, the incumbent can invest upfront K = 1 in dedicated capacity or take-or-pay supplier contracts. This shifts the continuation game such that Fighting becomes optimal (yielding 0 > -1), credibly deterring the entrant and yielding a net monopoly profit of 5 - 1 = 4.",
          matrix: {
            player1: "Prospective Entrant",
            player2: "Incumbent Monopolist",
            actions: ["Enter Market", "Stay Out"],
            payoffs: [
              [["-1", "0"], ["2", "-1"]],
              [["0", "4"], ["0", "4"]]
            ]
          },
          cellLabels: [
            ["Credible War (Post-Commitment)", "Accommodate (Post-Commitment)"],
            ["Entry Deterred (Monopoly Net of K=1)", "Entry Deterred (Monopoly Net of K=1)"]
          ],
          cellDescriptions: [
            [
              "[Enter, Fight] — Post-Commitment Price War (-1, 0): With dedicated capacity, incumbent marginal costs are low, making fighting optimal (0 > -1). The entrant incurs severe entry losses (-1).",
              "[Enter, Accommodate] — Accommodate Under Commitment (2, -1): Accommodation under expanded capacity yields lower net return (-1) than fighting (0)."
            ],
            [
              "[Stay Out, High Capacity] — Entry Deterred (0, 4): Foreseeing certain price war upon entry, the entrant stays out (0 > -1). The incumbent secures monopoly profit minus commitment cost: 5 - 1 = 4.",
              "[Stay Out, Baseline] — Entry Deterred (0, 4): Baseline deterrent state yielding 4 to incumbent and 0 to entrant."
            ]
          ],
          prompt: "Analyze the entry deterrence game with and without strategic commitment. Show why the threat to fight is non-credible in the baseline game, and demonstrate how paying K = 1 upfront for dedicated capacity changes backward induction to deter entry and increase net incumbent profit from 2 to 4.",
          solution: {
            equilibrium: "Baseline Subgame Perfect Equilibrium: Entrant Enters, Incumbent Accommodates (2, 2). With Commitment (K = 1): Incumbent commits upfront -> Entrant Stays Out -> Incumbent earns 5 - 1 = 4.",
            breakdown: "1. Baseline Game (Without Commitment): If entry occurs, Incumbent compares Accommodate (2) vs Fight (-1). Because 2 > -1, the incumbent accommodates. Entrant looks ahead, anticipates accommodation, and enters (2 > 0). Incumbent threat to fight is empty cheap talk. 2. Post-Commitment Subgame (With K = 1): Dedicated capacity lowers marginal production cost, making Fight yield net 0 (1 - 1) and Accommodate yield net -1 (0 - 1). Faced with entry, Incumbent now strictly prefers Fight (0 > -1). Fighting is now credible! Foreseeing this, Entrant chooses Stay Out (0 > -1). 3. Optimal Commitment Decision: Incumbent compares payoff with commitment (5 - 1 = 4) against baseline accommodated duopoly (2). Since 4 > 2, investing in the strategic commitment device is strictly optimal.",
            managerialTakeaway: "Strategic Moves Axiom (Slide 5 & 26): A strategic commitment is an observable earlier action that changes future incentives or feasible choices, altering how rivals respond. By deliberately constraining its own options and making aggressive defense rational in the future, the firm forces the competitor into a retreat that preserves a high-margin monopoly position."
          }
        }
      },
      {
        id: 6,
        title: "Repeated Games",
        chineseTitle: "重複博弈：合作、懲罰與未來的價值",
        status: "active",
        duration: "21 Core Slides + 11 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040215365813498301",
        recap: WEEK6_RECAP,
        coreConcepts: [
          "Stage Game vs. Repeated Game",
          "Finite-Horizon Unraveling via Backward Induction",
          "Finite, Indefinite, and Infinite Horizons",
          "Grim Trigger vs. Tit for Tat Strategies",
          "The Discount Factor δ & Geometric-Series Valuation",
          "Minimum Cooperation Threshold (δ ≥ 1/3 & General Formula)",
          "Asymmetric Dual Thresholds, Monitoring Noise & Recovery"
        ],
        businessCases: [
          "Repeated Price Competition (Maintain vs. Discount: δ ≥ 1/3)",
          "Application 1: Long-Term Buyer–Supplier Relationship",
          "Application 2: Asymmetric Buyer & Supplier Thresholds",
          "Optional Extension: Design a Repeated Business Relationship"
        ],
        slidePath: "./slides/week06.pdf",
        pageCount: 21,
        executiveSummary: [
          "Repetition Makes the Future Discipline the Present: A known final period unravels cooperation backward to period 1, whereas an ongoing indefinite horizon allows future rewards and punishments to sustain Maintain–Maintain (4, 4).",
          "Compare Discounted Cooperation Against One-Time Deviation: Under Grim Trigger, V_C = 4/(1 − δ) beats V_D = 5 + 2δ/(1 − δ) whenever δ ≥ 1/3 (and in general whenever δ ≥ (T − R)/(T − P)).",
          "Design for Asymmetry, Monitoring & Recovery: Asymmetric partners require two separate no-deviation checks, and under imperfect observation firms need clear attribution and forgiving recovery rules rather than accidental permanent punishment."
        ],
        caseAnalysis: {
          title: "Tacit Collusion & Grim Trigger in Duopoly Pricing & Shipping Alliances",
          subtitle: "Executive Dynamic Game Analysis • Folk Theorem & Tacit Cooperation",
          scenario: "Two competing firms in a duopoly face the choice between maintaining price margins (4, 4) and secretly discounting (5, 1). If both discount, a price war breaks out, driving payoffs to (2, 2). The firms interact repeatedly with discount factor delta. The firms consider a Grim Trigger punishment strategy to preserve margin cooperation.",
          matrix: {
            player1: "Your Firm",
            player2: "Rival Firm",
            actions: ["Maintain Price", "Secret Discount"],
            payoffs: [
              [["4", "4"], ["1", "5"]],
              [["5", "1"], ["2", "2"]]
            ]
          },
          cellLabels: [
            ["Cooperative High-Margin (4, 4)", "Sucker Payoff (1, 5)"],
            ["Temptation to Discount (5, 1)", "Price War Trap (2, 2)"]
          ],
          cellDescriptions: [
            [
              "[Maintain, Maintain] — Mutual Cooperation (4, 4): Both protect margin and share customer demand equally.",
              "[Maintain, Discount] — Rival Cheats (1, 5): The rival steals market share via secret discounts; maintainer loses demand."
            ],
            [
              "[Discount, Maintain] — You Cheat (5, 1): You capture unilateral windfall customers, earning temptation payoff 5.",
              "[Discount, Discount] — Punished Equilibrium (2, 2): Both firms fight a margin-destroying price war."
            ]
          ],
          prompt: "Using geometric-series continuation values, calculate the present value of cooperating forever (V_C) versus deviating once under Grim Trigger (V_D). Solve for the minimum discount factor delta* required to sustain mutual cooperation.",
          solution: {
            equilibrium: "Cooperation is self-enforcing under Grim Trigger if and only if delta >= (T - R) / (T - P) = (5 - 4) / (5 - 2) = 1/3 ≈ 0.333.",
            breakdown: "1. Value of Cooperating Forever: V_C = 4 + 4*delta + 4*delta^2 + ... = 4 / (1 - delta). 2. Value of Deviating Once: V_D = 5 + 2*delta + 2*delta^2 + ... = 5 + 2*delta / (1 - delta). 3. No-Deviation Condition: 4 / (1 - delta) >= 5 + 2*delta / (1 - delta) <=> 4 >= 5 - 3*delta <=> 3*delta >= 1 <=> delta >= 1/3. 4. Economic Interpretation: As long as firms discount future earnings by less than 66.7% per period, the ongoing surplus loss (4 - 2 = 2 per period forever) heavily outweighs the one-period temptation gain (5 - 4 = 1).",
            managerialTakeaway: "Repeated Games Axiom: Cooperation does not require altruism or legal cartels. It requires patience (delta >= delta*), high visibility of competitor actions, and a credible retaliatory trigger that disciplines the present with the shadow of the future."
          }
        }
      },
      {
        id: 7,
        title: "Auctions I: Bidding, Information, and Auction Rules",
        chineseTitle: "拍賣與競價策略（上）：競價、資訊與拍賣規則",
        status: "active",
        duration: "28 Core Slides + 5 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040217851693609308",
        recap: WEEK7_RECAP,
        coreConcepts: [
          "Auctions as Allocation-and-Payment Mechanisms",
          "Private Values vs. Common Values",
          "Four Standard Formats (First-Price, Second-Price, English, Dutch)",
          "Second-Price Truthful Bidding (Weak Dominance & Cutoff vs. Payment)",
          "First-Price Bid-Shading Trade-off",
          "Revenue Equivalence Benchmark & Winner's Curse",
          "Proxy Bidding, Digital Ads, Spectrum Packages & Reverse Procurement"
        ],
        businessCases: [
          "Opening Decision: A Licence Worth HK$100,000 (Rule A vs. Rule B)",
          "Worked Checks: Underbidding (100 vs. 80) & Overbidding (100 vs. 110)",
          "Proxy Bidding, Digital Advertising & Spectrum Licences",
          "Reverse Auctions & Price–Quality Procurement Scoring",
          "Next-Class Application: HK$50/Click Digital Ad Opportunity"
        ],
        slidePath: "./slides/week07.pdf",
        pageCount: 28,
        executiveSummary: [
          "Read the Payment Rule First: Auctions pair an allocation rule with a payment rule. In a private-value second-price auction, your bid sets the winning cutoff while a rival's bid sets payment—making truthful bidding weakly dominant.",
          "Shade Strategically in First-Price Auctions & Beware the Winner's Curse: Paying your own bid requires balancing winning probability against surplus; in common-value auctions, winning itself signals an optimistic estimate.",
          "Real-World Design Goes Beyond Benchmark Equivalence: Revenue equivalence is a benchmark under risk neutrality, symmetry, and independent values—in practice, proxy increments, ad relevance, spectrum complementarity, and procurement quality scores shape performance."
        ],
        caseAnalysis: {
          title: "The Commercial License Allocation: Rule A (First-Price) vs. Rule B (Second-Price)",
          subtitle: "Strategic Bid Shading vs. Truthful Revelation in Government Concessions",
          scenario: "A municipal transport authority allocates one exclusive commercial operating license. Your firm values the license at HK$100,000 based on projected operational cash flows. A competing rival values the license based on their own proprietary fleet costs. Valuations are private and independently distributed over [HK$0, HK$100,000]. The authority considers two mechanism rules: Rule A (First-Price Sealed Bid, where the highest bid wins and pays their own bid) and Rule B (Second-Price Sealed Bid, where the highest bid wins and pays the highest losing bid).",
          prompt: "Analyze the optimal bidding strategy under Rule A versus Rule B. Explain why bidding HK$100,000 under Rule A is a strategic mistake, while bidding HK$100,000 under Rule B is weakly dominant.",
          solution: {
            equilibrium: "Rule A (First-Price): Optimal bid is b*(v) = [(2-1)/2] · HK$100,000 = HK$50,000. Rule B (Second-Price): Optimal bid is b*(v) = HK$100,000 (weakly dominant).",
            breakdown: "1. Under Rule A: If you bid HK$100,000 and win, your profit is exactly HK$100,000 - HK$100,000 = HK$0. By shading your bid to HK$50,000, you balance a 50% probability of winning against a 50% profit margin, earning expected surplus of (HK$100k - HK$50k) · 0.50 = HK$25,000. 2. Under Rule B: Your submitted bid determines only whether you win, but NOT what you pay. If the rival bids r < HK$100k, bidding HK$100k wins and pays r, capturing positive surplus HK$100k - r. Bidding less than HK$100k does not lower your payment, but risks losing the license when the rival bids between your underbid and HK$100k! Overbidding above HK$100k risks winning when r > HK$100k, creating a catastrophic loss (HK$100k - r < 0).",
            managerialTakeaway: "Mechanism Design Axiom: In second-price auctions, never shade your bid—bid your exact valuation. In first-price auctions, never bid your full valuation—shade strategically based on the intensity of rival competition and your corporate risk tolerance."
          }
        }
      },
      {
        id: 8,
        title: "Auctions Part 2: Smart Auction Design",
        chineseTitle: "拍賣與機制設計（下）：賣方、買方與平台的智慧拍賣設計",
        status: "active",
        duration: "18 Core Slides + 10 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040235773405126877",
        recap: WEEK8_RECAP,
        coreConcepts: [
          "Designer Perspective: Objectives, Fallback Options & Constraints",
          "Posted Price vs. Auction & Mapping the Environment",
          "Format Choice: Open, Sealed-Bid, and Multi-Round",
          "Reserve Prices: Fewer Bidders vs. Stronger Selection",
          "Information Disclosure, Privacy & Repeated Platform Trust",
          "Participation, Market Packaging, Quality Scoring & Bid-Rigging Safeguards",
          "The Five-Part Design Canvas (Rule → Response → Outcome → Risk)"
        ],
        businessCases: [
          "Opening Decision: HK$60M Reserve vs. HK$40M & HK$50M Bids",
          "Platform Ad Auctions (Search, Maps, YouTube, TV & Display Slots)",
          "Building-Renovation Collusion & Bid-Rigging Patterns",
          "Next-Class Application: Redesigning a Public Tender"
        ],
        slidePath: "./slides/week08.pdf",
        pageCount: 18,
        executiveSummary: [
          "Start With Objective, Fallback & Environment: Auctions outperform posted prices when values shift rapidly or items are unique; match open, sealed, or multi-round formats to whether bidder learning outweighs privacy and collusion risks.",
          "Balance Reserves, Packaging & Non-Price Scoring: A reserve price protects fallback value and screens stronger entrants at the risk of fewer bidders; reward total buyer or platform value by combining price with predicted performance, quality, and compliance.",
          "Use the Five-Part Design Canvas: Recommend one coherent mechanism and trace the causal chain—rule → bidder response → outcome → risk and proportionate safeguard."
        ],
        caseAnalysis: {
          title: "Digital Search Keyword Advertising: Generalized Second Price (GSP)",
          subtitle: "Position Auctions, Click-Through Rates & Bid Saliency",
          scenario: "Three advertisers bid for two top search ad positions. Position 1 generates 200 clicks/hour; Position 2 generates 120 clicks/hour. Advertiser A values clicks at $10, Advertiser B at $8, and Advertiser C at $4. Under GSP, the winner of Slot 1 pays the per-click bid of Slot 2, and the winner of Slot 2 pays the bid of Slot 3.",
          prompt: "Explain why truthful bidding (b_i = v_i) is NOT always a dominant strategy in Generalized Second Price (GSP) multi-slot auctions, unlike single-item Vickrey auctions.",
          solution: {
            equilibrium: "Truthful bidding is not dominant in GSP because an advertiser can intentionally shade their bid to fall into Slot 2 at a substantially lower per-click clearing price, yielding higher net surplus.",
            breakdown: "1. If Advertiser A bids truthfully ($10) while B bids $8 and C bids $4: A wins Slot 1 and pays B's bid ($8/click), earning (200 clicks) · ($10 - $8) = $400/hour. 2. If Advertiser A strategically shades their bid to $7 (below B's $8): B wins Slot 1 and pays $7/click, while A wins Slot 2 and pays C's bid ($4/click), earning (120 clicks) · ($10 - $4) = $720/hour! Since $720 > $400, Advertiser A nearly doubles its hourly surplus by conceding Slot 1.",
            managerialTakeaway: "In multi-unit position auctions, bidding your value can leave massive money on the table; equilibrium bidding requires factoring in position decay and competitor bid spreads."
          }
        }
      },
      {
        id: 9,
        title: "Bargaining and Negotiation — Surplus, Patience, and Deal Structure",
        chineseTitle: "談判與協商：合作剩餘、耐心程度與協議結構",
        status: "active",
        duration: "19 Core Slides + 13 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040239801547579872",
        recap: WEEK9_RECAP,
        coreConcepts: [
          "Cooperative Surplus (X) & Feasible Agreements",
          "Static Nash Bargaining Benchmark (Symmetric 50–50 Split & Disagreement Payoffs)",
          "One-, Two-, and Three-Round Alternating Offers via Backward Induction",
          "Rubinstein Infinite-Horizon Limit: Patience (δ) & First-Mover Advantage",
          "Multi-Issue Package Trades Beyond the Single-Issue Fixed-Pie Trap",
          "The Five-Part Negotiation Canvas & Contract Safeguards",
          "BATNA, ZOPA, Graphical & Weighted Nash, and Unequal-Patience Rubinstein (Supplementary)"
        ],
        businessCases: [
          "Opening HK$100M Bilateral Surplus Split & Week 8 Public Tender Debrief",
          "Distribution Partnership Negotiation (Price, Launch Timing, Risk & Exclusivity)",
          "Next-Class Application: Hong Kong Fintech Startup (3-Month Runway) vs. Bank",
          "M&A Synergies, Buyer–Supplier Contracts, Venture Financing & Employment Deals"
        ],
        slidePath: "./slides/week09.pdf",
        pageCount: 19,
        executiveSummary: [
          "From Auctions to Bargaining: Auctions select among competing offers, whereas bargaining shapes the offer itself and divides jointly created cooperative surplus X.",
          "Static Nash Benchmark: Under zero disagreement payoffs and equal weight, Nash splits X equally 50–50—a clean baseline that abstracts from offer sequence and delay costs.",
          "Finite Backward Induction to Rubinstein Limit: Solving 1-, 2-, and 3-round offers reveals how last-offer leverage fades into the infinite-horizon split 1/(1+δ) vs. δ/(1+δ), where patience and proposal order govern shares.",
          "Beyond a Fixed Pie: Trading asymmetrically valued non-price terms—timing, financing, risk allocation, control, and contingent milestones—expands total cooperative surplus X.",
          "Five-Part Negotiation Canvas: Structure recommendations around the causal chain from cooperative surplus and Nash benchmark to Rubinstein process advantage, package trade, and safeguard."
        ],
        caseAnalysis: {
          title: "Fintech Startup vs. Regional Bank: Runway Impatience & Surplus Division",
          subtitle: "Rubinstein Alternating Offers, Cash Runways & Package Restructuring",
          scenario: "A Hong Kong fintech developer with an innovative AI risk-scoring engine negotiates a strategic equity and licensing deal with a commercial bank. Joint collaboration unlocks HK$100M in incremental surplus (F = HK$100M). If talks fail, both receive zero. However, the startup has only 3 months of operating cash runway remaining (δ_startup = 0.50), while the well-capitalized bank faces no liquidity pressure (δ_bank = 0.95).",
          prompt: "Under Rubinstein alternating offers, what share of the HK$100M surplus does the cash-strapped startup capture if it proposes first, and how can the founder restructure the deal package to avoid massive value destruction?",
          solution: {
            equilibrium: "Under standard Rubinstein alternating offers, the startup captures only x_1* = (1 - 0.95) / [1 - (0.50 × 0.95)] = 0.05 / 0.525 ≈ 9.52% (HK$9.52M), while the bank extracts 90.48% (HK$90.48M) due to its patience advantage.",
            breakdown: "1. Because the startup cannot afford prolonged delays (δ_1 = 0.50), the bank can credibly threaten to reject low offers and wait for Round 2, where the startup's desperate need for cash forces drastic concessions. 2. To escape this trap, the founder must NOT negotiate common equity valuation under immediate runway pressure. Instead, the founder proposes a multi-issue package deal: a HK$10M convertible bridge loan with warrants (extending the startup's cash runway to δ_1 = 0.90), paired with performance earnout milestones and non-exclusive overseas IP licensing.",
            managerialTakeaway: "Never negotiate a single valuation under extreme time pressure or visible cash burn. Use structured deal elements (milestone debt, staging, non-price commercial terms) to artificially bolster your patience (δ) before locking in core equity division."
          }
        }
      },
      {
        id: 10,
        title: "Asymmetric Information — Adverse Selection, Moral Hazard, Signalling, and Screening",
        chineseTitle: "資訊不對稱：逆向選擇、道德風險、信號傳遞與甄別機制",
        status: "active",
        duration: "20 Core Slides + 9 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040243779912057131",
        recap: WEEK10_RECAP,
        coreConcepts: [
          "The Lemons Mechanism & Participation-Driven Quality Unraveling",
          "Adverse Selection (Hidden Type Before Agreement) vs. Moral Hazard (Hidden Action Afterward)",
          "Moral Hazard Remedies: Monitoring Inputs vs. Rewarding Outputs",
          "Costly Signalling (Informed Side) vs. Screening Menus (Uninformed Side)",
          "Pooling vs. Separating Outcomes & Imitation Credibility Tests",
          "Trust Institutions: Warranties, Reviews, Certification, Audits & Reputation",
          "The Six-Step Information-Problem Canvas & Unintended Consequences"
        ],
        businessCases: [
          "Week 9 Fintech Bargain Debrief & Unknown Used Device Market (HK$10,000 vs. HK$2,000)",
          "Product Warranties & Return Policies: Quality Signal vs. Customer Carelessness",
          "Lending Collateral Menus, Employment KPIs & Platform Reviews (OpenRice / E-Commerce)",
          "Next-Class Application: Rebuild Trust in the HK Phone"
        ],
        slidePath: "./slides/week10.pdf",
        pageCount: 20,
        executiveSummary: [
          "Price Changes Participation: In hidden-quality markets, buyers price expected quality, high-quality sellers exit, and average quality unravels downward.",
          "Diagnose Timing First: Separate Adverse Selection (hidden type or quality before agreement) from Moral Hazard (hidden action or effort after agreement).",
          "Signalling vs. Screening: Informed parties initiate costly signals; uninformed parties design tests or contract menus—both separate types only when weak types find imitation unattractive.",
          "Institutions Need Credibility: Warranties, reviews, certifications, audits, and reputation reduce frictions only when verification itself is trustworthy.",
          "Audit New Incentives: Solving one information friction can trigger carelessness, exclusion, or metric gaming—apply the six-step Diagnose & Design canvas to check unintended consequences."
        ],
        caseAnalysis: {
          title: "Rebuild Trust in the HK Phone: Costly Signalling Under Skeptical Buyers",
          subtitle: "Overcoming Legacy Quality Doubts Without Triggering Buyer Moral Hazard",
          scenario: "HK Phone has completely overhauled its engineering and manufacturing, raising true reliability so that hardware failure rates fell from 40% to just 5%. However, customers remember past defects and cannot observe current internal build quality before purchasing. High-quality phones are worth HK$6,000 to informed buyers, while low-reliability units are worth only HK$2,500. Without proof, buyers treat HK Phone as low-quality and refuse to pay premium prices.",
          prompt: "Using the 6-Step Information-Problem Canvas, diagnose the exact asymmetric information failure, design a credible separating signal, prove why a low-quality rival (40% defect rate) cannot cheaply imitate it, and identify one unintended post-purchase consequence along with its contractual fix.",
          solution: {
            equilibrium: "Separating Equilibrium via a Costly 2-Year Comprehensive Replacement Warranty (+ Independent Lab Certification)",
            breakdown: "1. Diagnosis: Ex-ante Adverse Selection (buyers cannot observe current true reliability prior to purchase; note that Bayes' rule is not needed to verify separation). 2. Mechanism: Offer a binding 2-Year Free Replacement Warranty worth W = HK$4,000 per claim, backed by escrow or third-party certification. 3. Why Imitation Fails: For HK Phone (5% failure rate), expected warranty liability is 0.05 × HK$4,000 = HK$200/unit—easily absorbed by the HK$3,500 price premium. For a low-quality rival (40% failure rate), expected claim liability is 0.40 × HK$4,000 = HK$1,600/unit (8× higher!), wiping out imitation gains once production cost margins are accounted for (satisfying U_L(n) ≥ U_L(s)).",
            managerialTakeaway: "Unintended Consequence Check: A no-questions-asked free replacement policy creates Ex-Post Buyer Moral Hazard (careless handling, cracked screens, or intentional damage near month 24). Pair the warranty signal with liquid/impact exclusion clauses or a modest service deductible so the reliability signal separates quality without subsidizing consumer negligence."
          }
        }
      },
      {
        id: 11,
        title: "Course Conclusion and Executive Synthesis — Strategic Diagnosis, Mechanism Design, and Incentive Audits",
        chineseTitle: "課程總結與高階策略整合：策略診斷、機制設計與次生激勵審計",
        status: "active",
        duration: "16 Core Slides + 8 Supplementary • Lecture Material",
        preReadingUrl: "https://x.com/kochiuyu/status/2040255996518703307",
        recap: WEEK11_RECAP,
        coreConcepts: [
          "The Three-Phase Strategic Architecture: Map (W1–W3), Shape (W4–W6), Design (W7–W10)",
          "Five-Gate Master Game-Selection Diagnostic Checklist (Timing, Horizon, Stability, Mechanism, Information)",
          "Five Cross-Course Integration Principles (Credibility, Patience δ, Selection, Collusion, Side Effects)",
          "The Second-Order Incentive Audit & Balancing Safeguards",
          "Multi-Stage Capstone Integration & The Five-Step Executive Decision Memo Standard",
          "Complete 10-Week Master Formula Ledger & Cross-Model Comparisons (Supplementary)"
        ],
        businessCases: [
          "Week 10 Debrief: Rebuilding Trust in the HK Phone (Warranty Signalling & Moral Hazard)",
          "Multi-Stage Capstone: ApexTel 5G SMRA Spectrum, CoreEquip OEM Trust, Runway Bargain & Retail Duopoly",
          "Cross-Course Strategic Lever Selection Across Pricing, Tenders, M&A, and Compensation",
          "Second-Order Incentive Audits for Capacity, Grim Trigger, Reserves, Warranties & Output Pay"
        ],
        slidePath: "",
        pageCount: 16,
        executiveSummary: [
          "Three-Phase Executive Progression: Phase I maps given incentives (W1–W3), Phase II reshapes expectations via mixing, commitment, and repeated play (W4–W6), and Phase III engineers auction, deal, and information rules (W7–W10).",
          "Diagnose Before Solving: Run the Five-Gate Master Checklist—Timing, Horizon, Stability, Allocation vs. Split, and Information—before selecting any model or formula.",
          "Unifying Cross-Course Forces: Credible commitment (W2+W5), patience δ (W6+W9), and selection/information feedback (W7+W8+W10) recur across every domain of business strategy.",
          "Second-Order Incentive Audit: Before approving any mechanism, check who exits, who games the metric, and who retaliates—and attach balancing safeguards.",
          "Executive Memo Cadence: Structure boardroom recommendations along one causal chain: strategic architecture → baseline failure → credible mechanism → second-order safeguard."
        ],
        caseAnalysis: {
          title: "Capstone Cross-Course Integration: Multi-Stage Telecom Spectrum, OEM Trust & Supply Bargaining",
          subtitle: "Synthesizing Auctions (W8), Asymmetric Information (W10), Bargaining (W9) & Repeated Competition (W5–W6)",
          scenario: "After winning regional 5G licenses in a Simultaneous Multi-Round Ascending (SMRA) spectrum auction, carrier ApexTel negotiates hardware supply with verified OEM CoreEquip. CoreEquip cut internal defect rates to 5% (vs. 40% among discount clones), yet skeptical buyers suspect legacy defects. Meanwhile, ApexTel holds strong financing runway (δ = 0.94 vs. CoreEquip's δ = 0.65) and enters a duopoly retail corridor with uncertain churn shocks afterward.",
          prompt: "Design a four-part executive playbook resolving spectrum exposure, warranty separation, bilateral surplus division, and noisy post-launch retail competition without triggering secondary distortions.",
          solution: {
            equilibrium: "Integrated Multi-Stage Equilibrium: SMRA Bundle Assembly + Warranty Signal (with Abuse Exclusions) + Multi-Issue Package + Forgiving Trigger Duopoly",
            breakdown: "1. Spectrum Tender (W8): SMRA simultaneous rounds with activity rules mitigate regional exposure risk. 2. Hardware Trust (W10): Offering a 2-year free replacement warranty costs CoreEquip 8× less per claim (0.05W vs. 0.40W) than a 40%-defect clone—establishing clean separation when paired with physical-abuse exclusions to block ex-post buyer carelessness. 3. Bilateral Deal (W9): To offset impatient seller concessions under Rubinstein (δ = 0.65), structure multi-issue trades (upfront milestone cash + volume commitments) expanding cooperative surplus F. 4. Retail Duopoly (W6): Use bounded punishment/calibrated forgiveness rather than eternal Grim Trigger so noisy churn fluctuations do not ignite irreversible price wars.",
            managerialTakeaway: "Mastering business game theory means diagnosing which model governs each stage—timing, horizon, bidding rules, patience, and hidden facts—and verifying that solving one strategic failure does not create a secondary distortion."
          }
        }
      }
    ];

    // --- Interactive Strategy Quizzes (Weeks 1 & 2) ---
    const QUIZ_QUESTIONS = [
      {
        id: "q1",
        weekId: 1,
        weekTag: "Week 1: Interdependence",
        title: "Duopoly Fare Wars: Strategic Dominance in Aviation",
        scenario: "SkyAir and AeroBlue are the only two airlines operating the lucrative non-stop Chicago to London corridor. Demand is highly price-sensitive. If both maintain Premium Fares ($1,200), each nets $50M profit. If SkyAir cuts to Discount Fare ($650) while AeroBlue stays at Premium, SkyAir captures all price-sensitive travelers, generating $70M while AeroBlue collapses to $10M. If AeroBlue discounts while SkyAir stays premium, AeroBlue gets $70M and SkyAir gets $10M. If both discount, both make only $25M due to price erosion.",
        question: "From an executive decision perspective, what is AeroBlue's strictly dominant strategy, and what is the resulting market equilibrium if both CEOs act with uncoordinated self-interest?",
        options: [
          "AeroBlue should maintain Premium Fares regardless of SkyAir's choice; the equilibrium is ($50M, $50M).",
          "AeroBlue has no dominant strategy and its move must be randomized with equal probability.",
          "AeroBlue's dominant strategy is to Discount; both airlines discount, arriving at the Nash equilibrium ($25M, $25M).",
          "AeroBlue should match whatever SkyAir chose in the previous quarter to maintain mutual peace."
        ],
        correctIndex: 2,
        rationale: "Discounting is strictly dominant for AeroBlue: if SkyAir stays Premium, discounting yields $70M vs $50M (+20M). If SkyAir discounts, discounting yields $25M vs $10M (+15M). Since the same holds for SkyAir, both discount, landing in the Pareto-suboptimal Nash Equilibrium ($25M, $25M) — the classic Prisoner's Dilemma."
      },
      {
        id: "q2",
        weekId: 1,
        weekTag: "Week 1: Strategic Interdependence",
        title: "Enterprise Cloud R&D Arms Race",
        scenario: "Two enterprise software giants are debating whether to allocate an extra $500M into proprietary Generative AI integrations. Industry revenue is fixed. If neither invests, both preserve current operating margins (Payoff: 8, 8). If Company A invests and Company B does not, Company A wins high-value enterprise migration deals (Payoff: 11, 2). If both invest, their competitive edge cancels out and both suffer lower net margins after amortizing R&D (Payoff: 5, 5).",
        question: "Why is the joint profit-maximizing outcome (Neither Invests) unstable in real-world market competition?",
        options: [
          "Because antitrust regulators require every firm to spend equal amounts on technology innovation.",
          "Because each firm faces a dominant incentive to preempt: if your competitor stays put, you capture enormous market share; if they invest, failing to invest is catastrophic.",
          "Because cloud software firms are legally bound by shareholder agreements to spend all free cash flow on AI.",
          "Because customers refuse to purchase software from companies that do not announce quarterly R&D increases."
        ],
        correctIndex: 1,
        rationale: "Unilateral defection pays: 11 > 8 when rival doesn't invest, and 5 > 2 when rival does. 'Neither Invests' cannot sustain itself without a binding enforcement mechanism because the risk of being left behind (payoff 2) combined with the temptation of preemption (payoff 11) drives both to invest (payoff 5)."
      },
      {
        id: "q3",
        weekId: 2,
        weekTag: "Week 2: Sequential Moves",
        title: "Regional Market Entry & The Empty Deterrence Threat",
        scenario: "Challenger Coffee is deciding whether to Enter (E) or Stay Out (S) of a lucrative downtown metro district dominated by Incumbent Roasters. If Challenger stays out, Incumbent earns $10M monopoly profit and Challenger earns $0M. If Challenger enters, Incumbent can either Accommodate (A) by sharing the market, yielding ($4M for Challenger, $5M for Incumbent), or trigger an aggressive Price War / Fight (F), burning cash with heavy discounting, yielding (-$2M for Challenger, -$1M for Incumbent). Prior to entry, Incumbent holds a press conference threatening: 'We will fight to the death if anyone enters.'",
        question: "Using backward induction, what is the subgame-perfect equilibrium outcome?",
        options: [
          "Challenger stays out because Incumbent's threat of an all-out fight guarantees a -$2M loss.",
          "Challenger enters, and Incumbent accommodates; Challenger earns $4M and Incumbent earns $5M.",
          "Challenger enters, and Incumbent initiates the price war to build a tough reputation for future cities.",
          "Challenger proposes a 50-50 joint venture because game trees cannot resolve sequential conflicts."
        ],
        correctIndex: 1,
        rationale: "Reason backward: At the terminal subgame after Challenger enters, Incumbent compares $5M (Accommodate) vs -$1M (Fight). Rational Incumbent strictly prefers Accommodate. Knowing this terminal choice, Challenger compares $4M (Enter) vs $0M (Stay Out). Challenger confidently Enters. The Incumbent's threat is non-credible 'cheap talk'."
      },
      {
        id: "q4",
        weekId: 2,
        weekTag: "Week 2: First-Mover Preemption",
        title: "EV Supercharging Network Standardization",
        scenario: "Pioneer Motors moves first and commits $2B to build a nationwide DC fast-charging standard (North American Standard A). Follower Auto then observes Pioneer's finished network. Follower Auto can either (1) Adopt Pioneer's standard (paying a modest licensing fee) or (2) Spend $2.5B constructing a rival proprietary standard B. If Follower adopts, total EV market adoption doubles due to consumer confidence; Pioneer earns $80M royalties and Follower avoids redundant capex, netting $60M. If Follower builds a rival network, standard fragmentation slows EV adoption and both suffer high capital drag ($20M, $10M).",
        question: "Why did Pioneer Motors' massive irreversible commitment create a strategic first-mover advantage?",
        options: [
          "Because spending capital first is always rewarded by consumers regardless of ecosystem compatibility.",
          "Because the irreversible sunk investment presented Follower with a fait accompli, making adoption Follower's unique profit-maximizing best response.",
          "Because Pioneer signed an exclusive contract that made it illegal for any follower to build electric vehicle chargers.",
          "Because Pioneer can renegotiate the licensing fee at will after the follower adopts."
        ],
        correctIndex: 1,
        rationale: "By sinking irreversible capital into a nationwide infrastructure, Pioneer created a decisive strategic commitment. Follower Auto, applying backward induction, evaluates terminal payoffs ($60M vs $10M) and finds adoption vastly superior to fighting a multi-billion dollar standard war."
      },
      {
        id: "q5",
        weekId: 1,
        weekTag: "Week 1: Strategic Interdependence",
        title: "Food-Delivery Coupon Warfare & Capital Depletion",
        scenario: "FastBites and QuickFeast are the two dominant food-delivery platforms in a metropolitan hub. Offering 30% discount coupons attracts marginal diners. If both abstain, each earns $20M net. If FastBites issues coupons while QuickFeast abstains, FastBites captures 65% market share ($28M) while QuickFeast collapses to $8M. If QuickFeast discounts while FastBites abstains, QuickFeast gets $28M and FastBites gets $8M. If both issue aggressive discount coupons, their market shares remain 50-50, but each absorbs heavy promotional burn, netting only $12M.",
        question: "Why do both delivery platforms persistently burn investor capital on discount coupons despite knowing both would earn $20M with mutual price restraint?",
        options: [
          "Because municipal commercial laws legally compel restaurant apps to offer discounts to consumers.",
          "Because issuing coupons is each firm's strictly dominant strategy: whether the competitor issues coupons or not, discounting yields a higher individual payoff, trapping both in a Prisoner's Dilemma.",
          "Because coupon discount costs are fully reimbursed by the credit card payment processing networks.",
          "Because food-delivery customers are strictly brand-monopolized and never switch services based on price."
        ],
        correctIndex: 1,
        rationale: "Classic Prisoner's Dilemma: If QuickFeast doesn't discount, FastBites earns $28M by discounting vs $20M by abstaining. If QuickFeast discounts, FastBites earns $12M by discounting vs $8M by abstaining. Discounting is strictly dominant for both, producing an individually rational outcome that destroys $16M in collective industry profit."
      },
      {
        id: "q6",
        weekId: 2,
        weekTag: "Week 2: Actions vs. Strategies & Timing",
        title: "Actions vs. Strategies & Technology Launch Timing",
        scenario: "RoboLogistics is evaluating the launch timing for its autonomous delivery drone. The executive team debates whether to launch immediately in Q1 or wait until Q4 after observing a rival startup's commercial trials.",
        question: "According to the formal game theory framework, which statement correctly distinguishes between an 'action' and a 'strategy', and identifies the second-mover advantage of waiting?",
        options: [
          "An 'action' is a decision at a single node, while a 'strategy' is a complete contingent plan for every possible decision point; waiting provides informational advantages by letting the rival pay pioneering costs while RoboLogistics observes market bugs and adoption.",
          "An 'action' only applies to board games, whereas a 'strategy' only applies to Fortune 500 public corporations.",
          "Moving first is always mathematically superior because game theory proves pioneer market share can never be eroded.",
          "A strategy is a single pricing move, while an action is the entire 5-year corporate vision statement."
        ],
        correctIndex: 0,
        rationale: "In game theory, an action is a specific choice at one decision point, whereas a strategy is a complete contingent plan for every node where a player might act. Furthermore, waiting (second-mover) is advantageous when demand uncertainty and technological bugs are high, allowing the follower to learn from the pioneer's costly mistakes."
      },
      {
        id: "q7",
        weekId: 3,
        weekTag: "Week 3: Simultaneous Moves & Best Response",
        title: "Commercial Aircraft Capacity Preemption (Airbus vs. Boeing)",
        scenario: "Airbus and Boeing are setting wide-body production schedules simultaneously without observing the other's assembly rate. If both maintain Moderate Capacity (60 aircraft), each earns $8.0B profit. If one expands to High Capacity (80 aircraft) while the other stays Moderate, the aggressive builder captures $10.0B while the conservative builder suffers excess inventory ($2.0B). If both expand to High Capacity, market oversupply slashes profits to $4.0B each.",
        question: "What is the strategic nature of the High Capacity action for Airbus, and what market equilibrium will emerge if both firms maximize independent shareholder returns?",
        options: [
          "High Capacity is Airbus's strictly dominated strategy; the equilibrium is [Moderate, Moderate] ($8.0B, $8.0B).",
          "High Capacity is Airbus's strictly dominant strategy; both firms choose High Capacity, reaching the unique Nash Equilibrium [High, High] ($4.0B, $4.0B).",
          "There is no pure strategy Nash equilibrium because capacity games require continuous price randomization.",
          "Airbus will select Moderate Capacity because duopolists always cooperate tacitly in simultaneous moves."
        ],
        correctIndex: 1,
        rationale: "For Airbus: If Boeing is Moderate, High yields $10B vs $8B. If Boeing is High, High yields $4B vs $2B. High Capacity is strictly dominant regardless of Boeing's choice. By symmetry, the same holds for Boeing. Both select High Capacity, landing at the Nash equilibrium [High, High] ($4.0B, $4.0B) — demonstrating how individual rationality can cut duopoly profits in half."
      },
      {
        id: "q8",
        weekId: 3,
        weekTag: "Week 3: IESDS & Dominance Solvability",
        title: "Iterated Elimination of Strictly Dominated Strategies (IESDS)",
        scenario: "An executive strategy committee is evaluating a multi-product entry matrix against an aggressive regional rival. Before calculating complex mixed probabilities, the Chief Strategy Officer proposes using Iterated Elimination of Strictly Dominated Strategies (IESDS) to simplify the game tree.",
        question: "Which of the following represents a mathematically guaranteed property of the IESDS algorithm?",
        options: [
          "IESDS can inadvertently eliminate true Nash Equilibria if the wrong player's dominated moves are deleted first.",
          "IESDS only works on zero-sum games and is inapplicable to corporate business strategy.",
          "IESDS never eliminates any Nash Equilibrium; furthermore, if IESDS reduces the game to a single profile, that outcome is the unique, predictable Nash Equilibrium.",
          "IESDS requires both firms to legally sign an agreement disclosing their internal cost functions prior to analysis."
        ],
        correctIndex: 2,
        rationale: "A foundational theorem of game theory states that strictly dominated strategies cannot be part of any Nash Equilibrium (pure or mixed). Therefore, iterated elimination never removes any true equilibrium. When a game is dominance solvable, the surviving profile is the unique, stable Nash equilibrium."
      },
      {
        id: "q9",
        weekId: 3,
        weekTag: "Week 3: Cournot vs. Bertrand Competition",
        title: "The Bertrand Paradox in Price Competition",
        scenario: "Two tech platforms sell identical cloud storage subscriptions with constant marginal cost MC = $10/user/year. They choose prices simultaneously in an unconstrained market where price-sensitive customers switch entirely to whichever platform is even one cent cheaper.",
        question: "What does the Bertrand duopoly model predict regarding equilibrium price and profit, and how do successful executives escape this trap?",
        options: [
          "Both firms price at monopoly levels ($100/user) and split the market 50-50 without antitrust scrutiny.",
          "Prices collapse to marginal cost (P = $10), yielding zero economic profit; executives escape via differentiation, capacity limits, and switching costs.",
          "Both firms alternate pricing high and low each quarter in a guaranteed cyclic cooperative equilibrium.",
          "Price settles halfway between marginal cost and monopoly price because duopolies always share surplus evenly."
        ],
        correctIndex: 1,
        rationale: "The classic Bertrand Paradox proves that with homogeneous goods and simultaneous price competition, the unilateral incentive to undercut forces equilibrium price down to marginal cost (P* = MC = $10), wiping out all economic profit despite having only two competitors. High-performing executives escape the trap through product differentiation, capacity constraints, customer switching costs, and brand equity."
      },
      {
        id: "q10",
        weekId: 4,
        weekTag: "Week 4: Mixed Strategies & The Indifference Principle",
        title: "The Mathematical Engine of Mixed Strategy Nash Equilibrium",
        scenario: "Two competing e-commerce platforms must choose whether to launch unexpected flash sales on the weekend. Because any predictable discounting schedule is countered by competitors, both platforms randomize their promotions using mixed strategies (p* and q*).",
        question: "According to the Indifference Principle of mixed strategy Nash equilibria, what fundamental condition determines the probability p* chosen by Player 1?",
        options: [
          "Player 1 chooses p* to maximize Player 1's expected payoff directly without regard to Player 2.",
          "Player 1 chooses p* such that Player 2 is strictly indifferent between Player 2's available pure strategies.",
          "Player 1 chooses p* so that both players earn identical profits in all 4 matrix cells.",
          "Player 1 always sets p* = 0.50 regardless of the underlying payoff numbers."
        ],
        correctIndex: 1,
        rationale: "The foundational insight of mixed strategy Nash equilibria is the Indifference Principle: Player 1 randomizes with probability p* not to optimize their own payoff directly, but to calibrate the opponent's expected payoffs so that Player 2 has no unilateral incentive to favor one pure action over another. If Player 2 preferred one action, they would play it 100% of the time, destroying the equilibrium."
      },
      {
        id: "q11",
        weekId: 4,
        weekTag: "Week 4: Business Randomization & Varian's Model",
        title: "Retail Price Promotions and The Deterrence Paradox in Auditing",
        scenario: "A retail chain currently schedules 30% off discounts every first weekend of the month. The Chief Commercial Officer proposes switching to algorithmic randomized flash sales based on Varian's Model of Sales.",
        question: "Why does predictable promotional scheduling destroy operating margins, and how does randomized dynamic pricing solve this problem?",
        options: [
          "Predictable discounts cause informed shoppers to defer purchases and allow rivals to undercut 2 days early; randomized promotions price-discriminate effectively by capturing informed searchers while preserving full margins from brand-loyal convenience shoppers.",
          "Predictable discounts are illegal under federal antitrust law; randomized discounts are required by the SEC.",
          "Predictable discounts attract too many customers, which causes stores to exceed maximum fire code occupancy.",
          "Randomized pricing guarantees that all customers pay the exact average cost of production."
        ],
        correctIndex: 0,
        rationale: "Under Varian's Model of Sales, predictable discount calendars train informed consumers to never buy at full price and invite competitor preemption. Unpredictable randomized promotional timing forces convenience-seeking uninformed consumers to pay full price while still capturing price-sensitive deal hunters who invest time to monitor flash markdowns."
      },
      {
        id: "q12",
        weekId: 5,
        weekTag: "Week 5: Strategic Moves & Commitment",
        title: "Entry Deterrence & Sunk Capital Commitment (K = 1)",
        scenario: "An incumbent monopolist faces a prospective entrant. Without commitment, if entry occurs, accommodating yields duopoly profits (2, 2) while fighting a price war yields (-1, -1) to each. Since 2 > -1, the incumbent's threat to fight is non-credible, and the entrant enters. The incumbent can pay K = 1 upfront in dedicated capacity or take-or-pay supplier contracts before entry occurs, lowering marginal costs so fighting yields (0, 0 net of K=1) and accommodating yields (-1, 2). Monopoly profit with deterrence is 5 - 1 = 4.",
        question: "Why does sinking irreversible capital K = 1 successfully deter entry, and how does it change the backward induction solution?",
        options: [
          "It forces the entrant to pay double the capital cost to enter.",
          "It alters the incumbent's own future incentives: in the post-commitment subgame, fighting yields 0 which is strictly greater than accommodating (-1), making fighting credible and forcing the entrant to stay out.",
          "It creates an illegal monopoly trust that automatically shuts down competitor bank accounts.",
          "It guarantees that the market will permanently operate as a Cournot quantity competition."
        ],
        correctIndex: 1,
        rationale: "Strategic moves work by constraining one's own future options: by spending K = 1 upfront on dedicated capacity, fighting becomes the incumbent's rational best response (0 > -1). The entrant foresees credible fighting and chooses Stay Out (0 > -1), allowing the incumbent to earn net monopoly profit 5 - 1 = 4, superior to accommodating (2)."
      },
      {
        id: "q13",
        weekId: 5,
        weekTag: "Week 5: Strategic Moves & Contracting",
        title: "Most-Favored-Customer (MFC) Price Matching Clauses",
        scenario: "Two electronics retailers compete in consumer appliances. Retailer A publicly promises all consumers: 'If we ever lower our price or any competitor offers a lower price, we will refund the difference to all past buyers.'",
        question: "How does a public Most-Favored-Customer clause act as a strategic commitment device rather than just consumer friendliness?",
        options: [
          "It increases the cost of unilateral price discounting so severely that Retailer A credibly ties its own hands against initiating price cuts, softening competition across the market.",
          "It is designed solely to increase sales tax deductions at the end of the fiscal year.",
          "It legally forces the rival retailer to close down stores in the same geographic radius.",
          "It guarantees that consumer demand becomes completely price-inelastic."
        ],
        correctIndex: 0,
        rationale: "An MFC clause acts as a strategic commitment: cutting price on marginal units requires refunding all existing customers. This makes price cuts unprofitable, credibly signaling to rivals that Retailer A will not initiate price wars, which fosters tacit industry price elevation."
      },
      {
        id: "q14",
        weekId: 6,
        weekTag: "Week 6: Repeated Games & Horizon",
        title: "The Backward Induction Paradox in Finitely Repeated Games",
        scenario: "Two commercial suppliers enter a joint consortium with a legally binding, publicly known termination date in exactly 10 quarters (T = 10). Each quarter, they face a Prisoner's Dilemma between cooperative quality maintenance ($4M, $4M) and opportunistic cost-cutting ($5M, $1M). Mutual defection yields ($2M, $2M).",
        question: "According to backward induction in repeated games with a known terminal period, what equilibrium will emerge throughout the 10 quarters?",
        options: [
          "Both suppliers will cooperate peacefully until Quarter 9, and only defect in Quarter 10.",
          "Both suppliers will cooperate for all 10 quarters because long-term goodwill prevents defection.",
          "Cooperation unravels completely: both suppliers defect starting in Quarter 1 and in every single subsequent period.",
          "Suppliers will alternate cheating every other quarter in an exact Tit-for-Tat pattern."
        ],
        correctIndex: 2,
        rationale: "The Known Final Period Unraveling Principle: In round 10, there is no future tomorrow to punish cheating, so defection is strictly dominant for both. Anticipating certain defection in period 10, maintaining cooperation in period 9 cannot protect period 10, so defection becomes dominant in period 9. Backward induction cascades all the way to Round 1! Sustainable tacit cooperation requires an indefinite or infinite horizon without a known terminal date."
      },
      {
        id: "q15",
        weekId: 6,
        weekTag: "Week 6: Grim Trigger & Valuation",
        title: "Critical Discount Factor in Duopoly Pricing (δ ≥ 1/3)",
        scenario: "Consider a repeated pricing game between two duopolists interacting over an indefinite horizon with discount factor δ. Cooperating (Maintain Price) yields profit R = 4 each round. Cheating (Discount Price) yields temptation profit T = 5 in the current round, after which the rival triggers Grim Trigger retaliation, collapsing payoffs to P = 2 forever.",
        question: "What is the exact minimum discount factor δ* required to sustain high-margin cooperation under Grim Trigger, and what is its economic interpretation?",
        options: [
          "δ ≥ 0.75; firms must be almost completely patient because price wars are extremely mild.",
          "δ ≥ 1/3 ≈ 0.333; cooperation is sustainable whenever firms discount future cash flows by less than 66.7% per period, because the ongoing loss of 2 per period forever outweighs the one-period gain of 1.",
          "δ ≥ 0.50; cooperation requires exactly equal weight placed on today and tomorrow.",
          "δ ≥ 0.10; cooperation is virtually guaranteed in any market structure."
        ],
        correctIndex: 1,
        rationale: "Solving the no-deviation condition: V_C ≥ V_D <=> 4/(1 - δ) ≥ 5 + 2δ/(1 - δ) <=> 4 ≥ 5(1 - δ) + 2δ <=> 4 ≥ 5 - 3δ <=> 3δ ≥ 1 <=> δ ≥ 1/3 ≈ 0.333. General Grim Trigger formula: δ* = (T - R) / (T - P) = (5 - 4) / (5 - 2) = 1/3. Economically, as long as firms place at least 33.3% weight on next period's cash flow, the ongoing penalty (R - P = 4 - 2 = 2 per period forever) heavily deters the one-time temptation gain (T - R = 5 - 4 = 1)."
      },
      {
        id: "q16",
        weekId: 6,
        weekTag: "Week 6: Tit for Tat & Retaliation",
        title: "Exact Tit-for-Tat Calculation & The Alternating Retaliation Cycle",
        scenario: "Two competing firms operate under Axelrod's exact Tit-for-Tat enforcement strategy in a repeated pricing game with stage payoffs: Reward R = 4, Temptation T = 5, Punishment P = 2, and Sucker payoff S = 1. Suppose Player 1 initiates a unilateral price cut in period 1 against a Tit-for-Tat rival.",
        question: "What payoff stream does Player 1 receive after that unilateral defection, and what is the exact discount threshold for cooperation to be preferred?",
        options: [
          "The payoff stream is 5, 2, 2, 2... and the required threshold is δ ≥ 1/2.",
          "The payoff stream is 5, 1, 5, 1, 5, 1... because play alternates between (Discount, Maintain) and (Maintain, Discount); cooperation is preferred if and only if δ ≥ (T - R)/(R - S) = 1/3.",
          "The rival forgives immediately in round 2, giving payoffs 5, 4, 4, 4... so cooperation is impossible.",
          "Player 1 earns 5 in round 1 and 0 in all subsequent rounds."
        ],
        correctIndex: 1,
        rationale: "Exact Tit-for-Tat makes each firm copy the rival's previous move. A unilateral deviation produces alternating moves: (D, M) -> (M, D) -> (D, M)... yielding payoff stream 5, 1, 5, 1... with continuation value V_D^(TFT) = (5 + δ)/(1 - δ²). Comparing V_C = 4/(1 - δ) against V_D^(TFT) gives 4(1 + δ) ≥ 5 + δ <=> 3δ ≥ 1 <=> δ ≥ 1/3. This matches the general Tit-for-Tat threshold δ* = (T - R)/(R - S) = (5 - 4)/(4 - 1) = 1/3. Notice that without forgiveness, a single deviation locks both players into endless alternating retaliation."
      },
      {
        id: "q17",
        weekId: 6,
        weekTag: "Week 6: Asymmetric Relationships",
        title: "Asymmetric Alliances & The 'Weakest Link' Principle",
        scenario: "In an industrial supply chain partnership, an enterprise buyer (Player 1) and a specialized tier-1 component supplier (Player 2) cooperate repeatedly over time. The buyer's stage payoffs are R1 = 6, T1 = 8, P1 = 3. The supplier's stage payoffs are R2 = 5, T2 = 9, P2 = 1. Both share a common market discount factor δ.",
        question: "What are the individual cooperation thresholds for both firms, and what is the binding condition for mutual cooperation to persist?",
        options: [
          "δ1* = 0.40, δ2* = 0.50; mutual cooperation requires δ ≥ max(0.40, 0.50) = 0.50, with the supplier serving as the 'weakest link' requiring greater patience.",
          "Both firms share the exact same threshold δ* = 0.45 calculated by averaging their payoffs.",
          "Only the OEM's threshold matters because the dominant player sets the contract rules.",
          "Mutual cooperation is impossible whenever payoffs are asymmetric between supply chain partners."
        ],
        correctIndex: 0,
        rationale: "In asymmetric repeated games, each player's no-deviation condition must hold independently: δ1* = (T1 - R1)/(T1 - P1) = (8 - 6)/(8 - 3) = 2/5 = 0.40; δ2* = (T2 - R2)/(T2 - P2) = (9 - 5)/(9 - 1) = 4/8 = 0.50. Because either side can unilaterally cheat, mutual cooperation requires δ ≥ max(δ1*, δ2*) = 0.50. The supplier is the 'weakest link' because their high temptation gain (9 - 5 = 4) and severe vulnerability demand a higher discount factor to restrain opportunism."
      },
      {
        id: "q18",
        weekId: 6,
        weekTag: "Week 6: Discount Factor Decomposition",
        title: "Managerial De-escalation: Decomposing δ = p / (1 + r)",
        scenario: "An executive observes that rising central bank interest rates (r) and supply chain uncertainty (lowering continuation probability p) have driven the discount factor δ = p / (1 + r) below the critical Grim Trigger threshold δ* = 1/3, causing price discounting to spread across distributors.",
        question: "In repeated game theory, which managerial intervention successfully restores cooperation without relying on unlawful collusion or excessively harsh punishments?",
        options: [
          "Increasing the frequency of interaction and monitoring cycles (e.g. weekly audits/billing instead of quarterly), which effectively shortens the period length and drives δ per decision period closer to 1.",
          "Signing an explicit secret price-fixing agreement in violation of antitrust statutes.",
          "Raising marginal production costs so that price cuts become impossible.",
          "Suing all distributors simultaneously in commercial court."
        ],
        correctIndex: 0,
        rationale: "Economic decomposition of the discount factor: Since δ = p / (1 + r) where r and p depend on the time interval between interactions, increasing interaction frequency (e.g., from annual to daily/weekly pricing checks) compresses the interest rate per period toward zero and pushes p per period toward 1, dramatically increasing δ. Increasing interaction frequency and transparency is the most potent legitimate managerial tool to sustain tacit cooperation."
      },
      {
        id: "q19",
        weekId: 6,
        weekTag: "Week 6: Monitoring Noise & Forgiveness",
        title: "Monitoring Noise, Attribution Errors & Grim Trigger Fragility",
        scenario: "In a global shipping alliance, freight rates drop sharply during an unexpected market downturn. Carrier A's booking volume falls by 30%. Carrier A cannot observe whether the drop is caused by an exogenous macroeconomic downturn or secret spot discounting by rival Carrier B.",
        question: "Why does Grim Trigger fail catastrophically in environments with monitoring noise, and what response rule does game theory recommend?",
        options: [
          "Grim Trigger treats every drop in sales as deliberate cheating, triggering irreversible price wars over false alarms; alliances should use threshold punishment with temporary duration (forgiveness) or transparent booking clearinghouses.",
          "Grim Trigger succeeds because false alarms make competitors even more terrified of cheating.",
          "Monitoring noise has zero impact on repeated game equilibria under the Folk Theorem.",
          "Carriers should merge into a single monopoly to eliminate all pricing decisions."
        ],
        correctIndex: 0,
        rationale: "Monitoring Noise and Recovery: In real-world business, observation is noisy (unobservable secret discounts vs macroeconomic demand shocks). Under Grim Trigger, a single false alarm permanently destroys cooperation forever. Sophisticated tacit alliances deploy forgiveness conventions, limited-period retaliations (Green & Porter style), or verified audit clearinghouses to avoid ruinous accidental wars."
      },
      {
        id: "q20",
        weekId: 7,
        weekTag: "Week 7: Auctions I — Vickrey Weak Dominance",
        title: "Second-Price Sealed-Bid (Vickrey) Truthful Bidding Dominance",
        scenario: "A logistics company participates in a second-price sealed-bid auction for an exclusive port operating permit. Internal NPV analysis values the permit at exactly $100,000. The CFO considers submitting a lower bid of $80,000 to 'be cautious', or an aggressive bid of $120,000 to 'ensure winning'.",
        question: "Why does bidding the exact valuation of $100,000 weakly dominate both $80,000 and $120,000 for any possible highest rival bid r?",
        options: [
          "Bidding $100,000 never increases the payment when winning (since the winner pays the second-highest bid r), while underbidding to $80,000 risks losing profitable outcomes when 80,000 < r < 100,000, and overbidding to $120,000 risks winning at a loss when 100,000 < r < 120,000.",
          "Because bidding any amount other than your true valuation is strictly prohibited under Federal Reserve banking regulations.",
          "Because the winner of a second-price auction must pay the exact average of all submitted bids.",
          "Because underbidding guarantees that the second-highest bid will also decrease proportionally."
        ],
        correctIndex: 0,
        rationale: "In a second-price sealed-bid auction, your bid determines whether you win, but NOT what you pay. If the highest rival bid r < $100,000, bidding $100,000 wins and pays r (surplus $100,000 - r > 0); underbidding to $80,000 either pays the exact same r or causes you to lose when 80k < r < 100k! If r > $100,000, bidding $100,000 loses cleanly and pays $0; overbidding to $120,000 risks winning when 100k < r < 120k and paying r > $100,000, yielding negative surplus. Truthful bidding b = v is a weakly dominant strategy."
      },
      {
        id: "q21",
        weekId: 7,
        weekTag: "Week 7: Auctions I — First-Price Strategic Shading",
        title: "First-Price Sealed-Bid Equilibrium Shading with n Symmetric Bidders",
        scenario: "In an infrastructure procurement auction using First-Price Sealed-Bid rules, 4 symmetric, risk-neutral construction firms bid for a municipal concession. Valuations are independently and uniformly distributed between $0 and $200 million. EnerCo's private valuation is $160 million.",
        question: "What is EnerCo's Bayesian Nash Equilibrium bid, and what strategic trade-off does this bid resolve?",
        options: [
          "Bid $120 million; it maximizes expected profit by balancing the probability of winning against the profit margin conditional on winning, following the symmetric equilibrium formula b*(v) = [(n-1)/n] · v = (3/4) · $160M.",
          "Bid $160 million; bidding your exact valuation is always optimal across all auction mechanisms.",
          "Bid $80 million; risk-neutral bidders always shade their bids by 50% regardless of the number of competitors.",
          "Bid $200 million; submitting the maximum possible domain valuation guarantees winning without additional cost."
        ],
        correctIndex: 0,
        rationale: "In a first-price auction, the winner pays their own bid. Bidding the true value of $160M yields zero profit upon winning. Each firm faces a trade-off: shading lower increases margin (v - b) if they win, but reduces win probability P(win) = (b/V_max)^(n-1). For n symmetric risk-neutral bidders with uniform valuations on [0, V_max], the unique Bayesian Nash Equilibrium bidding strategy is b*(v) = [(n-1)/n] · v. For n = 4 and v = $160M: b* = (3/4) · $160M = $120 million."
      },
      {
        id: "q22",
        weekId: 7,
        weekTag: "Week 7: Auctions I — Revenue Equivalence Theorem",
        title: "Revenue Equivalence Benchmark & The Role of Risk Aversion",
        scenario: "A government treasury auctions $10 billion in debt securities. The economic advisory committee debates whether switching from a Second-Price mechanism (English/Vickrey) to a First-Price sealed-bid mechanism (Dutch/FPSB) will increase expected government revenue.",
        question: "Under the Revenue Equivalence Theorem, when do both formats yield the exact same expected revenue, and how does risk aversion change this conclusion?",
        options: [
          "Both formats yield identical expected revenue under risk neutrality, bidder symmetry, independent private values, and efficient allocation; however, if bidders are risk-averse, the First-Price auction yields strictly higher expected seller revenue.",
          "Both formats always yield identical revenue under all market conditions, including common values and risk aversion.",
          "Second-Price auctions always yield 50% more revenue than First-Price auctions because the second-highest bid is higher than shaded bids.",
          "First-Price auctions only yield revenue if there are fewer than three bidders."
        ],
        correctIndex: 0,
        rationale: "The Revenue Equivalence Theorem (Vickrey 1961) establishes that under 4 strict assumptions (risk-neutral bidders, symmetric distribution of valuations, independent private values, and allocation to the highest-valuing bidder), all four canonical auction formats generate identical expected seller revenue. However, if bidders are risk-averse, they fear losing the auction more than paying a slightly higher price, causing them to shade less aggressively. Consequently, risk aversion makes First-Price auctions generate strictly higher expected revenue for the seller than Second-Price auctions."
      },
      {
        id: "q23",
        weekId: 7,
        weekTag: "Week 7: Auctions I — Common Values & Winner's Curse",
        title: "The Winner's Curse in Offshore Resource Extraction",
        scenario: "Five energy conglomerates bid for an offshore deepwater oil drilling block. The actual quantity and market value of oil in the block is identical for all bidders ($500 million), but each firm conducts independent seismic testing, resulting in noisy estimates: s1 = $580M, s2 = $530M, s3 = $490M, s4 = $460M, s5 = $420M.",
        question: "Why does naive bidding based on unconditional estimates lead to the Winner's Curse, and how must a rational bidder adjust?",
        options: [
          "Winning reveals that the winning bidder had the highest and most optimistic estimation error among all competitors; a rational bidder must condition their bid on the hypothesis of winning and shade their bid downward to account for adverse selection.",
          "The winner's curse occurs because oil extraction equipment loses all salvage value after drilling commences.",
          "A rational bidder should always bid double their signal to scare away competitors.",
          "The winner's curse only occurs if competitors form an illegal bid-rigging cartel."
        ],
        correctIndex: 0,
        rationale: "In common-value auctions, the underlying asset has a shared true value, but private signals are noisy. If all bidders submit bids based on their unconditional estimate E[V|s_i], the bidder with the largest positive error (s1 = $580M) wins and pays a price exceeding true value ($500M), suffering immediate financial losses! A rational bidder recognizes that winning is informative: winning implies having received the highest signal among all competitors. Therefore, rational bidding requires conditioning on E[V | s_i = max_j s_j] < s_i and shading downward to avoid the Winner's Curse."
      },
      {
        id: "q24",
        weekId: 7,
        weekTag: "Week 7: Auctions I — Multi-Attribute Procurement",
        title: "Two-Dimensional Sourcing: Price vs. Quality Scoring",
        scenario: "A multinational technology conglomerate procures specialized cloud server infrastructure. The Chief Procurement Officer evaluates supplier bids using an announced evaluation formula: Total Score = 60% · Price Score + 40% · Quality/Reliability Score. A new vendor quotes an exceptionally low price that would score 100 on price, but receives a quality rating of only 55 due to lack of ISO security certifications.",
        question: "Why does modern procurement mechanism design utilize two-dimensional scoring rather than a simple lowest-price reverse auction?",
        options: [
          "Pure lowest-price reverse auctions suffer from adverse selection and contractor default, where suppliers underbid below sustainable cost and later deliver substandard quality or fail to perform; multi-attribute scoring balances cost against delivery capability.",
          "Two-dimensional scoring is designed solely to increase the total duration of the procurement cycle.",
          "Because software servers cannot be purchased using monetary currency.",
          "Because quality scores are mathematically guaranteed to decrease total corporate expenditure by 90%."
        ],
        correctIndex: 0,
        rationale: "In industrial and enterprise procurement, price is not the sole dimension of value. A low bid is valuable only if the contractor can reliably deliver the required technical capability, security standards, and uptime reliability. Pure lowest-price auctions create adverse selection, attracting financially precarious vendors who submit unviable bids and subsequently deliver defective systems or declare bankruptcy. Announced multi-attribute scoring formulas formally balance price savings against execution reliability."
      },
      {
        id: "q25",
        weekId: 7,
        weekTag: "Week 7: Auctions I — Open Formats",
        title: "English Ascending vs. Dutch Descending Clock Auctions",
        scenario: "An international art consignment house conducts two sales: Lot A is sold via an English open ascending auction, where the auctioneer raises the price continuously until only one bidder remains in the room. Lot B is sold via a Dutch open descending auction, where a clock displays a price starting very high and continuously ticks downward until a bidder hits the buzzer.",
        question: "In independent private-value settings, which sealed-bid mechanisms are strategically equivalent to the English ascending and Dutch descending auctions, respectively?",
        options: [
          "English resembles Second-Price (the winner pays the price where the second-highest bidder dropped out); Dutch is strategically equivalent to First-Price (the bidder decides when to stop the clock without observing others and pays that stopping price).",
          "English resembles First-Price; Dutch resembles Second-Price.",
          "Both open auction formats are strategically equivalent to pure lottery allocations.",
          "Neither open auction format bears any mathematical or strategic relationship to sealed-bid auctions."
        ],
        correctIndex: 0,
        rationale: "Under independent private values, in an English auction each bidder stays active until the standing price reaches their valuation. The auction terminates the moment the second-highest bidder drops out, meaning the winner pays approximately the second-highest valuation (matching Second-Price). In a Dutch auction, zero information is revealed as the clock falls. Bidders face the exact same trade-off as in First-Price: waiting longer yields a cheaper purchase price but increases the probability that a rival buzzes first (strategically equivalent to First-Price)."
      },
      {
        id: "q26",
        weekId: 7,
        weekTag: "Week 7: Auctions I — Digital Search Ads",
        title: "Digital Advertising Opportunity & Per-Click Valuation",
        scenario: "A digital marketing director calculates that each consumer click on a sponsored search ad generates HK$50 in expected profit for the company. The ad network operates a Generalized Second-Price per-click auction.",
        question: "Why is submitting a maximum bid equal to the true valuation of HK$50 per click the optimal decision, and what happens if the company bids HK$30 or HK$70?",
        options: [
          "Bidding HK$50 wins every click where the market clearing price is below HK$50 without inflating what is paid; bidding HK$30 risks losing profitable clicks clearing between HK$30 and HK$50, while bidding HK$70 risks winning clicks that clear above HK$50 at a financial loss.",
          "Bidding HK$50 forces the search engine to charge exactly HK$50 on every single impression.",
          "Bidding HK$30 is strictly superior because it guarantees an automatic 40% margin on every customer.",
          "Bidding HK$70 is always dominant because advertising impression volume always matters more than profitability."
        ],
        correctIndex: 0,
        rationale: "In a second-price digital search auction, your submitted bid determines whether your ad is shown, but your cost-per-click is set by the competitor ranked below you. Bidding your true click value of HK$50 ensures you win all clicks that yield positive return on ad spend (clearing price r < HK$50) without raising what you pay. Underbidding to HK$30 does not reduce your cost per click, but causes you to forfeit clicks clearing between HK$30 and HK$50. Overbidding to HK$70 wins clicks clearing between HK$50 and HK$70, generating a negative return on ad spend."
      },
      {
        id: "q27",
        weekId: 7,
        weekTag: "Week 7: Auctions I — Platform Proxy Bidding",
        title: "Automated Proxy Bidding Mechanics on E-Commerce Platforms",
        scenario: "On a commercial auction marketplace, a business buyer enters a maximum willingness to pay of $350 for an enterprise server. The current standing bid is $100 with a minimum bid increment of $10. A rival enters a bid of $200.",
        question: "How does the platform's automated proxy bidding agent execute this instruction, and why does this system mimic an English ascending auction?",
        options: [
          "The proxy agent immediately raises the standing bid to $210 (one increment above the rival's $200) and keeps the buyer in the lead, advancing only as rivals bid and stopping strictly at $350.",
          "The proxy agent immediately bids the full $350, forcing the buyer to pay $350 immediately regardless of competitor bids.",
          "The proxy agent splits the $350 into 35 micro-bids submitted randomly over the final ten minutes.",
          "The proxy agent cancels the bid if any rival submits an offer higher than $100."
        ],
        correctIndex: 0,
        rationale: "Platform proxy bidding operationalizes an English ascending auction without requiring continuous human attention: the bidder specifies their private valuation ceiling ($350). The system automatically places the minimum bid needed to maintain the lead (rival's bid + minimum increment = $200 + $10 = $210). If no rival exceeds $350, the bidder wins and pays only the increment above the second-highest rival maximum, preserving consumer surplus."
      },
      {
        id: "q28",
        weekId: 7,
        weekTag: "Week 7: Auctions I — Spectrum Combinatorics",
        title: "Spectrum Package Design: Complementarities vs. Substitutabilities",
        scenario: "A government communications agency auctions radio spectrum. Region A and Region B are adjacent territories where operating both yields massive network efficiencies (complementarity). In contrast, Frequency Band X and Frequency Band Y in the same city provide identical technical capacity, but holding both yields diminishing returns (substitutability).",
        question: "Why does auctioning related spectrum licenses as separate, sequential single-item auctions create severe strategic risks for telecom operators?",
        options: [
          "Sequential independent auctions create 'exposure risk' where an operator may win Region A at an aggressive price but lose Region B, leaving them with an incomplete, stranded network; package or combinatorial mechanisms allow bidding on bundles directly.",
          "Sequential auctions are legally prohibited under the United Nations outer space treaty.",
          "Sequential auctions guarantee that spectrum prices will collapse to zero in all regions.",
          "Complementary frequency bands automatically cause electromagnetic interference if owned by the same company."
        ],
        correctIndex: 0,
        rationale: "When items exhibit strong complementarities (Region A + Region B together are worth more than the sum of separate values), sequential single-item auctions expose bidders to 'exposure risk'—winning the first item at an aggressive price only to be outbid on the second, resulting in stranded capital. Effective spectrum auction design requires package or combinatorial bidding rules so bidders can condition bids on winning viable bundles."
      },
      {
        id: "q29",
        weekId: 8,
        weekTag: "Week 8: Mechanism Design — Collusion & Cartels",
        title: "Cartel Breakdown: Open Ascending vs. Sealed-Bid First-Price",
        scenario: "A cartel of three engineering contractors secretly agrees to coordinate bids for a municipal highway tunnel contract worth $60 million. Under their internal agreement, Contractor A is designated to win at an agreed bid of $20 million, while Contractors B and C agree to submit complementary bids above $20 million.",
        question: "Why is this bidding cartel highly stable in an open ascending English auction, but susceptible to defection and collapse in a First-Price Sealed-Bid (FPSB) auction?",
        options: [
          "In an open ascending auction, any cheating is visible immediately in real time, enabling Contractor A to punish the cheater on the spot; in a sealed-bid auction, bids are confidential until opened, giving Contractors B and C an irresistible incentive to secretly submit $20.1 million and steal the entire contract.",
          "Open ascending auctions are legally monitored by antitrust regulators, whereas sealed-bid auctions allow secret price fixing.",
          "Sealed-bid auctions mathematically require all contractors to submit the exact same price, preventing any differences in bids.",
          "Contractor A possesses a legal monopoly that prevents any rival from submitting a bid in open ascending auctions."
        ],
        correctIndex: 0,
        rationale: "In an open ascending auction, monitoring is perfect and instantaneous. If a cartel partner attempts to defect, the designated winner sees the bid rise in real time and can immediately retaliate by bidding up to valuation, destroying the defector's surplus. In contrast, First-Price Sealed-Bid (FPSB) auctions hide bids in sealed envelopes until the deadline. A cartel member faces overwhelming temptation to deviate: by bidding slightly above the cartel target, they steal the entire asset, and other members cannot retroactively alter their bids. Anticipating this temptation, cartel members defect preemptively, causing the cartel to collapse."
      },
      {
        id: "q30",
        weekId: 8,
        weekTag: "Week 8: Mechanism Design — Optimal Reserve Prices",
        title: "Myerson Optimal Reserve Price Derivation",
        scenario: "An enterprise hardware company auctions decommissioned high-performance computing clusters. Buyer private valuations are uniformly distributed between $0 and $100,000, and the company's internal residual scrap value for keeping an unsold cluster is $0.",
        question: "According to Myerson's optimal auction theory, what reserve price (r*) should the seller establish to maximize expected revenue, and why should it be strictly positive despite the risk of leaving units unsold?",
        options: [
          "Establish a reserve price of $50,000; setting r* = V_max / 2 excludes low-paying buyers to extract higher surplus from high-valuing buyers, where the revenue uplift on successful sales outweighs the probability of non-sale.",
          "Establish a reserve price of $0; any positive reserve price reduces the probability of sale and is strictly irrational when the seller values the item at $0.",
          "Establish a reserve price of $100,000; the seller should only transact if a buyer pays the maximum conceivable valuation.",
          "The optimal reserve price must equal $100,000 divided by the number of bidders in the room."
        ],
        correctIndex: 0,
        rationale: "Under Myerson's optimal auction design with risk-neutral buyers whose valuations are distributed uniformly on [0, V_max] and seller cost v_0 = 0, the seller's expected revenue is E[R(r)] = r · (1 - r/V_max). The first-order condition dE[R]/dr = 1 - 2r/V_max = 0 yields r* = V_max / 2 = $50,000. Even though setting a reserve price creates a positive probability of failing to sell, the higher clearing price extracted on sold units strictly maximizes the seller's expected profit."
      },
      {
        id: "q31",
        weekId: 8,
        weekTag: "Week 8: Mechanism Design — Search Ad Auctions (GSP)",
        title: "Why Truthful Bidding Fails in Generalized Second Price (GSP)",
        scenario: "In an online search advertising market, two sponsored positions are auctioned via Generalized Second Price (GSP). Position 1 generates 200 clicks/hour and Position 2 generates 120 clicks/hour. Advertiser A values clicks at $10, Advertiser B bids $8, and Advertiser C bids $4. If A bids truthfully ($10), A wins Position 1 and pays B's bid ($8/click), earning (200) · ($10 - $8) = $400/hour.",
        question: "What happens if Advertiser A strategically shades its bid down to $7 per click (below B's $8 bid), and what does this prove about GSP auctions?",
        options: [
          "Advertiser A drops to Position 2 and pays C's bid ($4/click), earning (120) · ($10 - $4) = $720/hour; this proves that truthful bidding (b = v) is NOT a dominant strategy in GSP multi-slot auctions.",
          "Advertiser A is completely disqualified from the advertising network for submitting a bid below its valuation.",
          "Advertiser A's hourly profit drops to zero because Position 2 never converts search traffic into sales.",
          "Advertiser A pays $7 per click for Position 1, proving that GSP is identical to a first-price auction."
        ],
        correctIndex: 0,
        rationale: "In single-item Vickrey auctions, bidding your exact valuation is weakly dominant. But in Generalized Second Price (GSP) position auctions, slots have varying click volumes. When the price gap between Position 1 and Position 2 is large, an advertiser can earn substantially higher total profit by conceding the top position and capturing Position 2 at a deeply discounted price ($720/hr vs. $400/hr). Because bidders have profitable unilateral deviations away from truthful bidding, truthful revelation is not a dominant strategy in GSP."
      },
      {
        id: "q32",
        weekId: 8,
        weekTag: "Week 8: Mechanism Design — Common Values & Linkage",
        title: "The Milgrom-Weber Linkage Principle & The Winner's Curse",
        scenario: "A government energy bureau auctions deepwater oil exploration leases. The total volume of oil is identical for all bidders (a common value), but each oil company conducts separate geological seismic tests, obtaining imperfect private signals with measurement noise.",
        question: "Why does an open ascending (English) auction format yield higher expected revenue for the government than a sealed-bid auction in this common-value environment?",
        options: [
          "In an open ascending auction, observing rivals drop out provides credible public information about their signals, mitigating the Winner's Curse and allowing remaining bidders to bid more aggressively with reduced adverse selection.",
          "Open ascending auctions force all oil companies to merge into a single entity before submitting bids.",
          "Sealed-bid auctions legally allow bidders to withdraw their bids after inspecting competitors' test results.",
          "Because the law of large numbers guarantees that oil reserves increase in value whenever an auction is held in person."
        ],
        correctIndex: 0,
        rationale: "Under the Milgrom-Weber Linkage Principle, in common-value auctions with affiliated private signals, open formats dynamically reveal information about rivals' signals through their dropout prices. When bidders see respected competitors remaining active, they update their posterior belief about the asset's true value upward, reducing the fear of the Winner's Curse. Because bidders need not shade as severely for adverse selection, open ascending auctions systematically generate higher expected revenue for the seller than sealed-bid formats."
      },
      {
        id: "q33",
        weekId: 8,
        weekTag: "Week 8: Mechanism Design — Spectrum & Exposure Risk",
        title: "Combinatorial Complements & Simultaneous Multi-Round Ascending (SMRA)",
        scenario: "A telecommunications regulator plans to auction 5G spectrum licenses for Metropolis North and Metropolis South. Operating both regions together creates seamless nationwide coverage worth $500 million to Telecom Alpha, but winning only one region yields isolated infrastructure worth only $150 million.",
        question: "Why do sequential independent auctions create severe 'exposure risk' for Telecom Alpha, and how does the Simultaneous Multi-Round Ascending (SMRA) design solve this problem?",
        options: [
          "Sequential auctions risk an operator winning Metropolis North at a high price only to be outbid on Metropolis South, leaving it with stranded capital; SMRA auctions all licenses in parallel across multiple rounds, allowing operators to back out or adjust package bids as prices evolve.",
          "Sequential auctions prevent telecommunication towers from transmitting electromagnetic waves across city borders.",
          "SMRA guarantees that every participating carrier wins an identical spectrum band at zero cost.",
          "Exposure risk refers to weather-related physical antenna damage during the auction proceedings."
        ],
        correctIndex: 0,
        rationale: "When goods exhibit strong complementarities (super-additivity), auctioning them sequentially exposes bidders to 'exposure risk'—committing high capital to win the first piece without knowing whether they can secure the complementary piece at an affordable price. The Simultaneous Multi-Round Ascending (SMRA) auction, pioneered by Milgrom, Wilson, and McAfee for the FCC, solves this by keeping all regional licenses open for bidding simultaneously round-by-round, supported by activity rules that allow carriers to assemble contiguous regional packages without getting trapped."
      },
      {
        id: "q34",
        weekId: 9,
        weekTag: "Week 9: Bargaining — Nash Bargaining Solution",
        title: "Disagreement Points and Surplus Division",
        scenario: "Two technology companies can generate $100M of economic surplus if they agree to form a joint venture (F = $100M). If negotiations collapse, Company 1 can deploy its team on an internal project worth $20M (d₁ = $20M), while Company 2 has a fallback project worth $10M (d₂ = $10M).",
        question: "Assuming both companies possess equal bargaining power (α = 0.5), what is the equilibrium surplus division under the symmetric Nash Bargaining Solution, and what happens if Company 1 improves its fallback project value to $30M?",
        options: [
          "Originally, Company 1 gets $55M and Company 2 gets $45M; when d₁ increases to $30M, Company 1 gets $60M and Company 2 gets $40M, transferring $5M directly from Company 2 to Company 1.",
          "Both companies always split the $100M total surplus 50-50 ($50M each) because outside options are irrelevant once talks commence.",
          "Company 1 gets $20M and Company 2 gets $10M, with the remaining $70M forfeited as legal fees.",
          "Company 1 gets $70M and Company 2 gets $30M because Company 1 has twice the fallback payoff of Company 2."
        ],
        correctIndex: 0,
        rationale: "The symmetric Nash Bargaining Solution guarantees each party their disagreement payoff (d_i) and divides the net surplus [F - (d₁ + d₂)] equally 50-50. Initially, net surplus is $100M - ($20M + $10M) = $70M ($35M each), giving Company 1 $20M + $35M = $55M and Company 2 $10M + $35M = $45M. When Company 1 improves its BATNA to d₁ = $30M, net surplus becomes $100M - ($30M + $10M) = $60M ($30M each). Company 1 now gets $30M + $30M = $60M, and Company 2 gets $10M + $30M = $40M. Improving your outside option transfers value dollar-for-dollar from your counterpart's baseline while preserving your equal share of the remaining net gains."
      },
      {
        id: "q35",
        weekId: 9,
        weekTag: "Week 9: Bargaining — Finite Alternating Offers",
        title: "Two-Round Bargaining & Backward Induction",
        scenario: "A seller and a buyer negotiate over a $100M cooperative surplus across at most two rounds with a per-round discount factor of δ = 0.80. In Round 1, Player 1 (seller) proposes a division. If Player 2 (buyer) rejects, Player 2 makes a final take-it-or-leave-it proposal in Round 2. If rejected in Round 2, both receive $0.",
        question: "Using backward induction, what proposal will Player 1 make in Round 1, will Player 2 accept, and what are the resulting payoffs?",
        options: [
          "Player 1 offers Player 2 $80M and keeps $20M in Round 1; Player 2 accepts immediately because $80M today matches the present value of waiting for Round 2 ($100M × 0.80).",
          "Player 1 offers Player 2 $0 and keeps $100M; Player 2 accepts because any positive amount is better than zero.",
          "Player 1 offers $50M and keeps $50M, but Player 2 rejects to capture the entire pie in Round 2.",
          "Negotiations always break down in Round 1 and reach Round 2, where both receive $0 due to discounting."
        ],
        correctIndex: 0,
        rationale: "We solve by backward induction: In Round 2 (the terminal round), Player 2 holds all proposal power and would demand the full $100M, leaving Player 1 with $0. From the perspective of Round 1, that Round 2 payoff of $100M is worth δ × $100M = 0.80 × $100M = $80M to Player 2. Therefore, in Round 1, Player 1 must offer Player 2 at least $80M to induce acceptance. Player 1 keeps the remaining $100M - $80M = $20M. In subgame perfect equilibrium, Player 2 accepts immediately in Round 1 without delay."
      },
      {
        id: "q36",
        weekId: 9,
        weekTag: "Week 9: Bargaining — Rubinstein Infinite Horizon",
        title: "Asymmetric Patience & Cash Runway Leverage",
        scenario: "A fintech startup with only 3 months of cash runway (discount factor δ₁ = 0.50) negotiates a strategic equity partnership generating $100M of joint economic value with a well-capitalized commercial bank (discount factor δ₂ = 0.95). Negotiations follow infinite-horizon alternating offers, with the startup making the first offer.",
        question: "Under the unique stationary subgame perfect equilibrium formula x₁* = (1 - δ₂) / (1 - δ₁ · δ₂), what share does the startup capture, and what is the strategic lesson?",
        options: [
          "The startup captures approximately 9.52% ($9.52M), while the bank captures 90.48% ($90.48M); extreme impatience severely erodes bargaining power because the cost of delayed counteroffers is asymmetric.",
          "The startup captures 50% ($50M) and the bank captures 50% ($50M) because the first proposer always neutralizes impatience.",
          "The startup captures 95% ($95M) because making the first proposal guarantees capturing the counterpart's discount factor.",
          "Negotiations continue forever with neither party ever reaching an agreement."
        ],
        correctIndex: 0,
        rationale: "Under Rubinstein's infinite-horizon alternating offers model, the first proposer's equilibrium share is x₁* = (1 - δ₂) / (1 - δ₁ · δ₂). Substituting δ₁ = 0.50 and δ₂ = 0.95 gives: x₁* = (1 - 0.95) / [1 - (0.50 × 0.95)] = 0.05 / (1 - 0.475) = 0.05 / 0.525 ≈ 0.0952 (9.52%). Despite having the first-mover advantage, the startup's tight cash runway makes delay far more painful for the startup than for the bank. The bank can credibly reject low offers knowing the startup cannot endure extended talks, extracting over 90% of the joint surplus."
      },
      {
        id: "q37",
        weekId: 9,
        weekTag: "Week 9: Bargaining — Frictionless Limit & First-Mover Advantage",
        title: "Rubinstein Convergence to the Nash 50-50 Split",
        scenario: "In an alternating-offers bargaining game where both players share identical discount factors (δ₁ = δ₂ = δ), the first proposer's equilibrium share is x₁* = 1 / (1 + δ) and the responder's share is x₂* = δ / (1 + δ).",
        question: "What happens to the first-mover advantage and the surplus division as the time delay between successive offer rounds shrinks to zero (δ → 1)?",
        options: [
          "The first-mover advantage vanishes and both players' shares converge exactly to 50-50 (x₁* → 0.5, x₂* → 0.5), proving that Nash's axiomatic 50-50 division is the non-cooperative limit of frictionless bargaining.",
          "The first proposer captures 100% of the surplus because infinite offers eliminate the responder's counteroffer capability.",
          "Both players receive zero because frictionless bargaining triggers an infinite loop of instantaneous rejections.",
          "The responder captures 100% of the surplus because late movers always dominate early movers in dynamic games."
        ],
        correctIndex: 0,
        rationale: "For any δ < 1, the first proposer enjoys a structural advantage: x₁* = 1 / (1 + δ) > δ / (1 + δ) = x₂*. For example, when δ = 0.8, x₁* = 55.6% and x₂* = 44.4%. However, as the interval between rounds becomes infinitesimally small, δ approaches 1: lim_{δ→1} 1 / (1 + δ) = 1/2 = 50%, and lim_{δ→1} δ / (1 + δ) = 1/2 = 50%. Ariel Rubinstein's 1982 theorem micro-founded Nash's 1950 axiomatic 50-50 split by demonstrating that it is the precise subgame perfect equilibrium of an infinite-horizon game with frictionless alternating offers."
      },
      {
        id: "q38",
        weekId: 9,
        weekTag: "Week 9: Bargaining — Package Deals & Deal Structuring",
        title: "Expanding the Pie: Single-Issue vs Multi-Attribute Bundling",
        scenario: "An enterprise SaaS vendor and a prospective retail client are deadlocked over subscription price. The vendor's reservation price is $40k/yr and the client's budget ceiling is $35k/yr, creating a negative surplus (RP_S > RP_B) and an empty Zone of Possible Agreement (ZOPA). However, the client values 24/7 dedicated engineering support at $15k/yr (which costs the vendor only $3k/yr to provide), and the vendor values an upfront 3-year commitment at $12k/yr (which costs the client only $2k/yr in liquidity).",
        question: "How does bundling these non-price deal terms transform the negotiation?",
        options: [
          "It expands the total cooperative surplus by trading asymmetric valuations (giving high-value, low-cost concessions to each side), creating a positive ZOPA where a mutually beneficial agreement exists.",
          "It violates antitrust laws by forcing multiple commercial products into a single contract.",
          "It guarantees that both parties will lose money because multi-issue contracts increase administrative complexity.",
          "It forces the client to pay the vendor's original $40k/yr price without receiving any additional value."
        ],
        correctIndex: 0,
        rationale: "Bargaining over price alone treats the surplus pie as fixed, locking parties in zero-sum battles where agreement is impossible when reservation prices do not overlap. By introducing multi-attribute terms where the parties' relative valuations differ—trading dedicated support (valued at $15k by client, costing $3k to vendor = +$12k net value) and a 3-year commitment (valued at $12k by vendor, costing $2k to client = +$10k net value)—the total pie expands by $22k. This converts a previously negative ZOPA into a strongly positive surplus region where both parties gain substantially."
      },
      {
        id: "q39",
        weekId: 10,
        weekTag: "Week 10: Asymmetric Info — Market Unraveling",
        title: "The Used Smartphone Market & Adverse Selection Exit",
        scenario: "In an unverified secondary smartphone market, 50% of devices are High Quality (worth HK$10,000 to buyers) and 50% are Low Quality 'lemons' (worth HK$2,000 to buyers). Buyers cannot tell quality prior to purchase. High-quality sellers will not part with their phones for less than HK$7,500, whereas low-quality sellers accept any offer above HK$1,500.",
        question: "If buyers initially calculate expected value at HK$6,000 and offer HK$6,000, what happens to market participation and the final equilibrium price?",
        options: [
          "High-quality sellers exit the market because HK$6,000 is below their HK$7,500 reservation price; rational buyers recognize only lemons remain and revise their willingness to pay down to HK$2,000.",
          "Half of all high-quality sellers and half of all low-quality sellers continue trading peacefully at HK$6,000 forever.",
          "Low-quality sellers exit the market first because they earn insufficient profit margin at HK$6,000.",
          "Buyers raise their offer to HK$10,000 so that every seller is guaranteed a positive surplus."
        ],
        correctIndex: 0,
        rationale: "Price affects participation, and participation alters the underlying pool quality. At an offer of HK$6,000 (the 50–50 expected value), high-quality sellers walk away (HK$6,000 < HK$7,500). Only low-quality sellers remain willing to sell. Rational buyers anticipate this exit, update their belief to 100% lemons, and drop their price ceiling to HK$2,000. Treating the initial 50–50 expected quality as fixed after sellers exit is a classic analytical fallacy."
      },
      {
        id: "q40",
        weekId: 10,
        weekTag: "Week 10: Asymmetric Info — Diagnosis Timing",
        title: "Distinguishing Adverse Selection from Moral Hazard",
        scenario: "A commercial bank experiences surging loan defaults across its small-business portfolio. The Chief Risk Officer investigates two suspected drivers: (1) high-risk borrowers disproportionately applied for the bank's low-documentation loan product, and (2) some formerly prudent borrowers diverted cash into speculative crypto trading immediately after receiving the funds.",
        question: "How should the bank classify these two distinct informational problems, and which remedy matches each?",
        options: [
          "Driver 1 is Adverse Selection (hidden type before the loan is signed -> remedy via screening menus or collateral); Driver 2 is Moral Hazard (hidden action after the loan is funded -> remedy via covenant monitoring or staged disbursements).",
          "Both drivers are identical forms of Moral Hazard because both involve borrowers losing bank money.",
          "Driver 1 is Moral Hazard because applying for a loan is an action; Driver 2 is Adverse Selection because trading crypto reveals a fixed personality trait.",
          "Neither problem involves asymmetric information as long as interest rates are public."
        ],
        correctIndex: 0,
        rationale: "Always classify asymmetric information by timing relative to the agreement. Hidden type or quality BEFORE contracting (risky borrowers selecting into an unsecured loan) is Adverse Selection, addressed via screening, signalling, or certification. Hidden action or reckless behavior AFTER contracting (diverting funds post-disbursement) is Moral Hazard, addressed via input monitoring, covenants, output incentives, or risk sharing."
      },
      {
        id: "q41",
        weekId: 10,
        weekTag: "Week 10: Asymmetric Info — Separating Signalling",
        title: "When Is a Quality Signal Truly Credible?",
        scenario: "A smartphone manufacturer wants to convince skeptical consumers that its new flagship model has a low 5% hardware failure rate (worth HK$6,000) rather than the legacy 40% failure rate of inferior rivals (worth HK$2,500). Management considers either spending HK$3M on celebrity billboards or offering a binding HK$4,000 free replacement warranty.",
        question: "Which conditions define a separating equilibrium where signal s credibly distinguishes High types (H) from Low types (L) over no-signal (n)?",
        options: [
          "Both incentive constraints must hold: U_H(s) ≥ U_H(n) so the High type adopts the signal, AND U_L(n) ≥ U_L(s) so the Low type finds imitating the signal strictly unprofitable.",
          "Any expensive action—including generic advertising—automatically proves high quality even if low-quality firms can afford the exact same expenditure.",
          "Only U_H(s) ≥ U_H(n) matters; whether a Low type wants to copy the signal does not affect market beliefs.",
          "Low types must strictly prefer the signal (U_L(s) > U_L(n)) so that everyone pools on the same warranty."
        ],
        correctIndex: 0,
        rationale: "If both High and Low types adopt the same action (like generic advertising that costs the same regardless of defect rate), the outcome is a Pooling Equilibrium that reveals zero information. Separation requires differential costs: the replacement warranty costs the High type only 0.05 × HK$4,000 = HK$200 per unit (preserving profit, U_H(s) ≥ U_H(n)), while costing the Low type 0.40 × HK$4,000 = HK$1,600 per unit, making imitation unprofitable (U_L(n) ≥ U_L(s))."
      },
      {
        id: "q42",
        weekId: 10,
        weekTag: "Week 10: Asymmetric Info — Screening Menus & Confounders",
        title: "Loan Contract Menus & Asset-Poor Exclusion",
        scenario: "To screen unseen borrower risk, a lender designs a two-option menu: Contract A offers a low 4% interest rate but requires 80% pledged physical collateral; Contract B charges a higher 11% interest rate with only 10% collateral required. Safe founders have a low default probability and keep their collateral, whereas risky founders face high default probability and fear losing pledged assets.",
        question: "What strategic risk must the lender audit when deploying high-collateral screening menus?",
        options: [
          "High collateral requirements can unintentionally exclude creditworthy borrowers who lack pledgeable personal wealth ('asset-poor good borrowers'), distorting participation even when they have strong projects.",
          "Safe borrowers will always pick the 11% interest rate contract simply to avoid paperwork.",
          "Collateral menus eliminate all moral hazard automatically after the loan is funded.",
          "Lenders earn higher profit whenever borrowers default and forfeit low-value collateral."
        ],
        correctIndex: 0,
        rationale: "Under Screening, the uninformed lender designs Contract A (low rate, high collateral) and Contract B (high rate, low collateral) so types self-select cleanly if U_safe(A) ≥ U_safe(B) and U_risky(B) ≥ U_risky(A). However, a critical unintended consequence arises when liquidity or wealth constraints bind: genuinely safe, high-potential entrepreneurs without substantial existing assets fail the collateral threshold and are excluded or forced into expensive contracts."
      },
      {
        id: "q43",
        weekId: 10,
        weekTag: "Week 10: Asymmetric Info — Unintended Consequences",
        title: "Why Remedies Create Secondary Distortions",
        scenario: "An electronics retailer introduces an unconditional '2-Year No-Questions-Asked Free Replacement Guarantee' to solve buyer distrust over hidden manufacturing defects. Product sales surge, yet warranty claim rates spike unexpectedly—especially for cracked displays and liquid spills—far exceeding factory engineering defect logs.",
        question: "What classic mechanism-design dynamic explains this claim surge, and how should management redesign the policy?",
        options: [
          "The generous warranty solved ex-ante Adverse Selection but triggered ex-post Buyer Moral Hazard (consumer carelessness and claim abuse); management should add physical-abuse exclusions or modest co-pays/deductibles.",
          "Buyers became smarter about factory failure rates after purchasing the phone.",
          "Offering a warranty causes manufacturing tolerances on the assembly line to degrade mechanically.",
          "The warranty created a pooling equilibrium because competitors reduced their interest rates."
        ],
        correctIndex: 0,
        rationale: "Information remedies change incentives both before and after contracting. While an unconditional replacement guarantee credibly signals factory quality (curing Adverse Selection), shifting 100% of breakage cost onto the manufacturer eliminates the customer's incentive to buy a protective case or handle the device carefully (Ex-Post Buyer Moral Hazard). Smart contracts preserve separating power over genuine manufacturing defects while using exclusions or modest deductibles to restore buyer care."
      },
      {
        id: "q44",
        weekId: 11,
        weekTag: "Week 11: Course Synthesis — Commitment & Credibility",
        title: "Distinguishing Cheap Talk From Credible Deterrence",
        scenario: "An incumbent logistics carrier announces on national television that it will slash freight rates by 50% forever if any rival opens a competing hub. However, the incumbent holds flexible short-term truck leases, carries no dedicated excess sorting capacity, and loses far more profit from a price war than from sharing the corridor.",
        question: "Combining sequential backward induction and strategic moves, how should a rational challenger evaluate this announcement?",
        options: [
          "Discount the announcement as non-credible cheap talk and enter—because once entry is sunk, a profit-maximizing incumbent prefers accommodation over fighting unless prior irreversible capital commitments changed post-entry payoffs.",
          "Stay out automatically, because public CEO promises are legally enforceable subgame contracts.",
          "Switch immediately to a First-Price Sealed-Bid shading rule to undercut the incumbent's truck leases.",
          "Assume the incumbent will randomize 50-50 between fighting and accommodating."
        ],
        correctIndex: 0,
        rationale: "Sequential backward induction strips away empty threats: at the post-entry subgame node, only marginal future payoffs govern choice. Without a prior, observable, costly-to-reverse commitment (K) that turns aggressive defense into the incumbent's best response, verbal bluster cannot deter a rational entrant."
      },
      {
        id: "q45",
        weekId: 11,
        weekTag: "Week 11: Course Synthesis — Repeated Play & Noisy Signals",
        title: "Calibrating Punishment Under Imperfect Monitoring",
        scenario: "Two regional cloud storage vendors compete monthly over an indefinite horizon with high discount factors (δ = 0.88). Custom enterprise discounting is hidden behind private rebates, so sudden customer churn might mean a rival secretly cheated—or might simply reflect random enterprise budget cycles.",
        question: "Which cooperative enforcement rule best preserves long-term industry profits in this noisy environment?",
        options: [
          "Use bounded temporary punishment paired with calibrated forgiveness (e.g., matching one-period retaliation before resetting), rather than permanent Grim Trigger—because accidental shocks would otherwise trigger irreversible value destruction.",
          "Deploy an unforgiving Grim Trigger rule that permanently collapses prices on the first dip in quarterly sales.",
          "Establish a strict 12-month termination clause on market cooperation so both firms know the exact final period.",
          "Guarantee below-cost pricing in Period 1 to eliminate all future discount factor requirements."
        ],
        correctIndex: 0,
        rationale: "While Grim Trigger achieves the lowest deterministic defection threshold, noisy monitoring introduces false triggers. Bounded retaliation or Win-Stay, Lose-Shift recovery preserves deterrence against sustained cheating while preventing random external shocks from trapping both firms in eternal Bertrand ruin."
      },
      {
        id: "q46",
        weekId: 11,
        weekTag: "Week 11: Course Synthesis — Auctions & Collusion Defense",
        title: "Matching Auction Architecture to Bidders' Primary Threat",
        scenario: "A municipal treasury must auction commercial broadband licenses across two distinct assets: Asset X has well-understood private local cash flows, yet the few qualified bidders hold regular trade-association dinners and risk forming a cartel. Asset Y carries high shared geological/demand uncertainty where bidders fear overpaying above rival estimates.",
        question: "How should the auction designer select rules across Asset X and Asset Y?",
        options: [
          "Use a sealed First-Price format (with an optimal reserve price) for Asset X to maximize secret cartel defection incentives, and an open ascending English format for Asset Y so transparent dropout prices reveal valuation signals and reduce the Winner's Curse.",
          "Use an open ascending English auction for Asset X to stop cartels, and a sealed First-Price auction for Asset Y to eliminate the Winner's Curse.",
          "Eliminate reserve prices entirely on both assets, since lower reserves always guarantee higher auction proceeds.",
          "Force all bidders to bid identically at their maximum naive signal under generalized second price rules."
        ],
        correctIndex: 0,
        rationale: "Under private values, open ascending auctions help cartels police defectors in real time, whereas sealed First-Price auctions make secret undercutting profitable and shatter bidding rings. Under common-value uncertainty, open English formats provide information linkage across bidders, mitigating Winner's Curse shading and raising expected seller proceeds."
      },
      {
        id: "q47",
        weekId: 11,
        weekTag: "Week 11: Course Synthesis — Bargaining Power & Signalling",
        title: "Negotiating Exit Value Under Impatience & Quality Skepticism",
        scenario: "A hardware-enabled robotics startup has 4 months of cash remaining and enters bilateral M&A talks with an unhurried industrial conglomerate. Worse, the buyer doubts whether the startup's motor assemblies truly maintain a 2% failure rate versus an industry average of 20%, fearing hidden pre-acquisition lemons.",
        question: "Which integrated negotiating and contracting package addresses both asymmetric patience and hidden-quality discounting?",
        options: [
          "Raise outside alternatives (BATNA) and cash runway first to avoid conceding >85% of net surplus under Rubinstein impatience, then signal motor reliability via a verifiable holdback escrow warranty backed by independent testing rather than uninformative price cuts.",
          "Accept the buyer's opening 50-50 split of gross revenue without disclosing outside financing options.",
          "Spend remaining cash on brand billboards to prove low failure rates, since high ad expenditure always guarantees separating equilibrium.",
          "Sign an unconditional warranty covering physical customer abuse alongside no-audit milestone payments."
        ],
        correctIndex: 0,
        rationale: "Combining Rubinstein bargaining and costly signalling: severe cash burn lowers δ_1 and surrenders almost all bilateral surplus to the patient buyer—raising BATNA/runway restores leverage. On quality distrust, only an incentive-compatible mechanism that costs 10x less for a 2%-defect firm than a 20%-defect firm prevents a lemons valuation discount."
      },
      {
        id: "q48",
        weekId: 11,
        weekTag: "Week 11: Course Synthesis — Second-Order Incentive Audits",
        title: "Auditing Unintended Consequences Across Contracts",
        scenario: "A FinTech lender solves hidden pre-loan borrower risk by demanding 90% personal real-estate collateral for low-interest loans, while incentivizing loan officers exclusively on weekly loan origination counts without tracking 24-month default rates.",
        question: "What two unintended secondary distortions predictably emerge from this combined design?",
        options: [
          "Heavy collateral screening unintentionally excludes creditworthy but asset-poor founders from financing (participation distortion), while narrow origination bonuses trigger moral-hazard metric gaming—pushing loan officers to approve fragile volume while neglecting unmeasured credit quality.",
          "Safe wealthy borrowers switch to high-interest unsecured loans, and loan officers begin rejecting all applicants.",
          "Collateral requirements convert the lending desk into a mixed-strategy Inspection Game with 50-50 approval weights.",
          "Zero credit losses occur forever because collateral and volume bonuses fully eliminate both adverse selection and moral hazard."
        ],
        correctIndex: 0,
        rationale: "Completing the second-order check across contracts reveals two classic unintended effects: binding wealth constraints lock out profitable asset-poor safe borrowers during screening, and rewarding an easy-to-count output metric (loan volume) induces agent moral hazard that erodes unmeasured long-run portfolio solvency."
      }
    ];

    // --- Strategic Competencies Checklist ---
    const STRATEGIC_COMPETENCIES = [
      { id: "comp_1", label: "Identify strictly dominant & dominated strategies in 2x2 business matrices", category: "Simultaneous Foundations" },
      { id: "comp_2", label: "Map extensive-form game trees & solve terminal nodes via backward induction", category: "Sequential Logic" },
      { id: "comp_3", label: "Diagnose Prisoner's Dilemma price-war traps and engineer de-escalation mechanisms", category: "Competitive Dynamics" },
      { id: "comp_4", label: "Differentiate non-credible cheap talk from irreversible capital commitments", category: "Credibility & Sunk Costs" },
      { id: "comp_5", label: "Evaluate first-mover preemption vs. fast-follower second-mover timing advantages", category: "Strategic Timing" },
      { id: "comp_6", label: "Distinguish an isolated 'action' from a complete contingent 'strategy'", category: "Extensive Form Fundamentals" },
      { id: "comp_7", label: "Analyze technology capex & coupon warfare via strategic interdependence", category: "Capital Allocation" },
      { id: "comp_8", label: "Assess repeated interaction mechanisms, monitoring, and cartel discipline", category: "Cooperation & Enforcement" },
      { id: "comp_9", label: "Calculate Mixed Strategy Nash Equilibria using the Indifference Principle (p*, q*)", category: "Algorithmic & Mixed Games" },
      { id: "comp_10", label: "Deploy algorithmic dynamic randomization to protect promotional and cybersecurity margins", category: "Managerial Randomization" },
      { id: "comp_11", label: "Structure credible commitments & irreversible capacity devices (K = 1, MFC clauses)", category: "Strategic Commitment (W5)" },
      { id: "comp_12", label: "Derive Grim Trigger discount factor thresholds δ* = (T - R)/(T - P) = 1/3 for duopoly pricing", category: "Repeated Games (W6)" },
      { id: "comp_13", label: "Calculate Tit-for-Tat alternating retaliation cycles and no-deviation conditions", category: "Dynamic Enforcement (W6)" },
      { id: "comp_14", label: "Solve asymmetric partnership thresholds δ ≥ max(δ₁*, δ₂*) and weakest-link risks", category: "Alliances & Asymmetry (W6)" },
      { id: "comp_15", label: "Decompose discount factors δ = p/(1+r) and leverage interaction frequency to stabilize cartels", category: "Executive Levers (W6)" },
      { id: "comp_16", label: "Design forgiveness conventions to prevent permanent price wars under noisy monitoring", category: "Monitoring & Recovery (W6)" },
      { id: "comp_17", label: "Distinguish First-Price, Second-Price, English, and Dutch canonical auction rules", category: "Auction Mechanisms (W7)" },
      { id: "comp_18", label: "Prove the weak dominance of truthful bidding (b = v) in Vickrey second-price auctions", category: "Mechanism Design (W7)" },
      { id: "comp_19", label: "Calculate optimal Bayesian Nash equilibrium bid shading b*(v) = [(n-1)/n] · v in first-price auctions", category: "Strategic Bidding (W7)" },
      { id: "comp_20", label: "Evaluate Revenue Equivalence benchmark conditions and identify when risk aversion breaks equivalence", category: "Revenue Equivalence (W7)" },
      { id: "comp_21", label: "Adjust bidding strategies for adverse selection to mitigate the Winner's Curse in common-value assets", category: "Common Values & Risk (W7)" },
      { id: "comp_22", label: "Structure two-dimensional price-quality scoring formulas in corporate reverse procurement auctions", category: "Enterprise Procurement (W7)" },
      { id: "comp_23", label: "Differentiate cartel stability in open ascending auctions versus defection collapse in sealed-bid formats", category: "Collusion & Cartels (W8)" },
      { id: "comp_24", label: "Derive Myerson optimal reserve prices r* = (V_max + v_0)/2 to balance revenue extraction against unsold inventory risk", category: "Reserve Optimization (W8)" },
      { id: "comp_25", label: "Prove why truthful bidding is not a dominant strategy in Generalized Second Price (GSP) search ad auctions", category: "Digital Position Auctions (W8)" },
      { id: "comp_26", label: "Apply the Milgrom-Weber Linkage Principle to mitigate the Winner's Curse via open information aggregation", category: "Information Aggregation (W8)" },
      { id: "comp_27", label: "Design Simultaneous Multi-Round Ascending (SMRA) auctions with activity rules to prevent exposure risk and sniping", category: "High-Stakes Mechanism Design (W8)" },
      { id: "comp_28", label: "Calculate symmetric and asymmetric Nash Bargaining solutions based on disagreement points (BATNA) and net surplus division", category: "Bargaining Foundations (W9)" },
      { id: "comp_29", label: "Apply backward induction to finite alternating-offer games to determine subgame perfect equilibrium proposals", category: "Finite Bargaining (W9)" },
      { id: "comp_30", label: "Solve Rubinstein infinite-horizon bargaining equilibria under asymmetric discount factors x₁* = (1-δ₂)/(1-δ₁δ₂)", category: "Rubinstein Dynamics (W9)" },
      { id: "comp_31", label: "Analyze first-mover proposal advantages and frictionless convergence to 50-50 Nash splits as δ → 1", category: "Equilibrium Limits (W9)" },
      { id: "comp_32", label: "Structure multi-attribute package deals (exclusivity, payment terms, earnouts) to expand cooperative surplus beyond fixed-pie impasses", category: "Deal Structuring (W9)" },
      { id: "comp_33", label: "Diagnose lemons market unraveling by recalculating expected pool quality after high-quality sellers exit", category: "Asymmetric Information (W10)" },
      { id: "comp_34", label: "Distinguish ex-ante Adverse Selection (hidden type before agreement) from ex-post Moral Hazard (hidden action after agreement)", category: "Information Timing (W10)" },
      { id: "comp_35", label: "Verify separating signalling conditions U_H(s) ≥ U_H(n) and U_L(n) ≥ U_L(s) to block weak-type imitation", category: "Signalling Credibility (W10)" },
      { id: "comp_36", label: "Design screening contract menus (rate vs. collateral) while auditing for asset-poor borrower exclusion", category: "Screening Menus (W10)" },
      { id: "comp_37", label: "Audit information remedies via the 6-Step Canvas to catch secondary moral hazard and metric-gaming distortions", category: "Mechanism Audit (W10)" },
      { id: "comp_38", label: "Classify unfamiliar executive dilemmas across timing, repetition, allocation rules, and information gates", category: "Course Synthesis (W11)" },
      { id: "comp_39", label: "Synthesize multi-stage business deals combining commitment, bidding mechanisms, Rubinstein patience, and signalling", category: "Course Synthesis (W11)" },
      { id: "comp_40", label: "Conduct second-order incentive audits to verify mechanism fixes do not trigger unintended distortions", category: "Course Synthesis (W11)" }
    ];

    // --- Curated Reference Tools & Mini-Games ---
    const REFERENCE_TOOLS = [
      {
        id: "gametikz",
        title: "GameTikzStudio: Game Tree, Payoff Matrix & Timeline Generator",
        type: "Interactive Tool & TikZ Export",
        url: "https://kochiuyu.github.io/GameTikzStudio/",
        description: "Official visual authoring studio. Interactively construct extensive-form game trees with information sets, normal-form payoff matrices, and sequential event timelines with instant LaTeX TikZ code generation.",
        badge: "Official Authoring Suite",
        isLab: true
      },
      {
        id: "strategic_sims",
        title: "Strategic Interactive Game Theory Simulations",
        type: "Interactive Tool",
        url: "https://kochiuyu.github.io/",
        description: "Interactive behavioral game theory simulator suite. Test real-time bargaining, beauty contests, and repeated dilemmas.",
        badge: "Curriculum Highlight",
        isLab: true
      },
      {
        id: "pd_video",
        title: "The Prisoner's Dilemma in Oligopolistic Markets",
        type: "Video Case",
        url: "https://www.youtube.com/results?search_query=Prisoner%27s+Dilemma+Business+Strategy+Game+Theory",
        description: "Managerial exploration of how duopolies destroy margin through simultaneous discounting, and structural fixes through brand and warranty design.",
        badge: "Core Video",
        isLab: false
      },
      {
        id: "bertrand_video",
        title: "Price Wars & Bertrand Paradox Escalation",
        type: "Video Case",
        url: "https://www.youtube.com/results?search_query=Bertrand+Paradox+Price+Wars+Game+Theory",
        description: "Why two identical firms competing on price can drive economic profits to zero, and how differentiated features restore pricing power.",
        badge: "Case Video",
        isLab: false
      },
      {
        id: "ultimatum_video",
        title: "Ultimatum Bargaining & Strategic BATNA",
        type: "Video Case",
        url: "https://www.youtube.com/results?search_query=Ultimatum+Game+Negotiation+BATNA+Strategy",
        description: "Executive negotiations: how emotional fairness thresholds, outside options, and delay costs shift surplus distribution in M&A deals.",
        badge: "Executive Seminar",
        isLab: false
      }
    ];

    // ==========================================
    // INTERACTIVE 2x2 MATRIX SIMULATOR COMPONENT
    // ==========================================
    const MATRIX_PRESETS = [
      {
        id: "entry_deterrence",
        name: "Entry Deterrence & Capacity Commitment (Week 5 Slide Case)",
        p1Name: "Potential Entrant",
        p2Name: "Incumbent Monopolist",
        a1Name: "Enter Market",
        a2Name: "Stay Out of Market",
        payoffs: [
          [[-1, 0], [2, -1]],
          [[0, 4], [0, 4]]
        ],
        description: "From Week 5 Slides 11–13: Without commitment, incumbent accommodates entry (2, 2). By investing K=1 in visible capacity, incumbent makes Fighting credible (0 > -1). Entrant chooses Stay Out, securing monopoly profit 5 - 1 = 4 for the incumbent."
      },
      {
        id: "coffee_chain",
        name: "Coffee Chain Promotion (Classic Strategic Case)",
        p1Name: "Coffee Chain",
        p2Name: "Rival Chain",
        a1Name: "Promote Monday",
        a2Name: "Promote Wednesday",
        payoffs: [
          [[3, 3], [6, 0]],
          [[5, 1], [3, 2]]
        ],
        description: "From Slides 5–13: Simultaneous promotion scheduling duel. No pure Nash equilibrium exists. Chain promotes Mon with p* = 0.25 (Wed 75%); Rival defends Mon with q* = 0.60 (Wed 40%). Expected Payoffs: E[Chain] = 4.2, E[Rival] = 1.5."
      },
      {
        id: "flash_sales",
        name: "E-Commerce Flash Sales (Amazon vs. Walmart)",
        p1Name: "Amazon",
        p2Name: "Walmart",
        a1Name: "Flash Discount",
        a2Name: "Maintain Regular Price",
        payoffs: [
          [[3, 3], [7, 1]],
          [[1, 7], [5, 5]]
        ],
        description: "Zero pure equilibria. If Walmart maintains, Amazon discounts; if Amazon discounts, Walmart discounts. At p* = 0.50, q* = 0.50, neither is exploited. E[Payoff] = $4.0B."
      },
      {
        id: "tax_audit",
        name: "Tax Compliance & Corporate Audit",
        p1Name: "Tax Authority",
        p2Name: "Corporation",
        a1Name: "Audit Account",
        a2Name: "No Audit",
        payoffs: [
          [[2, -10], [-1, 0]],
          [[0, -10], [0, 4]]
        ],
        description: "Slide 16 Application: The Auditing Paradox. Severe penalties on tax evasion do not reduce equilibrium corporate evasion; they allow the authority to audit less frequently while maintaining deterrence."
      },
      {
        id: "prisoners_dilemma",
        name: "Prisoner's Dilemma (Price War)",
        p1Name: "Firm A (Coke)",
        p2Name: "Firm B (Pepsi)",
        a1Name: "Maintain Price (Cooperate)",
        a2Name: "Discount Price (Defect)",
        payoffs: [
          [[20, 20], [4, 28]],
          [[28, 4], [10, 10]]
        ],
        description: "Classic competitive trap: Both firms maximize joint profit at (20, 20), but unilateral price cuts create a dominant incentive to defect. Mutual discounting traps both in (10, 10)."
      },
      {
        id: "coordination_stag",
        name: "Coordination Game (Tech Standards)",
        p1Name: "Platform Alpha",
        p2Name: "Platform Beta",
        a1Name: "Open Unified Standard",
        a2Name: "Proprietary Standard",
        payoffs: [
          [[25, 25], [0, 12]],
          [[12, 0], [15, 15]]
        ],
        description: "Multiple equilibria: (Open, Open) delivers highest mutual returns (25, 25), but requires strategic trust. If either suspects defection, they retreat to the inferior equilibrium (15, 15)."
      },
      {
        id: "hawk_dove",
        name: "Chicken / Hawk-Dove (Capacity War)",
        p1Name: "Boeing",
        p2Name: "Airbus",
        a1Name: "Aggressive Expansion",
        a2Name: "Accommodate / Restrain",
        payoffs: [
          [[-20, -20], [30, 8]],
          [[8, 30], [15, 15]]
        ],
        description: "Anti-coordination: If both overbuild mega-capacity, both suffer devastating capital losses (-20, -20). The two pure Nash equilibria require asymmetric capitulation."
      },
      {
        id: "battle_sexes",
        name: "Battle of the Sexes (Hardware vs Software)",
        p1Name: "Hardware OEM",
        p2Name: "Software Devs",
        a1Name: "Cloud-First Architecture",
        a2Name: "Edge-AI Architecture",
        payoffs: [
          [[22, 14], [3, 3]],
          [[1, 1], [14, 22]]
        ],
        description: "Complementarity with conflicting distribution: Both need to build for the same ecosystem, but Hardware favors Cloud-First while Software favors Edge-AI."
      },
      {
        id: "matching_pennies",
        name: "Inspection Game (Audit vs Compliance)",
        p1Name: "Auditor / Regulator",
        p2Name: "Division Manager",
        a1Name: "Strict Audit",
        a2Name: "Random Sampling",
        payoffs: [
          [[12, -8], [-4, 10]],
          [[-8, 8], [4, -4]]
        ],
        description: "Zero/Constant-sum tension: No pure strategy Nash equilibrium exists. Rational players must mix strategies probabilistically to keep the adversary from anticipating moves."
      }
    ];

    
const TIKZ_TEMPLATES = {
        tree: {
          title: "Extensive Form Game Tree",
          description: "Subgame perfect equilibrium in an Incumbent vs. Entrant entry game with terminal payoffs.",
          code: `% \\usepackage{tikz} in preamble
\\begin{tikzpicture}[scale=1.4, font=\\small,
  node/.style={circle, fill=black, inner sep=1.5pt},
  payoff/.style={text=black, font=\\footnotesize}
]
  % Initial Node (Player 1: Entrant)
  \\node[node, label=above:{\\textbf{Entrant}}] (root) at (0, 0) {};

  % Decision Branches
  \\node[node, label=above:{\\textbf{Incumbent}}] (incumbent) at (2.5, 1) {};
  \\node[payoff, label=right:{$(0, 10)$}] (stay_out) at (2.5, -1) {};

  % Terminal Nodes
  \\node[payoff, label=right:{$(2, 3)$}] (accommodate) at (5, 1.8) {};
  \\node[payoff, label=right:{$(-1, -1)$}] (fight) at (5, 0.2) {};

  % Edges with Action Labels
  \\draw[thick, ->] (root) -- (incumbent) node[midway, above left] {Enter};
  \\draw[thick, ->] (root) -- (stay_out) node[midway, below left] {Stay Out};
  
  % Highlighted Subgame Perfect Path
  \\draw[very thick, red, ->] (incumbent) -- (accommodate) node[midway, above left, text=red] {Accommodate*};
  \\draw[thick, dashed, ->] (incumbent) -- (fight) node[midway, below left] {Price War};
\\end{tikzpicture}`
        },
        matrix: {
          title: "2x2 Normal Form Payoff Matrix",
          description: "Oligopoly pricing dilemma formatted as a clean TikZ bimatrix game with best response markings.",
          code: `% \\usepackage{tikz} in preamble
\\begin{tikzpicture}[scale=1.2]
  % Matrix grid & border
  \\draw[thick] (0,0) grid (4,4);
  \\draw[thick] (0,2) -- (4,2);
  \\draw[thick] (2,0) -- (2,4);

  % Player Labels
  \\node[above] at (2, 4.3) {\\textbf{Firm B (Column Player)}};
  \\node[left, rotate=90] at (-0.6, 2) {\\textbf{Firm A (Row Player)}};

  % Action Labels
  \\node[above] at (1, 4) {Maintain High Price};
  \\node[above] at (3, 4) {Discount / Cut};
  \\node[left] at (0, 3) {High Price};
  \\node[left] at (0, 1) {Discount};

  % Payoff Cells (Firm A, Firm B)
  \\node at (1, 3) {$(10, 10)$};
  \\node at (3, 3) {$(-2, \\underline{15})$};
  \\node at (1, 1) {$(\\underline{15}, -2)$};
  \\node at (3, 1) {\\textbf{$(\\underline{2}, \\underline{2})^*$}};
\\end{tikzpicture}`
        },
        timeline: {
          title: "Strategic Event Timeline",
          description: "Multi-stage sequential game showing commitment milestones, rival observation, and market pricing.",
          code: `% \\usepackage{tikz} in preamble
\\begin{tikzpicture}[xscale=2.2, font=\\small]
  % Horizontal timeline axis
  \\draw[thick, ->] (0,0) -- (4.5,0) node[right] {\\textbf{Time $t$}};

  % Stage ticks & nodes
  \\foreach \\x/\\t/\\label in {
    0.5/t=0/Irreversible Capex Investment,
    2.0/t=1/Market Demand Shock Revealed,
    3.5/t=2/Simultaneous Price Competition
  } {
    \\draw[thick] (\\x, 0.15) -- (\\x, -0.15);
    \\node[below=5pt, align=center] at (\\x, 0) {\\textbf{\\t} \\\\[2pt] \\footnotesize \\label};
  }

  % Annotations
  \\draw[<->, dashed, blue] (0.5, 0.8) -- (2.0, 0.8) node[midway, above] {Commitment Horizon};
  \\draw[<->, dashed, purple] (2.0, 0.8) -- (3.5, 0.8) node[midway, above] {Information State};
\\end{tikzpicture}`
        },
        mixed: {
          title: "Mixed Strategy Matrix with Probabilities (Week 04)",
          description: "2x2 normal form matrix with randomization probabilities p, 1-p, q, 1-q and indifference conditions.",
          code: `% \\usepackage{tikz} in preamble
\\begin{tikzpicture}[scale=1.2]
  % Matrix grid & border
  \\draw[thick] (0,0) grid (4,4);
  \\draw[thick] (0,2) -- (4,2);
  \\draw[thick] (2,0) -- (2,4);

  % Player & Probability Labels
  \\node[above] at (2, 4.6) {\\textbf{Player 2 (Goalkeeper / Competitor)}};
  \\node[left, rotate=90] at (-0.8, 2) {\\textbf{Player 1 (Kicker / Firm)}};

  % Action Labels with Probabilities (q, 1-q, p, 1-p)
  \\node[above] at (1, 4.1) {Action 1: Left ($q$)};
  \\node[above] at (3, 4.1) {Action 2: Right ($1-q$)};
  \\node[left] at (-0.1, 3) {Action 1: Left ($p$)};
  \\node[left] at (-0.1, 1) {Action 2: Right ($1-p$)};

  % Payoff Cells (Row, Column)
  \\node at (1, 3) {$(1, -1)$};
  \\node at (3, 3) {$(-1, 1)$};
  \\node at (1, 1) {$(-1, 1)$};
  \\node at (3, 1) {$(1, -1)$};

  % Equilibrium annotation
  \\node[below, font=\\small, align=center] at (2, -0.3) {
    \\textbf{Mixed Strategy Nash Equilibrium (MSNE):} $p^* = \\frac{1}{2}, \\; q^* = \\frac{1}{2}$ \\\\[2pt]
    \\textit{Indifference condition:} $E[u_2(\\text{Left})] = E[u_2(\\text{Right})] = 0$
  };
\\end{tikzpicture}`
        }
      };

const MIXED_STRATEGY_PRESETS = [
      {
        id: 0,
        name: "Coffee Chain Promotion Timing (Classic Strategic Case)",
        tag: "Official Lecture Case",
        rowPlayer: "Coffee Chain",
        colPlayer: "Rival Chain",
        act1: "Promote Monday",
        act2: "Promote Wednesday",
        r11: 3, r12: 6, r21: 5, r22: 3,
        c11: 3, c12: 0, c21: 1, c22: 2,
        pStar: 0.25,
        qStar: 0.60,
        expPayoffRow: 4.2,
        expPayoffCol: 1.5,
        description: "From Slides 5–13: Monday offers larger demand opportunity, so the rival defends Monday more heavily (q* = 0.60). Anticipating this defense, the chain promotes on Wednesday (p* = 0.25 Mon, 0.75 Wed). Chain expected payoff = 4.2; Rival expected payoff = 1.5."
      },
      {
        id: 1,
        name: "E-Commerce Flash Sales (Amazon vs. Walmart)",
        tag: "Retail Strategy",
        rowPlayer: "Amazon",
        colPlayer: "Walmart",
        act1: "Flash Discount",
        act2: "Maintain Margin",
        r11: 3, r12: 7, r21: 1, r22: 5,
        c11: 3, c12: 1, c21: 7, c22: 5,
        pStar: 0.50,
        qStar: 0.50,
        expPayoffRow: 4.0,
        expPayoffCol: 4.0,
        description: "Zero pure equilibria. If Walmart maintains, Amazon discounts; if Amazon discounts, Walmart discounts; if both discount, both want to escape price war. At p* = 0.50 and q* = 0.50, neither can be exploited."
      },
      {
        id: 2,
        name: "Corporate Tax Compliance & Audit",
        tag: "Regulatory Governance",
        rowPlayer: "Corporation",
        colPlayer: "Tax Auditor",
        act1: "Aggressive Evasion",
        act2: "Strict Compliance",
        r11: 0, r12: 10, r21: 6, r22: 6,
        c11: 4, c12: 0, c21: 2, c22: 3,
        pStar: 0.20,
        qStar: 0.40,
        expPayoffRow: 6.0,
        expPayoffCol: 2.4,
        description: "Slide 16 Application: The Auditing Paradox. Severe penalties on tax evasion do not reduce equilibrium corporate evasion (p*); instead, they allow the regulatory authority to inspect less frequently (q* = 0.40) while maintaining deterrence."
      },
      {
        id: 3,
        name: "Rock, Paper, Scissors (Slide 3 Intuition)",
        tag: "Foundational Model",
        rowPlayer: "Player 1",
        colPlayer: "Player 2",
        act1: "Heads / Action 1",
        act2: "Tails / Action 2",
        r11: 1, r12: -1, r21: -1, r22: 1,
        c11: -1, c12: 1, c21: 1, c22: -1,
        pStar: 0.50,
        qStar: 0.50,
        expPayoffRow: 0.0,
        expPayoffCol: 0.0,
        description: "Slide 3 & 21: Symmetric zero-sum conflict. When every predictable action is beaten by an opponent counter, only equal randomization removes the exploitable pattern."
      }
    ];

    

    function PayoffMatrixSimulator({ initialPresetId = "coffee_chain" }: { initialPresetId?: string }) {
      const [selectedPresetId, setSelectedPresetId] = useState(initialPresetId);
      const activePreset = useMemo(() => {
        return MATRIX_PRESETS.find(p => p.id === selectedPresetId) || MATRIX_PRESETS[0];
      }, [selectedPresetId]);

      const [p1Name, setP1Name] = useState(activePreset.p1Name);
      const [p2Name, setP2Name] = useState(activePreset.p2Name);
      const [a1Name, setA1Name] = useState(activePreset.a1Name);
      const [a2Name, setA2Name] = useState(activePreset.a2Name);
      const [payoffs, setPayoffs] = useState(activePreset.payoffs);

      useEffect(() => {
        const p = MATRIX_PRESETS.find(item => item.id === selectedPresetId);
        if (p) {
          setP1Name(p.p1Name);
          setP2Name(p.p2Name);
          setA1Name(p.a1Name);
          setA2Name(p.a2Name);
          setPayoffs(p.payoffs);
        }
      }, [selectedPresetId]);

      const handleSelectPreset = (p: typeof MATRIX_PRESETS[0]) => {
        setSelectedPresetId(p.id);
      };

      const handlePayoffChange = (row: number, col: number, playerIndex: number, val: string) => {
        const num = parseFloat(val);
        const updated = [
          [ [...payoffs[0][0]], [...payoffs[0][1]] ],
          [ [...payoffs[1][0]], [...payoffs[1][1]] ]
        ];
        updated[row][col][playerIndex] = isNaN(num) ? 0 : num;
        setPayoffs(updated);
        setSelectedPresetId("custom");
      };

      const solution = useMemo(() => {
        const p = payoffs;
        const col0Max = Math.max(p[0][0][0], p[1][0][0]);
        const p1Br_00 = p[0][0][0] === col0Max;
        const p1Br_10 = p[1][0][0] === col0Max;

        const col1Max = Math.max(p[0][1][0], p[1][1][0]);
        const p1Br_01 = p[0][1][0] === col1Max;
        const p1Br_11 = p[1][1][0] === col1Max;

        const row0Max = Math.max(p[0][0][1], p[0][1][1]);
        const p2Br_00 = p[0][0][1] === row0Max;
        const p2Br_01 = p[0][1][1] === row0Max;

        const row1Max = Math.max(p[1][0][1], p[1][1][1]);
        const p2Br_10 = p[1][0][1] === row1Max;
        const p2Br_11 = p[1][1][1] === row1Max;

        const br1 = [
          [p1Br_00, p1Br_01],
          [p1Br_10, p1Br_11]
        ];
        const br2 = [
          [p2Br_00, p2Br_01],
          [p2Br_10, p2Br_11]
        ];

        const equilibria: [number, number][] = [];
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 2; c++) {
            if (br1[r][c] && br2[r][c]) {
              equilibria.push([r, c]);
            }
          }
        }

        const r11 = p[0][0][0], r12 = p[0][1][0];
        const r21 = p[1][0][0], r22 = p[1][1][0];
        const c11 = p[0][0][1], c12 = p[0][1][1];
        const c21 = p[1][0][1], c22 = p[1][1][1];

        const denomP = (c11 + c22) - (c12 + c21);
        const numerP = c22 - c21;
        let mixedP: number | null = null;
        if (denomP !== 0) {
          const val = numerP / denomP;
          if (val >= 0 && val <= 1) mixedP = val;
        }

        const denomQ = (r11 + r22) - (r12 + r21);
        const numerQ = r22 - r12;
        let mixedQ: number | null = null;
        if (denomQ !== 0) {
          const val = numerQ / denomQ;
          if (val >= 0 && val <= 1) mixedQ = val;
        }

        const hasValidMixed = mixedP !== null && mixedQ !== null;
        const mixedExpRow = hasValidMixed ? (mixedQ! * r11 + (1 - mixedQ!) * r12) : null;
        const mixedExpCol = hasValidMixed ? (mixedP! * c11 + (1 - mixedP!) * c21) : null;

        return {
          br1,
          br2,
          equilibria,
          mixedP,
          mixedQ,
          hasValidMixed,
          mixedExpRow,
          mixedExpCol
        };
      }, [payoffs]);

      return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
              Strategic Interaction Lab · 2×2 Normal Form Simulator
            </div>
            <h3 className="font-serif text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
              Payoff Matrix &amp; Nash Equilibrium Solver
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Simulate best response dynamics, pure Nash equilibria, and mixed strategy randomization probabilities via the Indifference Principle.
            </p>
          </div>

          {/* Preset Buttons */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Lecture Scenarios &amp; Presets:
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lecture scenario presets">
              {MATRIX_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={selectedPresetId === preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedPresetId === preset.id
                      ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 shadow-xs"
                      : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
            {activePreset && (
              <div className="callout callout-note text-xs mt-2">
                <strong>Context: </strong> {activePreset.description}
              </div>
            )}
          </div>

          {/* Interactive Matrix Display & Inputs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Payoff Legend:</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 font-medium text-blue-700 dark:text-blue-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-blue-400 inline-block" aria-hidden="true"></span>
                    {p1Name || "Row Player"}
                  </span>
                  <span className="flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 inline-block" aria-hidden="true"></span>
                    {p2Name || "Col Player"}
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-center">
                  <thead>
                    <tr>
                      <th scope="col" className="p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 w-1/3">
                        {p1Name} \ {p2Name}
                      </th>
                      <th scope="col" className="p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-xs font-bold text-emerald-800 dark:text-emerald-300 w-1/3">
                        {a1Name}
                      </th>
                      <th scope="col" className="p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-xs font-bold text-emerald-800 dark:text-emerald-300 w-1/3">
                        {a2Name}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" className="p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-xs font-bold text-blue-800 dark:text-blue-300">
                        {a1Name}
                      </th>
                      {/* (0, 0) */}
                      <td className={`p-3 border border-slate-200 dark:border-slate-700 transition-colors ${
                        solution.equilibria.some(([r, c]) => r === 0 && c === 0)
                          ? "bg-emerald-50/90 dark:bg-emerald-950/50 ring-2 ring-emerald-500"
                          : "bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                      }`}>
                        <div className="flex items-center justify-center gap-2.5 pt-1">
                          <div className="relative">
                            <input
                              type="number"
                              aria-label={`${p1Name} payoff when ${p1Name} plays ${a1Name} and ${p2Name} plays ${a1Name}`}
                              value={payoffs[0][0][0]}
                              onChange={(e) => handlePayoffChange(0, 0, 0, e.target.value)}
                              className="w-14 px-1 py-1 text-center bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded text-blue-700 dark:text-blue-300 font-mono font-bold text-sm focus:border-blue-600 focus:outline-none"
                            />
                            {solution.br1[0][0] && (
                              <span className="mt-1 block text-xs font-bold text-blue-700 dark:text-blue-400" title="Best response for row player">
                                ★ BR
                              </span>
                            )}
                          </div>
                          <span className="text-slate-600 dark:text-slate-400 font-bold" aria-hidden="true">,</span>
                          <div className="relative">
                            <input
                              type="number"
                              aria-label={`${p2Name} payoff when ${p1Name} plays ${a1Name} and ${p2Name} plays ${a1Name}`}
                              value={payoffs[0][0][1]}
                              onChange={(e) => handlePayoffChange(0, 0, 1, e.target.value)}
                              className="w-14 px-1 py-1 text-center bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded text-emerald-700 dark:text-emerald-300 font-mono font-bold text-sm focus:border-emerald-600 focus:outline-none"
                            />
                            {solution.br2[0][0] && (
                              <span className="mt-1 block text-xs font-bold text-emerald-800 dark:text-emerald-400" title="Best response for column player">
                                ★ BR
                              </span>
                            )}
                          </div>
                        </div>
                        {solution.equilibria.some(([r, c]) => r === 0 && c === 0) && (
                          <div className="mt-1.5 inline-block px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 font-bold text-xs border border-emerald-400 dark:border-emerald-700">
                            ★ Nash Eq
                          </div>
                        )}
                      </td>
                      {/* (0, 1) */}
                      <td className={`p-3 border border-slate-200 dark:border-slate-700 transition-colors ${
                        solution.equilibria.some(([r, c]) => r === 0 && c === 1)
                          ? "bg-emerald-50/90 dark:bg-emerald-950/50 ring-2 ring-emerald-500"
                          : "bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                      }`}>
                        <div className="flex items-center justify-center gap-2.5 pt-1">
                          <div className="relative">
                            <input
                              type="number"
                              aria-label={`${p1Name} payoff when ${p1Name} plays ${a1Name} and ${p2Name} plays ${a2Name}`}
                              value={payoffs[0][1][0]}
                              onChange={(e) => handlePayoffChange(0, 1, 0, e.target.value)}
                              className="w-14 px-1 py-1 text-center bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded text-blue-700 dark:text-blue-300 font-mono font-bold text-sm focus:border-blue-600 focus:outline-none"
                            />
                            {solution.br1[0][1] && (
                              <span className="mt-1 block text-xs font-bold text-blue-700 dark:text-blue-400" title="Best response for row player">
                                ★ BR
                              </span>
                            )}
                          </div>
                          <span className="text-slate-600 dark:text-slate-400 font-bold" aria-hidden="true">,</span>
                          <div className="relative">
                            <input
                              type="number"
                              aria-label={`${p2Name} payoff when ${p1Name} plays ${a1Name} and ${p2Name} plays ${a2Name}`}
                              value={payoffs[0][1][1]}
                              onChange={(e) => handlePayoffChange(0, 1, 1, e.target.value)}
                              className="w-14 px-1 py-1 text-center bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded text-emerald-700 dark:text-emerald-300 font-mono font-bold text-sm focus:border-emerald-600 focus:outline-none"
                            />
                            {solution.br2[0][1] && (
                              <span className="mt-1 block text-xs font-bold text-emerald-800 dark:text-emerald-400" title="Best response for column player">
                                ★ BR
                              </span>
                            )}
                          </div>
                        </div>
                        {solution.equilibria.some(([r, c]) => r === 0 && c === 1) && (
                          <div className="mt-1.5 inline-block px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 font-bold text-xs border border-emerald-400 dark:border-emerald-700">
                            ★ Nash Eq
                          </div>
                        )}
                      </td>
                    </tr>

                    <tr>
                      <th scope="row" className="p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-xs font-bold text-blue-800 dark:text-blue-300">
                        {a2Name}
                      </th>
                      {/* (1, 0) */}
                      <td className={`p-3 border border-slate-200 dark:border-slate-700 transition-colors ${
                        solution.equilibria.some(([r, c]) => r === 1 && c === 0)
                          ? "bg-emerald-50/90 dark:bg-emerald-950/50 ring-2 ring-emerald-500"
                          : "bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                      }`}>
                        <div className="flex items-center justify-center gap-2.5 pt-1">
                          <div className="relative">
                            <input
                              type="number"
                              aria-label={`${p1Name} payoff when ${p1Name} plays ${a2Name} and ${p2Name} plays ${a1Name}`}
                              value={payoffs[1][0][0]}
                              onChange={(e) => handlePayoffChange(1, 0, 0, e.target.value)}
                              className="w-14 px-1 py-1 text-center bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded text-blue-700 dark:text-blue-300 font-mono font-bold text-sm focus:border-blue-600 focus:outline-none"
                            />
                            {solution.br1[1][0] && (
                              <span className="mt-1 block text-xs font-bold text-blue-700 dark:text-blue-400" title="Best response for row player">
                                ★ BR
                              </span>
                            )}
                          </div>
                          <span className="text-slate-600 dark:text-slate-400 font-bold" aria-hidden="true">,</span>
                          <div className="relative">
                            <input
                              type="number"
                              aria-label={`${p2Name} payoff when ${p1Name} plays ${a2Name} and ${p2Name} plays ${a1Name}`}
                              value={payoffs[1][0][1]}
                              onChange={(e) => handlePayoffChange(1, 0, 1, e.target.value)}
                              className="w-14 px-1 py-1 text-center bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded text-emerald-700 dark:text-emerald-300 font-mono font-bold text-sm focus:border-emerald-600 focus:outline-none"
                            />
                            {solution.br2[1][0] && (
                              <span className="mt-1 block text-xs font-bold text-emerald-800 dark:text-emerald-400" title="Best response for column player">
                                ★ BR
                              </span>
                            )}
                          </div>
                        </div>
                        {solution.equilibria.some(([r, c]) => r === 1 && c === 0) && (
                          <div className="mt-1.5 inline-block px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 font-bold text-xs border border-emerald-400 dark:border-emerald-700">
                            ★ Nash Eq
                          </div>
                        )}
                      </td>
                      {/* (1, 1) */}
                      <td className={`p-3 border border-slate-200 dark:border-slate-700 transition-colors ${
                        solution.equilibria.some(([r, c]) => r === 1 && c === 1)
                          ? "bg-emerald-50/90 dark:bg-emerald-950/50 ring-2 ring-emerald-500"
                          : "bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                      }`}>
                        <div className="flex items-center justify-center gap-2.5 pt-1">
                          <div className="relative">
                            <input
                              type="number"
                              aria-label={`${p1Name} payoff when ${p1Name} plays ${a2Name} and ${p2Name} plays ${a2Name}`}
                              value={payoffs[1][1][0]}
                              onChange={(e) => handlePayoffChange(1, 1, 0, e.target.value)}
                              className="w-14 px-1 py-1 text-center bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded text-blue-700 dark:text-blue-300 font-mono font-bold text-sm focus:border-blue-600 focus:outline-none"
                            />
                            {solution.br1[1][1] && (
                              <span className="mt-1 block text-xs font-bold text-blue-700 dark:text-blue-400" title="Best response for row player">
                                ★ BR
                              </span>
                            )}
                          </div>
                          <span className="text-slate-600 dark:text-slate-400 font-bold" aria-hidden="true">,</span>
                          <div className="relative">
                            <input
                              type="number"
                              aria-label={`${p2Name} payoff when ${p1Name} plays ${a2Name} and ${p2Name} plays ${a2Name}`}
                              value={payoffs[1][1][1]}
                              onChange={(e) => handlePayoffChange(1, 1, 1, e.target.value)}
                              className="w-14 px-1 py-1 text-center bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded text-emerald-700 dark:text-emerald-300 font-mono font-bold text-sm focus:border-emerald-600 focus:outline-none"
                            />
                            {solution.br2[1][1] && (
                              <span className="mt-1 block text-xs font-bold text-emerald-800 dark:text-emerald-400" title="Best response for column player">
                                ★ BR
                              </span>
                            )}
                          </div>
                        </div>
                        {solution.equilibria.some(([r, c]) => r === 1 && c === 1) && (
                          <div className="mt-1.5 inline-block px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 font-bold text-xs border border-emerald-400 dark:border-emerald-700">
                            ★ Nash Eq
                          </div>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 text-center font-mono">
                Edit numbers in the cells above to test arbitrary normal-form games.
              </p>
            </div>

            {/* Strategic Analysis & Solver Results */}
            <div
              className="lg:col-span-5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4"
              aria-live="polite"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Equilibrium Diagnostic
                </span>
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
                  {solution.equilibria.length} Pure Nash Eq
                </span>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                  Pure Strategy Nash Equilibria:
                </h4>
                {solution.equilibria.length === 0 ? (
                  <div className="mt-1.5 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-950 dark:text-amber-200 space-y-2.5">
                    <p>
                      <strong>No Pure Strategy Nash Equilibrium exists.</strong> Best responses cycle endlessly. Rational behavior requires deliberate randomization (Mixed Strategy) so the opponent cannot anticipate moves.
                    </p>
                    {solution.hasValidMixed && solution.mixedP !== null && solution.mixedQ !== null && (
                      <div className="pt-2 border-t border-amber-200 dark:border-amber-800/60 space-y-2">
                        <div className="flex items-center gap-1.5 text-blue-900 dark:text-blue-300 font-bold font-mono text-xs">
                          <Icon name="target" className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                          <span>Mixed Strategy Nash Equilibrium (MSNE):</span>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs font-mono">
                          <div className="flex justify-between items-center text-slate-800 dark:text-slate-200">
                            <span>{p1Name} (<MathTex tex="p^*" />):</span>
                            <span className="text-blue-700 dark:text-blue-400 font-bold">{(solution.mixedP * 100).toFixed(1)}% {a1Name}</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-800 dark:text-slate-200">
                            <span>{p2Name} (<MathTex tex="q^*" />):</span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-bold">{(solution.mixedQ * 100).toFixed(1)}% {a1Name}</span>
                          </div>
                          {solution.mixedExpRow !== null && solution.mixedExpCol !== null && (
                            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex justify-between gap-2 flex-wrap">
                              <span>E[Payoff({p1Name})]: <strong className="text-blue-800 dark:text-blue-300">{solution.mixedExpRow.toFixed(2)}</strong></span>
                              <span>E[Payoff({p2Name})]: <strong className="text-emerald-800 dark:text-emerald-300">{solution.mixedExpCol.toFixed(2)}</strong></span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-1.5 space-y-1.5">
                    {solution.equilibria.map(([r, c], idx) => {
                      const rowAction = r === 0 ? a1Name : a2Name;
                      const colAction = c === 0 ? a1Name : a2Name;
                      const p1val = payoffs[r][c][0];
                      const p2val = payoffs[r][c][1];
                      return (
                        <div key={idx} className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs flex items-center justify-between">
                          <div>
                            <span className="font-bold text-emerald-950 dark:text-emerald-200">[{rowAction}, {colAction}]</span>
                            <div className="text-xs text-slate-700 dark:text-slate-300 mt-0.5">
                              Payoffs: <span className="text-blue-700 dark:text-blue-400 font-mono font-bold">{p1val}</span> ({p1Name}) vs <span className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">{p2val}</span> ({p2Name})
                            </div>
                          </div>
                          <span className="px-2 py-0.5 bg-emerald-200 dark:bg-emerald-900/80 text-emerald-900 dark:text-emerald-200 text-xs font-bold rounded">
                            Stable
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    function GameTikzStudioView() {
      const [activeSnippetTab, setActiveSnippetTab] = useState("tree");
      const [copiedId, setCopiedId] = useState<string | null>(null);

      const handleCopy = (id: string, text: string) => {
        try {
          navigator.clipboard.writeText(text);
          setCopiedId(id);
          setTimeout(() => setCopiedId(null), 2000);
        } catch (e) {
          console.warn("Failed to copy", e);
        }
      };

      const currentTemplate = TIKZ_TEMPLATES[activeSnippetTab as keyof typeof TIKZ_TEMPLATES] || TIKZ_TEMPLATES.tree;

      return (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  Publication &amp; Presentation Visuals
                </div>
                <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-50 mt-1">
                  GameTikz Studio — LaTeX TikZ Diagram Generator
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Visual generator for extensive-form decision trees, normal-form strategic bimatrices, and mixed-strategy trees.
                </p>
              </div>
              <a
                href="https://kochiuyu.github.io/GameTikzStudio/"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg flex items-center gap-1.5 self-start sm:self-center transition-colors"
              >
                Open Standalone Studio <Icon name="externalLink" className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div
              role="tablist"
              aria-label="LaTeX TikZ diagram templates"
              className="mt-4 flex flex-wrap gap-1.5"
            >
              {(
                [
                  { id: "tree", label: "Extensive Form Tree" },
                  { id: "matrix", label: "Normal Form Matrix" },
                  { id: "mixed", label: "Mixed Strategy Matrix" },
                  { id: "timeline", label: "Sequential Timeline" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSnippetTab === tab.id}
                  onClick={() => setActiveSnippetTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    activeSnippetTab === tab.id
                      ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950"
                      : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-4 relative bg-slate-900 dark:bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-xs text-slate-200 overflow-x-auto">
              <div className="flex justify-between items-center pb-2 mb-2 border-b border-slate-800 text-xs text-slate-300">
                <span>{currentTemplate.title} — {currentTemplate.description}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(activeSnippetTab, currentTemplate.code)}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded text-xs flex items-center gap-1 transition-colors"
                >
                  {copiedId === activeSnippetTab ? <Icon name="check" className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" /> : <Icon name="save" className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span aria-live="polite">{copiedId === activeSnippetTab ? "Copied!" : "Copy LaTeX"}</span>
                </button>
              </div>
              <pre className="text-slate-200 text-xs leading-relaxed overflow-x-auto">{currentTemplate.code}</pre>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span className="font-medium">Live Canvas: https://kochiuyu.github.io/GameTikzStudio/</span>
              <span className="text-xs text-slate-600 dark:text-slate-400">Visual Editor</span>
            </div>
            <iframe
              src="https://kochiuyu.github.io/GameTikzStudio/"
              title="GameTikzStudio"
              className="w-full h-[700px] border-0 bg-white"
            />
          </div>
        </div>
      );
    }

    const SIDEBAR_WEEK_GROUPS = [
      {
        label: "Foundations",
        items: [{ id: 0, shortTitle: "Strategic Diagnosis" }],
      },
      {
        label: "Phase I · Map the Game",
        items: [
          { id: 1, shortTitle: "Prisoner's Dilemma" },
          { id: 2, shortTitle: "Sequential Games" },
          { id: 3, shortTitle: "Nash Equilibrium" },
        ],
      },
      {
        label: "Phase II · Shape Behavior",
        items: [
          { id: 4, shortTitle: "Mixed Strategies" },
          { id: 5, shortTitle: "Strategic Commitment" },
          { id: 6, shortTitle: "Repeated Games" },
        ],
      },
      {
        label: "Phase III · Deals & Info",
        items: [
          { id: 7, shortTitle: "Auctions I: Rules" },
          { id: 8, shortTitle: "Auctions II: Design" },
          { id: 9, shortTitle: "Bargaining & Deals" },
          { id: 10, shortTitle: "Asymmetric Information" },
        ],
      },
      {
        label: "Capstone",
        items: [{ id: 11, shortTitle: "Course Synthesis" }],
      },
    ];

    const COMPLETED_WEEKS_STORAGE_KEY = "stgt_completed_weeks_v1";
    const QUIZ_ANSWERS_STORAGE_KEY = "stgt_quiz_answers_v1";
    const MISTAKE_BANK_STORAGE_KEY = "stgt_mistake_bank_v1";
    const EXAM_HISTORY_STORAGE_KEY = "stgt_exam_history_v1";
    const THEME_STORAGE_KEY = "stgt_theme_v1";
    const BADGE_HISTORY_STORAGE_KEY = "stgt_badge_history_v1";

    type MainTab = "overview" | "modules" | "tools" | "quizzes";
    type WeekSubTab = "notes" | "simulator" | "exercise";
    type ToolsSubTab = "matrix" | "oligopoly" | "tikz";

    interface ParsedHashState {
      activeTab: MainTab;
      selectedWeekId: number;
      weekSubTab: WeekSubTab;
      toolsSubTab: ToolsSubTab;
      quizMode: QuizMode;
      quizWeekFilter: number | "all";
      presentOnLoad?: boolean;
    }

    const parseHashRoute = (rawHash: string): Partial<ParsedHashState> => {
      const cleaned = rawHash.replace(/^#\/?/, "").trim();
      if (!cleaned) return {};
      const [pathPart, queryPart] = cleaned.split("?");
      const segments = pathPart.split("/").filter(Boolean);
      if (segments.length === 0) return {};

      const head = segments[0].toLowerCase();
      if (head === "overview") {
        return { activeTab: "overview", presentOnLoad: false };
      }
      if (head === "week" || head === "modules") {
        const parsedWeek = Number(segments[1]);
        const validWeek = Number.isInteger(parsedWeek) && parsedWeek >= 0 && parsedWeek <= 11 ? parsedWeek : 4;
        const rawSub = (segments[2] || "").toLowerCase();
        if (rawSub === "present") {
          return {
            activeTab: "modules",
            selectedWeekId: validWeek,
            weekSubTab: "notes",
            presentOnLoad: true,
          };
        }
        const validSub: WeekSubTab =
          rawSub === "simulator" || rawSub === "exercise" || rawSub === "notes"
            ? (rawSub as WeekSubTab)
            : "notes";
        return {
          activeTab: "modules",
          selectedWeekId: validWeek,
          weekSubTab: validSub,
          presentOnLoad: false,
        };
      }
      if (head === "tools") {
        const rawTool = (segments[1] || "").toLowerCase();
        const validTool: ToolsSubTab =
          rawTool === "oligopoly" || rawTool === "tikz" || rawTool === "matrix"
            ? (rawTool as ToolsSubTab)
            : "matrix";
        return { activeTab: "tools", toolsSubTab: validTool, presentOnLoad: false };
      }
      if (head === "quizzes") {
        const rawMode = (segments[1] || "").toLowerCase();
        const validMode: QuizMode =
          rawMode === "exam" || rawMode === "mistakes" || rawMode === "practice"
            ? (rawMode as QuizMode)
            : "practice";
        let weekFilter: number | "all" = "all";
        if (queryPart) {
          const params = new URLSearchParams(queryPart);
          const wParam = params.get("week");
          if (wParam && wParam !== "all") {
            const wNum = Number(wParam);
            if (Number.isInteger(wNum) && wNum >= 1 && wNum <= 11) {
              weekFilter = wNum;
            }
          }
        }
        return {
          activeTab: "quizzes",
          quizMode: validMode,
          quizWeekFilter: weekFilter,
          presentOnLoad: false,
        };
      }
      return {};
    };

    const buildHashRoute = (
      state: ParsedHashState & { presentingWeekId?: number | null }
    ): string => {
      if (state.presentingWeekId !== null && state.presentingWeekId !== undefined) {
        return `#/week/${state.presentingWeekId}/present`;
      }
      if (state.activeTab === "overview") return "#/overview";
      if (state.activeTab === "modules") return `#/week/${state.selectedWeekId}/${state.weekSubTab}`;
      if (state.activeTab === "tools") return `#/tools/${state.toolsSubTab}`;
      if (state.quizMode === "practice" && state.quizWeekFilter !== "all") {
        return `#/quizzes/practice?week=${state.quizWeekFilter}`;
      }
      return `#/quizzes/${state.quizMode}`;
    };

    function App() {
      const initialRoute = useMemo(() => {
        if (typeof window === "undefined") return {};
        return parseHashRoute(window.location.hash);
      }, []);

      const [activeTab, setActiveTab] = useState<MainTab>(initialRoute.activeTab ?? "overview");
      const [selectedWeekId, setSelectedWeekId] = useState<number>(initialRoute.selectedWeekId ?? 4);
      const [weekSubTab, setWeekSubTab] = useState<WeekSubTab>(initialRoute.weekSubTab ?? "notes");
      const [toolsSubTab, setToolsSubTab] = useState<ToolsSubTab>(initialRoute.toolsSubTab ?? "matrix");
      const [quizMode, setQuizMode] = useState<QuizMode>(initialRoute.quizMode ?? "practice");
      const [presentingWeekId, setPresentingWeekId] = useState<number | null>(
        initialRoute.presentOnLoad ? (initialRoute.selectedWeekId ?? 4) : null
      );
      const [presentingLaunchOpts, setPresentingLaunchOpts] = useState<{
        section: "main" | "appendix";
        slideIndex: number;
        nonce: number;
      }>({ section: "main", slideIndex: 0, nonce: 0 });

      const openPresenterAt = (
        weekId: number,
        opts?: { section?: "main" | "appendix"; slideIndex?: number }
      ) => {
        setPresentingLaunchOpts((prev) => ({
          section: opts?.section ?? "main",
          slideIndex: opts?.slideIndex ?? 0,
          nonce: prev.nonce + 1,
        }));
        setPresentingWeekId(weekId);
      };
      const [theme, setTheme] = useState<"light" | "dark">(() => {
        if (typeof window === "undefined") return "light";
        try {
          const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
          if (saved === "dark" || saved === "light") return saved;
        } catch {
          // ignore
        }
        return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      });
      const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
        try {
          const raw = window.localStorage.getItem(QUIZ_ANSWERS_STORAGE_KEY);
          return raw ? JSON.parse(raw) : {};
        } catch {
          return {};
        }
      });
      const [completedWeeks, setCompletedWeeks] = useState<number[]>(() => {
        try {
          const raw = window.localStorage.getItem(COMPLETED_WEEKS_STORAGE_KEY);
          return raw ? JSON.parse(raw) : [];
        } catch {
          return [];
        }
      });
      const [mistakeBank, setMistakeBank] = useState<Record<string, MistakeEntry>>(() => {
        try {
          const raw = window.localStorage.getItem(MISTAKE_BANK_STORAGE_KEY);
          return raw ? JSON.parse(raw) : {};
        } catch {
          return {};
        }
      });
      const [examHistory, setExamHistory] = useState<ExamAttemptRecord[]>(() => {
        try {
          const raw = window.localStorage.getItem(EXAM_HISTORY_STORAGE_KEY);
          return raw ? JSON.parse(raw) : [];
        } catch {
          return [];
        }
      });
      const [badgeHistory, setBadgeHistory] = useState<Record<string, BadgeHistoryRecord>>(() => {
        try {
          const raw = window.localStorage.getItem(BADGE_HISTORY_STORAGE_KEY);
          return raw ? JSON.parse(raw) : {};
        } catch {
          return {};
        }
      });
      const [quizWeekFilter, setQuizWeekFilter] = useState<number | "all">(initialRoute.quizWeekFilter ?? "all");
      const [showExerciseSolution, setShowExerciseSolution] = useState<boolean>(false);
      const [mobileRailOpen, setMobileRailOpen] = useState<boolean>(false);
      const [searchOpen, setSearchOpen] = useState<boolean>(false);
      const [progressAnnouncement, setProgressAnnouncement] = useState<string>("");
      const [copiedLink, setCopiedLink] = useState<boolean>(false);

      const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);

      const selectedWeek = useMemo(() => {
        return CURRICULUM_DATA.find(w => w.id === selectedWeekId) || CURRICULUM_DATA[4];
      }, [selectedWeekId]);

      useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark", theme === "dark");
        root.style.colorScheme = theme;
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
          // ignore storage errors
        }
      }, [theme]);

      const toggleTheme = () => {
        setTheme((prev) => {
          const next = prev === "dark" ? "light" : "dark";
          setProgressAnnouncement(`Switched to ${next} appearance.`);
          return next;
        });
      };

      useEffect(() => {
        try {
          window.localStorage.setItem(COMPLETED_WEEKS_STORAGE_KEY, JSON.stringify(completedWeeks));
        } catch {
          // ignore storage quota errors
        }
      }, [completedWeeks]);

      useEffect(() => {
        try {
          window.localStorage.setItem(QUIZ_ANSWERS_STORAGE_KEY, JSON.stringify(quizAnswers));
        } catch {
          // ignore storage quota errors
        }
      }, [quizAnswers]);

      useEffect(() => {
        try {
          window.localStorage.setItem(MISTAKE_BANK_STORAGE_KEY, JSON.stringify(mistakeBank));
        } catch {
          // ignore storage quota errors
        }
      }, [mistakeBank]);

      useEffect(() => {
        try {
          window.localStorage.setItem(EXAM_HISTORY_STORAGE_KEY, JSON.stringify(examHistory));
        } catch {
          // ignore storage quota errors
        }
      }, [examHistory]);

      useEffect(() => {
        try {
          window.localStorage.setItem(BADGE_HISTORY_STORAGE_KEY, JSON.stringify(badgeHistory));
        } catch {
          // ignore storage quota errors
        }
      }, [badgeHistory]);

      useEffect(() => {
        setShowExerciseSolution(false);
      }, [selectedWeekId]);

      // Bidirectional Hash Deep-Link Sync
      useEffect(() => {
        const nextHash = buildHashRoute({
          activeTab,
          selectedWeekId,
          weekSubTab,
          toolsSubTab,
          quizMode,
          quizWeekFilter,
          presentingWeekId,
        });
        if (window.location.hash !== nextHash) {
          window.location.hash = nextHash;
        }
      }, [activeTab, selectedWeekId, weekSubTab, toolsSubTab, quizMode, quizWeekFilter, presentingWeekId]);

      useEffect(() => {
        const onHashChange = () => {
          const parsed = parseHashRoute(window.location.hash);
          if (parsed.activeTab !== undefined) setActiveTab(parsed.activeTab);
          if (parsed.selectedWeekId !== undefined) setSelectedWeekId(parsed.selectedWeekId);
          if (parsed.weekSubTab !== undefined) setWeekSubTab(parsed.weekSubTab);
          if (parsed.toolsSubTab !== undefined) setToolsSubTab(parsed.toolsSubTab);
          if (parsed.quizMode !== undefined) setQuizMode(parsed.quizMode);
          if (parsed.quizWeekFilter !== undefined) setQuizWeekFilter(parsed.quizWeekFilter);
          if (parsed.presentOnLoad) {
            setPresentingWeekId(parsed.selectedWeekId ?? 4);
          } else if (parsed.presentOnLoad === false) {
            setPresentingWeekId(null);
          }
        };
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
      }, []);

      const copyShareableLink = async () => {
        const url = window.location.href;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(url);
          } else {
            throw new Error("Clipboard API unavailable");
          }
        } catch {
          const el = document.createElement("textarea");
          el.value = url;
          el.setAttribute("readonly", "");
          el.style.position = "absolute";
          el.style.left = "-9999px";
          document.body.appendChild(el);
          el.select();
          document.execCommand("copy");
          document.body.removeChild(el);
        }
        setCopiedLink(true);
        setProgressAnnouncement("Shareable link copied to clipboard.");
        window.setTimeout(() => setCopiedLink(false), 2000);
      };

      // Global Cmd/Ctrl+K search shortcut & Escape handler for drawers
      useEffect(() => {
        const onGlobalKeyDown = (e: KeyboardEvent) => {
          if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            setSearchOpen(prev => !prev);
          } else if (e.key === "Escape") {
            if (mobileRailOpen) {
              setMobileRailOpen(false);
            }
          }
        };
        window.addEventListener("keydown", onGlobalKeyDown);
        return () => window.removeEventListener("keydown", onGlobalKeyDown);
      }, [mobileRailOpen]);

      useEffect(() => {
        if (mobileRailOpen) {
          const prevOverflow = document.body.style.overflow;
          document.body.style.overflow = "hidden";
          const t = window.setTimeout(() => mobileCloseBtnRef.current?.focus(), 10);
          return () => {
            document.body.style.overflow = prevOverflow;
            window.clearTimeout(t);
          };
        }
      }, [mobileRailOpen]);

      const toggleWeekCompleted = (weekId: number) => {
        setCompletedWeeks(prev => {
          const exists = prev.includes(weekId);
          const next = exists ? prev.filter(id => id !== weekId) : [...prev, weekId].sort((a, b) => a - b);
          setProgressAnnouncement(
            exists
              ? `Week ${weekId} marked as not completed.`
              : `Week ${weekId} marked as studied.`
          );
          return next;
        });
      };

      const recordMistake = (questionId: string, wrongIndex?: number, flagged?: boolean) => {
        setMistakeBank(prev => {
          const existing = prev[questionId];
          return {
            ...prev,
            [questionId]: {
              questionId,
              missedCount: (existing?.missedCount ?? 0) + 1,
              flagged: flagged !== undefined ? flagged : (existing?.flagged ?? false),
              resolved: false,
              lastWrongIndex: wrongIndex !== undefined ? wrongIndex : existing?.lastWrongIndex,
              updatedAt: new Date().toISOString(),
            },
          };
        });
      };

      const toggleQuestionFlag = (questionId: string) => {
        setMistakeBank(prev => {
          const existing = prev[questionId];
          const nextFlagged = !(existing?.flagged ?? false);
          if (!nextFlagged && (existing?.missedCount ?? 0) === 0) {
            const copy = { ...prev };
            delete copy[questionId];
            return copy;
          }
          return {
            ...prev,
            [questionId]: {
              questionId,
              missedCount: existing?.missedCount ?? 0,
              flagged: nextFlagged,
              resolved: nextFlagged ? false : (existing?.resolved ?? false),
              lastWrongIndex: existing?.lastWrongIndex,
              updatedAt: new Date().toISOString(),
            },
          };
        });
      };

      const resolveMistake = (questionId: string) => {
        setMistakeBank(prev => {
          const existing = prev[questionId];
          if (!existing) return prev;
          return {
            ...prev,
            [questionId]: {
              ...existing,
              resolved: true,
              flagged: false,
              updatedAt: new Date().toISOString(),
            },
          };
        });
      };

      const resetAllStudyProgress = () => {
        setCompletedWeeks([]);
        setQuizAnswers({});
        setMistakeBank({});
        setExamHistory([]);
        setProgressAnnouncement("All local study progress, quiz answers, exam history, and mistake records have been reset.");
      };

      const handleSearchNavigate = (dest: SearchDestination) => {
        if (dest.kind === "week") {
          setSelectedWeekId(dest.weekId);
          setActiveTab("modules");
          setWeekSubTab(dest.subTab);
        } else if (dest.kind === "cases") {
          setSelectedWeekId(dest.weekId);
          setActiveTab("modules");
          setWeekSubTab("exercise");
        } else if (dest.kind === "tools") {
          setActiveTab("tools");
          setToolsSubTab(dest.subTab);
        } else if (dest.kind === "quiz") {
          setActiveTab("quizzes");
          setQuizMode(dest.mode ?? "practice");
          setQuizWeekFilter(dest.weekId);
        }
        setMobileRailOpen(false);
      };

      const totalQuizAnswered = Object.keys(quizAnswers).length;
      const totalQuizCorrect = useMemo(() => {
        return Object.entries(quizAnswers).filter(([qId, ans]) => {
          const question = QUIZ_QUESTIONS.find(q => q.id === qId);
          return question && question.correctIndex === ans;
        }).length;
      }, [quizAnswers]);

      const selectWeekFromRail = (weekId: number) => {
        setSelectedWeekId(weekId);
        setActiveTab("modules");
        setMobileRailOpen(false);
      };

      const searchableWeeks = useMemo(() => {
        return CURRICULUM_DATA.map((w) => ({
          id: w.id,
          title: w.title,
          chineseTitle: w.chineseTitle,
          duration: w.duration,
          coreConcepts: w.coreConcepts,
          businessCases: w.businessCases,
          takeaway: w.recap?.academicTakeaway,
        }));
      }, []);

      const searchableQuizzes = useMemo(() => {
        return QUIZ_QUESTIONS.map((q) => ({
          id: q.id,
          weekId: q.weekId,
          weekTag: q.weekTag,
          title: q.title,
          question: q.question,
        }));
      }, []);

      const completedCount = completedWeeks.length;
      const progressPct = Math.round((completedCount / CURRICULUM_DATA.length) * 100);

      const allLeaderboardBadges = useMemo(
        () =>
          evaluateAllLeaderboardBadges({
            completedWeeks,
            quizAnswers,
            questions: QUIZ_QUESTIONS,
            examHistory,
          }),
        [completedWeeks, quizAnswers, examHistory]
      );

      const competencyBadges = useMemo(
        () => allLeaderboardBadges.slice(0, 8),
        [allLeaderboardBadges]
      );

      const strategicRadarProfile = useMemo(
        () =>
          computeStrategicRadarProfile({
            completedWeeks,
            quizAnswers,
            questions: QUIZ_QUESTIONS,
          }),
        [completedWeeks, quizAnswers]
      );

      const [newlyEarnedBadge, setNewlyEarnedBadge] = useState<EvaluatedCompetencyBadge | null>(null);
      const prevEarnedIdsRef = useRef<Set<string> | null>(null);

      // Record exact ISO timestamps whenever any of the 40 competency badges is earned or mastered
      useEffect(() => {
        setBadgeHistory((prev) => {
          let changed = false;
          const next: Record<string, BadgeHistoryRecord> = { ...prev };
          const baseNow = Date.now();
          let offset = 0;

          for (const badge of allLeaderboardBadges) {
            const existing = next[badge.id];
            if (badge.earned) {
              if (!existing) {
                const stamp = new Date(baseNow + offset).toISOString();
                offset += 10;
                next[badge.id] = {
                  badgeId: badge.id,
                  earnedAt: stamp,
                  masteredAt: badge.mastered ? stamp : undefined,
                  unlockedVia: badge.unlockedVia,
                };
                changed = true;
              } else if (badge.mastered && !existing.masteredAt) {
                next[badge.id] = {
                  ...existing,
                  masteredAt: new Date(baseNow + offset).toISOString(),
                  unlockedVia: badge.unlockedVia,
                };
                offset += 10;
                changed = true;
              }
            } else if (existing) {
              delete next[badge.id];
              changed = true;
            }
          }

          return changed ? next : prev;
        });
      }, [allLeaderboardBadges]);

      useEffect(() => {
        const currentEarnedIds = new Set(
          competencyBadges.filter((b) => b.earned).map((b) => b.id)
        );
        if (prevEarnedIdsRef.current === null) {
          prevEarnedIdsRef.current = currentEarnedIds;
          return;
        }
        const unlocked = competencyBadges.find(
          (b) => b.earned && !prevEarnedIdsRef.current!.has(b.id)
        );
        prevEarnedIdsRef.current = currentEarnedIds;
        if (unlocked) {
          setNewlyEarnedBadge(unlocked);
        }
      }, [competencyBadges]);

      useEffect(() => {
        if (!newlyEarnedBadge) return;
        const timer = window.setTimeout(() => setNewlyEarnedBadge(null), 6000);
        return () => window.clearTimeout(timer);
      }, [newlyEarnedBadge]);

      const handleCompetencyAction = (action: {
        type: "week" | "quiz" | "exam";
        weekId?: number;
      }) => {
        setMobileRailOpen(false);
        if (action.type === "week" && action.weekId !== undefined) {
          setSelectedWeekId(action.weekId);
          setActiveTab("modules");
          setWeekSubTab("notes");
        } else if (action.type === "exam") {
          setActiveTab("quizzes");
          setQuizMode("exam");
        } else {
          setActiveTab("quizzes");
          setQuizMode("practice");
        }
      };

      const renderSidebarContent = () => (
        <div className="space-y-4">
          {/* Global Search Trigger */}
          <button
            type="button"
            onClick={() => {
              setMobileRailOpen(false);
              setSearchOpen(true);
            }}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-left text-xs text-slate-700 dark:text-slate-200 flex items-center justify-between gap-2 transition-colors"
            aria-label="Search course concepts, weeks, and business cases (Ctrl+K)"
          >
            <span className="flex items-center gap-2 truncate">
              <svg
                className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path strokeLinecap="round" d="m21 21-4.3-4.3" />
              </svg>
              <span className="truncate font-medium">Search course...</span>
            </span>
            <kbd className="font-mono text-xs text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded shrink-0">
              ⌘K
            </kbd>
          </button>

          {/* Workspace Utilities Strip: Theme Toggle + Copy Shareable Link */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              {theme === "dark" ? (
                <svg className="w-3.5 h-3.5 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5 text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <button
              type="button"
              onClick={copyShareableLink}
              aria-label="Copy shareable link to current view"
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>{copiedLink ? "✓ Copied" : "Copy Link"}</span>
            </button>
          </div>

          {/* Local Study Progress Summary */}
          <div className="px-2.5 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">Study Progress</span>
              <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300 font-semibold">
                {completedCount}/{CURRICULUM_DATA.length}
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Course study progress: ${completedCount} of ${CURRICULUM_DATA.length} modules completed`}
              className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              Quizzes: {totalQuizCorrect}/{totalQuizAnswered || 0} correct ({QUIZ_QUESTIONS.length} total)
            </div>
            <SidebarCompetencyPanel
              badges={competencyBadges}
              leaderboardBadges={allLeaderboardBadges}
              badgeHistory={badgeHistory}
              radarProfile={strategicRadarProfile}
              onTriggerAction={handleCompetencyAction}
            />
          </div>

          <nav aria-label="Course Weeks" className="space-y-5">
            {SIDEBAR_WEEK_GROUPS.map((group) => (
              <div key={group.label} className="space-y-1">
                <div className="px-2.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {group.label}
                </div>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = activeTab === "modules" && selectedWeekId === item.id;
                    const isDone = completedWeeks.includes(item.id);
                    return (
                      <button
                        type="button"
                        key={item.id}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => selectWeekFromRail(item.id)}
                        className={`w-full min-h-[38px] px-2.5 py-2 rounded-lg text-left text-[13px] transition-colors flex items-center justify-between gap-2 whitespace-nowrap ${
                          isActive
                            ? "bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-blue-200 font-semibold"
                            : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50 hover:bg-slate-100 dark:hover:bg-slate-800/70 font-medium"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`font-mono tabular-nums text-xs w-6 shrink-0 ${
                              isActive ? "text-blue-800 dark:text-blue-300 font-semibold" : "text-slate-600 dark:text-slate-400"
                            }`}
                          >
                            W{item.id}
                          </span>
                          <span className="truncate">{item.shortTitle}</span>
                        </span>
                        {isDone && (
                          <span
                            className="text-emerald-700 dark:text-emerald-400 font-bold text-xs shrink-0"
                            aria-label="Completed"
                            title="Completed"
                          >
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>
      );

      return (
        <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0B1120] text-slate-800 dark:text-slate-200 flex flex-col font-sans selection:bg-blue-500/20 selection:text-blue-900 dark:selection:text-blue-200 transition-colors">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <div className="sr-only" aria-live="polite">
            {progressAnnouncement}
          </div>

          {/* Strict Three-Zone Executive Top Bar */}
          <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 h-14 flex items-center">
            <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-8">
              {/* Zone 1: Single-line Brand Title (+ mobile menu button) */}
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileRailOpen(true)}
                  aria-expanded={mobileRailOpen}
                  aria-controls="mobile-weeks-drawer"
                  className="lg:hidden p-2 -ml-1.5 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
                  aria-label="Open course weeks menu"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className="font-serif text-sm sm:text-base font-semibold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0 rounded"
                >
                  Strategic Thinking: Game Theory
                </button>
              </div>

              {/* Zone 2: Clean Single-Line Nav Links */}
              <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-[13px] font-medium">
                {(
                  [
                    { id: "overview", label: "Overview" },
                    { id: "modules", label: "Weekly Study" },
                    { id: "tools", label: "Tools & Solvers" },
                    { id: "quizzes", label: "Quizzes" },
                  ] as const
                ).map((navItem) => {
                  const active = activeTab === navItem.id;
                  return (
                    <button
                      type="button"
                      key={navItem.id}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setActiveTab(navItem.id)}
                      className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                        active
                          ? "border-blue-700 dark:border-blue-400 text-slate-900 dark:text-white font-semibold"
                          : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                      }`}
                    >
                      {navItem.label}
                    </button>
                  );
                })}
              </nav>

              {/* Zone 3: Single Primary Contextual Action */}
              <div className="flex items-center shrink-0">
                {activeTab === "modules" ? (
                  <button
                    type="button"
                    onClick={() => setPresentingWeekId(selectedWeekId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                    title={`Launch classroom Presenter Mode for Week ${selectedWeekId}`}
                  >
                    <Icon name="present" className="w-3.5 h-3.5" aria-hidden="true" />
                    Present
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab("modules")}
                    className="px-3.5 py-1.5 text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Week {selectedWeekId}
                  </button>
                )}
              </div>
            </div>
          </header>

          {/* Mobile Secondary Nav Bar (clean single row when md:hidden) */}
          <nav aria-label="Mobile navigation" className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-2 flex items-center justify-between gap-3 overflow-x-auto text-xs font-medium">
            <div className="flex items-center gap-4">
              {(
                [
                  { id: "overview", label: "Overview" },
                  { id: "modules", label: `Week ${selectedWeekId}` },
                  { id: "tools", label: "Solvers" },
                  { id: "quizzes", label: "Quizzes" },
                ] as const
              ).map((navItem) => (
                <button
                  type="button"
                  key={navItem.id}
                  aria-current={activeTab === navItem.id ? "page" : undefined}
                  onClick={() => setActiveTab(navItem.id)}
                  className={`whitespace-nowrap shrink-0 py-1 ${
                    activeTab === navItem.id ? "text-blue-800 dark:text-blue-400 font-semibold" : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {navItem.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={theme === "dark"}
                className="px-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-md shrink-0 whitespace-nowrap"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? "Light" : "Dark"}
              </button>
              <button
                type="button"
                onClick={copyShareableLink}
                className="px-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-md shrink-0 whitespace-nowrap"
                aria-label="Copy shareable link to current view"
              >
                {copiedLink ? "✓" : "Link"}
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-md shrink-0 whitespace-nowrap"
                aria-label="Search course"
              >
                Search
              </button>
            </div>
          </nav>

          {/* Mobile Slide-Out Week Drawer */}
          {mobileRailOpen && (
            <div
              id="mobile-weeks-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Course Modules Navigation"
              className="fixed inset-0 z-50 lg:hidden flex"
            >
              <div
                className="fixed inset-0 bg-slate-950/60"
                aria-hidden="true"
                onClick={() => setMobileRailOpen(false)}
              />
              <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-slate-950 h-full overflow-y-auto p-5 border-r border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="font-serif font-semibold text-sm text-slate-900 dark:text-slate-50">Course Modules</span>
                  <button
                    ref={mobileCloseBtnRef}
                    type="button"
                    onClick={() => setMobileRailOpen(false)}
                    className="p-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                    aria-label="Close modules menu"
                  >
                    <Icon name="x" className="w-4 h-4" />
                  </button>
                </div>
                {renderSidebarContent()}
              </aside>
            </div>
          )}

          {/* Main Workspace: Persistent Left Rail + Calm Editorial Canvas */}
          <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col lg:flex-row gap-8 items-start">
            {/* Desktop Left Week Sidebar Rail */}
            <aside aria-label="Course Modules Sidebar" className="hidden lg:block w-60 shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
              {renderSidebarContent()}
            </aside>

            {/* Primary Content Canvas */}
            <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 w-full focus:outline-none">

              {/* VIEW 1: EXECUTIVE EDITORIAL OVERVIEW & VISUAL COURSE ROADMAP */}
              {activeTab === "overview" && (
                <OverviewRoadmapView
                  curriculum={CURRICULUM_DATA}
                  completedWeeks={completedWeeks}
                  totalQuizAnswered={totalQuizAnswered}
                  totalQuizCorrect={totalQuizCorrect}
                  totalQuizCount={QUIZ_QUESTIONS.length}
                  mistakeBank={mistakeBank}
                  examHistory={examHistory}
                  onToggleWeekCompleted={toggleWeekCompleted}
                  onResetAllProgress={resetAllStudyProgress}
                  onOpenWeek={(weekId, subTab) => {
                    setSelectedWeekId(weekId);
                    setActiveTab("modules");
                    setWeekSubTab(subTab ?? "notes");
                  }}
                  onPresentWeek={(weekId) => {
                    setSelectedWeekId(weekId);
                    openPresenterAt(weekId);
                  }}
                  onOpenTool={(tool) => {
                    setActiveTab("tools");
                    setToolsSubTab(tool);
                  }}
                  onOpenQuizMode={(mode) => {
                    setActiveTab("quizzes");
                    setQuizMode(mode);
                  }}
                  competencyBadges={competencyBadges}
                  onTriggerCompetencyAction={handleCompetencyAction}
                />
              )}

              {/* VIEW 2: WEEKLY STUDY WORKSPACE */}
              {activeTab === "modules" && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-8 lg:p-10 space-y-6 animate-fadeIn">
                  {/* Quiet Editorial Module Header */}
                  <div className="space-y-5 pb-5 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                          <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400 font-semibold">
                            Week {selectedWeek.id} of 11
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{selectedWeek.duration}</span>
                        </div>
                        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50 tracking-tight text-balance">
                          {selectedWeek.title}
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                          {selectedWeek.chineseTitle}
                        </p>
                      </div>

                      {/* Completion Toggle + Primary Resource Action + Prev/Next */}
                      <div className="flex items-center gap-2 shrink-0 flex-wrap">
                        <button
                          type="button"
                          onClick={() => toggleWeekCompleted(selectedWeek.id)}
                          aria-pressed={completedWeeks.includes(selectedWeek.id)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                            completedWeeks.includes(selectedWeek.id)
                              ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          {completedWeeks.includes(selectedWeek.id) ? "✓ Studied" : "Mark Complete"}
                        </button>

                        <button
                          type="button"
                          onClick={() => setPresentingWeekId(selectedWeek.id)}
                          className="px-3.5 py-1.5 text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          title="Launch fullscreen classroom presentation deck for this week"
                        >
                          <Icon name="present" className="w-3.5 h-3.5" aria-hidden="true" />
                          Present
                        </button>

                        <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden text-xs">
                          <button
                            type="button"
                            disabled={selectedWeekId <= 0}
                            onClick={() => setSelectedWeekId(selectedWeekId - 1)}
                            className="px-2.5 py-1.5 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                            aria-label="Previous week"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            disabled={selectedWeekId >= 11}
                            onClick={() => setSelectedWeekId(selectedWeekId + 1)}
                            className="px-2.5 py-1.5 border-l border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                            aria-label="Next week"
                          >
                            →
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Single Primary Workspace Tab Strip */}
                    <div
                      role="tablist"
                      aria-label="Module study views"
                      onKeyDown={(e) => {
                        const availableTabs: Array<"notes" | "simulator" | "exercise"> = [
                          "notes",
                          "simulator",
                          "exercise",
                        ];
                        const idx = availableTabs.indexOf(weekSubTab);
                        if (e.key === "ArrowRight") {
                          e.preventDefault();
                          setWeekSubTab(availableTabs[(idx + 1) % availableTabs.length]);
                        } else if (e.key === "ArrowLeft") {
                          e.preventDefault();
                          setWeekSubTab(availableTabs[(idx - 1 + availableTabs.length) % availableTabs.length]);
                        }
                      }}
                      className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 rounded-lg w-fit max-w-full overflow-x-auto text-xs font-medium"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={weekSubTab === "notes"}
                        onClick={() => setWeekSubTab("notes")}
                        className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          weekSubTab === "notes"
                            ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        }`}
                      >
                        {CURATED_WEEK_DECKS[selectedWeekId]
                          ? "Lecture Material"
                          : "Notes & Proofs"}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={weekSubTab === "simulator"}
                        onClick={() => setWeekSubTab("simulator")}
                        className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          weekSubTab === "simulator"
                            ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        }`}
                      >
                        Interactive Lab
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={weekSubTab === "exercise"}
                        onClick={() => setWeekSubTab("exercise")}
                        className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          weekSubTab === "exercise"
                            ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        }`}
                      >
                        Case Challenge
                      </button>
                    </div>
                  </div>

                  {/* SUBTAB 1: LECTURE NOTES & RECAP */}
                  {weekSubTab === "notes" && (
                    <LectureNotesView
                      selectedWeek={selectedWeek}
                      onSelectWeek={(id) => setSelectedWeekId(id)}
                      onNavigateToWeek={(wId, tab) => {
                        setSelectedWeekId(wId);
                        if (tab) setWeekSubTab(tab);
                      }}
                      onPresentWeek={openPresenterAt}
                    />
                  )}

                  {/* SUBTAB 3: INTERACTIVE SIMULATOR */}
                  {weekSubTab === "simulator" && (
                    <div className="space-y-6">
                      {selectedWeekId === 3 && (
                        <div className="p-4 bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-0.5 text-xs">
                            <div className="font-bold text-slate-900 dark:text-slate-100">
                              Explore Week 3 Continuous Competition Models
                            </div>
                            <p className="text-slate-700 dark:text-slate-300">
                              Analyze Cournot reaction curves, Stackelberg leadership, and Bertrand price competition in the interactive Oligopoly Solver.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab("tools");
                              setToolsSubTab("oligopoly");
                            }}
                            className="px-3.5 py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                          >
                            Open Oligopoly Solver →
                          </button>
                        </div>
                      )}
                      {selectedWeekId === 11 ? (
                        <CourseSynthesisWorkbench
                          onNavigateToWeek={(wId, tab) => {
                            setSelectedWeekId(wId);
                            if (tab) setWeekSubTab(tab);
                          }}
                        />
                      ) : selectedWeekId === 10 ? (
                        <AsymmetricInfoSimulator />
                      ) : selectedWeekId === 9 ? (
                        <BargainingSimulator />
                      ) : selectedWeekId === 8 ? (
                        <MechanismDesignSimulator />
                      ) : selectedWeekId === 7 ? (
                        <AuctionSimulator />
                      ) : selectedWeekId === 6 ? (
                        <RepeatedGameSimulator />
                      ) : selectedWeekId === 5 ? (
                        <CommitmentGameTree initialK={1.0} />
                      ) : selectedWeekId === 4 ? (
                        <MixedStrategyVisualizer initialPresetId="coffee_chain" />
                      ) : selectedWeekId === 3 ? (
                        <DominanceSolvableMatrix initialPresetId="classic_3x3" />
                      ) : selectedWeekId === 2 ? (
                        <GameTreeDiagram initialPresetId="entry_deterrence" />
                      ) : (
                        <PayoffMatrixSimulator initialPresetId="coffee_chain" />
                      )}
                    </div>
                  )}

                  {/* SUBTAB 4: CASE CHALLENGE */}
                  {weekSubTab === "exercise" && (
                    <div className="space-y-8">
                      {selectedWeek?.caseAnalysis ? (
                        <div className="space-y-8 animate-fadeIn">
                          <div className="space-y-2 max-w-3xl">
                            <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
                              Decision Challenge · Week {selectedWeek.id}
                            </div>
                            <h2 className="font-serif text-xl font-semibold text-slate-900 dark:text-slate-50 text-balance">
                              {selectedWeek.caseAnalysis.title}
                            </h2>
                            {selectedWeek.caseAnalysis.subtitle && (
                              <p className="text-sm text-slate-600 dark:text-slate-400">
                                {selectedWeek.caseAnalysis.subtitle}
                              </p>
                            )}
                          </div>

                          {/* Executive Scenario */}
                          <div className="space-y-2 max-w-3xl">
                            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                              Scenario Context
                            </div>
                            <p className="text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed">
                              {selectedWeek.caseAnalysis.scenario}
                            </p>
                          </div>

                          {/* Contextual Interactive Model */}
                          {selectedWeek.id === 2 && <GameTreeDiagram initialPresetId="entry_deterrence" />}
                          {selectedWeek.id === 3 && <DominanceSolvableMatrix initialPresetId="classic_3x3" />}
                          {selectedWeek.id === 4 && <MixedStrategyVisualizer initialPresetId="coffee_chain" />}
                          {selectedWeek.id === 5 && <CommitmentGameTree initialK={1.0} />}
                          {selectedWeek.id === 6 && <RepeatedGameSimulator />}
                          {selectedWeek.id === 7 && <AuctionSimulator />}
                          {selectedWeek.id === 8 && <MechanismDesignSimulator initialTab="gsp" />}
                          {selectedWeek.id === 9 && <BargainingSimulator />}
                          {selectedWeek.id === 10 && <AsymmetricInfoSimulator />}

                          {/* Payoff Matrix if applicable */}
                          {selectedWeek.caseAnalysis.matrix && (
                            <div className="space-y-3">
                              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Payoff Matrix: {selectedWeek.caseAnalysis.matrix.player1} vs. {selectedWeek.caseAnalysis.matrix.player2}
                              </div>
                              <div className="overflow-x-auto">
                                <table className="w-full max-w-2xl text-xs text-center border-collapse border border-slate-200 dark:border-slate-700">
                                  <thead>
                                    <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                                      <th className="p-3 text-left text-slate-600 dark:text-slate-400 font-semibold border-r border-slate-200 dark:border-slate-700">
                                        {selectedWeek.caseAnalysis.matrix.player1} \ {selectedWeek.caseAnalysis.matrix.player2}
                                      </th>
                                      {selectedWeek.caseAnalysis.matrix.actions.map((act: string, aIdx: number) => (
                                        <th key={aIdx} className="p-3 font-semibold text-slate-800 dark:text-slate-200 border-r last:border-r-0 border-slate-200 dark:border-slate-700">
                                          {act}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                    {selectedWeek.caseAnalysis.matrix.actions.map((rowAct: string, rIdx: number) => (
                                      <tr key={rIdx}>
                                        <td className="p-3 text-left font-semibold text-slate-800 dark:text-slate-200 bg-slate-50/60 dark:bg-slate-950/60 border-r border-slate-200 dark:border-slate-700">
                                          {rowAct}
                                        </td>
                                        {selectedWeek.caseAnalysis.matrix.payoffs[rIdx].map((payoff: [string, string], cIdx: number) => (
                                          <td key={cIdx} className="p-3 bg-white dark:bg-slate-900 font-mono tabular-nums text-slate-900 dark:text-slate-100 border-r last:border-r-0 border-slate-200 dark:border-slate-700">
                                            <span className="text-blue-700 dark:text-blue-400 font-semibold">{payoff[0]}</span>,{" "}
                                            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{payoff[1]}</span>
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}

                          {/* Extensive Tree description */}
                          {selectedWeek.caseAnalysis.treeDescription && selectedWeek.id !== 2 && (
                            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1.5 max-w-3xl">
                              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                Extensive-Form Sequence
                              </div>
                              <p className="text-xs text-slate-700 dark:text-slate-300 font-mono leading-relaxed">
                                {selectedWeek.caseAnalysis.treeDescription}
                              </p>
                            </div>
                          )}

                          {/* Challenge Question */}
                          {selectedWeek.caseAnalysis.prompt && (
                            <div className="p-5 bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-xl space-y-1.5 max-w-3xl">
                              <div className="text-xs font-semibold text-amber-900 dark:text-amber-300">
                                Your Strategic Question
                              </div>
                              <p className="text-[15px] text-slate-900 dark:text-slate-100 leading-relaxed font-medium">
                                {selectedWeek.caseAnalysis.prompt}
                              </p>
                            </div>
                          )}

                          {/* Model Solution Toggle */}
                          {selectedWeek.caseAnalysis.solution && (
                            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-4 max-w-3xl">
                              <button
                                type="button"
                                onClick={() => setShowExerciseSolution(!showExerciseSolution)}
                                className="px-4 py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                              >
                                <Icon name={showExerciseSolution ? "eyeOff" : "eye"} className="w-4 h-4" />
                                {showExerciseSolution ? "Hide Model Solution" : "Reveal Model Solution"}
                              </button>

                              {showExerciseSolution && (
                                <div className="p-5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-4 animate-fadeIn text-sm">
                                  <div>
                                    <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                                      Equilibrium Solution
                                    </div>
                                    <p className="font-mono text-slate-900 dark:text-slate-100 mt-1 font-semibold">
                                      {selectedWeek.caseAnalysis.solution.equilibrium}
                                    </p>
                                  </div>
                                  <div>
                                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                      Derivation &amp; Best Responses
                                    </div>
                                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed mt-1">
                                      {selectedWeek.caseAnalysis.solution.breakdown}
                                    </p>
                                  </div>
                                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                      Executive Takeaway
                                    </div>
                                    <p className="text-slate-900 dark:text-slate-100 leading-relaxed mt-1 font-medium">
                                      {selectedWeek.caseAnalysis.solution.managerialTakeaway}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="py-12 text-center space-y-4">
                          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                            Executive Case Analysis · Week {selectedWeek.id}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                            Explore the full lecture notes or jump directly to Week 1&apos;s pricing dilemma case.
                          </p>
                          <div className="flex items-center justify-center gap-3">
                            <button
                              type="button"
                              onClick={() => setWeekSubTab("notes")}
                              className="px-3.5 py-1.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-lg transition-colors"
                            >
                              Read Lecture Notes
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedWeekId(1)}
                              className="px-3.5 py-1.5 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors"
                            >
                              Try Week 1 Case
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* VIEW 3: TOOLS & SOLVERS */}
              {activeTab === "tools" && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-8 space-y-6 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-400">Interactive Strategic Calculators</div>
                      <h1 className="font-serif text-2xl font-semibold text-slate-900 dark:text-slate-50 mt-0.5">Tools &amp; Solvers</h1>
                    </div>
                    <div
                      role="tablist"
                      aria-label="Select strategic solver tool"
                      onKeyDown={(e) => {
                        const toolsOrder: ToolsSubTab[] = ["matrix", "oligopoly", "tikz"];
                        const idx = toolsOrder.indexOf(toolsSubTab);
                        if (e.key === "ArrowRight") {
                          e.preventDefault();
                          setToolsSubTab(toolsOrder[(idx + 1) % toolsOrder.length]);
                        } else if (e.key === "ArrowLeft") {
                          e.preventDefault();
                          setToolsSubTab(toolsOrder[(idx - 1 + toolsOrder.length) % toolsOrder.length]);
                        }
                      }}
                      className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 rounded-lg w-fit max-w-full overflow-x-auto text-xs font-medium"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={toolsSubTab === "matrix"}
                        onClick={() => setToolsSubTab("matrix")}
                        className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          toolsSubTab === "matrix"
                            ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        }`}
                      >
                        2×2 Matrix Solver
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={toolsSubTab === "oligopoly"}
                        onClick={() => setToolsSubTab("oligopoly")}
                        className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          toolsSubTab === "oligopoly"
                            ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        }`}
                      >
                        Oligopoly Solver
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={toolsSubTab === "tikz"}
                        onClick={() => setToolsSubTab("tikz")}
                        className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          toolsSubTab === "tikz"
                            ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs font-semibold"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        }`}
                      >
                        GameTikz Studio
                      </button>
                    </div>
                  </div>

                  {toolsSubTab === "matrix" && <PayoffMatrixSimulator initialPresetId="coffee_chain" />}
                  {toolsSubTab === "oligopoly" && <OligopolySimulator />}
                  {toolsSubTab === "tikz" && <GameTikzStudioView />}
                </div>
              )}

              {/* VIEW 4: QUIZZES, MOCK EXAMS & MISTAKE REVIEW */}
              {activeTab === "quizzes" && (
                <ExamAndMistakeWorkbench
                  questions={QUIZ_QUESTIONS}
                  quizMode={quizMode}
                  onChangeQuizMode={setQuizMode}
                  practiceAnswers={quizAnswers}
                  onUpdatePracticeAnswer={(qId, optIdx) =>
                    setQuizAnswers(prev => ({ ...prev, [qId]: optIdx }))
                  }
                  onResetPracticeAnswers={() => {
                    setQuizAnswers({});
                    setProgressAnnouncement("Practice quiz responses cleared.");
                  }}
                  quizWeekFilter={quizWeekFilter}
                  onChangeQuizWeekFilter={setQuizWeekFilter}
                  mistakeBank={mistakeBank}
                  onRecordMistake={recordMistake}
                  onToggleFlag={toggleQuestionFlag}
                  onResolveMistake={resolveMistake}
                  onClearMistakeBank={() => {
                    setMistakeBank({});
                    setProgressAnnouncement("Mistake review queue cleared.");
                  }}
                  examHistory={examHistory}
                  onSaveExamAttempt={(attempt) =>
                    setExamHistory(prev => [attempt, ...prev].slice(0, 20))
                  }
                  onClearExamHistory={() => {
                    setExamHistory([]);
                    setProgressAnnouncement("Mock exam history cleared.");
                  }}
                  onNavigateToWeek={(wId, subTab) => {
                    setSelectedWeekId(wId);
                    setActiveTab("modules");
                    setWeekSubTab(subTab ?? "notes");
                  }}
                  onAnnouncement={(msg) => setProgressAnnouncement(msg)}
                />
              )}
            </main>
          </div>

          {/* Global Command Search Dialog */}
          <GlobalSearchModal
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            weeks={searchableWeeks}
            quizzes={searchableQuizzes}
            onNavigate={handleSearchNavigate}
          />

          {/* Fullscreen Classroom Presenter Mode (Unified Web Curriculum Slides) */}
          <PresenterModeModal
            week={
              presentingWeekId !== null
                ? CURRICULUM_DATA.find((w) => w.id === presentingWeekId) ?? null
                : null
            }
            theme={theme}
            initialSection={presentingLaunchOpts.section}
            initialSlideIndex={presentingLaunchOpts.slideIndex}
            launchNonce={presentingLaunchOpts.nonce}
            onToggleTheme={toggleTheme}
            onClose={() => setPresentingWeekId(null)}
            onJumpToWeekLab={(wId) => {
              setSelectedWeekId(wId);
              setActiveTab("modules");
              setWeekSubTab("simulator");
            }}
            onJumpToWeekQuiz={(wId) => {
              setActiveTab("quizzes");
              setQuizMode("practice");
              setQuizWeekFilter(wId);
            }}
            onPresentAnotherWeek={(wId) => {
              setSelectedWeekId(wId);
              openPresenterAt(wId);
            }}
          />

          {/* Quiet Academic Footer */}
          <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-5 px-4 sm:px-6 lg:px-8 text-xs text-slate-600 dark:text-slate-400">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
              <span className="font-serif font-semibold text-slate-800 dark:text-slate-200">
                Strategic Thinking: Game Theory for Business Strategy
              </span>
              <span>Executive Strategic Decision Sciences · Weeks 0–11</span>
            </div>
          </footer>

          <BadgeUnlockToast
            badge={newlyEarnedBadge}
            onDismiss={() => setNewlyEarnedBadge(null)}
          />
        </div>
      );
    }

    export default App;
