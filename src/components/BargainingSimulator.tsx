import React, { useState } from 'react';
import {
  Scale,
  Clock,
  TrendingUp,
  Layers,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { MathTex } from './MathTex';
import {
  NashBargainingFrontierChart,
  RubinsteinShareChart,
} from './InteractiveLabCharts';

export const BargainingSimulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'nash' | 'finite' | 'rubinstein' | 'package'>('nash');

  // --- TAB 1: NASH BARGAINING STATE ---
  const [totalSurplusF, setTotalSurplusF] = useState<number>(100);
  const [disagreementD1, setDisagreementD1] = useState<number>(20);
  const [disagreementD2, setDisagreementD2] = useState<number>(10);
  const [bargainingPowerAlpha, setBargainingPowerAlpha] = useState<number>(0.5); // alpha for Player 1

  const netSurplus = Math.max(0, totalSurplusF - (disagreementD1 + disagreementD2));
  const isFeasible = totalSurplusF >= disagreementD1 + disagreementD2;
  const nashX1 = isFeasible ? disagreementD1 + bargainingPowerAlpha * netSurplus : disagreementD1;
  const nashX2 = isFeasible ? disagreementD2 + (1 - bargainingPowerAlpha) * netSurplus : disagreementD2;

  // --- TAB 2: FINITE HORIZON STATE ---
  const [finitePie, setFinitePie] = useState<number>(100);
  const [deltaFinite, setDeltaFinite] = useState<number>(0.8);
  const [roundsT, setRoundsT] = useState<number>(3); // 1, 2, 3, 4

  // Compute backward induction path
  const computeFiniteHorizon = () => {
    // Array of rounds from round 1 to T
    // Round T: last round. The proposer in round T gets the entire pie remaining at that stage.
    // If T=1 (Ultimatum): P1 proposes, offers 0 to P2, P1 gets 100.
    // If T=2: Round 2 (P2 proposes): P2 gets 100, P1 gets 0.
    //         Round 1 (P1 proposes): P1 must offer P2 delta * 100. P1 gets 100 - delta * 100.
    // General dynamic programming backwards from T:
    const roundPayoffs: { round: number; proposer: 'P1' | 'P2'; p1Share: number; p2Share: number; presentValP1: number; presentValP2: number }[] = [];
    
    // Stage T payoffs if reached:
    // If T is odd, P1 proposes in round T and gets all 100 in round T terms.
    // If T is even, P2 proposes in round T and gets all 100 in round T terms.
    let nextP1Value = 0;
    let nextP2Value = 0;

    const tempRounds: { round: number; proposer: 'P1' | 'P2'; p1Share: number; p2Share: number }[] = [];

    for (let r = roundsT; r >= 1; r--) {
      const proposer = r % 2 === 1 ? 'P1' : 'P2';
      let p1Share = 0;
      let p2Share = 0;

      if (r === roundsT) {
        if (proposer === 'P1') {
          p1Share = finitePie;
          p2Share = 0;
        } else {
          p1Share = 0;
          p2Share = finitePie;
        }
      } else {
        if (proposer === 'P1') {
          // P1 must offer P2 at least delta * nextP2Value
          p2Share = deltaFinite * nextP2Value;
          p1Share = Math.max(0, finitePie - p2Share);
        } else {
          // P2 must offer P1 at least delta * nextP1Value
          p1Share = deltaFinite * nextP1Value;
          p2Share = Math.max(0, finitePie - p1Share);
        }
      }

      nextP1Value = p1Share;
      nextP2Value = p2Share;
      tempRounds.unshift({ round: r, proposer, p1Share, p2Share });
    }

    // Now calculate present values at Round 1
    return tempRounds.map(r => ({
      ...r,
      presentValP1: r.p1Share * Math.pow(deltaFinite, r.round - 1),
      presentValP2: r.p2Share * Math.pow(deltaFinite, r.round - 1)
    }));
  };

  const finiteRounds = computeFiniteHorizon();
  const round1Outcome = finiteRounds[0];

  // --- TAB 3: RUBINSTEIN INFINITE HORIZON STATE ---
  const [deltaP1, setDeltaP1] = useState<number>(0.6); // e.g. Cash-strapped startup
  const [deltaP2, setDeltaP2] = useState<number>(0.95); // e.g. Well-capitalized bank
  const [rubinsteinTotal, setRubinsteinTotal] = useState<number>(100);

  // Rubinstein alternating offers unique SPE formula:
  // x1* = (1 - delta2) / (1 - delta1 * delta2)
  // x2* = delta2 * (1 - delta1) / (1 - delta1 * delta2)
  const denom = 1 - (deltaP1 * deltaP2);
  const rubinsteinP1Share = denom > 0 ? (1 - deltaP2) / denom : 0.5;
  const rubinsteinP2Share = denom > 0 ? (deltaP2 * (1 - deltaP1)) / denom : 0.5;
  const rubinsteinP1Val = rubinsteinP1Share * rubinsteinTotal;
  const rubinsteinP2Val = rubinsteinP2Share * rubinsteinTotal;

  // Symmetric benchmark where delta = average
  const avgDelta = (deltaP1 + deltaP2) / 2;
  const symmetricP1Val = (1 / (1 + avgDelta)) * rubinsteinTotal;
  const symmetricP2Val = (avgDelta / (1 + avgDelta)) * rubinsteinTotal;

  // --- TAB 4: PACKAGE DEAL / MULTI-ISSUE STATE ---
  // Buyer (P1) and Seller (P2)
  // Issue 1: Price per unit ($20 to $80)
  // Issue 2: Exclusivity (Non-exclusive, Semi-exclusive, Exclusive 2-yr)
  // Issue 3: Payment terms (Net 30, Net 60, Net 90 upfront milestone)
  // Issue 4: Co-Marketing Budget ($0k, $10k, $30k)
  const [unitPrice, setUnitPrice] = useState<number>(50);
  const [exclusivity, setExclusivity] = useState<'none' | 'semi' | 'full'>('semi');
  const [paymentTerms, setPaymentTerms] = useState<'net30' | 'net60' | 'advance'>('net60');
  const [marketingBudget, setMarketingBudget] = useState<number>(15);

  // Valuation model:
  // Single-issue value without trades: Fixed $100k pie.
  // With package trades, total surplus expands because P1 values exclusivity more than P2 costs,
  // and P2 values advance cash flow more than P1 costs.
  const buyerValuationBase = 120; // Maximum willingness to pay
  const sellerCostBase = 30; // Production cost base

  // Exclusivity benefits/costs:
  const exclusivityBenefitBuyer = exclusivity === 'none' ? 0 : exclusivity === 'semi' ? 35 : 70;
  const exclusivityCostSeller = exclusivity === 'none' ? 0 : exclusivity === 'semi' ? 15 : 40;

  // Payment terms benefit/costs:
  const paymentBenefitSeller = paymentTerms === 'advance' ? 25 : paymentTerms === 'net60' ? 10 : 0;
  const paymentCostBuyer = paymentTerms === 'advance' ? 8 : paymentTerms === 'net60' ? 3 : 0;

  // Marketing synergy:
  const marketingBuyerValue = marketingBudget * 1.8;
  const marketingSellerCost = marketingBudget * 1.0;

  // Total Buyer Value:
  const buyerTotalVal = (buyerValuationBase - unitPrice) + exclusivityBenefitBuyer - paymentCostBuyer + (marketingBuyerValue - marketingBudget / 2);
  // Total Seller Profit:
  const sellerTotalVal = (unitPrice - sellerCostBase) - exclusivityCostSeller + paymentBenefitSeller + (marketingBudget * 0.4);
  const expandedTotalPie = buyerTotalVal + sellerTotalVal;
  const baselineSingleIssuePie = (buyerValuationBase - unitPrice) + (unitPrice - sellerCostBase); // 90

  return (
    <div className="bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 sm:p-7 text-slate-950 dark:text-slate-100 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-stone-200/90 dark:border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-emerald-700 dark:text-emerald-400">
              Class 10 Interactive Lab
            </span>
            <span className="text-stone-400 dark:text-slate-600">·</span>
            <span className="text-stone-600 dark:text-slate-400">Strategic Negotiation</span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-950 dark:text-slate-50 mt-1 flex items-center gap-2 tracking-tight">
            <Scale className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            Bargaining &amp; Negotiation Simulator
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 mt-1">
            Explore Nash static solutions, finite-horizon backward induction, Rubinstein patience limits, and multi-issue pie expansion.
          </p>
        </div>

        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label="Bargaining simulation modes"
          className="flex flex-wrap p-1 bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 rounded-lg gap-1 self-start md:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'nash'}
            onClick={() => setActiveTab('nash')}
            className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 border ${
              activeTab === 'nash'
                ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border-stone-200/90 dark:border-slate-700 font-semibold'
                : 'border-transparent text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
            }`}
          >
            <Scale className="w-3.5 h-3.5" aria-hidden="true" />
            Nash Bargaining
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'finite'}
            onClick={() => setActiveTab('finite')}
            className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 border ${
              activeTab === 'finite'
                ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border-stone-200/90 dark:border-slate-700 font-semibold'
                : 'border-transparent text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
            Finite Horizon
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'rubinstein'}
            onClick={() => setActiveTab('rubinstein')}
            className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 border ${
              activeTab === 'rubinstein'
                ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border-stone-200/90 dark:border-slate-700 font-semibold'
                : 'border-transparent text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
            }`}
          >
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            Rubinstein Engine
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'package'}
            onClick={() => setActiveTab('package')}
            className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 border ${
              activeTab === 'package'
                ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border-stone-200/90 dark:border-slate-700 font-semibold'
                : 'border-transparent text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            Package Trades
          </button>
        </div>
      </div>

      {/* --- TAB 1: NASH BARGAINING --- */}
      {activeTab === 'nash' && (
        <div className="space-y-6">
          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
            <span className="font-semibold text-emerald-800 dark:text-emerald-400">Axiomatic Nash Solution (1950):</span> The two parties divide the{' '}
            total cooperative surplus <MathTex math="F" /> based on their threat points{' '}
            (disagreement points <MathTex math="d_1, d_2" />) and relative bargaining power{' '}
            <MathTex math="\alpha" />. The solution maximizes the generalized Nash product:
            <div className="my-2.5 py-2.5 px-3 bg-white dark:bg-slate-900 rounded-lg text-center text-xs text-slate-900 dark:text-emerald-200 border border-stone-200/90 dark:border-slate-800 overflow-x-auto">
              <MathTex math="\max\; (x_1 - d_1)^\alpha (x_2 - d_2)^{1-\alpha} \quad \text{s.t.}\quad x_1 + x_2 = F,\; x_1 \ge d_1,\; x_2 \ge d_2" />
            </div>
            When bargaining powers are equal (<MathTex math="\alpha = 0.5" />), players first secure their disagreement payoffs and then{' '}
            split the remaining net surplus <MathTex math="(F - d_1 - d_2)" /> equally (50–50).
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Controls */}
            <div className="lg:col-span-5 space-y-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 p-5 rounded-xl border border-stone-200/90 dark:border-slate-800">
              <h3 className="font-serif text-sm font-bold text-slate-950 dark:text-slate-50 flex items-center gap-2 border-b border-stone-200/90 dark:border-slate-800 pb-2">
                <Scale className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                Parameters
              </h3>

              {/* Total Surplus F */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-total-surplus">Total Cooperative Surplus (<MathTex math="F" />):</label>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold tabular-nums">${totalSurplusF}M</span>
                </div>
                <input
                  id="bs-total-surplus"
                  type="range"
                  min="50"
                  max="200"
                  step="5"
                  value={totalSurplusF}
                  onChange={(e) => setTotalSurplusF(Number(e.target.value))}
                  className="w-full accent-emerald-700 dark:accent-emerald-500 cursor-pointer"
                />
                <p className="text-xs text-stone-600 dark:text-slate-400 mt-0.5">Value generated only if an agreement is reached.</p>
              </div>

              {/* Disagreement Point d1 */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-d1">Player 1 Disagreement (<MathTex math="d_1" /> / BATNA):</label>
                  <span className="font-mono text-blue-800 dark:text-blue-400 font-bold tabular-nums">${disagreementD1}M</span>
                </div>
                <input
                  id="bs-d1"
                  type="range"
                  min="0"
                  max="60"
                  step="5"
                  value={disagreementD1}
                  onChange={(e) => setDisagreementD1(Number(e.target.value))}
                  className="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
                <p className="text-xs text-stone-600 dark:text-slate-400 mt-0.5">Player 1&apos;s outside option or fallback payoff if talks collapse.</p>
              </div>

              {/* Disagreement Point d2 */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-d2">Player 2 Disagreement (<MathTex math="d_2" /> / BATNA):</label>
                  <span className="font-mono text-amber-800 dark:text-amber-300 font-bold tabular-nums">${disagreementD2}M</span>
                </div>
                <input
                  id="bs-d2"
                  type="range"
                  min="0"
                  max="60"
                  step="5"
                  value={disagreementD2}
                  onChange={(e) => setDisagreementD2(Number(e.target.value))}
                  className="w-full accent-amber-700 dark:accent-amber-500 cursor-pointer"
                />
                <p className="text-xs text-stone-600 dark:text-slate-400 mt-0.5">Player 2&apos;s outside option if negotiations fail.</p>
              </div>

              {/* Bargaining Power alpha */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-alpha">Bargaining Weight <MathTex math="\alpha" /> (P1 Power):</label>
                  <span className="font-mono text-slate-900 dark:text-slate-100 font-bold tabular-nums">{(bargainingPowerAlpha * 100).toFixed(0)}% / {((1 - bargainingPowerAlpha) * 100).toFixed(0)}%</span>
                </div>
                <input
                  id="bs-alpha"
                  type="range"
                  min="0.1"
                  max="0.9"
                  step="0.05"
                  value={bargainingPowerAlpha}
                  onChange={(e) => setBargainingPowerAlpha(Number(e.target.value))}
                  className="w-full accent-slate-700 dark:accent-slate-400 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                  <span>P2 Dominant</span>
                  <span>Equal (0.5)</span>
                  <span>P1 Dominant</span>
                </div>
              </div>

              {/* Reset Button */}
              <button
                type="button"
                onClick={() => {
                  setTotalSurplusF(100);
                  setDisagreementD1(20);
                  setDisagreementD2(10);
                  setBargainingPowerAlpha(0.5);
                }}
                className="w-full py-2 min-h-[36px] text-xs font-medium text-stone-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 border border-stone-200/90 dark:border-slate-700 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Parameters
              </button>
            </div>

            {/* Results & Visualizer */}
            <div className="lg:col-span-7 space-y-5">
              {/* Feasibility Check */}
              {!isFeasible ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 bg-rose-50/70 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-900/60 rounded-xl text-rose-950 dark:text-rose-100 text-sm flex items-start gap-3"
                >
                  <AlertTriangle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="font-semibold text-rose-900 dark:text-rose-200">Negative Net Surplus (Talks Collapse)</h4>
                    <p className="text-xs mt-1 text-rose-900 dark:text-rose-100 leading-relaxed">
                      Total pie (${totalSurplusF}M) is less than the sum of outside options (${disagreementD1 + disagreementD2}M).{' '}
                      No mutually beneficial deal exists. Both parties walk away with their BATNAs: P1 gets ${disagreementD1}M, P2 gets ${disagreementD2}M.
                    </p>
                  </div>
                </div>
              ) : (
                <div role="status" aria-live="polite" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-blue-50/50 dark:bg-blue-950/25 border border-blue-200 dark:border-blue-900/60 rounded-xl p-4">
                    <div className="text-xs text-blue-800 dark:text-blue-300 font-semibold">Player 1 Allocation (<MathTex math="x_1^*" />)</div>
                    <div className="text-3xl font-bold text-slate-950 dark:text-slate-50 mt-1 font-mono tabular-nums">
                      ${nashX1.toFixed(1)}M
                    </div>
                    <div className="text-xs text-stone-600 dark:text-slate-400 mt-2 space-y-0.5 tabular-nums">
                      <div>BATNA Base: <span className="text-slate-900 dark:text-slate-100 font-mono">${disagreementD1}M</span></div>
                      <div>Share of Net: <span className="text-blue-800 dark:text-blue-400 font-mono">+${(bargainingPowerAlpha * netSurplus).toFixed(1)}M</span></div>
                      <div className="text-xs text-stone-700 dark:text-slate-300 font-medium">
                        Percent of Total: <span className="text-blue-800 dark:text-blue-400 font-bold">{((nashX1 / totalSurplusF) * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50/50 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 rounded-xl p-4">
                    <div className="text-xs text-amber-800 dark:text-amber-300 font-semibold">Player 2 Allocation (<MathTex math="x_2^*" />)</div>
                    <div className="text-3xl font-bold text-slate-950 dark:text-slate-50 mt-1 font-mono tabular-nums">
                      ${nashX2.toFixed(1)}M
                    </div>
                    <div className="text-xs text-stone-600 dark:text-slate-400 mt-2 space-y-0.5 tabular-nums">
                      <div>BATNA Base: <span className="text-slate-900 dark:text-slate-100 font-mono">${disagreementD2}M</span></div>
                      <div>Share of Net: <span className="text-amber-800 dark:text-amber-300 font-mono">+${((1 - bargainingPowerAlpha) * netSurplus).toFixed(1)}M</span></div>
                      <div className="text-xs text-stone-700 dark:text-slate-300 font-medium">
                        Percent of Total: <span className="text-amber-800 dark:text-amber-300 font-bold">{((nashX2 / totalSurplusF) * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Live Nash Bargaining Pareto Frontier Diagram */}
              <NashBargainingFrontierChart
                totalSurplusF={totalSurplusF}
                d1={disagreementD1}
                d2={disagreementD2}
                x1={nashX1}
                x2={nashX2}
                hasZopa={isFeasible}
              />

              {/* Graphical Visualizer of Surplus Division */}
              <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-serif text-sm font-bold text-slate-950 dark:text-slate-50">
                    Surplus Stack Breakdown
                  </h4>
                  <span className="text-xs text-stone-600 dark:text-slate-400 font-mono tabular-nums">
                    Net Surplus: <strong className="text-emerald-700 dark:text-emerald-400">${netSurplus}M</strong>
                  </span>
                </div>

                {/* Progress bar showing breakdown */}
                <div
                  role="img"
                  aria-label={`Surplus stack: P1 BATNA $${disagreementD1}M, P1 net share $${(bargainingPowerAlpha * netSurplus).toFixed(1)}M, P2 net share $${((1 - bargainingPowerAlpha) * netSurplus).toFixed(1)}M, P2 BATNA $${disagreementD2}M`}
                  className="h-8 w-full bg-white dark:bg-slate-900 rounded-lg overflow-hidden flex border border-stone-200/90 dark:border-slate-700"
                >
                  <div
                    style={{ width: `${(disagreementD1 / totalSurplusF) * 100}%` }}
                    className="bg-blue-800 flex items-center justify-center text-xs font-mono font-bold tabular-nums text-white truncate px-1"
                    title={`P1 Disagreement: $${disagreementD1}M`}
                  >
                    ${disagreementD1}M
                  </div>
                  <div
                    style={{ width: `${((bargainingPowerAlpha * netSurplus) / totalSurplusF) * 100}%` }}
                    className="bg-blue-500 flex items-center justify-center text-xs font-mono font-bold tabular-nums text-white truncate px-1"
                    title={`P1 Share of Surplus: $${(bargainingPowerAlpha * netSurplus).toFixed(1)}M`}
                  >
                    +${(bargainingPowerAlpha * netSurplus).toFixed(1)}M
                  </div>
                  <div
                    style={{ width: `${(((1 - bargainingPowerAlpha) * netSurplus) / totalSurplusF) * 100}%` }}
                    className="bg-amber-400 flex items-center justify-center text-xs font-mono font-bold tabular-nums text-slate-950 truncate px-1"
                    title={`P2 Share of Surplus: $${((1 - bargainingPowerAlpha) * netSurplus).toFixed(1)}M`}
                  >
                    +${((1 - bargainingPowerAlpha) * netSurplus).toFixed(1)}M
                  </div>
                  <div
                    style={{ width: `${(disagreementD2 / totalSurplusF) * 100}%` }}
                    className="bg-amber-700 flex items-center justify-center text-xs font-mono font-bold tabular-nums text-white truncate px-1"
                    title={`P2 Disagreement: $${disagreementD2}M`}
                  >
                    ${disagreementD2}M
                  </div>
                </div>

                <div className="flex flex-wrap justify-between gap-2 text-xs text-stone-600 dark:text-slate-400 mt-2.5 px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-blue-800 inline-block" aria-hidden="true"></span>
                    <span>P1 Guaranteed (<MathTex math="d_1" />)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 inline-block" aria-hidden="true"></span>
                    <span>P1 Net Gain</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block" aria-hidden="true"></span>
                    <span>P2 Net Gain</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-amber-700 inline-block" aria-hidden="true"></span>
                    <span>P2 Guaranteed (<MathTex math="d_2" />)</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-200/90 dark:border-slate-800 text-xs text-stone-700 dark:text-slate-300 leading-relaxed">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">Key Takeaway:</span> In negotiations, improving your outside option{' '}
                  (raising <MathTex math="d_1" />) directly transfers value from the other party dollar-for-dollar on the base, while preserving your proportional cut{' '}
                  of the remaining net surplus.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 2: FINITE HORIZON & BACKWARD INDUCTION --- */}
      {activeTab === 'finite' && (
        <div className="space-y-6">
          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
            <span className="font-semibold text-emerald-800 dark:text-emerald-400">Finite Alternating Offers &amp; Backward Induction:</span> When negotiations{' '}
            have a fixed deadline (<MathTex math="T" /> rounds) with discount factor <MathTex math="\delta \in (0, 1)" />, the party holding the last proposal power captures{' '}
            the remaining pie at Stage <MathTex math="T" />. Working backward:
            <ul className="list-disc list-inside mt-2 space-y-1 text-xs text-stone-700 dark:text-slate-300">
              <li><strong className="text-slate-950 dark:text-slate-50">T=1 (Ultimatum):</strong> P1 proposes. P2 accepts any <MathTex math="x_2 > 0" />. Result: (100, 0).</li>
              <li><strong className="text-slate-950 dark:text-slate-50">T=2:</strong> Round 2 belongs to P2 (worth <MathTex math="100\delta" /> in Round 1). In Round 1, P1 offers P2 <MathTex math="100\delta" /> and keeps <MathTex math="100(1-\delta)" />.</li>
              <li><strong className="text-slate-950 dark:text-slate-50">T=3:</strong> P1 keeps <MathTex math="100(1 - \delta + \delta^2)" /> in Round 1.</li>
              <li><strong className="text-slate-950 dark:text-slate-50">T=4:</strong> P1 keeps <MathTex math="100(1 - \delta + \delta^2 - \delta^3)" /> in Round 1.</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Controls */}
            <div className="lg:col-span-5 space-y-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 p-5 rounded-xl border border-stone-200/90 dark:border-slate-800">
              <h3 className="font-serif text-sm font-bold text-slate-950 dark:text-slate-50 flex items-center gap-2 border-b border-stone-200/90 dark:border-slate-800 pb-2">
                <TrendingUp className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                Horizon Controls
              </h3>

              {/* Number of Rounds */}
              <div>
                <span id="bs-rounds-label" className="text-xs font-medium text-stone-700 dark:text-slate-300 block mb-2">
                  Total Allowed Rounds (<MathTex math="T" />):
                </span>
                <div role="radiogroup" aria-labelledby="bs-rounds-label" className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={roundsT === t}
                      onClick={() => setRoundsT(t)}
                      className={`py-2 px-2 min-h-[36px] text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        roundsT === t
                          ? 'bg-emerald-700 border-emerald-700 text-white'
                          : 'bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:border-stone-300 dark:hover:border-slate-600'
                      }`}
                    >
                      T = {t} {t === 1 ? '(Ultimatum)' : ''}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-stone-600 dark:text-slate-400 mt-1.5">
                  {roundsT % 2 === 1 ? 'Player 1 makes the final take-it-or-leave-it offer.' : 'Player 2 makes the final take-it-or-leave-it offer.'}
                </p>
              </div>

              {/* Discount Factor delta */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-finite-delta">Per-Round Discount Factor (<MathTex math="\delta" />):</label>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold tabular-nums">{deltaFinite.toFixed(2)}</span>
                </div>
                <input
                  id="bs-finite-delta"
                  type="range"
                  min="0.1"
                  max="0.95"
                  step="0.05"
                  value={deltaFinite}
                  onChange={(e) => setDeltaFinite(Number(e.target.value))}
                  className="w-full accent-emerald-700 dark:accent-emerald-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                  <span>0.1 (Impatient)</span>
                  <span>0.5</span>
                  <span>0.95 (Patient)</span>
                </div>
              </div>

              {/* Initial Surplus */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-finite-pie">Initial Pie Size:</label>
                  <span className="font-mono text-blue-800 dark:text-blue-400 font-bold tabular-nums">${finitePie}M</span>
                </div>
                <input
                  id="bs-finite-pie"
                  type="range"
                  min="50"
                  max="200"
                  step="10"
                  value={finitePie}
                  onChange={(e) => setFinitePie(Number(e.target.value))}
                  className="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-stone-200/90 dark:border-slate-800 text-xs text-stone-700 dark:text-slate-300 space-y-1">
                <div className="font-semibold text-emerald-800 dark:text-emerald-400">Immediate Agreement Property</div>
                <p className="text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                  In Subgame Perfect Equilibrium, the first proposal in Round 1 is accepted immediately without delay,{' '}
                  because the proposer anticipates the responder&apos;s exact continuation value and satisfies it.
                </p>
              </div>
            </div>

            {/* Stage-by-Stage Backward Induction Table */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5">
                <h4 className="font-serif text-sm font-bold text-slate-950 dark:text-slate-50 mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span>Backward Induction Tree (<MathTex math={`T = ${roundsT}`} />)</span>
                  <span className="font-sans text-xs text-emerald-700 dark:text-emerald-400 font-medium">Accepted in Round 1</span>
                </h4>

                {/* Subgame rounds list */}
                <div className="space-y-3">
                  {finiteRounds.map((r) => {
                    const isRound1 = r.round === 1;
                    return (
                      <div
                        key={r.round}
                        className={`p-3.5 rounded-xl border transition-colors ${
                          isRound1
                            ? 'bg-white dark:bg-slate-900 border-emerald-400 dark:border-emerald-700 ring-1 ring-emerald-500/20'
                            : 'bg-white/70 dark:bg-slate-900/60 border-stone-200/90 dark:border-slate-800 text-stone-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${
                              r.proposer === 'P1'
                                ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-900/60'
                                : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900/60'
                            }`}>
                              Round {r.round} Proposer: {r.proposer}
                            </span>
                            {isRound1 && (
                              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                Equilibrium Deal Executed Here
                              </span>
                            )}
                            {r.round === roundsT && roundsT > 1 && (
                              <span className="text-xs font-medium text-rose-700 dark:text-rose-400">
                                Terminal Stage
                              </span>
                            )}
                          </div>
                          <span className="text-xs font-mono text-stone-600 dark:text-slate-400 tabular-nums">
                            Pie size at stage: ${(finitePie * Math.pow(deltaFinite, r.round - 1)).toFixed(1)}M
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mt-2">
                          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/70 p-2.5 rounded-lg border border-stone-200/80 dark:border-slate-800">
                            <div className="text-xs text-blue-800 dark:text-blue-400 font-medium">P1 Share</div>
                            <div className="text-lg font-bold text-slate-950 dark:text-slate-50 font-mono tabular-nums">
                              ${r.p1Share.toFixed(1)}M <span className="text-xs text-stone-500 dark:text-slate-400 font-normal">({((r.p1Share / finitePie) * 100).toFixed(1)}%)</span>
                            </div>
                          </div>
                          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/70 p-2.5 rounded-lg border border-stone-200/80 dark:border-slate-800">
                            <div className="text-xs text-amber-800 dark:text-amber-300 font-medium">P2 Share</div>
                            <div className="text-lg font-bold text-slate-950 dark:text-slate-50 font-mono tabular-nums">
                              ${r.p2Share.toFixed(1)}M <span className="text-xs text-stone-500 dark:text-slate-400 font-normal">({((r.p2Share / finitePie) * 100).toFixed(1)}%)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Final Execution Summary */}
                <div role="status" aria-live="polite" className="mt-4 p-4 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-xl">
                  <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    Round 1 Equilibrium Contract
                  </div>
                  <div className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 mt-1 leading-relaxed">
                    Player 1 offers <strong className="font-mono tabular-nums text-amber-900 dark:text-amber-300">${round1Outcome.p2Share.toFixed(1)}M</strong> to Player 2 and keeps <strong className="font-mono tabular-nums text-blue-900 dark:text-blue-300">${round1Outcome.p1Share.toFixed(1)}M</strong>. Player 2 accepts immediately because waiting for Round 2 would yield only <MathTex math="\delta \times" /> (P2 payoff), matching this offer exactly.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 3: RUBINSTEIN INFINITE HORIZON --- */}
      {activeTab === 'rubinstein' && (
        <div className="space-y-6">
          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
            <span className="font-semibold text-emerald-800 dark:text-emerald-400">Rubinstein Bargaining Model (1982):</span> Infinite-horizon alternating{' '}
            offers with player-specific discount factors <MathTex math="\delta_1, \delta_2 \in (0, 1)" />. Stationary subgame perfection yields{' '}
            a <strong className="text-slate-950 dark:text-slate-50">unique equilibrium</strong> reached in Round 1:
            <div className="my-2.5 py-2.5 px-3 bg-white dark:bg-slate-900 rounded-lg text-center text-xs text-slate-900 dark:text-emerald-200 border border-stone-200/90 dark:border-slate-800 overflow-x-auto">
              <MathTex math="x_1^* = \frac{1 - \delta_2}{1 - \delta_1 \delta_2}, \qquad x_2^* = \frac{\delta_2(1 - \delta_1)}{1 - \delta_1 \delta_2}" />
            </div>
            <p className="text-xs text-stone-600 dark:text-slate-400 mt-1">
              If <MathTex math="\delta_1 = \delta_2 = \delta" />, this simplifies to <MathTex math="x_1^* = \frac{1}{1 + \delta}" /> and <MathTex math="x_2^* = \frac{\delta}{1 + \delta}" />.{' '}
              As discount factors approach 1 (frictionless bargaining), <MathTex math="x_1^* \to 50\%" /> and <MathTex math="x_2^* \to 50\%" />, reproducing the symmetric Nash solution!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Controls */}
            <div className="lg:col-span-5 space-y-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 p-5 rounded-xl border border-stone-200/90 dark:border-slate-800">
              <h3 className="font-serif text-sm font-bold text-slate-950 dark:text-slate-50 flex items-center gap-2 border-b border-stone-200/90 dark:border-slate-800 pb-2">
                <Clock className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                Patience Parameters
              </h3>

              {/* Startup / Player 1 Delta */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-rub-d1">Player 1 Patience (<MathTex math="\delta_1" /> – e.g. Startup):</label>
                  <span className="font-mono text-blue-800 dark:text-blue-400 font-bold tabular-nums">{deltaP1.toFixed(2)}</span>
                </div>
                <input
                  id="bs-rub-d1"
                  type="range"
                  min="0.1"
                  max="0.99"
                  step="0.01"
                  value={deltaP1}
                  onChange={(e) => setDeltaP1(Number(e.target.value))}
                  className="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                  <span>3-Mo Runway (0.4)</span>
                  <span>1-Yr Runway (0.8)</span>
                  <span>Inf. Cash (0.99)</span>
                </div>
              </div>

              {/* Bank / Player 2 Delta */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-rub-d2">Player 2 Patience (<MathTex math="\delta_2" /> – e.g. Commercial Bank):</label>
                  <span className="font-mono text-amber-800 dark:text-amber-300 font-bold tabular-nums">{deltaP2.toFixed(2)}</span>
                </div>
                <input
                  id="bs-rub-d2"
                  type="range"
                  min="0.1"
                  max="0.99"
                  step="0.01"
                  value={deltaP2}
                  onChange={(e) => setDeltaP2(Number(e.target.value))}
                  className="w-full accent-amber-700 dark:accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                  <span>Impatient (0.4)</span>
                  <span>Patient (0.9)</span>
                  <span>Indifferent (0.99)</span>
                </div>
              </div>

              {/* Pie Size */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-rub-total">Total Value Created ($M):</label>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold tabular-nums">${rubinsteinTotal}M</span>
                </div>
                <input
                  id="bs-rub-total"
                  type="range"
                  min="50"
                  max="500"
                  step="25"
                  value={rubinsteinTotal}
                  onChange={(e) => setRubinsteinTotal(Number(e.target.value))}
                  className="w-full accent-emerald-700 dark:accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Presets */}
              <div className="pt-2 border-t border-stone-200/90 dark:border-slate-800">
                <span className="text-xs font-semibold text-stone-700 dark:text-slate-300 block mb-2">
                  Real-World Case Presets
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setDeltaP1(0.50);
                      setDeltaP2(0.95);
                    }}
                    className="p-2.5 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 border border-stone-200/90 dark:border-slate-700 rounded-lg text-left transition-colors cursor-pointer"
                  >
                    <div className="font-semibold text-blue-800 dark:text-blue-400">Fintech vs. Bank</div>
                    <div className="text-xs text-stone-600 dark:text-slate-400">Startup runs out of cash fast</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeltaP1(0.92);
                      setDeltaP2(0.92);
                    }}
                    className="p-2.5 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 border border-stone-200/90 dark:border-slate-700 rounded-lg text-left transition-colors cursor-pointer"
                  >
                    <div className="font-semibold text-emerald-700 dark:text-emerald-400">Equal Tech Giants</div>
                    <div className="text-xs text-stone-600 dark:text-slate-400">Symmetric patience</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeltaP1(0.98);
                      setDeltaP2(0.98);
                    }}
                    className="p-2.5 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 border border-stone-200/90 dark:border-slate-700 rounded-lg text-left transition-colors cursor-pointer"
                  >
                    <div className="font-semibold text-slate-900 dark:text-slate-100">Frictionless (<MathTex math="\delta \to 1" />)</div>
                    <div className="text-xs text-stone-600 dark:text-slate-400">Converges to Nash 50–50</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeltaP1(0.95);
                      setDeltaP2(0.40);
                    }}
                    className="p-2.5 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 border border-stone-200/90 dark:border-slate-700 rounded-lg text-left transition-colors cursor-pointer"
                  >
                    <div className="font-semibold text-amber-800 dark:text-amber-300">Distressed Seller</div>
                    <div className="text-xs text-stone-600 dark:text-slate-400">Buyer exploits urgency</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Results & Comparison */}
            <div className="lg:col-span-7 space-y-5">
              {/* Cards */}
              <div role="status" aria-live="polite" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-blue-50/50 dark:bg-blue-950/25 border border-blue-200 dark:border-blue-900/60 rounded-xl p-4">
                  <div className="text-xs text-blue-800 dark:text-blue-300 font-semibold flex items-center justify-between">
                    <span>Player 1 Share</span>
                    <span className="font-mono text-blue-700 dark:text-blue-300 tabular-nums"><MathTex math={`\\delta_1 = ${deltaP1.toFixed(2)}`} /></span>
                  </div>
                  <div className="text-3xl font-bold text-slate-950 dark:text-slate-50 mt-1 font-mono tabular-nums">
                    ${rubinsteinP1Val.toFixed(1)}M
                  </div>
                  <div className="text-sm font-semibold text-blue-800 dark:text-blue-400 mt-1 tabular-nums">
                    {(rubinsteinP1Share * 100).toFixed(1)}% of total
                  </div>
                  <p className="text-xs text-stone-600 dark:text-slate-400 mt-2">
                    Proposer advantage + patience weight <MathTex math="(1-\delta_2)/(1-\delta_1\delta_2)" />.
                  </p>
                </div>

                <div className="bg-amber-50/50 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 rounded-xl p-4">
                  <div className="text-xs text-amber-800 dark:text-amber-300 font-semibold flex items-center justify-between">
                    <span>Player 2 Share</span>
                    <span className="font-mono text-amber-700 dark:text-amber-300 tabular-nums"><MathTex math={`\\delta_2 = ${deltaP2.toFixed(2)}`} /></span>
                  </div>
                  <div className="text-3xl font-bold text-slate-950 dark:text-slate-50 mt-1 font-mono tabular-nums">
                    ${rubinsteinP2Val.toFixed(1)}M
                  </div>
                  <div className="text-sm font-semibold text-amber-800 dark:text-amber-300 mt-1 tabular-nums">
                    {(rubinsteinP2Share * 100).toFixed(1)}% of total
                  </div>
                  <p className="text-xs text-stone-600 dark:text-slate-400 mt-2">
                    Counteroffer value <MathTex math="\delta_2(1-\delta_1)/(1-\delta_1\delta_2)" />.
                  </p>
                </div>
              </div>

              {/* Live Rubinstein Patience Curve */}
              <RubinsteinShareChart
                deltaP1={deltaP1}
                deltaP2={deltaP2}
                p1SharePct={rubinsteinP1Share * 100}
              />

              {/* Visual Split Bar */}
              <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5">
                <h4 className="font-serif text-sm font-bold text-slate-950 dark:text-slate-50 mb-2.5">
                  Equilibrium Pie Split (First-Round Acceptance)
                </h4>

                <div
                  role="img"
                  aria-label={`Equilibrium pie split: Player 1 receives ${(rubinsteinP1Share * 100).toFixed(1)}%, Player 2 receives ${(rubinsteinP2Share * 100).toFixed(1)}%`}
                  className="h-7 w-full bg-white dark:bg-slate-900 rounded-lg overflow-hidden flex border border-stone-200/90 dark:border-slate-700"
                >
                  <div
                    style={{ width: `${rubinsteinP1Share * 100}%` }}
                    className="bg-blue-700 flex items-center justify-center text-xs font-mono font-bold tabular-nums text-white transition-all duration-300 truncate px-1"
                  >
                    P1: {(rubinsteinP1Share * 100).toFixed(1)}%
                  </div>
                  <div
                    style={{ width: `${rubinsteinP2Share * 100}%` }}
                    className="bg-amber-400 flex items-center justify-center text-xs font-mono font-bold tabular-nums text-slate-950 transition-all duration-300 truncate px-1"
                  >
                    P2: {(rubinsteinP2Share * 100).toFixed(1)}%
                  </div>
                </div>

                {/* Analytical Insight */}
                <div className="mt-4 p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-stone-200/90 dark:border-slate-800 text-xs text-stone-700 dark:text-slate-300 space-y-1.5">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold">
                    <Scale className="w-4 h-4" aria-hidden="true" />
                    Strategic Negotiation Insights
                  </div>
                  <p className="leading-relaxed">
                    {deltaP2 > deltaP1 ? (
                      <>
                        <strong className="text-amber-800 dark:text-amber-300">Patience creates bargaining leverage:</strong> Player 2 (<MathTex math={`\\delta_2 = ${deltaP2.toFixed(2)}`} />) is much more patient than Player 1 (<MathTex math={`\\delta_1 = ${deltaP1.toFixed(2)}`} />). Even though Player 1 has the first-mover proposal advantage, Player 2 captures <strong className="text-slate-950 dark:text-slate-50 font-mono tabular-nums">${rubinsteinP2Val.toFixed(1)}M ({(rubinsteinP2Share * 100).toFixed(1)}%)</strong> because Player 2 is willing to wait and reject low offers.
                      </>
                    ) : deltaP1 > deltaP2 ? (
                      <>
                        <strong className="text-blue-800 dark:text-blue-400">Double Advantage:</strong> Player 1 holds both the first-mover advantage AND superior patience, capturing <strong className="text-slate-950 dark:text-slate-50 font-mono tabular-nums">${rubinsteinP1Val.toFixed(1)}M ({(rubinsteinP1Share * 100).toFixed(1)}%)</strong>.
                      </>
                    ) : (
                      <>
                        <strong className="text-emerald-700 dark:text-emerald-400">Pure First-Mover Advantage:</strong> When <MathTex math={`\\delta_1 = \\delta_2 = ${deltaP1.toFixed(2)}`} />, Player 1 gets <MathTex math={`1/(1+\\delta) = ${((1 / (1 + deltaP1)) * 100).toFixed(1)}\\%`} />, while Player 2 gets <MathTex math={`\\delta/(1+\\delta) = ${((deltaP1 / (1 + deltaP1)) * 100).toFixed(1)}\\%`} />. As offer rounds occur faster (<MathTex math="\delta \to 1" />), this gap shrinks to 50–50.
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 4: PACKAGE DEALS & MULTI-ISSUE EXPANSION --- */}
      {activeTab === 'package' && (
        <div className="space-y-6">
          <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
            <span className="font-semibold text-emerald-800 dark:text-emerald-400">Beyond Fixed-Pie Single-Issue Bargaining (Slide 14):</span> When negotiators{' '}
            argue over price alone, negotiations often become adversarial zero-sum battles. By bundling multi-attribute deal terms{' '}
            (exclusivity, payment acceleration, marketing co-investment, warranties), parties exploit differing tradeoff rates{' '}
            to <strong className="text-slate-950 dark:text-slate-50">expand the total cooperative surplus <MathTex math="F" /></strong>.
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Interactive Terms */}
            <div className="lg:col-span-6 space-y-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 p-5 rounded-xl border border-stone-200/90 dark:border-slate-800">
              <h3 className="font-serif text-sm font-bold text-slate-950 dark:text-slate-50 flex items-center gap-2 border-b border-stone-200/90 dark:border-slate-800 pb-2">
                <Layers className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                Negotiate Deal Package
              </h3>

              {/* Term 1: Unit Price */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-pkg-price">1. Unit Transfer Price:</label>
                  <span className="font-mono text-slate-950 dark:text-slate-50 font-bold tabular-nums">${unitPrice}/unit</span>
                </div>
                <input
                  id="bs-pkg-price"
                  type="range"
                  min="20"
                  max="90"
                  step="2"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(Number(e.target.value))}
                  className="w-full accent-emerald-700 dark:accent-emerald-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                  <span>$20 (Favors Buyer)</span>
                  <span>$55 (Midpoint)</span>
                  <span>$90 (Favors Seller)</span>
                </div>
              </div>

              {/* Term 2: Exclusivity */}
              <div>
                <span id="bs-pkg-excl-label" className="text-xs font-medium text-stone-700 dark:text-slate-300 block mb-1.5">
                  2. Territorial Exclusivity:
                </span>
                <div role="radiogroup" aria-labelledby="bs-pkg-excl-label" className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={exclusivity === 'none'}
                    onClick={() => setExclusivity('none')}
                    className={`py-2 px-2 min-h-[36px] text-xs font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                      exclusivity === 'none'
                        ? 'bg-emerald-700 border-emerald-700 text-white font-semibold'
                        : 'bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:border-stone-300 dark:hover:border-slate-600'
                    }`}
                  >
                    Non-Exclusive
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={exclusivity === 'semi'}
                    onClick={() => setExclusivity('semi')}
                    className={`py-2 px-2 min-h-[36px] text-xs font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                      exclusivity === 'semi'
                        ? 'bg-emerald-700 border-emerald-700 text-white font-semibold'
                        : 'bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:border-stone-300 dark:hover:border-slate-600'
                    }`}
                  >
                    1-Yr Semi-Excl.
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={exclusivity === 'full'}
                    onClick={() => setExclusivity('full')}
                    className={`py-2 px-2 min-h-[36px] text-xs font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                      exclusivity === 'full'
                        ? 'bg-emerald-700 border-emerald-700 text-white font-semibold'
                        : 'bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:border-stone-300 dark:hover:border-slate-600'
                    }`}
                  >
                    2-Yr Exclusive
                  </button>
                </div>
                <p className="text-xs text-stone-600 dark:text-slate-400 mt-1">
                  Buyer values protection heavily (+${exclusivityBenefitBuyer}k) while Seller loses non-core sales (-${exclusivityCostSeller}k).
                </p>
              </div>

              {/* Term 3: Payment Terms */}
              <div>
                <span id="bs-pkg-pay-label" className="text-xs font-medium text-stone-700 dark:text-slate-300 block mb-1.5">
                  3. Cash Flow / Payment Terms:
                </span>
                <div role="radiogroup" aria-labelledby="bs-pkg-pay-label" className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentTerms === 'net30'}
                    onClick={() => setPaymentTerms('net30')}
                    className={`py-2 px-2 min-h-[36px] text-xs font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                      paymentTerms === 'net30'
                        ? 'bg-emerald-700 border-emerald-700 text-white font-semibold'
                        : 'bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:border-stone-300 dark:hover:border-slate-600'
                    }`}
                  >
                    Standard Net 30
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentTerms === 'net60'}
                    onClick={() => setPaymentTerms('net60')}
                    className={`py-2 px-2 min-h-[36px] text-xs font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                      paymentTerms === 'net60'
                        ? 'bg-emerald-700 border-emerald-700 text-white font-semibold'
                        : 'bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:border-stone-300 dark:hover:border-slate-600'
                    }`}
                  >
                    Net 60 + Rebate
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentTerms === 'advance'}
                    onClick={() => setPaymentTerms('advance')}
                    className={`py-2 px-2 min-h-[36px] text-xs font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                      paymentTerms === 'advance'
                        ? 'bg-emerald-700 border-emerald-700 text-white font-semibold'
                        : 'bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:border-stone-300 dark:hover:border-slate-600'
                    }`}
                  >
                    50% Milestone Advance
                  </button>
                </div>
                <p className="text-xs text-stone-600 dark:text-slate-400 mt-1">
                  Cash-strained Seller values advance liquidity (+${paymentBenefitSeller}k), cheap for well-funded Buyer (-${paymentCostBuyer}k).
                </p>
              </div>

              {/* Term 4: Co-Marketing Budget */}
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="bs-pkg-marketing">4. Joint Co-Marketing Fund:</label>
                  <span className="font-mono text-blue-800 dark:text-blue-400 font-bold tabular-nums">${marketingBudget}k</span>
                </div>
                <input
                  id="bs-pkg-marketing"
                  type="range"
                  min="0"
                  max="40"
                  step="5"
                  value={marketingBudget}
                  onChange={(e) => setMarketingBudget(Number(e.target.value))}
                  className="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
                <p className="text-xs text-stone-600 dark:text-slate-400 mt-0.5">
                  Generates demand synergies multiplier: 1.8x revenue uplift.
                </p>
              </div>
            </div>

            {/* Surplus Expansion Outcome */}
            <div className="lg:col-span-6 space-y-4">
              {/* Total Pie Created vs Baseline */}
              <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-emerald-200 dark:border-emerald-900/60 rounded-xl p-5">
                <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                  <span className="font-serif text-sm font-bold text-slate-950 dark:text-slate-50">Total Surplus Created</span>
                  <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    +${(expandedTotalPie - baselineSingleIssuePie).toFixed(1)}k Value Expanded
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <div className="text-4xl font-bold text-slate-950 dark:text-slate-50 font-mono tabular-nums">
                    ${expandedTotalPie.toFixed(1)}k
                  </div>
                  <div className="text-xs text-stone-600 dark:text-slate-400 tabular-nums">
                    vs. ${baselineSingleIssuePie}k fixed-pie baseline
                  </div>
                </div>

                {/* Progress bar comparison */}
                <div className="mt-4 space-y-2">
                  <div className="text-xs text-stone-600 dark:text-slate-400 flex justify-between">
                    <span>Baseline (Price Only)</span>
                    <span className="font-mono tabular-nums">${baselineSingleIssuePie}k</span>
                  </div>
                  <div className="h-2.5 w-full bg-stone-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div style={{ width: `${(baselineSingleIssuePie / 200) * 100}%` }} className="h-full bg-stone-500 dark:bg-slate-500"></div>
                  </div>

                  <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium flex justify-between pt-1">
                    <span>Expanded Pie (Package Deal)</span>
                    <span className="font-mono font-bold tabular-nums">${expandedTotalPie.toFixed(1)}k</span>
                  </div>
                  <div className="h-3 w-full bg-stone-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div style={{ width: `${Math.min(100, (expandedTotalPie / 200) * 100)}%` }} className="h-full bg-emerald-600 dark:bg-emerald-500"></div>
                  </div>
                </div>
              </div>

              {/* Individual Surplus Breakdown */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50/50 dark:bg-blue-950/25 border border-blue-200 dark:border-blue-900/60 rounded-xl p-4">
                  <div className="text-xs font-semibold text-blue-800 dark:text-blue-300">Buyer Net Value</div>
                  <div className="text-2xl font-bold text-slate-950 dark:text-slate-50 font-mono mt-1 tabular-nums">
                    ${buyerTotalVal.toFixed(1)}k
                  </div>
                  <div className="text-xs text-stone-600 dark:text-slate-400 mt-2 space-y-0.5 tabular-nums">
                    <div>Gross Valuation: ${buyerValuationBase}k</div>
                    <div>Price Paid: -${unitPrice}k</div>
                    <div>Exclusivity Gain: +${exclusivityBenefitBuyer}k</div>
                  </div>
                </div>

                <div className="bg-amber-50/50 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 rounded-xl p-4">
                  <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">Seller Net Value</div>
                  <div className="text-2xl font-bold text-slate-950 dark:text-slate-50 font-mono mt-1 tabular-nums">
                    ${sellerTotalVal.toFixed(1)}k
                  </div>
                  <div className="text-xs text-stone-600 dark:text-slate-400 mt-2 space-y-0.5 tabular-nums">
                    <div>Price Received: +${unitPrice}k</div>
                    <div>Base Cost: -${sellerCostBase}k</div>
                    <div>Liquidity Gain: +${paymentBenefitSeller}k</div>
                  </div>
                </div>
              </div>

              {/* Status verdict */}
              <div
                role="status"
                aria-live="polite"
                className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                  buyerTotalVal > 0 && sellerTotalVal > 0
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/60 text-emerald-950 dark:text-emerald-100'
                    : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/60 text-rose-950 dark:text-rose-100'
                }`}
              >
                {buyerTotalVal > 0 && sellerTotalVal > 0 ? (
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-emerald-900 dark:text-emerald-200 font-semibold">Mutually Profitable Deal (Inside ZOPA):</strong> Both parties achieve surplus strictly exceeding their zero-reservation benchmark. By trading low-cost concessions for high-value terms, both sides win.
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-rose-900 dark:text-rose-200 font-semibold">Outside ZOPA:</strong> At this price and package, one party is worse off than walking away. Adjust the price or terms to restore mutual gain.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
