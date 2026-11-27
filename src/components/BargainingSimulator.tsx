import React, { useState } from 'react';
import {
  Scale,
  Clock,
  TrendingUp,
  Layers,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { MathTex } from './MathTex';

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
    <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-6 text-slate-100 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-700/80 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-emerald-300 uppercase tracking-wider">
              Week 9 Interactive Lab
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-300">Strategic Negotiation</span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-white mt-1.5 flex items-center gap-2 tracking-tight">
            <Scale className="w-6 h-6 text-emerald-300" aria-hidden="true" />
            Bargaining &amp; Negotiation Simulator
          </h2>
          <p className="text-sm text-slate-200 mt-1">
            Explore Nash static solutions, finite-horizon backward induction, Rubinstein patience limits, and multi-issue pie expansion.
          </p>
        </div>

        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label="Bargaining simulation modes"
          className="flex flex-wrap p-1 bg-slate-800/90 border border-slate-700 rounded-xl gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'nash'}
            onClick={() => setActiveTab('nash')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'nash'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white'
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
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'finite'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white'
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
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'rubinstein'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white'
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
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'package'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            Package Trades
          </button>
        </div>
      </div>

      {/* --- TAB 1: NASH BARGAINING --- */}
      {activeTab === 'nash' && (
        <div className="mt-6 space-y-6">
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 text-sm text-slate-200 leading-relaxed">
            <span className="font-semibold text-emerald-300">Axiomatic Nash Solution (1950):</span> The two parties divide the{' '}
            total cooperative surplus <MathTex math="F" /> based on their threat points{' '}
            (disagreement points <MathTex math="d_1, d_2" />) and relative bargaining power{' '}
            <MathTex math="\alpha" />. The solution maximizes the generalized Nash product:
            <div className="my-2 py-2.5 px-3 bg-slate-900/80 rounded-lg text-center text-xs text-emerald-200 border border-slate-700 overflow-x-auto">
              <MathTex math="\max\; (x_1 - d_1)^\alpha (x_2 - d_2)^{1-\alpha} \quad \text{s.t.}\quad x_1 + x_2 = F,\; x_1 \ge d_1,\; x_2 \ge d_2" />
            </div>
            When bargaining powers are equal (<MathTex math="\alpha = 0.5" />), players first secure their disagreement payoffs and then{' '}
            split the remaining net surplus <MathTex math="(F - d_1 - d_2)" /> equally (50–50).
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Controls */}
            <div className="lg:col-span-5 space-y-5 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <Scale className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                Parameters
              </h3>

              {/* Total Surplus F */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-total-surplus">Total Cooperative Surplus (<MathTex math="F" />):</label>
                  <span className="font-mono text-emerald-300 font-bold tabular-nums">${totalSurplusF}M</span>
                </div>
                <input
                  id="bs-total-surplus"
                  type="range"
                  min="50"
                  max="200"
                  step="5"
                  value={totalSurplusF}
                  onChange={(e) => setTotalSurplusF(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <p className="text-xs text-slate-300 mt-0.5">Value generated only if an agreement is reached.</p>
              </div>

              {/* Disagreement Point d1 */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-d1">Player 1 Disagreement (<MathTex math="d_1" /> / BATNA):</label>
                  <span className="font-mono text-cyan-300 font-bold tabular-nums">${disagreementD1}M</span>
                </div>
                <input
                  id="bs-d1"
                  type="range"
                  min="0"
                  max="60"
                  step="5"
                  value={disagreementD1}
                  onChange={(e) => setDisagreementD1(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
                <p className="text-xs text-slate-300 mt-0.5">Player 1&apos;s outside option or fallback payoff if talks collapse.</p>
              </div>

              {/* Disagreement Point d2 */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-d2">Player 2 Disagreement (<MathTex math="d_2" /> / BATNA):</label>
                  <span className="font-mono text-amber-300 font-bold tabular-nums">${disagreementD2}M</span>
                </div>
                <input
                  id="bs-d2"
                  type="range"
                  min="0"
                  max="60"
                  step="5"
                  value={disagreementD2}
                  onChange={(e) => setDisagreementD2(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <p className="text-xs text-slate-300 mt-0.5">Player 2&apos;s outside option if negotiations fail.</p>
              </div>

              {/* Bargaining Power alpha */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-alpha">Bargaining Weight <MathTex math="\alpha" /> (P1 Power):</label>
                  <span className="font-mono text-purple-300 font-bold tabular-nums">{(bargainingPowerAlpha * 100).toFixed(0)}% / {((1 - bargainingPowerAlpha) * 100).toFixed(0)}%</span>
                </div>
                <input
                  id="bs-alpha"
                  type="range"
                  min="0.1"
                  max="0.9"
                  step="0.05"
                  value={bargainingPowerAlpha}
                  onChange={(e) => setBargainingPowerAlpha(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-300 mt-0.5">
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
                className="w-full py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg transition-colors flex items-center justify-center gap-2"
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
                  className="p-4 bg-rose-950/60 border border-rose-500/50 rounded-xl text-rose-100 text-sm flex items-start gap-3"
                >
                  <AlertTriangle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="font-semibold text-rose-200">Negative Net Surplus (Talks Collapse)</h4>
                    <p className="text-xs mt-1 text-rose-100">
                      Total pie (${totalSurplusF}M) is less than the sum of outside options (${disagreementD1 + disagreementD2}M).{' '}
                      No mutually beneficial deal exists. Both parties walk away with their BATNAs: P1 gets ${disagreementD1}M, P2 gets ${disagreementD2}M.
                    </p>
                  </div>
                </div>
              ) : (
                <div role="status" aria-live="polite" className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-cyan-950/40 to-slate-900 border border-cyan-500/30 rounded-xl p-4">
                    <div className="text-xs text-cyan-300 font-medium">Player 1 Allocation (<MathTex math="x_1^*" />)</div>
                    <div className="text-3xl font-extrabold text-white mt-1 font-mono tabular-nums">
                      ${nashX1.toFixed(1)}M
                    </div>
                    <div className="text-xs text-slate-300 mt-2 space-y-0.5 tabular-nums">
                      <div>BATNA Base: <span className="text-slate-100 font-mono">${disagreementD1}M</span></div>
                      <div>Share of Net: <span className="text-cyan-300 font-mono">+${(bargainingPowerAlpha * netSurplus).toFixed(1)}M</span></div>
                      <div className="text-xs text-slate-300 font-medium">
                        Percent of Total: <span className="text-cyan-300 font-bold">{((nashX1 / totalSurplusF) * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-amber-950/40 to-slate-900 border border-amber-500/30 rounded-xl p-4">
                    <div className="text-xs text-amber-300 font-medium">Player 2 Allocation (<MathTex math="x_2^*" />)</div>
                    <div className="text-3xl font-extrabold text-white mt-1 font-mono tabular-nums">
                      ${nashX2.toFixed(1)}M
                    </div>
                    <div className="text-xs text-slate-300 mt-2 space-y-0.5 tabular-nums">
                      <div>BATNA Base: <span className="text-slate-100 font-mono">${disagreementD2}M</span></div>
                      <div>Share of Net: <span className="text-amber-300 font-mono">+${((1 - bargainingPowerAlpha) * netSurplus).toFixed(1)}M</span></div>
                      <div className="text-xs text-slate-300 font-medium">
                        Percent of Total: <span className="text-amber-300 font-bold">{((nashX2 / totalSurplusF) * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Graphical Visualizer of Surplus Division */}
              <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Surplus Stack Breakdown
                  </h4>
                  <span className="text-xs text-slate-300 font-mono tabular-nums">
                    Net Surplus: <strong className="text-emerald-300">${netSurplus}M</strong>
                  </span>
                </div>

                {/* Progress bar showing breakdown */}
                <div
                  role="img"
                  aria-label={`Surplus stack: P1 BATNA $${disagreementD1}M, P1 net share $${(bargainingPowerAlpha * netSurplus).toFixed(1)}M, P2 net share $${((1 - bargainingPowerAlpha) * netSurplus).toFixed(1)}M, P2 BATNA $${disagreementD2}M`}
                  className="h-8 w-full bg-slate-900 rounded-lg overflow-hidden flex border border-slate-700"
                >
                  <div
                    style={{ width: `${(disagreementD1 / totalSurplusF) * 100}%` }}
                    className="bg-cyan-700 flex items-center justify-center text-xs font-bold text-white truncate px-1"
                    title={`P1 Disagreement: $${disagreementD1}M`}
                  >
                    ${disagreementD1}M
                  </div>
                  <div
                    style={{ width: `${((bargainingPowerAlpha * netSurplus) / totalSurplusF) * 100}%` }}
                    className="bg-cyan-400 flex items-center justify-center text-xs font-bold text-slate-950 truncate px-1"
                    title={`P1 Share of Surplus: $${(bargainingPowerAlpha * netSurplus).toFixed(1)}M`}
                  >
                    +${(bargainingPowerAlpha * netSurplus).toFixed(1)}M
                  </div>
                  <div
                    style={{ width: `${(((1 - bargainingPowerAlpha) * netSurplus) / totalSurplusF) * 100}%` }}
                    className="bg-amber-400 flex items-center justify-center text-xs font-bold text-slate-950 truncate px-1"
                    title={`P2 Share of Surplus: $${((1 - bargainingPowerAlpha) * netSurplus).toFixed(1)}M`}
                  >
                    +${((1 - bargainingPowerAlpha) * netSurplus).toFixed(1)}M
                  </div>
                  <div
                    style={{ width: `${(disagreementD2 / totalSurplusF) * 100}%` }}
                    className="bg-amber-700 flex items-center justify-center text-xs font-bold text-white truncate px-1"
                    title={`P2 Disagreement: $${disagreementD2}M`}
                  >
                    ${disagreementD2}M
                  </div>
                </div>

                <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-300 mt-2.5 px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-cyan-700 inline-block" aria-hidden="true"></span>
                    <span>P1 Guaranteed (<MathTex math="d_1" />)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400 inline-block" aria-hidden="true"></span>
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

                <div className="mt-4 pt-3 border-t border-slate-700/60 text-xs text-slate-200">
                  <span className="font-semibold text-emerald-300">Key Takeaway:</span> In negotiations, improving your outside option{' '}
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
        <div className="mt-6 space-y-6">
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 text-sm text-slate-200 leading-relaxed">
            <span className="font-semibold text-emerald-300">Finite Alternating Offers &amp; Backward Induction:</span> When negotiations{' '}
            have a fixed deadline (<MathTex math="T" /> rounds) with discount factor <MathTex math="\delta \in (0, 1)" />, the party holding the last proposal power captures{' '}
            the remaining pie at Stage <MathTex math="T" />. Working backward:
            <ul className="list-disc list-inside mt-2 space-y-1 text-xs text-slate-200">
              <li><strong className="text-white">T=1 (Ultimatum):</strong> P1 proposes. P2 accepts any <MathTex math="x_2 > 0" />. Result: (100, 0).</li>
              <li><strong className="text-white">T=2:</strong> Round 2 belongs to P2 (worth <MathTex math="100\delta" /> in Round 1). In Round 1, P1 offers P2 <MathTex math="100\delta" /> and keeps <MathTex math="100(1-\delta)" />.</li>
              <li><strong className="text-white">T=3:</strong> P1 keeps <MathTex math="100(1 - \delta + \delta^2)" /> in Round 1.</li>
              <li><strong className="text-white">T=4:</strong> P1 keeps <MathTex math="100(1 - \delta + \delta^2 - \delta^3)" /> in Round 1.</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Controls */}
            <div className="lg:col-span-5 space-y-5 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                Horizon Controls
              </h3>

              {/* Number of Rounds */}
              <div>
                <span id="bs-rounds-label" className="text-xs font-medium text-slate-200 block mb-2">
                  Total Allowed Rounds (<MathTex math="T" />):
                </span>
                <div role="radiogroup" aria-labelledby="bs-rounds-label" className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={roundsT === t}
                      onClick={() => setRoundsT(t)}
                      className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                        roundsT === t
                          ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg'
                          : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      T = {t} {t === 1 ? '(Ultimatum)' : ''}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-300 mt-1.5">
                  {roundsT % 2 === 1 ? 'Player 1 makes the final take-it-or-leave-it offer.' : 'Player 2 makes the final take-it-or-leave-it offer.'}
                </p>
              </div>

              {/* Discount Factor delta */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-finite-delta">Per-Round Discount Factor (<MathTex math="\delta" />):</label>
                  <span className="font-mono text-emerald-300 font-bold tabular-nums">{deltaFinite.toFixed(2)}</span>
                </div>
                <input
                  id="bs-finite-delta"
                  type="range"
                  min="0.1"
                  max="0.95"
                  step="0.05"
                  value={deltaFinite}
                  onChange={(e) => setDeltaFinite(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-300 mt-0.5">
                  <span>0.1 (Impatient)</span>
                  <span>0.5</span>
                  <span>0.95 (Patient)</span>
                </div>
              </div>

              {/* Initial Surplus */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-finite-pie">Initial Pie Size:</label>
                  <span className="font-mono text-cyan-300 font-bold tabular-nums">${finitePie}M</span>
                </div>
                <input
                  id="bs-finite-pie"
                  type="range"
                  min="50"
                  max="200"
                  step="10"
                  value={finitePie}
                  onChange={(e) => setFinitePie(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-700 text-xs text-slate-200 space-y-1">
                <div className="font-semibold text-emerald-300">Immediate Agreement Property:</div>
                <p className="text-xs text-slate-300">
                  In Subgame Perfect Equilibrium, the first proposal in Round 1 is accepted immediately without delay,{' '}
                  because the proposer anticipates the responder&apos;s exact continuation value and satisfies it.
                </p>
              </div>
            </div>

            {/* Stage-by-Stage Backward Induction Table */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5">
                <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3 flex items-center justify-between">
                  <span>Backward Induction Tree (<MathTex math={`T = ${roundsT}`} />)</span>
                  <span className="text-xs text-emerald-300 font-normal">Accepted in Round 1</span>
                </h4>

                {/* Subgame rounds list */}
                <div className="space-y-3">
                  {finiteRounds.map((r) => {
                    const isRound1 = r.round === 1;
                    return (
                      <div
                        key={r.round}
                        className={`p-3.5 rounded-xl border transition-all ${
                          isRound1
                            ? 'bg-slate-800/90 border-emerald-500/50 shadow-md ring-1 ring-emerald-500/30'
                            : 'bg-slate-900/60 border-slate-800 text-slate-200'
                        }`}
                      >
                        <div className="flex flex-wrap justify-between items-center gap-2 mb-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                              r.proposer === 'P1' ? 'bg-cyan-500/20 text-cyan-200' : 'bg-amber-500/20 text-amber-200'
                            }`}>
                              Round {r.round} Proposer: {r.proposer}
                            </span>
                            {isRound1 && (
                              <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-500/30">
                                Equilibrium Deal Executed Here
                              </span>
                            )}
                            {r.round === roundsT && roundsT > 1 && (
                              <span className="px-2 py-0.5 rounded text-xs font-medium bg-rose-500/20 text-rose-200">
                                Terminal Stage
                              </span>
                            )}
                          </div>
                          <span className="text-xs font-mono text-slate-300 tabular-nums">
                            Pie size at stage: ${(finitePie * Math.pow(deltaFinite, r.round - 1)).toFixed(1)}M
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mt-2">
                          <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-700/60">
                            <div className="text-xs text-cyan-300">P1 Share:</div>
                            <div className="text-lg font-bold text-white font-mono tabular-nums">
                              ${r.p1Share.toFixed(1)}M <span className="text-xs text-slate-300 font-normal">({((r.p1Share / finitePie) * 100).toFixed(1)}%)</span>
                            </div>
                          </div>
                          <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-700/60">
                            <div className="text-xs text-amber-300">P2 Share:</div>
                            <div className="text-lg font-bold text-white font-mono tabular-nums">
                              ${r.p2Share.toFixed(1)}M <span className="text-xs text-slate-300 font-normal">({((r.p2Share / finitePie) * 100).toFixed(1)}%)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Final Execution Summary */}
                <div role="status" aria-live="polite" className="mt-4 p-4 bg-emerald-950/30 border border-emerald-500/30 rounded-xl">
                  <div className="text-xs font-semibold text-emerald-300">
                    Round 1 Equilibrium Contract:
                  </div>
                  <div className="text-sm text-slate-100 mt-1">
                    Player 1 offers <strong className="text-amber-300">${round1Outcome.p2Share.toFixed(1)}M</strong> to Player 2 and keeps <strong className="text-cyan-300">${round1Outcome.p1Share.toFixed(1)}M</strong>. Player 2 accepts immediately because waiting for Round 2 would yield only <MathTex math="\delta \times" /> (P2 payoff), matching this offer exactly.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 3: RUBINSTEIN INFINITE HORIZON --- */}
      {activeTab === 'rubinstein' && (
        <div className="mt-6 space-y-6">
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 text-sm text-slate-200 leading-relaxed">
            <span className="font-semibold text-emerald-300">Rubinstein Bargaining Model (1982):</span> Infinite-horizon alternating{' '}
            offers with player-specific discount factors <MathTex math="\delta_1, \delta_2 \in (0, 1)" />. Stationary subgame perfection yields{' '}
            a <strong className="text-white">unique equilibrium</strong> reached in Round 1:
            <div className="my-2 py-2.5 px-3 bg-slate-900/80 rounded-lg text-center text-xs text-emerald-200 border border-slate-700 overflow-x-auto">
              <MathTex math="x_1^* = \frac{1 - \delta_2}{1 - \delta_1 \delta_2}, \qquad x_2^* = \frac{\delta_2(1 - \delta_1)}{1 - \delta_1 \delta_2}" />
            </div>
            <p className="text-xs text-slate-300 mt-1">
              If <MathTex math="\delta_1 = \delta_2 = \delta" />, this simplifies to <MathTex math="x_1^* = \frac{1}{1 + \delta}" /> and <MathTex math="x_2^* = \frac{\delta}{1 + \delta}" />.{' '}
              As discount factors approach 1 (frictionless bargaining), <MathTex math="x_1^* \to 50\%" /> and <MathTex math="x_2^* \to 50\%" />, reproducing the symmetric Nash solution!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Controls */}
            <div className="lg:col-span-5 space-y-5 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                Patience Parameters
              </h3>

              {/* Startup / Player 1 Delta */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-rub-d1">Player 1 Patience (<MathTex math="\delta_1" /> – e.g. Startup):</label>
                  <span className="font-mono text-cyan-300 font-bold tabular-nums">{deltaP1.toFixed(2)}</span>
                </div>
                <input
                  id="bs-rub-d1"
                  type="range"
                  min="0.1"
                  max="0.99"
                  step="0.01"
                  value={deltaP1}
                  onChange={(e) => setDeltaP1(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-300 mt-0.5">
                  <span>3-Mo Runway (0.4)</span>
                  <span>1-Yr Runway (0.8)</span>
                  <span>Inf. Cash (0.99)</span>
                </div>
              </div>

              {/* Bank / Player 2 Delta */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-rub-d2">Player 2 Patience (<MathTex math="\delta_2" /> – e.g. Commercial Bank):</label>
                  <span className="font-mono text-amber-300 font-bold tabular-nums">{deltaP2.toFixed(2)}</span>
                </div>
                <input
                  id="bs-rub-d2"
                  type="range"
                  min="0.1"
                  max="0.99"
                  step="0.01"
                  value={deltaP2}
                  onChange={(e) => setDeltaP2(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-300 mt-0.5">
                  <span>Impatient (0.4)</span>
                  <span>Patient (0.9)</span>
                  <span>Indifferent (0.99)</span>
                </div>
              </div>

              {/* Pie Size */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-rub-total">Total Value Created ($M):</label>
                  <span className="font-mono text-emerald-300 font-bold tabular-nums">${rubinsteinTotal}M</span>
                </div>
                <input
                  id="bs-rub-total"
                  type="range"
                  min="50"
                  max="500"
                  step="25"
                  value={rubinsteinTotal}
                  onChange={(e) => setRubinsteinTotal(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Presets */}
              <div className="pt-2">
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
                  Real-World Case Presets:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setDeltaP1(0.50);
                      setDeltaP2(0.95);
                    }}
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left text-slate-200 transition-colors"
                  >
                    <div className="font-bold text-cyan-300">Fintech vs. Bank</div>
                    <div className="text-xs text-slate-300">Startup runs out of cash fast</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeltaP1(0.92);
                      setDeltaP2(0.92);
                    }}
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left text-slate-200 transition-colors"
                  >
                    <div className="font-bold text-emerald-300">Equal Tech Giants</div>
                    <div className="text-xs text-slate-300">Symmetric patience</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeltaP1(0.98);
                      setDeltaP2(0.98);
                    }}
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left text-slate-200 transition-colors"
                  >
                    <div className="font-bold text-purple-300">Frictionless (<MathTex math="\delta \to 1" />)</div>
                    <div className="text-xs text-slate-300">Converges to Nash 50-50</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeltaP1(0.95);
                      setDeltaP2(0.40);
                    }}
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left text-slate-200 transition-colors"
                  >
                    <div className="font-bold text-amber-300">Distressed Seller</div>
                    <div className="text-xs text-slate-300">Buyer exploits urgency</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Results & Comparison */}
            <div className="lg:col-span-7 space-y-5">
              {/* Cards */}
              <div role="status" aria-live="polite" className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/60 border border-cyan-500/40 rounded-xl p-4">
                  <div className="text-xs text-cyan-300 font-semibold flex items-center justify-between">
                    <span>Player 1 Share</span>
                    <span className="font-mono text-cyan-200 tabular-nums"><MathTex math={`\\delta_1 = ${deltaP1.toFixed(2)}`} /></span>
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-1 font-mono tabular-nums">
                    ${rubinsteinP1Val.toFixed(1)}M
                  </div>
                  <div className="text-sm font-semibold text-cyan-300 mt-1 tabular-nums">
                    {(rubinsteinP1Share * 100).toFixed(1)}% of total
                  </div>
                  <p className="text-xs text-slate-300 mt-2">
                    Proposer advantage + patience weight <MathTex math="(1-\delta_2)/(1-\delta_1\delta_2)" />.
                  </p>
                </div>

                <div className="bg-slate-800/60 border border-amber-500/40 rounded-xl p-4">
                  <div className="text-xs text-amber-300 font-semibold flex items-center justify-between">
                    <span>Player 2 Share</span>
                    <span className="font-mono text-amber-200 tabular-nums"><MathTex math={`\\delta_2 = ${deltaP2.toFixed(2)}`} /></span>
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-1 font-mono tabular-nums">
                    ${rubinsteinP2Val.toFixed(1)}M
                  </div>
                  <div className="text-sm font-semibold text-amber-300 mt-1 tabular-nums">
                    {(rubinsteinP2Share * 100).toFixed(1)}% of total
                  </div>
                  <p className="text-xs text-slate-300 mt-2">
                    Counteroffer value <MathTex math="\delta_2(1-\delta_1)/(1-\delta_1\delta_2)" />.
                  </p>
                </div>
              </div>

              {/* Visual Split Bar */}
              <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5">
                <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                  Equilibrium Pie Split (First-Round Acceptance)
                </h4>

                <div
                  role="img"
                  aria-label={`Equilibrium pie split: Player 1 receives ${(rubinsteinP1Share * 100).toFixed(1)}%, Player 2 receives ${(rubinsteinP2Share * 100).toFixed(1)}%`}
                  className="h-7 w-full bg-slate-900 rounded-lg overflow-hidden flex border border-slate-700"
                >
                  <div
                    style={{ width: `${rubinsteinP1Share * 100}%` }}
                    className="bg-cyan-400 flex items-center justify-center text-xs font-bold text-slate-950 transition-all duration-300"
                  >
                    P1: {(rubinsteinP1Share * 100).toFixed(1)}%
                  </div>
                  <div
                    style={{ width: `${rubinsteinP2Share * 100}%` }}
                    className="bg-amber-400 flex items-center justify-center text-xs font-bold text-slate-950 transition-all duration-300"
                  >
                    P2: {(rubinsteinP2Share * 100).toFixed(1)}%
                  </div>
                </div>

                {/* Analytical Insight */}
                <div className="mt-4 p-3.5 bg-slate-900/80 rounded-xl border border-slate-700/80 text-xs text-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Strategic Negotiation Insights:
                  </div>
                  <p className="text-slate-200 leading-relaxed">
                    {deltaP2 > deltaP1 ? (
                      <>
                        <strong className="text-amber-300">Patience creates bargaining leverage:</strong> Player 2 (<MathTex math={`\\delta_2 = ${deltaP2.toFixed(2)}`} />) is much more patient than Player 1 (<MathTex math={`\\delta_1 = ${deltaP1.toFixed(2)}`} />). Even though Player 1 has the first-mover proposal advantage, Player 2 captures <strong className="text-white">${rubinsteinP2Val.toFixed(1)}M ({(rubinsteinP2Share * 100).toFixed(1)}%)</strong> because Player 2 is willing to wait and reject low offers.
                      </>
                    ) : deltaP1 > deltaP2 ? (
                      <>
                        <strong className="text-cyan-300">Double Advantage:</strong> Player 1 holds both the first-mover advantage AND superior patience, capturing <strong className="text-white">${rubinsteinP1Val.toFixed(1)}M ({(rubinsteinP1Share * 100).toFixed(1)}%)</strong>.
                      </>
                    ) : (
                      <>
                        <strong className="text-emerald-300">Pure First-Mover Advantage:</strong> When <MathTex math={`\\delta_1 = \\delta_2 = ${deltaP1.toFixed(2)}`} />, Player 1 gets <MathTex math={`1/(1+\\delta) = ${((1 / (1 + deltaP1)) * 100).toFixed(1)}\\%`} />, while Player 2 gets <MathTex math={`\\delta/(1+\\delta) = ${((deltaP1 / (1 + deltaP1)) * 100).toFixed(1)}\\%`} />. As offer rounds occur faster (<MathTex math="\delta \to 1" />), this gap shrinks to 50–50.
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
        <div className="mt-6 space-y-6">
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 text-sm text-slate-200 leading-relaxed">
            <span className="font-semibold text-emerald-300">Beyond Fixed-Pie Single-Issue Bargaining (Slide 14):</span> When negotiators{' '}
            argue over price alone, negotiations often become adversarial zero-sum battles. By bundling multi-attribute deal terms{' '}
            (exclusivity, payment acceleration, marketing co-investment, warranties), parties exploit differing tradeoff rates{' '}
            to <strong className="text-white">expand the total cooperative surplus <MathTex math="F" /></strong>.
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Interactive Terms */}
            <div className="lg:col-span-6 space-y-4 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                Negotiate Deal Package
              </h3>

              {/* Term 1: Unit Price */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-pkg-price">1. Unit Transfer Price:</label>
                  <span className="font-mono text-white font-bold tabular-nums">${unitPrice}/unit</span>
                </div>
                <input
                  id="bs-pkg-price"
                  type="range"
                  min="20"
                  max="90"
                  step="2"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-300 mt-0.5">
                  <span>$20 (Favors Buyer)</span>
                  <span>$55 (Midpoint)</span>
                  <span>$90 (Favors Seller)</span>
                </div>
              </div>

              {/* Term 2: Exclusivity */}
              <div>
                <span id="bs-pkg-excl-label" className="text-xs font-medium text-slate-200 block mb-1.5">
                  2. Territorial Exclusivity:
                </span>
                <div role="radiogroup" aria-labelledby="bs-pkg-excl-label" className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={exclusivity === 'none'}
                    onClick={() => setExclusivity('none')}
                    className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition-all ${
                      exclusivity === 'none'
                        ? 'bg-emerald-600 border-emerald-400 text-white font-bold'
                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    Non-Exclusive
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={exclusivity === 'semi'}
                    onClick={() => setExclusivity('semi')}
                    className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition-all ${
                      exclusivity === 'semi'
                        ? 'bg-emerald-600 border-emerald-400 text-white font-bold'
                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    1-Yr Semi-Excl.
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={exclusivity === 'full'}
                    onClick={() => setExclusivity('full')}
                    className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition-all ${
                      exclusivity === 'full'
                        ? 'bg-emerald-600 border-emerald-400 text-white font-bold'
                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    2-Yr Exclusive
                  </button>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Buyer values protection heavily (+${exclusivityBenefitBuyer}k) while Seller loses non-core sales (-${exclusivityCostSeller}k).
                </p>
              </div>

              {/* Term 3: Payment Terms */}
              <div>
                <span id="bs-pkg-pay-label" className="text-xs font-medium text-slate-200 block mb-1.5">
                  3. Cash Flow / Payment Terms:
                </span>
                <div role="radiogroup" aria-labelledby="bs-pkg-pay-label" className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentTerms === 'net30'}
                    onClick={() => setPaymentTerms('net30')}
                    className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition-all ${
                      paymentTerms === 'net30'
                        ? 'bg-emerald-600 border-emerald-400 text-white font-bold'
                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    Standard Net 30
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentTerms === 'net60'}
                    onClick={() => setPaymentTerms('net60')}
                    className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition-all ${
                      paymentTerms === 'net60'
                        ? 'bg-emerald-600 border-emerald-400 text-white font-bold'
                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    Net 60 + Rebate
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentTerms === 'advance'}
                    onClick={() => setPaymentTerms('advance')}
                    className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition-all ${
                      paymentTerms === 'advance'
                        ? 'bg-emerald-600 border-emerald-400 text-white font-bold'
                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    50% Milestone Advance
                  </button>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Cash-strained Seller values advance liquidity (+${paymentBenefitSeller}k), cheap for well-funded Buyer (-${paymentCostBuyer}k).
                </p>
              </div>

              {/* Term 4: Co-Marketing Budget */}
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="bs-pkg-marketing">4. Joint Co-Marketing Fund:</label>
                  <span className="font-mono text-purple-300 font-bold tabular-nums">${marketingBudget}k</span>
                </div>
                <input
                  id="bs-pkg-marketing"
                  type="range"
                  min="0"
                  max="40"
                  step="5"
                  value={marketingBudget}
                  onChange={(e) => setMarketingBudget(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
                <p className="text-xs text-slate-300 mt-0.5">
                  Generates demand synergies multiplier: 1.8x revenue uplift.
                </p>
              </div>
            </div>

            {/* Surplus Expansion Outcome */}
            <div className="lg:col-span-6 space-y-4">
              {/* Total Pie Created vs Baseline */}
              <div className="bg-slate-800/60 border border-emerald-500/30 rounded-xl p-5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-slate-300 uppercase font-semibold">Total Surplus Created</span>
                  <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 tabular-nums">
                    +${(expandedTotalPie - baselineSingleIssuePie).toFixed(1)}k Value Expanded
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <div className="text-4xl font-extrabold text-white font-mono tabular-nums">
                    ${expandedTotalPie.toFixed(1)}k
                  </div>
                  <div className="text-xs text-slate-300 tabular-nums">
                    vs. ${baselineSingleIssuePie}k fixed-pie baseline
                  </div>
                </div>

                {/* Progress bar comparison */}
                <div className="mt-4 space-y-2">
                  <div className="text-xs text-slate-300 flex justify-between">
                    <span>Baseline (Price Only):</span>
                    <span className="font-mono tabular-nums">${baselineSingleIssuePie}k</span>
                  </div>
                  <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-700">
                    <div style={{ width: `${(baselineSingleIssuePie / 200) * 100}%` }} className="h-full bg-slate-500"></div>
                  </div>

                  <div className="text-xs text-emerald-300 flex justify-between pt-1">
                    <span>Expanded Pie (Package Deal):</span>
                    <span className="font-mono font-bold tabular-nums">${expandedTotalPie.toFixed(1)}k</span>
                  </div>
                  <div className="h-3.5 w-full bg-slate-900 rounded-full overflow-hidden border border-emerald-500/40">
                    <div style={{ width: `${Math.min(100, (expandedTotalPie / 200) * 100)}%` }} className="h-full bg-emerald-400"></div>
                  </div>
                </div>
              </div>

              {/* Individual Surplus Breakdown */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-800/40 border border-cyan-500/30 rounded-xl p-4">
                  <div className="text-xs font-medium text-cyan-300">Buyer Net Value</div>
                  <div className="text-2xl font-bold text-white font-mono mt-1 tabular-nums">
                    ${buyerTotalVal.toFixed(1)}k
                  </div>
                  <div className="text-xs text-slate-300 mt-2 space-y-0.5 tabular-nums">
                    <div>Gross Valuation: ${buyerValuationBase}k</div>
                    <div>Price Paid: -${unitPrice}k</div>
                    <div>Exclusivity Gain: +${exclusivityBenefitBuyer}k</div>
                  </div>
                </div>

                <div className="bg-slate-800/40 border border-amber-500/30 rounded-xl p-4">
                  <div className="text-xs font-medium text-amber-300">Seller Net Value</div>
                  <div className="text-2xl font-bold text-white font-mono mt-1 tabular-nums">
                    ${sellerTotalVal.toFixed(1)}k
                  </div>
                  <div className="text-xs text-slate-300 mt-2 space-y-0.5 tabular-nums">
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
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                    : 'bg-rose-950/40 border-rose-500/40 text-rose-100'
                }`}
              >
                {buyerTotalVal > 0 && sellerTotalVal > 0 ? (
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-emerald-200 font-semibold">Mutually Profitable Deal (Inside ZOPA):</strong> Both parties achieve surplus strictly exceeding their zero-reservation benchmark. By trading low-cost concessions for high-value terms, both sides win.
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-rose-200 font-semibold">Outside ZOPA:</strong> At this price and package, one party is worse off than walking away. Adjust the price or terms to restore mutual gain.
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
