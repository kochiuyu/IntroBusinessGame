import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRightLeft, RotateCcw, SlidersHorizontal } from "lucide-react";
import type { CaseDossier } from "../data/businessCasesData";

/* ============================================================================
 * TYPES & 2x2 GAME SOLVER
 * ============================================================================ */

type PayoffCell = [number, number]; // [rowPlayerPayoff, colPlayerPayoff]
type PayoffMatrix2x2 = [[PayoffCell, PayoffCell], [PayoffCell, PayoffCell]];

interface SliderParamSpec {
  id: string;
  label: string;
  unit: string;
  prefix?: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  hint: string;
}

interface CasePayoffPreset {
  p1Label: string;
  p2Label: string;
  rowActions: [string, string]; // [Top / Strategy A, Bottom / Strategy B]
  colActions: [string, string]; // [Left / Strategy A, Right / Strategy B]
  unitPrefix: string;
  unitSuffix: string;
  sliders: [SliderParamSpec, SliderParamSpec, SliderParamSpec];
  flipPreset: {
    label: string;
    values: [number, number, number];
  };
  buildMatrix: (v0: number, v1: number, v2: number) => PayoffMatrix2x2;
}

interface EquilibriumAnalysis {
  p1BRCol0: ("top" | "bottom")[];
  p1BRCol1: ("top" | "bottom")[];
  p2BRRow0: ("left" | "right")[];
  p2BRRow1: ("left" | "right")[];
  pureNE: Array<{ row: 0 | 1; col: 0 | 1 }>;
  p1Dominant: "top" | "bottom" | null;
  p2Dominant: "left" | "right" | null;
  mixedNE: {
    p: number; // Prob P1 plays Top (row 0)
    q: number; // Prob P2 plays Left (col 0)
    eu1: number;
    eu2: number;
  } | null;
  p1ThresholdQ: number | null; // q where P1 is indifferent between Top & Bottom
  p2ThresholdP: number | null; // p where P2 is indifferent between Left & Right
  p1PrefersTopAboveQ: boolean; // direction of BR1(q)
  p2PrefersLeftAboveP: boolean; // direction of BR2(p)
  paretoOptimalCells: Array<{ row: 0 | 1; col: 0 | 1 }>;
  regimeTitle: string;
  regimeTone: "emerald" | "blue" | "amber" | "rose";
  insight: string;
}

const EPS = 1e-6;

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function solve2x2Game(
  m: PayoffMatrix2x2,
  p1Label: string,
  p2Label: string,
  rowActions: [string, string],
  colActions: [string, string]
): EquilibriumAnalysis {
  const [[TL, TR], [BL, BR]] = m;
  const [a1, a2] = TL;
  const [b1, b2] = TR;
  const [c1, c2] = BL;
  const [d1, d2] = BR;

  // Row player best responses in each column
  const p1BRCol0: ("top" | "bottom")[] =
    Math.abs(a1 - c1) < EPS ? ["top", "bottom"] : a1 > c1 ? ["top"] : ["bottom"];
  const p1BRCol1: ("top" | "bottom")[] =
    Math.abs(b1 - d1) < EPS ? ["top", "bottom"] : b1 > d1 ? ["top"] : ["bottom"];

  // Column player best responses in each row
  const p2BRRow0: ("left" | "right")[] =
    Math.abs(a2 - b2) < EPS ? ["left", "right"] : a2 > b2 ? ["left"] : ["right"];
  const p2BRRow1: ("left" | "right")[] =
    Math.abs(c2 - d2) < EPS ? ["left", "right"] : c2 > d2 ? ["left"] : ["right"];

  // Pure-strategy Nash Equilibria
  const pureNE: Array<{ row: 0 | 1; col: 0 | 1 }> = [];
  if (p1BRCol0.includes("top") && p2BRRow0.includes("left")) pureNE.push({ row: 0, col: 0 });
  if (p1BRCol1.includes("top") && p2BRRow0.includes("right")) pureNE.push({ row: 0, col: 1 });
  if (p1BRCol0.includes("bottom") && p2BRRow1.includes("left")) pureNE.push({ row: 1, col: 0 });
  if (p1BRCol1.includes("bottom") && p2BRRow1.includes("right")) pureNE.push({ row: 1, col: 1 });

  // Strict Dominance
  const p1Dominant: "top" | "bottom" | null =
    a1 > c1 + EPS && b1 > d1 + EPS
      ? "top"
      : c1 > a1 + EPS && d1 > b1 + EPS
        ? "bottom"
        : null;

  const p2Dominant: "left" | "right" | null =
    a2 > b2 + EPS && c2 > d2 + EPS
      ? "left"
      : b2 > a2 + EPS && d2 > c2 + EPS
        ? "right"
        : null;

  // Best-response indifference thresholds:
  // P1 indifferent between Top and Bottom when:
  // q*a1 + (1-q)*b1 = q*c1 + (1-q)*d1  =>  q * ((a1 - c1) - (b1 - d1)) = d1 - b1
  const denomQ = (a1 - c1) - (b1 - d1);
  let p1ThresholdQ: number | null = null;
  if (Math.abs(denomQ) > EPS) {
    const qStar = (d1 - b1) / denomQ;
    if (qStar > EPS && qStar < 1 - EPS) {
      p1ThresholdQ = qStar;
    }
  }
  const p1PrefersTopAboveQ = denomQ > 0;

  // P2 indifferent between Left and Right when:
  // p*a2 + (1-p)*c2 = p*b2 + (1-p)*d2  =>  p * ((a2 - b2) - (c2 - d2)) = d2 - c2
  const denomP = (a2 - b2) - (c2 - d2);
  let p2ThresholdP: number | null = null;
  if (Math.abs(denomP) > EPS) {
    const pStar = (d2 - c2) / denomP;
    if (pStar > EPS && pStar < 1 - EPS) {
      p2ThresholdP = pStar;
    }
  }
  const p2PrefersLeftAboveP = denomP > 0;

  let mixedNE: EquilibriumAnalysis["mixedNE"] = null;
  if (p1ThresholdQ !== null && p2ThresholdP !== null) {
    const p = p2ThresholdP;
    const q = p1ThresholdQ;
    const eu1 = q * a1 + (1 - q) * b1;
    const eu2 = p * a2 + (1 - p) * c2;
    mixedNE = { p, q, eu1, eu2 };
  }

  // Pareto-optimal cells
  const coords: Array<{ row: 0 | 1; col: 0 | 1; u1: number; u2: number }> = [
    { row: 0, col: 0, u1: a1, u2: a2 },
    { row: 0, col: 1, u1: b1, u2: b2 },
    { row: 1, col: 0, u1: c1, u2: c2 },
    { row: 1, col: 1, u1: d1, u2: d2 },
  ];
  const paretoOptimalCells = coords
    .filter(
      (cell) =>
        !coords.some(
          (other) =>
            (other.u1 >= cell.u1 - EPS && other.u2 >= cell.u2 - EPS) &&
            (other.u1 > cell.u1 + EPS || other.u2 > cell.u2 + EPS)
        )
    )
    .map(({ row, col }) => ({ row, col }));

  // Regime classification & natural-language strategic insight
  let regimeTitle = "Unique Pure-Strategy Nash Equilibrium";
  let regimeTone: EquilibriumAnalysis["regimeTone"] = "emerald";
  let insight = "";

  if (pureNE.length === 0 && mixedNE) {
    regimeTitle = "Mixed-Strategy Equilibrium (No Pure NE)";
    regimeTone = "amber";
    insight = `Incentives cycle with no stable pure-strategy resting point. ${p1Label} must randomize (${Math.round(
      mixedNE.p * 100
    )}% ${rowActions[0]}) and ${p2Label} must randomize (${Math.round(
      mixedNE.q * 100
    )}% ${colActions[0]}) to keep the rival indifferent.`;
  } else if (pureNE.length >= 2) {
    regimeTitle = mixedNE
      ? `${pureNE.length} Pure Equilibria + Mixed Tipping Point`
      : `${pureNE.length} Pure-Strategy Equilibria`;
    regimeTone = "blue";
    const neNames = pureNE
      .map((ne) => `(${rowActions[ne.row]}, ${colActions[ne.col]})`)
      .join(" and ");
    insight = mixedNE
      ? `Multiple self-enforcing equilibria exist at ${neNames}. The mixed threshold (p*=${(
          mixedNE.p * 100
        ).toFixed(0)}%, q*=${(mixedNE.q * 100).toFixed(
          0
        )}%) defines the belief tipping point separating coordination basins.`
      : `Multiple pure-strategy equilibria emerge at ${neNames}; focal norms or first-mover commitments decide which equilibrium prevails.`;
  } else if (pureNE.length === 1) {
    const ne = pureNE[0];
    const neLabel = `(${rowActions[ne.row]}, ${colActions[ne.col]})`;
    const isPareto = paretoOptimalCells.some((c) => c.row === ne.row && c.col === ne.col);

    if (p1Dominant !== null && p2Dominant !== null && !isPareto) {
      regimeTitle = "Dominant-Strategy Trap (Social Dilemma)";
      regimeTone = "rose";
      insight = `Both ${p1Label} (${rowActions[ne.row]}) and ${p2Label} (${colActions[ne.col]}) hold strictly dominant strategies converging to ${neLabel}, even though another cell yields strictly higher joint payoffs.`;
    } else if (p1Dominant !== null && p2Dominant !== null) {
      regimeTitle = "Unique Dominant-Strategy Equilibrium";
      regimeTone = "emerald";
      insight = `Both players possess strictly dominant strategies locking in ${neLabel}. Unilateral deviation strictly reduces payoffs for both ${p1Label} and ${p2Label}.`;
    } else if (!isPareto) {
      regimeTitle = "Inefficient Pure Nash Equilibrium";
      regimeTone = "amber";
      insight = `Best-response dynamics converge uniquely to ${neLabel}, leaving Pareto gains unrealized without binding contracts or repeated-game enforcement.`;
    } else {
      regimeTitle = "Unique Pareto-Efficient Nash Equilibrium";
      regimeTone = "emerald";
      insight = `Iterated best responses converge cleanly to ${neLabel}, aligning individual incentives with Pareto efficiency.`;
    }
  }

  return {
    p1BRCol0,
    p1BRCol1,
    p2BRRow0,
    p2BRRow1,
    pureNE,
    p1Dominant,
    p2Dominant,
    mixedNE,
    p1ThresholdQ,
    p2ThresholdP,
    p1PrefersTopAboveQ,
    p2PrefersLeftAboveP,
    paretoOptimalCells,
    regimeTitle,
    regimeTone,
    insight,
  };
}

/* ============================================================================
 * DOMAIN-AUTHENTIC PAYOFF MATRIX PRESETS FOR ALL BUSINESS CASES (C1–C12)
 * ============================================================================ */

function getPresetForCase(dossier: CaseDossier): CasePayoffPreset {
  switch (dossier.id) {
    case "case-0-1": // Apple iOS vs. Android
      return {
        p1Label: "Apple (iOS)",
        p2Label: "Google (Android)",
        rowActions: ["Closed Garden (30%)", "Open OS License"],
        colActions: ["Free Open OS", "Paid OS License"],
        unitPrefix: "$",
        unitSuffix: "B",
        sliders: [
          {
            id: "hw",
            label: "iOS Hardware Margin",
            unit: "$B",
            prefix: "$",
            min: 20,
            max: 100,
            step: 5,
            defaultValue: 70,
            hint: "Premium hardware profit preserved under closed ecosystem",
          },
          {
            id: "net",
            label: "Open Ad Network Gain",
            unit: "$B",
            prefix: "$",
            min: 15,
            max: 90,
            step: 5,
            defaultValue: 60,
            hint: "Google search/ad value from zero-priced OEM scale",
          },
          {
            id: "cannib",
            label: "Open-Licensing Dilution",
            unit: "$B",
            prefix: "$",
            min: 5,
            max: 50,
            step: 5,
            defaultValue: 30,
            hint: "Margin lost if Apple commoditizes hardware by opening iOS",
          },
        ],
        flipPreset: { label: "Test Weak Hardware Moat", values: [25, 65, 10] },
        buildMatrix: (hw, net, cannib) => [
          [[round1(hw), round1(net)], [round1(hw + 12), round1(net * 0.45)]],
          [[round1(hw - cannib + 8), round1(net * 0.65)], [round1(hw - cannib + 22), round1(net * 0.5)]],
        ],
      };

    case "case-0-2": // Netflix vs. Blockbuster
      return {
        p1Label: "Blockbuster",
        p2Label: "Netflix",
        rowActions: ["Defend Retail Fees", "Launch No-Fee Mail"],
        colActions: ["Scale Aggressively", "Sell to Incumbent"],
        unitPrefix: "$",
        unitSuffix: "M",
        sliders: [
          {
            id: "late",
            label: "Short-Term Late-Fee Cash",
            unit: "$M",
            prefix: "$",
            min: 100,
            max: 900,
            step: 50,
            defaultValue: 750,
            hint: "Legacy store EBITDA cannibalized if Blockbuster drops late fees",
          },
          {
            id: "capex",
            label: "Mail Logistics CapEx",
            unit: "$M",
            prefix: "$",
            min: 50,
            max: 450,
            step: 25,
            defaultValue: 250,
            hint: "Upfront fulfillment investment required to match Netflix",
          },
          {
            id: "longterm",
            label: "Long-Run Streaming Value",
            unit: "$M",
            prefix: "$",
            min: 200,
            max: 1400,
            step: 50,
            defaultValue: 550,
            hint: "Present value of surviving into the digital transition",
          },
        ],
        flipPreset: { label: "Long-Horizon Board", values: [300, 150, 1200] },
        buildMatrix: (late, capex, lt) => [
          [[round1(late * 0.55), round1(lt * 0.85)], [round1(late * 0.9), 50]],
          [[round1(lt - capex - late * 0.35), round1(lt * 0.25)], [round1(lt + 120 - capex), 110]],
        ],
      };

    case "case-1-1": // Airlines ATPCO Fare Matching
      return {
        p1Label: "American Airlines",
        p2Label: "Delta Air Lines",
        rowActions: ["Maintain $350 Fare", "Discount $150 Fare"],
        colActions: ["Maintain $350 Fare", "Discount $150 Fare"],
        unitPrefix: "$",
        unitSuffix: "M",
        sliders: [
          {
            id: "coop",
            label: "Mutual High-Fare Profit (R)",
            unit: "$M",
            prefix: "$",
            min: 20,
            max: 90,
            step: 5,
            defaultValue: 60,
            hint: "Quarterly route profit when both carriers maintain yields",
          },
          {
            id: "steal",
            label: "Unilateral Undercut Gain (T−R)",
            unit: "$M",
            prefix: "$",
            min: -15,
            max: 45,
            step: 5,
            defaultValue: 20,
            hint: "Short-term gain before rivals match (drops negative under instant ATPCO matching)",
          },
          {
            id: "war",
            label: "Mutual Price-War Payoff (P)",
            unit: "$M",
            prefix: "$",
            min: 5,
            max: 45,
            step: 5,
            defaultValue: 25,
            hint: "Route profit when both carriers slash fares",
          },
        ],
        flipPreset: { label: "Instant Auto-Matching", values: [60, -10, 25] },
        buildMatrix: (R, steal, P) => [
          [[R, R], [Math.max(0, P - 15), R + steal]],
          [[R + steal, Math.max(0, P - 15)], [P, P]],
        ],
      };

    case "case-1-2": // Coca-Cola vs. Pepsi
      return {
        p1Label: "Coca-Cola",
        p2Label: "PepsiCo",
        rowActions: ["Low Ad Spend ($2B)", "High Ad Spend ($4B)"],
        colActions: ["Low Ad Spend ($2B)", "High Ad Spend ($4B)"],
        unitPrefix: "$",
        unitSuffix: "B",
        sliders: [
          {
            id: "mutual",
            label: "Mutual Low-Ad Profit (R)",
            unit: "$B",
            prefix: "$",
            min: 5,
            max: 14,
            step: 0.5,
            defaultValue: 8,
            hint: "Operating profit if both restrain marketing budgets",
          },
          {
            id: "steal",
            label: "Share-Steal Lift",
            unit: "$B",
            prefix: "$",
            min: 0.5,
            max: 6,
            step: 0.5,
            defaultValue: 4,
            hint: "Gross profit gained by outspending a restrained rival",
          },
          {
            id: "adcost",
            label: "Incremental Ad Cost",
            unit: "$B",
            prefix: "$",
            min: 0.5,
            max: 5.5,
            step: 0.5,
            defaultValue: 2,
            hint: "Extra marketing spend to run High Ad campaign",
          },
        ],
        flipPreset: { label: "Ad Saturation (Cost > Lift)", values: [8, 1.5, 3.5] },
        buildMatrix: (R, steal, cost) => [
          [[round1(R), round1(R)], [round1(R - steal - 1), round1(R + steal - cost)]],
          [[round1(R + steal - cost), round1(R - steal - 1)], [round1(R - cost), round1(R - cost)]],
        ],
      };

    case "case-2-1": // Intel Preemptive Fab vs. AMD
      return {
        p1Label: "Intel (Incumbent)",
        p2Label: "AMD (Entrant)",
        rowActions: ["Build Excess Fab", "Normal Capacity"],
        colActions: ["Stay Out", "Enter Market"],
        unitPrefix: "$",
        unitSuffix: "B",
        sliders: [
          {
            id: "capex",
            label: "Sunk Fab CapEx (K)",
            unit: "$B",
            prefix: "$",
            min: 1,
            max: 8,
            step: 0.5,
            defaultValue: 3,
            hint: "Irreversible fab commitment lowering marginal cost of fighting",
          },
          {
            id: "monopoly",
            label: "Uncontested Margin",
            unit: "$B",
            prefix: "$",
            min: 6,
            max: 16,
            step: 0.5,
            defaultValue: 11,
            hint: "Intel's operating profit when AMD stays out",
          },
          {
            id: "entryloss",
            label: "AMD Loss vs. Excess Fab",
            unit: "$B",
            prefix: "$",
            min: -4,
            max: 3,
            step: 0.5,
            defaultValue: -2,
            hint: "AMD profit if it enters against Intel's pre-built capacity",
          },
        ],
        flipPreset: { label: "Over-Expensive Fab (K=$7B)", values: [7, 11, -2] },
        buildMatrix: (K, mono, amdFight) => [
          [[round1(mono - K), 0], [round1(mono * 0.55 - K), round1(amdFight)]],
          [[round1(mono), 0], [round1(mono * 0.52), 2.5]],
        ],
      };

    case "case-2-2": // Disney+ vs. Netflix Windowing
      return {
        p1Label: "Disney",
        p2Label: "Netflix",
        rowActions: ["Pull IP & Launch D2C", "Renew Licensing"],
        colActions: ["Scale Originals", "Bid Higher License"],
        unitPrefix: "$",
        unitSuffix: "B",
        sliders: [
          {
            id: "d2c",
            label: "D2C Subscriber LTV",
            unit: "$B",
            prefix: "$",
            min: 4,
            max: 16,
            step: 0.5,
            defaultValue: 10.5,
            hint: "Long-term enterprise value of direct Disney+ relationship",
          },
          {
            id: "foregone",
            label: "Foregone License Cash",
            unit: "$B",
            prefix: "$",
            min: 1,
            max: 7,
            step: 0.5,
            defaultValue: 3.5,
            hint: "Immediate cash sacrificed by pulling Marvel/Star Wars off Netflix",
          },
          {
            id: "orig",
            label: "Netflix Originals ROI",
            unit: "$B",
            prefix: "$",
            min: 2,
            max: 12,
            step: 0.5,
            defaultValue: 7.5,
            hint: "Netflix payoff from pivoting capital into owned IP",
          },
        ],
        flipPreset: { label: "High License Payout", values: [6.5, 6.5, 6] },
        buildMatrix: (d2c, lic, orig) => [
          [[round1(d2c - lic * 0.4), round1(orig)], [round1(d2c - lic * 0.25), round1(orig - 2.5)]],
          [[round1(lic + 2.5), round1(orig + 1.5)], [round1(lic + 4.0), round1(orig + 0.5)]],
        ],
      };

    case "case-3-1": // Tesla NACS vs. CCS
      return {
        p1Label: "Tesla",
        p2Label: "Legacy OEMs (Ford/GM)",
        rowActions: ["Open NACS Standard", "Keep Proprietary"],
        colActions: ["Adopt NACS", "Stick to CCS"],
        unitPrefix: "$",
        unitSuffix: "B",
        sliders: [
          {
            id: "bandwagon",
            label: "Unified Network Bonus",
            unit: "$B",
            prefix: "$",
            min: 2,
            max: 12,
            step: 0.5,
            defaultValue: 8,
            hint: "Shared utilization & EV adoption surge when NACS unifies market",
          },
          {
            id: "switch",
            label: "OEM Adapter / Switch Cost",
            unit: "$B",
            prefix: "$",
            min: 0.5,
            max: 7,
            step: 0.5,
            defaultValue: 2,
            hint: "Engineering & tooling cost for Ford/GM to switch ports",
          },
          {
            id: "ccs",
            label: "Standalone CCS Value",
            unit: "$B",
            prefix: "$",
            min: 1,
            max: 8,
            step: 0.5,
            defaultValue: 3.5,
            hint: "OEM payoff if sticking with fragmented CCS chargers",
          },
        ],
        flipPreset: { label: "High Switching Barrier", values: [5, 6, 5.5] },
        buildMatrix: (net, sw, ccs) => [
          [[round1(net + 2), round1(net - sw)], [round1(4.5), round1(ccs)]],
          [[round1(5.5), round1(1.5 - sw)], [round1(6), round1(ccs)]],
        ],
      };

    case "case-3-2": // SVB Bank Run Coordination
      return {
        p1Label: "VC Depositor A",
        p2Label: "VC Depositor B",
        rowActions: ["Keep Deposits", "Withdraw Now"],
        colActions: ["Keep Deposits", "Withdraw Now"],
        unitPrefix: "$",
        unitSuffix: "M",
        sliders: [
          {
            id: "safe",
            label: "Solvent Bank Return",
            unit: "$M",
            prefix: "$",
            min: 60,
            max: 140,
            step: 5,
            defaultValue: 105,
            hint: "Full deposit value + banking relationship if no run occurs",
          },
          {
            id: "early",
            label: "Early Withdrawal Recovery",
            unit: "$M",
            prefix: "$",
            min: 70,
            max: 100,
            step: 5,
            defaultValue: 95,
            hint: "Cash recovered if you wire out before liquidity dries up",
          },
          {
            id: "haircut",
            label: "Fire-Sale Late Recovery",
            unit: "$M",
            prefix: "$",
            min: 10,
            max: 85,
            step: 5,
            defaultValue: 35,
            hint: "Payoff left for a depositor who stays while others run",
          },
        ],
        flipPreset: { label: "Full Deposit Insurance", values: [105, 95, 100] },
        buildMatrix: (safe, early, late) => [
          [[safe, safe], [late, early]],
          [[early, late], [round1((early + late) / 2), round1((early + late) / 2)]],
        ],
      };

    case "case-4-1": // Amazon Algorithmic Repricing
      return {
        p1Label: "Amazon Retail Algo",
        p2Label: "3P Marketplace Seller",
        rowActions: ["Undercut Price", "Hold Margin Price"],
        colActions: ["Undercut Price", "Hold Margin Price"],
        unitPrefix: "$",
        unitSuffix: "k",
        sliders: [
          {
            id: "buybox",
            label: "Buy-Box Capture Surge",
            unit: "$k",
            prefix: "$",
            min: 20,
            max: 100,
            step: 5,
            defaultValue: 75,
            hint: "Weekly profit from winning Buy-Box while rival holds high",
          },
          {
            id: "hold",
            label: "High-Margin Baseline",
            unit: "$k",
            prefix: "$",
            min: 20,
            max: 80,
            step: 5,
            defaultValue: 55,
            hint: "Profit when capturing price-insensitive Prime buyers at list price",
          },
          {
            id: "race",
            label: "Bottom-Price Floor",
            unit: "$k",
            prefix: "$",
            min: 5,
            max: 45,
            step: 5,
            defaultValue: 20,
            hint: "Thin margin when both algorithms undercut simultaneously",
          },
        ],
        flipPreset: { label: "Pure-Price Race to Bottom", values: [85, 25, 30] },
        buildMatrix: (buybox, hold, floor) => [
          [[floor, floor], [buybox, round1(hold * 0.4)]],
          [[round1(hold * 0.85), buybox], [round1(hold * 0.9), round1(hold * 0.9)]],
        ],
      };

    case "case-4-2": // IRS Audits vs Corporate CFO (Inspection Game)
      return {
        p1Label: "IRS Enforcement",
        p2Label: "Corporate CFO",
        rowActions: ["Launch Deep Audit", "Routine Check"],
        colActions: ["Aggressive Shield", "Full Compliance"],
        unitPrefix: "$",
        unitSuffix: "M",
        sliders: [
          {
            id: "penalty",
            label: "Audit Penalty & Clawback",
            unit: "$M",
            prefix: "$",
            min: 10,
            max: 60,
            step: 5,
            defaultValue: 35,
            hint: "Back taxes + statutory penalty recovered when IRS catches a shield",
          },
          {
            id: "shield",
            label: "Uncaught Tax Shield Gain",
            unit: "$M",
            prefix: "$",
            min: 5,
            max: 35,
            step: 2.5,
            defaultValue: 15,
            hint: "Cash saved by CFO if aggressive shelter goes unaudited",
          },
          {
            id: "auditcost",
            label: "IRS Audit Resource Cost",
            unit: "$M",
            prefix: "$",
            min: 2,
            max: 24,
            step: 2,
            defaultValue: 8,
            hint: "Direct examination cost incurred by IRS per deep audit",
          },
        ],
        flipPreset: { label: "Prohibitive Audit Cost", values: [20, 15, 22] },
        buildMatrix: (pen, shield, cost) => [
          [[round1(pen - cost), round1(-pen)], [round1(-cost), 0]],
          [[round1(-shield), round1(shield)], [0, 0]],
        ],
      };

    case "case-5-1": // TSMC $32B CapEx Preemption
      return {
        p1Label: "TSMC",
        p2Label: "Samsung / Intel",
        rowActions: ["Preempt $32B Fab", "Wait on Demand"],
        colActions: ["Scale 2nm Rival Fab", "Focus Mature Nodes"],
        unitPrefix: "$",
        unitSuffix: "B",
        sliders: [
          {
            id: "lead",
            label: "Leading-Edge Profit Pool",
            unit: "$B",
            prefix: "$",
            min: 20,
            max: 65,
            step: 5,
            defaultValue: 48,
            hint: "Total AI/mobile foundry operating profit at 2nm/3nm",
          },
          {
            id: "sunk",
            label: "Preemptive CapEx Drag",
            unit: "$B",
            prefix: "$",
            min: 6,
            max: 28,
            step: 2,
            defaultValue: 14,
            hint: "Net upfront cost of locking EUV machines & cleanrooms early",
          },
          {
            id: "glut",
            label: "Rival Overcapacity Loss",
            unit: "$B",
            prefix: "$",
            min: -12,
            max: 10,
            step: 2,
            defaultValue: -6,
            hint: "Samsung/Intel payoff if both build full leading-edge capacity",
          },
        ],
        flipPreset: { label: "Subsidized Rival Entry", values: [50, 14, 8] },
        buildMatrix: (pool, sunk, rivalGlut) => [
          [[round1(pool * 0.55 - sunk), round1(rivalGlut)], [round1(pool - sunk), 5]],
          [[round1(pool * 0.4), round1(pool * 0.45)], [round1(pool * 0.65), 5]],
        ],
      };

    case "case-5-2": // AI Hyperscaler GPU Compute Commitments
      return {
        p1Label: "Hyperscaler A",
        p2Label: "Hyperscaler B",
        rowActions: ["Lock GPU Cluster", "Stay Asset-Light"],
        colActions: ["Lock GPU Cluster", "Stay Asset-Light"],
        unitPrefix: "$",
        unitSuffix: "B",
        sliders: [
          {
            id: "boom",
            label: "AI Cloud Revenue Capture",
            unit: "$B",
            prefix: "$",
            min: 15,
            max: 70,
            step: 5,
            defaultValue: 45,
            hint: "Enterprise cloud value if your firm secures scarce compute",
          },
          {
            id: "gpu",
            label: "Dedicated CapEx Commitment",
            unit: "$B",
            prefix: "$",
            min: 10,
            max: 45,
            step: 5,
            defaultValue: 20,
            hint: "Irreversible data-center + GPU cluster spend",
          },
          {
            id: "flex",
            label: "Asset-Light Fallback Profit",
            unit: "$B",
            prefix: "$",
            min: 4,
            max: 28,
            step: 2,
            defaultValue: 10,
            hint: "Steady baseline cloud margin without frontier AI CapEx",
          },
        ],
        flipPreset: { label: "AI Demand Slowdown", values: [22, 30, 18] },
        buildMatrix: (boom, gpu, flex) => [
          [[round1(boom * 0.68 - gpu), round1(boom * 0.68 - gpu)], [round1(boom - gpu), round1(flex * 0.55)]],
          [[round1(flex * 0.55), round1(boom - gpu)], [round1(flex), round1(flex)]],
        ],
      };

    case "case-6-1": // Global Container Shipping Alliances
      return {
        p1Label: "Maersk (2M)",
        p2Label: "CMA CGM / Ocean",
        rowActions: ["Blank Sailings (Hold)", "Full Capacity Dump"],
        colActions: ["Blank Sailings (Hold)", "Full Capacity Dump"],
        unitPrefix: "$",
        unitSuffix: "M",
        sliders: [
          {
            id: "hold",
            label: "Allied Rate Profit (R)",
            unit: "$M",
            prefix: "$",
            min: 30,
            max: 100,
            step: 5,
            defaultValue: 60,
            hint: "Monthly lane profit when alliances restrict supply",
          },
          {
            id: "dump",
            label: "Spot Dumping Windfall (T)",
            unit: "$M",
            prefix: "$",
            min: 45,
            max: 120,
            step: 5,
            defaultValue: 90,
            hint: "One-month profit from secretly filling vessels at discount",
          },
          {
            id: "penalty",
            label: "Retaliation NPV Cost",
            unit: "$M",
            prefix: "$",
            min: 0,
            max: 55,
            step: 5,
            defaultValue: 15,
            hint: "Discounted future loss from Grim-Trigger rate war (subtracted from defection)",
          },
        ],
        flipPreset: { label: "Strong Grim-Trigger Deterrence", values: [60, 90, 45] },
        buildMatrix: (R, T, pen) => [
          [[R, R], [12, round1(T - pen)]],
          [[round1(T - pen), 12], [25, 25]],
        ],
      };

    case "case-6-2": // 7-Eleven Japan Spatial Preemption
      return {
        p1Label: "7-Eleven Japan",
        p2Label: "FamilyMart / Lawson",
        rowActions: ["Cluster Dense Ward", "Spread Thinly"],
        colActions: ["Enter Same Ward", "Target Adjacent Ward"],
        unitPrefix: "$",
        unitSuffix: "M",
        sliders: [
          {
            id: "density",
            label: "Logistics Density Bonus",
            unit: "$M",
            prefix: "$",
            min: 10,
            max: 55,
            step: 5,
            defaultValue: 35,
            hint: "Fresh-food delivery margin gained from ward clustering",
          },
          {
            id: "cannib",
            label: "Own-Store Cannibalization",
            unit: "$M",
            prefix: "$",
            min: 2,
            max: 30,
            step: 2,
            defaultValue: 8,
            hint: "Internal sales overlap from closely spaced 7-Eleven stores",
          },
          {
            id: "rival",
            label: "Rival Entry Payoff",
            unit: "$M",
            prefix: "$",
            min: -10,
            max: 24,
            step: 2,
            defaultValue: -4,
            hint: "FamilyMart profit if entering a 7-Eleven-saturated ward",
          },
        ],
        flipPreset: { label: "Heavy Cannibalization", values: [20, 24, 6] },
        buildMatrix: (dens, cannib, riv) => [
          [[round1(dens - cannib - 6), round1(riv)], [round1(dens - cannib + 8), 10]],
          [[14, 18], [22, 12]],
        ],
      };

    case "case-7-1": // UK Offshore Wind Auction
    case "case-7-2": // US Treasury Auctions
    case "case-8-1": // Google Ads GSP Auction
    case "case-8-2": // FCC C-Band 5G Spectrum
      return {
        p1Label: dossier.players[0]?.split("(")[0].trim().slice(0, 18) || "Bidder A",
        p2Label: dossier.players[1]?.split("(")[0].trim().slice(0, 18) || "Bidder B",
        rowActions: ["Shade Bid (Disciplined)", "Bid Aggressively"],
        colActions: ["Shade Bid (Disciplined)", "Bid Aggressively"],
        unitPrefix: "$",
        unitSuffix: "M",
        sliders: [
          {
            id: "surplus",
            label: "Disciplined Win Surplus",
            unit: "$M",
            prefix: "$",
            min: 20,
            max: 100,
            step: 5,
            defaultValue: 65,
            hint: "Expected net surplus when bidders respect shading / reserve discipline",
          },
          {
            id: "curse",
            label: "Winner's Curse / Overbid Penalty",
            unit: "$M",
            prefix: "$",
            min: 0,
            max: 70,
            step: 5,
            defaultValue: 30,
            hint: "Overpayment drag when aggressive bidding outruns true asset value",
          },
          {
            id: "outbid",
            label: "Outbidding Probability Edge",
            unit: "$M",
            prefix: "$",
            min: 5,
            max: 55,
            step: 5,
            defaultValue: 35,
            hint: "Extra gross value captured by unilaterally outbidding a shaded rival",
          },
        ],
        flipPreset: { label: "Severe Winner's Curse", values: [65, 55, 25] },
        buildMatrix: (surp, curse, edge) => [
          [[round1(surp * 0.55), round1(surp * 0.55)], [8, round1(surp * 0.55 + edge - curse)]],
          [[round1(surp * 0.55 + edge - curse), 8], [round1(surp * 0.35 - curse * 0.65), round1(surp * 0.35 - curse * 0.65)]],
        ],
      };

    case "case-9-1": // Disney vs Comcast Fox Bidding War
    case "case-9-2": // Hollywood WGA vs AMPTP Strike
      return {
        p1Label: dossier.players[0]?.split("(")[0].trim().slice(0, 18) || "Party 1",
        p2Label: dossier.players[1]?.split("(")[0].trim().slice(0, 18) || "Party 2",
        rowActions: ["Settle / Concede", "Hold Out / Escalate"],
        colActions: ["Settle / Concede", "Hold Out / Escalate"],
        unitPrefix: "$",
        unitSuffix: "M",
        sliders: [
          {
            id: "pie",
            label: "Cooperative Deal Surplus",
            unit: "$M",
            prefix: "$",
            min: 40,
            max: 140,
            step: 10,
            defaultValue: 100,
            hint: "Total value preserved when both parties settle immediately",
          },
          {
            id: "leverage",
            label: "Hold-Out Extraction Bonus",
            unit: "$M",
            prefix: "$",
            min: 5,
            max: 45,
            step: 5,
            defaultValue: 25,
            hint: "Extra share captured if you hold firm while counterparty yields",
          },
          {
            id: "attrition",
            label: "Deadlock / Strike Cost",
            unit: "$M",
            prefix: "$",
            min: 10,
            max: 80,
            step: 5,
            defaultValue: 45,
            hint: "Value destroyed if both parties refuse to concede simultaneously",
          },
        ],
        flipPreset: { label: "Low Delay Friction", values: [100, 35, 15] },
        buildMatrix: (pie, lev, att) => [
          [[round1(pie / 2), round1(pie / 2)], [round1(pie / 2 - lev), round1(pie / 2 + lev)]],
          [[round1(pie / 2 + lev), round1(pie / 2 - lev)], [round1(pie / 2 - att), round1(pie / 2 - att)]],
        ],
      };

    case "case-10-1": // Carvana 150-Point & 7-Day Return
    case "case-10-2": // Credit Rating Agencies
      return {
        p1Label: dossier.players[0]?.split("(")[0].trim().slice(0, 18) || "Informed Firm",
        p2Label: dossier.players[1]?.split("(")[0].trim().slice(0, 18) || "Market / Buyer",
        rowActions: ["Costly Signal / Strict", "Cheap / Lenient"],
        colActions: ["Pay Trust Premium", "Discount / Shop"],
        unitPrefix: "$",
        unitSuffix: "k",
        sliders: [
          {
            id: "prem",
            label: "Verified Trust Premium",
            unit: "$k",
            prefix: "$",
            min: 10,
            max: 80,
            step: 5,
            defaultValue: 55,
            hint: "Extra price / fee earned when market believes quality is high",
          },
          {
            id: "sigcost",
            label: "Cost of Credible Signal",
            unit: "$k",
            prefix: "$",
            min: 5,
            max: 55,
            step: 5,
            defaultValue: 20,
            hint: "Inspection, warranty, or reputation cost to prove high quality",
          },
          {
            id: "lemon",
            label: "Buyer Lemons Risk Loss",
            unit: "$k",
            prefix: "$",
            min: 10,
            max: 70,
            step: 5,
            defaultValue: 40,
            hint: "Loss suffered by buyer who pays premium to an unverified seller",
          },
        ],
        flipPreset: { label: "Signal Too Expensive", values: [40, 48, 40] },
        buildMatrix: (prem, cost, lemon) => [
          [[round1(prem - cost), round1(prem * 0.6)], [round1(15 - cost), 20]],
          [[round1(prem), round1(20 - lemon)], [22, 24]],
        ],
      };

    default: // Case 11-1 Capstone & any fallback
      return {
        p1Label: dossier.players[0]?.split("(")[0].trim().slice(0, 18) || "Firm A",
        p2Label: dossier.players[1]?.split("(")[0].trim().slice(0, 18) || "Rival B",
        rowActions: ["Binding Signal & Cap", "Uncommitted Bid"],
        colActions: ["Cooperative Bundle", "Opportunistic Hold-Up"],
        unitPrefix: "$",
        unitSuffix: "M",
        sliders: [
          {
            id: "synergy",
            label: "Joint Contract Synergy",
            unit: "$M",
            prefix: "$",
            min: 30,
            max: 120,
            step: 5,
            defaultValue: 80,
            hint: "Value created when both firms align on verified terms",
          },
          {
            id: "safeguard",
            label: "Warranty / Safeguard Cost",
            unit: "$M",
            prefix: "$",
            min: 5,
            max: 45,
            step: 5,
            defaultValue: 15,
            hint: "Upfront cost of locking in separating warranty & reserve rules",
          },
          {
            id: "holdup",
            label: "Opportunistic Hold-Up Gain",
            unit: "$M",
            prefix: "$",
            min: 5,
            max: 50,
            step: 5,
            defaultValue: 25,
            hint: "Rival's short-run windfall from exploiting an uncommitted contract",
          },
        ],
        flipPreset: { label: "Weak Safeguards", values: [70, 38, 40] },
        buildMatrix: (syn, safe, hold) => [
          [[round1(syn * 0.6 - safe), round1(syn * 0.5)], [round1(syn * 0.4 - safe), round1(syn * 0.25)]],
          [[round1(syn * 0.55), round1(syn * 0.45)], [round1(syn * 0.25 - hold * 0.4), round1(syn * 0.45 + hold)]],
        ],
      };
  }
}

/* ============================================================================
 * COMPONENT: INTERACTIVE PAYOFF MATRIX & EQUILIBRIUM EXPLORER
 * ============================================================================ */

interface BusinessCasePayoffLabProps {
  dossier: CaseDossier;
}

export const BusinessCasePayoffLab: React.FC<BusinessCasePayoffLabProps> = ({ dossier }) => {
  const preset = useMemo(() => getPresetForCase(dossier), [dossier]);

  const [values, setValues] = useState<[number, number, number]>([
    preset.sliders[0].defaultValue,
    preset.sliders[1].defaultValue,
    preset.sliders[2].defaultValue,
  ]);

  // Reset slider parameters whenever user switches cases or weeks
  useEffect(() => {
    setValues([
      preset.sliders[0].defaultValue,
      preset.sliders[1].defaultValue,
      preset.sliders[2].defaultValue,
    ]);
  }, [dossier.id, preset]);

  const matrix = useMemo(
    () => preset.buildMatrix(values[0], values[1], values[2]),
    [preset, values]
  );

  const analysis = useMemo(
    () =>
      solve2x2Game(
        matrix,
        preset.p1Label,
        preset.p2Label,
        preset.rowActions,
        preset.colActions
      ),
    [matrix, preset]
  );

  const fmt = (n: number) => {
    const sign = n < 0 ? "−" : "";
    const abs = Math.abs(n);
    const numStr = Number.isInteger(abs) ? String(abs) : abs.toFixed(1);
    return `${sign}${preset.unitPrefix}${numStr}${preset.unitSuffix}`;
  };

  const fmtParam = (slider: SliderParamSpec, val: number) => {
    const sign = val < 0 ? "−" : "";
    return `${sign}${slider.prefix ?? ""}${Math.abs(val)}${slider.unit.replace(/^\$/, "")}`;
  };

  interface MatrixTooltipState {
    xPct: number;
    yPct: number;
    title: string;
    subtitle: string;
    rows: Array<{ label: string; value: string; tone?: "blue" | "amber" | "emerald" | "rose" | "neutral" }>;
    footer: string;
  }

  interface PhaseTooltipState {
    xPct: number;
    yPct: number;
    title: string;
    subtitle: string;
    rows: Array<{ label: string; value: string; tone?: "blue" | "amber" | "emerald" | "rose" | "neutral" }>;
    footer?: string;
  }

  const [matrixTooltip, setMatrixTooltip] = useState<MatrixTooltipState | null>(null);
  const [hoveredCellKey, setHoveredCellKey] = useState<string | null>(null);
  const [phaseTooltip, setPhaseTooltip] = useState<PhaseTooltipState | null>(null);
  const [hoveredCurve, setHoveredCurve] = useState<"br1" | "br2" | null>(null);
  const [probePoint, setProbePoint] = useState<{ p: number; q: number } | null>(null);
  const phaseSvgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    setMatrixTooltip(null);
    setHoveredCellKey(null);
    setPhaseTooltip(null);
    setHoveredCurve(null);
    setProbePoint(null);
  }, [dossier.id]);

  const activeParamSummary = `${preset.sliders[0].label.split(" ")[0]}: ${fmtParam(
    preset.sliders[0],
    values[0]
  )} · ${preset.sliders[1].label.split(" ")[0]}: ${fmtParam(
    preset.sliders[1],
    values[1]
  )} · ${preset.sliders[2].label.split(" ")[0]}: ${fmtParam(
    preset.sliders[2],
    values[2]
  )}`;

  const isDefault =
    values[0] === preset.sliders[0].defaultValue &&
    values[1] === preset.sliders[1].defaultValue &&
    values[2] === preset.sliders[2].defaultValue;

  const isPureNE = (r: 0 | 1, c: 0 | 1) =>
    analysis.pureNE.some((ne) => ne.row === r && ne.col === c);

  const isParetoOnly = (r: 0 | 1, c: 0 | 1) =>
    !isPureNE(r, c) &&
    analysis.paretoOptimalCells.some((cell) => cell.row === r && cell.col === c);

  const toneStyles: Record<
    EquilibriumAnalysis["regimeTone"],
    { box: string; title: string }
  > = {
    emerald: {
      box: "bg-emerald-50/75 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-900/60",
      title: "text-emerald-800 dark:text-emerald-300",
    },
    blue: {
      box: "bg-blue-50/75 dark:bg-blue-950/35 border-blue-200 dark:border-blue-900/60",
      title: "text-blue-800 dark:text-blue-300",
    },
    amber: {
      box: "bg-amber-50/75 dark:bg-amber-950/35 border-amber-200 dark:border-amber-900/60",
      title: "text-amber-800 dark:text-amber-300",
    },
    rose: {
      box: "bg-rose-50/75 dark:bg-rose-950/35 border-rose-200 dark:border-rose-900/60",
      title: "text-rose-800 dark:text-rose-300",
    },
  };

  /* ---- Build Best-Response Correspondence SVG Paths for Phase Plane ---- */
  // Coordinates: x = p (Prob P1 plays Top, 0..1), y = q (Prob P2 plays Left, 0..1)
  // Plot box: x from 44 to 236 (w=192), y from 184 (q=0) up to 24 (q=1) (h=160)
  const px = (p: number) => 44 + p * 192;
  const qy = (q: number) => 184 - q * 160;

  // BR1(q): maps q -> p (blue)
  const br1Path = useMemo(() => {
    if (analysis.p1ThresholdQ !== null) {
      const qt = analysis.p1ThresholdQ;
      const yT = qy(qt);
      if (analysis.p1PrefersTopAboveQ) {
        // For q < qt: p = 0; at q = qt: p in [0,1]; for q > qt: p = 1
        return `M ${px(0)} ${qy(0)} L ${px(0)} ${yT.toFixed(1)} L ${px(1)} ${yT.toFixed(1)} L ${px(1)} ${qy(1)}`;
      }
      // For q < qt: p = 1; at q = qt: p in [0,1]; for q > qt: p = 0
      return `M ${px(1)} ${qy(0)} L ${px(1)} ${yT.toFixed(1)} L ${px(0)} ${yT.toFixed(1)} L ${px(0)} ${qy(1)}`;
    }
    // Pure dominance or weak dominance:
    if (analysis.p1BRCol0.includes("top") && analysis.p1BRCol1.includes("top")) {
      return `M ${px(1)} ${qy(0)} L ${px(1)} ${qy(1)}`;
    }
    return `M ${px(0)} ${qy(0)} L ${px(0)} ${qy(1)}`;
  }, [analysis]);

  // BR2(p): maps p -> q (amber)
  const br2Path = useMemo(() => {
    if (analysis.p2ThresholdP !== null) {
      const pt = analysis.p2ThresholdP;
      const xT = px(pt);
      if (analysis.p2PrefersLeftAboveP) {
        // For p < pt: q = 0; at p = pt: q in [0,1]; for p > pt: q = 1
        return `M ${px(0)} ${qy(0)} L ${xT.toFixed(1)} ${qy(0)} L ${xT.toFixed(1)} ${qy(1)} L ${px(1)} ${qy(1)}`;
      }
      // For p < pt: q = 1; at p = pt: q in [0,1]; for p > pt: q = 0
      return `M ${px(0)} ${qy(1)} L ${xT.toFixed(1)} ${qy(1)} L ${xT.toFixed(1)} ${qy(0)} L ${px(1)} ${qy(0)}`;
    }
    if (analysis.p2BRRow0.includes("left") && analysis.p2BRRow1.includes("left")) {
      return `M ${px(0)} ${qy(1)} L ${px(1)} ${qy(1)}`;
    }
    return `M ${px(0)} ${qy(0)} L ${px(1)} ${qy(0)}`;
  }, [analysis]);

  return (
    <section
      aria-labelledby={`case-payoff-lab-${dossier.id}`}
      className="pt-5 border-t border-stone-200/90 dark:border-slate-800 space-y-5"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-blue-800 dark:text-blue-400">
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Interactive Payoff &amp; Equilibrium Sensitivity Lab</span>
          </div>
          <h5
            id={`case-payoff-lab-${dossier.id}`}
            className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50 leading-snug"
          >
            Test How Payoff Parameters Shift Equilibrium Outcomes
          </h5>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-[68ch]">
            Drag any parameter slider below to watch best-response arrows, Nash equilibria, and the mixed-strategy phase plane update live.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={() => setValues([...preset.flipPreset.values])}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg border border-blue-200 dark:border-blue-900/70 bg-blue-50/70 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 hover:bg-blue-100/80 dark:hover:bg-blue-950/70 transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" aria-hidden="true" />
            {preset.flipPreset.label}
          </button>
          <button
            type="button"
            onClick={() =>
              setValues([
                preset.sliders[0].defaultValue,
                preset.sliders[1].defaultValue,
                preset.sliders[2].defaultValue,
              ])
            }
            disabled={isDefault}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset Case
          </button>
        </div>
      </div>

      {/* Two-Zone Educational Sandbox: Visual Diagrams (Left 7 cols) + Parameter Sliders (Right 5 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT STAGE: Dynamic SVG Payoff Matrix + Best-Response Phase Plane */}
        <div className="xl:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            {/* SVG 1: Live 2x2 Payoff Matrix with Best-Response Force Arrows */}
            <div className="md:col-span-7 rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 flex flex-col justify-between space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Live Payoff Matrix &amp; Best Responses
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Hover cells or arrows
                </span>
              </div>

              <div
                className="relative"
                onMouseLeave={() => {
                  setMatrixTooltip(null);
                  setHoveredCellKey(null);
                }}
              >
                <svg
                  viewBox="0 0 430 228"
                  role="img"
                  aria-label={`Interactive 2 by 2 payoff matrix for ${preset.p1Label} versus ${preset.p2Label} showing current best responses and Nash equilibria`}
                  className="w-full h-auto block"
                >
                  <defs>
                    <marker
                      id={`arrow-blue-${dossier.id}`}
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-blue-700 dark:fill-blue-400" />
                    </marker>
                    <marker
                      id={`arrow-amber-${dossier.id}`}
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-amber-700 dark:fill-amber-400" />
                    </marker>
                  </defs>

                  {/* Column Player Header */}
                  <text
                    x="275"
                    y="18"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-amber-800 dark:fill-amber-300"
                  >
                    {preset.p2Label} (Column)
                  </text>
                  <text
                    x="208"
                    y="36"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-slate-700 dark:fill-slate-300"
                  >
                    {preset.colActions[0]}
                  </text>
                  <text
                    x="342"
                    y="36"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-slate-700 dark:fill-slate-300"
                  >
                    {preset.colActions[1]}
                  </text>

                  {/* Row Player Header */}
                  <text
                    x="64"
                    y="56"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-blue-800 dark:fill-blue-400"
                  >
                    {preset.p1Label}
                  </text>
                  <text
                    x="130"
                    y="90"
                    textAnchor="end"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-slate-700 dark:fill-slate-300"
                  >
                    {preset.rowActions[0]}
                  </text>
                  <text
                    x="130"
                    y="168"
                    textAnchor="end"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-slate-700 dark:fill-slate-300"
                  >
                    {preset.rowActions[1]}
                  </text>

                  {/* Four Interactive Matrix Cells */}
                  {([
                    { r: 0 as const, c: 0 as const, x: 144, y: 48 },
                    { r: 0 as const, c: 1 as const, x: 278, y: 48 },
                    { r: 1 as const, c: 0 as const, x: 144, y: 126 },
                    { r: 1 as const, c: 1 as const, x: 278, y: 126 },
                  ]).map(({ r, c, x, y }) => {
                    const cellKey = `${r}-${c}`;
                    const [u1, u2] = matrix[r][c];
                    const otherRow: 0 | 1 = r === 0 ? 1 : 0;
                    const otherCol: 0 | 1 = c === 0 ? 1 : 0;
                    const altU1 = matrix[otherRow][c][0];
                    const altU2 = matrix[r][otherCol][1];
                    const devGain1 = round1(altU1 - u1);
                    const devGain2 = round1(altU2 - u2);
                    const ne = isPureNE(r, c);
                    const paretoOnly = isParetoOnly(r, c);
                    const isHovered = hoveredCellKey === cellKey;
                    const p1IsBR =
                      c === 0
                        ? analysis.p1BRCol0.includes(r === 0 ? "top" : "bottom")
                        : analysis.p1BRCol1.includes(r === 0 ? "top" : "bottom");
                    const p2IsBR =
                      r === 0
                        ? analysis.p2BRRow0.includes(c === 0 ? "left" : "right")
                        : analysis.p2BRRow1.includes(c === 0 ? "left" : "right");

                    const activateCellTooltip = () => {
                      setHoveredCellKey(cellKey);
                      setMatrixTooltip({
                        xPct: ((x + 64) / 430) * 100,
                        yPct: ((y + (r === 0 ? 70 : 0)) / 228) * 100,
                        title: `${preset.rowActions[r]} × ${preset.colActions[c]}`,
                        subtitle: ne
                          ? "Pure-Strategy Nash Equilibrium (Zero profitable unilateral deviation)"
                          : paretoOnly
                            ? "Pareto-Optimal Outcome (Check unilateral deviation incentives)"
                            : "Non-Equilibrium Strategy Profile",
                        rows: [
                          {
                            label: `${preset.p1Label} Payoff`,
                            value: `${fmt(u1)} (${devGain1 > EPS ? `Deviate: +${fmt(devGain1)}` : "Best Response"})`,
                            tone: p1IsBR ? "blue" : "neutral",
                          },
                          {
                            label: `${preset.p2Label} Payoff`,
                            value: `${fmt(u2)} (${devGain2 > EPS ? `Deviate: +${fmt(devGain2)}` : "Best Response"})`,
                            tone: p2IsBR ? "amber" : "neutral",
                          },
                          {
                            label: "Joint Surplus (u₁ + u₂)",
                            value: fmt(round1(u1 + u2)),
                            tone: ne ? "emerald" : "neutral",
                          },
                        ],
                        footer: activeParamSummary,
                      });
                    };

                    return (
                      <g
                        key={cellKey}
                        tabIndex={0}
                        role="button"
                        aria-label={`Cell ${preset.rowActions[r]} versus ${preset.colActions[c]}: ${preset.p1Label} receives ${fmt(u1)}, ${preset.p2Label} receives ${fmt(u2)}`}
                        onMouseEnter={activateCellTooltip}
                        onFocus={activateCellTooltip}
                        onBlur={() => {
                          setHoveredCellKey(null);
                          setMatrixTooltip(null);
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <rect
                          x={x}
                          y={y}
                          width="128"
                          height="70"
                          rx="8"
                          className={`transition-colors duration-150 ${
                            ne
                              ? isHovered
                                ? "fill-emerald-100/95 dark:fill-emerald-950/85 stroke-emerald-700 dark:stroke-emerald-300"
                                : "fill-emerald-50/90 dark:fill-emerald-950/60 stroke-emerald-600 dark:stroke-emerald-400"
                              : isHovered
                                ? "fill-blue-50/85 dark:fill-slate-800/90 stroke-blue-700 dark:stroke-blue-400"
                                : paretoOnly
                                  ? "fill-white dark:fill-slate-900 stroke-blue-300 dark:stroke-blue-800"
                                  : "fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700"
                          }`}
                          strokeWidth={isHovered ? "2.4" : ne ? "2.1" : "1.2"}
                        />

                        {/* Payoff Pair (u1, u2) */}
                        <text
                          x={x + 64}
                          y={y + 34}
                          textAnchor="middle"
                          fontSize="13.5"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                          className="pointer-events-none"
                        >
                          <tspan
                            className={
                              p1IsBR
                                ? "fill-blue-800 dark:fill-blue-300 underline"
                                : "fill-slate-700 dark:fill-slate-300"
                            }
                          >
                            {fmt(u1)}
                          </tspan>
                          <tspan className="fill-stone-400 dark:fill-slate-600">, </tspan>
                          <tspan
                            className={
                              p2IsBR
                                ? "fill-amber-800 dark:fill-amber-300 underline"
                                : "fill-slate-700 dark:fill-slate-300"
                            }
                          >
                            {fmt(u2)}
                          </tspan>
                        </text>

                        {/* Dual-coded cell status text */}
                        <text
                          x={x + 64}
                          y={y + 55}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight={ne ? "700" : "500"}
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          className={`pointer-events-none ${
                            ne
                              ? "fill-emerald-800 dark:fill-emerald-300"
                              : paretoOnly
                                ? "fill-blue-800 dark:fill-blue-400"
                                : "fill-stone-500 dark:fill-slate-500"
                          }`}
                        >
                          {ne
                            ? "★ Nash Equilibrium"
                            : paretoOnly
                              ? "Pareto Frontier"
                              : p1IsBR
                                ? "Row Best Response"
                                : p2IsBR
                                  ? "Col Best Response"
                                  : "Dominated"}
                        </text>
                      </g>
                    );
                  })}

                  {/* Dynamic Best-Response Force Arrows with Generous Hover Hit Targets */}
                  {/* Column 0 vertical arrow (Row player incentive) */}
                  {analysis.p1BRCol0.length === 1 && (() => {
                    const prefersTop = analysis.p1BRCol0[0] === "top";
                    const winRow = prefersTop ? 0 : 1;
                    const loseRow = prefersTop ? 1 : 0;
                    const diff = round1(matrix[winRow][0][0] - matrix[loseRow][0][0]);
                    const showArrowTip = () => {
                      setHoveredCellKey(null);
                      setMatrixTooltip({
                        xPct: (208 / 430) * 100,
                        yPct: (122 / 228) * 100,
                        title: `Row Best Response vs. ${preset.colActions[0]}`,
                        subtitle: `${preset.p1Label} strictly prefers ${preset.rowActions[winRow]}`,
                        rows: [
                          { label: preset.rowActions[winRow], value: fmt(matrix[winRow][0][0]), tone: "blue" },
                          { label: preset.rowActions[loseRow], value: fmt(matrix[loseRow][0][0]), tone: "neutral" },
                          { label: "Incentive Margin", value: `+${fmt(diff)}`, tone: "emerald" },
                        ],
                        footer: activeParamSummary,
                      });
                    };
                    return (
                      <g
                        tabIndex={0}
                        role="button"
                        aria-label={`Row best response arrow in first column: ${preset.rowActions[winRow]} beats ${preset.rowActions[loseRow]} by ${fmt(diff)}`}
                        onMouseEnter={showArrowTip}
                        onFocus={showArrowTip}
                        onBlur={() => setMatrixTooltip(null)}
                        className="cursor-pointer focus:outline-none"
                      >
                        <line
                          x1="208"
                          y1="108"
                          x2="208"
                          y2="136"
                          stroke="transparent"
                          strokeWidth="16"
                        />
                        <line
                          x1="208"
                          y1={prefersTop ? "132" : "112"}
                          x2="208"
                          y2={prefersTop ? "114" : "130"}
                          className="stroke-blue-700 dark:stroke-blue-400"
                          strokeWidth="2.4"
                          markerEnd={`url(#arrow-blue-${dossier.id})`}
                        />
                      </g>
                    );
                  })()}

                  {/* Column 1 vertical arrow (Row player incentive) */}
                  {analysis.p1BRCol1.length === 1 && (() => {
                    const prefersTop = analysis.p1BRCol1[0] === "top";
                    const winRow = prefersTop ? 0 : 1;
                    const loseRow = prefersTop ? 1 : 0;
                    const diff = round1(matrix[winRow][1][0] - matrix[loseRow][1][0]);
                    const showArrowTip = () => {
                      setHoveredCellKey(null);
                      setMatrixTooltip({
                        xPct: (342 / 430) * 100,
                        yPct: (122 / 228) * 100,
                        title: `Row Best Response vs. ${preset.colActions[1]}`,
                        subtitle: `${preset.p1Label} strictly prefers ${preset.rowActions[winRow]}`,
                        rows: [
                          { label: preset.rowActions[winRow], value: fmt(matrix[winRow][1][0]), tone: "blue" },
                          { label: preset.rowActions[loseRow], value: fmt(matrix[loseRow][1][0]), tone: "neutral" },
                          { label: "Incentive Margin", value: `+${fmt(diff)}`, tone: "emerald" },
                        ],
                        footer: activeParamSummary,
                      });
                    };
                    return (
                      <g
                        tabIndex={0}
                        role="button"
                        aria-label={`Row best response arrow in second column: ${preset.rowActions[winRow]} beats ${preset.rowActions[loseRow]} by ${fmt(diff)}`}
                        onMouseEnter={showArrowTip}
                        onFocus={showArrowTip}
                        onBlur={() => setMatrixTooltip(null)}
                        className="cursor-pointer focus:outline-none"
                      >
                        <line
                          x1="342"
                          y1="108"
                          x2="342"
                          y2="136"
                          stroke="transparent"
                          strokeWidth="16"
                        />
                        <line
                          x1="342"
                          y1={prefersTop ? "132" : "112"}
                          x2="342"
                          y2={prefersTop ? "114" : "130"}
                          className="stroke-blue-700 dark:stroke-blue-400"
                          strokeWidth="2.4"
                          markerEnd={`url(#arrow-blue-${dossier.id})`}
                        />
                      </g>
                    );
                  })()}

                  {/* Row 0 horizontal arrow (Col player incentive) */}
                  {analysis.p2BRRow0.length === 1 && (() => {
                    const prefersLeft = analysis.p2BRRow0[0] === "left";
                    const winCol = prefersLeft ? 0 : 1;
                    const loseCol = prefersLeft ? 1 : 0;
                    const diff = round1(matrix[0][winCol][1] - matrix[0][loseCol][1]);
                    const showArrowTip = () => {
                      setHoveredCellKey(null);
                      setMatrixTooltip({
                        xPct: (275 / 430) * 100,
                        yPct: (83 / 228) * 100,
                        title: `Column Best Response vs. ${preset.rowActions[0]}`,
                        subtitle: `${preset.p2Label} strictly prefers ${preset.colActions[winCol]}`,
                        rows: [
                          { label: preset.colActions[winCol], value: fmt(matrix[0][winCol][1]), tone: "amber" },
                          { label: preset.colActions[loseCol], value: fmt(matrix[0][loseCol][1]), tone: "neutral" },
                          { label: "Incentive Margin", value: `+${fmt(diff)}`, tone: "emerald" },
                        ],
                        footer: activeParamSummary,
                      });
                    };
                    return (
                      <g
                        tabIndex={0}
                        role="button"
                        aria-label={`Column best response arrow in top row: ${preset.colActions[winCol]} beats ${preset.colActions[loseCol]} by ${fmt(diff)}`}
                        onMouseEnter={showArrowTip}
                        onFocus={showArrowTip}
                        onBlur={() => setMatrixTooltip(null)}
                        className="cursor-pointer focus:outline-none"
                      >
                        <line
                          x1="264"
                          y1="83"
                          x2="286"
                          y2="83"
                          stroke="transparent"
                          strokeWidth="16"
                        />
                        <line
                          x1={prefersLeft ? "282" : "268"}
                          y1="83"
                          x2={prefersLeft ? "269" : "281"}
                          y2="83"
                          className="stroke-amber-700 dark:stroke-amber-400"
                          strokeWidth="2.4"
                          markerEnd={`url(#arrow-amber-${dossier.id})`}
                        />
                      </g>
                    );
                  })()}

                  {/* Row 1 horizontal arrow (Col player incentive) */}
                  {analysis.p2BRRow1.length === 1 && (() => {
                    const prefersLeft = analysis.p2BRRow1[0] === "left";
                    const winCol = prefersLeft ? 0 : 1;
                    const loseCol = prefersLeft ? 1 : 0;
                    const diff = round1(matrix[1][winCol][1] - matrix[1][loseCol][1]);
                    const showArrowTip = () => {
                      setHoveredCellKey(null);
                      setMatrixTooltip({
                        xPct: (275 / 430) * 100,
                        yPct: (161 / 228) * 100,
                        title: `Column Best Response vs. ${preset.rowActions[1]}`,
                        subtitle: `${preset.p2Label} strictly prefers ${preset.colActions[winCol]}`,
                        rows: [
                          { label: preset.colActions[winCol], value: fmt(matrix[1][winCol][1]), tone: "amber" },
                          { label: preset.colActions[loseCol], value: fmt(matrix[1][loseCol][1]), tone: "neutral" },
                          { label: "Incentive Margin", value: `+${fmt(diff)}`, tone: "emerald" },
                        ],
                        footer: activeParamSummary,
                      });
                    };
                    return (
                      <g
                        tabIndex={0}
                        role="button"
                        aria-label={`Column best response arrow in bottom row: ${preset.colActions[winCol]} beats ${preset.colActions[loseCol]} by ${fmt(diff)}`}
                        onMouseEnter={showArrowTip}
                        onFocus={showArrowTip}
                        onBlur={() => setMatrixTooltip(null)}
                        className="cursor-pointer focus:outline-none"
                      >
                        <line
                          x1="264"
                          y1="161"
                          x2="286"
                          y2="161"
                          stroke="transparent"
                          strokeWidth="16"
                        />
                        <line
                          x1={prefersLeft ? "282" : "268"}
                          y1="161"
                          x2={prefersLeft ? "269" : "281"}
                          y2="161"
                          className="stroke-amber-700 dark:stroke-amber-400"
                          strokeWidth="2.4"
                          markerEnd={`url(#arrow-amber-${dossier.id})`}
                        />
                      </g>
                    );
                  })()}

                  {/* Legend Footer */}
                  <text
                    x="144"
                    y="216"
                    fontSize="9"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-slate-600 dark:fill-slate-400"
                  >
                    Underlined payoffs &amp; arrows show best responses. Hover for exact deltas.
                  </text>
                </svg>

                {/* Floating High-Contrast Matrix Tooltip */}
                {matrixTooltip && (
                  <div
                    role="tooltip"
                    style={{
                      left: `${Math.min(72, Math.max(28, matrixTooltip.xPct))}%`,
                      top: matrixTooltip.yPct > 52 ? undefined : `${Math.min(82, matrixTooltip.yPct + 4)}%`,
                      bottom: matrixTooltip.yPct > 52 ? `${Math.min(82, 100 - matrixTooltip.yPct + 6)}%` : undefined,
                    }}
                    className="pointer-events-none absolute z-30 -translate-x-1/2 w-64 max-w-[92%] rounded-lg bg-slate-950/95 dark:bg-slate-900/98 text-stone-100 border border-slate-700/90 shadow-lg px-3 py-2.5 text-[11px] space-y-1.5"
                  >
                    <div className="space-y-0.5">
                      <div className="font-semibold text-white leading-snug">
                        {matrixTooltip.title}
                      </div>
                      <div className="text-[10.5px] text-slate-300 leading-snug">
                        {matrixTooltip.subtitle}
                      </div>
                    </div>
                    <div className="space-y-1 pt-1 border-t border-slate-800">
                      {matrixTooltip.rows.map((row) => (
                        <div key={row.label} className="flex items-baseline justify-between gap-2">
                          <span className="text-slate-300 truncate">{row.label}</span>
                          <span
                            className={`font-mono tabular-nums font-semibold shrink-0 ${
                              row.tone === "blue"
                                ? "text-blue-300"
                                : row.tone === "amber"
                                  ? "text-amber-300"
                                  : row.tone === "emerald"
                                    ? "text-emerald-300"
                                    : row.tone === "rose"
                                      ? "text-rose-300"
                                      : "text-stone-200"
                            }`}
                          >
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-1 border-t border-slate-800 font-mono tabular-nums text-[10px] text-slate-400 truncate">
                      {matrixTooltip.footer}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* SVG 2: Live Best-Response Correspondence Phase Plane (p vs q) */}
            <div className="md:col-span-5 rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 flex flex-col justify-between space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Best-Response Phase Plane
                </span>
                <span className="font-mono text-[11px] text-blue-800 dark:text-blue-400 tabular-nums">
                  {analysis.mixedNE
                    ? `p*=${analysis.mixedNE.p.toFixed(2)}, q*=${analysis.mixedNE.q.toFixed(2)}`
                    : `${analysis.pureNE.length} Pure NE`}
                </span>
              </div>

              <div
                className="relative"
                onMouseLeave={() => {
                  setPhaseTooltip(null);
                  setHoveredCurve(null);
                  setProbePoint(null);
                }}
              >
                <svg
                  ref={phaseSvgRef}
                  viewBox="0 0 264 224"
                  role="img"
                  aria-label="Best-response correspondence curves plotting Row player probability p versus Column player probability q"
                  className="w-full h-auto block"
                >
                  {/* Strategy Space Square [0,1]x[0,1] with Live Belief Crosshair Probe */}
                  <rect
                    x="44"
                    y="24"
                    width="192"
                    height="160"
                    className="fill-white dark:fill-slate-900 stroke-stone-300 dark:stroke-slate-700 cursor-crosshair"
                    strokeWidth="1.2"
                    onMouseMove={(e) => {
                      if (!phaseSvgRef.current) return;
                      const rect = phaseSvgRef.current.getBoundingClientRect();
                      const svgX = ((e.clientX - rect.left) / rect.width) * 264;
                      const svgY = ((e.clientY - rect.top) / rect.height) * 224;
                      const p = Math.min(1, Math.max(0, (svgX - 44) / 192));
                      const q = Math.min(1, Math.max(0, (184 - svgY) / 160));
                      setHoveredCurve(null);
                      setProbePoint({ p, q });

                      const [[TL, TR], [BL, BR]] = matrix;
                      const eu1Top = round1(q * TL[0] + (1 - q) * TR[0]);
                      const eu1Bot = round1(q * BL[0] + (1 - q) * BR[0]);
                      const eu2Left = round1(p * TL[1] + (1 - p) * BL[1]);
                      const eu2Right = round1(p * TR[1] + (1 - p) * BR[1]);

                      setPhaseTooltip({
                        xPct: (svgX / 264) * 100,
                        yPct: (svgY / 224) * 100,
                        title: `Belief Probe: p=${Math.round(p * 100)}%, q=${Math.round(q * 100)}%`,
                        subtitle: "Expected payoffs at hovered mixed beliefs",
                        rows: [
                          {
                            label: `E[u₁(${preset.rowActions[0].slice(0, 12)})]`,
                            value: fmt(eu1Top),
                            tone: eu1Top >= eu1Bot ? "blue" : "neutral",
                          },
                          {
                            label: `E[u₁(${preset.rowActions[1].slice(0, 12)})]`,
                            value: fmt(eu1Bot),
                            tone: eu1Bot > eu1Top ? "blue" : "neutral",
                          },
                          {
                            label: `E[u₂(${preset.colActions[0].slice(0, 12)})]`,
                            value: fmt(eu2Left),
                            tone: eu2Left >= eu2Right ? "amber" : "neutral",
                          },
                          {
                            label: `E[u₂(${preset.colActions[1].slice(0, 12)})]`,
                            value: fmt(eu2Right),
                            tone: eu2Right > eu2Left ? "amber" : "neutral",
                          },
                        ],
                      });
                    }}
                  />

                  {/* Midpoint Gridlines */}
                  <line
                    x1={px(0.5)}
                    y1="24"
                    x2={px(0.5)}
                    y2="184"
                    className="stroke-stone-200 dark:stroke-slate-800 pointer-events-none"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                  <line
                    x1="44"
                    y1={qy(0.5)}
                    x2="236"
                    y2={qy(0.5)}
                    className="stroke-stone-200 dark:stroke-slate-800 pointer-events-none"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />

                  {/* Live Hover Crosshair */}
                  {probePoint && (
                    <g className="pointer-events-none">
                      <line
                        x1={px(probePoint.p)}
                        y1="24"
                        x2={px(probePoint.p)}
                        y2="184"
                        className="stroke-slate-400/70 dark:stroke-slate-500/70"
                        strokeDasharray="2 2"
                        strokeWidth="1"
                      />
                      <line
                        x1="44"
                        y1={qy(probePoint.q)}
                        x2="236"
                        y2={qy(probePoint.q)}
                        className="stroke-slate-400/70 dark:stroke-slate-500/70"
                        strokeDasharray="2 2"
                        strokeWidth="1"
                      />
                      <circle
                        cx={px(probePoint.p)}
                        cy={qy(probePoint.q)}
                        r="3.2"
                        className="fill-slate-900 dark:fill-white"
                      />
                    </g>
                  )}

                  {/* BR1(q) — Row Player Best-Response Step Function (Blue) + Hit Area */}
                  <g
                    tabIndex={0}
                    role="button"
                    aria-label={`${preset.p1Label} best-response curve BR1 of q`}
                    className="cursor-pointer focus:outline-none"
                    onMouseEnter={() => {
                      setProbePoint(null);
                      setHoveredCurve("br1");
                      const qt = analysis.p1ThresholdQ;
                      const [[TL, TR], [BL, BR]] = matrix;
                      const indiffPayoff =
                        qt !== null ? round1(qt * TL[0] + (1 - qt) * TR[0]) : null;
                      setPhaseTooltip({
                        xPct: 50,
                        yPct: qt !== null ? (qy(qt) / 224) * 100 : 45,
                        title: `BR₁(q) · ${preset.p1Label} Best Response`,
                        subtitle:
                          qt !== null
                            ? `Indifference switches at q* = ${(qt * 100).toFixed(1)}%`
                            : analysis.p1Dominant
                              ? `Strictly Dominant: ${preset.rowActions[analysis.p1Dominant === "top" ? 0 : 1]}`
                              : "Weakly dominant response",
                        rows:
                          qt !== null && indiffPayoff !== null
                            ? [
                                { label: "Threshold q*", value: `${(qt * 100).toFixed(1)}%`, tone: "blue" },
                                { label: "Indifferent E[u₁]", value: fmt(indiffPayoff), tone: "emerald" },
                                {
                                  label: analysis.p1PrefersTopAboveQ ? "If q > q*" : "If q < q*",
                                  value: `Play ${preset.rowActions[0]}`,
                                  tone: "blue",
                                },
                              ]
                            : [
                                { label: `vs. ${preset.colActions[0].slice(0, 12)}`, value: `${fmt(TL[0])} vs ${fmt(BL[0])}`, tone: "blue" },
                                { label: `vs. ${preset.colActions[1].slice(0, 12)}`, value: `${fmt(TR[0])} vs ${fmt(BR[0])}`, tone: "blue" },
                              ],
                        footer: activeParamSummary,
                      });
                    }}
                    onFocus={() => {
                      setHoveredCurve("br1");
                      const qt = analysis.p1ThresholdQ;
                      setPhaseTooltip({
                        xPct: 50,
                        yPct: 45,
                        title: `BR₁(q) · ${preset.p1Label} Best Response`,
                        subtitle:
                          qt !== null
                            ? `Indifference threshold q* = ${(qt * 100).toFixed(1)}%`
                            : `Dominant strategy across all rival beliefs`,
                        rows: [{ label: "Active Parameters", value: activeParamSummary, tone: "blue" }],
                      });
                    }}
                    onBlur={() => {
                      setHoveredCurve(null);
                      setPhaseTooltip(null);
                    }}
                  >
                    <path d={br1Path} fill="none" stroke="transparent" strokeWidth="14" />
                    <path
                      d={br1Path}
                      fill="none"
                      className="stroke-blue-700 dark:stroke-blue-400 transition-all duration-150"
                      strokeWidth={hoveredCurve === "br1" ? "4.4" : "3"}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* BR2(p) — Column Player Best-Response Step Function (Amber) + Hit Area */}
                  <g
                    tabIndex={0}
                    role="button"
                    aria-label={`${preset.p2Label} best-response curve BR2 of p`}
                    className="cursor-pointer focus:outline-none"
                    onMouseEnter={() => {
                      setProbePoint(null);
                      setHoveredCurve("br2");
                      const pt = analysis.p2ThresholdP;
                      const [[TL, TR], [BL, BR]] = matrix;
                      const indiffPayoff =
                        pt !== null ? round1(pt * TL[1] + (1 - pt) * BL[1]) : null;
                      setPhaseTooltip({
                        xPct: pt !== null ? (px(pt) / 264) * 100 : 50,
                        yPct: 48,
                        title: `BR₂(p) · ${preset.p2Label} Best Response`,
                        subtitle:
                          pt !== null
                            ? `Indifference switches at p* = ${(pt * 100).toFixed(1)}%`
                            : analysis.p2Dominant
                              ? `Strictly Dominant: ${preset.colActions[analysis.p2Dominant === "left" ? 0 : 1]}`
                              : "Weakly dominant response",
                        rows:
                          pt !== null && indiffPayoff !== null
                            ? [
                                { label: "Threshold p*", value: `${(pt * 100).toFixed(1)}%`, tone: "amber" },
                                { label: "Indifferent E[u₂]", value: fmt(indiffPayoff), tone: "emerald" },
                                {
                                  label: analysis.p2PrefersLeftAboveP ? "If p > p*" : "If p < p*",
                                  value: `Play ${preset.colActions[0]}`,
                                  tone: "amber",
                                },
                              ]
                            : [
                                { label: `vs. ${preset.rowActions[0].slice(0, 12)}`, value: `${fmt(TL[1])} vs ${fmt(TR[1])}`, tone: "amber" },
                                { label: `vs. ${preset.rowActions[1].slice(0, 12)}`, value: `${fmt(BL[1])} vs ${fmt(BR[1])}`, tone: "amber" },
                              ],
                        footer: activeParamSummary,
                      });
                    }}
                    onFocus={() => {
                      setHoveredCurve("br2");
                      const pt = analysis.p2ThresholdP;
                      setPhaseTooltip({
                        xPct: 50,
                        yPct: 48,
                        title: `BR₂(p) · ${preset.p2Label} Best Response`,
                        subtitle:
                          pt !== null
                            ? `Indifference threshold p* = ${(pt * 100).toFixed(1)}%`
                            : `Dominant strategy across all rival beliefs`,
                        rows: [{ label: "Active Parameters", value: activeParamSummary, tone: "amber" }],
                      });
                    }}
                    onBlur={() => {
                      setHoveredCurve(null);
                      setPhaseTooltip(null);
                    }}
                  >
                    <path d={br2Path} fill="none" stroke="transparent" strokeWidth="14" />
                    <path
                      d={br2Path}
                      fill="none"
                      className="stroke-amber-600 dark:stroke-amber-400 transition-all duration-150"
                      strokeWidth={hoveredCurve === "br2" ? "3.8" : "2.5"}
                      strokeDasharray="5 3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Pure NE Corner Intersections */}
                  {analysis.pureNE.map((ne) => {
                    const pCoord = ne.row === 0 ? 1 : 0;
                    const qCoord = ne.col === 0 ? 1 : 0;
                    const [u1, u2] = matrix[ne.row][ne.col];
                    const showPureTip = () => {
                      setProbePoint(null);
                      setHoveredCurve(null);
                      setPhaseTooltip({
                        xPct: (px(pCoord) / 264) * 100,
                        yPct: (qy(qCoord) / 224) * 100,
                        title: `Pure Nash Equilibrium (p=${pCoord}, q=${qCoord})`,
                        subtitle: `${preset.rowActions[ne.row]} × ${preset.colActions[ne.col]}`,
                        rows: [
                          { label: preset.p1Label, value: fmt(u1), tone: "blue" },
                          { label: preset.p2Label, value: fmt(u2), tone: "amber" },
                          { label: "Joint Payoff", value: fmt(round1(u1 + u2)), tone: "emerald" },
                        ],
                        footer: activeParamSummary,
                      });
                    };
                    return (
                      <g
                        key={`ne-${ne.row}-${ne.col}`}
                        tabIndex={0}
                        role="button"
                        aria-label={`Pure Nash Equilibrium at p=${pCoord}, q=${qCoord}: payoffs ${fmt(u1)} and ${fmt(u2)}`}
                        onMouseEnter={showPureTip}
                        onFocus={showPureTip}
                        onBlur={() => setPhaseTooltip(null)}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle cx={px(pCoord)} cy={qy(qCoord)} r="13" fill="transparent" />
                        <circle
                          cx={px(pCoord)}
                          cy={qy(qCoord)}
                          r="6.5"
                          className="fill-emerald-700 dark:fill-emerald-400 stroke-white dark:stroke-slate-950"
                          strokeWidth="2"
                        />
                      </g>
                    );
                  })}

                  {/* Interior Mixed-Strategy NE Intersection */}
                  {analysis.mixedNE && (() => {
                    const m = analysis.mixedNE;
                    const showMixedTip = () => {
                      setProbePoint(null);
                      setHoveredCurve(null);
                      setPhaseTooltip({
                        xPct: (px(m.p) / 264) * 100,
                        yPct: (qy(m.q) / 224) * 100,
                        title: "Mixed-Strategy Nash Equilibrium",
                        subtitle: "Exact indifference crossing of BR₁(q) and BR₂(p)",
                        rows: [
                          { label: `p* (${preset.rowActions[0].slice(0, 12)})`, value: `${(m.p * 100).toFixed(1)}%`, tone: "blue" },
                          { label: `q* (${preset.colActions[0].slice(0, 12)})`, value: `${(m.q * 100).toFixed(1)}%`, tone: "amber" },
                          { label: "Expected E[u₁], E[u₂]", value: `${fmt(round1(m.eu1))}, ${fmt(round1(m.eu2))}`, tone: "rose" },
                        ],
                        footer: activeParamSummary,
                      });
                    };
                    return (
                      <g
                        tabIndex={0}
                        role="button"
                        aria-label={`Mixed strategy Nash equilibrium at p equals ${(m.p * 100).toFixed(1)} percent and q equals ${(m.q * 100).toFixed(1)} percent`}
                        onMouseEnter={showMixedTip}
                        onFocus={showMixedTip}
                        onBlur={() => setPhaseTooltip(null)}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle cx={px(m.p)} cy={qy(m.q)} r="13" fill="transparent" />
                        <circle
                          cx={px(m.p)}
                          cy={qy(m.q)}
                          r="6"
                          className="fill-rose-600 dark:fill-rose-400 stroke-white dark:stroke-slate-950"
                          strokeWidth="2"
                        />
                        <text
                          x={Math.min(182, Math.max(54, px(m.p) + 9))}
                          y={Math.max(40, qy(m.q) - 8)}
                          fontSize="9"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                          className="fill-rose-700 dark:fill-rose-300 pointer-events-none"
                        >
                          ({Math.round(m.p * 100)}%, {Math.round(m.q * 100)}%)
                        </text>
                      </g>
                    );
                  })()}

                  {/* Axis Ticks & Labels */}
                  <text x="38" y="28" textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">1</text>
                  <text x="38" y="187" textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0</text>
                  <text x="44" y="198" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">0</text>
                  <text x="236" y="198" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" className="fill-stone-500 dark:fill-slate-400">1</text>

                  <text
                    x="140"
                    y="214"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    className="fill-blue-800 dark:fill-blue-400"
                  >
                    p = P({preset.rowActions[0].slice(0, 16)})
                  </text>
                  <text
                    x="14"
                    y="104"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    transform="rotate(-90 14 104)"
                    className="fill-amber-800 dark:fill-amber-300"
                  >
                    q = P({preset.colActions[0].slice(0, 16)})
                  </text>
                  <text x="44" y="15" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-blue-800 dark:fill-blue-400">
                    — BR₁(q)
                  </text>
                  <text x="104" y="15" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-amber-800 dark:fill-amber-300">
                    -- BR₂(p)
                  </text>
                  <text x="164" y="15" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif" className="fill-emerald-800 dark:fill-emerald-300">
                    ● NE
                  </text>
                </svg>

                {/* Floating High-Contrast Phase Plane Tooltip */}
                {phaseTooltip && (
                  <div
                    role="tooltip"
                    style={{
                      left: `${Math.min(58, Math.max(42, phaseTooltip.xPct))}%`,
                      top: phaseTooltip.yPct > 55 ? undefined : `${Math.min(72, phaseTooltip.yPct + 8)}%`,
                      bottom: phaseTooltip.yPct > 55 ? `${Math.min(76, 100 - phaseTooltip.yPct + 8)}%` : undefined,
                    }}
                    className="pointer-events-none absolute z-30 -translate-x-1/2 w-56 max-w-[94%] rounded-lg bg-slate-950/95 dark:bg-slate-900/98 text-stone-100 border border-slate-700/90 shadow-lg px-3 py-2.5 text-[11px] space-y-1.5"
                  >
                    <div className="space-y-0.5">
                      <div className="font-semibold text-white leading-snug">
                        {phaseTooltip.title}
                      </div>
                      <div className="text-[10px] text-slate-300 leading-snug">
                        {phaseTooltip.subtitle}
                      </div>
                    </div>
                    <div className="space-y-1 pt-1 border-t border-slate-800">
                      {phaseTooltip.rows.map((row) => (
                        <div key={row.label} className="flex items-baseline justify-between gap-2">
                          <span className="text-slate-300 truncate">{row.label}</span>
                          <span
                            className={`font-mono tabular-nums font-semibold shrink-0 ${
                              row.tone === "blue"
                                ? "text-blue-300"
                                : row.tone === "amber"
                                  ? "text-amber-300"
                                  : row.tone === "emerald"
                                    ? "text-emerald-300"
                                    : row.tone === "rose"
                                      ? "text-rose-300"
                                      : "text-stone-200"
                            }`}
                          >
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                    {phaseTooltip.footer && (
                      <div className="pt-1 border-t border-slate-800 font-mono tabular-nums text-[10px] text-slate-400 truncate">
                        {phaseTooltip.footer}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Live Equilibrium Diagnosis Strip */}
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border p-4 space-y-1.5 ${toneStyles[analysis.regimeTone].box}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className={`font-semibold ${toneStyles[analysis.regimeTone].title}`}>
                Equilibrium Regime: {analysis.regimeTitle}
              </span>
              <span className="font-mono tabular-nums text-[11px] text-slate-700 dark:text-slate-300">
                {analysis.p1Dominant !== null && `Row Dom: ${preset.rowActions[analysis.p1Dominant === "top" ? 0 : 1]}`}
                {analysis.p1Dominant !== null && analysis.p2Dominant !== null && " · "}
                {analysis.p2Dominant !== null && `Col Dom: ${preset.colActions[analysis.p2Dominant === "left" ? 0 : 1]}`}
                {analysis.p1Dominant === null && analysis.p2Dominant === null && "No Strict Dominance"}
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
              {analysis.insight}
            </p>
          </div>
        </div>

        {/* RIGHT CONTROL DECK: Three Live Payoff Parameter Sliders */}
        <div className="xl:col-span-4 rounded-xl bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200/90 dark:border-slate-800 pb-2.5 text-xs">
            <span className="font-semibold text-slate-950 dark:text-slate-100">
              Payoff Matrix Parameters
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Live Sensitivity
            </span>
          </div>

          <div className="space-y-4">
            {preset.sliders.map((slider, idx) => {
              const val = values[idx];
              const sliderId = `case-slider-${dossier.id}-${slider.id}`;
              return (
                <div key={slider.id} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <label
                      htmlFor={sliderId}
                      className="font-medium text-slate-800 dark:text-slate-200"
                    >
                      {slider.label}
                    </label>
                    <span className="font-mono tabular-nums font-bold text-blue-800 dark:text-blue-400 shrink-0">
                      {val < 0 ? "−" : ""}
                      {slider.prefix ?? ""}
                      {Math.abs(val)}
                      {slider.unit.replace(/^\$/, "")}
                    </span>
                  </div>
                  <input
                    id={sliderId}
                    type="range"
                    min={slider.min}
                    max={slider.max}
                    step={slider.step}
                    value={val}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setValues((prev) => {
                        const copy: [number, number, number] = [prev[0], prev[1], prev[2]];
                        copy[idx] = next;
                        return copy;
                      });
                    }}
                    className="w-full accent-blue-800 dark:accent-blue-400 cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-slate-400 font-mono tabular-nums">
                    <span>
                      {slider.min < 0 ? "−" : ""}
                      {slider.prefix ?? ""}
                      {Math.abs(slider.min)}
                      {slider.unit.replace(/^\$/, "")}
                    </span>
                    <span>
                      {slider.max < 0 ? "−" : ""}
                      {slider.prefix ?? ""}
                      {Math.abs(slider.max)}
                      {slider.unit.replace(/^\$/, "")}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-snug">
                    {slider.hint}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
