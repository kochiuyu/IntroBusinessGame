import React, { useState, useMemo } from "react";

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
      // For uniform [0, Vmax], prob that a bidder val < r is r / Vmax
      // Prob all n bidders val < r is (r / Vmax)^n
      // Prob at least one bidder val >= r is 1 - (r / Vmax)^n
      const probFail = Math.pow(Math.min(1, r / buyerMaxVal), reserveNumBidders);
      const probSale = Math.max(0, 1 - probFail);

      // Expected revenue with reserve r in Second Price / English
      // Approximation for expected seller revenue with reserve r
      // When 1 bidder >= r, pays r; when >= 2 bidders >= r, pays max(r, second highest)
      // Analytical expected revenue for 2 bidders uniform [0, V]:
      // E[Rev] = 2 * integral_r^V v * (v/V) * (1/V) dv + r * 2 * (r/V) * (1 - r/V) ...
      // For general n:
      const fraction = r / buyerMaxVal;
      // Myerson expected virtual surplus:
      // J(v) = 2v - Vmax. Integral from r to V of J(v) * f(v)
      // For single bidder: r * (1 - r/V)
      // For n bidders with uniform [0, Vmax]:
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
  const [valFirmA, setValFirmA] = useState<number>(10);
  const [valFirmB, setValFirmB] = useState<number>(8);
  const [valFirmC, setValFirmC] = useState<number>(4);

  // Advertiser A submitted bid
  const [bidFirmA, setBidFirmA] = useState<number>(10); // Can shade below $8 to steal Slot 2!
  const [bidFirmB, setBidFirmB] = useState<number>(8);
  const [bidFirmC, setBidFirmC] = useState<number>(4);

  const gspAllocation = useMemo(() => {
    const bidders = [
      { name: "Firm A", val: valFirmA, bid: bidFirmA, color: "text-blue-700 bg-blue-50 border-blue-200" },
      { name: "Firm B", val: valFirmB, bid: bidFirmB, color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
      { name: "Firm C", val: valFirmC, bid: bidFirmC, color: "text-amber-700 bg-amber-50 border-amber-200" }
    ];

    // Sort by bid descending
    const sorted = [...bidders].sort((a, b) => b.bid - a.bid);

    // Slot 1 Winner
    const slot1Winner = sorted[0];
    const slot1PricePerClick = sorted[1].bid; // GSP pays next bid
    const slot1Surplus = clickSlot1 * (slot1Winner.val - slot1PricePerClick);

    // Slot 2 Winner
    const slot2Winner = sorted[1];
    const slot2PricePerClick = sorted[2].bid; // GSP pays next bid
    const slot2Surplus = clickSlot2 * (slot2Winner.val - slot2PricePerClick);

    // Slot 3 (Losing Advertiser)
    const slot3Loser = sorted[2];

    return {
      slot1: { winner: slot1Winner, price: slot1PricePerClick, clicks: clickSlot1, surplus: slot1Surplus },
      slot2: { winner: slot2Winner, price: slot2PricePerClick, clicks: clickSlot2, surplus: slot2Surplus },
      loser: slot3Loser
    };
  }, [valFirmA, bidFirmA, valFirmB, bidFirmB, valFirmC, bidFirmC, clickSlot1, clickSlot2]);

  // VCG comparison for Slot 1 and Slot 2
  const vcgPayments = useMemo(() => {
    // Under VCG:
    // Slot 2 winner pays C's bid * clickSlot2 (harm done to C is 0 since C gets nothing)
    // Slot 1 winner pays harm done to others:
    // Without A: B would get Slot 1 (clicks: clickSlot1) and C gets Slot 2 (clicks: clickSlot2)
    // Harm to B = (clickSlot1 - clickSlot2) * valFirmB
    // Harm to C = clickSlot2 * valFirmC
    const p2VCGPerClick = bidFirmC;
    const p1VCGTotal = (clickSlot1 - clickSlot2) * valFirmB + clickSlot2 * valFirmC;
    const p1VCGPerClick = clickSlot1 > 0 ? p1VCGTotal / clickSlot1 : 0;
    return {
      p1PerClick: Math.round(p1VCGPerClick * 100) / 100,
      p2PerClick: p2VCGPerClick
    };
  }, [clickSlot1, clickSlot2, valFirmB, valFirmC, bidFirmC]);

  // -------------------------------------------------------------
  // TAB 4: WINNER'S CURSE IN OPEN VS SEALED AUCTIONS
  // -------------------------------------------------------------
  const [commonAssetTrueVal, setCommonAssetTrueVal] = useState<number>(100);
  const [estimationNoise, setEstimationNoise] = useState<number>(30);
  const [commonNumBidders, setCommonNumBidders] = useState<number>(4);
  const [wcRound, setWcRound] = useState<number>(1);

  // Generate simulated signals
  const simulatedSignals = useMemo(() => {
    // Generate deterministic pseudo-random signals around true val based on round seed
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
  const secondHighestBidder = sortedSignals[1];

  // Naive Sealed Bid Winner (bids estimate)
  const naiveSealedPayoff = commonAssetTrueVal - highestBidder.signal;

  // Rational Common Value Bid (conditions on being the highest)
  const rationalBid = highestBidder.signal - (2 * estimationNoise * (commonNumBidders - 1)) / (commonNumBidders + 1);
  const rationalPayoff = commonAssetTrueVal - Math.max(0, rationalBid);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 shadow-xs space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-bold text-blue-700 tracking-wide uppercase flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            Executive Mechanism Design Lab · Week 8
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            Smart Auction Design: Collusion, Reserve Prices & Ad Auctions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Explore how smart mechanism rules prevent buyer cartels, cure the Winner&apos;s Curse, and optimize monetization.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setActiveTab("cartels")}
            className={`px-3 py-1.5 rounded-md transition-all ${
              activeTab === "cartels"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            🛡️ Cartels & Collusion
          </button>
          <button
            onClick={() => setActiveTab("reserves")}
            className={`px-3 py-1.5 rounded-md transition-all ${
              activeTab === "reserves"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            🎯 Optimal Reserve (r*)
          </button>
          <button
            onClick={() => setActiveTab("gsp")}
            className={`px-3 py-1.5 rounded-md transition-all ${
              activeTab === "gsp"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            📊 GSP Search Ads
          </button>
          <button
            onClick={() => setActiveTab("winnersCurse")}
            className={`px-3 py-1.5 rounded-md transition-all ${
              activeTab === "winnersCurse"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            ⚖️ Winner&apos;s Curse Remedy
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* TAB 1: CARTEL STABILITY & COLLUSION DYNAMICS */}
      {/* ========================================================= */}
      {activeTab === "cartels" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 sm:p-5 text-xs text-amber-950 space-y-2">
            <div className="font-bold text-sm text-amber-900 flex items-center gap-1.5">
              <span>🏛️</span> The Cartel Dilemma: Why Sealed Bids Destroy Bidding Rings While Open Bids Protect Them
            </div>
            <p>
              When competitors secretly coordinate to suppress auction prices (e.g., government tenders or art auctions),
              the mechanism format dictates whether the cartel survives or explodes. In an <strong>Open Ascending (English)</strong> auction,
              any cheating is visible instantly, triggering instant retaliation. In a <strong>First-Price Sealed Bid (FPSB)</strong> auction,
              bids are confidential until opened—giving every member an irresistible temptation to secretly cheat and steal the entire contract!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Controls */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 text-xs">
              <div className="font-bold text-slate-900 text-sm border-b border-slate-200 pb-2">
                Cartel Coordination Parameters
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Asset / Contract True Value:</span>
                  <span className="font-bold text-blue-700">${cartelAssetValue}M</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="5"
                  value={cartelAssetValue}
                  onChange={(e) => setCartelAssetValue(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Cartel Agreed Winning Bid:</span>
                  <span className="font-bold text-emerald-700">${cartelAgreedBid}M</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max={cartelAssetValue - 10}
                  step="1"
                  value={cartelAgreedBid}
                  onChange={(e) => setCartelAgreedBid(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
                <span className="text-[11px] text-slate-500">Target price designated cartel winner will bid.</span>
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Number of Cartel Members:</span>
                  <span className="font-bold text-purple-700">{cartelMembersCount} Firms</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  step="1"
                  value={cartelMembersCount}
                  onChange={(e) => setCartelMembersCount(Number(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Secret Defection Overbid:</span>
                  <span className="font-bold text-red-600">+${defectorBidOffset}M (Total: ${defectorBid}M)</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="5"
                  step="0.1"
                  value={defectorBidOffset}
                  onChange={(e) => setDefectorBidOffset(Number(e.target.value))}
                  className="w-full accent-red-600"
                />
                <span className="text-[11px] text-slate-500">How much a rogue cartel member secretly adds to steal the win.</span>
              </div>

              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                <div className="font-semibold text-slate-800">Internal Cartel Accounting:</div>
                <div className="flex justify-between text-slate-600">
                  <span>Total Illicit Cartel Surplus:</span>
                  <span className="font-bold text-slate-900">${(cartelAssetValue - cartelAgreedBid).toFixed(1)}M</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Each Member&apos;s Share:</span>
                  <span className="font-bold text-emerald-700">${cartelProfitPerMember.toFixed(2)}M</span>
                </div>
                <div className="flex justify-between text-slate-600 border-t border-slate-100 pt-1">
                  <span className="text-red-700 font-medium">Defector&apos;s Solo Loot:</span>
                  <span className="font-bold text-red-600">${defectorStealProfit.toFixed(2)}M</span>
                </div>
              </div>
            </div>

            {/* Right Comparison: Open vs Sealed */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Format A: Open English Auction */}
              <div className="border border-red-200 bg-red-50/40 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-800 uppercase tracking-wide">
                    <span className="w-2 h-2 rounded-full bg-red-600"></span>
                    Format A: Open English Auction
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mt-1">Cartel Is Highly STABLE 🛡️</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    All bids and bidder identities are observed continuously in real time.
                  </p>

                  <div className="mt-4 p-3 bg-white/90 border border-red-200 rounded-lg text-xs space-y-2">
                    <div className="font-semibold text-slate-900">What happens if Firm B cheats?</div>
                    <p className="text-slate-700">
                      Firm B raises the bid to <strong>${defectorBid}M</strong>. Designated winner Firm A sees this immediately on the board!
                    </p>
                    <div className="p-2 bg-red-100 text-red-900 rounded font-medium text-[11px]">
                      ⚡ Instant Retaliation: Firm A counter-bids up to ${cartelAssetValue}M, completely wiping out Firm B&apos;s profit ($0).
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white border border-red-300 rounded-lg text-center">
                  <div className="text-[11px] text-slate-500 font-medium uppercase">Defector Net Payoff</div>
                  <div className="text-2xl font-black text-red-600">$0.00M</div>
                  <div className="text-[11px] text-red-700 font-semibold mt-0.5">
                    Cheating does not pay $\implies$ Cartel survives!
                  </div>
                </div>
              </div>

              {/* Format B: Sealed-Bid (FPSB) */}
              <div className="border border-emerald-300 bg-emerald-50/40 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wide">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    Format B: Sealed-Bid First-Price (FPSB)
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mt-1">Cartel COLLAPSES 💥</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    All bids are submitted in confidential sealed envelopes and opened simultaneously.
                  </p>

                  <div className="mt-4 p-3 bg-white/90 border border-emerald-200 rounded-lg text-xs space-y-2">
                    <div className="font-semibold text-slate-900">What happens if Firm B cheats?</div>
                    <p className="text-slate-700">
                      Firm B secretly slips in <strong>${defectorBid}M</strong>. Firm A submits the agreed ${cartelAgreedBid}M.
                    </p>
                    <div className="p-2 bg-emerald-100 text-emerald-900 rounded font-medium text-[11px]">
                      🎯 Irreversible Win: Envelopes open—Firm B wins the contract! Firm A cannot change its bid retroactively.
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white border border-emerald-400 rounded-lg text-center">
                  <div className="text-[11px] text-slate-500 font-medium uppercase">Defector Net Payoff</div>
                  <div className="text-2xl font-black text-emerald-600">${defectorStealProfit.toFixed(2)}M</div>
                  <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                    Steals ${(defectorStealProfit - cartelProfitPerMember).toFixed(2)}M extra $\implies$ Ring implodes!
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Policy Recommendation */}
          <div className="p-4 bg-slate-900 text-white rounded-xl text-xs space-y-1.5">
            <div className="font-bold text-emerald-400 uppercase tracking-wider text-[11px]">
              Executive Procurement Rule of Thumb
            </div>
            <p className="text-slate-200 leading-relaxed">
              If you suspect that contractors or suppliers are meeting in back rooms to rig bids, <strong>never use an open ascending auction</strong>.
              Switch immediately to a <strong>confidential sealed-bid format</strong> with strict anti-communication rules. The fear that partners will secretly betray the cartel destroys the collusive equilibrium from within.
            </p>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 2: OPTIMAL RESERVE PRICE OPTIMIZER */}
      {/* ========================================================= */}
      {activeTab === "reserves" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-4 sm:p-5 text-xs text-blue-950 space-y-2">
            <div className="font-bold text-sm text-blue-900 flex items-center gap-1.5">
              <span>🎯</span> The Reserve Price Balancing Act: Probability of Sale vs. Price Extraction
            </div>
            <p>
              A seller does not have to accept whatever pittance bidders offer. By setting a minimum reserve price ($r$),
              the seller forces high-valuation bidders to pay at least $r$. But setting $r$ too high risks leaving the asset unsold!
              For risk-neutral buyers with valuations uniformly distributed on [0, V_max] and seller cost v₀, Myerson proved that the optimal reserve price is strictly:
              <strong className="ml-1 text-blue-900">r* = (V_max + v_0) / 2</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Parameters */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 text-xs">
              <div className="font-bold text-slate-900 text-sm border-b border-slate-200 pb-2">
                Market & Seller Parameters
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Seller Valuation / Cost (v₀):</span>
                  <span className="font-bold text-slate-900">${sellerCost}k</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  step="5"
                  value={sellerCost}
                  onChange={(e) => setSellerCost(Number(e.target.value))}
                  className="w-full accent-slate-700"
                />
                <span className="text-[11px] text-slate-500">Value of keeping the asset if unsold.</span>
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Maximum Buyer Valuation (V_max):</span>
                  <span className="font-bold text-blue-700">${buyerMaxVal}k</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="200"
                  step="10"
                  value={buyerMaxVal}
                  onChange={(e) => setBuyerMaxVal(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Number of Independent Bidders (n):</span>
                  <span className="font-bold text-purple-700">{reserveNumBidders} Bidders</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  step="1"
                  value={reserveNumBidders}
                  onChange={(e) => setReserveNumBidders(Number(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>

              <div className="pt-2 border-t border-slate-200">
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Tested Reserve Price (r):</span>
                  <span className="font-bold text-emerald-700">${selectedReservePrice}k</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={buyerMaxVal}
                  step="1"
                  value={selectedReservePrice}
                  onChange={(e) => setSelectedReservePrice(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              {/* Myerson Optimal Result Card */}
              <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg space-y-1">
                <div className="text-[11px] font-bold text-emerald-900 uppercase">
                  Myerson Optimal Reserve Price (r*)
                </div>
                <div className="text-xl font-black text-emerald-700">${theoreticalOptimalReserve}k</div>
                <p className="text-[11px] text-emerald-800">
                  Notice that r* depends <em>only</em> on V_max and v₀; it is completely independent of the number of bidders $n$!
                </p>
              </div>
            </div>

            {/* Right Visualization & Trade-off */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="text-slate-500 font-medium">Probability of Successful Sale:</div>
                  <div className="text-2xl font-bold text-blue-700">{currentReserveStats.probSale}%</div>
                  <div className="text-[11px] text-slate-500">Risk of leaving item unsold: {100 - currentReserveStats.probSale}%</div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="text-slate-500 font-medium">Expected Seller Revenue:</div>
                  <div className="text-2xl font-bold text-emerald-700">${currentReserveStats.expectedRevenue}k</div>
                  <div className="text-[11px] text-slate-500">
                    {selectedReservePrice === theoreticalOptimalReserve
                      ? "⭐ At theoretical optimum!"
                      : Math.abs(selectedReservePrice - theoreticalOptimalReserve) <= 5
                      ? "Near optimum"
                      : selectedReservePrice < theoreticalOptimalReserve
                      ? "Leaving money on table"
                      : "Unsold risk too high"}
                  </div>
                </div>
              </div>

              {/* Revenue vs Reserve Curve Mini-Bar Graph */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="text-xs font-bold text-slate-900 flex justify-between items-center">
                  <span>Seller Expected Revenue Curve vs. Reserve Price (r)</span>
                  <span className="text-[11px] font-normal text-slate-500">Green peak = r* (${theoreticalOptimalReserve}k)</span>
                </div>

                <div className="flex items-end gap-1 h-36 pt-4 px-1 border-b border-slate-300">
                  {reserveCurveData.map((pt, idx) => {
                    const isOptimal = Math.abs(pt.r - theoreticalOptimalReserve) <= 2;
                    const isSelected = Math.abs(pt.r - selectedReservePrice) <= 2;
                    const maxRev = Math.max(...reserveCurveData.map(d => d.expectedRevenue), 1);
                    const heightPct = Math.max(8, (pt.expectedRevenue / maxRev) * 100);

                    return (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col items-center group relative cursor-pointer"
                        onClick={() => setSelectedReservePrice(pt.r)}
                      >
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t transition-all ${
                            isSelected
                              ? "bg-blue-600 ring-2 ring-blue-400"
                              : isOptimal
                              ? "bg-emerald-500"
                              : "bg-slate-300 hover:bg-slate-400"
                          }`}
                        ></div>
                        {/* Tooltip on hover */}
                        <div className="hidden group-hover:block absolute bottom-full mb-1 z-10 bg-slate-900 text-white text-[10px] p-1.5 rounded whitespace-nowrap shadow-lg">
                          r = ${pt.r}k | Exp Rev = ${pt.expectedRevenue}k | Sale = {pt.probSale}%
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between text-[11px] text-slate-500 font-medium pt-1">
                  <span>r = $0k (No Reserve)</span>
                  <span className="text-emerald-700 font-bold">r* = ${theoreticalOptimalReserve}k</span>
                  <span>r = ${buyerMaxVal}k (Max)</span>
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
          <div className="bg-purple-50/60 border border-purple-200 rounded-xl p-4 sm:p-5 text-xs text-purple-950 space-y-2">
            <div className="font-bold text-sm text-purple-900 flex items-center gap-1.5">
              <span>📊</span> Google Search Ads: Why Truthful Bidding (b = v) Breaks Down in GSP Position Auctions
            </div>
            <p>
              In a single-item second-price auction, bidding your valuation ($b = v$) is a weakly dominant strategy.
              However, in <strong>Generalized Second Price (GSP)</strong> multi-slot auctions, advertisers bid for tiered click volume.
              If the price gap between Slot 1 and Slot 2 is large, an advertiser can earn <strong>higher total profit by intentionally shading their bid to fall into Slot 2</strong>!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Slot & Val Controls */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 text-xs">
              <div className="font-bold text-slate-900 text-sm border-b border-slate-200 pb-2">
                Click Traffic & Advertisers
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-700 block mb-1">Slot 1 Clicks/Hr:</label>
                  <input
                    type="number"
                    min="100"
                    max="500"
                    step="20"
                    value={clickSlot1}
                    onChange={(e) => setClickSlot1(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-800 font-semibold"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700 block mb-1">Slot 2 Clicks/Hr:</label>
                  <input
                    type="number"
                    min="50"
                    max={clickSlot1 - 10}
                    step="10"
                    value={clickSlot2}
                    onChange={(e) => setClickSlot2(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-800 font-semibold"
                  />
                </div>
              </div>

              {/* Bids configuration */}
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <div className="font-semibold text-slate-800">Advertiser Valuations & Submitted Bids:</div>

                <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-blue-900">Advertiser A (Valuation: ${valFirmA}/click)</span>
                    <button
                      onClick={() => setBidFirmA(bidFirmA === 10 ? 7 : 10)}
                      className="px-2 py-0.5 text-[11px] font-semibold bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      {bidFirmA === 10 ? "Shade Bid to $7 (Target Slot 2)" : "Reset to Truthful ($10)"}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-600">Submitted Bid:</span>
                    <input
                      type="range"
                      min="3"
                      max="12"
                      step="0.5"
                      value={bidFirmA}
                      onChange={(e) => setBidFirmA(Number(e.target.value))}
                      className="flex-1 accent-blue-600"
                    />
                    <span className="font-bold text-blue-700 w-12 text-right">${bidFirmA}/clk</span>
                  </div>
                </div>

                <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-lg flex items-center justify-between">
                  <span className="font-bold text-emerald-900">Advertiser B (Val: ${valFirmB}/clk):</span>
                  <span className="text-slate-700 font-medium">Bids: <strong>${bidFirmB}/click</strong></span>
                </div>

                <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-lg flex items-center justify-between">
                  <span className="font-bold text-amber-900">Advertiser C (Val: ${valFirmC}/clk):</span>
                  <span className="text-slate-700 font-medium">Bids: <strong>${bidFirmC}/click</strong></span>
                </div>
              </div>
            </div>

            {/* Allocation Results */}
            <div className="lg:col-span-7 space-y-4 text-xs">
              <div className="font-bold text-slate-900 text-sm">
                Current GSP Slot Allocation & Payoff Breakdown:
              </div>

              {/* Slot 1 Result Card */}
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 font-bold rounded">Slot 1</span>
                    <span className="font-bold text-slate-900">{gspAllocation.slot1.clicks} clicks/hr</span>
                  </div>
                  <span className={`px-2 py-0.5 font-bold rounded ${gspAllocation.slot1.winner.color}`}>
                    Won by {gspAllocation.slot1.winner.name} (Bid: ${gspAllocation.slot1.winner.bid})
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-600 bg-slate-50 p-2.5 rounded-lg">
                  <div>
                    Price Paid (GSP rule):{" "}
                    <strong className="text-slate-900">${gspAllocation.slot1.price}/click</strong>
                  </div>
                  <div>
                    Hourly Net Surplus:{" "}
                    <strong className="text-emerald-700 font-bold">
                      ${gspAllocation.slot1.surplus}/hr
                    </strong>
                  </div>
                </div>
              </div>

              {/* Slot 2 Result Card */}
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">Slot 2</span>
                    <span className="font-bold text-slate-900">{gspAllocation.slot2.clicks} clicks/hr</span>
                  </div>
                  <span className={`px-2 py-0.5 font-bold rounded ${gspAllocation.slot2.winner.color}`}>
                    Won by {gspAllocation.slot2.winner.name} (Bid: ${gspAllocation.slot2.winner.bid})
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-600 bg-slate-50 p-2.5 rounded-lg">
                  <div>
                    Price Paid (GSP rule):{" "}
                    <strong className="text-slate-900">${gspAllocation.slot2.price}/click</strong>
                  </div>
                  <div>
                    Hourly Net Surplus:{" "}
                    <strong className="text-emerald-700 font-bold">
                      ${gspAllocation.slot2.surplus}/hr
                    </strong>
                  </div>
                </div>
              </div>

              {/* Firm A Profit Comparison Banner */}
              <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-amber-400 uppercase tracking-wide">
                    Firm A Strategic Surplus Analysis
                  </span>
                  <span className="font-mono text-slate-300">Valuation: $10/click</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                  <div className="p-2.5 bg-slate-800 rounded-lg">
                    <div className="text-slate-400">If Bidding Truthfully ($10):</div>
                    <div className="text-sm font-bold text-white mt-0.5">Wins Slot 1: $400/hr</div>
                    <div className="text-[10px] text-slate-400">200 clicks · ($10 - $8)</div>
                  </div>
                  <div className="p-2.5 bg-emerald-900/60 border border-emerald-500/50 rounded-lg">
                    <div className="text-emerald-300">If Shading Below B ($7):</div>
                    <div className="text-sm font-bold text-emerald-200 mt-0.5">Wins Slot 2: $720/hr!</div>
                    <div className="text-[10px] text-emerald-300">120 clicks · ($10 - $4)</div>
                  </div>
                </div>
                <div className="text-[11px] text-emerald-400 font-medium pt-1">
                  ⚡ Takeaway: By intentionally underbidding to concede Slot 1, Firm A nearly DOUBLES its profit ($720 vs $400)! Truthful bidding is not dominant.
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
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4 sm:p-5 text-xs text-red-950 space-y-2">
            <div className="font-bold text-sm text-red-900 flex items-center gap-1.5">
              <span>⚖️</span> The Winner&apos;s Curse: Why Open Ascending Auctions Protect Bidders Better Than Sealed Bids
            </div>
            <p>
              In common-value auctions (oil fields, spectrum licenses, corporate takeovers), winning is bad news if you don&apos;t correct for adverse selection.
              The winner is systematically the bidder whose private signal contained the most optimistic estimation error.
              In an <strong>Open Ascending (English)</strong> format, observing rivals drop out provides real-time information that cures the curse.
              In a <strong>Sealed-Bid</strong> format, you must mathematically pre-discount your bid to avoid bankruptcy.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Parameters */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 text-xs">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="font-bold text-slate-900 text-sm">Common Asset Value & Estimation</span>
                <button
                  onClick={() => setWcRound(r => r + 1)}
                  className="px-2.5 py-1 text-[11px] bg-slate-900 text-white rounded font-medium hover:bg-slate-800 shadow-2xs"
                >
                  🎲 Resimulate Signals
                </button>
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>True Underlying Asset Value (V*):</span>
                  <span className="font-bold text-blue-700">${commonAssetTrueVal}M</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="200"
                  step="10"
                  value={commonAssetTrueVal}
                  onChange={(e) => setCommonAssetTrueVal(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Estimation Error Noise (±ε):</span>
                  <span className="font-bold text-amber-700">±${estimationNoise}M</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="60"
                  step="5"
                  value={estimationNoise}
                  onChange={(e) => setEstimationNoise(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-700 mb-1">
                  <span>Number of Competing Bidders:</span>
                  <span className="font-bold text-purple-700">{commonNumBidders} Bidders</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="6"
                  step="1"
                  value={commonNumBidders}
                  onChange={(e) => setCommonNumBidders(Number(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>

              {/* Signals list */}
              <div className="space-y-1.5 pt-2 border-t border-slate-200">
                <div className="font-semibold text-slate-800 text-[11px] uppercase">
                  Simulated Private Signals Received:
                </div>
                {sortedSignals.map((s, idx) => (
                  <div
                    key={s.id}
                    className={`p-2 rounded flex justify-between items-center text-[11px] ${
                      idx === 0
                        ? "bg-red-50 border border-red-200 font-bold text-red-900"
                        : "bg-white border border-slate-200 text-slate-700"
                    }`}
                  >
                    <span>
                      {s.name} {idx === 0 && "🏆 (Highest Signal)"}
                    </span>
                    <span>
                      ${s.signal}M ({s.error >= 0 ? `+${s.error}` : s.error}M)
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Comparison: Naive vs Rational */}
            <div className="lg:col-span-7 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Naive Bidder */}
                <div className="p-5 bg-red-50/50 border border-red-200 rounded-xl space-y-3">
                  <div className="flex items-center gap-1.5 font-bold text-red-800 uppercase text-xs">
                    <span className="w-2 h-2 rounded-full bg-red-600"></span>
                    Naive Sealed Bid (Unconditioned)
                  </div>
                  <p className="text-slate-600 text-xs">
                    Bidder trusts their own signal: bids <strong>${highestBidder.signal}M</strong>.
                  </p>
                  <div className="p-3 bg-white border border-red-300 rounded-lg space-y-1">
                    <div className="text-slate-500 text-[11px]">Winning Price Paid:</div>
                    <div className="text-xl font-black text-red-600">${highestBidder.signal}M</div>
                    <div className="text-slate-500 text-[11px] pt-1">Actual True Asset Value:</div>
                    <div className="text-sm font-bold text-slate-900">${commonAssetTrueVal}M</div>
                    <div className="border-t border-slate-100 pt-1 flex justify-between font-bold text-xs text-red-700">
                      <span>Net P&L (Curse!):</span>
                      <span>-${Math.abs(naiveSealedPayoff)}M</span>
                    </div>
                  </div>
                </div>

                {/* Rational Bidder */}
                <div className="p-5 bg-emerald-50/50 border border-emerald-200 rounded-xl space-y-3">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-800 uppercase text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    Rational Bid (Curse-Corrected)
                  </div>
                  <p className="text-slate-600 text-xs">
                    Conditions on winning: shades bid to <strong>${Math.round(rationalBid)}M</strong>.
                  </p>
                  <div className="p-3 bg-white border border-emerald-300 rounded-lg space-y-1">
                    <div className="text-slate-500 text-[11px]">Winning Price Paid:</div>
                    <div className="text-xl font-black text-emerald-600">${Math.round(rationalBid)}M</div>
                    <div className="text-slate-500 text-[11px] pt-1">Actual True Asset Value:</div>
                    <div className="text-sm font-bold text-slate-900">${commonAssetTrueVal}M</div>
                    <div className="border-t border-slate-100 pt-1 flex justify-between font-bold text-xs text-emerald-700">
                      <span>Net P&L (Safe Profit):</span>
                      <span>+${Math.round(rationalPayoff)}M</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* English Auction Advantage Box */}
              <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2">
                <div className="text-xs font-bold text-emerald-400 uppercase tracking-wide">
                  The Milgrom Linkage Principle: Why Open Formats Win
                </div>
                <p className="text-slate-200 text-xs leading-relaxed">
                  In an <strong>English ascending auction</strong>, as low-signal bidders drop out at ${sortedSignals[sortedSignals.length - 1].signal}M,
                  the remaining bidders update their posterior belief of $V^*$ downward. Because the risk of catastrophic overpayment is removed in real time,
                  bidders are willing to stay active longer, <strong>yielding higher expected revenue for the seller</strong> than sealed bids!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
