import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BEGINNER_SYMBOLS,
  INTERACTIVE_FORMULA_BREAKDOWNS,
  PREREQUISITE_MODULES,
  SYMBOL_CATEGORIES,
  type SymbolCategoryId,
} from "../data/beginnerPrimerData";
import { formatClassLabel } from "../utils/classLabeling";
import { MathTex } from "./MathTex";

export type BeginnerPrimerTab = "primer" | "symbols";

interface BeginnerPrimerOverlayProps {
  isOpen: boolean;
  initialTab?: BeginnerPrimerTab;
  primerCompleted: boolean;
  onMarkPrimerCompleted: (completed: boolean) => void;
  onClose: () => void;
  onNavigateToWeek: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
}

export const BeginnerPrimerOverlay: React.FC<BeginnerPrimerOverlayProps> = ({
  isOpen,
  initialTab = "primer",
  primerCompleted,
  onMarkPrimerCompleted,
  onClose,
  onNavigateToWeek,
}) => {
  const [activeTab, setActiveTab] = useState<BeginnerPrimerTab>(initialTab);
  const [moduleIdx, setModuleIdx] = useState<number>(0);

  // Module 01: Demand & Profit sliders (P = 100 - Q)
  const [demandQ, setDemandQ] = useState<number>(40);
  const [unitCost, setUnitCost] = useState<number>(20);

  // Module 02: Expected Value & Indifference slider (p in 0..100%)
  const [mixProbPct, setMixProbPct] = useState<number>(65);

  // Module 03: Patience / Discount Factor slider (delta in 0.50..0.95)
  const [patienceDelta, setPatienceDelta] = useState<number>(0.8);

  // Module 04: Warranty / Threshold slider (W in $2k..$16k)
  const [warrantyK, setWarrantyK] = useState<number>(10);

  // Per-module quick-check answers
  const [checkAnswers, setCheckAnswers] = useState<Record<number, number>>({});

  // Tab 2: Live Equation Translator + Symbol Search state
  const [formulaId, setFormulaId] = useState<string>(INTERACTIVE_FORMULA_BREAKDOWNS[0].id);
  const [selectedTokenId, setSelectedTokenId] = useState<string>(
    INTERACTIVE_FORMULA_BREAKDOWNS[0].tokens[0].id
  );
  const [symbolQuery, setSymbolQuery] = useState<string>("");
  const [symbolCategory, setSymbolCategory] = useState<"all" | SymbolCategoryId>("all");

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    scrollBodyRef.current?.scrollTo({ top: 0 });
    if (activeTab === "symbols") {
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, activeTab, moduleIdx]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const activeFormula = useMemo(
    () =>
      INTERACTIVE_FORMULA_BREAKDOWNS.find((f) => f.id === formulaId) ??
      INTERACTIVE_FORMULA_BREAKDOWNS[0],
    [formulaId]
  );

  const activeToken = useMemo(
    () =>
      activeFormula.tokens.find((t) => t.id === selectedTokenId) ??
      activeFormula.tokens[0],
    [activeFormula, selectedTokenId]
  );

  const filteredSymbols = useMemo(() => {
    const q = symbolQuery.trim().toLowerCase();
    return BEGINNER_SYMBOLS.filter((entry) => {
      if (symbolCategory !== "all" && entry.category !== symbolCategory) {
        return false;
      }
      if (!q) return true;
      const classLabel = formatClassLabel(entry.weekId).toLowerCase();
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.spokenAs.toLowerCase().includes(q) ||
        entry.plainEnglish.toLowerCase().includes(q) ||
        entry.businessExample.toLowerCase().includes(q) ||
        entry.latex.toLowerCase().includes(q) ||
        classLabel.includes(q) ||
        entry.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [symbolQuery, symbolCategory]);

  if (!isOpen) return null;

  const activeModule = PREREQUISITE_MODULES[moduleIdx] ?? PREREQUISITE_MODULES[0];
  const activeAnswer = checkAnswers[activeModule.id];
  const answeredCorrectCount = PREREQUISITE_MODULES.filter(
    (m) => checkAnswers[m.id] === m.quickCheck.correctIndex
  ).length;

  const handleJumpToWeek = (weekId: number) => {
    onClose();
    onNavigateToWeek(weekId, "notes");
  };

  const handleSelectFormula = (nextId: string) => {
    setFormulaId(nextId);
    const nextFormula = INTERACTIVE_FORMULA_BREAKDOWNS.find((f) => f.id === nextId);
    if (nextFormula && nextFormula.tokens[0]) {
      setSelectedTokenId(nextFormula.tokens[0].id);
    }
  };

  // --- Computed Values for Module 01 (Demand & Profit) ---
  const marketPrice = Math.max(0, 100 - demandQ);
  const unitMargin = marketPrice - unitCost;
  const totalRevenue = marketPrice * demandQ;
  const totalProfit = unitMargin * demandQ;
  const optimalQ = Math.round((100 - unitCost) / 2);

  // SVG coords for Demand Chart (viewBox 0 0 460 260, plot x: 56..420, y: 24..216)
  const dPlotLeft = 56;
  const dPlotRight = 420;
  const dPlotTop = 24;
  const dPlotBottom = 216;
  const dX = (q: number) => dPlotLeft + (q / 100) * (dPlotRight - dPlotLeft);
  const dY = (p: number) => dPlotBottom - (p / 100) * (dPlotBottom - dPlotTop);

  // --- Computed Values for Module 02 (Expected Value) ---
  const prob = mixProbPct / 100;
  const expectedPromo = 10 * prob + 2 * (1 - prob);
  const safeBaseline = 6;
  const evDiff = expectedPromo - safeBaseline;
  const evStatus =
    Math.abs(evDiff) < 0.05
      ? "INDIFFERENT (EXACT TIE)"
      : evDiff > 0
        ? "PROMO WINS"
        : "SAFE BASELINE WINS";

  // SVG coords for EV Crossover Chart (viewBox 0 0 460 250, plot x: 56..420, y: 24..206)
  const evLeft = 56;
  const evRight = 420;
  const evTop = 24;
  const evBottom = 206;
  const evX = (pVal: number) => evLeft + pVal * (evRight - evLeft);
  const evY = (dollars: number) => evBottom - (dollars / 12) * (evBottom - evTop);

  // --- Computed Values for Module 03 (Patience delta & Present Value) ---
  const annualCash = 10;
  const pvMultiplier = 1 / (1 - patienceDelta);
  const totalPV = annualCash * pvMultiplier;
  const yearlyBars = Array.from({ length: 8 }, (_, t) => ({
    year: t,
    label: t === 0 ? "Today" : `Yr ${t}`,
    value: annualCash * Math.pow(patienceDelta, t),
  }));
  const first8Sum = yearlyBars.reduce((acc, b) => acc + b.value, 0);
  const tailSum = Math.max(0, totalPV - first8Sum);

  // --- Computed Values for Module 04 (Inequalities & Working Zones) ---
  const qualityPremiumK = 3.5;
  const goodBrandCostK = 0.05 * warrantyK;
  const imitatorCostK = 0.4 * warrantyK;
  const gate1Pass = goodBrandCostK <= qualityPremiumK;
  const gate2Pass = imitatorCostK >= qualityPremiumK;
  const bothGatesPass = gate1Pass && gate2Pass;

  // Threshold number-line coords (W from $0k to $16k -> x: 36..424)
  const thLeft = 36;
  const thRight = 424;
  const thX = (wVal: number) => thLeft + (wVal / 16) * (thRight - thLeft);
  const thresholdMinW = 8.75;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="beginner-primer-heading"
      data-beginner-primer-overlay="true"
      className="print-hide fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-2 sm:p-4 lg:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[92vh] sm:h-[88vh] flex flex-col rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* TOP HEADER */}
        <header className="px-5 sm:px-7 py-4 border-b border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0 space-y-0.5">
            <h2
              id="beginner-primer-heading"
              className="font-serif text-lg sm:text-xl font-semibold text-slate-950 dark:text-slate-50 leading-tight"
            >
              Econ &amp; Math Prerequisites · Symbol Guide
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Quantitative toolkit assumed in Classes 4–11 · Zero overlap with Class 1
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap shrink-0">
            <div
              role="tablist"
              aria-label="Prerequisite toolkit sections"
              className="flex items-center gap-1 p-1 rounded-lg bg-stone-100/90 dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-xs font-medium"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "primer"}
                onClick={() => setActiveTab("primer")}
                className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === "primer"
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 font-semibold border border-stone-200/80 dark:border-slate-700"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
                }`}
              >
                Econ &amp; Math Prerequisites (4)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "symbols"}
                onClick={() => setActiveTab("symbols")}
                className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === "symbols"
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 font-semibold border border-stone-200/80 dark:border-slate-700"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
                }`}
              >
                Symbol Decoder ({BEGINNER_SYMBOLS.length})
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close prerequisites and symbol guide"
              className="px-3 py-1.5 min-h-[36px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close · Esc
            </button>
          </div>
        </header>

        {/* SCROLLABLE BODY */}
        <div
          ref={scrollBodyRef}
          className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-6 space-y-6"
        >
          {/* ============================================================== */}
          {/* TAB 1: 4 NON-OVERLAPPING ECON & MATH PREREQUISITE SANDBOXES    */}
          {/* ============================================================== */}
          {activeTab === "primer" && (
            <div className="space-y-6">
              {/* 4-Module Selector Bar */}
              <nav
                aria-label="Prerequisite modules"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {PREREQUISITE_MODULES.map((mod) => {
                  const isActive = moduleIdx === mod.id;
                  const isSolved = checkAnswers[mod.id] === mod.quickCheck.correctIndex;
                  return (
                    <button
                      key={mod.slug}
                      type="button"
                      onClick={() => setModuleIdx(mod.id)}
                      aria-current={isActive ? "step" : undefined}
                      className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? "border-blue-700 dark:border-blue-400 bg-blue-50/75 dark:bg-blue-950/40 text-slate-950 dark:text-slate-50"
                          : "border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 hover:border-stone-300 dark:hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums font-semibold">
                        <span
                          className={
                            isActive
                              ? "text-blue-800 dark:text-blue-300"
                              : "text-slate-500 dark:text-slate-400"
                          }
                        >
                          {mod.shortLabel}
                        </span>
                        {(isSolved || primerCompleted) && (
                          <span
                            className="text-emerald-700 dark:text-emerald-400"
                            aria-label="Check completed"
                          >
                            ✓
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium mt-0.5 truncate">
                        {mod.preparesForLabel}
                      </div>
                    </button>
                  );
                })}
              </nav>

              {/* MODULE HEADER */}
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="space-y-1.5 max-w-[66ch]">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-blue-800 dark:text-blue-400">
                      Module {moduleIdx + 1} of {PREREQUISITE_MODULES.length}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeModule.preparesForLabel}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-slate-950 dark:text-slate-50 tracking-tight text-balance">
                    {activeModule.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleJumpToWeek(activeModule.targetWeekId)}
                  className="text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  See used in {formatClassLabel(activeModule.targetWeekId)} →
                </button>
              </div>

              {/* ========================================================== */}
              {/* MODULE 01: DEMAND CURVES, UNIT COST & PROFIT (pi)          */}
              {/* ========================================================== */}
              {moduleIdx === 0 && (
                <section className="space-y-5 animate-fadeIn">
                  <p className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-[70ch]">
                    In economics, <strong>π is profit (not 3.14)</strong>. When firms flood a
                    market with more units (<MathTex tex="Q" />), customers will only absorb the
                    extra supply at a lower price along the demand line{" "}
                    <MathTex tex="P(Q) = 100 - Q" />. Profit equals{" "}
                    <strong>unit margin times volume</strong>:{" "}
                    <MathTex tex="\pi = (P - c) \times Q" />. Drag the sliders to watch why shipping
                    too much eventually shrinks profit.
                  </p>

                  {/* Two-Zone Interactive Sandbox */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                    {/* Left: Live Demand & Profit Rectangle SVG */}
                    <div className="lg:col-span-7 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/65 p-4 flex flex-col justify-between">
                      <svg
                        viewBox="0 0 460 260"
                        role="img"
                        aria-label={`Demand curve P = 100 - Q at Q = ${demandQ}, Price = $${marketPrice}, Unit Cost = $${unitCost}, Profit = $${totalProfit}`}
                        className="w-full h-auto"
                      >
                        {/* Gridlines */}
                        {[20, 40, 60, 80, 100].map((v) => (
                          <g key={v}>
                            <line
                              x1={dPlotLeft}
                              y1={dY(v)}
                              x2={dPlotRight}
                              y2={dY(v)}
                              className="stroke-stone-200/80 dark:stroke-slate-800"
                              strokeWidth={1}
                            />
                            <text
                              x={dPlotLeft - 8}
                              y={dY(v) + 4}
                              textAnchor="end"
                              className="text-[10px] font-mono fill-slate-500 dark:fill-slate-400"
                            >
                              ${v}
                            </text>
                            <text
                              x={dX(v)}
                              y={dPlotBottom + 16}
                              textAnchor="middle"
                              className="text-[10px] font-mono fill-slate-500 dark:fill-slate-400"
                            >
                              {v}
                            </text>
                          </g>
                        ))}

                        {/* Shaded Total Cost Rectangle (0..Q, 0..min(c, P) or c) */}
                        <rect
                          x={dPlotLeft}
                          y={dY(unitCost)}
                          width={Math.max(0, dX(demandQ) - dPlotLeft)}
                          height={Math.max(0, dPlotBottom - dY(unitCost))}
                          className="fill-amber-500/18 dark:fill-amber-400/15"
                        />

                        {/* Shaded Profit (or Loss) Rectangle between P and c */}
                        {unitMargin >= 0 ? (
                          <rect
                            x={dPlotLeft}
                            y={dY(marketPrice)}
                            width={Math.max(0, dX(demandQ) - dPlotLeft)}
                            height={Math.max(0, dY(unitCost) - dY(marketPrice))}
                            className="fill-emerald-600/22 dark:fill-emerald-400/22 stroke-emerald-700/60 dark:stroke-emerald-400/60"
                            strokeWidth={1.25}
                          />
                        ) : (
                          <rect
                            x={dPlotLeft}
                            y={dY(unitCost)}
                            width={Math.max(0, dX(demandQ) - dPlotLeft)}
                            height={Math.max(0, dY(marketPrice) - dY(unitCost))}
                            className="fill-rose-600/24 dark:fill-rose-400/25 stroke-rose-700/70 dark:stroke-rose-400/70"
                            strokeWidth={1.25}
                          />
                        )}

                        {/* Axes */}
                        <line
                          x1={dPlotLeft}
                          y1={dPlotTop}
                          x2={dPlotLeft}
                          y2={dPlotBottom}
                          className="stroke-slate-500 dark:stroke-slate-500"
                          strokeWidth={1.5}
                        />
                        <line
                          x1={dPlotLeft}
                          y1={dPlotBottom}
                          x2={dPlotRight}
                          y2={dPlotBottom}
                          className="stroke-slate-500 dark:stroke-slate-500"
                          strokeWidth={1.5}
                        />

                        {/* Demand Curve P = 100 - Q */}
                        <line
                          x1={dX(0)}
                          y1={dY(100)}
                          x2={dX(100)}
                          y2={dY(0)}
                          className="stroke-blue-800 dark:stroke-blue-400"
                          strokeWidth={2.5}
                        />

                        {/* Unit Cost Line */}
                        <line
                          x1={dPlotLeft}
                          y1={dY(unitCost)}
                          x2={dPlotRight}
                          y2={dY(unitCost)}
                          className="stroke-amber-700 dark:stroke-amber-400"
                          strokeWidth={1.75}
                          strokeDasharray="5 4"
                        />
                        <text
                          x={dPlotRight - 4}
                          y={dY(unitCost) - 5}
                          textAnchor="end"
                          className="text-[10.5px] font-mono font-semibold fill-amber-800 dark:fill-amber-300"
                        >
                          Unit cost c = ${unitCost}
                        </text>

                        {/* Dashed guides from (Q, P) */}
                        <line
                          x1={dX(demandQ)}
                          y1={dY(marketPrice)}
                          x2={dX(demandQ)}
                          y2={dPlotBottom}
                          className="stroke-blue-700/60 dark:stroke-blue-400/60"
                          strokeWidth={1.25}
                          strokeDasharray="3 3"
                        />

                        {/* Operating Point */}
                        <circle
                          cx={dX(demandQ)}
                          cy={dY(marketPrice)}
                          r={5.5}
                          className="fill-blue-800 dark:fill-blue-400 stroke-white dark:stroke-slate-950"
                          strokeWidth={2}
                        />
                        <text
                          x={Math.min(dPlotRight - 65, dX(demandQ) + 10)}
                          y={Math.max(dPlotTop + 14, dY(marketPrice) - 8)}
                          className="text-[11px] font-mono font-bold fill-blue-900 dark:fill-blue-200"
                        >
                          (Q={demandQ}, P=${marketPrice})
                        </text>

                        {/* Box Label inside Profit Region */}
                        {demandQ >= 16 && Math.abs(unitMargin) >= 12 && (
                          <text
                            x={dPlotLeft + (dX(demandQ) - dPlotLeft) / 2}
                            y={
                              unitMargin >= 0
                                ? dY(marketPrice) + (dY(unitCost) - dY(marketPrice)) / 2 + 4
                                : dY(unitCost) + (dY(marketPrice) - dY(unitCost)) / 2 + 4
                            }
                            textAnchor="middle"
                            className={`text-[11px] font-mono font-bold ${
                              unitMargin >= 0
                                ? "fill-emerald-900 dark:fill-emerald-200"
                                : "fill-rose-900 dark:fill-rose-200"
                            }`}
                          >
                            {unitMargin >= 0 ? `Profit $${totalProfit}` : `Loss -$${Math.abs(totalProfit)}`}
                          </text>
                        )}

                        {/* Axis Titles */}
                        <text
                          x={(dPlotLeft + dPlotRight) / 2}
                          y={248}
                          textAnchor="middle"
                          className="text-[11px] font-medium fill-slate-600 dark:fill-slate-400"
                        >
                          Total Market Quantity (Q units)
                        </text>
                        <text
                          x={16}
                          y={(dPlotTop + dPlotBottom) / 2}
                          textAnchor="middle"
                          transform={`rotate(-90 16 ${(dPlotTop + dPlotBottom) / 2})`}
                          className="text-[11px] font-medium fill-slate-600 dark:fill-slate-400"
                        >
                          Price ($/unit)
                        </text>
                      </svg>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11.5px] text-slate-600 dark:text-slate-400">
                        <span>
                          Shaded green box = Profit{" "}
                          <span className="font-mono">(P − c) × Q</span> · Amber base = Total Cost{" "}
                          <span className="font-mono">c × Q</span>
                        </span>
                      </div>
                    </div>

                    {/* Right: Controls & Live Tabular Readouts */}
                    <div className="lg:col-span-5 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <label
                              htmlFor="primer-demand-q"
                              className="font-semibold text-slate-800 dark:text-slate-200"
                            >
                              Total Units Shipped (Q)
                            </label>
                            <span className="font-mono tabular-nums font-bold text-blue-800 dark:text-blue-400">
                              {demandQ} units
                            </span>
                          </div>
                          <input
                            id="primer-demand-q"
                            type="range"
                            min={10}
                            max={90}
                            step={5}
                            value={demandQ}
                            onChange={(e) => setDemandQ(Number(e.target.value))}
                            className="w-full accent-blue-800 dark:accent-blue-400 cursor-pointer"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <label
                              htmlFor="primer-unit-cost"
                              className="font-semibold text-slate-800 dark:text-slate-200"
                            >
                              Unit Production Cost (c)
                            </label>
                            <span className="font-mono tabular-nums font-bold text-amber-800 dark:text-amber-300">
                              ${unitCost} / unit
                            </span>
                          </div>
                          <input
                            id="primer-unit-cost"
                            type="range"
                            min={10}
                            max={50}
                            step={5}
                            value={unitCost}
                            onChange={(e) => setUnitCost(Number(e.target.value))}
                            className="w-full accent-amber-700 dark:accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 pt-1">
                          <div className="rounded-lg bg-[#FBF9F5] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-2.5">
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Market Price (100 − Q)
                            </div>
                            <div className="font-mono tabular-nums text-base font-bold text-slate-950 dark:text-slate-50">
                              ${marketPrice}
                            </div>
                          </div>
                          <div className="rounded-lg bg-[#FBF9F5] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-2.5">
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Unit Margin (P − c)
                            </div>
                            <div
                              className={`font-mono tabular-nums text-base font-bold ${
                                unitMargin >= 0
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-700 dark:text-rose-400"
                              }`}
                            >
                              {unitMargin >= 0 ? `$${unitMargin}` : `-$${Math.abs(unitMargin)}`}
                            </div>
                          </div>
                          <div className="rounded-lg bg-[#FBF9F5] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-2.5">
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Revenue (P × Q)
                            </div>
                            <div className="font-mono tabular-nums text-base font-bold text-slate-900 dark:text-slate-100">
                              ${totalRevenue.toLocaleString()}
                            </div>
                          </div>
                          <div className="rounded-lg bg-[#FBF9F5] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-2.5">
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Total Profit (π)
                            </div>
                            <div
                              className={`font-mono tabular-nums text-base font-bold ${
                                totalProfit >= 0
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-700 dark:text-rose-400"
                              }`}
                            >
                              {totalProfit >= 0
                                ? `$${totalProfit.toLocaleString()}`
                                : `-$${Math.abs(totalProfit).toLocaleString()}`}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-stone-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-600 dark:text-slate-400">
                          {unitMargin < 0
                            ? "Losing money: price dropped below unit cost!"
                            : demandQ === optimalQ
                              ? `Sweet spot: profit peaks right at Q = ${optimalQ}.`
                              : `Tip: try Q = ${optimalQ} to see peak monopoly profit.`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDemandQ(optimalQ)}
                          className="font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Jump to Peak
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* ========================================================== */}
              {/* MODULE 02: EXPECTED VALUE & INDIFFERENCE ALGEBRA           */}
              {/* ========================================================== */}
              {moduleIdx === 1 && (
                <section className="space-y-5 animate-fadeIn">
                  <p className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-[70ch]">
                    When an outcome is uncertain, we compute a weighted average called{" "}
                    <strong>Expected Value</strong>:{" "}
                    <MathTex tex="E = p \cdot A + (1 - p) \cdot B" />. In Mixed Strategies (Class
                    5) and Auctions (Class 8), you simply set two options equal to find the{" "}
                    <strong>break-even probability</strong> where a player is indifferent.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                    {/* Left: Live Crossover SVG */}
                    <div className="lg:col-span-7 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/65 p-4 flex flex-col justify-between">
                      <svg
                        viewBox="0 0 460 250"
                        role="img"
                        aria-label={`Expected value chart comparing Promo ($10M or $2M) against Safe $6M baseline at p = ${mixProbPct}%`}
                        className="w-full h-auto"
                      >
                        {/* Horizontal Gridlines */}
                        {[0, 2, 4, 6, 8, 10, 12].map((d) => (
                          <g key={d}>
                            <line
                              x1={evLeft}
                              y1={evY(d)}
                              x2={evRight}
                              y2={evY(d)}
                              className="stroke-stone-200/80 dark:stroke-slate-800"
                              strokeWidth={1}
                            />
                            <text
                              x={evLeft - 8}
                              y={evY(d) + 4}
                              textAnchor="end"
                              className="text-[10px] font-mono fill-slate-500 dark:fill-slate-400"
                            >
                              ${d}M
                            </text>
                          </g>
                        ))}
                        {[0, 0.25, 0.5, 0.75, 1].map((pv) => (
                          <text
                            key={pv}
                            x={evX(pv)}
                            y={evBottom + 16}
                            textAnchor="middle"
                            className="text-[10px] font-mono fill-slate-500 dark:fill-slate-400"
                          >
                            {Math.round(pv * 100)}%
                          </text>
                        ))}

                        {/* Axes */}
                        <line
                          x1={evLeft}
                          y1={evTop}
                          x2={evLeft}
                          y2={evBottom}
                          className="stroke-slate-500"
                          strokeWidth={1.5}
                        />
                        <line
                          x1={evLeft}
                          y1={evBottom}
                          x2={evRight}
                          y2={evBottom}
                          className="stroke-slate-500"
                          strokeWidth={1.5}
                        />

                        {/* Safe Option Horizontal Line ($6M) */}
                        <line
                          x1={evX(0)}
                          y1={evY(6)}
                          x2={evX(1)}
                          y2={evY(6)}
                          className="stroke-amber-700 dark:stroke-amber-400"
                          strokeWidth={2.25}
                          strokeDasharray="6 4"
                        />
                        <text
                          x={evRight - 6}
                          y={evY(6) - 6}
                          textAnchor="end"
                          className="text-[10.5px] font-mono font-semibold fill-amber-800 dark:fill-amber-300"
                        >
                          Safe Option = $6.0M
                        </text>

                        {/* Promo Expected Value Line (2 -> 10) */}
                        <line
                          x1={evX(0)}
                          y1={evY(2)}
                          x2={evX(1)}
                          y2={evY(10)}
                          className="stroke-blue-800 dark:stroke-blue-400"
                          strokeWidth={2.75}
                        />
                        <text
                          x={evX(0.86)}
                          y={evY(9.6)}
                          textAnchor="middle"
                          className="text-[10.5px] font-mono font-semibold fill-blue-800 dark:fill-blue-300"
                        >
                          Promo E(p)
                        </text>

                        {/* Break-Even Marker at p = 0.50 */}
                        <circle
                          cx={evX(0.5)}
                          cy={evY(6)}
                          r={4.5}
                          className="fill-emerald-600 dark:fill-emerald-400"
                        />
                        <text
                          x={evX(0.5)}
                          y={evY(6) + 18}
                          textAnchor="middle"
                          className="text-[10px] font-mono font-semibold fill-emerald-800 dark:fill-emerald-300"
                        >
                          Break-even p* = 50%
                        </text>

                        {/* Current p Vertical Line & Dot */}
                        <line
                          x1={evX(prob)}
                          y1={evTop}
                          x2={evX(prob)}
                          y2={evBottom}
                          className="stroke-blue-600/45 dark:stroke-blue-400/45"
                          strokeWidth={1.5}
                        />
                        <circle
                          cx={evX(prob)}
                          cy={evY(expectedPromo)}
                          r={6}
                          className="fill-blue-800 dark:fill-blue-400 stroke-white dark:stroke-slate-950"
                          strokeWidth={2}
                        />
                        <text
                          x={prob > 0.72 ? evX(prob) - 10 : evX(prob) + 10}
                          y={evY(expectedPromo) - 9}
                          textAnchor={prob > 0.72 ? "end" : "start"}
                          className="text-[11px] font-mono font-bold fill-blue-900 dark:fill-blue-200"
                        >
                          ${expectedPromo.toFixed(2)}M
                        </text>

                        {/* Axis Title */}
                        <text
                          x={(evLeft + evRight) / 2}
                          y={238}
                          textAnchor="middle"
                          className="text-[11px] font-medium fill-slate-600 dark:fill-slate-400"
                        >
                          Probability Rival Ignores Promo (p)
                        </text>
                      </svg>
                    </div>

                    {/* Right: Slider + Live Algebra Walkthrough */}
                    <div className="lg:col-span-5 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <label
                              htmlFor="primer-mix-p"
                              className="font-semibold text-slate-800 dark:text-slate-200"
                            >
                              Chance Rival Ignores Promo (p)
                            </label>
                            <span className="font-mono tabular-nums font-bold text-blue-800 dark:text-blue-400">
                              p = {prob.toFixed(2)} ({mixProbPct}%)
                            </span>
                          </div>
                          <input
                            id="primer-mix-p"
                            type="range"
                            min={0}
                            max={100}
                            step={5}
                            value={mixProbPct}
                            onChange={(e) => setMixProbPct(Number(e.target.value))}
                            className="w-full accent-blue-800 dark:accent-blue-400 cursor-pointer"
                          />
                        </div>

                        {/* Live Calculation Breakdown */}
                        <div className="rounded-lg bg-[#FBF9F5] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-3.5 space-y-2 text-xs">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            Live Weighted Average:
                          </div>
                          <div className="font-mono tabular-nums text-slate-700 dark:text-slate-300 leading-relaxed">
                            E = ({prob.toFixed(2)} × $10M) + ({(1 - prob).toFixed(2)} × $2M)
                            <br />
                            E = ${(10 * prob).toFixed(2)}M + ${(2 * (1 - prob)).toFixed(2)}M ={" "}
                            <strong className="text-blue-800 dark:text-blue-300">
                              ${expectedPromo.toFixed(2)}M
                            </strong>
                          </div>
                          <div
                            className={`pt-1.5 border-t border-stone-200/70 dark:border-slate-800 font-semibold ${
                              Math.abs(evDiff) < 0.05
                                ? "text-emerald-700 dark:text-emerald-400"
                                : evDiff > 0
                                  ? "text-blue-800 dark:text-blue-300"
                                  : "text-amber-800 dark:text-amber-300"
                            }`}
                          >
                            Verdict: {evStatus} (vs. $6.00M safe)
                          </div>
                        </div>

                        {/* 2-Line Indifference Algebra Box */}
                        <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            How to solve for the exact tie in 2 lines:
                          </div>
                          <div className="font-mono tabular-nums text-[11.5px] text-slate-700 dark:text-slate-300">
                            10p + 2(1 − p) = 6 → 8p + 2 = 6 → p* = 4/8 = 0.50
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-stone-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500 dark:text-slate-400">
                          Want to see exact indifference?
                        </span>
                        <button
                          type="button"
                          onClick={() => setMixProbPct(50)}
                          className="font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Set p = 50%
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* ========================================================== */}
              {/* MODULE 03: PATIENCE (delta) & PRESENT VALUE STREAMS        */}
              {/* ========================================================== */}
              {moduleIdx === 2 && (
                <section className="space-y-5 animate-fadeIn">
                  <p className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-[70ch]">
                    In Repeated Competition (Class 7) and Bargaining (Class 10),{" "}
                    <MathTex tex="\delta" /> measures <strong>how patient you are</strong> (from 0 =
                    only care about today, up toward 1 = future matters almost as much as today).
                    Because each future year shrinks by <MathTex tex="\delta" />, an endless stream
                    of <MathTex tex="\$10\text{M}" />/year adds up to a clean finite total:{" "}
                    <MathTex tex="\text{PV} = \frac{\$10\text{M}}{1 - \delta}" />.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                    {/* Left: Decaying Future Bar Chart SVG */}
                    <div className="lg:col-span-7 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/65 p-4 flex flex-col justify-between">
                      <svg
                        viewBox="0 0 460 250"
                        role="img"
                        aria-label={`Present value of $10M annual cash flow at patience delta = ${patienceDelta.toFixed(2)}, total present value $${totalPV.toFixed(1)}M`}
                        className="w-full h-auto"
                      >
                        {/* Horizontal Gridlines ($0M..$10M) */}
                        {[0, 2, 4, 6, 8, 10].map((v) => {
                          const y = 205 - (v / 10) * 165;
                          return (
                            <g key={v}>
                              <line
                                x1={48}
                                y1={y}
                                x2={436}
                                y2={y}
                                className="stroke-stone-200/80 dark:stroke-slate-800"
                                strokeWidth={1}
                              />
                              <text
                                x={40}
                                y={y + 4}
                                textAnchor="end"
                                className="text-[10px] font-mono fill-slate-500 dark:fill-slate-400"
                              >
                                ${v}M
                              </text>
                            </g>
                          );
                        })}

                        {/* Bars for Today .. Year 7 */}
                        {yearlyBars.map((bar, idx) => {
                          const barW = 34;
                          const gap = 12;
                          const x = 58 + idx * (barW + gap);
                          const h = (bar.value / 10) * 165;
                          const y = 205 - h;
                          return (
                            <g key={bar.label}>
                              <rect
                                x={x}
                                y={y}
                                width={barW}
                                height={Math.max(2, h)}
                                rx={4}
                                className={
                                  idx === 0
                                    ? "fill-blue-800 dark:fill-blue-400"
                                    : "fill-blue-600/75 dark:fill-blue-500/70"
                                }
                              />
                              <text
                                x={x + barW / 2}
                                y={y - 6}
                                textAnchor="middle"
                                className="text-[9.5px] font-mono font-semibold fill-slate-700 dark:fill-slate-300"
                              >
                                ${bar.value.toFixed(1)}
                              </text>
                              <text
                                x={x + barW / 2}
                                y={222}
                                textAnchor="middle"
                                className="text-[10px] font-mono fill-slate-600 dark:fill-slate-400"
                              >
                                {bar.label}
                              </text>
                            </g>
                          );
                        })}

                        <text
                          x={242}
                          y={242}
                          textAnchor="middle"
                          className="text-[10.5px] fill-slate-500 dark:fill-slate-400"
                        >
                          First 8 periods = ${first8Sum.toFixed(1)}M · Remaining Years 8–∞ = $
                          {tailSum.toFixed(1)}M
                        </text>
                      </svg>
                    </div>

                    {/* Right: Delta Slider & Closed-Form Readout */}
                    <div className="lg:col-span-5 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <label
                              htmlFor="primer-delta"
                              className="font-semibold text-slate-800 dark:text-slate-200"
                            >
                              Patience / Discount Factor (δ)
                            </label>
                            <span className="font-mono tabular-nums font-bold text-blue-800 dark:text-blue-400">
                              δ = {patienceDelta.toFixed(2)}
                            </span>
                          </div>
                          <input
                            id="primer-delta"
                            type="range"
                            min={0.5}
                            max={0.95}
                            step={0.05}
                            value={patienceDelta}
                            onChange={(e) => setPatienceDelta(Number(e.target.value))}
                            className="w-full accent-blue-800 dark:accent-blue-400 cursor-pointer"
                          />
                          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                            <span>Impatient (0.50)</span>
                            <span>Very Patient (0.95)</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <div className="rounded-lg bg-[#FBF9F5] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-3">
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Multiplier 1 / (1 − δ)
                            </div>
                            <div className="font-mono tabular-nums text-lg font-bold text-slate-950 dark:text-slate-50">
                              {pvMultiplier.toFixed(1)}×
                            </div>
                          </div>
                          <div className="rounded-lg bg-[#FBF9F5] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-3">
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Infinite Stream PV
                            </div>
                            <div className="font-mono tabular-nums text-lg font-bold text-blue-800 dark:text-blue-400">
                              ${totalPV.toFixed(1)}M
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          At <strong>δ = {patienceDelta.toFixed(2)}</strong>, a $10M profit earned
                          next year feels like{" "}
                          <strong>${(10 * patienceDelta).toFixed(2)}M today</strong>. That is why
                          patient firms value long-term peace far more than a one-time discount grab.
                        </p>
                      </div>

                      <div className="pt-2 border-t border-stone-200/80 dark:border-slate-800 flex items-center gap-2 flex-wrap">
                        {[
                          { val: 0.5, label: "δ = 0.50 ($20M)" },
                          { val: 0.8, label: "δ = 0.80 ($50M)" },
                          { val: 0.9, label: "δ = 0.90 ($100M)" },
                        ].map((preset) => (
                          <button
                            key={preset.val}
                            type="button"
                            onClick={() => setPatienceDelta(preset.val)}
                            className={`px-2.5 py-1 rounded-md border text-[11px] font-mono transition-colors cursor-pointer ${
                              Math.abs(patienceDelta - preset.val) < 0.005
                                ? "border-blue-700 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200 font-semibold"
                                : "border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* ========================================================== */}
              {/* MODULE 04: READING INEQUALITIES & WORKING ZONES            */}
              {/* ========================================================== */}
              {moduleIdx === 3 && (
                <section className="space-y-5 animate-fadeIn">
                  <p className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-[70ch]">
                    Later classes frequently show a “sandwich inequality” like{" "}
                    <MathTex tex="c_H \le \Delta P \le c_L" />. Do not read it as scary math—read it
                    as <strong>two practical business gates</strong>: Gate 1 checks that a warranty
                    or contract is affordable for the reliable firm, while Gate 2 checks that it is{" "}
                    <strong>too expensive for a weak imitator to copy</strong>.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                    {/* Left: Live Threshold Number Line & Cost Comparison SVG */}
                    <div className="lg:col-span-7 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/65 p-4 flex flex-col justify-between gap-3">
                      <svg
                        viewBox="0 0 460 235"
                        role="img"
                        aria-label={`Warranty threshold check at W = $${warrantyK}k: reliable brand cost $${goodBrandCostK.toFixed(2)}k vs imitator cost $${imitatorCostK.toFixed(2)}k against $3.5k price premium`}
                        className="w-full h-auto"
                      >
                        {/* Top half: Working Zone Number Line */}
                        <text
                          x={thLeft}
                          y={22}
                          className="text-[11px] font-semibold fill-slate-700 dark:fill-slate-300"
                        >
                          Warranty Payout Size (W) · Minimum Separating Cutoff = $8.75k
                        </text>

                        {/* Fail Zone ($0k .. $8.75k) */}
                        <rect
                          x={thLeft}
                          y={34}
                          width={thX(thresholdMinW) - thLeft}
                          height={24}
                          rx={4}
                          className="fill-rose-500/18 dark:fill-rose-400/20 stroke-rose-600/45 dark:stroke-rose-400/45"
                        />
                        <text
                          x={(thLeft + thX(thresholdMinW)) / 2}
                          y={50}
                          textAnchor="middle"
                          className="text-[10px] font-semibold fill-rose-800 dark:fill-rose-300"
                        >
                          FAILS · Copycats Imitate
                        </text>

                        {/* Pass Zone ($8.75k .. $16k) */}
                        <rect
                          x={thX(thresholdMinW)}
                          y={34}
                          width={thRight - thX(thresholdMinW)}
                          height={24}
                          rx={4}
                          className="fill-emerald-600/20 dark:fill-emerald-400/20 stroke-emerald-700/50 dark:stroke-emerald-400/50"
                        />
                        <text
                          x={(thX(thresholdMinW) + thRight) / 2}
                          y={50}
                          textAnchor="middle"
                          className="text-[10px] font-semibold fill-emerald-800 dark:fill-emerald-300"
                        >
                          WORKING ZONE · Separates
                        </text>

                        {/* Current W Marker */}
                        <line
                          x1={thX(warrantyK)}
                          y1={28}
                          x2={thX(warrantyK)}
                          y2={68}
                          className="stroke-slate-900 dark:stroke-slate-100"
                          strokeWidth={2}
                        />
                        <circle
                          cx={thX(warrantyK)}
                          cy={46}
                          r={5.5}
                          className="fill-blue-800 dark:fill-blue-400 stroke-white dark:stroke-slate-950"
                          strokeWidth={2}
                        />
                        <text
                          x={thX(warrantyK)}
                          y={80}
                          textAnchor="middle"
                          className="text-[10.5px] font-mono font-bold fill-blue-900 dark:fill-blue-200"
                        >
                          W = ${warrantyK.toFixed(1)}k
                        </text>

                        {/* Bottom half: Expected Cost Bars vs $3.5k Price Premium */}
                        <text
                          x={thLeft}
                          y={114}
                          className="text-[11px] font-semibold fill-slate-700 dark:fill-slate-300"
                        >
                          Expected Warranty Cost vs. Quality Price Premium (ΔP = $3.5k)
                        </text>

                        {/* Scale: $0k..$7k mapped to x: 132..424 */}
                        {(() => {
                          const bLeft = 132;
                          const bRight = 424;
                          const bX = (k: number) => bLeft + (Math.min(7, k) / 7) * (bRight - bLeft);
                          return (
                            <g>
                              {/* Reliable Firm Bar (5% * W) */}
                              <text
                                x={bLeft - 8}
                                y={145}
                                textAnchor="end"
                                className="text-[10.5px] font-medium fill-slate-700 dark:fill-slate-300"
                              >
                                Good Brand (5%)
                              </text>
                              <rect
                                x={bLeft}
                                y={130}
                                width={Math.max(4, bX(goodBrandCostK) - bLeft)}
                                height={22}
                                rx={4}
                                className="fill-emerald-600/80 dark:fill-emerald-400/80"
                              />
                              <text
                                x={bX(goodBrandCostK) + 6}
                                y={145}
                                className="text-[10.5px] font-mono font-semibold fill-emerald-800 dark:fill-emerald-300"
                              >
                                ${goodBrandCostK.toFixed(2)}k
                              </text>

                              {/* Weak Copycat Bar (40% * W) */}
                              <text
                                x={bLeft - 8}
                                y={183}
                                textAnchor="end"
                                className="text-[10.5px] font-medium fill-slate-700 dark:fill-slate-300"
                              >
                                Copycat (40%)
                              </text>
                              <rect
                                x={bLeft}
                                y={168}
                                width={Math.max(4, bX(imitatorCostK) - bLeft)}
                                height={22}
                                rx={4}
                                className={
                                  gate2Pass
                                    ? "fill-blue-700/80 dark:fill-blue-400/80"
                                    : "fill-rose-600/80 dark:fill-rose-400/80"
                                }
                              />
                              <text
                                x={Math.min(bRight - 2, bX(imitatorCostK) + 6)}
                                y={183}
                                className={`text-[10.5px] font-mono font-semibold ${
                                  gate2Pass
                                    ? "fill-blue-900 dark:fill-blue-200"
                                    : "fill-rose-800 dark:fill-rose-300"
                                }`}
                              >
                                ${imitatorCostK.toFixed(2)}k
                              </text>

                              {/* Vertical Reference Line: Price Premium ΔP = $3.5k */}
                              <line
                                x1={bX(qualityPremiumK)}
                                y1={122}
                                x2={bX(qualityPremiumK)}
                                y2={204}
                                className="stroke-amber-700 dark:stroke-amber-400"
                                strokeWidth={2}
                                strokeDasharray="4 3"
                              />
                              <text
                                x={bX(qualityPremiumK)}
                                y={220}
                                textAnchor="middle"
                                className="text-[10.5px] font-mono font-bold fill-amber-800 dark:fill-amber-300"
                              >
                                Price Premium ΔP = $3.50k
                              </text>
                            </g>
                          );
                        })()}
                      </svg>
                    </div>

                    {/* Right: Warranty Slider + Two-Gate Inequality Status */}
                    <div className="lg:col-span-5 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <label
                              htmlFor="primer-warranty"
                              className="font-semibold text-slate-800 dark:text-slate-200"
                            >
                              Warranty Payout (W)
                            </label>
                            <span className="font-mono tabular-nums font-bold text-blue-800 dark:text-blue-400">
                              ${warrantyK.toFixed(1)}k
                            </span>
                          </div>
                          <input
                            id="primer-warranty"
                            type="range"
                            min={2}
                            max={16}
                            step={0.5}
                            value={warrantyK}
                            onChange={(e) => setWarrantyK(Number(e.target.value))}
                            className="w-full accent-blue-800 dark:accent-blue-400 cursor-pointer"
                          />
                        </div>

                        {/* Two-Gate Checklist */}
                        <div className="space-y-2.5 text-xs">
                          <div className="rounded-lg bg-[#FBF9F5] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-3 flex items-start justify-between gap-2">
                            <div>
                              <div className="font-semibold text-slate-900 dark:text-slate-100">
                                Gate 1: Good Brand Profits (c_H ≤ $3.5k)
                              </div>
                              <div className="font-mono tabular-nums text-slate-600 dark:text-slate-400 mt-0.5">
                                5% × ${warrantyK.toFixed(1)}k = ${goodBrandCostK.toFixed(2)}k
                              </div>
                            </div>
                            <span
                              className={`font-mono font-bold shrink-0 ${
                                gate1Pass
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-700 dark:text-rose-400"
                              }`}
                            >
                              {gate1Pass ? "PASS" : "FAIL"}
                            </span>
                          </div>

                          <div className="rounded-lg bg-[#FBF9F5] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-3 flex items-start justify-between gap-2">
                            <div>
                              <div className="font-semibold text-slate-900 dark:text-slate-100">
                                Gate 2: Copycat Deterred (c_L ≥ $3.5k)
                              </div>
                              <div className="font-mono tabular-nums text-slate-600 dark:text-slate-400 mt-0.5">
                                40% × ${warrantyK.toFixed(1)}k = ${imitatorCostK.toFixed(2)}k
                              </div>
                            </div>
                            <span
                              className={`font-mono font-bold shrink-0 ${
                                gate2Pass
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-700 dark:text-rose-400"
                              }`}
                            >
                              {gate2Pass ? "PASS" : "FAIL"}
                            </span>
                          </div>
                        </div>

                        <div
                          className={`text-xs font-semibold ${
                            bothGatesPass
                              ? "text-emerald-800 dark:text-emerald-300"
                              : "text-rose-800 dark:text-rose-300"
                          }`}
                        >
                          {bothGatesPass
                            ? "Overall: PASS — Both inequalities hold, so the warranty proves quality."
                            : "Overall: FAIL — Imitator cost stays below $3.5k, so weak rivals copy it."}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-stone-200/80 dark:border-slate-800 flex items-center gap-2 flex-wrap">
                        {[
                          { val: 6, label: "Too Small ($6k)" },
                          { val: 9, label: "Clears Cutoff ($9k)" },
                          { val: 12, label: "Safe Margin ($12k)" },
                        ].map((preset) => (
                          <button
                            key={preset.val}
                            type="button"
                            onClick={() => setWarrantyK(preset.val)}
                            className={`px-2.5 py-1 rounded-md border text-[11px] font-mono transition-colors cursor-pointer ${
                              Math.abs(warrantyK - preset.val) < 0.05
                                ? "border-blue-700 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200 font-semibold"
                                : "border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* PER-MODULE QUICK CHECK */}
              <div className="pt-4 border-t border-stone-200/90 dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Quick Check: {activeModule.quickCheck.prompt}
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                    Checks passed: {answeredCorrectCount}/{PREREQUISITE_MODULES.length}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeModule.quickCheck.options.map((optLabel, idx) => {
                    const isPicked = activeAnswer === idx;
                    const isRight = idx === activeModule.quickCheck.correctIndex;
                    return (
                      <button
                        key={optLabel}
                        type="button"
                        onClick={() =>
                          setCheckAnswers((prev) => ({ ...prev, [activeModule.id]: idx }))
                        }
                        className={`px-3.5 py-2 min-h-[38px] rounded-lg border text-xs font-medium transition-colors text-left cursor-pointer ${
                          isPicked
                            ? isRight
                              ? "border-emerald-600 dark:border-emerald-400 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-900 dark:text-emerald-200 font-semibold"
                              : "border-rose-600 dark:border-rose-400 bg-rose-50 dark:bg-rose-950/45 text-rose-900 dark:text-rose-200 font-semibold"
                            : "border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                        }`}
                      >
                        {optLabel}
                      </button>
                    );
                  })}
                </div>
                {activeAnswer !== undefined && (
                  <p
                    className={`text-xs font-medium leading-relaxed ${
                      activeAnswer === activeModule.quickCheck.correctIndex
                        ? "text-emerald-800 dark:text-emerald-300"
                        : "text-rose-800 dark:text-rose-300"
                    }`}
                  >
                    {activeAnswer === activeModule.quickCheck.correctIndex
                      ? activeModule.quickCheck.correctExplanation
                      : activeModule.quickCheck.incorrectExplanation}
                  </p>
                )}
              </div>

              {/* BOTTOM MODULE NAVIGATION + COMPLETION CTA */}
              <div className="pt-4 border-t border-stone-200/90 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setModuleIdx((prev) => Math.max(0, prev - 1))}
                  disabled={moduleIdx === 0}
                  className="px-3.5 py-2 min-h-[38px] rounded-lg border border-stone-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
                >
                  ← Previous Module
                </button>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  Module {moduleIdx + 1} / {PREREQUISITE_MODULES.length}
                </span>
                {moduleIdx < PREREQUISITE_MODULES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setModuleIdx((prev) =>
                        Math.min(PREREQUISITE_MODULES.length - 1, prev + 1)
                      )
                    }
                    className="px-4 py-2 min-h-[38px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Next Module →
                  </button>
                ) : (
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setActiveTab("symbols")}
                      className="px-3.5 py-2 min-h-[38px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Symbol Decoder
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onMarkPrimerCompleted(true);
                        handleJumpToWeek(0);
                      }}
                      className="px-4 py-2 min-h-[38px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {primerCompleted
                        ? "Open Class 1 →"
                        : "Mark Complete & Open Class 1 →"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: INTERACTIVE SYMBOL & NOTATION DECODER                   */}
          {/* ============================================================== */}
          {activeTab === "symbols" && (
            <div className="space-y-6 animate-fadeIn">
              {/* Interactive Equation Breakdown */}
              <section className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/65 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-slate-950 dark:text-slate-50">
                      Interactive Formula Translator
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Click any highlighted piece of an equation to translate it into plain English.
                    </p>
                  </div>
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-xs">
                    {INTERACTIVE_FORMULA_BREAKDOWNS.map((formula) => (
                      <button
                        key={formula.id}
                        type="button"
                        onClick={() => handleSelectFormula(formula.id)}
                        className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          activeFormula.id === formula.id
                            ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100"
                        }`}
                      >
                        {formula.title.split(" ")[0]} {formula.title.split(" ")[1]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clickable Equation Tokens */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 py-3 px-4 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800">
                  {activeFormula.tokens.map((token) => {
                    const isSelected = activeToken.id === token.id;
                    return (
                      <button
                        key={token.id}
                        type="button"
                        onClick={() => setSelectedTokenId(token.id)}
                        aria-pressed={isSelected}
                        className={`px-2.5 py-2 rounded-lg border text-base sm:text-lg transition-colors cursor-pointer ${
                          isSelected
                            ? "border-blue-700 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/55 text-blue-950 dark:text-blue-100"
                            : "border-transparent hover:border-stone-300 dark:hover:border-slate-700 hover:bg-[#F7F5F0] dark:hover:bg-slate-800/70 text-slate-900 dark:text-slate-100"
                        }`}
                      >
                        <MathTex tex={token.latex} />
                      </button>
                    );
                  })}
                </div>

                {/* Selected Token Translation */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start pt-1">
                  <div className="md:col-span-7 space-y-1">
                    <div className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                      Selected Piece: {activeToken.label}
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {activeToken.plainEnglish}
                    </p>
                  </div>
                  <div className="md:col-span-5 md:border-l md:border-stone-200/90 md:dark:border-slate-800 md:pl-4 space-y-1.5">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {activeFormula.subtitle}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {activeFormula.plainSummary}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleJumpToWeek(activeFormula.weekId)}
                      className="text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      See in {formatClassLabel(activeFormula.weekId)} →
                    </button>
                  </div>
                </div>
              </section>

              {/* Search + Category Filter Bar */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={symbolQuery}
                      onChange={(e) => setSymbolQuery(e.target.value)}
                      placeholder="Search symbols or plain English (e.g., patience, profit, rival, δ)..."
                      aria-label="Search course math symbols and plain-English meanings"
                      className="w-full pl-3.5 pr-9 py-2 min-h-[38px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    {symbolQuery && (
                      <button
                        type="button"
                        onClick={() => setSymbolQuery("")}
                        aria-label="Clear symbol search"
                        className="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                      >
                        ×
                      </button>
                    )}
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    Showing {filteredSymbols.length} of {BEGINNER_SYMBOLS.length} symbols
                  </div>
                </div>

                {/* Category Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter symbols by topic"
                  className="flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 overflow-x-auto w-fit max-w-full"
                >
                  {SYMBOL_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={symbolCategory === cat.id}
                      onClick={() => setSymbolCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        symbolCategory === cat.id
                          ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 font-semibold border border-stone-200/80 dark:border-slate-700"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 border border-transparent"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Symbol Cards Grid */}
              {filteredSymbols.length === 0 ? (
                <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/50 p-8 text-center space-y-3">
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    No symbols match “{symbolQuery}”. Try searching for plain-English ideas like{" "}
                    <strong>profit</strong>, <strong>patience</strong>, <strong>rival</strong>, or{" "}
                    <strong>bid</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSymbolQuery("");
                      setSymbolCategory("all");
                    }}
                    className="px-3.5 py-2 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Clear search &amp; filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredSymbols.map((sym) => (
                    <article
                      key={sym.id}
                      className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="px-3 py-2 rounded-lg bg-[#FBF9F5] dark:bg-slate-950 border border-stone-200/90 dark:border-slate-800 text-base font-medium text-slate-950 dark:text-slate-50 shrink-0">
                              <MathTex tex={sym.latex} />
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-serif text-sm sm:text-[15px] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                                {sym.title}
                              </h4>
                              <div className="text-[11.5px] text-slate-500 dark:text-slate-400">
                                Say: {sym.spokenAs}
                              </div>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                          {sym.plainEnglish}
                        </p>

                        <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-2 border-t border-stone-200/70 dark:border-slate-800/80">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            Example:{" "}
                          </span>
                          {sym.businessExample}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 text-[11.5px]">
                        <span className="text-slate-500 dark:text-slate-400">
                          First appears in {formatClassLabel(sym.weekId)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleJumpToWeek(sym.weekId)}
                          className="font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Open Class →
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
