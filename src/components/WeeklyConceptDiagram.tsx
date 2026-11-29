import React, { useEffect, useState } from "react";

interface WeeklyConceptDiagramProps {
  weekId: number;
}

interface DiagramMeta {
  figureNumber: string;
  title: string;
  subtitle: string;
  caption: string;
  modes: Array<{ id: string; label: string; note: string }>;
}

const DIAGRAM_META: Record<number, DiagramMeta> = {
  0: {
    figureNumber: "Fig. 1",
    title: "Strategic Game Classification Architecture",
    subtitle: "Timing × Information 2×2 diagnostic matrix routing business situations to equilibrium tools",
    caption: "Fig. 1 — Classify move order (simultaneous vs. sequential) and information symmetry before solving.",
    modes: [
      { id: "sim-comp", label: "Simultaneous · Complete", note: "Static payoff matrices, dominance, IESDS, Cournot/Bertrand, and Mixed Nash (Classes 2, 4, 5)." },
      { id: "seq-comp", label: "Sequential · Complete", note: "Extensive-form trees, Backward Induction, SPNE, credible commitment, and repeated games (Classes 3, 6, 7, 10)." },
      { id: "incomp", label: "Incomplete Information", note: "Private valuations, auctions, screening menus, costly signaling, and hidden effort (Classes 8, 9, 11)." },
    ],
  },
  1: {
    figureNumber: "Fig. 2",
    title: "Prisoner's Dilemma Payoff Frontier & Nash Trap",
    subtitle: "Joint profit frontier (u₁, u₂) showing why self-interest pulls competitors away from mutual cooperation",
    caption: "Fig. 2 — Mutual cooperation (R, R) lies on the Pareto frontier, yet unilateral temptation drags both firms to (P, P).",
    modes: [
      { id: "trap", label: "Nash Trap (P, P)", note: "From (R, R), either firm gains (T − R) by undercutting; mutual defense locks both sides at (P, P)." },
      { id: "frontier", label: "Pareto Frontier", note: "Cooperating at (R, R) strictly dominates (P, P) for both players—requiring structural change to reach." },
    ],
  },
  2: {
    figureNumber: "Fig. 3",
    title: "Sequential Entry Tree & Backward Induction Pruning",
    subtitle: "Comparing an empty threat at the root against subgame-perfect rollback from terminal payoffs",
    caption: "Fig. 3 — Backward induction prunes the Incumbent's non-credible Fight branch (1 < 3), making Entry optimal (3 > 0).",
    modes: [
      { id: "spne", label: "Backward Induction (SPNE)", note: "At Node 2, Accommodate (3) beats Fight (1). Folding (3, 3) back to Node 1 makes Enter strictly better than Stay Out (0)." },
      { id: "bluff", label: "Empty Threat (Non-SPNE)", note: "Threatening Fight tries to scare the Entrant into Stay Out (0, 6), but fails credibility once Entry actually occurs." },
    ],
  },
  3: {
    figureNumber: "Fig. 4",
    title: "Cournot Best-Response Curves vs. Cartel & Stackelberg",
    subtitle: "Downward-sloping reaction curves q₁*(q₂) and q₂*(q₁) in quantity space",
    caption: "Fig. 4 — Strategic substitutes produce downward-sloping best responses; intersection defines Cournot NE.",
    modes: [
      { id: "cournot", label: "Cournot Intersection", note: "Mutual best response occurs where q₁*(q₂) crosses q₂*(q₁) at (30, 30), yielding positive margins." },
      { id: "stackelberg", label: "Stackelberg Leader", note: "A committed first mover expands to q₁ = 45, pushing the follower down its reaction curve to q₂ = 22.5." },
      { id: "cartel", label: "Collusive Benchmark", note: "Joint monopoly (22.5, 22.5) earns higher industry profit but sits off both reaction curves, inviting cheating." },
    ],
  },
  4: {
    figureNumber: "Fig. 5",
    title: "Mixed-Strategy Indifference Crossing",
    subtitle: "Rival's expected payoffs E[u₂(Match | p)] vs. E[u₂(Hold | p)] as Row varies probability p",
    caption: "Fig. 5 — At p* = 0.50, Column's expected payoff lines intersect; any deviation from p* creates an exploitable gap.",
    modes: [
      { id: "indiff", label: "Equilibrium p*", note: "At p* = 0.50, Match and Hold both pay Column 2.0—eliminating any incentive to exploit Row's schedule." },
      { id: "exploit", label: "Exploitation Zones", note: "If p > 0.50, Column strictly prefers Match; if p < 0.50, Column strictly prefers Hold." },
    ],
  },
  5: {
    figureNumber: "Fig. 6",
    title: "Commitment Payoff-Flip Threshold (Capacity K)",
    subtitle: "How irreversible pre-entry capacity K shifts post-entry Fight profit above Accommodate profit",
    caption: "Fig. 6 — Past K* = 2/3, fighting becomes self-interested if entry occurs, credibly deterring the entrant at Stage 1.",
    modes: [
      { id: "credible", label: "Deterrence Zone (K > 2/3)", note: "Irreversible capacity lowers war cost enough that u_I(Fight | K) > u_I(Accommodate | K), stopping entry before it begins." },
      { id: "incredible", label: "Wasted Investment (K < 2/3)", note: "Insufficient capacity fails to flip Stage-2 incentives: the entrant sees through it and enters anyway." },
    ],
  },
  6: {
    figureNumber: "Fig. 7",
    title: "Shadow of the Future: Cooperation vs. Deviation Value",
    subtitle: "Present value of eternal cooperation R/(1−δ) vs. one-shot cheating T + δP/(1−δ) across δ ∈ [0, 1)",
    caption: "Fig. 7 — Beyond critical patience δ* = (T−R)/(T−P), long-term cooperative value overtakes short-term cheating.",
    modes: [
      { id: "sustain", label: "Cooperation Sustained (δ ≥ δ*)", note: "High patience or fast detection places firms right of δ*, making Grim Trigger tacit stability self-enforcing." },
      { id: "collapse", label: "Defection Dominates (δ < δ*)", note: "When firms are impatient or detection lags are long, immediate undercutting temptation beats future losses." },
    ],
  },
  7: {
    figureNumber: "Fig. 8",
    title: "First-Price Optimal Bid Shading vs. Bidder Count n",
    subtitle: "Equilibrium bid rule b*(v) = ((n−1)/n)·v compared to truthful 45° Vickrey bidding",
    caption: "Fig. 8 — Optimal shading is widest with n = 2 bidders (50%) and narrows toward true value v as competition intensifies.",
    modes: [
      { id: "shading", label: "Bid Shading Gap", note: "Vertical distance between the 45° value line and b*(v) is your profit margin upon winning." },
      { id: "competition", label: "Competition Effect (n ↑)", note: "Moving from n = 2 to n = 5 rotates the bidding ray upward from 0.50v to 0.80v, compressing bidder rents." },
    ],
  },
  8: {
    figureNumber: "Fig. 9",
    title: "Screening Menu & Information Rent Trade-Off",
    subtitle: "Quality-price menu (q_L, t_L) and (q_H, t_H) separating High and Low willingness-to-pay buyers",
    caption: "Fig. 9 — Top tier stays efficient (q_H* = q_H^FB); Economy tier is trimmed below first-best to curb High-type rent.",
    modes: [
      { id: "rent", label: "Information Rent", note: "High-type customers keep surplus (θ_H − θ_L)√q_L so they prefer the Enterprise tier over mimicking Economy." },
      { id: "distort", label: "Downward Distortion", note: "Reducing q_L below first-best shrinks High-type mimicking profit, raising total seller revenue." },
    ],
  },
  9: {
    figureNumber: "Fig. 10",
    title: "Nash Bargaining Frontier & Patience Shift",
    subtitle: "Feasible payoff set above disagreement point (d₁, d₂) with Nash product tangency",
    caption: "Fig. 10 — Equilibrium splits surplus above (d₁, d₂); raising your outside option or patience shifts the split along the frontier.",
    modes: [
      { id: "nbs", label: "Symmetric Split", note: "With equal patience and outside options, the iso-product hyperbola touches the Pareto frontier at the midpoint." },
      { id: "batna", label: "Stronger BATNA / Patience", note: "Raising Player 1's disagreement point d₁ or patience δ₁ slides the equilibrium payoff rightward in Player 1's favor." },
    ],
  },
  10: {
    figureNumber: "Fig. 11",
    title: "Spence Signaling: Single-Crossing & Separating Band",
    subtitle: "Steeper marginal signaling cost for Low types creates a credible separating window e* ∈ [e_min, e_max]",
    caption: "Fig. 11 — Single-crossing (c'_H < c'_L) opens a separating zone where High types profit from signaling while Low types lose money.",
    modes: [
      { id: "band", label: "Separating Band [e_min, e_max]", note: "Between e_min = 3 and e_max = 6, High types gain net surplus by acquiring the signal while Low types stay at e = 0." },
      { id: "riley", label: "Least-Cost Riley Point", note: "At e_Riley = 3, separation succeeds with the minimum deadweight signaling expense." },
    ],
  },
  11: {
    figureNumber: "Fig. 12",
    title: "Four-Stage Executive Strategic Synthesis Loop",
    subtitle: "Integrating equilibrium diagnosis, commitment/time, mechanism design, and multi-party Nash stress-testing",
    caption: "Fig. 12 — Great strategy diagnoses the current game first, then reshapes timing, rules, and information to engineer a better equilibrium.",
    modes: [
      { id: "diagnose", label: "I–II · Diagnose & Shape", note: "Map baseline NE/SPNE first, then evaluate irreversible commitments or repeated-game patience." },
      { id: "design", label: "III–IV · Design & Stress-Test", note: "Use auctions, IC/IR menus, and signals for hidden info—then verify no stakeholder can profitably deviate." },
    ],
  },
};

export const WeeklyConceptDiagram: React.FC<WeeklyConceptDiagramProps> = ({ weekId }) => {
  const meta = DIAGRAM_META[weekId];
  const [activeMode, setActiveMode] = useState<string>(meta?.modes[0]?.id ?? "");

  useEffect(() => {
    const nextMeta = DIAGRAM_META[weekId];
    setActiveMode(nextMeta?.modes[0]?.id ?? "");
  }, [weekId]);

  if (!meta) return null;

  const activeNote = meta.modes.find((m) => m.id === activeMode)?.note ?? meta.modes[0]?.note;

  return (
    <figure
      id="concept-diagram"
      className="py-5 border-t border-stone-200/90 dark:border-slate-800 space-y-4 scroll-mt-24"
    >
      {/* Header + Interactive Focus Toggles */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
            {meta.figureNumber} · Interactive Concept Diagram
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-950 dark:text-slate-100 leading-snug">
            {meta.title}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {meta.subtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label={`Highlight layers for ${meta.title}`}
          className="flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 w-fit max-w-full overflow-x-auto"
        >
          {meta.modes.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={activeMode === m.id}
              onClick={() => setActiveMode(m.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === m.id
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-100 border border-stone-200/90 dark:border-slate-700 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Theme-Aware Pure SVG Canvas */}
      <div className="rounded-xl bg-[#F7F5F0]/80 dark:bg-slate-950/55 border border-stone-200/90 dark:border-slate-800 p-4 sm:p-5 overflow-x-auto">
        {renderDiagramSvg(weekId, activeMode, meta.title)}
      </div>

      {/* Live Focus Annotation + Editorial Caption */}
      <div className="space-y-1.5">
        <p
          aria-live="polite"
          className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl"
        >
          <span className="font-semibold text-blue-800 dark:text-blue-300">Focus insight: </span>
          {activeNote}
        </p>
        <figcaption className="font-serif italic text-xs text-stone-500 dark:text-slate-400">
          {meta.caption}
        </figcaption>
      </div>
    </figure>
  );
};

function renderDiagramSvg(weekId: number, mode: string, title: string): React.ReactNode {
  switch (weekId) {
    case 0:
      return (
        <svg viewBox="0 0 640 240" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          <text x="195" y="22" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-semibold">
            Complete Information
          </text>
          <text x="465" y="22" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-semibold">
            Incomplete Information
          </text>
          <text x="16" y="88" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-semibold">
            Simultaneous
          </text>
          <text x="16" y="176" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-semibold">
            Sequential
          </text>

          {/* Q1: Simultaneous Complete */}
          <rect
            x="105" y="38" width="220" height="82" rx="10"
            className={
              mode === "sim-comp"
                ? "fill-blue-50 dark:fill-blue-950/60 stroke-blue-600 dark:stroke-blue-400"
                : "fill-white dark:bg-slate-900 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
            }
            strokeWidth={mode === "sim-comp" ? 2 : 1.2}
          />
          <text x="122" y="64" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">
            Static Matrix &amp; Oligopoly
          </text>
          <text x="122" y="84" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">
            Dominance, IESDS, Nash, Mixed
          </text>
          <text x="122" y="104" className="fill-blue-700 dark:fill-blue-400 text-[10.5px] font-mono">
            Classes 2 · 3 · 4
          </text>

          {/* Q2: Simultaneous Incomplete */}
          <rect
            x="345" y="38" width="260" height="82" rx="10"
            className={
              mode === "incomp"
                ? "fill-blue-50 dark:fill-blue-950/60 stroke-blue-600 dark:stroke-blue-400"
                : "fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
            }
            strokeWidth={mode === "incomp" ? 2 : 1.2}
          />
          <text x="362" y="64" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">
            Bayesian Auctions &amp; Mechanisms
          </text>
          <text x="362" y="84" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">
            Bid Shading, Winner&apos;s Curse, VCG
          </text>
          <text x="362" y="104" className="fill-blue-700 dark:fill-blue-400 text-[10.5px] font-mono">
            Classes 8 · 8
          </text>

          {/* Q3: Sequential Complete */}
          <rect
            x="105" y="134" width="220" height="82" rx="10"
            className={
              mode === "seq-comp"
                ? "fill-blue-50 dark:fill-blue-950/60 stroke-blue-600 dark:stroke-blue-400"
                : "fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
            }
            strokeWidth={mode === "seq-comp" ? 2 : 1.2}
          />
          <text x="122" y="160" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">
            Dynamic Trees &amp; Repeated Play
          </text>
          <text x="122" y="180" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">
            SPNE, Commitment, Grim Trigger, Bargaining
          </text>
          <text x="122" y="200" className="fill-blue-700 dark:fill-blue-400 text-[10.5px] font-mono">
            Classes 3 · 5 · 6 · 9
          </text>

          {/* Q4: Sequential Incomplete */}
          <rect
            x="345" y="134" width="260" height="82" rx="10"
            className={
              mode === "incomp"
                ? "fill-blue-50 dark:fill-blue-950/60 stroke-blue-600 dark:stroke-blue-400"
                : "fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
            }
            strokeWidth={mode === "incomp" ? 2 : 1.2}
          />
          <text x="362" y="160" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">
            Signaling, Screening &amp; Agency
          </text>
          <text x="362" y="180" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">
            Perfect Bayesian Eq., Single-Crossing
          </text>
          <text x="362" y="200" className="fill-blue-700 dark:fill-blue-400 text-[10.5px] font-mono">
            Classes 9 · 10
          </text>
        </svg>
      );

    case 1:
      return (
        <svg viewBox="0 0 600 240" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          {/* Axes */}
          <line x1="70" y1="205" x2="540" y2="205" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="70" y1="205" x2="70" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="538" y="224" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">
            Firm 1 Profit (u₁)
          </text>
          <text x="56" y="34" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">
            u₂
          </text>

          {/* Feasible Payoff Hull */}
          <polygon
            points="150,165 360,65 460,185 120,45"
            className="fill-slate-200/40 dark:fill-slate-800/50 stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="1"
          />
          {/* Pareto Frontier */}
          <polyline
            points="120,45 360,65 460,185"
            fill="none"
            className={
              mode === "frontier"
                ? "stroke-emerald-600 dark:stroke-emerald-400"
                : "stroke-slate-400 dark:stroke-slate-600"
            }
            strokeWidth={mode === "frontier" ? 3 : 1.5}
            strokeDasharray={mode === "frontier" ? undefined : "4 3"}
          />

          {/* Deviation Arrows toward Nash Trap */}
          <line
            x1="348" y1="72" x2="178" y2="152"
            className={
              mode === "trap"
                ? "stroke-amber-600 dark:stroke-amber-400"
                : "stroke-slate-400 dark:stroke-slate-600"
            }
            strokeWidth={mode === "trap" ? 2.5 : 1.5}
            strokeDasharray="5 3"
          />

          {/* Key Payoff Nodes */}
          <circle cx="360" cy="65" r="7" className="fill-emerald-600 dark:fill-emerald-400" />
          <text x="374" y="62" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
            Mutual Cooperation (R, R) = (10, 10)
          </text>
          <text x="374" y="77" className="fill-emerald-700 dark:fill-emerald-400 text-[10px]">
            Pareto Optimal · Unstable in 1-shot play
          </text>

          <circle cx="165" cy="158" r="8" className="fill-amber-600 dark:fill-amber-400" />
          <text x="180" y="156" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
            Nash Trap (P, P) = (5, 5)
          </text>
          <text x="180" y="171" className="fill-amber-800 dark:fill-amber-300 text-[10px]">
            Unique Strictly Dominant Equilibrium
          </text>

          <circle cx="460" cy="185" r="5" className="fill-slate-500 dark:fill-slate-400" />
          <text x="468" y="188" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">
            (T, S) = (14, 2)
          </text>

          <circle cx="120" cy="45" r="5" className="fill-slate-500 dark:fill-slate-400" />
          <text x="130" y="46" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">
            (S, T) = (2, 14)
          </text>
        </svg>
      );

    case 2:
      return (
        <svg viewBox="0 0 620 225" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          {/* Edges */}
          <line
            x1="90" y1="115" x2="290" y2="55"
            className={mode === "bluff" ? "stroke-amber-600 dark:stroke-amber-400" : "stroke-slate-400 dark:stroke-slate-600"}
            strokeWidth={mode === "bluff" ? 3 : 1.5}
          />
          <line
            x1="90" y1="115" x2="290" y2="155"
            className={mode === "spne" ? "stroke-emerald-600 dark:stroke-emerald-400" : "stroke-slate-400 dark:stroke-slate-600"}
            strokeWidth={mode === "spne" ? 3 : 1.5}
          />
          <line
            x1="290" y1="155" x2="495" y2="112"
            className={mode === "spne" ? "stroke-emerald-600 dark:stroke-emerald-400" : "stroke-slate-400 dark:stroke-slate-600"}
            strokeWidth={mode === "spne" ? 3 : 1.5}
          />
          <line
            x1="290" y1="155" x2="495" y2="195"
            className={mode === "bluff" ? "stroke-amber-600 dark:stroke-amber-400" : "stroke-rose-500 dark:stroke-rose-400"}
            strokeWidth={mode === "bluff" ? 2.5 : 1.5}
            strokeDasharray={mode === "spne" ? "5 4" : undefined}
          />

          {/* Prune mark on Fight branch in SPNE mode */}
          {mode === "spne" && (
            <g strokeWidth="2.5" className="stroke-rose-600 dark:stroke-rose-400">
              <line x1="388" y1="168" x2="404" y2="184" />
              <line x1="404" y1="168" x2="388" y2="184" />
            </g>
          )}

          {/* Decision Nodes */}
          <circle cx="90" cy="115" r="18" className="fill-blue-700 dark:fill-blue-600" />
          <text x="90" y="119" textAnchor="middle" className="fill-white text-[11px] font-bold">E</text>
          <text x="90" y="148" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-semibold">
            Entrant
          </text>

          <circle cx="290" cy="155" r="18" className="fill-slate-800 dark:fill-slate-200" />
          <text x="290" y="159" textAnchor="middle" className="fill-white dark:fill-slate-900 text-[11px] font-bold">I</text>
          <text x="290" y="188" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-semibold">
            Incumbent
          </text>

          {/* Edge Labels */}
          <text x="178" y="72" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-medium">Stay Out</text>
          <text x="180" y="150" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-semibold">Enter</text>
          <text x="385" y="120" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-semibold">Accommodate</text>
          <text x="385" y="198" className="fill-rose-700 dark:fill-rose-400 text-[11px] font-medium">Fight (Pruned: 1 &lt; 3)</text>

          {/* Terminal Payoffs */}
          <text x="304" y="59" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-semibold">(0, 6)</text>
          <text x="506" y="116" className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-mono font-bold">(3, 3) ★ SPNE</text>
          <text x="506" y="199" className="fill-slate-500 dark:fill-slate-400 text-[12px] font-mono">(-2, 1)</text>
        </svg>
      );

    case 3:
      return (
        <svg viewBox="0 0 600 240" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          <line x1="70" y1="205" x2="540" y2="205" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="70" y1="205" x2="70" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="536" y="224" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">Firm 1 Output q₁</text>
          <text x="58" y="34" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">q₂</text>

          {/* q1*(q2): from (q1=45,q2=0) to (q1=0,q2=90) -> x: 70 + q1*4.5, y: 205 - q2*1.9 */}
          <line x1="272" y1="205" x2="70" y2="34" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.5" />
          <text x="278" y="198" className="fill-blue-700 dark:fill-blue-400 text-[11px] font-mono font-semibold">q₁*(q₂)</text>

          {/* q2*(q1): from (q1=0,q2=45) to (q1=90,q2=0) */}
          <line x1="70" y1="119" x2="475" y2="205" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
          <text x="455" y="190" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono font-semibold">q₂*(q₁)</text>

          {/* Cournot NE (30, 30) -> x=205, y=148 */}
          <circle
            cx="205" cy="148" r={mode === "cournot" ? 8 : 5}
            className="fill-blue-700 dark:fill-blue-400"
          />
          <text x="217" y="144" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
            Cournot NE (30, 30)
          </text>

          {/* Stackelberg (45, 22.5) -> x=272.5, y=162 */}
          <circle
            cx="272" cy="162" r={mode === "stackelberg" ? 8 : 5}
            className="fill-amber-600 dark:fill-amber-400"
          />
          <text x="284" y="166" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-medium">
            Stackelberg (45, 22.5)
          </text>

          {/* Cartel (22.5, 22.5) -> x=171, y=162 */}
          <circle
            cx="171" cy="162" r={mode === "cartel" ? 8 : 5}
            className="fill-emerald-600 dark:fill-emerald-400"
          />
          <text x="82" y="176" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">
            Cartel (22.5, 22.5)
          </text>
        </svg>
      );

    case 4:
      return (
        <svg viewBox="0 0 600 230" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          <line x1="70" y1="195" x2="530" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="70" y1="195" x2="70" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="530" y1="195" x2="530" y2="25" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" strokeDasharray="3 3" />

          {/* Exploitation shading */}
          {mode === "exploit" && (
            <>
              <rect x="70" y="30" width="230" height="165" className="fill-amber-500/10" />
              <rect x="300" y="30" width="230" height="165" className="fill-blue-500/10" />
              <text x="185" y="48" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10.5px] font-semibold">
                Hold strictly dominates
              </text>
              <text x="415" y="48" textAnchor="middle" className="fill-blue-800 dark:fill-blue-300 text-[10.5px] font-semibold">
                Match strictly dominates
              </text>
            </>
          )}

          {/* E[u2(Match|p)] = 4p: (p=0 -> 0 @ y=195) to (p=1 -> 4 @ y=35) */}
          <line x1="70" y1="195" x2="530" y2="35" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.5" />
          <text x="448" y="50" className="fill-blue-700 dark:fill-blue-400 text-[11px] font-mono font-semibold">
            E[u₂(Match)] = 4p
          </text>

          {/* E[u2(Hold|p)] = 3 - 2p: (p=0 -> 3 @ y=75) to (p=1 -> 1 @ y=155) */}
          <line x1="70" y1="75" x2="530" y2="155" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
          <text x="82" y="70" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono font-semibold">
            E[u₂(Hold)] = 3 − 2p
          </text>

          {/* Intersection at p=0.5 (x=300, y=115) */}
          <line x1="300" y1="115" x2="300" y2="195" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="300" cy="115" r="7" className="fill-slate-900 dark:fill-slate-100" />
          <text x="312" y="112" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
            Indifference p* = 0.50 (E[u₂] = 2.0)
          </text>

          <text x="70" y="214" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">p = 0</text>
          <text x="300" y="214" textAnchor="middle" className="fill-blue-700 dark:fill-blue-400 text-[11px] font-mono font-bold">p* = 0.50</text>
          <text x="530" y="214" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">p = 1</text>
        </svg>
      );

    case 5:
      return (
        <svg viewBox="0 0 600 230" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          <line x1="70" y1="195" x2="530" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="70" y1="195" x2="70" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />

          {/* Regions */}
          <rect
            x="295" y="28" width="235" height="167"
            className={mode === "credible" ? "fill-emerald-500/15" : "fill-transparent"}
          />
          <rect
            x="70" y="28" width="225" height="167"
            className={mode === "incredible" ? "fill-amber-500/15" : "fill-transparent"}
          />

          {/* Fight payoff = 1 + 2K (K in [0, 1.35]): K=0->y=165, K=1.35->y=55 */}
          <line x1="70" y1="165" x2="520" y2="55" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
          <text x="392" y="64" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono font-semibold">
            u_I(Fight | K) = 1 + 2K
          </text>

          {/* Accommodate payoff = 3 - K: K=0->y=90, K=1.35->y=158 */}
          <line x1="70" y1="90" x2="520" y2="158" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2" strokeDasharray="5 3" />
          <text x="378" y="172" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">
            u_I(Accom | K) = 3 − K
          </text>

          {/* Crossing K*=2/3 at x=295, y=111 */}
          <line x1="295" y1="30" x2="295" y2="195" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="295" cy="111" r="7" className="fill-blue-700 dark:fill-blue-400" />
          <text x="307" y="106" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
            Credibility Flip K* = 2/3
          </text>

          <text x="295" y="214" textAnchor="middle" className="fill-blue-700 dark:fill-blue-400 text-[11px] font-mono font-bold">
            K* = 0.67
          </text>
          <text x="528" y="214" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">
            Sunk Capacity K →
          </text>
        </svg>
      );

    case 6:
      return (
        <svg viewBox="0 0 600 230" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          <line x1="70" y1="195" x2="530" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="70" y1="195" x2="70" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />

          {/* Regions */}
          <rect x="280" y="28" width="250" height="167" className={mode === "sustain" ? "fill-emerald-500/15" : "fill-transparent"} />
          <rect x="70" y="28" width="210" height="167" className={mode === "collapse" ? "fill-amber-500/15" : "fill-transparent"} />

          {/* Normalized Payoff Per-Period Equivalent: R = 10 (flat) vs (1-d)T + dP = 15 - 11d */}
          <line x1="70" y1="108" x2="520" y2="108" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
          <text x="380" y="98" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono font-semibold">
            Cooperation Value (R = 10)
          </text>

          <line x1="70" y1="54" x2="520" y2="174" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" />
          <text x="84" y="48" className="fill-amber-800 dark:fill-amber-300 text-[11px] font-mono font-semibold">
            Deviation Equivalent (1−δ)T + δP
          </text>

          {/* Threshold delta* = 5/11 ≈ 0.455 -> x ≈ 280 */}
          <line x1="280" y1="28" x2="280" y2="195" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="280" cy="108" r="7" className="fill-blue-700 dark:fill-blue-400" />
          <text x="292" y="130" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold">
            δ* = (T−R)/(T−P) = 0.455
          </text>

          <text x="70" y="214" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">δ = 0</text>
          <text x="280" y="214" textAnchor="middle" className="fill-blue-700 dark:fill-blue-400 text-[11px] font-mono font-bold">δ* = 0.455</text>
          <text x="520" y="214" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">δ → 1</text>
        </svg>
      );

    case 7:
      return (
        <svg viewBox="0 0 600 230" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          <line x1="70" y1="195" x2="520" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="70" y1="195" x2="70" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />

          {/* Shading wedge for n=2 */}
          {mode === "shading" && (
            <polygon points="70,195 470,35 470,115" className="fill-blue-500/15" />
          )}

          {/* 45 deg Truthful Vickrey Line */}
          <line x1="70" y1="195" x2="470" y2="35" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.8" strokeDasharray="5 4" />
          <text x="478" y="38" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-mono">b = v (2nd-Price)</text>

          {/* n=5 ray (0.8v) */}
          <line
            x1="70" y1="195" x2="470" y2="67"
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={mode === "competition" ? 3 : 1.8}
          />
          <text x="478" y="71" className="fill-emerald-700 dark:fill-emerald-400 text-[10.5px] font-mono font-semibold">n = 5 (0.80v)</text>

          {/* n=2 ray (0.5v) */}
          <line
            x1="70" y1="195" x2="470" y2="115"
            className="stroke-blue-600 dark:stroke-blue-400"
            strokeWidth={mode === "shading" ? 3 : 2}
          />
          <text x="478" y="119" className="fill-blue-700 dark:fill-blue-400 text-[10.5px] font-mono font-semibold">n = 2 (0.50v)</text>

          {mode === "shading" && (
            <>
              <line x1="350" y1="83" x2="350" y2="139" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />
              <text x="275" y="102" className="fill-amber-800 dark:fill-amber-300 text-[10.5px] font-semibold">
                Profit Margin (v − b*)
              </text>
            </>
          )}

          <text x="515" y="214" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">Private Valuation v →</text>
          <text x="58" y="34" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">Bid b</text>
        </svg>
      );

    case 8:
      return (
        <svg viewBox="0 0 600 230" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          <line x1="70" y1="195" x2="530" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="70" y1="195" x2="70" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />

          {/* Low-type valuation curve */}
          <path d="M 70 195 Q 230 135 500 105" fill="none" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2" />
          <text x="458" y="122" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">θ_L√q</text>

          {/* High-type valuation curve */}
          <path d="M 70 195 Q 230 85 500 40" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.5" />
          <text x="458" y="36" className="fill-blue-700 dark:fill-blue-400 text-[10.5px] font-mono font-semibold">θ_H√q</text>

          {/* Distorted q_L* vs First-Best q_L^FB */}
          <circle cx="155" cy="160" r="6" className="fill-amber-600 dark:fill-amber-400" />
          <text x="122" y="182" className="fill-amber-800 dark:fill-amber-300 text-[10.5px] font-semibold">q_L* (Distorted)</text>

          <circle cx="255" cy="134" r="5" className="fill-slate-400 dark:fill-slate-500" />
          <text x="235" y="152" className="fill-slate-500 dark:fill-slate-400 text-[10px]">q_L^FB</text>

          {mode === "distort" && (
            <line x1="248" y1="134" x2="165" y2="156" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" strokeDasharray="4 2" />
          )}

          {/* Information Rent bracket at q_L* */}
          {mode === "rent" && (
            <>
              <line x1="155" y1="125" x2="155" y2="160" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3" />
              <text x="166" y="138" className="fill-emerald-700 dark:fill-emerald-400 text-[10.5px] font-semibold">
                Info Rent (θ_H − θ_L)√q_L*
              </text>
            </>
          )}

          {/* Efficient High Tier q_H* */}
          <circle cx="430" cy="54" r="7" className="fill-blue-700 dark:fill-blue-400" />
          <text x="315" y="48" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
            q_H* = q_H^FB (No Distortion at Top)
          </text>

          <text x="524" y="214" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">Bundle Quality q →</text>
        </svg>
      );

    case 9:
      return (
        <svg viewBox="0 0 600 230" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          <line x1="70" y1="195" x2="520" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="70" y1="195" x2="70" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />

          {/* Concave Pareto Frontier */}
          <path d="M 110 40 Q 330 55 460 175" fill="none" className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="2.5" />
          <text x="415" y="112" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-medium">Pareto Frontier</text>

          {/* Disagreement point */}
          <circle cx={mode === "batna" ? 215 : 155} cy="155" r="6" className="fill-amber-600 dark:fill-amber-400" />
          <text x={mode === "batna" ? 225 : 165} y="172" className="fill-amber-800 dark:fill-amber-300 text-[10.5px] font-mono font-semibold">
            {mode === "batna" ? "Higher BATNA (d₁', d₂)" : "Disagreement (d₁, d₂)"}
          </text>

          {/* Dashed reference lines from disagreement */}
          <line
            x1={mode === "batna" ? 215 : 155} y1="155" x2={mode === "batna" ? 375 : 310} y2={mode === "batna" ? 115 : 88}
            className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.8" strokeDasharray="4 3"
          />

          {/* Equilibrium point */}
          <circle
            cx={mode === "batna" ? 375 : 310}
            cy={mode === "batna" ? 115 : 88}
            r="7.5"
            className="fill-emerald-600 dark:fill-emerald-400"
          />
          <text
            x={mode === "batna" ? 386 : 322}
            y={mode === "batna" ? 110 : 83}
            className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-semibold"
          >
            {mode === "batna" ? "Shifted Split (Player 1 Gains)" : "Nash Bargaining Split (u₁*, u₂*)"}
          </text>

          <text x="515" y="214" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">Player 1 Surplus u₁ →</text>
          <text x="56" y="34" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">u₂</text>
        </svg>
      );

    case 10:
      return (
        <svg viewBox="0 0 600 230" role="img" aria-label={title} className="w-full max-w-2xl mx-auto h-auto">
          <line x1="70" y1="195" x2="530" y2="195" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="70" y1="195" x2="70" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />

          {/* Separating Band [3, 6] -> x in [245, 420] */}
          <rect
            x="245" y="32" width="175" height="163"
            className={mode === "band" ? "fill-emerald-500/15" : "fill-emerald-500/5"}
          />
          <text x="332" y="48" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[10.5px] font-semibold">
            Separating Window [e_min, e_max]
          </text>

          {/* Wage premium line w_H - w_L = 60 at y=95 */}
          <line x1="70" y1="95" x2="520" y2="95" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="436" y="88" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-mono">Wage Gap (w_H − w_L = 60)</text>

          {/* Low-type steeper cost c_L(e) = 20e: hits 60 at e=3 (x=245, y=95) */}
          <line x1="70" y1="195" x2="310" y2="58" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" />
          <text x="148" y="102" className="fill-amber-800 dark:fill-amber-300 text-[10.5px] font-mono font-semibold">c_L(e) = 20e (Steep)</text>

          {/* High-type flatter cost c_H(e) = 10e: hits 60 at e=6 (x=420, y=95) */}
          <line x1="70" y1="195" x2="510" y2="69" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.5" />
          <text x="392" y="138" className="fill-blue-700 dark:fill-blue-400 text-[10.5px] font-mono font-semibold">c_H(e) = 10e (Flat)</text>

          {/* Riley Point e_min = 3 */}
          <circle cx="245" cy="95" r={mode === "riley" ? 8 : 5.5} className="fill-emerald-600 dark:fill-emerald-400" />
          <line x1="245" y1="95" x2="245" y2="195" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="245" y="214" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[10.5px] font-mono font-bold">e_Riley = 3</text>

          {/* Upper Bound e_max = 6 */}
          <circle cx="420" cy="95" r="5" className="fill-blue-700 dark:fill-blue-400" />
          <line x1="420" y1="95" x2="420" y2="195" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="420" y="214" textAnchor="middle" className="fill-blue-700 dark:fill-blue-400 text-[10.5px] font-mono">e_max = 6</text>
        </svg>
      );

    case 11:
    default:
      return (
        <svg viewBox="0 0 640 165" role="img" aria-label={title} className="w-full max-w-3xl mx-auto h-auto">
          {[
            { x: 18, num: "I", label: "Map Game", sub: "NE · SPNE · IESDS", group: "diagnose" },
            { x: 176, num: "II", label: "Shape Time", sub: "Commit · δ · Mix", group: "diagnose" },
            { x: 334, num: "III", label: "Design Rules", sub: "Auction · IC · Signal", group: "design" },
            { x: 492, num: "IV", label: "Stress-Test", sub: "Multi-Party No Regret", group: "design" },
          ].map((stage, i) => {
            const active = stage.group === mode;
            return (
              <g key={stage.num}>
                <rect
                  x={stage.x} y="30" width="132" height="96" rx="10"
                  className={
                    active
                      ? "fill-blue-50 dark:fill-blue-950/60 stroke-blue-600 dark:stroke-blue-400"
                      : "fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
                  }
                  strokeWidth={active ? 2 : 1.2}
                />
                <text x={stage.x + 14} y="54" className="fill-blue-700 dark:fill-blue-400 text-[10.5px] font-mono font-bold">
                  STAGE {stage.num}
                </text>
                <text x={stage.x + 14} y="78" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-semibold">
                  {stage.label}
                </text>
                <text x={stage.x + 14} y="100" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
                  {stage.sub}
                </text>
                {i < 3 && (
                  <line
                    x1={stage.x + 134} y1="78" x2={stage.x + 156} y2="78"
                    className="stroke-slate-400 dark:stroke-slate-500"
                    strokeWidth="1.8"
                  />
                )}
              </g>
            );
          })}
          <text x="320" y="150" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">
            End-to-End Strategic Audit: Play the Equilibrium → Reshape the Game
          </text>
        </svg>
      );
  }
}
