import React, { useMemo, useState } from "react";
import { MathTex } from "./MathTex";
import { buildOligopolyTikzPayload, type TikzExportPayload } from "../utils/tikzExport";

type OligopolyModelTab = "compare" | "cournot" | "stackelberg" | "bertrand";

interface OligopolySimulatorProps {
  onSendToTikz?: (payload: TikzExportPayload) => void;
  onAnnouncement?: (message: string) => void;
}

interface OligopolyPreset {
  id: string;
  name: string;
  subtitle: string;
  a: number;
  b: number;
  c1: number;
  c2: number;
  gamma: number;
  firm1Name: string;
  firm2Name: string;
  unitLabel: string;
  context: string;
}

interface ModelOutcome {
  label: string;
  q1: number;
  q2: number;
  totalQ: number;
  p1: number;
  p2: number;
  pi1: number;
  pi2: number;
  totalPi: number;
  cs: number;
  dwl: number;
}

const OLIGOPOLY_PRESETS: OligopolyPreset[] = [
  {
    id: "symmetric_aviation",
    name: "Symmetric Aviation Duopoly",
    subtitle: "Textbook Baseline (c₁ = c₂ = 20)",
    a: 100,
    b: 1,
    c1: 20,
    c2: 20,
    gamma: 1.0,
    firm1Name: "AeroJet (Firm 1)",
    firm2Name: "SkyCraft (Firm 2)",
    unitLabel: "aircraft / yr",
    context:
      "Classic homogeneous capacity rivalry with identical unit costs. Compare how Cournot simultaneous restraint erodes cartel profit, Stackelberg leadership rewards pre-commitment, and homogeneous Bertrand wipes out margins.",
  },
  {
    id: "asymmetric_cost",
    name: "Asymmetric Cost Advantage",
    subtitle: "Scale Efficiency Gap (c₁ = 15 vs. c₂ = 35)",
    a: 120,
    b: 1,
    c1: 15,
    c2: 35,
    gamma: 1.0,
    firm1Name: "Low-Cost Leader",
    firm2Name: "High-Cost Rival",
    unitLabel: "M units",
    context:
      "Firm 1 invests in automated tooling, cutting marginal cost below Firm 2. In Cournot and Stackelberg, Firm 1 captures dominant market share; in homogeneous Bertrand, Firm 1 limit-prices just below c₂ to take 100% of demand.",
  },
  {
    id: "differentiated_cloud",
    name: "Differentiated Cloud Platforms",
    subtitle: "Escaping the Bertrand Paradox (γ = 0.55)",
    a: 100,
    b: 1,
    c1: 20,
    c2: 20,
    gamma: 0.55,
    firm1Name: "CloudAlpha",
    firm2Name: "CloudBeta",
    unitLabel: "M seats",
    context:
      "By building proprietary developer ecosystems and switching costs (γ < 1), software rivals soften price sensitivity and restore positive economic profits under Bertrand price competition.",
  },
  {
    id: "cartel_instability",
    name: "OPEC Quota vs. Cournot Deviation",
    subtitle: "High Demand Intercept (a = 160, b = 2)",
    a: 160,
    b: 2,
    c1: 20,
    c2: 20,
    gamma: 1.0,
    firm1Name: "Producer A",
    firm2Name: "Producer B",
    unitLabel: "M bbl/day",
    context:
      "Observe why collusive quota agreements lie strictly inside the Best-Response curves: if Producer B honors the cartel output, Producer A has a unilateral incentive to expand along BR₁(q₂) toward Cournot.",
  },
];

const fmt = (val: number, digits = 1): string => {
  if (!Number.isFinite(val)) return "0.0";
  const rounded = Math.abs(val) < 0.005 ? 0 : val;
  return rounded.toFixed(digits);
};

const clamp = (val: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, val));

export const OligopolySimulator: React.FC<OligopolySimulatorProps> = ({
  onSendToTikz,
  onAnnouncement,
}) => {
  const [presetId, setPresetId] = useState<string>("symmetric_aviation");
  const [activeModel, setActiveModel] = useState<OligopolyModelTab>("compare");
  const [a, setA] = useState<number>(100);
  const [b, setB] = useState<number>(1);
  const [c1, setC1] = useState<number>(20);
  const [c2, setC2] = useState<number>(20);
  const [gamma, setGamma] = useState<number>(1.0);
  const [showProofs, setShowProofs] = useState<boolean>(false);
  const [copiedTikz, setCopiedTikz] = useState<boolean>(false);

  const activePreset = useMemo(
    () => OLIGOPOLY_PRESETS.find((p) => p.id === presetId) ?? OLIGOPOLY_PRESETS[0],
    [presetId]
  );

  const applyPreset = (id: string) => {
    const found = OLIGOPOLY_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(id);
    setA(found.a);
    setB(found.b);
    setC1(found.c1);
    setC2(found.c2);
    setGamma(found.gamma);
  };

  // Clamp costs cleanly if demand intercept a is lowered
  const safeC1 = Math.min(c1, a - 10);
  const safeC2 = Math.min(c2, a - 10);

  const results = useMemo(() => {
    const cMin = Math.min(safeC1, safeC2);
    const qPC = Math.max(0, (a - cMin) / b);
    const maxWelfareHomog = 0.5 * b * qPC * qPC;

    const evalHomog = (label: string, q1: number, q2: number): ModelOutcome => {
      const cleanQ1 = Math.max(0, q1);
      const cleanQ2 = Math.max(0, q2);
      const totalQ = cleanQ1 + cleanQ2;
      const p = Math.max(0, a - b * totalQ);
      const pi1 = (p - safeC1) * cleanQ1;
      const pi2 = (p - safeC2) * cleanQ2;
      const totalPi = pi1 + pi2;
      const cs = 0.5 * b * totalQ * totalQ;
      const dwl = Math.max(0, maxWelfareHomog - (cs + totalPi));
      return { label, q1: cleanQ1, q2: cleanQ2, totalQ, p1: p, p2: p, pi1, pi2, totalPi, cs, dwl };
    };

    // 1. Cartel / Joint Monopoly Benchmark
    let cartelQ1 = 0;
    let cartelQ2 = 0;
    if (Math.abs(safeC1 - safeC2) < 0.01) {
      const symQ = Math.max(0, (a - safeC1) / (4 * b));
      cartelQ1 = symQ;
      cartelQ2 = symQ;
    } else if (safeC1 < safeC2) {
      cartelQ1 = Math.max(0, (a - safeC1) / (2 * b));
    } else {
      cartelQ2 = Math.max(0, (a - safeC2) / (2 * b));
    }
    const cartel = evalHomog("Cartel / Monopoly", cartelQ1, cartelQ2);

    // 2. Cournot (Simultaneous Quantity)
    const rawCournotQ1 = (a - 2 * safeC1 + safeC2) / (3 * b);
    const rawCournotQ2 = (a - 2 * safeC2 + safeC1) / (3 * b);
    let cournotQ1 = rawCournotQ1;
    let cournotQ2 = rawCournotQ2;
    if (rawCournotQ1 <= 0) {
      cournotQ1 = 0;
      cournotQ2 = Math.max(0, (a - safeC2) / (2 * b));
    } else if (rawCournotQ2 <= 0) {
      cournotQ2 = 0;
      cournotQ1 = Math.max(0, (a - safeC1) / (2 * b));
    }
    const cournot = evalHomog("Cournot NE", cournotQ1, cournotQ2);

    // 3. Stackelberg (Firm 1 Leader, Firm 2 Follower)
    const br2 = (q1Val: number) => Math.max(0, (a - safeC2 - b * q1Val) / (2 * b));
    const q1Deter = Math.max(0, (a - safeC2) / b);
    const q1Int = clamp((a + safeC2 - 2 * safeC1) / (2 * b), 0, q1Deter);
    const q1Monop = Math.max(0, (a - safeC1) / (2 * b));
    const candidateQ1s = [0, q1Int, q1Deter];
    if (q1Monop >= q1Deter) candidateQ1s.push(q1Monop);

    let bestStackQ1 = q1Int;
    let bestStackPi1 = -Infinity;
    for (const cand of candidateQ1s) {
      const fQ2 = br2(cand);
      const pCand = Math.max(0, a - b * (cand + fQ2));
      const piCand = (pCand - safeC1) * cand;
      if (piCand > bestStackPi1 + 1e-6) {
        bestStackPi1 = piCand;
        bestStackQ1 = cand;
      }
    }
    const stackelberg = evalHomog("Stackelberg (L1)", bestStackQ1, br2(bestStackQ1));

    // 4. Bertrand (Homogeneous when gamma >= 0.999, Differentiated when gamma < 1)
    let bertrand: ModelOutcome;
    const isHomogBertrand = gamma >= 0.995;

    if (isHomogBertrand) {
      if (Math.abs(safeC1 - safeC2) < 0.01) {
        const qComp = Math.max(0, (a - safeC1) / b);
        bertrand = {
          label: "Bertrand (γ = 1.00)",
          q1: qComp / 2,
          q2: qComp / 2,
          totalQ: qComp,
          p1: safeC1,
          p2: safeC1,
          pi1: 0,
          pi2: 0,
          totalPi: 0,
          cs: 0.5 * b * qComp * qComp,
          dwl: 0,
        };
      } else if (safeC1 < safeC2) {
        const pMonop1 = (a + safeC1) / 2;
        const pWin = Math.min(safeC2, pMonop1);
        const qWin = Math.max(0, (a - pWin) / b);
        const piWin = (pWin - safeC1) * qWin;
        const csWin = 0.5 * b * qWin * qWin;
        bertrand = {
          label: "Bertrand (γ = 1.00)",
          q1: qWin,
          q2: 0,
          totalQ: qWin,
          p1: pWin,
          p2: safeC2,
          pi1: piWin,
          pi2: 0,
          totalPi: piWin,
          cs: csWin,
          dwl: Math.max(0, maxWelfareHomog - (csWin + piWin)),
        };
      } else {
        const pMonop2 = (a + safeC2) / 2;
        const pWin = Math.min(safeC1, pMonop2);
        const qWin = Math.max(0, (a - pWin) / b);
        const piWin = (pWin - safeC2) * qWin;
        const csWin = 0.5 * b * qWin * qWin;
        bertrand = {
          label: "Bertrand (γ = 1.00)",
          q1: 0,
          q2: qWin,
          totalQ: qWin,
          p1: safeC1,
          p2: pWin,
          pi1: 0,
          pi2: piWin,
          totalPi: piWin,
          cs: csWin,
          dwl: Math.max(0, maxWelfareHomog - (csWin + piWin)),
        };
      }
    } else {
      // Differentiated Bertrand: P_i = a - b q_i - b gamma q_j
      const denom = 4 - gamma * gamma;
      let p1 = ((2 + gamma) * a * (1 - gamma) + 2 * safeC1 + gamma * safeC2) / denom;
      let p2 = ((2 + gamma) * a * (1 - gamma) + 2 * safeC2 + gamma * safeC1) / denom;
      const factor = b * (1 - gamma * gamma);
      let q1 = (a * (1 - gamma) - p1 + gamma * p2) / factor;
      let q2 = (a * (1 - gamma) - p2 + gamma * p1) / factor;

      if (q1 <= 0) {
        q1 = 0;
        p2 = Math.max(safeC2, (a + safeC2) / 2);
        q2 = Math.max(0, (a - p2) / b);
        p1 = Math.max(safeC1, a - b * gamma * q2);
      } else if (q2 <= 0) {
        q2 = 0;
        p1 = Math.max(safeC1, (a + safeC1) / 2);
        q1 = Math.max(0, (a - p1) / b);
        p2 = Math.max(safeC2, a - b * gamma * q1);
      }

      const pi1 = (p1 - safeC1) * q1;
      const pi2 = (p2 - safeC2) * q2;
      const cs = 0.5 * b * (q1 * q1 + 2 * gamma * q1 * q2 + q2 * q2);

      // Socially efficient output at P_i = c_i
      let q1Eff = (a * (1 - gamma) - safeC1 + gamma * safeC2) / factor;
      let q2Eff = (a * (1 - gamma) - safeC2 + gamma * safeC1) / factor;
      if (q1Eff < 0) {
        q1Eff = 0;
        q2Eff = Math.max(0, (a - safeC2) / b);
      } else if (q2Eff < 0) {
        q2Eff = 0;
        q1Eff = Math.max(0, (a - safeC1) / b);
      }
      const wMaxDiff =
        a * (q1Eff + q2Eff) -
        0.5 * b * (q1Eff * q1Eff + 2 * gamma * q1Eff * q2Eff + q2Eff * q2Eff) -
        safeC1 * q1Eff -
        safeC2 * q2Eff;
      const dwl = Math.max(0, wMaxDiff - (cs + pi1 + pi2));

      bertrand = {
        label: `Bertrand (γ = ${gamma.toFixed(2)})`,
        q1,
        q2,
        totalQ: q1 + q2,
        p1,
        p2,
        pi1,
        pi2,
        totalPi: pi1 + pi2,
        cs,
        dwl,
      };
    }

    // Best-response intercepts for SVG plotting
    const br1Q1Int = Math.max(0, (a - safeC1) / (2 * b));
    const br1Q2Int = Math.max(0, (a - safeC1) / b);
    const br2Q2Int = Math.max(0, (a - safeC2) / (2 * b));
    const br2Q1Int = Math.max(0, (a - safeC2) / b);
    const maxPlotQ = Math.max(10, br1Q2Int, br2Q1Int, qPC, cartel.q1 + cartel.q2) * 1.1;

    return {
      isHomogBertrand,
      qPC,
      cartel,
      cournot,
      stackelberg,
      bertrand,
      br1Q1Int,
      br1Q2Int,
      br2Q2Int,
      br2Q1Int,
      maxPlotQ,
    };
  }, [a, b, safeC1, safeC2, gamma]);

  const rows: ModelOutcome[] = [
    results.cartel,
    results.cournot,
    results.stackelberg,
    results.bertrand,
  ];

  // SVG Coordinate helpers for Quantity Reaction Curves (q1 on X, q2 on Y)
  const svgW = 540;
  const svgH = 380;
  const padL = 56;
  const padR = 26;
  const padT = 26;
  const padB = 48;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const toX = (q1Val: number) => padL + (clamp(q1Val, 0, results.maxPlotQ) / results.maxPlotQ) * plotW;
  const toY = (q2Val: number) => padT + plotH - (clamp(q2Val, 0, results.maxPlotQ) / results.maxPlotQ) * plotH;

  // Iso-profit curve for Firm 1 through Stackelberg equilibrium (when activeModel is stackelberg or compare)
  const isoProfitPath = useMemo(() => {
    const piTarget = results.stackelberg.pi1;
    if (piTarget <= 0.5) return "";
    const pts: string[] = [];
    const steps = 40;
    const minQ1 = Math.max(0.5, results.stackelberg.q1 * 0.25);
    const maxQ1 = Math.min(results.maxPlotQ * 0.95, (a - safeC1) / b - 0.5);
    if (maxQ1 <= minQ1) return "";
    for (let i = 0; i <= steps; i++) {
      const q1 = minQ1 + ((maxQ1 - minQ1) * i) / steps;
      const q2 = (a - safeC1 - b * q1 - piTarget / q1) / b;
      if (q2 >= 0 && q2 <= results.maxPlotQ) {
        pts.push(`${pts.length === 0 ? "M" : "L"} ${toX(q1).toFixed(1)} ${toY(q2).toFixed(1)}`);
      }
    }
    return pts.join(" ");
  }, [results.stackelberg.pi1, results.stackelberg.q1, results.maxPlotQ, a, b, safeC1]);

  // Price-space SVG coordinates for Bertrand Price Reaction Curves
  const maxPlotP = a * 1.05;
  const toPX = (p1Val: number) => padL + (clamp(p1Val, 0, maxPlotP) / maxPlotP) * plotW;
  const toPY = (p2Val: number) => padT + plotH - (clamp(p2Val, 0, maxPlotP) / maxPlotP) * plotH;

  // Bertrand Price Best Responses when gamma < 1:
  // p1(p2) = [a(1 - gamma) + c1 + gamma*p2]/2 ; p2(p1) = [a(1 - gamma) + c2 + gamma*p1]/2
  const bertrandPriceLines = useMemo(() => {
    const effG = Math.min(gamma, 0.99);
    const p1At0 = (a * (1 - effG) + safeC1) / 2;
    const p1AtMax = (a * (1 - effG) + safeC1 + effG * maxPlotP) / 2;
    const p2At0 = (a * (1 - effG) + safeC2) / 2;
    const p2AtMax = (a * (1 - effG) + safeC2 + effG * maxPlotP) / 2;
    return { p1At0, p1AtMax, p2At0, p2AtMax };
  }, [a, safeC1, safeC2, gamma, maxPlotP]);

  const showBertrandPricePlot = activeModel === "bertrand";
  const firstMoverGain = results.stackelberg.pi1 - results.cournot.pi1;

  const focusOutcome =
    activeModel === "stackelberg"
      ? results.stackelberg
      : activeModel === "bertrand"
        ? results.bertrand
        : results.cournot;

  const currentTikzPayload = useMemo(
    () =>
      buildOligopolyTikzPayload({
        presetName: activePreset.name,
        firm1Name: activePreset.firm1Name,
        firm2Name: activePreset.firm2Name,
        a,
        b,
        c1: safeC1,
        c2: safeC2,
        gamma,
        mode: showBertrandPricePlot ? "bertrand" : "quantity",
        cournot: results.cournot,
        stackelberg: results.stackelberg,
        cartel: results.cartel,
        bertrand: results.bertrand,
        br1Q1Int: results.br1Q1Int,
        br1Q2Int: results.br1Q2Int,
        br2Q1Int: results.br2Q1Int,
        br2Q2Int: results.br2Q2Int,
        maxPlotQ: results.maxPlotQ,
      }),
    [activePreset, a, b, safeC1, safeC2, gamma, showBertrandPricePlot, results]
  );

  const handleCopyTikz = () => {
    try {
      navigator.clipboard.writeText(currentTikzPayload.code);
      setCopiedTikz(true);
      onAnnouncement?.("LaTeX TikZ oligopoly reaction curve copied to clipboard.");
      window.setTimeout(() => setCopiedTikz(false), 2000);
    } catch {
      onAnnouncement?.("Clipboard copy failed. Use Export to GameTikz Studio to copy.");
    }
  };

  return (
    <div className="space-y-7">
      {/* Editorial Header & Model Switcher */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 pb-5 border-b border-stone-200/90 dark:border-slate-800">
        <div className="space-y-1.5 max-w-2xl min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Class 4 Quantitative Extension</span>
            <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span>Simultaneous vs. Sequential Market Rivalry</span>
          </div>
          <h2 className="font-serif text-xl sm:text-[1.45rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight text-balance">
            Cournot, Stackelberg &amp; Bertrand Oligopoly Solver
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Adjust inverse demand <MathTex math="P = a - b(q_1 + q_2)" />, asymmetric marginal costs{" "}
            <MathTex math="c_1, c_2" />, and product differentiation <MathTex math="\gamma" /> to
            compare equilibria, reaction curves, and deadweight loss.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyTikz}
            className="px-3.5 py-2 min-h-[40px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#FAF8F4] dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
          >
            {copiedTikz ? "Copied TikZ ✓" : "Copy TikZ"}
          </button>
          {onSendToTikz && (
            <button
              type="button"
              onClick={() => onSendToTikz(currentTikzPayload)}
              className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              Export to GameTikz →
            </button>
          )}
        </div>
      </div>

      {/* 4-Column Headline Equilibrium Telemetry Strip */}
      <div
        aria-live="polite"
        className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-stone-200/90 dark:lg:divide-slate-800 py-4 border-b border-stone-200/90 dark:border-slate-800"
      >
        <div className="space-y-1 lg:pr-6">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {focusOutcome.label} Price
          </div>
          <div className="text-xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
            {Math.abs(focusOutcome.p1 - focusOutcome.p2) < 0.05
              ? `$${fmt(focusOutcome.p1)}`
              : `$${fmt(focusOutcome.p1)} / $${fmt(focusOutcome.p2)}`}
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Choke WTP: ${a}
          </div>
        </div>

        <div className="space-y-1 lg:px-6">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Market Output (Q)
          </div>
          <div className="text-xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
            {fmt(focusOutcome.totalQ)}
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            q₁ = {fmt(focusOutcome.q1)} · q₂ = {fmt(focusOutcome.q2)}
          </div>
        </div>

        <div className="space-y-1 lg:px-6">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Industry Profit (Π)
          </div>
          <div className="text-xl font-bold font-mono tabular-nums text-slate-950 dark:text-slate-50">
            ${fmt(focusOutcome.totalPi)}
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            CS: ${fmt(focusOutcome.cs)} · DWL: ${fmt(focusOutcome.dwl)}
          </div>
        </div>

        <div className="space-y-1 lg:pl-6">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Stackelberg Leader Gain
          </div>
          <div
            className={`text-xl font-bold font-mono tabular-nums ${
              firstMoverGain >= 0
                ? "text-emerald-700 dark:text-emerald-400"
                : "text-slate-950 dark:text-slate-50"
            }`}
          >
            {firstMoverGain >= 0 ? "+" : ""}${fmt(firstMoverGain)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Δπ₁ vs. simultaneous Cournot
          </div>
        </div>
      </div>

      {/* Model Tabs + Case Presets Strip */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Business Scenarios &amp; Competition Regime
          </span>
          <div
            role="tablist"
            aria-label="Oligopoly model view"
            className="inline-flex items-center gap-1 p-1 bg-[#F7F5F0] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800 rounded-lg w-fit max-w-full overflow-x-auto text-xs font-medium"
          >
            {(
              [
                { id: "compare", label: "Compare All" },
                { id: "cournot", label: "Cournot" },
                { id: "stackelberg", label: "Stackelberg" },
                { id: "bertrand", label: "Bertrand" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeModel === tab.id}
                onClick={() => setActiveModel(tab.id)}
                className={`px-3 py-1.5 min-h-[32px] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeModel === tab.id
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white border border-stone-200/90 dark:border-slate-700 font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {OLIGOPOLY_PRESETS.map((preset) => {
            const active = preset.id === presetId;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => applyPreset(preset.id)}
                className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                  active
                    ? "bg-blue-50/80 dark:bg-blue-950/50 border-blue-700 dark:border-blue-500 text-slate-950 dark:text-slate-50"
                    : "bg-[#F7F5F0]/80 dark:bg-slate-950/60 border-stone-200/90 dark:border-slate-800 hover:border-stone-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <div className="text-xs font-semibold text-slate-950 dark:text-slate-100 truncate">
                  {preset.name}
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {preset.subtitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Educational Sandbox: Left Interactive Canvas (7 cols) + Right Control Deck (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Zone 1: Interactive Geometric Canvas */}
        <div className="lg:col-span-7 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-100">
                {showBertrandPricePlot
                  ? "Bertrand Price Reaction Functions — p₁(p₂) & p₂(p₁)"
                  : "Quantity Best-Response Plot — BR₁(q₂) & BR₂(q₁)"}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {showBertrandPricePlot
                  ? "Prices are strategic complements (upward-sloping): differentiation γ < 1 prevents collapse to marginal cost."
                  : "Quantities are strategic substitutes (downward-sloping): Stackelberg Leader commits along Firm 2's reaction curve."}
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums font-medium text-slate-600 dark:text-slate-400">
              {showBertrandPricePlot ? `γ = ${gamma.toFixed(2)}` : `P = ${a} − ${b}(q₁ + q₂)`}
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg p-2 overflow-hidden">
            {!showBertrandPricePlot ? (
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                role="img"
                aria-label="Best response curves for Firm 1 and Firm 2 showing Cournot, Stackelberg, and Cartel equilibria"
                className="w-full h-auto"
              >
                {/* Coordinate Grid Lines */}
                {[0.25, 0.5, 0.75, 1.0].map((frac) => {
                  const val = results.maxPlotQ * frac;
                  const x = toX(val);
                  const y = toY(val);
                  return (
                    <g key={frac}>
                      <line x1={x} y1={padT} x2={x} y2={padT + plotH} className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />
                      <line x1={padL} y1={y} x2={padL + plotW} y2={y} className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />
                      <text x={x} y={padT + plotH + 16} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="JetBrains Mono, monospace">
                        {fmt(val, 0)}
                      </text>
                      <text x={padL - 8} y={y + 4} textAnchor="end" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="JetBrains Mono, monospace">
                        {fmt(val, 0)}
                      </text>
                    </g>
                  );
                })}

                {/* Axes */}
                <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} className="stroke-slate-700 dark:stroke-slate-400" strokeWidth="1.5" />
                <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} className="stroke-slate-700 dark:stroke-slate-400" strokeWidth="1.5" />

                {/* Axis Titles */}
                <text x={padL + plotW / 2} y={svgH - 8} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100" fontSize="12" fontWeight="600">
                  {activePreset.firm1Name} Output q₁ ({activePreset.unitLabel})
                </text>
                <text
                  x={16}
                  y={padT + plotH / 2}
                  textAnchor="middle"
                  className="fill-slate-900 dark:fill-slate-100"
                  fontSize="12"
                  fontWeight="600"
                  transform={`rotate(-90 16 ${padT + plotH / 2})`}
                >
                  {activePreset.firm2Name} Output q₂
                </text>

                {/* Cartel Joint-Output Frontier (q1 + q2 = Q_monop) */}
                {(results.cartel.totalQ > 0) && (
                  <line
                    x1={toX(0)}
                    y1={toY(results.cartel.totalQ)}
                    x2={toX(results.cartel.totalQ)}
                    y2={toY(0)}
                    className="stroke-amber-600 dark:stroke-amber-400"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                )}

                {/* Firm 1 Best Response BR1(q2): from (br1Q1Int, 0) to (0, br1Q2Int) */}
                <line
                  x1={toX(results.br1Q1Int)}
                  y1={toY(0)}
                  x2={toX(0)}
                  y2={toY(results.br1Q2Int)}
                  className="stroke-sky-600 dark:stroke-sky-400"
                  strokeWidth="2.5"
                />
                <text
                  x={toX(results.br1Q1Int) + 4}
                  y={toY(0) - 8}
                  className="fill-sky-700 dark:fill-sky-300"
                  fontSize="11"
                  fontWeight="700"
                >
                  BR₁(q₂)
                </text>

                {/* Firm 2 Best Response BR2(q1): from (0, br2Q2Int) to (br2Q1Int, 0) */}
                <line
                  x1={toX(0)}
                  y1={toY(results.br2Q2Int)}
                  x2={toX(results.br2Q1Int)}
                  y2={toY(0)}
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="2.5"
                />
                <text
                  x={toX(results.br2Q1Int) - 6}
                  y={toY(0) - 8}
                  textAnchor="end"
                  className="fill-emerald-700 dark:fill-emerald-300"
                  fontSize="11"
                  fontWeight="700"
                >
                  BR₂(q₁)
                </text>

                {/* Leader Iso-Profit Curve tangent at Stackelberg */}
                {(activeModel === "compare" || activeModel === "stackelberg") && isoProfitPath && (
                  <path
                    d={isoProfitPath}
                    fill="none"
                    className="stroke-violet-600 dark:stroke-violet-400"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                )}

                {/* Equilibrium Marker 1: Cartel Benchmark (Diamond) */}
                {activeModel === "compare" && (
                  <g transform={`translate(${toX(results.cartel.q1)}, ${toY(results.cartel.q2)})`}>
                    <polygon points="0,-6 6,0 0,6 -6,0" className="fill-amber-600 dark:fill-amber-400 stroke-white dark:stroke-slate-900" strokeWidth="1.5" />
                    <text x="9" y="-6" className="fill-amber-800 dark:fill-amber-300" fontSize="11" fontWeight="700">
                      Cartel ({fmt(results.cartel.q1)}, {fmt(results.cartel.q2)})
                    </text>
                  </g>
                )}

                {/* Equilibrium Marker 2: Cournot NE (Circle) */}
                {(activeModel === "compare" || activeModel === "cournot") && (
                  <g transform={`translate(${toX(results.cournot.q1)}, ${toY(results.cournot.q2)})`}>
                    <circle r="6" className="fill-slate-900 dark:fill-slate-100 stroke-white dark:stroke-slate-900" strokeWidth="2" />
                    <text x="9" y="4" className="fill-slate-900 dark:fill-slate-100" fontSize="11" fontWeight="700">
                      Cournot ({fmt(results.cournot.q1)}, {fmt(results.cournot.q2)})
                    </text>
                  </g>
                )}

                {/* Equilibrium Marker 3: Stackelberg Leader-Follower (Square) */}
                {(activeModel === "compare" || activeModel === "stackelberg") && (
                  <g transform={`translate(${toX(results.stackelberg.q1)}, ${toY(results.stackelberg.q2)})`}>
                    <rect x="-5.5" y="-5.5" width="11" height="11" rx="2" className="fill-violet-600 dark:fill-violet-400 stroke-white dark:stroke-slate-900" strokeWidth="1.5" />
                    <text x="9" y="14" className="fill-violet-800 dark:fill-violet-300" fontSize="11" fontWeight="700">
                      Stackelberg ({fmt(results.stackelberg.q1)}, {fmt(results.stackelberg.q2)})
                    </text>
                  </g>
                )}
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                role="img"
                aria-label="Bertrand price best response curves showing equilibrium price convergence"
                className="w-full h-auto"
              >
                {/* Grid */}
                {[0.25, 0.5, 0.75, 1.0].map((frac) => {
                  const val = maxPlotP * frac;
                  const x = toPX(val);
                  const y = toPY(val);
                  return (
                    <g key={frac}>
                      <line x1={x} y1={padT} x2={x} y2={padT + plotH} className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />
                      <line x1={padL} y1={y} x2={padL + plotW} y2={y} className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />
                      <text x={x} y={padT + plotH + 16} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="JetBrains Mono, monospace">
                        {fmt(val, 0)}
                      </text>
                      <text x={padL - 8} y={y + 4} textAnchor="end" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="JetBrains Mono, monospace">
                        {fmt(val, 0)}
                      </text>
                    </g>
                  );
                })}

                <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} className="stroke-slate-700 dark:stroke-slate-400" strokeWidth="1.5" />
                <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} className="stroke-slate-700 dark:stroke-slate-400" strokeWidth="1.5" />

                <text x={padL + plotW / 2} y={svgH - 8} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100" fontSize="12" fontWeight="600">
                  {activePreset.firm1Name} Price p₁
                </text>
                <text
                  x={16}
                  y={padT + plotH / 2}
                  textAnchor="middle"
                  className="fill-slate-900 dark:fill-slate-100"
                  fontSize="12"
                  fontWeight="600"
                  transform={`rotate(-90 16 ${padT + plotH / 2})`}
                >
                  {activePreset.firm2Name} Price p₂
                </text>

                {/* 45-degree p1 = p2 reference */}
                <line
                  x1={toPX(0)}
                  y1={toPY(0)}
                  x2={toPX(maxPlotP)}
                  y2={toPY(maxPlotP)}
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeDasharray="4 4"
                />

                {/* Differentiated Bertrand Price Reaction Lines (or Paradox collapse indicator) */}
                {!results.isHomogBertrand ? (
                  <>
                    <line
                      x1={toPX(bertrandPriceLines.p1At0)}
                      y1={toPY(0)}
                      x2={toPX(bertrandPriceLines.p1AtMax)}
                      y2={toPY(maxPlotP)}
                      className="stroke-sky-600 dark:stroke-sky-400"
                      strokeWidth="2.5"
                    />
                    <text x={toPX(bertrandPriceLines.p1AtMax) - 6} y={toPY(maxPlotP) + 14} textAnchor="end" className="fill-sky-700 dark:fill-sky-300" fontSize="11" fontWeight="700">
                      p₁*(p₂)
                    </text>

                    <line
                      x1={toPX(0)}
                      y1={toPY(bertrandPriceLines.p2At0)}
                      x2={toPX(maxPlotP)}
                      y2={toPY(bertrandPriceLines.p2AtMax)}
                      className="stroke-emerald-600 dark:stroke-emerald-400"
                      strokeWidth="2.5"
                    />
                    <text x={toPX(maxPlotP) - 6} y={toPY(bertrandPriceLines.p2AtMax) - 6} textAnchor="end" className="fill-emerald-700 dark:fill-emerald-300" fontSize="11" fontWeight="700">
                      p₂*(p₁)
                    </text>
                  </>
                ) : (
                  <>
                    {/* Marginal cost crosshairs for Homogeneous Bertrand */}
                    <line x1={toPX(safeC1)} y1={padT} x2={toPX(safeC1)} y2={padT + plotH} className="stroke-sky-600 dark:stroke-sky-400" strokeDasharray="5 3" strokeWidth="1.5" />
                    <line x1={padL} y1={toPY(safeC2)} x2={padL + plotW} y2={toPY(safeC2)} className="stroke-emerald-600 dark:stroke-emerald-400" strokeDasharray="5 3" strokeWidth="1.5" />
                  </>
                )}

                {/* Bertrand Equilibrium Point */}
                <g transform={`translate(${toPX(results.bertrand.p1)}, ${toPY(results.bertrand.p2)})`}>
                  <circle r="6" className="fill-slate-900 dark:fill-slate-100 stroke-white dark:stroke-slate-900" strokeWidth="2" />
                  <text x="10" y="-6" className="fill-slate-900 dark:fill-slate-100" fontSize="11" fontWeight="700">
                    p* = ({fmt(results.bertrand.p1)}, {fmt(results.bertrand.p2)})
                  </text>
                </g>
              </svg>
            )}
          </div>

          {/* Legend with Dual Shape + Text Labels */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-700 dark:text-slate-300 pt-1">
            {!showBertrandPricePlot ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-sky-600 dark:bg-sky-400 inline-block" aria-hidden="true" />
                  BR₁(q₂)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-emerald-600 dark:bg-emerald-400 inline-block" aria-hidden="true" />
                  BR₂(q₁)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="font-bold text-slate-900 dark:text-slate-100" aria-hidden="true">●</span>
                  Cournot NE
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="font-bold text-violet-700 dark:text-violet-400" aria-hidden="true">■</span>
                  Stackelberg (L1)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="font-bold text-amber-700 dark:text-amber-400" aria-hidden="true">◆</span>
                  Cartel Benchmark
                </span>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="font-bold text-slate-900 dark:text-slate-100" aria-hidden="true">●</span>
                  Bertrand Equilibrium Price ({results.isHomogBertrand ? "Homogeneous Paradox" : "Differentiated Margin"})
                </span>
              </>
            )}
          </div>
        </div>

        {/* Zone 2: Labeled Parameter Control Deck */}
        <div className="lg:col-span-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-stone-200/90 dark:border-slate-800 pb-3">
            <h3 className="font-serif text-[15px] font-semibold text-slate-950 dark:text-slate-100">
              Market &amp; Cost Parameters
            </h3>
            <button
              type="button"
              onClick={() => applyPreset(presetId)}
              className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Reset Preset
            </button>
          </div>

          <div className="space-y-4">
            {/* Demand Intercept a */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="oligo-a" className="font-semibold text-slate-800 dark:text-slate-200">
                  Demand Intercept (<MathTex math="a" />)
                </label>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100 font-semibold">${a} max WTP</span>
              </div>
              <input
                id="oligo-a"
                type="range"
                min={50}
                max={200}
                step={5}
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-blue-700 dark:accent-blue-400"
              />
            </div>

            {/* Demand Slope b */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="oligo-b" className="font-semibold text-slate-800 dark:text-slate-200">
                  Price Sensitivity Slope (<MathTex math="b" />)
                </label>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100 font-semibold">{b.toFixed(2)} $/unit</span>
              </div>
              <input
                id="oligo-b"
                type="range"
                min={0.5}
                max={4}
                step={0.25}
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="w-full accent-blue-700 dark:accent-blue-400"
              />
            </div>

            {/* Firm 1 Marginal Cost c1 */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="oligo-c1" className="font-semibold text-slate-800 dark:text-slate-200">
                  {activePreset.firm1Name} Cost (<MathTex math="c_1" />)
                </label>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100 font-semibold">${safeC1}/unit</span>
              </div>
              <input
                id="oligo-c1"
                type="range"
                min={0}
                max={Math.max(10, a - 10)}
                step={1}
                value={safeC1}
                onChange={(e) => setC1(Number(e.target.value))}
                className="w-full accent-sky-700 dark:accent-sky-400"
              />
            </div>

            {/* Firm 2 Marginal Cost c2 */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="oligo-c2" className="font-semibold text-slate-800 dark:text-slate-200">
                  {activePreset.firm2Name} Cost (<MathTex math="c_2" />)
                </label>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100 font-semibold">${safeC2}/unit</span>
              </div>
              <input
                id="oligo-c2"
                type="range"
                min={0}
                max={Math.max(10, a - 10)}
                step={1}
                value={safeC2}
                onChange={(e) => setC2(Number(e.target.value))}
                className="w-full accent-emerald-700 dark:accent-emerald-400"
              />
            </div>

            {/* Product Differentiation gamma (Bertrand) */}
            <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="oligo-gamma" className="font-semibold text-slate-800 dark:text-slate-200">
                  Bertrand Substitutability (<MathTex math="\gamma" />)
                </label>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100 font-semibold">
                  {gamma.toFixed(2)} ({gamma >= 0.995 ? "Homogeneous" : gamma === 0 ? "Independent" : "Differentiated"})
                </span>
              </div>
              <input
                id="oligo-gamma"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={gamma}
                onChange={(e) => setGamma(Number(e.target.value))}
                className="w-full accent-slate-800 dark:accent-slate-300"
              />
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Slide <MathTex math="\gamma < 1.00" /> to inspect how product differentiation resolves the Bertrand Paradox.
              </p>
            </div>
          </div>

          {/* Executive Key Insight Box */}
          <div className="p-4 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-1.5 text-xs">
            <div className="font-serif text-[13.5px] font-semibold text-slate-950 dark:text-slate-100">
              Strategic Takeaway · {activePreset.name}
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activePreset.context}</p>
            <div className="pt-1 font-mono tabular-nums text-slate-800 dark:text-slate-200">
              Stackelberg First-Mover Gain:{" "}
              <span
                className={
                  firstMoverGain >= 0
                    ? "text-emerald-700 dark:text-emerald-400 font-semibold"
                    : "text-slate-800 dark:text-slate-200"
                }
              >
                {firstMoverGain >= 0 ? "+" : ""}${fmt(firstMoverGain, 1)}
              </span>{" "}
              vs. Cournot (<MathTex math="\Delta\pi_1" />)
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Welfare & Profit Comparison Ledger */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h3 className="font-serif text-base font-semibold text-slate-950 dark:text-slate-100">
            Equilibrium &amp; Welfare Comparison Ledger
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Quantity regimes use homogeneous <MathTex math="P = a - b(q_1 + q_2)" />; Bertrand uses{" "}
            <MathTex math="\gamma = " />
            <span className="font-mono tabular-nums">{gamma.toFixed(2)}</span>.
          </span>
        </div>

        <div className="overflow-x-auto border border-stone-200/90 dark:border-slate-800 rounded-xl">
          <table className="w-full text-xs text-right border-collapse">
            <thead>
              <tr className="bg-[#F7F5F0]/85 dark:bg-slate-950 border-b border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                <th className="p-3 text-left">Competition Regime</th>
                <th className="p-3 font-mono">q₁</th>
                <th className="p-3 font-mono">q₂</th>
                <th className="p-3 font-mono">Total Q</th>
                <th className="p-3 font-mono">Price P</th>
                <th className="p-3 font-mono">Profit π₁</th>
                <th className="p-3 font-mono">Profit π₂</th>
                <th className="p-3 font-mono">Industry Π</th>
                <th className="p-3 font-mono">Consumer CS</th>
                <th className="p-3 font-mono">DWL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/80 dark:divide-slate-800 bg-white dark:bg-slate-900 font-mono tabular-nums">
              {rows.map((r) => (
                <tr
                  key={r.label}
                  className="hover:bg-[#FAF8F4] dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="p-3 text-left font-sans font-semibold text-slate-950 dark:text-slate-100 whitespace-nowrap">
                    {r.label}
                  </td>
                  <td className="p-3 text-blue-800 dark:text-blue-400 font-semibold">{fmt(r.q1)}</td>
                  <td className="p-3 text-emerald-700 dark:text-emerald-400 font-semibold">
                    {fmt(r.q2)}
                  </td>
                  <td className="p-3 text-slate-900 dark:text-slate-100">{fmt(r.totalQ)}</td>
                  <td className="p-3 text-slate-900 dark:text-slate-100">
                    {Math.abs(r.p1 - r.p2) < 0.05
                      ? `$${fmt(r.p1)}`
                      : `$${fmt(r.p1)} / $${fmt(r.p2)}`}
                  </td>
                  <td className="p-3 text-slate-900 dark:text-slate-100">${fmt(r.pi1)}</td>
                  <td className="p-3 text-slate-900 dark:text-slate-100">${fmt(r.pi2)}</td>
                  <td className="p-3 font-semibold text-slate-950 dark:text-slate-50">
                    ${fmt(r.totalPi)}
                  </td>
                  <td className="p-3 text-blue-800 dark:text-blue-400">${fmt(r.cs)}</td>
                  <td className="p-3 text-amber-700 dark:text-amber-400">${fmt(r.dwl)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expandable KaTeX Algebraic Derivations */}
      <div className="border border-stone-200/90 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 overflow-hidden">
        <button
          type="button"
          aria-expanded={showProofs}
          onClick={() => setShowProofs((prev) => !prev)}
          className="w-full px-5 py-3.5 min-h-[44px] flex items-center justify-between text-left bg-[#F7F5F0]/85 dark:bg-slate-950/60 hover:bg-[#F2EFE8] dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
        >
          <span className="font-serif text-[14.5px] font-semibold text-slate-950 dark:text-slate-100">
            Step-by-Step Algebraic Derivations (KaTeX FOC Proofs)
          </span>
          <span className="text-xs font-medium text-blue-800 dark:text-blue-400">
            {showProofs ? "Hide Proofs" : "Show Proofs"}
          </span>
        </button>

        {showProofs && (
          <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-stone-200/90 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300">
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">1. Cournot Best Response</div>
              <MathTex
                display
                math={`BR_1(q_2) = \\frac{a - c_1 - b q_2}{2b} = \\frac{${a - safeC1} - ${b}q_2}{${2 * b}}`}
              />
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Simultaneous intersection yields{" "}
                <MathTex math={`q_1^* = \\frac{a - 2c_1 + c_2}{3b} = ${fmt(results.cournot.q1)}`} /> and{" "}
                <MathTex math={`q_2^* = ${fmt(results.cournot.q2)}`} />.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">2. Stackelberg Backward Induction</div>
              <MathTex
                display
                math={`q_1^L = \\frac{a + c_2 - 2c_1}{2b} \\quad \\text{(interior)}`}
              />
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Leader substitutes Follower&apos;s <MathTex math="BR_2(q_1)" /> into profit first, expanding output to{" "}
                <MathTex math={`q_1^L = ${fmt(results.stackelberg.q1)}`} /> while Follower accommodates at{" "}
                <MathTex math={`q_2^F = ${fmt(results.stackelberg.q2)}`} />.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">3. Bertrand Price &amp; Differentiation</div>
              <MathTex
                display
                math={
                  results.isHomogBertrand
                    ? `p_1^* = p_2^* = c \\implies \\pi_1 = \\pi_2 = 0`
                    : `p_i^* = \\frac{(2+\\gamma)a(1-\\gamma) + 2c_i + \\gamma c_j}{4 - \\gamma^2}`
                }
              />
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {results.isHomogBertrand
                  ? "Under homogeneous competition (γ = 1), equal-cost rivals undercut down to marginal cost."
                  : `With differentiation γ = ${gamma.toFixed(2)}, rivals avoid total margin collapse and earn π₁ = $${fmt(results.bertrand.pi1)}, π₂ = $${fmt(results.bertrand.pi2)}.`}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
