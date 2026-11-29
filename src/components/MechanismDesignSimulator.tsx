import React, { useState, useMemo } from "react";
import { MathTex } from "./MathTex";
import {
  MyersonReserveCurveChart,
  GspSlotCascadeChart,
} from "./InteractiveLabCharts";

interface MechanismDesignSimulatorProps {
  initialTab?: "cartels" | "reserves" | "gsp" | "winnersCurse";
}

export const MechanismDesignSimulator: React.FC<MechanismDesignSimulatorProps> = ({
  initialTab = "cartels"
}) => {
  const [activeTab, setActiveTab] = useState<"cartels" | "reserves" | "gsp" | "winnersCurse">(initialTab);

  // -------------------------------------------------------------
  // TAB 1: CARTEL STABILITY & COLLUSION DYNAMICS
  // -------------------------------------------------------------
  const [cartelAssetValue, setCartelAssetValue] = useState<number>(50); // $50M value
  const [cartelAgreedBid, setCartelAgreedBid] = useState<number>(10); // Agree to bid $10M
  const [cartelMembersCount, setCartelMembersCount] = useState<number>(3);
  const [defectorBidOffset, setDefectorBidOffset] = useState<number>(0.5); // Defect by +$0.5M

  const defectorBid = cartelAgreedBid + defectorBidOffset;
  const cartelProfitPerMember = (cartelAssetValue - cartelAgreedBid) / cartelMembersCount;
  const defectorStealProfit = cartelAssetValue - defectorBid;

  // -------------------------------------------------------------
  // TAB 2: OPTIMAL RESERVE PRICE OPTIMIZER
  // -------------------------------------------------------------
  const [sellerCost, setSellerCost] = useState<number>(10);
  const [buyerMaxVal, setBuyerMaxVal] = useState<number>(100);
  const [reserveNumBidders, setReserveNumBidders] = useState<number>(2);
  const [selectedReservePrice, setSelectedReservePrice] = useState<number>(55);

  const theoreticalOptimalReserve = useMemo(() => {
    return (buyerMaxVal + sellerCost) / 2;
  }, [buyerMaxVal, sellerCost]);

  const reserveCurveData = useMemo(() => {
    const points: {
      r: number;
      probSale: number;
      expectedRevenue: number;
    }[] = [];

    const step = buyerMaxVal / 25;
    for (let r = 0; r <= buyerMaxVal; r += step) {
      const probFail = Math.pow(Math.min(1, r / buyerMaxVal), reserveNumBidders);
      const probSale = Math.max(0, 1 - probFail);

      const fraction = r / buyerMaxVal;
      const expRev =
        reserveNumBidders === 1
          ? r * (1 - fraction) + sellerCost * fraction
          : (r * (1 - Math.pow(fraction, reserveNumBidders))) * 0.85 +
            (buyerMaxVal * ((reserveNumBidders - 1) / (reserveNumBidders + 1)) * (1 - fraction));

      points.push({
        r: Math.round(r * 10) / 10,
        probSale: Math.round(probSale * 1000) / 10,
        expectedRevenue: Math.max(0, Math.round(expRev * 10) / 10)
      });
    }
    return points;
  }, [buyerMaxVal, sellerCost, reserveNumBidders]);

  const currentReserveStats = useMemo(() => {
    const r = selectedReservePrice;
    const fraction = Math.min(1, r / buyerMaxVal);
    const probFail = Math.pow(fraction, reserveNumBidders);
    const probSale = Math.max(0, (1 - probFail) * 100);
    const expRev =
      reserveNumBidders === 1
        ? r * (1 - fraction)
        : (buyerMaxVal * ((reserveNumBidders - 1) / (reserveNumBidders + 1))) * (1 - Math.pow(fraction, reserveNumBidders) * 0.4) +
          r * Math.pow(fraction, reserveNumBidders - 1) * (1 - fraction);

    return {
      probSale: Math.round(probSale),
      expectedRevenue: Math.round(expRev * 10) / 10
    };
  }, [selectedReservePrice, buyerMaxVal, reserveNumBidders]);

  // -------------------------------------------------------------
  // TAB 3: GSP (GENERALIZED SECOND PRICE) POSITION AUCTIONS
  // -------------------------------------------------------------
  const [clickSlot1, setClickSlot1] = useState<number>(200);
  const [clickSlot2, setClickSlot2] = useState<number>(120);
  const [valFirmA] = useState<number>(10);
  const [valFirmB] = useState<number>(8);
  const [valFirmC] = useState<number>(4);

  // Advertiser A submitted bid
  const [bidFirmA, setBidFirmA] = useState<number>(10); // Can shade below $8 to steal Slot 2!
  const [bidFirmB] = useState<number>(8);
  const [bidFirmC] = useState<number>(4);

  const gspAllocation = useMemo(() => {
    const bidders = [
      { name: "Firm A", val: valFirmA, bid: bidFirmA, color: "text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-900/60" },
      { name: "Firm B", val: valFirmB, bid: bidFirmB, color: "text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60" },
      { name: "Firm C", val: valFirmC, bid: bidFirmC, color: "text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60" }
    ];

    const sorted = [...bidders].sort((a, b) => b.bid - a.bid);

    const slot1Winner = sorted[0];
    const slot1PricePerClick = sorted[1].bid;
    const slot1Surplus = clickSlot1 * (slot1Winner.val - slot1PricePerClick);

    const slot2Winner = sorted[1];
    const slot2PricePerClick = sorted[2].bid;
    const slot2Surplus = clickSlot2 * (slot2Winner.val - slot2PricePerClick);

    const slot3Loser = sorted[2];

    return {
      slot1: { winner: slot1Winner, price: slot1PricePerClick, clicks: clickSlot1, surplus: slot1Surplus },
      slot2: { winner: slot2Winner, price: slot2PricePerClick, clicks: clickSlot2, surplus: slot2Surplus },
      loser: slot3Loser
    };
  }, [valFirmA, bidFirmA, valFirmB, bidFirmB, valFirmC, bidFirmC, clickSlot1, clickSlot2]);

  // -------------------------------------------------------------
  // TAB 4: WINNER'S CURSE IN OPEN VS SEALED AUCTIONS
  // -------------------------------------------------------------
  const [commonAssetTrueVal, setCommonAssetTrueVal] = useState<number>(100);
  const [estimationNoise, setEstimationNoise] = useState<number>(30);
  const [commonNumBidders, setCommonNumBidders] = useState<number>(4);
  const [wcRound, setWcRound] = useState<number>(1);

  const simulatedSignals = useMemo(() => {
    const res: { id: number; name: string; signal: number; error: number }[] = [];
    const baseErrors = [-24, -8, 12, 28, 5, -18, 19, -12];
    for (let i = 0; i < commonNumBidders; i++) {
      const err = Math.round((baseErrors[(i + wcRound * 2) % baseErrors.length] / 30) * estimationNoise);
      res.push({
        id: i + 1,
        name: `Bidder ${i + 1}`,
        signal: commonAssetTrueVal + err,
        error: err
      });
    }
    return res;
  }, [commonAssetTrueVal, estimationNoise, commonNumBidders, wcRound]);

  const sortedSignals = useMemo(() => {
    return [...simulatedSignals].sort((a, b) => b.signal - a.signal);
  }, [simulatedSignals]);

  const highestBidder = sortedSignals[0];

  const naiveSealedPayoff = commonAssetTrueVal - highestBidder.signal;

  const rationalBid = highestBidder.signal - (2 * estimationNoise * (commonNumBidders - 1)) / (commonNumBidders + 1);
  const rationalPayoff = commonAssetTrueVal - Math.max(0, rationalBid);

  return (
    <div className="bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 sm:p-7 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/90 dark:border-slate-800 pb-5">
        <div>
          <div className="text-xs font-medium text-blue-800 dark:text-blue-400">
            Class 9 Interactive Lab · Mechanism Design
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-950 dark:text-slate-50 mt-1 tracking-tight">
            Smart Auction Design: Collusion, Reserve Prices &amp; Ad Auctions
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 mt-1">
            Explore how smart mechanism rules prevent buyer cartels, cure the Winner&apos;s Curse, and optimize monetization.
          </p>
        </div>

        {/* Tab Selector */}
        <div
          role="tablist"
          aria-label="Mechanism design topics"
          className="flex flex-wrap items-center gap-1 bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 p-1 rounded-lg text-xs font-medium self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "cartels"}
            onClick={() => setActiveTab("cartels")}
            className={`px-3 py-1.5 min-h-[34px] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
              activeTab === "cartels"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border-stone-200/90 dark:border-slate-700 font-semibold"
                : "border-transparent text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100"
            }`}
          >
            Cartels &amp; Collusion
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "reserves"}
            onClick={() => setActiveTab("reserves")}
            className={`px-3 py-1.5 min-h-[34px] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
              activeTab === "reserves"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border-stone-200/90 dark:border-slate-700 font-semibold"
                : "border-transparent text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100"
            }`}
          >
            Optimal Reserve (<MathTex math="r^*" />)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "gsp"}
            onClick={() => setActiveTab("gsp")}
            className={`px-3 py-1.5 min-h-[34px] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
              activeTab === "gsp"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border-stone-200/90 dark:border-slate-700 font-semibold"
                : "border-transparent text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100"
            }`}
          >
            GSP Search Ads
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "winnersCurse"}
            onClick={() => setActiveTab("winnersCurse")}
            className={`px-3 py-1.5 min-h-[34px] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
              activeTab === "winnersCurse"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border-stone-200/90 dark:border-slate-700 font-semibold"
                : "border-transparent text-stone-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100"
            }`}
          >
            Winner&apos;s Curse Remedy
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* TAB 1: CARTEL STABILITY & COLLUSION DYNAMICS */}
      {/* ========================================================= */}
      {activeTab === "cartels" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-amber-950 dark:text-amber-100 space-y-1.5">
            <div className="font-serif font-bold text-sm text-amber-950 dark:text-amber-100">
              The Cartel Dilemma: Why Sealed Bids Destroy Bidding Rings While Open Bids Protect Them
            </div>
            <p className="leading-relaxed">
              When competitors secretly coordinate to suppress auction prices (e.g., government tenders or art auctions),
              the mechanism format dictates whether the cartel survives or explodes. In an <strong>Open Ascending (English)</strong> auction,
              any cheating is visible instantly, triggering instant retaliation. In a <strong>First-Price Sealed Bid (FPSB)</strong> auction,
              bids are confidential until opened—giving every member an irresistible temptation to secretly cheat and steal the entire contract!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Controls */}
            <div className="lg:col-span-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-4 text-xs">
              <div className="font-serif font-bold text-slate-950 dark:text-slate-50 text-sm border-b border-stone-200/90 dark:border-slate-800 pb-2">
                Cartel Coordination Parameters
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-asset-val">Asset / Contract True Value:</label>
                  <span className="font-mono font-bold tabular-nums text-blue-800 dark:text-blue-400">${cartelAssetValue}M</span>
                </div>
                <input
                  id="md-asset-val"
                  type="range"
                  min="20"
                  max="100"
                  step="5"
                  value={cartelAssetValue}
                  onChange={(e) => setCartelAssetValue(Number(e.target.value))}
                  className="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-agreed-bid">Cartel Agreed Winning Bid:</label>
                  <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">${cartelAgreedBid}M</span>
                </div>
                <input
                  id="md-agreed-bid"
                  type="range"
                  min="5"
                  max={cartelAssetValue - 10}
                  step="1"
                  value={cartelAgreedBid}
                  onChange={(e) => setCartelAgreedBid(Number(e.target.value))}
                  className="w-full accent-emerald-700 dark:accent-emerald-500 cursor-pointer"
                />
                <span className="text-xs text-stone-600 dark:text-slate-400">Target price designated cartel winner will bid.</span>
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-cartel-members">Number of Cartel Members:</label>
                  <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{cartelMembersCount} Firms</span>
                </div>
                <input
                  id="md-cartel-members"
                  type="range"
                  min="2"
                  max="6"
                  step="1"
                  value={cartelMembersCount}
                  onChange={(e) => setCartelMembersCount(Number(e.target.value))}
                  className="w-full accent-slate-700 dark:accent-slate-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-defector-offset">Secret Defection Overbid:</label>
                  <span className="font-mono font-bold tabular-nums text-rose-700 dark:text-rose-400">+${defectorBidOffset}M (Total: ${defectorBid}M)</span>
                </div>
                <input
                  id="md-defector-offset"
                  type="range"
                  min="0.1"
                  max="5"
                  step="0.1"
                  value={defectorBidOffset}
                  onChange={(e) => setDefectorBidOffset(Number(e.target.value))}
                  className="w-full accent-rose-700 dark:accent-rose-500 cursor-pointer"
                />
                <span className="text-xs text-stone-600 dark:text-slate-400">How much a rogue cartel member secretly adds to steal the win.</span>
              </div>

              <div className="p-3.5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg space-y-1.5" aria-live="polite">
                <div className="font-semibold text-slate-900 dark:text-slate-100">Internal Cartel Accounting</div>
                <div className="flex justify-between text-stone-700 dark:text-slate-300">
                  <span>Total Illicit Cartel Surplus:</span>
                  <span className="font-mono font-bold tabular-nums text-slate-950 dark:text-slate-50">${(cartelAssetValue - cartelAgreedBid).toFixed(1)}M</span>
                </div>
                <div className="flex justify-between text-stone-700 dark:text-slate-300">
                  <span>Each Member&apos;s Share:</span>
                  <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">${cartelProfitPerMember.toFixed(2)}M</span>
                </div>
                <div className="flex justify-between text-stone-700 dark:text-slate-300 border-t border-stone-200/80 dark:border-slate-800 pt-1.5">
                  <span className="text-rose-700 dark:text-rose-400 font-medium">Defector&apos;s Solo Loot:</span>
                  <span className="font-mono font-bold tabular-nums text-rose-700 dark:text-rose-400">${defectorStealProfit.toFixed(2)}M</span>
                </div>
              </div>
            </div>

            {/* Right Comparison: Open vs Sealed */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4" aria-live="polite">
              {/* Format A: Open English Auction */}
              <div className="border border-rose-200 dark:border-rose-900/60 bg-rose-50/45 dark:bg-rose-950/25 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-semibold text-rose-800 dark:text-rose-300">
                    Format A · Open English Auction
                  </div>
                  <h3 className="font-serif font-bold text-slate-950 dark:text-slate-50 text-base mt-1">
                    Cartel Is Highly Stable
                  </h3>
                  <p className="text-xs text-stone-700 dark:text-slate-300 mt-2 leading-relaxed">
                    All bids and bidder identities are observed continuously in real time.
                  </p>

                  <div className="mt-4 p-3 bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/60 rounded-lg text-xs space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">What happens if Firm B cheats?</div>
                    <p className="text-stone-700 dark:text-slate-300">
                      Firm B raises the bid to <strong className="font-mono tabular-nums">${defectorBid}M</strong>. Designated winner Firm A sees this immediately on the board!
                    </p>
                    <div className="p-2.5 bg-rose-50 dark:bg-rose-950/45 border border-rose-200/80 dark:border-rose-900/50 text-rose-950 dark:text-rose-100 rounded font-medium text-xs">
                      Instant Retaliation: Firm A counter-bids up to ${cartelAssetValue}M, completely wiping out Firm B&apos;s profit ($0).
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800/80 rounded-lg text-center">
                  <div className="text-xs text-stone-600 dark:text-slate-400 font-medium">Defector Net Payoff</div>
                  <div className="text-2xl font-mono font-bold tabular-nums text-rose-700 dark:text-rose-400 mt-0.5">$0.00M</div>
                  <div className="text-xs text-rose-800 dark:text-rose-300 font-medium mt-0.5">
                    Cheating does not pay <MathTex math="\implies" /> Cartel survives
                  </div>
                </div>
              </div>

              {/* Format B: Sealed-Bid (FPSB) */}
              <div className="border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/45 dark:bg-emerald-950/25 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    Format B · Sealed-Bid First-Price (FPSB)
                  </div>
                  <h3 className="font-serif font-bold text-slate-950 dark:text-slate-50 text-base mt-1">
                    Cartel Collapses
                  </h3>
                  <p className="text-xs text-stone-700 dark:text-slate-300 mt-2 leading-relaxed">
                    All bids are submitted in confidential sealed envelopes and opened simultaneously.
                  </p>

                  <div className="mt-4 p-3 bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-emerald-900/60 rounded-lg text-xs space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">What happens if Firm B cheats?</div>
                    <p className="text-stone-700 dark:text-slate-300">
                      Firm B secretly slips in <strong className="font-mono tabular-nums">${defectorBid}M</strong>. Firm A submits the agreed ${cartelAgreedBid}M.
                    </p>
                    <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/45 border border-emerald-200/80 dark:border-emerald-900/50 text-emerald-950 dark:text-emerald-100 rounded font-medium text-xs">
                      Irreversible Win: Envelopes open—Firm B wins the contract! Firm A cannot change its bid retroactively.
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/80 rounded-lg text-center">
                  <div className="text-xs text-stone-600 dark:text-slate-400 font-medium">Defector Net Payoff</div>
                  <div className="text-2xl font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400 mt-0.5">${defectorStealProfit.toFixed(2)}M</div>
                  <div className="text-xs text-emerald-800 dark:text-emerald-300 font-medium mt-0.5">
                    Steals ${(defectorStealProfit - cartelProfitPerMember).toFixed(2)}M extra <MathTex math="\implies" /> Ring implodes
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Policy Recommendation */}
          <div className="p-4 sm:p-5 bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 rounded-xl text-xs space-y-1.5">
            <div className="font-serif font-bold text-sm text-emerald-800 dark:text-emerald-400">
              Executive Procurement Rule of Thumb
            </div>
            <p className="text-stone-700 dark:text-slate-300 leading-relaxed">
              If you suspect that contractors or suppliers are meeting in back rooms to rig bids, <strong className="text-slate-950 dark:text-slate-50">never use an open ascending auction</strong>.
              Switch immediately to a <strong className="text-slate-950 dark:text-slate-50">confidential sealed-bid format</strong> with strict anti-communication rules. The fear that partners will secretly betray the cartel destroys the collusive equilibrium from within.
            </p>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 2: OPTIMAL RESERVE PRICE OPTIMIZER */}
      {/* ========================================================= */}
      {activeTab === "reserves" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-blue-950 dark:text-blue-100 space-y-1.5">
            <div className="font-serif font-bold text-sm text-blue-950 dark:text-blue-100">
              The Reserve Price Balancing Act: Probability of Sale vs. Price Extraction
            </div>
            <p className="leading-relaxed">
              A seller does not have to accept whatever pittance bidders offer. By setting a minimum reserve price (<MathTex math="r" />),
              the seller forces high-valuation bidders to pay at least <MathTex math="r" />. But setting <MathTex math="r" /> too high risks leaving the asset unsold!
              For risk-neutral buyers with valuations uniformly distributed on <MathTex math="[0, V_{\max}]" /> and seller cost <MathTex math="v_0" />, Myerson proved that the optimal reserve price is strictly:{" "}
              <strong className="text-blue-900 dark:text-blue-200"><MathTex math="r^* = (V_{\max} + v_0) / 2" /></strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Parameters */}
            <div className="lg:col-span-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-4 text-xs">
              <div className="font-serif font-bold text-slate-950 dark:text-slate-50 text-sm border-b border-stone-200/90 dark:border-slate-800 pb-2">
                Market &amp; Seller Parameters
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-seller-cost">
                    Seller Valuation / Cost (<MathTex math="v_0" />):
                  </label>
                  <span className="font-mono font-bold tabular-nums text-slate-950 dark:text-slate-50">${sellerCost}k</span>
                </div>
                <input
                  id="md-seller-cost"
                  type="range"
                  min="0"
                  max="40"
                  step="5"
                  value={sellerCost}
                  onChange={(e) => setSellerCost(Number(e.target.value))}
                  className="w-full accent-slate-700 dark:accent-slate-400 cursor-pointer"
                />
                <span className="text-xs text-stone-600 dark:text-slate-400">Value of keeping the asset if unsold.</span>
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-buyer-max">
                    Maximum Buyer Valuation (<MathTex math="V_{\max}" />):
                  </label>
                  <span className="font-mono font-bold tabular-nums text-blue-800 dark:text-blue-400">${buyerMaxVal}k</span>
                </div>
                <input
                  id="md-buyer-max"
                  type="range"
                  min="60"
                  max="200"
                  step="10"
                  value={buyerMaxVal}
                  onChange={(e) => setBuyerMaxVal(Number(e.target.value))}
                  className="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-reserve-bidders">
                    Number of Independent Bidders (<MathTex math="n" />):
                  </label>
                  <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{reserveNumBidders} Bidders</span>
                </div>
                <input
                  id="md-reserve-bidders"
                  type="range"
                  min="1"
                  max="6"
                  step="1"
                  value={reserveNumBidders}
                  onChange={(e) => setReserveNumBidders(Number(e.target.value))}
                  className="w-full accent-slate-700 dark:accent-slate-400 cursor-pointer"
                />
              </div>

              <div className="pt-2 border-t border-stone-200/90 dark:border-slate-800">
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-selected-reserve">
                    Tested Reserve Price (<MathTex math="r" />):
                  </label>
                  <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">${selectedReservePrice}k</span>
                </div>
                <input
                  id="md-selected-reserve"
                  type="range"
                  min="0"
                  max={buyerMaxVal}
                  step="1"
                  value={selectedReservePrice}
                  onChange={(e) => setSelectedReservePrice(Number(e.target.value))}
                  className="w-full accent-emerald-700 dark:accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Myerson Optimal Result Card */}
              <div className="p-3.5 bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/60 rounded-lg space-y-1">
                <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  Myerson Optimal Reserve Price (<MathTex math="r^*" />)
                </div>
                <div className="text-xl font-mono font-bold tabular-nums text-emerald-800 dark:text-emerald-300">${theoreticalOptimalReserve}k</div>
                <p className="text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
                  Notice that <MathTex math="r^*" /> depends <em>only</em> on <MathTex math="V_{\max}" /> and <MathTex math="v_0" />; it is completely independent of the number of bidders <MathTex math="n" />!
                </p>
              </div>
            </div>

            {/* Right Visualization & Trade-off */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs" aria-live="polite">
                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-1">
                  <div className="text-stone-600 dark:text-slate-400 font-medium">Probability of Successful Sale</div>
                  <div className="text-2xl font-mono font-bold tabular-nums text-blue-800 dark:text-blue-400">{currentReserveStats.probSale}%</div>
                  <div className="text-xs text-stone-600 dark:text-slate-400 tabular-nums">Risk of leaving item unsold: {100 - currentReserveStats.probSale}%</div>
                </div>

                <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-1">
                  <div className="text-stone-600 dark:text-slate-400 font-medium">Expected Seller Revenue</div>
                  <div className="text-2xl font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">${currentReserveStats.expectedRevenue}k</div>
                  <div className="text-xs text-stone-600 dark:text-slate-400">
                    {selectedReservePrice === theoreticalOptimalReserve
                      ? "At theoretical optimum"
                      : Math.abs(selectedReservePrice - theoreticalOptimalReserve) <= 5
                      ? "Near optimum"
                      : selectedReservePrice < theoreticalOptimalReserve
                      ? "Leaving money on table"
                      : "Unsold risk too high"}
                  </div>
                </div>
              </div>

              {/* Smooth Myerson Expected Seller Revenue Curve */}
              <MyersonReserveCurveChart
                curveData={reserveCurveData.map((d) => ({
                  r: d.r,
                  expectedRevenue: d.expectedRevenue,
                  saleProbability: d.probSale,
                }))}
                selectedReservePrice={selectedReservePrice}
                optimalReserve={theoreticalOptimalReserve}
                buyerMaxVal={buyerMaxVal}
              />

              {/* Revenue vs Reserve Curve Mini-Bar Graph */}
              <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-3">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex flex-wrap justify-between items-center gap-2">
                  <span className="font-serif text-sm font-bold">
                    Seller Expected Revenue Curve vs. Reserve Price (<MathTex math="r" />)
                  </span>
                  <span className="text-xs font-normal text-stone-600 dark:text-slate-400">
                    Green peak = <MathTex math="r^*" /> (${theoreticalOptimalReserve}k)
                  </span>
                </div>

                <div
                  className="flex items-end gap-1 h-36 pt-4 px-1 border-b border-stone-300 dark:border-slate-700"
                  role="group"
                  aria-label="Interactive expected seller revenue curve across reserve prices"
                >
                  {reserveCurveData.map((pt, idx) => {
                    const isOptimal = Math.abs(pt.r - theoreticalOptimalReserve) <= 2;
                    const isSelected = Math.abs(pt.r - selectedReservePrice) <= 2;
                    const maxRev = Math.max(...reserveCurveData.map(d => d.expectedRevenue), 1);
                    const heightPct = Math.max(8, (pt.expectedRevenue / maxRev) * 100);

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedReservePrice(pt.r)}
                        aria-label={`Set reserve price to $${pt.r}k (expected revenue $${pt.expectedRevenue}k, sale probability ${pt.probSale}%)`}
                        aria-pressed={isSelected}
                        className="flex-1 h-full flex flex-col justify-end items-center group relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-t"
                      >
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t transition-all ${
                            isSelected
                              ? "bg-blue-700 dark:bg-blue-500 ring-2 ring-blue-400"
                              : isOptimal
                              ? "bg-emerald-600 dark:bg-emerald-500"
                              : "bg-stone-300 dark:bg-slate-700 group-hover:bg-stone-400 dark:group-hover:bg-slate-600"
                          }`}
                        ></div>
                        {/* Tooltip on hover/focus */}
                        <div className="hidden group-hover:block group-focus-visible:block absolute bottom-full mb-1 z-10 bg-slate-900 dark:bg-slate-800 text-white text-xs font-mono tabular-nums px-2 py-1 rounded border border-slate-700 whitespace-nowrap pointer-events-none">
                          r = ${pt.r}k · Rev = ${pt.expectedRevenue}k · Sale = {pt.probSale}%
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-between text-xs text-stone-600 dark:text-slate-400 font-medium pt-1">
                  <span>
                    <MathTex math="r = \$0\text{k}" /> (No Reserve)
                  </span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                    <MathTex math={`r^* = \\$${theoreticalOptimalReserve}\\text{k}`} />
                  </span>
                  <span>
                    <MathTex math={`r = \\$${buyerMaxVal}\\text{k}`} /> (Max)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 3: GSP (GENERALIZED SECOND PRICE) POSITION AUCTIONS */}
      {/* ========================================================= */}
      {activeTab === "gsp" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-stone-700 dark:text-slate-300 space-y-1.5">
            <div className="font-serif font-bold text-sm text-slate-950 dark:text-slate-50">
              Google Search Ads: Why Truthful Bidding (<MathTex math="b = v" />) Breaks Down in GSP Position Auctions
            </div>
            <p className="leading-relaxed">
              In a single-item second-price auction, bidding your valuation (<MathTex math="b = v" />) is a weakly dominant strategy.
              However, in <strong className="text-slate-950 dark:text-slate-50">Generalized Second Price (GSP)</strong> multi-slot auctions, advertisers bid for tiered click volume.
              If the price gap between Slot 1 and Slot 2 is large, an advertiser can earn <strong className="text-slate-950 dark:text-slate-50">higher total profit by intentionally shading their bid to fall into Slot 2</strong>!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Slot & Val Controls */}
            <div className="lg:col-span-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-4 text-xs">
              <div className="font-serif font-bold text-slate-950 dark:text-slate-50 text-sm border-b border-stone-200/90 dark:border-slate-800 pb-2">
                Click Traffic &amp; Advertisers
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="gsp-slot1-clicks" className="font-medium text-stone-700 dark:text-slate-300 block mb-1">
                    Slot 1 Clicks/Hr:
                  </label>
                  <input
                    id="gsp-slot1-clicks"
                    type="number"
                    min="100"
                    max="500"
                    step="20"
                    value={clickSlot1}
                    onChange={(e) => setClickSlot1(Number(e.target.value))}
                    className="w-full bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-950 dark:text-slate-50 font-mono font-semibold tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="gsp-slot2-clicks" className="font-medium text-stone-700 dark:text-slate-300 block mb-1">
                    Slot 2 Clicks/Hr:
                  </label>
                  <input
                    id="gsp-slot2-clicks"
                    type="number"
                    min="50"
                    max={clickSlot1 - 10}
                    step="10"
                    value={clickSlot2}
                    onChange={(e) => setClickSlot2(Number(e.target.value))}
                    className="w-full bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-950 dark:text-slate-50 font-mono font-semibold tabular-nums"
                  />
                </div>
              </div>

              {/* Bids configuration */}
              <div className="space-y-3 pt-2 border-t border-stone-200/90 dark:border-slate-800">
                <div className="font-semibold text-slate-900 dark:text-slate-100">Advertiser Valuations &amp; Submitted Bids</div>

                <div className="p-3 bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 rounded-lg space-y-2.5">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <span className="font-semibold text-blue-950 dark:text-blue-100">Advertiser A (Val: ${valFirmA}/click)</span>
                    <button
                      type="button"
                      onClick={() => setBidFirmA(bidFirmA === 10 ? 7 : 10)}
                      className="px-2.5 py-1.5 min-h-[34px] text-xs font-semibold bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {bidFirmA === 10 ? "Shade Bid to $7 (Target Slot 2)" : "Reset to Truthful ($10)"}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor="gsp-bid-a" className="text-stone-700 dark:text-slate-300 font-medium">
                      Submitted Bid:
                    </label>
                    <input
                      id="gsp-bid-a"
                      type="range"
                      min="3"
                      max="12"
                      step="0.5"
                      value={bidFirmA}
                      onChange={(e) => setBidFirmA(Number(e.target.value))}
                      className="flex-1 accent-blue-700 dark:accent-blue-500 cursor-pointer"
                    />
                    <span className="font-mono font-bold tabular-nums text-blue-800 dark:text-blue-400 w-14 text-right">${bidFirmA}/clk</span>
                  </div>
                </div>

                <div className="p-2.5 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-lg flex items-center justify-between">
                  <span className="font-semibold text-emerald-950 dark:text-emerald-100">Advertiser B (Val: ${valFirmB}/clk)</span>
                  <span className="text-stone-700 dark:text-slate-300 font-medium">Bids: <strong className="font-mono tabular-nums">${bidFirmB}/click</strong></span>
                </div>

                <div className="p-2.5 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-lg flex items-center justify-between">
                  <span className="font-semibold text-amber-950 dark:text-amber-100">Advertiser C (Val: ${valFirmC}/clk)</span>
                  <span className="text-stone-700 dark:text-slate-300 font-medium">Bids: <strong className="font-mono tabular-nums">${bidFirmC}/click</strong></span>
                </div>
              </div>
            </div>

            {/* Allocation Results */}
            <div className="lg:col-span-7 space-y-4 text-xs" aria-live="polite">
              <div className="font-serif font-bold text-slate-950 dark:text-slate-50 text-sm">
                Current GSP Slot Allocation &amp; Payoff Breakdown
              </div>

              <GspSlotCascadeChart
                slots={[
                  {
                    name: gspAllocation.slot1.winner.name,
                    bid: gspAllocation.slot1.winner.bid,
                    val: gspAllocation.slot1.winner.val,
                    clicks: gspAllocation.slot1.clicks,
                    cpc: gspAllocation.slot1.price,
                    profit: gspAllocation.slot1.surplus,
                  },
                  {
                    name: gspAllocation.slot2.winner.name,
                    bid: gspAllocation.slot2.winner.bid,
                    val: gspAllocation.slot2.winner.val,
                    clicks: gspAllocation.slot2.clicks,
                    cpc: gspAllocation.slot2.price,
                    profit: gspAllocation.slot2.surplus,
                  },
                ]}
                maxClicks={Math.max(clickSlot1, clickSlot2, 1)}
              />

              {/* Slot 1 Result Card */}
              <div className="p-4 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-2.5">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900/60 text-blue-800 dark:text-blue-300 font-semibold rounded">Slot 1</span>
                    <span className="font-mono font-bold tabular-nums text-slate-950 dark:text-slate-50">{gspAllocation.slot1.clicks} clicks/hr</span>
                  </div>
                  <span className={`px-2 py-0.5 font-semibold rounded border ${gspAllocation.slot1.winner.color}`}>
                    Won by {gspAllocation.slot1.winner.name} (Bid: ${gspAllocation.slot1.winner.bid})
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-stone-700 dark:text-slate-300 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/70 dark:border-slate-800 p-2.5 rounded-lg">
                  <div>
                    Price Paid (GSP rule):{" "}
                    <strong className="font-mono tabular-nums text-slate-950 dark:text-slate-50">${gspAllocation.slot1.price}/click</strong>
                  </div>
                  <div>
                    Hourly Net Surplus:{" "}
                    <strong className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-bold">
                      ${gspAllocation.slot1.surplus}/hr
                    </strong>
                  </div>
                </div>
              </div>

              {/* Slot 2 Result Card */}
              <div className="p-4 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-2.5">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/60 text-emerald-800 dark:text-emerald-300 font-semibold rounded">Slot 2</span>
                    <span className="font-mono font-bold tabular-nums text-slate-950 dark:text-slate-50">{gspAllocation.slot2.clicks} clicks/hr</span>
                  </div>
                  <span className={`px-2 py-0.5 font-semibold rounded border ${gspAllocation.slot2.winner.color}`}>
                    Won by {gspAllocation.slot2.winner.name} (Bid: ${gspAllocation.slot2.winner.bid})
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-stone-700 dark:text-slate-300 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/70 dark:border-slate-800 p-2.5 rounded-lg">
                  <div>
                    Price Paid (GSP rule):{" "}
                    <strong className="font-mono tabular-nums text-slate-950 dark:text-slate-50">${gspAllocation.slot2.price}/click</strong>
                  </div>
                  <div>
                    Hourly Net Surplus:{" "}
                    <strong className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-bold">
                      ${gspAllocation.slot2.surplus}/hr
                    </strong>
                  </div>
                </div>
              </div>

              {/* Firm A Profit Comparison Banner */}
              <div className="p-4 bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-serif font-bold text-sm text-slate-950 dark:text-slate-50">
                    Firm A Strategic Surplus Analysis
                  </span>
                  <span className="font-mono tabular-nums text-stone-600 dark:text-slate-400">Valuation: $10/click</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-lg">
                    <div className="text-stone-600 dark:text-slate-400">If Bidding Truthfully ($10):</div>
                    <div className="text-sm font-mono font-bold tabular-nums text-slate-950 dark:text-slate-50 mt-0.5">Wins Slot 1: $400/hr</div>
                    <div className="text-xs text-stone-600 dark:text-slate-400 tabular-nums mt-0.5">200 clicks · ($10 − $8)</div>
                  </div>
                  <div className="p-3 bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/60 rounded-lg">
                    <div className="text-emerald-800 dark:text-emerald-300">If Shading Below B ($7):</div>
                    <div className="text-sm font-mono font-bold tabular-nums text-emerald-950 dark:text-emerald-100 mt-0.5">Wins Slot 2: $720/hr</div>
                    <div className="text-xs text-emerald-800 dark:text-emerald-300 tabular-nums mt-0.5">120 clicks · ($10 − $4)</div>
                  </div>
                </div>
                <div className="text-xs text-emerald-800 dark:text-emerald-300 font-medium leading-relaxed">
                  Takeaway: By intentionally underbidding to concede Slot 1, Firm A nearly doubles its profit ($720 vs. $400). Truthful bidding is not dominant.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 4: WINNER'S CURSE IN OPEN VS SEALED */}
      {/* ========================================================= */}
      {activeTab === "winnersCurse" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-rose-950 dark:text-rose-100 space-y-1.5">
            <div className="font-serif font-bold text-sm text-rose-950 dark:text-rose-100">
              The Winner&apos;s Curse: Why Open Ascending Auctions Protect Bidders Better Than Sealed Bids
            </div>
            <p className="leading-relaxed">
              In common-value auctions (oil fields, spectrum licenses, corporate takeovers), winning is bad news if you don&apos;t correct for adverse selection.
              The winner is systematically the bidder whose private signal contained the most optimistic estimation error.
              In an <strong>Open Ascending (English)</strong> format, observing rivals drop out provides real-time information that cures the curse.
              In a <strong>Sealed-Bid</strong> format, you must mathematically pre-discount your bid to avoid bankruptcy.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Parameters */}
            <div className="lg:col-span-5 bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-4 text-xs">
              <div className="flex justify-between items-center gap-2 border-b border-stone-200/90 dark:border-slate-800 pb-2">
                <span className="font-serif font-bold text-slate-950 dark:text-slate-50 text-sm">Common Asset Value &amp; Estimation</span>
                <button
                  type="button"
                  onClick={() => setWcRound(r => r + 1)}
                  className="px-2.5 py-1.5 min-h-[34px] text-xs bg-blue-800 text-white rounded-lg font-semibold hover:bg-blue-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Resimulate Signals
                </button>
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-wc-val">
                    True Underlying Asset Value (<MathTex math="V^*" />):
                  </label>
                  <span className="font-mono font-bold tabular-nums text-blue-800 dark:text-blue-400">${commonAssetTrueVal}M</span>
                </div>
                <input
                  id="md-wc-val"
                  type="range"
                  min="50"
                  max="200"
                  step="10"
                  value={commonAssetTrueVal}
                  onChange={(e) => setCommonAssetTrueVal(Number(e.target.value))}
                  className="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-wc-noise">
                    Estimation Error Noise (<MathTex math="\pm\varepsilon" />):
                  </label>
                  <span className="font-mono font-bold tabular-nums text-amber-800 dark:text-amber-300">±${estimationNoise}M</span>
                </div>
                <input
                  id="md-wc-noise"
                  type="range"
                  min="10"
                  max="60"
                  step="5"
                  value={estimationNoise}
                  onChange={(e) => setEstimationNoise(Number(e.target.value))}
                  className="w-full accent-amber-700 dark:accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-slate-300 mb-1">
                  <label htmlFor="md-wc-bidders">Number of Competing Bidders:</label>
                  <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{commonNumBidders} Bidders</span>
                </div>
                <input
                  id="md-wc-bidders"
                  type="range"
                  min="3"
                  max="6"
                  step="1"
                  value={commonNumBidders}
                  onChange={(e) => setCommonNumBidders(Number(e.target.value))}
                  className="w-full accent-slate-700 dark:accent-slate-400 cursor-pointer"
                />
              </div>

              {/* Signals list */}
              <div className="space-y-1.5 pt-2 border-t border-stone-200/90 dark:border-slate-800" aria-live="polite">
                <div className="font-semibold text-slate-900 dark:text-slate-100 text-xs">
                  Simulated Private Signals Received
                </div>
                {sortedSignals.map((s, idx) => (
                  <div
                    key={s.id}
                    className={`p-2 rounded-lg flex justify-between items-center text-xs ${
                      idx === 0
                        ? "bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 font-semibold text-rose-950 dark:text-rose-100"
                        : "bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-stone-700 dark:text-slate-300"
                    }`}
                  >
                    <span>
                      {s.name} {idx === 0 && "· Highest Signal"}
                    </span>
                    <span className="font-mono tabular-nums">
                      ${s.signal}M ({s.error >= 0 ? `+${s.error}` : s.error}M)
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Comparison: Naive vs Rational */}
            <div className="lg:col-span-7 space-y-4 text-xs" aria-live="polite">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Naive Bidder */}
                <div className="p-5 bg-rose-50/45 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/60 rounded-xl space-y-3">
                  <div className="font-semibold text-rose-800 dark:text-rose-300 text-xs">
                    Naive Sealed Bid · Unconditioned
                  </div>
                  <p className="text-stone-700 dark:text-slate-300 text-xs">
                    Bidder trusts their own signal: bids <strong className="font-mono tabular-nums">${highestBidder.signal}M</strong>.
                  </p>
                  <div className="p-3 bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800/80 rounded-lg space-y-1">
                    <div className="text-stone-600 dark:text-slate-400 text-xs">Winning Price Paid</div>
                    <div className="text-xl font-mono font-bold tabular-nums text-rose-700 dark:text-rose-400">${highestBidder.signal}M</div>
                    <div className="text-stone-600 dark:text-slate-400 text-xs pt-1">Actual True Asset Value</div>
                    <div className="text-sm font-mono font-bold tabular-nums text-slate-950 dark:text-slate-50">${commonAssetTrueVal}M</div>
                    <div className="border-t border-stone-200/80 dark:border-slate-800 pt-1.5 flex justify-between font-bold text-xs text-rose-700 dark:text-rose-400">
                      <span>Net P&amp;L (Curse):</span>
                      <span className="font-mono tabular-nums">-${Math.abs(naiveSealedPayoff)}M</span>
                    </div>
                  </div>
                </div>

                {/* Rational Bidder */}
                <div className="p-5 bg-emerald-50/45 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/60 rounded-xl space-y-3">
                  <div className="font-semibold text-emerald-800 dark:text-emerald-300 text-xs">
                    Rational Bid · Curse-Corrected
                  </div>
                  <p className="text-stone-700 dark:text-slate-300 text-xs">
                    Conditions on winning: shades bid to <strong className="font-mono tabular-nums">${Math.round(rationalBid)}M</strong>.
                  </p>
                  <div className="p-3 bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/80 rounded-lg space-y-1">
                    <div className="text-stone-600 dark:text-slate-400 text-xs">Winning Price Paid</div>
                    <div className="text-xl font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">${Math.round(rationalBid)}M</div>
                    <div className="text-stone-600 dark:text-slate-400 text-xs pt-1">Actual True Asset Value</div>
                    <div className="text-sm font-mono font-bold tabular-nums text-slate-950 dark:text-slate-50">${commonAssetTrueVal}M</div>
                    <div className="border-t border-stone-200/80 dark:border-slate-800 pt-1.5 flex justify-between font-bold text-xs text-emerald-700 dark:text-emerald-400">
                      <span>Net P&amp;L (Safe Profit):</span>
                      <span className="font-mono tabular-nums">+${Math.round(rationalPayoff)}M</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* English Auction Advantage Box */}
              <div className="p-4 sm:p-5 bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 rounded-xl space-y-1.5">
                <div className="font-serif text-sm font-bold text-emerald-800 dark:text-emerald-400">
                  The Milgrom Linkage Principle: Why Open Formats Win
                </div>
                <p className="text-stone-700 dark:text-slate-300 text-xs leading-relaxed">
                  In an <strong className="text-slate-950 dark:text-slate-50">English ascending auction</strong>, as low-signal bidders drop out at ${sortedSignals[sortedSignals.length - 1].signal}M,
                  the remaining bidders update their posterior belief of <MathTex math="V^*" /> downward. Because the risk of catastrophic overpayment is removed in real time,
                  bidders are willing to stay active longer, <strong className="text-slate-950 dark:text-slate-50">yielding higher expected revenue for the seller</strong> than sealed bids!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

