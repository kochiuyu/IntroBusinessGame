import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  EyeOff,
  ShieldCheck,
  FileSearch,
  Sliders,
  RotateCcw,
  Layers
} from 'lucide-react';
import { MathTex } from './MathTex';

export const AsymmetricInfoSimulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lemons' | 'signalling' | 'screening' | 'moral_hazard'>('lemons');

  // --- TAB 1: LEMONS MARKET UNRAVELING ---
  const [lemonsMode, setLemonsMode] = useState<'discrete' | 'continuous'>('discrete');
  // Discrete two-type used device market (HK$10,000 High / HK$2,000 Low)
  const [highShare, setHighShare] = useState<number>(0.5); // 50%
  const [valHigh, setValHigh] = useState<number>(10000);
  const [valLow, setValLow] = useState<number>(2000);
  const [resHigh, setResHigh] = useState<number>(7500);
  const [resLow, setResLow] = useState<number>(1500);

  const pooledExpectedVal = highShare * valHigh + (1 - highShare) * valLow;
  const highParticipates = pooledExpectedVal >= resHigh;
  const lowParticipates = pooledExpectedVal >= resLow;
  const discreteOutcome = highParticipates
    ? 'Pooled Trade Survives'
    : lowParticipates
    ? 'Market Unravels to Lemons Only'
    : 'Complete Market Shutdown';

  // Continuous lemons U[0, 100]
  const [contReserveRatio, setContReserveRatio] = useState<number>(0.65); // Seller reserves k * q (e.g. 0.50 -> keeps if offer < 0.5q -> wait: if k > 0.5, unravels!)
  // Wait: if seller values item at k * q, and buyer values it at q:
  // Initial pool q ~ U[0, 100], avg = 50 -> buyer offers 50.
  // Sellers with k * q <= 50 sell => q <= 50 / k.
  // If k = 1.0 (seller values at q, no gains from trade): offer 50 => q <= 50 remain, avg 25 => offer 25 => unravels to 0!
  // Let's model buyer value = v_mult * q (e.g. 1.0*q or 1.2*q) and seller reservation = k * q!
  // Even simpler & faithful to Slide 22: quality q in [0, 100], buyers offer E[q], sellers accept if q <= threshold(offer).
  // Suppose seller reservation price = r_seller * q (e.g. r_seller = 0.85 means seller values their own device at 85% of buyer value).
  // Step 0: pool [0, 100], E[q] = 50 -> buyer offer P_1 = 50.
  // Sellers with r_seller * q <= P_1 stay => q <= P_1 / r_seller. Wait if r_seller = 1.0, q_max_1 = 50, E[q] = 25, P_2 = 25...
  // If r_seller = 0.75: P_1 = 50 => q <= 50/0.75 = 66.7, new avg = 33.35 => P_2 = 33.35 => q <= 44.47 => avg 22.23...
  // If r_seller = 0.45: P_1 = 50 => q <= 111.1 (all 100 stay!), stable full market!
  const computeContinuousRounds = () => {
    const rounds: { round: number; upperBound: number; avgQuality: number; buyerOffer: number; pctRemaining: number }[] = [];
    let upper = 100;
    for (let r = 1; r <= 6; r++) {
      const avg = upper / 2;
      const offer = avg;
      rounds.push({
        round: r,
        upperBound: upper,
        avgQuality: avg,
        buyerOffer: offer,
        pctRemaining: upper
      });
      const nextUpper = Math.min(100, offer / contReserveRatio);
      if (Math.abs(nextUpper - upper) < 0.05) {
        break;
      }
      upper = nextUpper;
    }
    return rounds;
  };
  const contRounds = computeContinuousRounds();

  // --- TAB 2: COSTLY SIGNALLING (HK PHONE WARRANTY) ---
  const [valPhoneHigh, setValPhoneHigh] = useState<number>(6000);
  const [valPhoneLow, setValPhoneLow] = useState<number>(2500);
  const [defectProbHigh, setDefectProbHigh] = useState<number>(0.05); // 5%
  const [defectProbLow, setDefectProbLow] = useState<number>(0.40); // 40%
  const [warrantyPayout, setWarrantyPayout] = useState<number>(4000); // Replacement/refund value W
  const [prodCostHigh, setProdCostHigh] = useState<number>(3000);
  const [prodCostLow, setProdCostLow] = useState<number>(2000);
  const [carelessnessRisk, setCarelessnessRisk] = useState<number>(0.10); // Moral hazard extra defect rate when covered

  // Effective defect rates including buyer moral hazard proportional to warranty coverage
  const mhMultiplier = 1 + carelessnessRisk * (warrantyPayout / 4000);
  const effDefectHigh = Math.min(1, defectProbHigh * mhMultiplier);
  const effDefectLow = Math.min(1, defectProbLow * mhMultiplier);

  // Expected warranty cost for High and Low if they offer the warranty signal s
  const signalCostHigh = effDefectHigh * warrantyPayout;
  const signalCostLow = effDefectLow * warrantyPayout;

  // Payoffs under Candidate Separating Equilibrium (Buyers believe s => High type, pays valPhoneHigh; n => Low type, pays valPhoneLow)
  const uHighSignal = valPhoneHigh - prodCostHigh - signalCostHigh;
  const uHighNoSignal = valPhoneLow - prodCostHigh;
  const uLowNoSignal = valPhoneLow - prodCostLow;
  const uLowImitate = valPhoneHigh - prodCostLow - signalCostLow;

  const highWantsToSignal = uHighSignal >= uHighNoSignal;
  const lowPrefersNotToImitate = uLowNoSignal >= uLowImitate;
  const isSeparatingEquilibrium = highWantsToSignal && lowPrefersNotToImitate;

  // Threshold range for W (without MH shift):
  // Low deters: valHigh - valLow <= defectLow * W => W >= (valHigh - valLow) / effDefectLow
  // High affords: valHigh - valLow >= defectHigh * W => W <= (valHigh - valLow) / effDefectHigh
  const priceSpread = valPhoneHigh - valPhoneLow;
  const minSeparatingW = effDefectLow > 0 ? priceSpread / effDefectLow : Infinity;
  const maxSeparatingW = effDefectHigh > 0 ? priceSpread / effDefectHigh : Infinity;

  // --- TAB 3: SCREENING CONTRACT MENU (LOAN MENU) ---
  const [safeSuccessProb, setSafeSuccessProb] = useState<number>(0.90);
  const [riskySuccessProb, setRiskySuccessProb] = useState<number>(0.50);
  const [projectReturn, setProjectReturn] = useState<number>(200); // HK$200k gross return on success
  const [loanPrincipal, setLoanPrincipal] = useState<number>(100); // HK$100k loan
  // Contract A: Low interest, High collateral
  const [interestA, setInterestA] = useState<number>(10); // 10%
  const [collateralA, setCollateralA] = useState<number>(80); // HK$80k
  // Contract B: High interest, Low collateral
  const [interestB, setInterestB] = useState<number>(35); // 35%
  const [collateralB, setCollateralB] = useState<number>(10); // HK$10k
  const [borrowerWealthCap, setBorrowerWealthCap] = useState<number>(90); // Max collateral asset-poor good borrowers can pledge

  // Expected Utility for Safe and Risky under Contract j:
  // U_type(Contract) = p_type * (projectReturn - loanPrincipal*(1 + r)) - (1 - p_type) * collateral
  const calcLoanUtility = (p: number, interestPct: number, col: number) => {
    const repayment = loanPrincipal * (1 + interestPct / 100);
    return p * (projectReturn - repayment) - (1 - p) * col;
  };

  const uSafeA = calcLoanUtility(safeSuccessProb, interestA, collateralA);
  const uSafeB = calcLoanUtility(safeSuccessProb, interestB, collateralB);
  const uRiskyA = calcLoanUtility(riskySuccessProb, interestA, collateralA);
  const uRiskyB = calcLoanUtility(riskySuccessProb, interestB, collateralB);

  const safePicksA = uSafeA >= uSafeB && uSafeA >= 0;
  const riskyPicksB = uRiskyB >= uRiskyA && uRiskyB >= 0;
  const wealthExcludesSafe = collateralA > borrowerWealthCap;
  const screeningSuccess = safePicksA && riskyPicksB && !wealthExcludesSafe;

  // --- TAB 4: MORAL HAZARD & INFORMATION CANVAS ---
  const [mhApproach, setMhApproach] = useState<'monitor' | 'output'>('output');
  const [monitoringCost, setMonitoringCost] = useState<number>(25);
  const [outputCommissionRate, setOutputCommissionRate] = useState<number>(40); // % share of output
  const [effortCostCoeff, setEffortCostCoeff] = useState<number>(15);
  const [noiseVariance, setNoiseVariance] = useState<number>(30);
  const [gamingRisk, setGamingRisk] = useState<number>(20);

  // Illustrative principal-agent welfare
  const commissionFrac = outputCommissionRate / 100;
  // Optimal effort rises with commissionFrac: e* = (100 * commissionFrac) / effortCostCoeff
  const inducedEffort = Math.min(100, (180 * commissionFrac) / (effortCostCoeff / 10));
  const grossOutput = 1.2 * inducedEffort;
  const riskPremiumCost = 0.5 * Math.pow(commissionFrac, 2) * noiseVariance;
  const metricGamingLoss = Math.pow(commissionFrac, 1.5) * gamingRisk;
  const netSurplusOutput = grossOutput - (0.005 * effortCostCoeff * Math.pow(inducedEffort, 1.3)) - riskPremiumCost - metricGamingLoss;
  const netSurplusMonitor = 95 - monitoringCost;

  // Canvas Interactive State
  const [canvasTiming, setCanvasTiming] = useState<'before' | 'after'>('before');

  return (
    <div className="bg-slate-900/95 border border-slate-700/80 rounded-2xl p-6 text-slate-100 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-700/80 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-indigo-300 uppercase tracking-wider">
              Week 10 Interactive Lab
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-300">CUHK Game Theory</span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-white mt-1.5 flex items-center gap-2 tracking-tight">
            <EyeOff className="w-6 h-6 text-indigo-300" aria-hidden="true" />
            Asymmetric Information &amp; Mechanism Simulator
          </h2>
          <p className="text-sm text-slate-200 mt-1">
            Explore Lemons market unraveling, costly separating signals, contract screening menus, and moral hazard trade-offs.
          </p>
        </div>

        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label="Asymmetric information modules"
          className="flex flex-wrap p-1 bg-slate-800/90 border border-slate-700 rounded-xl gap-1"
        >
          <button
            role="tab"
            aria-selected={activeTab === 'lemons'}
            onClick={() => setActiveTab('lemons')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'lemons'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            Lemons Unraveling
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'signalling'}
            onClick={() => setActiveTab('signalling')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'signalling'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Costly Signalling
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'screening'}
            onClick={() => setActiveTab('screening')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'screening'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <FileSearch className="w-3.5 h-3.5" aria-hidden="true" />
            Contract Screening
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'moral_hazard'}
            onClick={() => setActiveTab('moral_hazard')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'moral_hazard'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
            Moral Hazard &amp; Canvas
          </button>
        </div>
      </div>

      {/* --- TAB 1: LEMONS MARKET UNRAVELING --- */}
      {activeTab === 'lemons' && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-800/50 border border-slate-700/60 rounded-xl p-4">
            <div className="text-sm text-slate-200 leading-relaxed">
              <span className="font-semibold text-indigo-300">Adverse Selection &amp; Adverse Participation:</span> When buyers cannot observe quality before purchase, they bid the pooled expected value. If good sellers refuse the pooled price and exit, average quality falls, dragging prices down further.
            </div>
            <div role="tablist" aria-label="Lemons model type" className="flex shrink-0 bg-slate-900 p-1 rounded-lg border border-slate-700 text-xs">
              <button
                role="tab"
                aria-selected={lemonsMode === 'discrete'}
                onClick={() => setLemonsMode('discrete')}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                  lemonsMode === 'discrete' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                HK$10k / HK$2k Devices
              </button>
              <button
                role="tab"
                aria-selected={lemonsMode === 'continuous'}
                onClick={() => setLemonsMode('continuous')}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                  lemonsMode === 'continuous' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                Continuous U[0, 100]
              </button>
            </div>
          </div>

          {lemonsMode === 'discrete' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-4 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
                <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider flex items-center gap-2">
                  Market Pool Parameters
                </h3>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                    <label htmlFor="ai-high-share">Initial High-Quality Share (<MathTex math="p_H" />):</label>
                    <span className="font-mono tabular-nums text-indigo-300 font-bold">{(highShare * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    id="ai-high-share"
                    type="range"
                    min="0.1"
                    max="0.9"
                    step="0.05"
                    value={highShare}
                    onChange={(e) => setHighShare(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                    <label htmlFor="ai-val-high">Buyer Value for High Quality (<MathTex math="V_H" />):</label>
                    <span className="font-mono tabular-nums text-emerald-300 font-bold">HK${valHigh.toLocaleString()}</span>
                  </div>
                  <input
                    id="ai-val-high"
                    type="range"
                    min="6000"
                    max="15000"
                    step="500"
                    value={valHigh}
                    onChange={(e) => setValHigh(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                    <label htmlFor="ai-val-low">Buyer Value for Low Quality (<MathTex math="V_L" />):</label>
                    <span className="font-mono tabular-nums text-amber-300 font-bold">HK${valLow.toLocaleString()}</span>
                  </div>
                  <input
                    id="ai-val-low"
                    type="range"
                    min="500"
                    max="5000"
                    step="500"
                    value={valLow}
                    onChange={(e) => setValLow(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                    <label htmlFor="ai-res-high">High-Quality Seller Reservation (<MathTex math="R_H" />):</label>
                    <span className="font-mono tabular-nums text-cyan-300 font-bold">HK${resHigh.toLocaleString()}</span>
                  </div>
                  <input
                    id="ai-res-high"
                    type="range"
                    min="4000"
                    max="12000"
                    step="500"
                    value={resHigh}
                    onChange={(e) => setResHigh(Number(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                  <p className="text-xs text-slate-300 mt-1">
                    Minimum price a high-quality owner requires rather than keeping the device.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setHighShare(0.5);
                    setValHigh(10000);
                    setValLow(2000);
                    setResHigh(7500);
                    setResLow(1500);
                  }}
                  className="w-full py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset to Class Example (50/50 Split)
                </button>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/60 border border-indigo-500/40 rounded-xl p-4">
                    <div className="text-xs text-indigo-300 font-medium">Initial Pooled Offer <MathTex math="E[V]" /></div>
                    <div className="text-3xl font-extrabold text-white font-mono tabular-nums mt-1">
                      HK${pooledExpectedVal.toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-300 mt-1 tabular-nums">
                      = {(highShare * 100).toFixed(0)}% &times; HK${valHigh.toLocaleString()} + {((1 - highShare) * 100).toFixed(0)}% &times; HK${valLow.toLocaleString()}
                    </div>
                  </div>

                  <div
                    role="status"
                    aria-live="polite"
                    className={`border rounded-xl p-4 ${
                      highParticipates
                        ? 'bg-emerald-950/40 border-emerald-500/40'
                        : 'bg-rose-950/40 border-rose-500/40'
                    }`}
                  >
                    <div className="text-xs font-medium text-slate-200">Final Clearing Price</div>
                    <div className="text-3xl font-extrabold text-white font-mono tabular-nums mt-1">
                      HK${(highParticipates ? pooledExpectedVal : lowParticipates ? valLow : 0).toLocaleString()}
                    </div>
                    <div className={`text-xs font-semibold mt-1 ${highParticipates ? 'text-emerald-300' : 'text-rose-300'}`}>
                      {discreteOutcome}
                    </div>
                  </div>
                </div>

                {/* Step-by-Step Cascade */}
                <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 space-y-3">
                  <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Equilibrium Diagnosis &amp; Participation Sequence
                  </h4>

                  <div className="space-y-2.5 text-xs">
                    <div className="p-3 bg-slate-900/70 rounded-lg border border-slate-700/60 flex items-start gap-3">
                      <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold shrink-0">Stage 1</span>
                      <div className="text-slate-300">
                        Buyers calculate initial pooled expected value: <strong className="text-white font-mono">HK${pooledExpectedVal.toLocaleString()}</strong>.
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900/70 rounded-lg border border-slate-700/60 flex items-start gap-3">
                      <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold shrink-0">Stage 2</span>
                      <div className="text-slate-300">
                        {highParticipates ? (
                          <span>
                            Since E[V] (HK${pooledExpectedVal.toLocaleString()}) &ge; High-Quality Seller Reservation (HK${resHigh.toLocaleString()}), <strong className="text-emerald-400">high-quality owners stay in the market</strong>! Both types trade at the pooled price.
                          </span>
                        ) : (
                          <span>
                            Since E[V] (HK${pooledExpectedVal.toLocaleString()}) &lt; High-Quality Seller Reservation (HK${resHigh.toLocaleString()}), <strong className="text-rose-400">high-quality owners reject the offer and exit!</strong>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={`p-3 rounded-lg border flex items-start gap-3 ${
                      highParticipates
                        ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                        : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                    }`}>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-white font-bold shrink-0">Stage 3</span>
                      <div>
                        {highParticipates ? (
                          <span>
                            <strong>Pooling Equilibrium Holds:</strong> Gains from trade are preserved because the high-quality proportion p_H is large enough to support high-quality participation.
                          </span>
                        ) : (
                          <span>
                            <strong>Lemons Collapse:</strong> Buyers correctly infer that only low-quality sellers (worth HK${valLow.toLocaleString()}) remain in the pool. Buyer willingness-to-pay crashes to <strong className="text-white font-mono">HK${valLow.toLocaleString()}</strong>!
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Continuous Lemons Mode */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-4 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
                <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider">
                  Continuous Quality Unraveling <MathTex math="U[0, 100]" />
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Suppose product quality <MathTex math="q" /> is uniformly distributed from 0 to 100. Buyers value quality <MathTex math="q" /> at <MathTex math="1.0 \times q" />, while sellers value keeping their item at <MathTex math="k \times q" />.
                </p>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                    <label htmlFor="ai-cont-ratio">Seller Valuation Ratio (<MathTex math="k" />):</label>
                    <span className="font-mono tabular-nums text-indigo-300 font-bold">{(contReserveRatio * 100).toFixed(0)}% of Buyer Value</span>
                  </div>
                  <input
                    id="ai-cont-ratio"
                    type="range"
                    min="0.30"
                    max="1.00"
                    step="0.05"
                    value={contReserveRatio}
                    onChange={(e) => setContReserveRatio(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-300 mt-1">
                    <span>30% (Stable)</span>
                    <span>50% Threshold</span>
                    <span>100% (Collapse)</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-700 text-xs text-slate-200 space-y-1.5">
                  <div className="font-semibold text-indigo-300">Mathematical Threshold Rule:</div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Sellers participate if <MathTex math="k q \le \text{Offer} = E[q] = q_{\max}/2" />. For the entire pool <MathTex math="[0, 100]" /> to stay, we need <MathTex math="100k \le 50 \implies k \le 0.50" />. Whenever <MathTex math="k > 0.50" />, top-quality sellers exit and unraveling cascades downward.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 space-y-3">
                <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                  Round-by-Round Unraveling Trajectory
                </h4>
                <div className="space-y-2.5">
                  {contRounds.map((r) => (
                    <div key={r.round} className="bg-slate-900/70 p-3 rounded-lg border border-slate-700/60">
                      <div className="flex justify-between items-center text-xs mb-1.5">
                        <span className="font-bold text-indigo-300">Iteration {r.round}</span>
                        <span className="font-mono tabular-nums text-slate-200">
                          Remaining Pool: [0, {r.upperBound.toFixed(1)}] &middot; Buyer Offer: <strong className="text-white">{r.buyerOffer.toFixed(1)}</strong>
                        </span>
                      </div>
                      <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                        <div
                          style={{ width: `${r.pctRemaining}%` }}
                          className={`h-full transition-all duration-300 ${
                            r.pctRemaining > 99 ? 'bg-emerald-500' : r.pctRemaining > 30 ? 'bg-amber-500' : 'bg-rose-500'
                          }`}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div role="status" aria-live="polite" className="text-xs pt-1">
                  {contReserveRatio <= 0.5 ? (
                    <span className="text-emerald-300 font-semibold">
                      Stable Market: All sellers remain in the pool because gains from trade (<MathTex math="1 - k \ge 50\%" />) overcome adverse selection.
                    </span>
                  ) : (
                    <span className="text-rose-300 font-semibold">
                      Unraveling Trap: Price affects participation, and participation lowers the expected quality underlying the next price.
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* --- TAB 2: COSTLY SIGNALLING --- */}
      {activeTab === 'signalling' && (
        <div className="mt-6 space-y-6">
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 text-sm text-slate-200 leading-relaxed">
            <span className="font-semibold text-indigo-300">Separating Incentive Conditions (HK Phone Trust Rebuild):</span> A warranty or guarantee is a credible signal <strong className="text-white">only</strong> if two conditions hold simultaneously:
            (1) Genuine high-quality firms want to send it (<MathTex math="U_H(s) \ge U_H(n)" />), AND
            (2) Low-quality imitators find it unprofitable to copy (<MathTex math="U_L(n) \ge U_L(s)" />).
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-4 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-300" aria-hidden="true" />
                Warranty Signal Design
              </h3>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="ai-warranty-payout">Warranty Coverage Payout (<MathTex math="W" />):</label>
                  <span className="font-mono tabular-nums text-indigo-300 font-bold">HK${warrantyPayout.toLocaleString()}</span>
                </div>
                <input
                  id="ai-warranty-payout"
                  type="range"
                  min="1000"
                  max="20000"
                  step="500"
                  value={warrantyPayout}
                  onChange={(e) => setWarrantyPayout(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
                <p className="text-xs text-slate-300 mt-1">
                  Expected claim cost = (Effective Defect Rate) &times; <MathTex math="W" />.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                    <label htmlFor="ai-defect-high">High Defect:</label>
                    <span className="font-mono tabular-nums text-emerald-300">{(defectProbHigh * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    id="ai-defect-high"
                    type="range"
                    min="0.02"
                    max="0.25"
                    step="0.01"
                    value={defectProbHigh}
                    onChange={(e) => setDefectProbHigh(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                    <label htmlFor="ai-defect-low">Low Defect:</label>
                    <span className="font-mono tabular-nums text-rose-300">{(defectProbLow * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    id="ai-defect-low"
                    type="range"
                    min="0.15"
                    max="0.70"
                    step="0.05"
                    value={defectProbLow}
                    onChange={(e) => setDefectProbLow(Number(e.target.value))}
                    className="w-full accent-rose-500 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="ai-careless-risk">Buyer Moral Hazard (Carelessness Inflation):</label>
                  <span className="font-mono tabular-nums text-amber-300 font-bold">+{(carelessnessRisk * 100).toFixed(0)}% multiplier</span>
                </div>
                <input
                  id="ai-careless-risk"
                  type="range"
                  min="0"
                  max="0.80"
                  step="0.05"
                  value={carelessnessRisk}
                  onChange={(e) => setCarelessnessRisk(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <p className="text-xs text-slate-300 mt-1">
                  Generous warranties reduce consumer caution, raising claim rates for all firms.
                </p>
              </div>

              <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-700 text-xs space-y-1.5">
                <div className="font-semibold text-slate-100">Valid Separating Range for <MathTex math="W" />:</div>
                <div className="font-mono tabular-nums text-indigo-300 text-xs">
                  HK${Math.ceil(minSeparatingW).toLocaleString()} &le; W &le; HK${Math.floor(maxSeparatingW).toLocaleString()}
                </div>
                <p className="text-xs text-slate-300">
                  Price premium <MathTex math="V_H - V_L =" /> HK${priceSpread.toLocaleString()}. Low type refuses to mimic above HK${Math.ceil(minSeparatingW).toLocaleString()}; High type stops profiting above HK${Math.floor(maxSeparatingW).toLocaleString()}.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {/* Separating Equilibrium Status Banner */}
              <div
                role="status"
                aria-live="polite"
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  isSeparatingEquilibrium
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100'
                    : 'bg-amber-950/40 border-amber-500/50 text-amber-100'
                }`}
              >
                {isSeparatingEquilibrium ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <h4 className="font-bold text-sm">
                    {isSeparatingEquilibrium
                      ? 'Separating Equilibrium Achieved (Signal is Credible)'
                      : !lowPrefersNotToImitate
                      ? 'Pooling Failure: Low-Quality Imitates Cheaply'
                      : 'Signal Too Costly: High-Quality Refuses Warranty'}
                  </h4>
                  <p className="text-xs mt-1 text-slate-200">
                    {isSeparatingEquilibrium
                      ? 'Only the high-quality HK Phone brand offers the warranty; buyers update their belief to high quality and pay HK$6,000.'
                      : !lowPrefersNotToImitate
                      ? 'Warranty coverage W is too small to deter low-quality imitators. Because everyone offers it, the signal loses informational value.'
                      : 'Between high base defects and buyer moral hazard, the expected warranty claim cost exceeds the HK$3,500 price premium.'}
                  </p>
                </div>
              </div>

              {/* Two Incentive Compatibility Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-emerald-300">High-Type Incentive (<MathTex math="U_H" />)</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      highWantsToSignal ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'
                    }`}>
                      {highWantsToSignal ? 'Wants to Signal ✓' : 'Refuses Signal ✗'}
                    </span>
                  </div>
                  <div className="text-xs space-y-1 font-mono tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Profit WITH signal <MathTex math="U_H(s)" />:</span>
                      <span className="text-white font-bold">HK${uHighSignal.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Profit NO signal <MathTex math="U_H(n)" />:</span>
                      <span className="text-slate-200">HK${uHighNoSignal.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-slate-700 text-xs">
                      <span className="text-slate-300">Warranty Cost:</span>
                      <span className="text-amber-300">HK${signalCostHigh.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-rose-300">Low-Type Deterrence (<MathTex math="U_L" />)</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      lowPrefersNotToImitate ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'
                    }`}>
                      {lowPrefersNotToImitate ? 'Deterred ✓' : 'Mimics Signal ✗'}
                    </span>
                  </div>
                  <div className="text-xs space-y-1 font-mono tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Profit NO signal <MathTex math="U_L(n)" />:</span>
                      <span className="text-white font-bold">HK${uLowNoSignal.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Profit MIMIC <MathTex math="U_L(s)" />:</span>
                      <span className="text-slate-200">HK${uLowImitate.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-slate-700 text-xs">
                      <span className="text-slate-300">Imitation Warranty Cost:</span>
                      <span className="text-rose-300">HK${signalCostLow.toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 3: SCREENING WITH A CONTRACT MENU --- */}
      {activeTab === 'screening' && (
        <div className="mt-6 space-y-6">
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 text-sm text-slate-200 leading-relaxed">
            <span className="font-semibold text-indigo-300">Uninformed Party Moves First (Screening Menu, Slide 25):</span> A bank cannot observe whether a borrower is Safe (90% success) or Risky (50% success). It offers two contracts: <strong className="text-white">Contract A</strong> (lower interest, higher collateral) and <strong className="text-white">Contract B</strong> (higher interest, lower collateral).
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-4 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <FileSearch className="w-4 h-4 text-indigo-300" aria-hidden="true" />
                Design Loan Menu (Principal HK$100k)
              </h3>

              <div className="p-3 bg-slate-900/60 border border-cyan-500/30 rounded-lg space-y-3">
                <div className="text-xs font-bold text-cyan-300">Contract A (Target: Safe Borrowers)</div>
                <div>
                  <div className="flex justify-between text-xs text-slate-200 mb-1">
                    <label htmlFor="ais-interest-a">Interest Rate (<MathTex math="r_A" />):</label>
                    <span className="font-mono font-bold text-cyan-300">{interestA}%</span>
                  </div>
                  <input
                    id="ais-interest-a"
                    type="range"
                    min="2"
                    max="30"
                    step="1"
                    value={interestA}
                    onChange={(e) => setInterestA(Number(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-200 mb-1">
                    <label htmlFor="ais-collateral-a">Collateral Requirement (<MathTex math="C_A" />):</label>
                    <span className="font-mono font-bold text-cyan-300">HK${collateralA}k</span>
                  </div>
                  <input
                    id="ais-collateral-a"
                    type="range"
                    min="20"
                    max="150"
                    step="5"
                    value={collateralA}
                    onChange={(e) => setCollateralA(Number(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-900/60 border border-amber-500/30 rounded-lg space-y-3">
                <div className="text-xs font-bold text-amber-300">Contract B (Target: Risky Borrowers)</div>
                <div>
                  <div className="flex justify-between text-xs text-slate-200 mb-1">
                    <label htmlFor="ais-interest-b">Interest Rate (<MathTex math="r_B" />):</label>
                    <span className="font-mono font-bold text-amber-300">{interestB}%</span>
                  </div>
                  <input
                    id="ais-interest-b"
                    type="range"
                    min="10"
                    max="60"
                    step="1"
                    value={interestB}
                    onChange={(e) => setInterestB(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-200 mb-1">
                    <label htmlFor="ais-collateral-b">Collateral Requirement (<MathTex math="C_B" />):</label>
                    <span className="font-mono font-bold text-amber-300">HK${collateralB}k</span>
                  </div>
                  <input
                    id="ais-collateral-b"
                    type="range"
                    min="0"
                    max="60"
                    step="5"
                    value={collateralB}
                    onChange={(e) => setCollateralB(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                  <label htmlFor="ais-wealth-cap">Borrower Asset / Wealth Cap:</label>
                  <span className="font-mono text-purple-300 font-bold">HK${borrowerWealthCap}k</span>
                </div>
                <input
                  id="ais-wealth-cap"
                  type="range"
                  min="30"
                  max="150"
                  step="10"
                  value={borrowerWealthCap}
                  onChange={(e) => setBorrowerWealthCap(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
                <p className="text-xs text-slate-300 mt-1">
                  Tests unintended consequence: good borrowers may be asset-poor!
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {/* Self-Selection Diagnosis */}
              <div
                role="status"
                aria-live="polite"
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  screeningSuccess
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100'
                    : wealthExcludesSafe
                    ? 'bg-amber-950/40 border-amber-500/50 text-amber-100'
                    : 'bg-rose-950/40 border-rose-500/50 text-rose-100'
                }`}
              >
                {screeningSuccess ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <h4 className="font-bold text-sm">
                    {screeningSuccess
                      ? 'Menu Successfully Screens Types (Self-Selection Verified)'
                      : wealthExcludesSafe
                      ? 'Unintended Consequence: Safe Asset-Poor Borrowers Excluded!'
                      : 'Screening Fails: Borrowers Do Not Self-Select as Intended'}
                  </h4>
                  <p className="text-xs mt-1 text-slate-100">
                    {screeningSuccess
                      ? 'Safe borrowers prefer Contract A (high collateral is cheap when default probability is 10%), while Risky borrowers choose Contract B to avoid losing collateral on their 50% default chance.'
                      : wealthExcludesSafe
                      ? `Contract A requires HK$${collateralA}k collateral, exceeding the borrower wealth cap (HK$${borrowerWealthCap}k). Collateral confounds screening by locking out creditworthy startups!`
                      : 'Adjust interest spreads or collateral levels so that Safe strictly prefers A and Risky strictly prefers B.'}
                  </p>
                </div>
              </div>

              {/* Payoff Matrix Comparison */}
              <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5">
                <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">
                  Expected Borrower Net Utility (HK$k)
                </h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700 space-y-2">
                    <div className="font-bold text-cyan-300">Safe Borrower (<MathTex math="p_S = 90\%" />)</div>
                    <div className="flex justify-between font-mono tabular-nums">
                      <span><MathTex math="U_{\text{safe}}(A)" />:</span>
                      <strong className={safePicksA ? 'text-emerald-300' : 'text-slate-200'}>HK${uSafeA.toFixed(1)}k</strong>
                    </div>
                    <div className="flex justify-between font-mono tabular-nums">
                      <span><MathTex math="U_{\text{safe}}(B)" />:</span>
                      <strong className={!safePicksA ? 'text-amber-300' : 'text-slate-200'}>HK${uSafeB.toFixed(1)}k</strong>
                    </div>
                    <div className="pt-2 border-t border-slate-700 text-xs">
                      Choice: <strong className="text-white">{uSafeA >= uSafeB ? 'Selects Contract A' : 'Defects to Contract B'}</strong>
                    </div>
                  </div>

                  <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700 space-y-2">
                    <div className="font-bold text-amber-300">Risky Borrower (<MathTex math="p_R = 50\%" />)</div>
                    <div className="flex justify-between font-mono tabular-nums">
                      <span><MathTex math="U_{\text{risky}}(A)" />:</span>
                      <strong className={!riskyPicksB ? 'text-rose-300' : 'text-slate-200'}>HK${uRiskyA.toFixed(1)}k</strong>
                    </div>
                    <div className="flex justify-between font-mono tabular-nums">
                      <span><MathTex math="U_{\text{risky}}(B)" />:</span>
                      <strong className={riskyPicksB ? 'text-emerald-300' : 'text-slate-200'}>HK${uRiskyB.toFixed(1)}k</strong>
                    </div>
                    <div className="pt-2 border-t border-slate-700 text-xs">
                      Choice: <strong className="text-white">{uRiskyB >= uRiskyA ? 'Selects Contract B' : 'Mimics Contract A'}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 4: MORAL HAZARD & INFORMATION CANVAS --- */}
      {activeTab === 'moral_hazard' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Monitor Inputs vs Reward Outputs Simulator */}
            <div className="lg:col-span-6 space-y-4 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-300" aria-hidden="true" />
                  Moral Hazard: Monitor vs. Output Pay
                </h3>
                <div
                  role="tablist"
                  aria-label="Moral hazard incentive approach"
                  className="flex bg-slate-900 p-1 rounded-lg border border-slate-700 text-xs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mhApproach === 'output'}
                    onClick={() => setMhApproach('output')}
                    className={`px-2.5 py-1 rounded transition-colors ${mhApproach === 'output' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300 hover:text-white'}`}
                  >
                    Output Pay
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mhApproach === 'monitor'}
                    onClick={() => setMhApproach('monitor')}
                    className={`px-2.5 py-1 rounded transition-colors ${mhApproach === 'monitor' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300 hover:text-white'}`}
                  >
                    Direct Monitor
                  </button>
                </div>
              </div>

              {mhApproach === 'output' ? (
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs text-slate-200 mb-1">
                      <label htmlFor="ais-commission-rate">Commission / Incentive Intensity (<MathTex math="\beta" />):</label>
                      <span className="font-mono text-indigo-300 font-bold">{outputCommissionRate}%</span>
                    </div>
                    <input
                      id="ais-commission-rate"
                      type="range"
                      min="0"
                      max="90"
                      step="5"
                      value={outputCommissionRate}
                      onChange={(e) => setOutputCommissionRate(Number(e.target.value))}
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-200 mb-1">
                      <label htmlFor="ais-noise-variance">Output Noise / Uncertainty (<MathTex math="\sigma^2" />):</label>
                      <span className="font-mono text-amber-300 font-bold">{noiseVariance}</span>
                    </div>
                    <input
                      id="ais-noise-variance"
                      type="range"
                      min="5"
                      max="80"
                      step="5"
                      value={noiseVariance}
                      onChange={(e) => setNoiseVariance(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-200 mb-1">
                      <label htmlFor="ais-gaming-risk">Metric Gaming / Multitasking Distortion:</label>
                      <span className="font-mono text-rose-300 font-bold">{gamingRisk}</span>
                    </div>
                    <input
                      id="ais-gaming-risk"
                      type="range"
                      min="0"
                      max="60"
                      step="5"
                      value={gamingRisk}
                      onChange={(e) => setGamingRisk(Number(e.target.value))}
                      className="w-full accent-rose-500 cursor-pointer"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs text-slate-200 mb-1">
                      <label htmlFor="ais-monitoring-cost">Direct Audit / Monitoring Cost (<MathTex math="M" />):</label>
                      <span className="font-mono text-cyan-300 font-bold">${monitoringCost}k</span>
                    </div>
                    <input
                      id="ais-monitoring-cost"
                      type="range"
                      min="5"
                      max="65"
                      step="5"
                      value={monitoringCost}
                      onChange={(e) => setMonitoringCost(Number(e.target.value))}
                      className="w-full accent-cyan-500 cursor-pointer"
                    />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Monitoring inputs (attendance tracking, direct supervision, IT audits) eliminates risk-bearing and gaming, but suffers when direct observation costs exceed output noise costs.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-900/80 border border-slate-700 rounded-lg">
                  <div className="text-xs text-slate-300">Output-Pay Net Surplus</div>
                  <div className="text-xl font-bold font-mono tabular-nums text-indigo-300 mt-0.5">
                    ${netSurplusOutput.toFixed(1)}k
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    Risk &amp; Gaming Drag: -${(riskPremiumCost + metricGamingLoss).toFixed(1)}k
                  </div>
                </div>
                <div className="p-3 bg-slate-900/80 border border-slate-700 rounded-lg">
                  <div className="text-xs text-slate-300">Direct Monitoring Surplus</div>
                  <div className="text-xl font-bold font-mono tabular-nums text-cyan-300 mt-0.5">
                    ${netSurplusMonitor.toFixed(1)}k
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    Audit Cost: -${monitoringCost}k
                  </div>
                </div>
              </div>
              <div role="status" aria-live="polite" className="text-xs font-semibold text-emerald-300">
                Recommended Policy: {netSurplusOutput >= netSurplusMonitor ? 'Reward Output with Calibrated Bonus' : 'Invest in Direct Input Monitoring'}
              </div>
            </div>

            {/* Interactive 6-Step Information-Problem Canvas */}
            <div className="lg:col-span-6 space-y-4 bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                Practical Information-Problem Canvas (Slide 17)
              </h3>

              <div role="tablist" aria-label="Information problem timing" className="flex gap-2 text-xs">
                <button
                  type="button"
                  role="tab"
                  aria-selected={canvasTiming === 'before'}
                  onClick={() => setCanvasTiming('before')}
                  className={`flex-1 py-2 rounded-lg border font-semibold transition-colors ${
                    canvasTiming === 'before'
                      ? 'bg-indigo-600/30 border-indigo-400 text-indigo-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                  }`}
                >
                  Hidden Type (Before Contract)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={canvasTiming === 'after'}
                  onClick={() => setCanvasTiming('after')}
                  className={`flex-1 py-2 rounded-lg border font-semibold transition-colors ${
                    canvasTiming === 'after'
                      ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                  }`}
                >
                  Hidden Action (After Contract)
                </button>
              </div>

              {canvasTiming === 'before' ? (
                <div className="space-y-2.5 text-xs text-slate-200">
                  <div className="p-3 bg-slate-900/70 rounded-lg border border-slate-700">
                    <strong className="text-indigo-300 block">1. Diagnosis: Adverse Selection (Ex-Ante)</strong>
                    One side knows quality, risk, or reliability before agreement. Pooled pricing drives good types out of the market (Lemons problem).
                  </div>
                  <div className="p-3 bg-slate-900/70 rounded-lg border border-slate-700">
                    <strong className="text-indigo-300 block">2. Remedy: Signalling, Screening, or Certification</strong>
                    Informed party uses warranties/collateral (Signal); uninformed party designs menus (Screening) or mandates third-party audits.
                  </div>
                  <div className="p-3 bg-rose-950/30 rounded-lg border border-rose-500/40 text-rose-200">
                    <strong className="text-rose-300 block">3. Check Unintended Consequence:</strong>
                    Generous warranties can induce buyer carelessness (Moral Hazard); heavy collateral locks out good asset-poor borrowers!
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 text-xs text-slate-200">
                  <div className="p-3 bg-slate-900/70 rounded-lg border border-slate-700">
                    <strong className="text-emerald-300 block">1. Diagnosis: Moral Hazard (Ex-Post)</strong>
                    After signing, effort or risk-taking is unobservable. Parties take hidden shortcuts or excessive risk at the principal&apos;s expense.
                  </div>
                  <div className="p-3 bg-slate-900/70 rounded-lg border border-slate-700">
                    <strong className="text-emerald-300 block">2. Remedy: Monitor Inputs or Reward Outputs</strong>
                    Deploy direct audits/supervision or tie compensation to observable performance KPIs, deductibles, and risk-sharing co-pays.
                  </div>
                  <div className="p-3 bg-rose-950/30 rounded-lg border border-rose-500/40 text-rose-200">
                    <strong className="text-rose-300 block">3. Check Unintended Consequence:</strong>
                    Noisy output pay imposes excessive risk on risk-averse agents; rigid KPI bonuses cause metric gaming or neglect of unmeasured quality!
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
