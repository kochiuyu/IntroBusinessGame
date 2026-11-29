import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  FlaskConical,
  Lock,
  RotateCcw,
  SlidersHorizontal,
  Unlock,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import type { OverviewWeekItem } from "./OverviewRoadmapView";
import { MilestoneLiveDiagram } from "./StrategicCaseDiagrams";
import {
  CurriculumProgressPieChart,
  type CurriculumProgressFilter,
} from "./CurriculumProgressPieChart";
import { PROGRESS_BACKUP_SYNC_EVENT } from "../utils/progressBackup";

interface CaseStudyOption {
  id: string;
  label: string;
  summary: string;
  verdict: "optimal" | "suboptimal" | "trap";
  verdictLabel: string;
  yourPayoff: string;
  rivalResponse: string;
  analysis: string;
}

interface CaseSensitivityModel {
  paramLabel: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  evaluate: (value: number) => {
    regime: "favorable" | "borderline" | "unfavorable";
    headline: string;
    metricLabel: string;
    metricValue: string;
    explanation: string;
  };
}

interface StrategicMilestoneCase {
  id: string;
  index: string;
  shortTitle: string;
  milestoneTitle: string;
  requiredWeeks: number[];
  requiredRangeLabel: string;
  relatedLabWeekId: number;
  sector: string;
  caseTitle: string;
  teaserHook: string;
  scenario: string;
  boardroomPrompt: string;
  options: CaseStudyOption[];
  sensitivity: CaseSensitivityModel;
}

const STRATEGIC_MILESTONE_CASES: StrategicMilestoneCase[] = [
  {
    id: "milestone-entry-equilibrium",
    index: "01",
    shortTitle: "Entry & Equilibrium",
    milestoneTitle: "Foundations & Competitive Mapping",
    requiredWeeks: [0, 1, 2, 3],
    requiredRangeLabel: "C1–C4",
    relatedLabWeekId: 2,
    sector: "Civil Aviation · Regional Duopoly",
    caseTitle: "AeroAsia vs. Pacific Air: Preemptive Route Deterrence",
    teaserHook:
      "A low-cost rival plans to enter your highest-margin hub route. Separate non-credible fare-war threats from subgame-perfect strategic deterrence.",
    scenario:
      "AeroAsia earns $42M/year as the sole operator on the Hong Kong–Osaka business corridor. Low-cost rival Pacific Air is deciding whether to Enter (requiring $14M launch setup) or Stay Out. If Pacific Air enters and you Accommodate, payoffs are ($24M, $12M). If you launch an aggressive Fare War after entry, both bleed margin: ($10M, −$6M).",
    boardroomPrompt:
      "Pacific Air has not yet signed its gate leases. Which strategic move maximizes AeroAsia's subgame-perfect profit?",
    options: [
      {
        id: "threat",
        label: "Issue a Public Warning of a 40% Fare War",
        summary: "Announce at an investor briefing that AeroAsia will slash fares if Pacific Air enters.",
        verdict: "trap",
        verdictLabel: "Non-Credible Threat",
        yourPayoff: "$24M (or $10M if fought)",
        rivalResponse: "Pacific Air calls the bluff and Enters",
        analysis:
          "By backward induction (Class 3), once Pacific Air enters, fighting yields $10M vs. $24M from accommodating. Because cheap talk does not alter your second-stage payoffs, Pacific Air anticipates accommodation and enters anyway.",
      },
      {
        id: "accommodate",
        label: "Signal Orderly Market Sharing & Protect Yield",
        summary: "Avoid upfront deterrence spending and maintain premium fare discipline if entry occurs.",
        verdict: "suboptimal",
        verdictLabel: "Safe but Leaves $14M on Table",
        yourPayoff: "$24M",
        rivalResponse: "Pacific Air Enters peacefully ($12M)",
        analysis:
          "Accommodating avoids a destructive Prisoner's Dilemma price war (Class 2) and reaches a clean Nash equilibrium ($24M, $12M), but surrenders $14M of monopoly surplus that credible structural commitment could defend.",
      },
      {
        id: "preempt",
        label: "Lock In Non-Refundable Gate Leases & Automated Loyalty Rebates",
        summary: "Spend $4M upfront on binding hub capacity that cuts marginal fight costs and triggers automatic rebates on entry.",
        verdict: "optimal",
        verdictLabel: "Subgame-Perfect Deterrence",
        yourPayoff: "$38M net ($42M − $4M)",
        rivalResponse: "Pacific Air Stays Out ($0)",
        analysis:
          "Pre-committing $4M alters the post-entry subgame so defending capacity becomes AeroAsia's dominant best response. Anticipating (−$6M), Pacific Air rationally Stays Out, netting AeroAsia $38M — the unique Subgame Perfect Equilibrium.",
      },
    ],
    sensitivity: {
      paramLabel: "Upfront Binding Commitment Cost (K)",
      unit: "$M",
      min: 1,
      max: 22,
      step: 1,
      defaultValue: 4,
      evaluate: (k) => {
        const netDeter = 42 - k;
        if (netDeter > 24) {
          return {
            regime: "favorable",
            headline: "Credible Deterrence Strictly Dominates Accommodation",
            metricLabel: "Net Incumbent Profit",
            metricValue: `$${netDeter}M vs $24M`,
            explanation: `Spending $${k}M upfront preserves $${netDeter}M net profit, beating accommodation ($24M) by +$${netDeter - 24}M.`,
          };
        }
        if (netDeter === 24) {
          return {
            regime: "borderline",
            headline: "Indifference Threshold (K* = $18M)",
            metricLabel: "Net Incumbent Profit",
            metricValue: "$24M = $24M",
            explanation:
              "At K = $18M, deterrence and accommodation yield identical net profits ($24M). Any cost overrun favors sharing the route.",
          };
        }
        return {
          regime: "unfavorable",
          headline: "Over-Commitment Trap — Accommodate Instead",
          metricLabel: "Net Incumbent Profit",
          metricValue: `$${netDeter}M < $24M`,
          explanation: `At K = $${k}M, deterring entry costs more than the monopoly rent it protects. Sharing the route ($24M) yields +$${24 - netDeter}M more.`,
        };
      },
    },
  },
  {
    id: "milestone-dynamic-leverage",
    index: "02",
    shortTitle: "Dynamic Leverage",
    milestoneTitle: "Mixed Moves, Commitment & Repeated Truces",
    requiredWeeks: [4, 5, 6],
    requiredRangeLabel: "C5–C7",
    relatedLabWeekId: 6,
    sector: "Enterprise Cloud · GPU Infrastructure",
    caseTitle: "CloudScale vs. Nimbus: Multi-Quarter Pricing Truce",
    teaserHook:
      "Two hyperscalers compete across recurring enterprise GPU tenders. Engineer a pricing cadence that sustains tacit discipline without triggering a margin collapse.",
    scenario:
      "CloudScale and Nimbus renew enterprise GPU compute pricing every quarter. Mutual disciplined pricing earns $50M/quarter each (R = 50). Secretly undercutting while the rival holds steady yields a one-quarter windfall of $74M (T = 74), leaving the rival at $15M (S = 15). Once trust breaks, mutual price war drops both to $34M/quarter (P = 34). Critical patience threshold: δ* = (T − R)/(T − P) = 24/40 = 0.60.",
    boardroomPrompt:
      "Your CFO wants higher Q3 utilization without sparking a permanent price collapse. What governance structure should you adopt?",
    options: [
      {
        id: "fixed_flash",
        label: "Run Predictable End-of-Quarter 20% Flash Sales",
        summary: "Schedule recurring promotional discounts on the final Friday of every quarter.",
        verdict: "trap",
        verdictLabel: "Exploitable Timing & Truce Breakdown",
        yourPayoff: "$34M/qtr (Price War)",
        rivalResponse: "Nimbus anticipates dates and preemptively matches",
        analysis:
          "Predictable promotions violate Class 5 mixed-strategy principles — rivals time counter-offers precisely, customers defer full-price orders, and repeated cooperation collapses into the $34M punishment equilibrium.",
      },
      {
        id: "secret_cut",
        label: "Offer Unannounced Private Rebates to Top 10 Accounts",
        summary: "Attempt to capture the $74M one-shot temptation payoff hoping Nimbus misses the defection.",
        verdict: "suboptimal",
        verdictLabel: "Short-Run Gain, Long-Run Destruction",
        yourPayoff: "$74M once, then $34M/qtr",
        rivalResponse: "Nimbus detects churn and switches to permanent low pricing",
        analysis:
          "When continuation patience δ > 0.60, the $24M one-quarter gain is outweighed by losing $16M every quarter thereafter. Secret discounting also adds monitoring noise that triggers accidental retaliation cycles (Class 7).",
      },
      {
        id: "transparent_tft",
        label: "Publish Transparent Tiered Pricing + Automated Match-Only Clause",
        summary: "Hold disciplined $50M pricing while committing to match verified cuts immediately and restore discipline once rival reverts.",
        verdict: "optimal",
        verdictLabel: "Sustainable Repeated Equilibrium",
        yourPayoff: "$50M/qtr sustained",
        rivalResponse: "Nimbus maintains disciplined pricing ($50M/qtr)",
        analysis:
          "Combining a transparent Most-Favored-Customer / match commitment (Class 6) with forgiving Tit-for-Tat reciprocity (Class 7) removes temptation gains while containing monitoring noise whenever δ ≥ 0.60.",
      },
    ],
    sensitivity: {
      paramLabel: "Quarterly Continuation Patience (δ)",
      unit: "",
      min: 0.35,
      max: 0.95,
      step: 0.05,
      defaultValue: 0.75,
      evaluate: (delta) => {
        const threshold = 0.6;
        const coopNpv = Math.round(50 / (1 - delta));
        const defectNpv = Math.round(74 + (delta * 34) / (1 - delta));
        if (delta >= threshold) {
          return {
            regime: "favorable",
            headline: "Tacit Pricing Discipline Is Self-Enforcing (δ ≥ δ*)",
            metricLabel: "NPV: Cooperate vs Defect",
            metricValue: `$${coopNpv}M vs $${defectNpv}M`,
            explanation: `At δ = ${delta.toFixed(2)} (above δ* = 0.60), preserving the $50M/qtr truce beats defection by +$${coopNpv - defectNpv}M in present value.`,
          };
        }
        return {
          regime: "unfavorable",
          headline: "Short-Horizon Unraveling — Defection Dominates (δ < δ*)",
          metricLabel: "NPV: Cooperate vs Defect",
          metricValue: `$${coopNpv}M vs $${defectNpv}M`,
          explanation: `At δ = ${delta.toFixed(2)} (below δ* = 0.60), future punishment carries too little weight; undercutting outperforms cooperation by +$${defectNpv - coopNpv}M.`,
        };
      },
    },
  },
  {
    id: "milestone-deals-information",
    index: "03",
    shortTitle: "Deals & Information",
    milestoneTitle: "Auctions, Bargaining & Asymmetric Information",
    requiredWeeks: [7, 8, 9, 10],
    requiredRangeLabel: "C8–C11",
    relatedLabWeekId: 9,
    sector: "Fintech & Telecom · Licensing & Tenders",
    caseTitle: "PayBridge Fintech: Runway Bargaining & Quality Signalling",
    teaserHook:
      "A high-reliability payment startup with 4 months of cash runway negotiates a $100M distribution license with a patient regional bank skeptical of unproven tech.",
    scenario:
      "PayBridge's settlement engine has a verified 99.98% uptime (High Type), generating $100M in joint value with Apex Bank. Two frictions threaten the deal: (1) PayBridge has low patience (δ₁ = 0.55) while Apex Bank is patient (δ₂ = 0.92), compressing PayBridge's Rubinstein share; (2) Apex fears hidden integration defects (Lemons problem, Class 11) and demands a steep valuation haircut.",
    boardroomPrompt:
      "How should PayBridge restructure both its bargaining leverage and its quality credibility before table offers begin?",
    options: [
      {
        id: "cash_rush",
        label: "Push for an Immediate All-Cash Upfront Valuation",
        summary: "Insist on closing within 30 days on a single fixed-price license term sheet.",
        verdict: "trap",
        verdictLabel: "Impatience & Lemons Haircut",
        yourPayoff: "~$16M (16% share)",
        rivalResponse: "Bank drags diligence and anchors near low-type price",
        analysis:
          "Under Rubinstein bargaining (Class 10), x₁* = (1 − 0.92) / (1 − 0.55 × 0.92) ≈ 16.2%. Showing cash urgency lets the patient bank extract 84% of surplus while pricing in adverse-selection risk.",
      },
      {
        id: "cheap_deck",
        label: "Present Engineering Benchmarks Without Financial Guarantees",
        summary: "Share internal test slides and ask the bank to trust the 99.98% reliability claim.",
        verdict: "suboptimal",
        verdictLabel: "Unverifiable Pooling Signal",
        yourPayoff: "~$22M (Discounted Pool)",
        rivalResponse: "Bank treats claims as cheap talk and applies pooling discount",
        analysis:
          "Any low-reliability vendor can copy slide decks at zero cost. Without a single-crossing costly signal (Class 11) that is cheap for High Types but prohibitive for Low Types, pooling persists.",
      },
      {
        id: "bridge_earnout",
        label: "Secure a Venture Bridge Line + SLA Performance Escrow & Earnouts",
        summary: "Extend cash runway to raise δ₁ → 0.88, and back uptime claims with milestone-linked SLA rebates.",
        verdict: "optimal",
        verdictLabel: "Separating Signal + Restored Patience",
        yourPayoff: "~$42M+ (42% expanded pie)",
        rivalResponse: "Bank recognizes High Type and agrees to balanced multi-issue split",
        analysis:
          "Raising δ₁ from 0.55 to 0.88 lifts Rubinstein share from 16% to ~42%. Meanwhile, an SLA uptime escrow is low-cost for a 99.98% High Type but ruinous for a Low Type — achieving clean separation (Class 11) while expanding total ZOPA.",
      },
    ],
    sensitivity: {
      paramLabel: "Startup Bargaining Patience (δ₁, Bank δ₂ = 0.92)",
      unit: "",
      min: 0.4,
      max: 0.95,
      step: 0.05,
      defaultValue: 0.85,
      evaluate: (d1) => {
        const d2 = 0.92;
        const sharePct = Math.round(((1 - d2) / (1 - d1 * d2)) * 100);
        const bankPct = 100 - sharePct;
        if (sharePct >= 35) {
          return {
            regime: "favorable",
            headline: "Balanced Surplus Capture via Extended Cash Runway",
            metricLabel: "Rubinstein Split (Startup / Bank)",
            metricValue: `${sharePct}% / ${bankPct}% ($${sharePct}M)`,
            explanation: `With δ₁ = ${d1.toFixed(2)}, PayBridge captures $${sharePct}M of the $100M cooperative surplus — eliminating distressed-runway extraction.`,
          };
        }
        if (sharePct >= 22) {
          return {
            regime: "borderline",
            headline: "Moderate Patience Asymmetry — Bundle Non-Price Terms",
            metricLabel: "Rubinstein Split (Startup / Bank)",
            metricValue: `${sharePct}% / ${bankPct}% ($${sharePct}M)`,
            explanation: `At δ₁ = ${d1.toFixed(2)}, the bank still holds significant waiting leverage (${bankPct}%). Add regional non-exclusivity or milestone warrants to expand the pie.`,
          };
        }
        return {
          regime: "unfavorable",
          headline: "Severe Runway Squeeze — Bank Captures Over 78% of Value",
          metricLabel: "Rubinstein Split (Startup / Bank)",
          metricValue: `${sharePct}% / ${bankPct}% ($${sharePct}M)`,
          explanation: `At δ₁ = ${d1.toFixed(2)}, cash urgency collapses PayBridge's Rubinstein share to $${sharePct}M. Secure bridge liquidity before negotiating valuation.`,
        };
      },
    },
  },
  {
    id: "milestone-capstone-synthesis",
    index: "04",
    shortTitle: "Capstone Synthesis",
    milestoneTitle: "Full 12-Class Executive Mastery",
    requiredWeeks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    requiredRangeLabel: "All 12 (C1–C12)",
    relatedLabWeekId: 11,
    sector: "Global EV Mobility · Full-Stack Strategy",
    caseTitle: "VoltGrid Motors: Multi-Stage Charging Standard & Supply Chain Launch",
    teaserHook:
      "Integrate all 10 strategic frameworks in one boardroom simulation spanning preemptive charging alliances, battery procurement auctions, and certified pre-owned warranties.",
    scenario:
      "VoltGrid is launching a flagship EV platform across three interconnected arenas: (1) an open vs. proprietary fast-charging network against two rival automakers; (2) a lithium battery procurement tender with 4 suppliers prone to bid rigging; and (3) a secondary used-EV resale program threatened by battery-degradation lemons discounting.",
    boardroomPrompt:
      "Which integrated architecture aligns incentives across all three strategic arenas simultaneously?",
    options: [
      {
        id: "siloed",
        label: "Proprietary Plug + Open Descending Supplier Auction + No Resale Warranty",
        summary: "Protect hardware exclusivity while using live reverse bidding to squeeze supplier margins.",
        verdict: "trap",
        verdictLabel: "Triple Incentive Failure",
        yourPayoff: "Fragmented Standard & High Resale Haircut",
        rivalResponse: "Rivals coalesce on rival plug; suppliers coordinate bids; buyers discount used EVs",
        analysis:
          "Open auctions allow bidding rings to observe and punish defectors (Class 9), proprietary plugs strand network effects (Class 4), and uncertified batteries trigger Lemons unraveling (Class 11).",
      },
      {
        id: "partial",
        label: "Open Standard + Long-Term Fixed Sole-Source Contract + Verbal Battery Claims",
        summary: "Win charging adoption quickly, then rely on a single incumbent battery vendor.",
        verdict: "suboptimal",
        verdictLabel: "Hold-Up & Hidden Quality Exposure",
        yourPayoff: "Strong Adoption, Weak Margin Protection",
        rivalResponse: "Sole supplier exploits bargaining leverage (Class 10) at renewal",
        analysis:
          "Sole-sourcing destroys your BATNA in future contract renewals (Class 10), while unbacked battery health claims fail to separate high-durability cells from degraded packs.",
      },
      {
        id: "integrated",
        label: "Open Standard Commitment + Sealed-Bid Reserve Tender + 8-Year Certified Battery Warranty",
        summary: "Anchor industry standard early, run sealed-bid tenders with a Myerson reserve price, and signal pack durability via transferable warranties.",
        verdict: "optimal",
        verdictLabel: "Full-Stack Equilibrium Architecture",
        yourPayoff: "Dominant Ecosystem + Competitive Supply + Resale Premium",
        rivalResponse: "Rivals adopt standard; suppliers bid competitively; used EV values hold",
        analysis:
          "Synthesizing the full curriculum: credible open-standard commitment locks in network coordination (C3–C6), sealed-bid tenders with reserve caps destabilize supplier cartels (C8–C9), and transferable warranties act as a separating signal (C11).",
      },
    ],
    sensitivity: {
      paramLabel: "Procurement Reserve Cap Tightness (% of Benchmark Cost)",
      unit: "%",
      min: 70,
      max: 105,
      step: 5,
      defaultValue: 85,
      evaluate: (cap) => {
        if (cap >= 80 && cap <= 92) {
          return {
            regime: "favorable",
            headline: "Optimal Myerson Reserve Zone — Maximum Supplier Surplus Extraction",
            metricLabel: "Expected Unit Savings",
            metricValue: `${100 - cap}% below baseline`,
            explanation: `A sealed-bid reserve at ${cap}% deters tacit supplier padding while keeping ≥3 qualified battery bidders active in the tender.`,
          };
        }
        if (cap < 80) {
          return {
            regime: "unfavorable",
            headline: "Exclusion Risk — Reserve Too Aggressive",
            metricLabel: "Supply Failure Risk",
            metricValue: "High (Unfilled Tender)",
            explanation: `Setting the cap at ${cap}% falls below efficient suppliers' true marginal costs, risking tender failure and costly production delays.`,
          };
        }
        return {
          regime: "borderline",
          headline: "Slack Reserve — Margin Leakage to Suppliers",
          metricLabel: "Expected Unit Savings",
          metricValue: `${Math.max(0, 100 - cap)}% below baseline`,
          explanation: `A loose ${cap}% reserve leaves surplus on the table whenever supplier competition thins.`,
        };
      },
    },
  },
];

const SOLVED_CASES_STORAGE_KEY = "stgt_milestone_cases_solved_v1";

interface StrategicMilestonesBarProps {
  curriculum: OverviewWeekItem[];
  completedWeeks: number[];
  activeScopeFilter?: CurriculumProgressFilter;
  onSelectScopeFilter?: (scope: CurriculumProgressFilter) => void;
  focusedMilestoneId?: string | null;
  focusRequestKey?: number;
  onToggleWeekCompleted: (weekId: number) => void;
  onOpenWeek: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  onOpenQuizMode: (mode: "practice" | "exam" | "mistakes", weekFilter?: number | "all") => void;
}

export const StrategicMilestonesBar: React.FC<StrategicMilestonesBarProps> = ({
  curriculum,
  completedWeeks,
  activeScopeFilter = "all",
  onSelectScopeFilter,
  focusedMilestoneId = null,
  focusRequestKey = 0,
  onToggleWeekCompleted,
  onOpenWeek,
  onOpenQuizMode,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const completedSet = useMemo(() => new Set(completedWeeks), [completedWeeks]);

  const weekById = useMemo(() => {
    const map: Record<number, OverviewWeekItem> = {};
    for (const w of curriculum) map[w.id] = w;
    return map;
  }, [curriculum]);

  const milestoneStates = useMemo(() => {
    return STRATEGIC_MILESTONE_CASES.map((m) => {
      const doneCount = m.requiredWeeks.filter((w) => completedSet.has(w)).length;
      const totalRequired = m.requiredWeeks.length;
      const unlocked = doneCount === totalRequired;
      const missingWeeks = m.requiredWeeks.filter((w) => !completedSet.has(w));
      const pct = Math.round((doneCount / Math.max(1, totalRequired)) * 100);
      return {
        milestone: m,
        doneCount,
        totalRequired,
        unlocked,
        missingWeeks,
        pct,
      };
    });
  }, [completedSet]);

  const unlockedCount = milestoneStates.filter((s) => s.unlocked).length;
  const overallProgressPct = Math.round(
    (completedWeeks.length / Math.max(1, curriculum.length)) * 100
  );

  // Default to the latest unlocked milestone, or the first pending milestone if none unlocked yet
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(() => {
    const unlockedList = milestoneStates.filter((s) => s.unlocked);
    if (unlockedList.length > 0) {
      return unlockedList[unlockedList.length - 1].milestone.id;
    }
    return STRATEGIC_MILESTONE_CASES[0].id;
  });

  // Sync selection when the user jumps here from a Milestone Gate in the vertical scroll timeline
  useEffect(() => {
    if (!focusedMilestoneId || focusRequestKey <= 0) return;
    if (STRATEGIC_MILESTONE_CASES.some((c) => c.id === focusedMilestoneId)) {
      setSelectedMilestoneId(focusedMilestoneId);
    }
  }, [focusedMilestoneId, focusRequestKey]);

  // Track newly unlocked case study transitions to trigger a gentle shine & fill animation
  const prevUnlockedIdsRef = useRef<Set<string>>(
    new Set(milestoneStates.filter((s) => s.unlocked).map((s) => s.milestone.id))
  );
  const [recentlyUnlockedId, setRecentlyUnlockedId] = useState<string | null>(null);
  const [unlockPulseKey, setUnlockPulseKey] = useState<number>(0);

  useEffect(() => {
    const currentUnlockedIds = new Set(
      milestoneStates.filter((s) => s.unlocked).map((s) => s.milestone.id)
    );
    const newlyUnlocked = milestoneStates.find(
      (s) => s.unlocked && !prevUnlockedIdsRef.current.has(s.milestone.id)
    );
    prevUnlockedIdsRef.current = currentUnlockedIds;

    if (!newlyUnlocked) return;

    setRecentlyUnlockedId(newlyUnlocked.milestone.id);
    setSelectedMilestoneId(newlyUnlocked.milestone.id);
    setUnlockPulseKey((k) => k + 1);

    const timer = window.setTimeout(() => {
      setRecentlyUnlockedId((current) =>
        current === newlyUnlocked.milestone.id ? null : current
      );
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [milestoneStates]);

  // Track user's selected decision per unlocked case study (persisted)
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem(SOLVED_CASES_STORAGE_KEY);
      if (!raw) return {};
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const valid: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
        if (typeof v === "string") valid[k] = v;
      }
      return valid;
    } catch {
      return {};
    }
  });

  // Track sensitivity slider values per case study
  const [sliderValues, setSliderValues] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    for (const c of STRATEGIC_MILESTONE_CASES) {
      init[c.id] = c.sensitivity.defaultValue;
    }
    return init;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SOLVED_CASES_STORAGE_KEY, JSON.stringify(selectedChoices));
    } catch {
      // Ignore storage write errors
    }
  }, [selectedChoices]);

  useEffect(() => {
    const handleSync = () => {
      try {
        const raw = window.localStorage.getItem(SOLVED_CASES_STORAGE_KEY);
        if (!raw) {
          setSelectedChoices({});
          return;
        }
        const parsed: unknown = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          setSelectedChoices({});
          return;
        }
        const valid: Record<string, string> = {};
        for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
          if (typeof v === "string") valid[k] = v;
        }
        setSelectedChoices(valid);
      } catch {
        // Ignore storage read errors
      }
    };
    window.addEventListener(PROGRESS_BACKUP_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(PROGRESS_BACKUP_SYNC_EVENT, handleSync);
  }, []);

  const activeState =
    milestoneStates.find((s) => s.milestone.id === selectedMilestoneId) ?? milestoneStates[0];
  const activeCase = activeState.milestone;
  const activeChoiceId = selectedChoices[activeCase.id] ?? null;
  const activeChoice = activeCase.options.find((o) => o.id === activeChoiceId) ?? null;
  const currentSliderValue =
    sliderValues[activeCase.id] ?? activeCase.sensitivity.defaultValue;
  const sensitivityEval = activeCase.sensitivity.evaluate(currentSliderValue);

  const solvedOptimalCount = useMemo(() => {
    return STRATEGIC_MILESTONE_CASES.filter((c) => {
      const chosen = selectedChoices[c.id];
      const opt = c.options.find((o) => o.id === chosen);
      return opt?.verdict === "optimal";
    }).length;
  }, [selectedChoices]);

  return (
    <section
      aria-label="Strategic Milestones progress bar and unlockable case studies"
      className="bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-5 sm:px-8 lg:px-10 py-6 sm:py-8 space-y-6"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Unlockable Executive Simulations</span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-semibold">
              {unlockedCount} of {STRATEGIC_MILESTONE_CASES.length} Unlocked
            </span>
            {solvedOptimalCount > 0 && (
              <>
                <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400 font-semibold">
                  {solvedOptimalCount} Case{solvedOptimalCount === 1 ? "" : "s"} Solved
                </span>
              </>
            )}
          </div>
          <h2 className="font-serif text-2xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight">
            Strategic Milestones
          </h2>
        </div>

        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 max-w-[46ch] leading-relaxed">
          Complete each set of related weekly modules to unlock its interactive boardroom case study
          and live equilibrium stress-test.
        </p>
      </div>

      {/* Continuous Strategic Milestones Progress Bar + D3 Pie Widget + 4 Interactive Checkpoints */}
      <div className="rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 sm:p-5 space-y-5">
        {/* Top Progress Summary: Animated D3 Pie Widget + Linear Milestone Track */}
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <CurriculumProgressPieChart
            completedCount={completedWeeks.length}
            totalCount={curriculum.length}
            activeFilter={activeScopeFilter}
            onSelectFilter={onSelectScopeFilter}
          />

          <div className="flex-1 min-w-0 space-y-2.5 md:pl-5 md:border-l md:border-stone-200/90 dark:md:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Curriculum Milestone Track
                </span>
                <AnimatePresence mode="wait">
                  {recentlyUnlockedId && (
                    <motion.span
                      key={`unlock-note-${unlockPulseKey}`}
                      role="status"
                      aria-live="polite"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -2 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="font-semibold text-emerald-700 dark:text-emerald-400"
                    >
                      · New case study unlocked:{" "}
                      {
                        STRATEGIC_MILESTONE_CASES.find((c) => c.id === recentlyUnlockedId)
                          ?.shortTitle
                      }
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                {completedWeeks.length}/{curriculum.length} modules ({overallProgressPct}%)
              </span>
            </div>

          {/* Animated Compositor Progress Rail with Gentle Unlock Shine */}
          <div className="relative">
            {/* Soft Emerald Aura Pulse on Unlock */}
            {unlockPulseKey > 0 && !prefersReducedMotion && (
              <motion.div
                key={`rail-glow-${unlockPulseKey}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.65, 0] }}
                transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -inset-1 rounded-full bg-emerald-400/25 dark:bg-emerald-400/20 blur-[3px]"
              />
            )}

            <div
              role="progressbar"
              aria-valuenow={overallProgressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Strategic Milestones progress: ${overallProgressPct}% complete, ${unlockedCount} of ${STRATEGIC_MILESTONE_CASES.length} interactive case studies unlocked`}
              className="relative h-2.5 w-full rounded-full bg-stone-200/95 dark:bg-slate-800 overflow-hidden"
            >
              {/* Smooth Filled Progress Track */}
              <motion.div
                className="relative h-full w-full origin-left rounded-full bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-500 dark:from-emerald-600 dark:via-emerald-500 dark:to-emerald-400 overflow-hidden"
                initial={false}
                animate={{ scaleX: Math.max(0, Math.min(1, overallProgressPct / 100)) }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : {
                        duration: recentlyUnlockedId ? 0.65 : 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }
                }
              />

              {/* Clipped Luminous Shine Sweep Traveling Across Filled Portion on Unlock */}
              {unlockPulseKey > 0 && !prefersReducedMotion && overallProgressPct > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden rounded-full"
                  style={{ width: `${Math.max(0, Math.min(100, overallProgressPct))}%` }}
                >
                  <motion.div
                    key={`rail-shine-${unlockPulseKey}`}
                    initial={{ x: "-120%", opacity: 0.9 }}
                    animate={{ x: "260%", opacity: [0.15, 0.95, 0.15] }}
                    transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-2/5 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                  />
                </div>
              )}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Clickable Milestone Checkpoints */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {milestoneStates.map(({ milestone, doneCount, totalRequired, unlocked, pct }) => {
            const isSelected = milestone.id === activeCase.id;
            const isJustUnlocked = milestone.id === recentlyUnlockedId;
            const isCaseSolved =
              milestone.options.find((o) => o.id === selectedChoices[milestone.id])?.verdict ===
              "optimal";

            return (
              <button
                key={milestone.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedMilestoneId(milestone.id)}
                className={`relative overflow-hidden text-left rounded-xl p-3.5 border transition-colors space-y-2.5 cursor-pointer ${
                  isSelected
                    ? unlocked
                      ? "bg-white dark:bg-slate-900 border-emerald-600/80 dark:border-emerald-500/80"
                      : "bg-white dark:bg-slate-900 border-blue-800/80 dark:border-blue-400/80"
                    : "bg-white/75 dark:bg-slate-900/60 border-stone-200/90 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900 hover:border-stone-300 dark:hover:border-slate-700"
                }`}
              >
                {/* One-Shot Subtle Archival Sheen Sweep When This Milestone Unlocks */}
                {isJustUnlocked && !prefersReducedMotion && (
                  <motion.span
                    key={`card-sheen-${unlockPulseKey}`}
                    aria-hidden="true"
                    initial={{ x: "-130%", opacity: 0 }}
                    animate={{ x: "180%", opacity: [0, 0.55, 0] }}
                    transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-3/5 -skew-x-12 bg-gradient-to-r from-transparent via-emerald-400/25 dark:via-emerald-300/20 to-transparent"
                  />
                )}

                <div className="relative flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono tabular-nums font-semibold text-slate-500 dark:text-slate-400">
                    {milestone.index} · {milestone.requiredRangeLabel}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
                      unlocked
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-stone-500 dark:text-slate-400"
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <motion.span
                          key={isJustUnlocked ? `unlock-icon-${unlockPulseKey}` : "unlock-icon"}
                          initial={
                            isJustUnlocked && !prefersReducedMotion
                              ? { scale: 0.72, opacity: 0.5 }
                              : false
                          }
                          animate={{ scale: isJustUnlocked && !prefersReducedMotion ? [0.72, 1.22, 1] : 1, opacity: 1 }}
                          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                          className="inline-flex"
                        >
                          <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                        </motion.span>
                        {isCaseSolved ? "Solved" : "Unlocked"}
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        {doneCount}/{totalRequired}
                      </>
                    )}
                  </span>
                </div>

                <div className="relative space-y-0.5">
                  <div className="font-serif text-[14.5px] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                    {milestone.shortTitle}
                  </div>
                  <div className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate">
                    {milestone.caseTitle}
                  </div>
                </div>

                {/* Mini Milestone Completion Bar with Unlock Fill & Shine */}
                <div className="relative h-1.5 w-full rounded-full bg-stone-200/90 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    className={`h-full w-full origin-left rounded-full ${
                      unlocked
                        ? "bg-emerald-600 dark:bg-emerald-400"
                        : "bg-blue-700/80 dark:bg-blue-400/80"
                    }`}
                    initial={false}
                    animate={{ scaleX: Math.max(0, Math.min(1, pct / 100)) }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.01 }
                        : {
                            duration: isJustUnlocked ? 0.55 : 0.35,
                            ease: [0.16, 1, 0.3, 1],
                          }
                    }
                  />
                  {isJustUnlocked && !prefersReducedMotion && (
                    <motion.div
                      key={`mini-shine-${unlockPulseKey}`}
                      aria-hidden="true"
                      initial={{ x: "-110%", opacity: 0.9 }}
                      animate={{ x: "230%", opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/85 to-transparent"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Milestone Interactive Case Study Stage (Locked vs Unlocked) */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${activeCase.id}-${activeState.unlocked ? "open" : "locked"}`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5]/75 dark:bg-slate-950/45 p-5 sm:p-7"
        >
          {!activeState.unlocked ? (
            /* LOCKED STATE: Transparent Requirements + Direct Module Completion Controls */
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800 dark:text-amber-400">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    Locked Case Study · Milestone {activeCase.index}
                  </span>
                  <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">{activeCase.sector}</span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-slate-950 dark:text-slate-50 leading-snug text-balance">
                  {activeCase.caseTitle}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[62ch]">
                  {activeCase.teaserHook}
                </p>

                <div className="pt-1 text-xs text-slate-600 dark:text-slate-400">
                  Complete{" "}
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                    {activeState.missingWeeks.length} more module
                    {activeState.missingWeeks.length === 1 ? "" : "s"}
                  </span>{" "}
                  in <span className="font-semibold">{activeCase.milestoneTitle}</span> to unlock
                  this interactive decision memo and live equilibrium stress-test.
                </div>
              </div>

              {/* Right: Required Weekly Modules Checklist */}
              <div className="xl:col-span-5 rounded-xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Required Weekly Modules
                  </span>
                  <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {activeState.doneCount}/{activeState.totalRequired} studied
                  </span>
                </div>

                <div className="divide-y divide-stone-200/80 dark:divide-slate-800 max-h-[240px] overflow-y-auto pr-1">
                  {activeCase.requiredWeeks.map((weekId) => {
                    const isDone = completedSet.has(weekId);
                    const weekMeta = weekById[weekId];
                    return (
                      <div
                        key={weekId}
                        className="py-2 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`font-mono tabular-nums font-semibold shrink-0 ${
                              isDone
                                ? "text-emerald-700 dark:text-emerald-400"
                                : "text-slate-500 dark:text-slate-400"
                            }`}
                          >
                            {isDone ? "✓" : "○"} {formatClassShort(weekId)}
                          </span>
                          <span
                            className={`truncate ${
                              isDone
                                ? "text-slate-500 dark:text-slate-400 line-through"
                                : "text-slate-800 dark:text-slate-200 font-medium"
                            }`}
                          >
                            {weekMeta?.title ?? formatClassLabel(weekId)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {!isDone && (
                            <button
                              type="button"
                              onClick={() => onOpenWeek(weekId, "notes")}
                              className="text-blue-800 dark:text-blue-400 hover:underline font-medium whitespace-nowrap cursor-pointer"
                            >
                              Study
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onToggleWeekCompleted(weekId)}
                            aria-pressed={isDone}
                            className={`px-2 py-1 min-h-[28px] rounded-md border text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              isDone
                                ? "bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300"
                                : "bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                            }`}
                          >
                            {isDone ? "Studied" : "Mark Done"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {activeState.missingWeeks.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onOpenWeek(activeState.missingWeeks[0], "notes")}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Continue Next Required: {formatClassLabel(activeState.missingWeeks[0])}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* UNLOCKED STATE: Interactive Executive Case Study & Live Sensitivity Sandbox */
            <div className="space-y-6">
              {/* Case Study Masthead */}
              <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4 pb-5 border-b border-stone-200/90 dark:border-slate-800">
                <div className="space-y-2 flex-1 min-w-0 max-w-[68ch]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      Unlocked Case Study · Milestone {activeCase.index}
                    </span>
                    <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">{activeCase.sector}</span>
                    <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      Requires {activeCase.requiredRangeLabel}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-slate-950 dark:text-slate-50 leading-snug text-balance">
                    {activeCase.caseTitle}
                  </h3>

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-[1.7]">
                    {activeCase.scenario}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenWeek(activeCase.relatedLabWeekId, "simulator")}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-700 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                    {formatClassLabel(activeCase.relatedLabWeekId)} Lab
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuizMode("practice", activeCase.relatedLabWeekId)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Related Drills →
                  </button>
                </div>
              </div>

              {/* Two-Zone Interactive Case Workbench */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                {/* Left Zone: Boardroom Decision Options + Equilibrium Debrief */}
                <div className="xl:col-span-7 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Boardroom Decision: {activeCase.boardroomPrompt}
                    </div>
                    {activeChoice && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedChoices((prev) => {
                            const next = { ...prev };
                            delete next[activeCase.id];
                            return next;
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        Reset
                      </button>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {activeCase.options.map((opt, idx) => {
                      const isChosen = activeChoiceId === opt.id;
                      const letter = String.fromCharCode(65 + idx);
                      const chosenBorder =
                        opt.verdict === "optimal"
                          ? "border-emerald-600 dark:border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30"
                          : opt.verdict === "suboptimal"
                            ? "border-amber-600 dark:border-amber-500 bg-amber-50/55 dark:bg-amber-950/25"
                            : "border-rose-600 dark:border-rose-500 bg-rose-50/55 dark:bg-rose-950/25";

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={isChosen}
                          onClick={() =>
                            setSelectedChoices((prev) => ({
                              ...prev,
                              [activeCase.id]: opt.id,
                            }))
                          }
                          className={`w-full text-left rounded-xl p-3.5 border transition-colors cursor-pointer ${
                            isChosen
                              ? chosenBorder
                              : "bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-800 hover:border-blue-700/60 dark:hover:border-blue-500/60"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`font-mono text-xs font-bold w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                                isChosen
                                  ? opt.verdict === "optimal"
                                    ? "bg-emerald-700 dark:bg-emerald-500 text-white dark:text-slate-950"
                                    : opt.verdict === "suboptimal"
                                      ? "bg-amber-700 dark:bg-amber-500 text-white dark:text-slate-950"
                                      : "bg-rose-700 dark:bg-rose-500 text-white"
                                  : "bg-[#F7F5F0] dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                              }`}
                            >
                              {isChosen && opt.verdict === "optimal" ? (
                                <Check className="w-3.5 h-3.5" strokeWidth={2.75} />
                              ) : (
                                letter
                              )}
                            </span>
                            <div className="space-y-0.5 min-w-0">
                              <div className="text-[13.5px] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                                {opt.label}
                              </div>
                              <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                {opt.summary}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Outcome & Game-Theoretic Debrief */}
                  <AnimatePresence mode="wait">
                    {activeChoice && (
                      <motion.div
                        key={activeChoice.id}
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -3 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span
                            className={`inline-flex items-center gap-1.5 font-semibold ${
                              activeChoice.verdict === "optimal"
                                ? "text-emerald-700 dark:text-emerald-400"
                                : activeChoice.verdict === "suboptimal"
                                  ? "text-amber-700 dark:text-amber-400"
                                  : "text-rose-700 dark:text-rose-400"
                            }`}
                          >
                            {activeChoice.verdict === "optimal" ? (
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            ) : (
                              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                            )}
                            {activeChoice.verdictLabel}
                          </span>
                          <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                            Outcome: {activeChoice.yourPayoff}
                          </span>
                        </div>

                        <div className="text-xs text-slate-600 dark:text-slate-400">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            Rival Best Response:{" "}
                          </span>
                          {activeChoice.rivalResponse}
                        </div>

                        <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed pt-2 border-t border-stone-200/80 dark:border-slate-800">
                          {activeChoice.analysis}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right Zone: Live Equilibrium Stress-Test Sandbox */}
                <div className="xl:col-span-5 rounded-xl bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 p-4 sm:p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    <SlidersHorizontal
                      className="w-3.5 h-3.5 text-blue-800 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span>Interactive Equilibrium Stress-Test</span>
                  </div>

                  <MilestoneLiveDiagram
                    caseId={activeCase.id}
                    sliderValue={currentSliderValue}
                    selectedOptionId={activeChoiceId}
                  />

                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <label
                        htmlFor={`milestone-slider-${activeCase.id}`}
                        className="font-medium text-slate-700 dark:text-slate-300"
                      >
                        {activeCase.sensitivity.paramLabel}
                      </label>
                      <span className="font-mono tabular-nums font-bold text-blue-800 dark:text-blue-400">
                        {activeCase.sensitivity.unit === "$M"
                          ? `$${currentSliderValue}M`
                          : activeCase.sensitivity.unit === "%"
                            ? `${currentSliderValue}%`
                            : currentSliderValue.toFixed(2)}
                      </span>
                    </div>
                    <input
                      id={`milestone-slider-${activeCase.id}`}
                      type="range"
                      min={activeCase.sensitivity.min}
                      max={activeCase.sensitivity.max}
                      step={activeCase.sensitivity.step}
                      value={currentSliderValue}
                      onChange={(e) =>
                        setSliderValues((prev) => ({
                          ...prev,
                          [activeCase.id]: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-blue-800 dark:accent-blue-400 cursor-pointer"
                    />
                    <div className="flex justify-between font-mono tabular-nums text-[10.5px] text-stone-500 dark:text-slate-500">
                      <span>
                        {activeCase.sensitivity.unit === "$M"
                          ? `$${activeCase.sensitivity.min}M`
                          : activeCase.sensitivity.unit === "%"
                            ? `${activeCase.sensitivity.min}%`
                            : activeCase.sensitivity.min.toFixed(2)}
                      </span>
                      <span>
                        {activeCase.sensitivity.unit === "$M"
                          ? `$${activeCase.sensitivity.max}M`
                          : activeCase.sensitivity.unit === "%"
                            ? `${activeCase.sensitivity.max}%`
                            : activeCase.sensitivity.max.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#F7F5F0]/90 dark:bg-slate-950/70 border border-stone-200/85 dark:border-slate-800 p-3.5 space-y-2">
                    <div
                      className={`text-xs font-semibold ${
                        sensitivityEval.regime === "favorable"
                          ? "text-emerald-700 dark:text-emerald-400"
                          : sensitivityEval.regime === "borderline"
                            ? "text-amber-700 dark:text-amber-400"
                            : "text-rose-700 dark:text-rose-400"
                      }`}
                    >
                      {sensitivityEval.headline}
                    </div>
                    <div className="flex items-baseline justify-between gap-2 text-xs pt-1 border-t border-stone-200/80 dark:border-slate-800">
                      <span className="text-slate-500 dark:text-slate-400">
                        {sensitivityEval.metricLabel}
                      </span>
                      <span className="font-mono tabular-nums font-semibold text-slate-950 dark:text-slate-50">
                        {sensitivityEval.metricValue}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {sensitivityEval.explanation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
