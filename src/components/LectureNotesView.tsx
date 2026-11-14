import React, { useState } from "react";
import { FULL_RECAPS_MARKDOWN, ALL_WEEKS_COMBINED_MARKDOWN } from "../data/recapsMarkdown";
import { MarkdownRecapViewer } from "./MarkdownRecapViewer";
import { GameTreeDiagram } from "./GameTreeDiagram";
import { DominanceSolvableMatrix } from "./DominanceSolvableMatrix";
import { CommitmentGameTree } from "./CommitmentGameTree";
import { MixedStrategyVisualizer } from "./MixedStrategyVisualizer";
import { ElaboratedBusinessCasesView } from "./ElaboratedBusinessCasesView";
import { RepeatedGameSimulator } from "./RepeatedGameSimulator";
import { AuctionSimulator } from "./AuctionSimulator";
import { MechanismDesignSimulator } from "./MechanismDesignSimulator";
import { BargainingSimulator } from "./BargainingSimulator";
import { AsymmetricInfoSimulator } from "./AsymmetricInfoSimulator";

interface LectureNotesViewProps {
  selectedWeek: {
    id: number;
    title: string;
    chineseTitle: string;
    duration: string;
    slidePath: string;
    pageCount: number;
    recap?: any;
    coreConcepts: string[];
    businessCases: string[];
  };
  onSelectWeek?: (weekId: number) => void;
}

export const LectureNotesView: React.FC<LectureNotesViewProps> = ({ selectedWeek, onSelectWeek }) => {
  const [learningMode, setLearningMode] = useState<"beginner" | "formal" | "cases" | "fullRecap">("beginner");
  const [showJargonBuster, setShowJargonBuster] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  // Week 5 Interactive Simulator State
  const [capacityK, setCapacityK] = useState<number>(1);
  const [activeStepW4, setActiveStepW4] = useState<number>(1);

  // Self-test quiz state: weekId -> questionIndex -> selectedOption
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizRevealed, setQuizRevealed] = useState<Record<string, boolean>>({});

  const handleSelectQuiz = (qKey: string, optionIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [qKey]: optionIdx }));
    setQuizRevealed(prev => ({ ...prev, [qKey]: true }));
  };

  const fullMarkdown = FULL_RECAPS_MARKDOWN[selectedWeek.id] || ALL_WEEKS_COMBINED_MARKDOWN;

  const handleCopyMarkdown = () => {
    if (fullMarkdown) {
      navigator.clipboard.writeText(fullMarkdown);
      setCopiedMarkdown(true);
      setTimeout(() => setCopiedMarkdown(false), 2000);
    }
  };

  const handleDownloadMarkdown = () => {
    if (!fullMarkdown) return;
    const blob = new Blob([fullMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = selectedWeek.id in FULL_RECAPS_MARKDOWN
      ? `week${selectedWeek.id.toString().padStart(2, "0")}-recap.md`
      : "game-theory-full-course-compendium.md";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-xs space-y-6">
      {/* TOP ACADEMIC & EXECUTIVE BANNER */}
      {selectedWeek.recap && (
        <div className="border-l-4 border-blue-600 bg-blue-50/60 p-4 sm:p-5 rounded-r-lg space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              Core Academic Maxim
            </span>
            <span className="text-xs font-mono text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded">
              Strategic Maxim
            </span>
          </div>
          <p className="font-semibold text-slate-900 text-sm sm:text-base leading-snug">
            "{selectedWeek.recap.academicTakeaway}"
          </p>
          <p className="text-xs text-blue-900/80 italic">
            {selectedWeek.recap.chineseTakeaway}
          </p>
        </div>
      )}

      {/* LEARNING MODE SELECTOR TABS & ACTION BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1 sm:pb-0">
          <button
            onClick={() => setLearningMode("beginner")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              learningMode === "beginner"
                ? "bg-emerald-700 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <span>🌱</span> Beginner Intuition & Plain English
          </button>

          <button
            onClick={() => setLearningMode("formal")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              learningMode === "formal"
                ? "bg-blue-800 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <span>📐</span> Step-by-Step Math & Game Proofs
          </button>

          <button
            onClick={() => setLearningMode("cases")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              learningMode === "cases"
                ? "bg-indigo-800 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <span>🏢</span> Business Cases & Executive Playbook
          </button>

          <button
            onClick={() => setLearningMode("fullRecap")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              learningMode === "fullRecap"
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <span>📜</span> Full Course Recap (.md)
          </button>
        </div>

        {/* Quick Tools */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowJargonBuster(!showJargonBuster)}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1 ${
              showJargonBuster
                ? "bg-amber-100 text-amber-900 border-amber-300"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
            title="Click to view beginner explanations of game theory terms"
          >
            <span>💡</span>
            <span className="hidden sm:inline">Beginner</span> Jargon Buster
          </button>
        </div>
      </div>

      {/* BEGINNER JARGON BUSTER ACCORDION / DRAWER */}
      {showJargonBuster && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 sm:p-5 text-xs text-amber-950 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-amber-200 pb-2">
            <div className="font-bold text-sm flex items-center gap-1.5 text-amber-900">
              <span>💡</span> Game Theory Jargon Buster (Zero-Math Plain English)
            </div>
            <button
              onClick={() => setShowJargonBuster(false)}
              className="text-amber-700 hover:text-amber-950 font-bold px-2 py-0.5 rounded hover:bg-amber-100"
            >
              Close ✕
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <div className="font-bold text-slate-900">Nash Equilibrium</div>
              <div className="text-emerald-700 font-semibold text-[11px]">"The No-Regrets State"</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                A situation where everyone knows what everyone else picked, and nobody has any regret or incentive to change their choice alone.
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <div className="font-bold text-slate-900">Backward Induction</div>
              <div className="text-blue-700 font-semibold text-[11px]">"Playing the Movie in Reverse"</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Looking at the end of the game first: "What will the other person do when cornered?" Then taking that knowledge to make your first move today.
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <div className="font-bold text-slate-900">Strategic Commitment</div>
              <div className="text-purple-700 font-semibold text-[11px]">"Burning Your Own Ships"</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Tying your own hands in advance so you physically or financially *cannot* back down. This forces your rival to be the one who yields.
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <div className="font-bold text-slate-900">Indifference Principle</div>
              <div className="text-orange-700 font-semibold text-[11px]">"The Perfect Balance Beam"</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Picking your random probabilities so your rival gets the exact same reward no matter which counter-move they try. They give up trying to exploit you!
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <div className="font-bold text-slate-900">Sunk Cost</div>
              <div className="text-red-700 font-semibold text-[11px]">"Spilled Milk You Can't Unspill"</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Money or effort already spent that cannot be recovered. Rational thinkers ignore past sunk costs when choosing what to do next!
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <div className="font-bold text-slate-900">Credible Threat</div>
              <div className="text-indigo-700 font-semibold text-[11px]">"A Threat You'll Actually Do"</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                A warning that will be strictly in your best interest to carry out when the time comes. If carrying it out would hurt you, it's just cheap talk!
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <div className="font-bold text-slate-900">Dominant Strategy</div>
              <div className="text-teal-700 font-semibold text-[11px]">"The No-Brainer Move"</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                An action that gives you the best payoff regardless of whatever move your competitor chooses to make.
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <div className="font-bold text-slate-900">Mixed Strategy</div>
              <div className="text-pink-700 font-semibold text-[11px]">"Controlled Unpredictability"</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Randomizing your actions on purpose with specific odds (e.g. 25% Monday, 75% Wednesday) so your rival cannot target a weakness.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 1: BEGINNER INTUITION (PLAIN ENGLISH & STORY MODE) */}
      {/* ========================================================================= */}
      {learningMode === "beginner" && (
        <div className="space-y-6 text-slate-800 text-sm leading-relaxed animate-fadeIn">
          {/* WEEK 5 BEGINNER INTUITION */}
          {selectedWeek.id === 5 && (
            <div className="space-y-6">
              {/* Beginner Overview Card */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                  <span>🌱</span> Week 5 in Plain English: Why Tying Your Own Hands Makes You Stronger
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm">
                  In everyday life, flexibility is good: having more options usually feels safe. But in <strong>strategic competition</strong>, flexibility can be your biggest weakness! If your opponent knows you have an easy escape route or a way to back down, they will push forward and force you to retreat.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">1. The Empty Threat Trap</strong>
                    Threatening to "fight a bloody war" is useless if your rival knows that once they enter, fighting hurts you more than sharing.
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">2. The Cortés Commitment</strong>
                    Hernán Cortés burned his own ships so his soldiers couldn't retreat. Knowing there was no exit, they fought with 100% resolve—and the enemy knew it.
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">3. Sunk Cost vs Commitment</strong>
                    Saying "we already spent millions" doesn't scare anyone unless that spending lowered your future fighting costs or added penalties for quitting!
                  </div>
                </div>
              </div>

              {/* The Opening Dilemma Story */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <span>📖</span> The Story of the Coffee Monopolist & The New Competitor (Slides 3, 11)
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm">
                  Imagine you own the only coffee shop in town, making <strong>$5,000/day</strong>. A new competitor is considering setting up a shop across the street.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
                  <div className="bg-red-50/60 border border-red-200 rounded-lg p-4 space-y-2 text-xs">
                    <div className="font-bold text-red-900 text-sm">Scenario A: You Make a Verbal Threat ("Cheap Talk")</div>
                    <p className="text-slate-700">
                      You tell the competitor: <em>"If you open here, I will slash my prices to 50 cents, give away free pastries, and run a brutal price war!"</em>
                    </p>
                    <div className="bg-white p-2.5 rounded border border-red-200 font-mono text-[11px] space-y-1">
                      <div>Competitor thinks: "Suppose I open anyway. What will you do?"</div>
                      <div>• If you Fight: Price war gives you <strong>-$1,000</strong>.</div>
                      <div>• If you Accommodate: Share the market for <strong>+$2,000</strong>.</div>
                      <div className="text-red-700 font-bold">2,000 &gt; -1,000 ⇒ You will 100% accommodate! Your threat is a bluff!</div>
                    </div>
                    <div className="text-red-800 font-medium">
                      Result: The competitor opens. You accommodate. You earn $2,000 instead of $5,000.
                    </div>
                  </div>

                  <div className="bg-blue-50/60 border border-blue-200 rounded-lg p-4 space-y-2 text-xs">
                    <div className="font-bold text-blue-900 text-sm">Scenario B: You Make a Strategic Commitment (Cost K = 1)</div>
                    <p className="text-slate-700">
                      Before they make their decision, you sign a binding 1-year contract pre-paying for massive industrial espresso machines and beans ($K = 1$).
                    </p>
                    <div className="bg-white p-2.5 rounded border border-blue-200 font-mono text-[11px] space-y-1">
                      <div>Because your beans and machines are already paid for:</div>
                      <div>• Fighting cost drops! Post-entry Fight gives you <strong>$0</strong>.</div>
                      <div>• Accommodating and letting machines sit idle yields <strong>-$1,000</strong>.</div>
                      <div className="text-blue-700 font-bold">0 &gt; -1 ⇒ Now fighting is genuinely your BEST choice!</div>
                    </div>
                    <div className="text-blue-900 font-medium">
                      Result: The competitor sees this and Stays Out. You keep the monopoly and earn <strong>$5 - $1 = $4,000</strong> (Double Scenario A!).
                    </div>
                  </div>
                </div>

                <div className="callout callout-tip text-xs">
                  <strong>The Core Takeaway for Beginners:</strong>
                  {" "}By spending $1 upfront and removing your own ability to comfortably share the market, you made your fighting threat <strong>credible</strong>. The competitor stays out, and you protect your profit!
                </div>

                {/* Interactive 3-Stage Commitment Tree */}
                <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    Interactive Game Tree: Branching Out Commitment ($K$) vs. No Commitment
                  </div>
                  <CommitmentGameTree initialK={1.0} />
                </div>
              </div>

              {/* Beginner Trap Alert */}
              <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <span>⚠️</span> Beginner Pitfall Alert: The Sunk-Cost Trap (Slides 8, 24)
                </div>
                <p className="text-xs sm:text-sm text-slate-700">
                  Many business students and managers mistakenly say: <em>"We already spent $20 million on this factory, so rivals will be afraid to compete with us!"</em>
                </p>
                <div className="bg-white border border-amber-200 rounded-lg p-3 text-xs text-slate-800 space-y-2">
                  <div className="font-bold text-amber-900">Why that is often WRONG:</div>
                  <p>
                    If the $20 million was spent on something that cannot be changed (like general office renovations or legal fees), that money is <strong>sunk</strong>. Whether you fight tomorrow or surrender tomorrow, that $20 million is gone either way:
                  </p>
                  <div className="font-mono text-center bg-slate-50 p-2 rounded border border-slate-200 text-xs">
                    (Payoff of Fighting - $20M) vs. (Payoff of Surrendering - $20M)
                  </div>
                  <p>
                    Because the $-20M$ appears on BOTH sides, it cancels out completely! Your future decision is still just: "Do I prefer fighting or surrendering today?"
                  </p>
                  <div className="font-semibold text-emerald-800">
                    The Rule: Past money only acts as a commitment if it lowers your FUTURE marginal cost of fighting or creates a severe PENALTY if you back down.
                  </div>
                </div>
              </div>

              {/* Four Pillars Explained Simply */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <span>🧱</span> The 4 Pillars of a Real Commitment (Slide 14)
                </h3>
                <p className="text-slate-600 text-xs">
                  How can you tell if an action is a real commitment or just empty talk? Check these four rules:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                    <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 font-bold rounded text-[10px]">Pillar 1</span>
                    <div className="font-bold text-slate-900">Prior (Done First)</div>
                    <p className="text-slate-600 text-[11px]">You must do it BEFORE your competitor makes their choice. You cannot commit retroactively.</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                    <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded text-[10px]">Pillar 2</span>
                    <div className="font-bold text-slate-900">Observable</div>
                    <p className="text-slate-600 text-[11px]">The competitor must be able to see or verify it. A secret contract has zero deterrence power!</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                    <span className="px-1.5 py-0.5 bg-amber-100 text-amber-800 font-bold rounded text-[10px]">Pillar 3</span>
                    <div className="font-bold text-slate-900">Costly to Reverse</div>
                    <p className="text-slate-600 text-[11px]">If you can easily cancel it without penalty, it's not a commitment. Canceling must hurt badly.</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                    <span className="px-1.5 py-0.5 bg-purple-100 text-purple-800 font-bold rounded text-[10px]">Pillar 4</span>
                    <div className="font-bold text-slate-900">Payoff-Relevant</div>
                    <p className="text-slate-600 text-[11px]">It must actually change your future incentives so that carrying out your threat is your best move.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* WEEK 4 BEGINNER INTUITION */}
          {selectedWeek.id === 4 && (
            <div className="space-y-6">
              {/* Beginner Overview Card */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                  <span>🌱</span> Week 4 in Plain English: Why Being Predictable Gets You Exploited
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm">
                  In many competitive situations, there is no single "best move." Think of <strong>Rock-Paper-Scissors</strong> or a <strong>Soccer Penalty Kick</strong>: if the striker always kicks to the top-right corner, the goalkeeper dives top-right and saves it every time! If you have a predictable habit, your rival will target it.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">1. The Cycling Trap</strong>
                    Move A beats B, Move B beats C, Move C beats A. Playing any pure action 100% of the time leaves you vulnerable to a counter-punch.
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">2. Strategic Randomness</strong>
                    Mixing your moves with precise mathematical odds is not careless gambling—it is a protective shield that removes any target for your rival.
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">3. The Indifference Secret</strong>
                    You pick your mixing odds not to make yourself happy, but to make your RIVAL completely indifferent between their options!
                  </div>
                </div>
              </div>

              {/* The Coffee Chain Mystery */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <span>☕</span> The Coffee Chain Promotion Mystery (Slides 5–13)
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm">
                  Two rival coffee chains choose between promoting on <strong>Monday</strong> or <strong>Wednesday</strong>. Monday has twice as many office workers and baseline customers.
                </p>

                <div className="callout callout-warning text-xs">
                  <strong>The Beginner Puzzle:</strong> If Monday has significantly more customers than Wednesday, shouldn't you promote on Monday most of the time?
                  <div className="mt-1 font-semibold text-slate-800">
                    Surprise Game Theory Result: The optimal strategy is to promote on Wednesday <strong>75%</strong> of the time, and Monday only <strong>25%</strong> of the time!
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs text-slate-700">
                  <div className="font-bold text-slate-900 text-sm">Why does this happen? The Intuition:</div>
                  <p>
                    Because Monday is the bigger opportunity, your rival prepares their defense on Monday <strong>60%</strong> of the time.
                  </p>
                  <p>
                    Knowing that the rival has heavily guarded Monday, you don't want to run headfirst into their defense! Instead, you take advantage of their unguarded flank by promoting on Wednesday <strong>75%</strong> of the time to collect easy profits without facing a defense.
                  </p>
                  <div className="text-blue-900 font-bold pt-1">
                    "When your rival puts all their shields on Monday, attack on Wednesday."
                  </div>
                </div>

                {/* Interactive Mixed Strategy Visualizer */}
                <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                    Interactive Mixed Strategy Simulator: Indifference Probabilities & Cycling
                  </div>
                  <MixedStrategyVisualizer initialPresetId="coffee_chain" />
                </div>
              </div>

              {/* Beginner Trap: What Randomization Is and Isn't */}
              <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <span>⚠️</span> Beginner Pitfall Alert: "Doesn't Randomizing Just Mean Flipping a 50/50 Coin?"
                </div>
                <div className="text-xs text-slate-700 space-y-2">
                  <p>
                    <strong>NO!</strong> Flipping a 50/50 coin only works in symmetric games like Rock-Paper-Scissors or Matching Pennies.
                  </p>
                  <p>
                    In business, payoffs are asymmetric: Monday is bigger than Wednesday; defending costs money; audits take time. The probabilities must be <strong>calibrated</strong> using the <em>Indifference Principle</em> so your competitor cannot exploit you!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* WEEK 6 BEGINNER INTUITION */}
          {selectedWeek.id === 6 && (
            <div className="space-y-6">
              {/* Beginner Overview Card */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                  <span>🌱</span> Week 6 in Plain English: How Tomorrow's Profit Disciplines Today's Cheating
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm">
                  In a one-time business deal, cheating your rival or slashing prices often feels tempting because there are no future consequences. But when you face the exact same competitor week after week, <strong>the shadow of the future</strong> changes everything. The fear of triggering an endless price war tomorrow convinces rational executives to protect high profit margins today!
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">1. The Known End Trap</strong>
                    If everyone knows the exact last day (Period T), cheating in the final round is guaranteed. Anticipating this, everyone cheats at T-1, unraveling cooperation from Day 1!
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">2. The Shadow of the Future (δ)</strong>
                    The discount factor δ measures patience and continuation probability. When δ ≥ 1/3 in the pricing game, the long-term pain of price wars overcomes the quick cash from cheating.
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">3. Grim Trigger vs. Tit for Tat</strong>
                    Grim Trigger threatens permanent war upon a single mistake (maximum deterrence, but fragile). Tit for Tat copies the rival's previous move (responsive and forgiving).
                  </div>
                </div>
              </div>

              {/* The Duopoly Pricing Stage Game & Intuition */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <span>🏪</span> The Duopoly Price Competition Dilemma (Slides 3, 10–13)
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm">
                  Two competing firms choose between <strong>Maintain Margin ($4, $4)</strong> and <strong>Secret Discount ($2, $2)</strong>. In a single round, undercutting grabs customer market share (+1 temptation gain), but when both discount, margins collapse from 4 to 2.
                </p>

                <div className="callout callout-warning text-xs">
                  <strong>The Executive Rule (Slide 12):</strong>
                  <div className="mt-1 font-semibold text-slate-800">
                    Cooperation is sustainable under Grim Trigger if and only if: <strong>δ ≥ (T - R) / (T - P) = (5 - 4) / (5 - 2) = 1/3</strong>.
                  </div>
                </div>

                {/* Interactive Simulator Embedded */}
                <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                    Interactive Repeated Game Simulator: Discount Factors, Triggers & Multi-Round Retaliation
                  </div>
                  <RepeatedGameSimulator />
                </div>
              </div>

              {/* Beginner Trap: Why Promises Collapse Without Punishment */}
              <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <span>⚠️</span> Beginner Pitfall Alert: "Can't We Just Promise Each Other Not to Discount?"
                </div>
                <div className="text-xs text-slate-700 space-y-2">
                  <p>
                    <strong>NO!</strong> Pure verbal promises without a credible enforcement mechanism are cheap talk. If there is no punishment or future consequence, private greed inevitably triggers unilateral price cuts.
                  </p>
                  <p>
                    Tacit cooperation works <em>only</em> because each firm knows that cheating today triggers swift, observable, and painful retaliation tomorrow.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* WEEK 7 BEGINNER INTUITION */}
          {selectedWeek.id === 7 && (
            <div className="space-y-6">
              {/* Beginner Overview Card */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                  <span>🌱</span> Week 7 in Plain English: How Auction Rules Shape Bidding and Value
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm">
                  In everyday retail, prices are fixed. But for high-stakes business assets—such as 5G spectrum bands, digital search ad clicks, corporate procurement contracts, and commercial licenses—sellers do not know buyers' private willingness to pay. <strong>Auctions are economic mechanisms that map bids into allocations (who gets the asset) and payments (what the winner pays)</strong>. The rules of the auction fundamentally dictate how aggressively you should bid!
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">1. Second-Price Dominance</strong>
                    In a Vickrey (Second-Price) auction, the winner pays the second-highest bid. Bidding your exact true value is weakly dominant: your bid determines <em>whether</em> you win, not <em>what</em> you pay!
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">2. First-Price Bid Shading</strong>
                    In a First-Price auction, the winner pays their own bid. Bidding your full valuation yields zero profit! Rational bidders shade bids below value: b*(v) = [(n-1)/n] · v.
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                    <strong className="text-emerald-900 block mb-1">3. The Winner's Curse</strong>
                    In shared-value assets (oil fields, spectrum), winning reveals your estimate was the most optimistic error among all bidders. Failing to shade down leads to negative profits!
                  </div>
                </div>
              </div>

              {/* Opening Decision & 4 Formats Card */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <span>⚖️</span> The Opening Dilemma: A License Worth HK$100,000
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm">
                  Suppose your company values an exclusive operating license at <strong>HK$100,000</strong>. You submit a sealed bid against a rival:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="font-bold text-blue-900 mb-1">Rule A: First-Price Sealed Bid</div>
                    <p className="text-slate-700 text-[11px]">
                      Highest bid wins, winner pays <strong>own bid</strong>. If you bid HK$100,000, your surplus is HK$0. You must strategically shade your bid downward.
                    </p>
                  </div>
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <div className="font-bold text-emerald-900 mb-1">Rule B: Second-Price Sealed Bid</div>
                    <p className="text-slate-700 text-[11px]">
                      Highest bid wins, winner pays <strong>second-highest bid</strong>. Bidding your exact HK$100,000 valuation ensures you win whenever profitable and never overpay!
                    </p>
                  </div>
                </div>

                {/* Interactive Simulator Embedded */}
                <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    Interactive Auction Mechanics Simulator: 4 Canonical Formats, Vickrey Proof & Winner's Curse
                  </div>
                  <AuctionSimulator />
                </div>
              </div>

              {/* Beginner Trap: Why Bidding True Value Fails in First-Price */}
              <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <span>⚠️</span> Beginner Pitfall Alert: "Should I Always Bid My True Valuation?"
                </div>
                <div className="text-xs text-slate-700 space-y-2">
                  <p>
                    <strong>ABSOLUTELY NOT!</strong> Truthful bidding (b = v) is optimal <em>only</em> in Second-Price (Vickrey) and English ascending auctions.
                  </p>
                  <p>
                    In a First-Price or Dutch auction, bidding your true value guarantees that your profit margin is <strong>zero</strong> if you win: Surplus = Valuation - Bid = v - v = 0! You must shade your bid to balance the probability of winning against your profit margin.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* WEEK 8 BEGINNER OVERVIEW & INTUITION */}
          {selectedWeek.id === 8 && (
            <div className="space-y-6">
              {/* Beginner Overview Card */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                  <span>🌱</span> Week 8 in Plain English: How Smart Mechanism Design Stops Companies from Overpaying or Cheating
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm">
                  In Week 7, we focused on how individual bidders should shade or reveal their private values. In Week 8, we step into the shoes of the <strong>Mechanism Designer</strong> (the procurement director, the government auctioneer, or digital ad platforms like Google). We tackle the two biggest real-world auction failures: <strong>The Winner&apos;s Curse</strong> (bidders going bankrupt because they overpaid for shared assets) and <strong>Bid-Rigging Cartels</strong> (contractors secretly colluding to steal public money).
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs space-y-1">
                    <strong className="text-emerald-900 block font-bold">1. Cartel Busting</strong>
                    <p className="text-slate-600 text-[11px]">
                      Open auctions protect bidding rings through visible retaliation; switching to sealed bids creates an irresistible urge to cheat, destroying the cartel from within!
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs space-y-1">
                    <strong className="text-emerald-900 block font-bold">2. Optimal Reserve Prices</strong>
                    <p className="text-slate-600 text-[11px]">
                      Setting r* = (V_max + v_0) / 2 balances higher clearing prices against unsold inventory risk—regardless of how many bidders compete.
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs space-y-1">
                    <strong className="text-emerald-900 block font-bold">3. Digital Ad Auctions (GSP)</strong>
                    <p className="text-slate-600 text-[11px]">
                      In Google search ad auctions, truthful bidding is NOT dominant: advertisers deliberately shade bids to win lower slots at steep per-click discounts.
                    </p>
                  </div>
                </div>

                {/* Interactive Simulator Embedded */}
                <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    Interactive Mechanism Design Lab: Cartels, Optimal Reserves & Google GSP Ads
                  </div>
                  <MechanismDesignSimulator />
                </div>
              </div>

              {/* Beginner Pitfall Alert */}
              <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <span>⚠️</span> Beginner Pitfall Alert: &quot;Is an Open Ascending Auction Always Superior to a Sealed Bid?&quot;
                </div>
                <div className="text-xs text-slate-700 space-y-2">
                  <p>
                    <strong>NO! It depends fundamentally on which market failure you fear more:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong>If you fear the Winner&apos;s Curse (common values):</strong> Open ascending (English) auctions are superior because seeing rivals drop out reveals information dynamically, comforting bidders and driving up bids.
                    </li>
                    <li>
                      <strong>If you fear Bid-Rigging Cartels (corruption &amp; collusion):</strong> Open ascending auctions are disastrous because rings can instantly monitor and punish defectors. You must switch to First-Price Sealed-Bid (FPSB) to incentivize rogue cartel members to break rank!
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* WEEKS 11+ EXECUTIVE MODULES OVERVIEW */}
          {selectedWeek.id > 10 && (
            <div className="space-y-6">
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                  <span>🌱</span> Week {selectedWeek.id} in Plain English: {selectedWeek.title}
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm leading-relaxed">
                  {selectedWeek.recap?.intro || "Applied strategic game theory framework for executive decision analysis."}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  {selectedWeek.coreConcepts.slice(0, 3).map((concept, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                      <strong className="text-emerald-900 block mb-1">Pillar {idx + 1}</strong>
                      {concept}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <h3 className="font-bold text-slate-900 text-sm">Key Executive Models for Week {selectedWeek.id}:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {selectedWeek.coreConcepts.map((concept, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                      <div className="font-bold text-blue-900">{concept}</div>
                      <p className="text-slate-600 text-[11px]">
                        Applied strategic game theory framework for executive decision analysis.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* WEEK 9 BEGINNER OVERVIEW & INTUITION */}
          {selectedWeek.id === 9 && (
            <div className="space-y-6">
              {/* Beginner Overview Card */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                  <span>🌱</span> Week 9 in Plain English: Bargaining and Negotiation — Surplus, Patience, and Deal Structure
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm">
                  In Week 8, we studied how sellers design auctions for multiple competing buyers. In Week 9, we sit across the table in a <strong>bilateral negotiation</strong>. When two parties can create a cooperative surplus <strong>F</strong> (such as an M&amp;A merger, a fintech licensing deal, or a joint venture) that exists only if they shake hands, the central strategic question is: <strong>How should the value be split?</strong> We learn why an equal 50–50 split is only a benchmark, how patience (the discount factor &delta;) translates directly into bargaining power, and how smart executives bundle non-price terms to enlarge the pie.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs space-y-1">
                    <strong className="text-emerald-900 block font-bold">1. Disagreement Points (BATNA)</strong>
                    <p className="text-slate-600 text-[11px]">
                      Your outside option sets your baseline floor. Parties split only the <em>net surplus</em> [F - (d₁ + d₂)]. Improving your BATNA transfers value dollar-for-dollar from your opponent&apos;s pocket!
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs space-y-1">
                    <strong className="text-emerald-900 block font-bold">2. Patience is Power (Rubinstein)</strong>
                    <p className="text-slate-600 text-[11px]">
                      In alternating offers, the party who can afford to wait captures the lion&apos;s share. A startup with 3 months of cash runway loses 90% of the pie to a patient bank.
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs space-y-1">
                    <strong className="text-emerald-900 block font-bold">3. Multi-Issue Package Trades</strong>
                    <p className="text-slate-600 text-[11px]">
                      Arguing over price alone is a zero-sum trap. Bundling territorial exclusivity, milestone cash advances, and warranties expands the total surplus beyond fixed constraints.
                    </p>
                  </div>
                </div>

                {/* Interactive Simulator Embedded */}
                <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                    Interactive Bargaining Lab: Nash Solutions, Backward Induction, Rubinstein &amp; Package Deals
                  </div>
                  <BargainingSimulator />
                </div>
              </div>

              {/* Beginner Pitfall Alert */}
              <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <span>⚠️</span> Beginner Pitfall Alert: &quot;Isn&apos;t a 50–50 Split Always Fair and Inevitable?&quot;
                </div>
                <div className="text-xs text-slate-700 space-y-2">
                  <p>
                    <strong>NO! A naive 50–50 split of the gross pie ignores real strategic power:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong>Threat Point Asymmetry:</strong> If Party A already has an outside offer worth $40M and Party B has $0, splitting a $50M pie 50–50 would give Party A $25M (worse than walking away!). The Nash solution splits the <em>net surplus</em> ($10M) 50–50, so Party A gets $40M + $5M = $45M.
                    </li>
                    <li>
                      <strong>Patience Asymmetry:</strong> In alternating offers, if one party has a ticking clock (cash burn, debt covenant deadline), the patient party can credibly reject offers until the desperate party yields almost everything.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* WEEK 10 BEGINNER OVERVIEW & INTUITION */}
          {selectedWeek.id === 10 && (
            <div className="space-y-6">
              {/* Beginner Overview Card */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                  <span>🌱</span> Week 10 in Plain English: Asymmetric Information — Adverse Selection, Moral Hazard, Signalling &amp; Screening
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm">
                  Before bargaining over how to split value (Week 9), ask a more basic question: <strong>do both sides even know the same relevant facts?</strong> When sellers know true quality better than buyers, or employees know their true effort better than employers, markets can collapse or incentives can backfire. Week 10 gives you the structural diagnosis to distinguish <strong>hidden types before a contract</strong> from <strong>hidden actions after a contract</strong>—and design warranties, contracts, and pay systems that actually work.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs space-y-1">
                    <strong className="text-emerald-900 block font-bold">1. The Lemons Spiral (Market Unraveling)</strong>
                    <p className="text-slate-600 text-[11px]">
                      Suppose 50% of used phones are worth HK$10,000 and 50% are worth HK$2,000. Buyers offer the average (HK$6,000). Good sellers refuse to sell at a discount and exit—leaving only HK$2,000 lemons!
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs space-y-1">
                    <strong className="text-emerald-900 block font-bold">2. Timing Test: Type vs. Action</strong>
                    <p className="text-slate-600 text-[11px]">
                      <strong>Adverse Selection</strong> happens <em>before</em> the deal (hidden quality &rarr; fix with signals, screening, or certification). <strong>Moral Hazard</strong> happens <em>after</em> the deal (hidden effort &rarr; fix with input monitoring or output pay).
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs space-y-1">
                    <strong className="text-emerald-900 block font-bold">3. Costly Signalling &amp; Screening</strong>
                    <p className="text-slate-600 text-[11px]">
                      Cheap talk fails because low-quality imitators copy it. A credible signal (like a free replacement warranty) must be <strong>strictly cheaper</strong> for a reliable seller than for a low-quality copycat.
                    </p>
                  </div>
                </div>

                {/* Interactive Simulator Embedded */}
                <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                    Interactive Asymmetric Information Lab: Lemons Unraveling, Signalling, Screening &amp; Moral Hazard
                  </div>
                  <AsymmetricInfoSimulator />
                </div>
              </div>

              {/* Beginner Pitfall Alert */}
              <div className="border border-amber-200 bg-amber-50/40 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <span>⚠️</span> Beginner Pitfall Alert: &quot;Can&apos;t We Just Price at Average Quality or Spend Big on Ads?&quot;
                </div>
                <div className="text-xs text-slate-700 space-y-2">
                  <p>
                    <strong>NO! Two classic executive mistakes break asymmetric-information markets:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong>Treating Pool Quality as Fixed After Exit:</strong> Buyers cannot keep assuming 50% high quality once the offer price drops below high-quality sellers&apos; reservation value. Price affects participation, and participation changes the expected quality behind the next price.
                    </li>
                    <li>
                      <strong>Mistaking Any Expensive Spend for a Credible Signal:</strong> Flashy advertising costs the same for a 40%-defect imitator and a 5%-defect brand, so it creates a <em>pooling</em> outcome where buyers learn nothing. Only actions with differential cost (like a replacement warranty) separate quality—and you must still guard against <em>new</em> moral hazard (buyer carelessness).
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* WEEKS 0, 1, 2, 3 BEGINNER INTUITION */}
          {selectedWeek.id < 4 && (
            <div className="space-y-6">
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                  <span>🌱</span> Week {selectedWeek.id} in Plain English: {selectedWeek.title}
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm">
                  {selectedWeek.id === 0 && "In traditional business analysis, managers often ask: 'What is the best product or price for our company?' Game theory teaches us that this question is incomplete! The real question is: 'When we launch this product or discount, how will our competitors react, and what will that equilibrium look like?'"}
                  {selectedWeek.id === 1 && "The fundamental lesson of Week 1 is that individual rationality can lead to collective ruin. Even when both competitors know they would be far better off maintaining high prices or not spamming coupons, the private incentive to undercut the rival traps both in a destructive price war."}
                  {selectedWeek.id === 2 && "Sequential games teach you to look at the end of the story first. When you negotiate, make an investment, or launch a product sequentially, don't ask what feels good today. Ask: 'At the final stage, what will the other person be forced to do?' Then plan your first step based on that foresight."}
                  {selectedWeek.id === 3 && "In simultaneous games, you must make your move without seeing what rivals did. A Nash Equilibrium is the strategic center of gravity: a combination of moves where nobody has any regret after the choices are revealed. If you are not in a Nash equilibrium, someone will inevitably deviate to exploit the other!"}
                </p>

                {/* Plain English Takeaways */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  {selectedWeek.id === 0 && (
                    <>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">1. Not a Solo Maze</strong>
                        Competitive strategy is not an optimization puzzle with fixed rules; your rivals are intelligent agents trying to outthink you.
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">2. Diagnostic Discipline</strong>
                        Diagnose before prescribing: specify players, strategies, and exact payoff consequences before taking action.
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">3. Avoid Unforced Blunders</strong>
                        Game theory’s greatest value is preventing fatal strategic errors, like starting a price war you can't win.
                      </div>
                    </>
                  )}
                  {selectedWeek.id === 1 && (
                    <>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">1. The Prisoner's Dilemma</strong>
                        Both players have a dominant incentive to defect, producing a worse outcome than mutual cooperation.
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">2. Price War Trap</strong>
                        Cutting price attracts customers today, but triggers retaliation tomorrow, leaving both firms with diminished margins.
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">3. Communication Limits</strong>
                        Talk without enforceable contracts does not solve defection: each firm still has a private temptation to break promises.
                      </div>
                    </>
                  )}
                  {selectedWeek.id === 2 && (
                    <>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">1. Look Forward, Reason Back</strong>
                        Always start analyzing at the final decision branch to prune non-credible future paths.
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">2. First-Mover Advantage</strong>
                        Moving first helps when you can pre-empt scarce resources or commit to aggressive scale.
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">3. Second-Mover Advantage</strong>
                        Moving second helps when following lets you copy proven innovations at zero R&D risk.
                      </div>
                    </>
                  )}
                  {selectedWeek.id === 3 && (
                    <>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">1. Best-Response Analysis</strong>
                        For each move your rival could pick, underline your highest payoff. Intersections reveal Nash equilibria.
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">2. Pruning Dominated Moves</strong>
                        Never play a dominated action—no matter what the rival does, another move is strictly superior.
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-200 shadow-2xs">
                        <strong className="text-emerald-900 block mb-1">3. Coordination Games</strong>
                        Some games have multiple equilibria (e.g. driving on the left vs right); focal points determine which one emerges.
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* WEEK 0 STORY */}
              {selectedWeek.id === 0 && (
                <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <span>📖</span> The Story of the Price Cut That Broke the Market
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm">
                    Imagine an executive who notices quarterly sales dipped 5%. A junior analyst recommends: <em>"If we drop our unit price from $10 to $8, classical economics says sales volume will jump 25%, and our revenue will grow by $50,000!"</em>
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
                    <div className="bg-red-50/60 border border-red-200 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-bold text-red-900 text-sm">The Solo-Player Blindspot (Traditional Thinking)</div>
                      <p className="text-slate-700">
                        The analyst treats the market like a weather forecast: passive and non-reactive. They assume competitors will just sit there and watch their customers leave.
                      </p>
                      <div className="bg-white p-2.5 rounded border border-red-200 text-[11px] text-red-800 font-medium">
                        Fatal Error: Treating active, intelligent rivals as frozen background parameters.
                      </div>
                    </div>
                    <div className="bg-emerald-50/60 border border-emerald-200 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-bold text-emerald-900 text-sm">The Game-Theoretic Diagnosis (Strategic Thinking)</div>
                      <p className="text-slate-700">
                        A game theorist immediately asks: <em>"When we cut price to $8, what is the rival's best response?"</em> The rival cuts to $7.90 within hours! Volume doesn't rise, but margins collapse for both firms.
                      </p>
                      <div className="bg-white p-2.5 rounded border border-emerald-200 text-[11px] text-emerald-800 font-medium">
                        Golden Rule: Never assess an action by its immediate effect alone—assess it by the equilibrium it creates!
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* WEEK 1 STORY */}
              {selectedWeek.id === 1 && (
                <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <span>📖</span> The Story of the Two Corner Gas Stations
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm">
                    Two gas stations sit directly opposite each other on a highway. Both could sell fuel at <strong>$4.00/gallon</strong> and make $10,000 profit each week. But both owners are smart, rational people.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
                    <div className="bg-red-50/60 border border-red-200 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-bold text-red-900 text-sm">The Irresistible Temptation (Dominant Strategy)</div>
                      <p className="text-slate-700">
                        Station A thinks: <em>"If Station B stays at $4.00, I can cut to $3.60 and steal 80% of highway drivers, making $14,000! If Station B cuts to $3.60, I MUST cut to $3.60 too or I go bankrupt!"</em>
                      </p>
                      <div className="bg-white p-2.5 rounded border border-red-200 text-[11px] text-red-800 font-medium">
                        No matter what Station B does, cutting price is Station A's strictly dominant move!
                      </div>
                    </div>
                    <div className="bg-amber-50/60 border border-amber-200 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-bold text-amber-900 text-sm">The Mutual Ruin (Pareto Inefficiency)</div>
                      <p className="text-slate-700">
                        Because Station B reasons the exact same way, both stations cut to $3.60. Highway drivers split evenly, but now each station makes only $5,000 instead of $10,000!
                      </p>
                      <div className="bg-white p-2.5 rounded border border-amber-200 text-[11px] text-amber-800 font-medium">
                        Individual rationality produces collective disaster. Why cheap talk fails: promises without penalties are broken the moment customers drive up.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* WEEK 2 STORY */}
              {selectedWeek.id === 2 && (
                <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <span>📖</span> The Story of the Acquisition Bluff (Playing Chess in Reverse)
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm">
                    A tech giant offers a startup founder $5M to acquire their AI product. The founder considers rejecting the offer to demand $8M, threatening: <em>"Give us $8M or we walk away and compete with you!"</em>
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
                    <div className="bg-blue-50/60 border border-blue-200 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-bold text-blue-900 text-sm">Backward Induction at the Decision Tree End</div>
                      <p className="text-slate-700">
                        To find out if the bluff works, the giant works backward: <em>"Suppose we refuse the $8M. What will the startup founder do at the final branch?"</em>
                      </p>
                      <div className="bg-white p-2.5 rounded border border-blue-200 font-mono text-[11px] space-y-1">
                        <div>• If startup walks away: Cash runway = 3 months ⇒ Bankruptcy ($0).</div>
                        <div>• If startup accepts $5M: Payout = $5,000,000.</div>
                        <div className="text-blue-900 font-bold">$5M &gt; $0 ⇒ The founder will accept $5M when cornered! The threat to walk away is non-credible!</div>
                      </div>
                    </div>
                    <div className="bg-emerald-50/60 border border-emerald-200 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-bold text-emerald-900 text-sm">The Subgame Perfect Lesson</div>
                      <p className="text-slate-700">
                        The tech giant stands firm at $5M. The founder is forced to accept. By looking forward and reasoning backward, the giant prunes away the hollow threat before making a counter-offer.
                      </p>
                      <div className="bg-white p-2.5 rounded border border-emerald-200 text-[11px] text-emerald-800 font-medium">
                        Kuhn's Rule: Evaluate what choices remain when the final gun is on the table, not what is promised at the cocktail party.
                      </div>
                    </div>
                  </div>

                  {/* Interactive Visual Game Tree Diagram */}
                  <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                      Interactive Game Tree: Step-by-Step Backward Induction
                    </div>
                    <GameTreeDiagram initialPresetId="acquisition_bluff" />
                  </div>
                </div>
              )}

              {/* WEEK 3 STORY */}
              {selectedWeek.id === 3 && (
                <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <span>📖</span> The Secret Fall Product Keynote: Finding Nash Equilibrium
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm">
                    Two smartphone makers (Alpha & Beta) must schedule their annual launch events for either September or October without knowing the rival's secret date.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-bold text-slate-900 text-sm">The Best-Response Underline Method</div>
                      <p className="text-slate-700">
                        If Beta picks September: Alpha's best response is October (to own the news cycle alone, earning $80M instead of splitting $40M). If Beta picks October: Alpha's best response is September ($80M).
                      </p>
                      <div className="bg-white p-2.5 rounded border border-slate-200 font-mono text-[11px] text-slate-800">
                        (September, October) and (October, September) both have intersecting best responses!
                      </div>
                    </div>
                    <div className="bg-purple-50/60 border border-purple-200 rounded-lg p-4 space-y-2 text-xs">
                      <div className="font-bold text-purple-900 text-sm">What Makes It a Nash Equilibrium?</div>
                      <p className="text-slate-700">
                        Suppose Alpha picked September and Beta picked October. When the announcements go public, neither CEO regrets their choice! Neither wants to unilaterally switch to the rival's month.
                      </p>
                      <div className="bg-white p-2.5 rounded border border-purple-200 text-[11px] text-purple-900 font-medium">
                        Nash Equilibrium is the "Resting State" of business: Once reached, nobody moves unless external conditions change.
                      </div>
                    </div>
                  </div>

                  {/* Interactive Payoff Matrix: Dominance Solvability & IESDS */}
                  <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                      Interactive Payoff Matrix: Dominance Solvable Games & IESDS Elimination
                    </div>
                    <DominanceSolvableMatrix initialPresetId="classic_3x3" />
                  </div>
                </div>
              )}

              {/* Intuitive Breakdown */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <h3 className="font-bold text-slate-900 text-sm">Key Mental Models for Week {selectedWeek.id}:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {selectedWeek.coreConcepts.map((concept, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                      <div className="font-bold text-blue-900">{concept}</div>
                      <p className="text-slate-600 text-[11px]">
                        A foundational concept in strategic decision-making and business game theory.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BEGINNER SELF-CHECK MINI QUIZ */}
          <div className="border border-indigo-200 bg-indigo-50/40 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="font-bold text-indigo-950 text-sm flex items-center gap-1.5">
                <span>🎯</span> Beginner Quick Check: Test Your Intuition!
              </div>
              <span className="text-[11px] text-indigo-700 font-medium">Instant Feedback & Explanation</span>
            </div>

            {selectedWeek.id === 7 && (
              <div className="space-y-4 text-xs">
                {/* Question 1 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: In a second-price sealed-bid (Vickrey) private-value auction, you value an asset at $100. Why does submitting a truthful bid of exactly $100 weakly dominate submitting an underbid such as $80?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "An underbid never lowers what you pay when you win (since you pay the rival's bid), but risks losing the item whenever the highest competitor bids between $80 and $100 where winning would have yielded positive surplus.",
                      "Because underbidding triggers an automatic fine from the auctioneer.",
                      "Because in a second-price auction, the winner is forced to pay their own submitted bid.",
                      "Underbidding is actually optimal whenever there are more than two bidders."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In a second-price auction, your bid determines whether you win, while the rival's bid determines what you pay. Lowering your bid from $100 to $80 does not reduce your price if you win (you still pay the rival's bid r). However, if the highest rival bid r is between $80 and $100, bidding $80 causes you to lose an asset that would have yielded positive surplus ($100 - r &gt; 0)!
                    </div>
                  )}
                </div>

                {/* Question 2 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q2: In a first-price sealed-bid auction with 4 symmetric, risk-neutral bidders whose private values are uniformly distributed over [0, $120], your private valuation is $100. What is your optimal equilibrium bid, and what trade-off does it solve?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Bid $75; it maximizes expected profit by balancing the probability of winning against the profit margin conditional on winning, following b*(v) = [(n-1)/n] · v = (3/4) · $100.",
                      "Bid $100; bidding true value is always optimal in any sealed-bid auction format.",
                      "Bid $50; with 4 bidders, you should always shade your bid by half.",
                      "Bid $120; bidding the maximum valuation guarantees winning at minimal cost."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q2"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q2"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In a first-price auction, the winner pays their own bid. Bidding your true value ($100) gives zero surplus upon winning. The optimal equilibrium bid for n symmetric risk-neutral bidders with uniform values is b*(v) = [(n-1)/n] · v = [(4-1)/4] · $100 = (3/4) · $100 = $75. This peak balances the win probability (75/120)³ with the margin ($100 - $75 = $25).
                    </div>
                  )}
                </div>

                {/* Question 3 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q3: Under what set of benchmark economic conditions do the four canonical auction formats (First-Price, Second-Price, English, Dutch) generate the exact same expected seller revenue?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Risk-neutral bidders, symmetric competitors, independent private values (IPV), and efficient allocation to the highest-valuing bidder.",
                      "Risk-averse bidders, common values, unlimited reserve prices, and secret side-deals.",
                      "Monopoly sellers, complete information about competitor values, and English auction rules only.",
                      "Revenue equivalence only holds when there are exactly two bidders and all bids are public."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q3"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q3"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! The Revenue Equivalence Theorem (Vickrey 1961, Riley & Samuelson 1981) proves that all four canonical formats generate identical expected seller revenue if bidders are risk neutral, symmetric, have independent private values (IPV), and the item is allocated efficiently to the highest-valuation bidder. If bidders are risk averse, First-Price yields strictly higher revenue!
                    </div>
                  )}
                </div>

                {/* Question 4 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q4: In an auction for an offshore commercial extraction license whose true underlying market value is identical for all bidders, each firm receives a noisy geological estimate. Why is winning this auction dangerous if bidders bid naively based on their unconditional estimates?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Winning reveals that your private estimate was the highest and most optimistic among all competitors; without downward bid shading, the winner systematically overpays relative to true asset value.",
                      "Winning forces the firm to share all proprietary geological data with the government.",
                      "The second-place bidder can legally sue the winner to confiscate the license.",
                      "Extraction licenses automatically lose 50% of their market value the moment they are sold."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q4"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q4"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! The Winner's Curse: In common-value settings, winning is informative. The fact that you won implies every competitor received a lower estimate. If you bid based on your unconditional estimate E[V|s_i], you suffer from adverse selection because E[V | s_i = max_j s_j] &lt; E[V | s_i]. Rational bidding requires conditioning your bid on the event of winning and shading down to prevent post-award losses.
                    </div>
                  )}
                </div>

                {/* Question 5 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q5: An enterprise procurement department solicits bids for critical mission software. Rather than awarding the contract solely to the lowest price bidder, the chief procurement officer uses an announced formula: Total Score = 60% · Price Score + 40% · Quality/Reliability Score. Why is this multi-attribute mechanism superior to a pure lowest-price reverse auction?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Awarding purely on lowest price invites aggressive underbidding by financially fragile suppliers who may default, delay delivery, or compromise technical quality; multi-attribute scoring aligns price competition with delivery reliability.",
                      "Two-dimensional scoring is legally mandated by the World Trade Organization for all purchases above $10,000.",
                      "It guarantees that the highest-priced supplier always wins the contract.",
                      "It completely eliminates the need to evaluate supplier technical credentials."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w7-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w7-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w7-q5"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In enterprise reverse auctions, price is not the only dimension of contract performance. A low bid is valuable only if the supplier possesses the operational capability to deliver the stated specification. Formulaic multi-attribute scoring evaluates price alongside verifiable quality, technical competence, and financial stability to avoid contractor default.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 8 && (
              <div className="space-y-4 text-xs">
                {/* Question 1: Cartels */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: A cartel of three contractors secretly agrees to coordinate bids on a $50M infrastructure project. Why does an open ascending auction protect the cartel, while a First-Price Sealed-Bid (FPSB) auction destroys it?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "In an open auction, any defection is visible immediately, allowing instant counter-bidding that destroys the cheater's profit; in a sealed-bid auction, bids are confidential until opened, giving each member an irresistible incentive to secretly overbid and steal the contract.",
                      "Open ascending auctions are monitored by government auditors, whereas sealed-bid auctions are not subject to antitrust laws.",
                      "Because sealed-bid auctions prohibit contractors from submitting bids that end in non-zero digits.",
                      "Because open ascending auctions mathematically guarantee equal profits to all participating companies."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In an open ascending auction, monitoring is instantaneous. If a cartel partner defects, the designated winner sees it on the board and immediately bids up to valuation, wiping out the defector&apos;s gains. In FPSB, bids are submitted in confidential envelopes. A member who secretly bids slightly higher wins the contract immediately upon opening, leaving partners with no chance to retaliate retroactively.
                    </div>
                  )}
                </div>

                {/* Question 2: Reserve Price */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q2: In a private-value auction where buyer valuations are uniformly distributed between $0 and $100,000, and the seller&apos;s valuation of keeping the unsold asset is $0, what is the seller&apos;s revenue-maximizing reserve price (r*)?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "r* = $50,000; setting r* = (V_max + v_0)/2 maximizes expected revenue by balancing price extraction against unsold inventory risk, independent of bidder count.",
                      "r* = $0; setting any positive reserve price risks leaving the item unsold and is always suboptimal when seller cost is $0.",
                      "r* = $100,000; the seller should only sell if a bidder pays the maximum possible valuation.",
                      "r* = $25,000; the reserve price should always be set at one-fourth of the maximum valuation."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q2"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q2"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Under Myerson&apos;s optimal auction framework, expected revenue E[R(r)] = r · (1 - r/V_max). Differentiating with respect to r gives dE/dr = 1 - 2r/V_max = 0, which yields r* = V_max / 2 = $50,000. Even though a positive reserve creates a positive risk of no sale, the revenue gain on successful transactions outweighs that cost.
                    </div>
                  )}
                </div>

                {/* Question 3: GSP Search Ads */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q3: In a Generalized Second Price (GSP) keyword search ad auction, Slot 1 generates 200 clicks/hr and Slot 2 generates 120 clicks/hr. Firm A values clicks at $10, Firm B bids $8, and Firm C bids $4. Why is truthful bidding (b_A = $10) NOT a dominant strategy for Firm A?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Bidding $10 wins Slot 1 and yields profit (200)·($10 - $8) = $400/hr; shading bid to $7 wins Slot 2 and yields profit (120)·($10 - $4) = $720/hr, proving that conceding top position can be strictly more profitable.",
                      "Because search engines penalize advertisers who submit integer dollar bids.",
                      "Because under GSP rules, the advertiser with the highest bid is forced to pay for all impressions across the entire internet.",
                      "Truthful bidding is actually always a dominant strategy in all second-price auction variants."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q3"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q3"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In single-item Vickrey auctions, your bid only determines whether you win. In multi-slot position auctions, your bid determines WHICH slot you receive. If Slot 2 offers a sufficiently steep per-click discount relative to its click volume reduction, intentionally shading below rival B yields $720/hr vs $400/hr, breaking truthful dominance.
                    </div>
                  )}
                </div>

                {/* Question 4: Milgrom-Weber Linkage */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q4: In common-value auctions (such as oil exploration or spectrum licenses), what does the Milgrom-Weber Linkage Principle demonstrate regarding auction formats?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Open ascending auctions yield higher expected seller revenue than sealed-bid auctions because observing competitor dropouts reveals information that mitigates the Winner&apos;s Curse, allowing bidders to bid more aggressively.",
                      "First-price sealed-bid auctions always yield higher seller revenue regardless of valuation structure.",
                      "Information revelation always causes bidders to collude and pay zero to the seller.",
                      "The Winner&apos;s Curse only occurs when there is exactly one bidder in the auction."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q4"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q4"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! The Linkage Principle states that the more information revealed during the bidding process, the higher the seller&apos;s expected revenue. In open English auctions, dropouts dynamically aggregate rivals&apos; private signals, comforting remaining bidders that their high estimates are not completely baseless, allowing them to shade less defensively.
                    </div>
                  )}
                </div>

                {/* Question 5: Spectrum SMRA */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q5: Why do governments utilize Simultaneous Multi-Round Ascending (SMRA) auctions rather than sequential single-item auctions to sell radio spectrum?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because spectrum bands have geographic complementarities; sequential auctions create 'exposure risk' where a firm wins one region at a high price but loses adjacent regions, leaving it with stranded network assets.",
                      "Because SMRA auctions can be completed in less than 30 seconds via high-frequency algorithms.",
                      "Because sequential auctions are mathematically incompatible with digital telecommunications.",
                      "Because SMRA forces all bidding firms to charge identical consumer prices for mobile phone service."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w8-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w8-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w8-q5"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Complementary goods (like adjacent spectrum licenses where Region A + Region B together are worth more than individual pieces) create exposure risk in sequential auctions. SMRA keeps all licenses open simultaneously across multiple rounds, giving carriers the visibility to assemble viable regional networks without the danger of stranded capital.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 9 && (
              <div className="space-y-4 text-xs">
                {/* Question 1: Nash Bargaining */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: Two firms negotiate a joint venture generating $100M in cooperative surplus (F = $100M). Firm A&apos;s disagreement payoff is d₁ = $20M and Firm B&apos;s is d₂ = $10M. Under the symmetric Nash Bargaining Solution (equal weights α = 0.5), what is the division of surplus, and what occurs if Firm A improves its fallback option to d₁ = $30M?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Originally Firm A receives $55M and Firm B receives $45M; when d₁ rises to $30M, Firm A receives $60M and Firm B receives $40M, transferring $5M directly from Firm B to Firm A.",
                      "Both firms always split the $100M pie 50-50 ($50M each) because outside options are irrelevant once negotiation begins.",
                      "Firm A receives $20M and Firm B receives $10M, while the remaining $70M is lost to friction.",
                      "Firm A receives $70M and Firm B receives $30M because Firm A's fallback is twice as large."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! The symmetric Nash Bargaining Solution splits the net surplus [F - (d₁ + d₂)] equally: x₁* = d₁ + [F - d₁ - d₂]/2. Initially, net surplus is $100M - $30M = $70M ($35M each), giving Firm A $20M + $35M = $55M and Firm B $10M + $35M = $45M. When d₁ rises to $30M, net surplus becomes $60M ($30M each). Firm A now gets $30M + $30M = $60M and Firm B gets $10M + $30M = $40M. Improving your BATNA transfers value dollar-for-dollar from your counterpart&apos;s baseline.
                    </div>
                  )}
                </div>

                {/* Question 2: Finite Alternating Offers */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q2: In a 2-round bargaining game over $100M with discount factor δ = 0.80, Player 1 proposes in Round 1. If rejected, Player 2 makes a take-it-or-leave-it offer in Round 2. What proposal does Player 1 make in Round 1, and what is the outcome?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Player 1 offers Player 2 $80M and keeps $20M in Round 1; Player 2 accepts immediately because $80M today matches the present value of waiting for Round 2 ($100M × 0.80).",
                      "Player 1 offers $0 and keeps $100M; Player 2 accepts because something is better than nothing.",
                      "Player 1 offers $50M, but Player 2 rejects to capture the entire pie in Round 2.",
                      "Negotiations always break down in Round 1 and proceed to Round 2 where both receive $0."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q2"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q2"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! By backward induction, in Round 2 Player 2 holds terminal proposal power and demands all $100M. In Round 1, Player 2 discounts that future $100M to δ · $100M = $80M. Player 1 must offer Player 2 at least $80M to induce acceptance. Player 1 keeps the remaining $20M, and agreement is reached in Round 1 without delay.
                    </div>
                  )}
                </div>

                {/* Question 3: Rubinstein Asymmetric Patience */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q3: A fintech startup with 3 months of cash runway (δ₁ = 0.50) negotiates a strategic $100M partnership with a commercial bank (δ₂ = 0.95) under infinite-horizon alternating offers. If the startup proposes first, what share does it capture under x₁* = (1 - δ₂) / (1 - δ₁ · δ₂)?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "The startup captures approximately 9.52% ($9.52M), while the bank extracts 90.48% ($90.48M); extreme impatience severely erodes bargaining power because delay is far more costly for the startup.",
                      "The startup captures 50% ($50M) because the first proposal always equalizes payoffs.",
                      "The startup captures 95% ($95M) because the first proposer extracts the counterparty's discount factor.",
                      "Negotiations continue forever with no deal ever being signed."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q3"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q3"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Evaluating Rubinstein&apos;s formula: x₁* = (1 - 0.95) / [1 - (0.50 × 0.95)] = 0.05 / 0.525 ≈ 9.52%. Even with the first-mover advantage, the startup&apos;s severe impatience allows the bank to credibly wait and demand over 90% of the joint value.
                    </div>
                  )}
                </div>

                {/* Question 4: Frictionless Limit */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q4: In Rubinstein alternating offers with symmetric discount factor δ, the first proposer gets x₁* = 1 / (1 + δ). What happens as the time interval between offer rounds approaches zero (δ → 1)?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "The first-mover advantage vanishes and both shares converge exactly to 50–50 (x₁* → 0.5, x₂* → 0.5), micro-founding Nash's axiomatic 50–50 split as the dynamic limit of frictionless bargaining.",
                      "The first proposer captures 100% of the pie because rapid offers eliminate the responder's reaction window.",
                      "Both parties get 0% because instantaneous counteroffers cause an infinite loop.",
                      "The responder captures 100% of the pie because later movers always hold superior information."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q4"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q4"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! When &delta; &lt; 1, 1/(1+&delta;) &gt; &delta;/(1+&delta;), giving the first mover a premium. But as delay between rounds shrinks to zero (&delta; &rarr; 1), lim(&delta; &rarr; 1) 1/(1+&delta;) = 1/2 = 50%. Rubinstein proved that Nash&apos;s static 50–50 axiomatic split is the natural equilibrium of frictionless alternating bargaining!
                    </div>
                  )}
                </div>

                {/* Question 5: Package Trades */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q5: Why does restructuring a deadlocked negotiation over a single price into a multi-attribute package deal (exclusivity, payment milestones, support warranties) resolve an impasse?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "By trading terms where parties have asymmetric valuation tradeoffs (giving high-value, low-cost concessions to each side), the total cooperative surplus expands, creating a positive ZOPA where both sides gain.",
                      "Because multi-issue contracts legally force the buyer to accept the seller's original asking price.",
                      "Because adding contract pages exhausts the counterparty's legal team into giving up.",
                      "Because package bundling guarantees that price becomes completely free for both parties."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w9-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w9-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w9-q5"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Single-issue price bargaining is strictly zero-sum: any dollar gained by one is lost by the other. Multi-issue packages exploit differences in priorities—trading a term the seller values highly at low cost to the buyer (e.g. upfront milestone cash) for a term the buyer values highly at low cost to the seller (e.g. territory exclusivity)—expanding the total pie F and transforming a negative ZOPA into a win-win contract.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 10 && (
              <div className="space-y-4 text-xs">
                {/* Question 1: Lemons Unraveling */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: In a used smartphone market, 50% of devices are High Quality (worth HK$10,000 to buyers) and 50% are Low Quality (worth HK$2,000). High-quality sellers will not sell below HK$7,500, while low-quality sellers accept anything above HK$1,500. If buyers offer the initial pool average (HK$6,000), what equilibrium price emerges?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "HK$2,000 — high-quality sellers exit because HK$6,000 < HK$7,500, leaving only low-quality phones so buyers lower their bid to HK$2,000.",
                      "HK$6,000 — half of buyers are happy to overpay on average, keeping high-quality sellers in the market.",
                      "HK$7,500 — buyers automatically match the minimum price needed by high-quality sellers.",
                      "HK$10,000 — high-quality sellers raise prices until buyers believe every device is flawless."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! At the 50/50 pool expected value E[V] = 0.5(HK$10,000) + 0.5(HK$2,000) = HK$6,000, high-quality owners stay out since HK$6,000 &lt; HK$7,500. Once only HK$2,000 phones remain, rational buyers update their valuation and bid HK$2,000.
                    </div>
                  )}
                </div>

                {/* Question 2: Timing Diagnosis */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q2: A health insurer discovers that applicants who already know they have high medical risk disproportionately buy the most comprehensive policy, while existing policyholders later start skipping preventive checkups because insurance covers bills. Which pairing correctly classifies these two problems?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "High-risk applicants self-selecting before signing is Adverse Selection (ex-ante hidden type); insured customers skipping checkups after signing is Moral Hazard (ex-post hidden action).",
                      "Both are Moral Hazard because customers are maximizing their own utility.",
                      "High-risk applicants signing up is Moral Hazard; skipping checkups afterward is Adverse Selection.",
                      "Both are Signalling failures because policyholders refuse to publish their medical records."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q2"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q2"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Timing is the decisive diagnostic rule: hidden private information <em>before</em> the agreement (hidden type/risk) is Adverse Selection, whereas hidden behavior <em>after</em> the agreement (hidden effort/care) is Moral Hazard.
                    </div>
                  )}
                </div>

                {/* Question 3: Credible Warranty Signalling */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q3: An electronics brand has cut its defect rate to 5%, whereas low-grade imitators suffer a 40% defect rate. Each replacement costs HK$4,000. Why does offering a 2-year free replacement warranty persuade skeptical buyers even without needing complex probability updates?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because expected warranty cost is HK$200 per unit for the 5%-defect brand versus HK$1,600 per unit for the 40%-defect imitator—8× higher—making mimicking unprofitable for low-quality sellers.",
                      "Because a warranty is legally prohibited for low-quality firms unless they pay a government fee.",
                      "Because buyers assume any company that spends more on marketing always builds better hardware.",
                      "Because warranties double the retail price of phones even when defects are zero."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q3"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q3"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Under the single-crossing (differential cost) condition, expected replacement cost is c<sub>H</sub> = 0.05 &times; HK$4,000 = HK$200 versus c<sub>L</sub> = 0.40 &times; HK$4,000 = HK$1,600. A low-quality imitator cannot profitably mimic the warranty if the high-quality price premium lies between HK$200 and HK$1,600.
                    </div>
                  )}
                </div>

                {/* Question 4: Screening & Unintended Consequences */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q4: A bank cannot tell safe borrowers from risky borrowers, so it offers Contract A (low interest rate, high collateral) and Contract B (high interest rate, low collateral). Safe borrowers rarely default, while risky borrowers expect to lose pledged collateral often. What is a major unintended side effect of relying heavily on collateral screening?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Creditworthy but asset-poor borrowers who lack pledgeable wealth may be forced into the high-interest contract or excluded from financing altogether.",
                      "Safe borrowers will deliberately default so the bank takes their high collateral.",
                      "Risky borrowers will earn higher profits than safe borrowers under Contract A.",
                      "Screening guarantees zero credit losses across every macroeconomic downturn."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q4"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q4"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Collateral separates types when safe borrowers are wealthy, because safe borrowers rarely forfeit collateral. However, asset-poor safe borrowers violate the wealth feasibility constraint and cannot post high collateral, causing credit rationing or mispricing.
                    </div>
                  )}
                </div>

                {/* Question 5: Monitoring Inputs vs Rewarding Outputs */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q5: A logistics firm wants to curb driver shirking (moral hazard) after contracts are signed. Instead of auditing daily driving logs (monitoring inputs), management switches to bonuses tied strictly to parcels delivered per hour (rewarding outputs). Which unintended distortion is most likely to appear?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Drivers may game the measured metric—rushing deliveries, driving unsafely, or neglecting unmeasured vehicle maintenance and customer care.",
                      "Supervision costs immediately rise to 100% of revenue because output pay requires constant ride-alongs.",
                      "Drivers become indifferent between high and low bonuses and stop delivering parcels.",
                      "External traffic and weather noise stop affecting measured output completely."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w10-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w10-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w10-q5"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Rewarding narrow outputs economizes on direct monitoring costs, but introduces two risks: external noise (traffic/weather luck shifts risk onto risk-averse workers) and multitask distortion—workers optimize the rewarded metric while neglecting unmeasured dimensions like safety and quality.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 6 && (
              <div className="space-y-4 text-xs">
                {/* Question 1 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: Why does a known, publicly agreed contract termination date (Period T) cause cooperation to unravel through backward induction?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because firms run out of capital after T periods of discounting.",
                      "Because in the final period T there is no future tomorrow to punish cheating, so both defect; anticipating this, both defect at T-1, cascading all the way to Round 1.",
                      "Because antitrust agencies only enforce collusion laws during the final period.",
                      "Because the discount factor becomes mathematically negative at Period T."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! In period T, no future punishment is possible, so discounting is dominant. At T-1, maintaining today cannot protect tomorrow, so both discount. Backward induction cascades all the way to period 1. Sustainable cooperation requires an indefinite horizon without a known final period!
                    </div>
                  )}
                </div>

                {/* Question 2 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q2: In a repeated duopoly pricing game (Cooperation Reward R = 4, Temptation T = 5, Price War Punishment P = 2), what is the minimum discount factor δ* needed to sustain cooperation under Grim Trigger?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "δ ≥ 0.75 (high patience required)",
                      "δ ≥ 1/3 ≈ 0.333 (patience must exceed 33.3%)",
                      "δ ≥ 0.50 (exact 50/50 balance)",
                      "δ ≥ 0.10 (very minimal patience needed)"
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q2"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q2"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! Using the general formula δ* = (T - R) / (T - P) = (5 - 4) / (5 - 2) = 1/3. As long as δ ≥ 1/3, the ongoing future loss from price wars (4 - 2 = 2 per period forever) heavily outweighs the one-period windfall gain from cheating (5 - 4 = 1).
                    </div>
                  )}
                </div>

                {/* Question 3 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q3: In a repeated Prisoner's Dilemma with exact Tit-for-Tat enforcement, what happens after Player 1 unilaterally defects in round 1 against a Tit-for-Tat rival?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "The rival immediately surrenders, giving Player 1 maximum payoff T forever.",
                      "Play alternates between (Discount, Maintain) and (Maintain, Discount), giving Player 1 payoff stream 5, 1, 5, 1... with V_D^(TFT) = (5 + δ)/(1 - δ²).",
                      "Both players permanently receive the mutual punishment payoff P = 2.",
                      "The game immediately ends because Tit-for-Tat cannot handle deviations."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q3", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q3"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q3"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! Because Tit-for-Tat mirrors the rival's previous action, a unilateral defection creates an alternating cycle: in odd periods Player 1 gets T = 5 (D, M), in even periods Player 1 gets S = 1 (M, D). The present value is V_D^(TFT) = (T + δS)/(1 - δ²), yielding cooperation condition δ ≥ (T - R)/(R - S) = 1/3.
                    </div>
                  )}
                </div>

                {/* Question 4 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q4: In an asymmetric repeated partnership where Player 1 has discount threshold δ₁* = 0.35 and Player 2 has δ₂* = 0.55, what is the binding requirement for mutual cooperation?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "δ ≥ min(0.35, 0.55) = 0.35 because the more eager player leads.",
                      "δ ≥ average(0.35, 0.55) = 0.45.",
                      "δ ≥ max(δ₁*, δ₂*) = 0.55; both players' conditions must hold, so Player 2 is the 'weakest link'.",
                      "Cooperation is impossible whenever thresholds are unequal."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q4", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q4"] === oIdx
                            ? oIdx === 2
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q4"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>C</strong>! Because either partner can unilaterally cheat, tacit cooperation requires that neither firm finds cheating profitable. Hence δ ≥ max(δ₁*, δ₂*) = 0.55. The player with higher temptation or lower punishment is the 'weakest link' requiring greater market patience.
                    </div>
                  )}
                </div>

                {/* Question 5 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q5: Why is the Grim Trigger strategy dangerously fragile in real business markets with monitoring noise and demand volatility?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because Grim Trigger has zero tolerance: an innocent macroeconomic demand slump can be mistaken for cheating, triggering permanent price wars that can never be recovered.",
                      "Because Grim Trigger is too lenient and never punishes competitors.",
                      "Because Grim Trigger requires solving complex differential equations during each transaction.",
                      "Because competitors are legally forbidden from retaliating more than once."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w6-q5", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w6-q5"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w6-q5"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In real markets, firms observe outcomes (e.g. drop in orders) with noise. Under Grim Trigger, a single false alarm or recession causes irreversible permanent collapse of cooperation. Real-world alliances use forgiveness conventions, limited-period punishments (Green & Porter), or verified audit mechanisms.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 5 && (
              <div className="space-y-4 text-xs">
                {/* Question 1 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: In the baseline entry game, why does the incumbent accommodate entry even after telling the entrant "we will fight to the death"?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because the incumbent is kind-hearted and prefers sharing.",
                      "Because once entry happens, fighting gives -1 while accommodating gives +2. A rational player picks +2.",
                      "Because the entrant had a legally binding contract.",
                      "Because fighting costs too much in advertising fees only."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w5-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w5-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w5-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! The threat to fight is "cheap talk." When the entrant actually enters, the incumbent compares their payoffs at that exact node: $2 &gt; -1$. Since $2$ is strictly better than $-1$, accommodating is self-enforcing, making the prior threat a bluff.
                    </div>
                  )}
                </div>

                {/* Question 2 */}
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q2: A firm spent $50 million building corporate headquarters last year. Does this historical expenditure act as a credible commitment device to deter market entry?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Yes, because spending $50M proves the firm has deep pockets.",
                      "No, because the $50M is sunk and cancels out of future marginal decisions unless it lowers marginal fighting costs.",
                      "Yes, because competitors will be intimidated by the beautiful building.",
                      "Only if the building has a high resale value on the commercial market."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w5-q2", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w5-q2"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w5-q2"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! The sunk-cost fallacy confuses past money with future credibility. A past expense cancels out of future choices ($u - 50$ vs $v - 50$). To deter entry, CapEx must lower *future marginal costs* of production or introduce penalties for quitting.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 4 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: In the coffee promotion duel, why does the coffee chain promote on Wednesday 75% of the time even though Monday has much higher foot traffic?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because Wednesday coffee beans are cheaper to buy from distributors.",
                      "Because the rival heavily defends Monday (60%), leaving Wednesday largely unguarded and easier to harvest.",
                      "Because the chain wants to confuse its own loyal customers.",
                      "Because mixed strategy equilibria always require an exact 50/50 balance."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w4-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w4-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w4-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! This is the great counter-intuition of mixed strategies: because Monday is lucrative, the rival puts their defensive guard there ($q^* = 60\%$). Anticipating this heavy guard, you promote more on Wednesday ($p^* = 75\%$) to harvest undefended sales!
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 0 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: What is the fundamental difference between an individual decision problem and a strategic game?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Individual decisions always involve numbers, while strategic games never do.",
                      "In a strategic game, the outcome depends on the interacting choices of other intelligent decision-makers who are also strategizing.",
                      "Strategic games can only be played by Fortune 500 CEOs.",
                      "There is no difference; game theory is just normal financial accounting."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w0-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w0-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w0-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! In individual decision analysis (e.g., choosing an umbrella based on rain probability), nature does not care what you do. In game theory, competitors observe, anticipate, and counter your actions.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 1 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: In the classic Prisoner's Dilemma applied to business price competition, why do both firms end up offering heavy discounts?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Because discounting is a strictly dominant strategy for each individual firm: regardless of what the competitor does, offering a discount yields a higher personal market share.",
                      "Because neither firm understands basic arithmetic.",
                      "Because consumers legally compel firms to lower prices.",
                      "Because cooperation has the lowest possible total industry profit."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w1-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w1-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w1-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! Discounting is dominant: if rival stays high, you steal their customers by discounting; if rival discounts, you must discount to survive. Both firms discount, destroying industry profit.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 2 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: How does Backward Induction help solve sequential games?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "By flipping a coin at the starting node.",
                      "By evaluating the final decision nodes first to determine what players will actually choose at the end, then rolling backward to choose the optimal opening move.",
                      "By assuming all players will always cooperate at every stage.",
                      "By ignoring the rules of the game."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w2-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w2-q1"] === oIdx
                            ? oIdx === 1
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w2-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>B</strong>! "Look forward and reason backward." By forecasting the final stage's optimal choices, you can prune non-credible branches and find the Subgame Perfect Equilibrium.
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedWeek.id === 3 && (
              <div className="space-y-4 text-xs">
                <div className="bg-white p-4 rounded-lg border border-indigo-200 space-y-2">
                  <div className="font-bold text-slate-900">
                    Q1: What is the formal definition of a Nash Equilibrium?
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "A strategy profile where no player has an incentive to unilaterally deviate from their chosen action, given what all other players are doing.",
                      "An outcome where both players receive the maximum possible payoff.",
                      "A situation where everyone flips a coin.",
                      "A state that only exists when players sign a legal contract."
                    ].map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectQuiz("w3-q1", oIdx)}
                        className={`w-full text-left p-2 rounded border transition-colors ${
                          quizAnswers["w3-q1"] === oIdx
                            ? oIdx === 0
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                              : "bg-red-50 border-red-300 text-red-900"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    ))}
                  </div>
                  {quizRevealed["w3-q1"] && (
                    <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-950 text-[11px]">
                      <strong>Explanation:</strong> Correct answer is <strong>A</strong>! In a Nash Equilibrium, each player's action is a best response to the other players' actions. No player has individual regrets or incentives to change their move alone.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 2: STEP-BY-STEP MATH & FORMAL GAME PROOFS */}
      {/* ========================================================================= */}
      {learningMode === "formal" && (
        <div className="space-y-6 text-slate-800 text-sm leading-relaxed animate-fadeIn">
          {/* WEEK 10 FORMAL DERIVATIONS */}
          {selectedWeek.id === 10 && (
            <div className="space-y-6">
              {/* Derivation 1: Lemons Unraveling (Discrete & Continuous) */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      1. Formal Derivation: Adverse Selection &amp; Market Unraveling (Discrete &amp; Continuous)
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Proves why endogenous seller exit destroys pooling equilibria in both two-type and continuous Uniform[0, 100] markets.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-blue-100 px-2 py-0.5 rounded text-blue-800 font-bold">
                    Akerlof (1970)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-blue-900">A. Discrete Two-Type Smartphone Market</div>
                    <p className="text-slate-700">
                      Let fraction &lambda; = 0.5 be High Quality (buyer value V<sub>H</sub> = HK$10,000, seller reservation c<sub>H</sub> = HK$7,500) and (1 - &lambda;) = 0.5 be Low Quality (V<sub>L</sub> = HK$2,000, c<sub>L</sub> = HK$1,500).
                    </p>
                    <div className="p-2 bg-white border border-slate-200 rounded font-mono text-[11px] text-slate-900">
                      Pool Value: E[V] = 0.5(10,000) + 0.5(2,000) = HK$6,000<br />
                      Participation Check: p = 6,000 &lt; c<sub>H</sub> = 7,500 &rArr; H exits!<br />
                      Updated Equilibrium: &lambda;&apos; = 0 &rArr; p* = V<sub>L</sub> = HK$2,000
                    </div>
                  </div>

                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-blue-900">B. Continuous Quality q ~ U[0, 100]</div>
                    <p className="text-slate-700">
                      Suppose buyers value quality q at V(q) = q while sellers value their own item at c(q) = &alpha;q (e.g., &alpha; = 0.8 &lt; 1, so gains from trade exist for every q &gt; 0).
                    </p>
                    <div className="p-2 bg-white border border-slate-200 rounded font-mono text-[11px] text-slate-900">
                      At price p, sellers participate iff &alpha;q &le; p &hArr; q &le; p/&alpha;<br />
                      Conditional Buyer Expected Value: E[q | q &le; q&#772;] = q&#772; / 2<br />
                      Equilibrium Fixed Point: p = E[V] = (p / &alpha;) / 2 = p / (2&alpha;)<br />
                      For any &alpha; &gt; 0.5 (e.g., 0.8), p / (2&alpha;) &lt; p &rArr; p* = 0!
                    </div>
                  </div>
                </div>
              </div>

              {/* Derivation 2: Costly Signalling & Separating Equilibrium */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      2. Formal Derivation: Separating Signal Constraints &amp; HK Phone Warranty Math
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Establishes the Incentive Compatibility (IC) inequalities required for a separating equilibrium without Bayes&apos; rule overhead.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-emerald-100 px-2 py-0.5 rounded text-emerald-800 font-bold">
                    Spence (1973)
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs space-y-1.5">
                  <div className="font-bold text-blue-900">Separating Incentive Compatibility (IC) System:</div>
                  <div className="text-slate-800 text-[11px]">
                    Let p<sub>H</sub> be the market price paid for signalled high-quality units, p<sub>L</sub> the baseline price for unsignalled units, and c<sub>H</sub>, c<sub>L</sub> the signal cost per unit for High and Low types:<br />
                    1. High-Type Willingness to Signal: &nbsp; U<sub>H</sub>(s) = p<sub>H</sub> - c<sub>H</sub> &ge; U<sub>H</sub>(n) = p<sub>L</sub> &nbsp; &hArr; &nbsp; (p<sub>H</sub> - p<sub>L</sub>) &ge; c<sub>H</sub><br />
                    2. Low-Type Deterrence Condition: &nbsp; U<sub>L</sub>(n) = p<sub>L</sub> &ge; U<sub>L</sub>(s) = p<sub>H</sub> - c<sub>L</sub> &nbsp; &hArr; &nbsp; (p<sub>H</sub> - p<sub>L</sub>) &le; c<sub>L</sub><br />
                    <span className="text-emerald-800 font-bold">Necessary &amp; Sufficient Separating Window: &nbsp; c<sub>H</sub> &le; (p<sub>H</sub> - p<sub>L</sub>) &le; c<sub>L</sub></span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                    <div className="font-bold text-slate-900">Application: HK Phone 2-Year Free Replacement Warranty (W = HK$4,000)</div>
                    <p className="text-slate-700">
                      Suppose HK Phone upgrades engineering so failure rate drops from 40% to <strong>f<sub>H</sub> = 5%</strong>, while low-grade imitators remain at <strong>f<sub>L</sub> = 40%</strong>. With replacement cost W = HK$4,000:
                    </p>
                    <div className="p-2 bg-emerald-50 border border-emerald-200 rounded font-mono text-emerald-950 font-semibold text-[11px]">
                      c<sub>H</sub> = 0.05 &times; HK$4,000 = HK$200 / unit &nbsp; vs. &nbsp; c<sub>L</sub> = 0.40 &times; HK$4,000 = HK$1,600 / unit (8&times; higher!)
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      Any brand premium &Delta;p &isin; [HK$200, HK$1,600] strictly satisfies both IC constraints, separating HK Phone cleanly. Unintended hazard: <em>buyer carelessness</em> increases effective failure f<sub>H</sub> after purchase &rarr; mitigate via abuse exclusions or modest deductibles.
                    </p>
                  </div>
                </div>
              </div>

              {/* Derivation 3: Screening Menu Design & Wealth Feasibility */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      3. Formal Derivation: Screening Contract Menu &amp; Collateral Wealth Exclusion
                    </h3>
                    <p className="text-slate-600 text-xs">
                      How an uninformed principal (bank/insurer) designs a self-selecting menu and when wealth constraints break first-best screening.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-amber-100 px-2 py-0.5 rounded text-amber-800 font-bold">
                    Rothschild-Stiglitz
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Loan Menu (r, K) = (Interest Rate, Collateral Requirement)</div>
                    <p className="text-slate-700">
                      Let success probabilities satisfy p<sub>S</sub> &gt; p<sub>R</sub> (safe borrowers repay more often than risky borrowers). Expected borrower cost under (r, K) for a unit loan is:
                    </p>
                    <div className="p-2 bg-white border border-slate-200 rounded font-mono text-[11px] text-blue-900">
                      Expected Repayment Cost E[Cost<sub>i</sub>(r, K)] = p<sub>i</sub>(1 + r) + (1 - p<sub>i</sub>)K
                    </div>
                    <p className="text-slate-700">
                      Menu pairs Contract A (low r<sub>A</sub>, high K<sub>A</sub>) with Contract B (high r<sub>B</sub>, low K<sub>B</sub>):
                    </p>
                    <div className="p-2 bg-white border border-slate-200 rounded font-mono text-[11px] text-slate-900">
                      Safe IC: &nbsp; p<sub>S</sub>(1 + r<sub>A</sub>) + (1 - p<sub>S</sub>)K<sub>A</sub> &le; p<sub>S</sub>(1 + r<sub>B</sub>) + (1 - p<sub>S</sub>)K<sub>B</sub><br />
                      Risky IC: &nbsp; p<sub>R</sub>(1 + r<sub>B</sub>) + (1 - p<sub>R</sub>)K<sub>B</sub> &le; p<sub>R</sub>(1 + r<sub>A</sub>) + (1 - p<sub>R</sub>)K<sub>A</sub><br />
                      Feasibility Bound (Asset-Poor Distortion): &nbsp; Collateral K<sub>A</sub> &le; Borrower Liquid Wealth W<sub>i</sub>
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      If a safe borrower has W<sub>S</sub> &lt; K<sub>A</sub>, she cannot choose Contract A and is forced into high-rate Contract B or excluded from credit entirely.
                    </p>
                  </div>
                </div>
              </div>

              {/* Derivation 4: Moral Hazard Contracts & 6-Step Canvas */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      4. Moral Hazard Incentives &amp; The 6-Step Information-Problem Canvas
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Comparing Monitoring Inputs vs. Rewarding Outputs alongside the executive decision checklist.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-purple-100 px-2 py-0.5 rounded text-purple-800 font-bold">
                    Principal-Agent
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                    <div className="font-bold text-slate-900">Monitoring Inputs vs. Rewarding Outputs</div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700 text-[11px]">
                      <li><strong>Monitor Inputs:</strong> High audit/supervision cost M, low agent risk premium, best when output noise &sigma;&sup2; is huge and tasks are multi-dimensional.</li>
                      <li><strong>Reward Outputs (w = &alpha; + &beta;Y):</strong> Saves audit cost M, but shifts variance &beta;&sup2;&sigma;&sup2; onto risk-averse agents and creates <em>multitasking distortion</em> (metric gaming on measured Y while neglecting unmeasured dimensions).</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg space-y-1">
                    <div className="font-bold text-indigo-950">6-Step Information-Problem Canvas</div>
                    <ol className="list-decimal pl-4 space-y-0.5 text-indigo-900 text-[11px]">
                      <li><strong>Hidden Fact:</strong> Identify precisely what one side knows that the other does not.</li>
                      <li><strong>Timing:</strong> Ex-ante hidden type (Adverse Selection) vs. Ex-post hidden action (Moral Hazard).</li>
                      <li><strong>Who Moves First:</strong> Informed signals first vs. Uninformed screens first.</li>
                      <li><strong>Incentive Test:</strong> Does the mechanism separate types/align effort via differential cost?</li>
                      <li><strong>Side Effects:</strong> Check new moral hazard, asset-poor exclusion, or metric gaming.</li>
                      <li><strong>Decision &amp; Safeguard:</strong> Specify final terms + guardrails (deductibles, audits, clauses).</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* WEEK 9 FORMAL DERIVATIONS */}
          {selectedWeek.id === 9 && (
            <div className="space-y-6">
              {/* Derivation 1: Axiomatic Nash Bargaining Solution */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      1. Formal Derivation: Nash Bargaining Solution Maximization x₁* = d₁ + &alpha;(F - d₁ - d₂)
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Proves why maximizing the Nash Product uniquely divides the net surplus proportionally to bargaining power &alpha;.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-blue-100 px-2 py-0.5 rounded text-blue-800 font-bold">
                    Nash (1950)
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs space-y-1.5">
                  <div className="font-bold text-blue-900">Optimization Problem:</div>
                  <div className="text-slate-800 text-[11px]">
                    max (x₁ - d₁)&sup;&alpha; &middot; (x₂ - d₂)&sup1;&macr;&sup&alpha; &nbsp; subject to &nbsp; x₁ + x₂ = F, &nbsp; x₁ &ge; d₁, &nbsp; x₂ &ge; d₂.<br />
                    Where F is total cooperative surplus, d = (d₁, d₂) are threat points, and &alpha; &isin; (0, 1).
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Step 1: Logarithmic Transformation &amp; Constraint Substitution</div>
                    <p className="text-slate-700">
                      Substitute the feasibility constraint x₂ = F - x₁ and take the monotonic natural logarithm &Omega;(x₁) = ln &Pi;(x₁):
                    </p>
                    <div className="p-2 bg-slate-50 rounded font-mono text-blue-900 font-semibold">
                      &Omega;(x₁) = &alpha; &middot; ln(x₁ - d₁) + (1 - &alpha;) &middot; ln(F - x₁ - d₂)
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Step 2: First-Order Condition (FOC)</div>
                    <p className="text-slate-700">
                      Differentiating &Omega;(x₁) with respect to x₁ and setting to zero:
                    </p>
                    <div className="p-2 bg-slate-50 rounded font-mono text-blue-900 font-semibold">
                      d&Omega;/dx₁ = [&alpha; / (x₁ - d₁)] - [(1 - &alpha;) / (F - x₁ - d₂)] = 0
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Step 3: Algebraic Solution &amp; Net Surplus Division</div>
                    <p className="text-slate-700">
                      Cross-multiplying and solving for x₁:
                    </p>
                    <div className="p-2 bg-emerald-50 border border-emerald-200 rounded font-mono text-emerald-900 font-bold space-y-1">
                      <div>&alpha; &middot; (F - x₁ - d₂) = (1 - &alpha;) &middot; (x₁ - d₁)</div>
                      <div>&rArr; &alpha;F - &alpha;d₂ + (1 - &alpha;)d₁ = x₁</div>
                      <div>&rArr; x₁* = d₁ + &alpha; &middot; [F - (d₁ + d₂)]</div>
                      <div>&rArr; x₂* = d₂ + (1 - &alpha;) &middot; [F - (d₁ + d₂)]</div>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      When &alpha; = 0.5 (symmetric bargaining weights), x₁* = d₁ + (F - d₁ - d₂)/2 and x₂* = d₂ + (F - d₁ - d₂)/2.
                    </p>
                  </div>
                </div>
              </div>

              {/* Derivation 2: Finite Alternating Offers */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      2. Formal Derivation: Finite Alternating Offers via Backward Induction (T=1, 2, 3)
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Proves why the party holding final offer power extracts terminal surplus, and how discount factor &delta; disciplines Round 1 proposals.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-purple-100 px-2 py-0.5 rounded text-purple-800 font-bold">
                    Ståhl (1972)
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Case T = 1 (Ultimatum Game)</div>
                    <p className="text-slate-700">
                      Player 1 offers x₂ &ge; 0. Since Player 2 receives 0 upon rejection, Player 2 accepts any x₂ &gt; 0. Subgame perfection yields x₁* = F, x₂* = 0.
                    </p>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Case T = 2 Rounds (P1 proposes Round 1, P2 proposes Round 2)</div>
                    <p className="text-slate-700">
                      In Round 2, Player 2 captures F. In Round 1, that future payoff is discounted to &delta;₂F. To induce acceptance today, Player 1 must offer x₂ = &delta;₂F:
                    </p>
                    <div className="p-2 bg-slate-50 rounded font-mono text-blue-900 font-semibold">
                      x₁* = F &middot; (1 - &delta;₂), &nbsp; x₂* = &delta;₂F &nbsp; (Accepted in Round 1)
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Case T = 3 Rounds</div>
                    <p className="text-slate-700">
                      Round 3 yields F to Player 1. In Round 2, Player 2 offers Player 1 &delta;₁F and keeps F(1 - &delta;₁). In Round 1, Player 1 must offer Player 2 &delta;₂[F(1 - &delta;₁)]:
                    </p>
                    <div className="p-2 bg-emerald-50 border border-emerald-200 rounded font-mono text-emerald-900 font-bold">
                      x₁* = F &middot; [1 - &delta;₂(1 - &delta;₁)] = F &middot; (1 - &delta;₂ + &delta;₁&delta;₂)<br />
                      If &delta;₁ = &delta;₂ = &delta;: &nbsp; x₁* = F &middot; (1 - &delta; + &delta;&sup2;)
                    </div>
                  </div>
                </div>
              </div>

              {/* Derivation 3: Rubinstein Infinite-Horizon Model */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      3. Formal Derivation: Rubinstein Infinite-Horizon Equilibrium x₁* = (1 - &delta;₂) / (1 - &delta;₁&delta;₂)
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Proves the unique stationary subgame perfect equilibrium under infinite alternating offers with asymmetric discount factors.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-emerald-100 px-2 py-0.5 rounded text-emerald-800 font-bold">
                    Rubinstein (1982)
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Step 1: Stationarity &amp; Continuation Indifference Equations</div>
                    <p className="text-slate-700">
                      Let x₁* be Player 1&apos;s share when Player 1 proposes, and y₂* be Player 2&apos;s share when Player 2 proposes. In stationary SPE:
                    </p>
                    <div className="p-2 bg-slate-50 rounded font-mono text-blue-900 font-semibold space-y-1">
                      <div>When P1 proposes: P1 offers P2 exactly &delta;₂y₂* &rArr; x₁* = 1 - &delta;₂y₂*</div>
                      <div>When P2 proposes: P2 offers P1 exactly &delta;₁x₁* &rArr; y₂* = 1 - &delta;₁x₁*</div>
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Step 2: Solving the Simultaneous System</div>
                    <p className="text-slate-700">
                      Substitute y₂* into the equation for x₁*:
                    </p>
                    <div className="p-2 bg-slate-50 rounded font-mono text-blue-900 font-semibold space-y-1">
                      <div>x₁* = 1 - &delta;₂(1 - &delta;₁x₁*) = 1 - &delta;₂ + &delta;₁&delta;₂x₁*</div>
                      <div>x₁*(1 - &delta;₁&delta;₂) = 1 - &delta;₂</div>
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Step 3: Unique Equilibrium Shares</div>
                    <div className="p-2 bg-emerald-50 border border-emerald-200 rounded font-mono text-emerald-900 font-bold space-y-1">
                      <div>x₁* = (1 - &delta;₂) / (1 - &delta;₁&delta;₂)</div>
                      <div>x₂* = 1 - x₁* = [&delta;₂(1 - &delta;₁)] / (1 - &delta;₁&delta;₂)</div>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      If &delta;₁ = &delta;₂ = &delta;, this simplifies to x₁* = 1 / (1 + &delta;) and x₂* = &delta; / (1 + &delta;).
                    </p>
                  </div>
                </div>
              </div>

              {/* Derivation 4: Frictionless Limit Convergence */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      4. Formal Derivation: Frictionless Limit (&delta; &rarr; 1) &amp; Micro-founding Nash 50–50
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Shows how instantaneous non-cooperative bargaining proves Nash&apos;s axiomatic equal split.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-blue-100 px-2 py-0.5 rounded text-blue-800 font-bold">
                    Binmore-Rubinstein-Wolinsky (1986)
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Continuous Time Formulation</div>
                    <p className="text-slate-700">
                      Let the time between offer rounds be &Delta;t. The discount factor is &delta;ᵢ = e&macr;&supr;&supi;&sup;&Delta;&supt; &asymp; 1 - rᵢ&Delta;t as &Delta;t &rarr; 0:
                    </p>
                    <div className="p-2 bg-slate-50 rounded font-mono text-blue-900 font-semibold space-y-1">
                      <div>x₁* = [1 - (1 - r₂&Delta;t)] / [1 - (1 - r₁&Delta;t)(1 - r₂&Delta;t)]</div>
                      <div>&asymp; r₂&Delta;t / [(r₁ + r₂)&Delta;t] = r₂ / (r₁ + r₂)</div>
                    </div>
                    <div className="p-2 bg-emerald-50 border border-emerald-200 rounded font-mono text-emerald-900 font-bold mt-2">
                      lim (&Delta;t &rarr; 0) x₁* = r₂ / (r₁ + r₂)<br />
                      When discount rates are symmetric (r₁ = r₂): &nbsp; lim x₁* = 50%, &nbsp; lim x₂* = 50%
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      The first-mover premium 1/(1+&delta;) - &delta;/(1+&delta;) = (1-&delta;)/(1+&delta;) vanishes completely, establishing Nash&apos;s static 50–50 division as the micro-founded non-cooperative limit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* WEEK 8 FORMAL DERIVATIONS */}
          {selectedWeek.id === 8 && (
            <div className="space-y-6">
              {/* Derivation 1: Myerson Optimal Reserve Price */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      1. Formal Derivation: Myerson&apos;s Revenue-Maximizing Reserve Price r* = (V_max + v_0) / 2
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Proves why sellers must set a reserve price strictly above cost, balancing the probability of sale against surplus extraction.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-blue-100 px-2 py-0.5 rounded text-blue-800 font-bold">
                    Myerson (1981)
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs space-y-1.5">
                  <div className="font-bold text-blue-900">Model Setup:</div>
                  <div className="text-slate-800 text-[11px]">
                    Let buyer private valuations be distributed uniformly on [0, V_max]: F(v) = v / V_max, f(v) = 1 / V_max.<br />
                    Seller&apos;s valuation of retaining the unsold item is v_0 &ge; 0. Seller sets reserve price r &ge; v_0.
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Step 1: Probability of Sale as a Function of Reserve r</div>
                    <p className="text-slate-700">
                      A buyer purchases if and only if v &ge; r. The probability of a successful sale is:
                    </p>
                    <div className="p-2 bg-slate-50 rounded font-mono text-blue-900 font-semibold">
                      Pr(Sale) = 1 - F(r) = 1 - (r / V_max) = (V_max - r) / V_max
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Step 2: Expected Seller Revenue Objective Function</div>
                    <p className="text-slate-700">
                      If the item sells (prob 1 - F(r)), the seller receives price r; if it fails to sell (prob F(r)), the seller retains value v_0:
                    </p>
                    <div className="p-2 bg-slate-50 rounded font-mono text-blue-900 font-semibold">
                      E[R(r)] = r &middot; (1 - r / V_max) + v_0 &middot; (r / V_max) = r - (r&sup2; / V_max) + (v_0 &middot; r / V_max)
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Step 3: First-Order Condition & Optimal Reserve Solution</div>
                    <p className="text-slate-700">
                      Differentiating E[R(r)] with respect to reserve price r and setting to 0:
                    </p>
                    <div className="p-2 bg-emerald-50 border border-emerald-200 rounded font-mono text-emerald-900 font-bold">
                      dE[R]/dr = 1 - (2r / V_max) + (v_0 / V_max) = 0 &rArr; 2r = V_max + v_0 &rArr; r* = (V_max + v_0) / 2
                    </div>
                    <p className="text-slate-600 text-[11px] pt-1">
                      <strong>Executive Insight:</strong> Even when seller cost is v_0 = 0, the optimal reserve is r* = V_max / 2. Crucially, r* is completely independent of the number of competing bidders n!
                    </p>
                  </div>
                </div>
              </div>

              {/* Derivation 2: Cartel Stability in Open vs Sealed */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      2. Formal Game-Theoretic Proof: Cartel Stability in Open vs. Sealed Auctions
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Shows why perfect real-time monitoring stabilizes bidding rings in English auctions, while sealed bids trigger dominant defection.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-purple-100 px-2 py-0.5 rounded text-purple-800 font-bold">
                    Antitrust Mechanism
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Open Ascending */}
                  <div className="p-4 bg-red-50/50 border border-red-200 rounded-xl space-y-2">
                    <div className="font-bold text-red-950 flex items-center justify-between">
                      <span>Open English Format (Cartel Survives)</span>
                      <span className="text-[10px] bg-red-100 text-red-800 px-1.5 py-0.5 rounded font-mono">&delta; &ge; 0</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      Cartel designates Firm A to win at low price b_cartel. If Firm B cheats by bidding b_cartel + &epsilon;, Firm A observes it instantly on the auction floor.
                    </p>
                    <div className="p-2.5 bg-white border border-red-200 rounded font-mono text-[11px] text-red-900">
                      Payoff(Defect) = 0<br />
                      Firm A counter-bids up to valuation V, destroying Firm B&apos;s surplus.
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      Because punishment is immediate and costless, cheating yields zero profit. Cartels are self-enforcing for any discount factor.
                    </p>
                  </div>

                  {/* Sealed-Bid FPSB */}
                  <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-xl space-y-2">
                    <div className="font-bold text-emerald-950 flex items-center justify-between">
                      <span>First-Price Sealed-Bid (Cartel Collapses)</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-mono">Dominant Defection</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      All bids are sealed in envelopes. If Firm B secretly submits b_cartel + &epsilon;, it wins the contract instantly upon opening.
                    </p>
                    <div className="p-2.5 bg-white border border-emerald-200 rounded font-mono text-[11px] text-emerald-900">
                      Payoff(Defect) = V - (b_cartel + &epsilon;) &gt;&gt; (V - b_cartel) / K<br />
                      Firm A cannot change its bid retroactively.
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      Every cartel member anticipates this temptation, creating a Prisoner&apos;s Dilemma where all members defect preemptively into competitive bidding!
                    </p>
                  </div>
                </div>
              </div>

              {/* Derivation 3: GSP Position Auction Proof */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      3. Generalized Second Price (GSP) Position Auctions: Proof of Non-Truthful Dominance
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Mathematical counterexample and Locally Envy-Free Nash Equilibrium conditions for multi-slot search advertising.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-indigo-100 px-2 py-0.5 rounded text-indigo-800 font-bold">
                    Edelman, Ostrovsky &amp; Schwarz (2007)
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs space-y-1.5">
                  <div className="font-bold text-blue-900">GSP Mechanism Mechanics:</div>
                  <div className="text-slate-800 text-[11px]">
                    K ad slots with decaying clicks: &alpha;_1 &gt; &alpha;_2 &gt; ... &gt; &alpha;_K.<br />
                    Bidders ranked by bid: b_1 &gt; b_2 &gt; ... &gt; b_K.<br />
                    Payment rule: Winner of Slot k pays the bid of the advertiser ranked below them: p_k = b_{'{k+1}'}.
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                    <div className="font-bold text-slate-900">Proof by Counterexample: Truthful Bidding is Not Dominant</div>
                    <p className="text-slate-700">
                      Suppose &alpha;_1 = 200, &alpha;_2 = 120 clicks/hr. Valuations: v_A = $10, b_B = $8, b_C = $4.<br />
                      <strong>If Firm A bids truthfully (b_A = $10):</strong> Wins Slot 1, pays p_1 = b_B = $8. Profit = 200 &middot; ($10 - $8) = <strong>$400/hr</strong>.<br />
                      <strong>If Firm A shades bid to b_A&apos; = $7 (below b_B = $8):</strong> Concedes Slot 1 to B; wins Slot 2, pays p_2 = b_C = $4. Profit = 120 &middot; ($10 - $4) = <strong>$720/hr</strong>!<br />
                      Since <strong>$720 &gt; $400</strong>, truthful bidding is strictly dominated by strategic shading.
                    </p>
                  </div>

                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg space-y-1">
                    <div className="font-bold text-emerald-950">Locally Envy-Free (Symmetric Nash) Conditions</div>
                    <p className="text-slate-700 text-[11px]">
                      In equilibrium, no advertiser wishes to swap positions with the slot above or below:
                    </p>
                    <div className="p-1.5 bg-white rounded font-mono text-emerald-900 font-semibold text-[11px]">
                      &alpha;_k (v_k - p_k) &ge; &alpha;_{'{k-1}'} (v_k - p_{'{k-1}'}) &nbsp;and&nbsp; &alpha;_k (v_k - p_k) &ge; &alpha;_{'{k+1}'} (v_k - p_{'{k+1}'})
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* WEEK 7 FORMAL DERIVATIONS */}
          {selectedWeek.id === 7 && (
            <div className="space-y-6">
              {/* Derivation 1: Vickrey Weak Dominance Proof */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      1. Formal Algebraic Proof: Weak Dominance of Truthful Bidding in Vickrey (Second-Price) Auctions
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Rigorous proof showing that bidding b = v dominates underbidding and overbidding for any rival bid profile.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-emerald-100 px-2 py-0.5 rounded text-emerald-800 font-bold">
                    Vickrey Separation Theorem
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs space-y-1.5">
                  <div className="font-bold text-blue-900">Payoff Function under Second-Price Sealed Bid:</div>
                  <div className="text-slate-800 text-[11px]">
                    Let bidder i have private value v_i and submit bid b_i. Let r = max_{'{j \\ne i}'} b_j be the highest rival bid.<br />
                    π_i(b_i, r) = (v_i - r) if b_i &gt; r, and 0 if b_i &lt; r (with tie-breaking share if b_i = r).
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Proof Case 1: Underbidding */}
                  <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2">
                    <div className="font-bold text-amber-950 flex items-center justify-between">
                      <span>Case A: Underbidding b_i' &lt; v_i</span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono">b &lt; v</span>
                    </div>
                    <div className="font-mono bg-white p-2.5 rounded-lg border border-amber-200 space-y-1 text-slate-800 text-[11px]">
                      <div>1. If r &lt; b_i' &lt; v_i: Both b_i and b_i' win and pay r. Payoff = v_i - r.</div>
                      <div>2. If b_i' &lt; r &lt; v_i: Truthful bid v_i wins (payoff v_i - r &gt; 0). Underbid b_i' LOSES (payoff 0).</div>
                      <div>3. If b_i' &lt; v_i &lt; r: Both lose and pay 0.</div>
                      <div className="text-amber-900 font-bold pt-1 border-t border-amber-200">
                        Result: π(v_i, r) ≥ π(b_i', r) for all r, strictly greater if b_i' &lt; r &lt; v_i.
                      </div>
                    </div>
                  </div>

                  {/* Proof Case 2: Overbidding */}
                  <div className="p-4 bg-rose-50/50 border border-rose-200 rounded-xl space-y-2">
                    <div className="font-bold text-rose-950 flex items-center justify-between">
                      <span>Case B: Overbidding b_i'' &gt; v_i</span>
                      <span className="text-[10px] bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded font-mono">b &gt; v</span>
                    </div>
                    <div className="font-mono bg-white p-2.5 rounded-lg border border-rose-200 space-y-1 text-slate-800 text-[11px]">
                      <div>1. If r &lt; v_i &lt; b_i'': Both win and pay r. Payoff = v_i - r.</div>
                      <div>2. If v_i &lt; r &lt; b_i'': Truthful bid loses (payoff 0). Overbid b_i'' WINS and pays r &gt; v_i (payoff v_i - r &lt; 0)!</div>
                      <div>3. If v_i &lt; b_i'' &lt; r: Both lose and pay 0.</div>
                      <div className="text-rose-900 font-bold pt-1 border-t border-rose-200">
                        Result: π(v_i, r) ≥ π(b_i'', r) for all r, strictly greater if v_i &lt; r &lt; b_i''.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs text-emerald-950">
                  <strong>Dominance Conclusion:</strong> Bidding b_i = v_i weakly dominates every other feasible bid. The bidder does not need to forecast competitor valuations, the number of rivals, or risk preferences: truthful bidding is universally robust!
                </div>
              </div>

              {/* Derivation 2: First-Price Bid Shading ODE */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      2. Bayesian Nash Equilibrium: First-Price Bid Shading Derivation
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Calculus optimization of winning probability vs. margin under uniform distribution [0, V_max].
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-blue-100 px-2 py-0.5 rounded text-blue-700 font-bold">
                    b*(v) = [(n-1)/n] · v
                  </span>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                  <div className="font-bold text-slate-900 flex items-center gap-2">
                    <span>📐</span> Step-by-Step Optimization Derivation:
                  </div>
                  <div className="font-mono text-slate-800 bg-white p-3.5 rounded-lg border border-slate-200 space-y-1.5 text-[11px]">
                    <div>Let v_i ~ i.i.d. U[0, V_max] with n risk-neutral bidders.</div>
                    <div>Assume symmetric strictly increasing bidding function b(v). Bidding b wins if b &gt; max_{'{j \\ne i}'} b(v_j) ⟺ v_j &lt; b^{'-1'}(b).</div>
                    <div>Winning Probability: P_win(b) = [F(b^{'-1'}(b))]^{'{n-1}'} = [b^{'-1'}(b) / V_max]^{'{n-1}'}.</div>
                    <div className="text-blue-900 font-semibold pt-1">
                      Expected Profit: max_b  E[Π(b)] = (v - b) · [b^{'-1'}(b) / V_max]^{'{n-1}'}
                    </div>
                    <div className="text-slate-500 pt-1">Setting derivative with respect to b to zero and applying symmetry b^{'-1'}(b) = v:</div>
                    <div>d/db [(v - b) · (v / V_max)^{'{n-1}'}] = 0 ⟺ -(v)^{'{n-1}'} + (v - b) · (n - 1) v^{'{n-2}'} · (dv/db) = 0</div>
                    <div>Dividing by v^{'{n-2}'}: -v · (db/dv) + (n - 1)(v - b) = 0 ⟺ v · b'(v) + (n - 1) b(v) = (n - 1) v</div>
                    <div className="text-emerald-700 font-bold text-xs pt-1 border-t border-slate-200">
                      Integrating with boundary condition b(0) = 0:  b*(v) = [(n - 1) / n] · v
                    </div>
                  </div>
                </div>
              </div>

              {/* Derivation 3: Revenue Equivalence Theorem & The Winner's Curse */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-2">
                  <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    <span>🏛️</span> Revenue Equivalence Theorem
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    Expected revenue comparison for n bidders ~ U[0, V_max]:
                  </p>
                  <div className="font-mono bg-slate-50 p-2.5 rounded border border-slate-200 text-indigo-950 font-bold text-[11px] space-y-1">
                    <div>E[Rev_SPSB] = E[V_(n-1)] = [(n - 1)/(n + 1)] · V_max</div>
                    <div>E[Rev_FPSB] = [(n - 1)/n] · E[V_(n)] = [(n - 1)/n] · [n/(n + 1)] · V_max</div>
                    <div className="text-emerald-700 pt-1 border-t border-slate-200">
                      E[Rev_SPSB] ≡ E[Rev_FPSB] = [(n - 1)/(n + 1)] · V_max
                    </div>
                  </div>
                  <p className="text-slate-600 text-[10px]">
                    Fails if bidders are risk averse: First-Price yields strictly higher revenue.
                  </p>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-2">
                  <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    <span>⚠️</span> Winner's Curse Conditioning
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    In common values, true asset value is V. Private noisy signal s_i = V + ε_i:
                  </p>
                  <div className="font-mono bg-slate-50 p-2.5 rounded border border-slate-200 text-rose-950 font-bold text-[11px] space-y-1">
                    <div>Naive: E[V | s_i] = s_i</div>
                    <div className="text-red-700">Adverse Selection: E[V | Winning] = E[V | s_i = max_j s_j] &lt; s_i</div>
                    <div className="text-emerald-800 pt-1 border-t border-slate-200">
                      Rational Bid: b*(s_i) = E[V | s_i = max_j s_j] &lt; s_i
                    </div>
                  </div>
                  <p className="text-slate-600 text-[10px]">
                    Rational bidding accounts for the informative event of winning.
                  </p>
                </div>
              </div>

              {/* Embedded Interactive Simulator */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <div className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                  Interactive Mechanism Design & Bidding Calculator
                </div>
                <AuctionSimulator />
              </div>
            </div>
          )}

          {/* WEEK 6 FORMAL DERIVATIONS */}
          {selectedWeek.id === 6 && (
            <div className="space-y-6">
              {/* Formal Mathematical Setup & Geometric Series Derivations */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      1. Infinitely Repeated Game & Geometric-Series Continuation Values (Slides 10–12, 22–24)
                    </h3>
                    <p className="text-slate-600 text-xs">
                      Rigorous algebraic solution of infinite discounted payoffs and the critical threshold δ*.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-blue-100 px-2 py-0.5 rounded text-blue-700 font-bold">
                    Folk Theorem & Grim Trigger
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Derivation 1: Cooperate Forever */}
                  <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-xl space-y-2">
                    <div className="font-bold text-emerald-950 flex items-center justify-between">
                      <span>Value of Cooperating Forever (V_C)</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-mono">Mutual Margin</span>
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      Under mutual cooperation [Maintain, Maintain], each firm receives R = 4 in every period:
                    </p>
                    <div className="font-mono bg-white p-2.5 rounded-lg border border-emerald-200 space-y-1 text-slate-800 text-[11px]">
                      <div>V_C = 4 + 4δ + 4δ² + 4δ³ + ...</div>
                      <div>δ V_C = 4δ + 4δ² + 4δ³ + ...</div>
                      <div className="text-slate-500 text-[10px] border-t border-slate-100 pt-1">Subtracting the second equation from the first:</div>
                      <div>(1 - δ) V_C = 4</div>
                      <div className="text-emerald-700 font-bold text-xs pt-1 border-t border-emerald-200">
                        V_C = 4 / (1 - δ)
                      </div>
                    </div>
                  </div>

                  {/* Derivation 2: Deviate Once */}
                  <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2">
                    <div className="font-bold text-amber-950 flex items-center justify-between">
                      <span>Value of Deviating Once under Grim Trigger (V_D)</span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono">Cheat & Punish</span>
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      Unilateral cheat yields temptation T = 5 today, followed by permanent punishment P = 2 forever:
                    </p>
                    <div className="font-mono bg-white p-2.5 rounded-lg border border-amber-200 space-y-1 text-slate-800 text-[11px]">
                      <div>V_D = 5 + 2δ + 2δ² + 2δ³ + ...</div>
                      <div>V_D = 5 + 2δ(1 + δ + δ² + ...)</div>
                      <div className="text-slate-500 text-[10px] border-t border-slate-100 pt-1">Summing the discounted punishment stream:</div>
                      <div className="text-amber-800 font-bold text-xs pt-1 border-t border-amber-200">
                        V_D = 5 + (2δ) / (1 - δ)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Solving the Inequality */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                  <div className="font-bold text-slate-900 flex items-center gap-2">
                    <span>📐</span> Step-by-Step Inequality Solution for δ* (Slide 24):
                  </div>
                  <div className="font-mono text-slate-800 bg-white p-3 rounded-lg border border-slate-200 space-y-1.5 text-xs">
                    <div>No-Deviation Condition:  V_C ≥ V_D</div>
                    <div className="text-blue-900 font-semibold">4 / (1 - δ) ≥ 5 + (2δ) / (1 - δ)</div>
                    <div className="text-slate-500 text-[11px]">Multiply both sides by (1 - δ) [since δ &lt; 1]:</div>
                    <div>4 ≥ 5(1 - δ) + 2δ</div>
                    <div>4 ≥ 5 - 5δ + 2δ</div>
                    <div>4 ≥ 5 - 3δ</div>
                    <div>3δ ≥ 5 - 4</div>
                    <div>3δ ≥ 1</div>
                    <div className="text-emerald-700 font-bold text-sm pt-1 border-t border-slate-200">
                      δ ≥ 1/3 ≈ 0.333
                    </div>
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    <strong>Economic Proof:</strong> The continuation value of protecting the duopoly margin is large enough to offset the one-period gain of (5 - 4 = 1) if and only if firms discount the future by less than 66.7% per period (δ ≥ 1/3).
                  </p>
                </div>
              </div>

              {/* General Formula & Asymmetric Generalization */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-2">
                  <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    <span>⚡</span> General Grim-Trigger Formula (Slide 25)
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    For any symmetric stage game with Reward R, Temptation T, and Punishment P:
                  </p>
                  <div className="font-mono bg-slate-50 p-2.5 rounded border border-slate-200 text-indigo-950 font-bold text-xs text-center">
                    δ* = (T - R) / (T - P)
                  </div>
                  <ul className="text-slate-600 text-[11px] space-y-1 list-disc list-inside pt-1">
                    <li>Cooperation is <strong>easier</strong> when R is larger.</li>
                    <li>Cooperation is <strong>harder</strong> when temptation gain (T - R) is larger.</li>
                    <li>A lower punishment payoff P <strong>strengthens deterrence</strong>.</li>
                  </ul>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-2">
                  <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    <span>🔄</span> Tit-for-Tat Exact Alternating Check (Slide 28)
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    After one deviation, play alternates [D, M] and [M, D], giving payoff sequence 5, 1, 5, 1, ...:
                  </p>
                  <div className="font-mono bg-slate-50 p-2.5 rounded border border-slate-200 text-blue-950 font-bold text-xs text-center">
                    V_TFT = (5 + δ) / (1 - δ²)
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    Comparing V_C = 4(1 + δ)/(1 - δ²) ≥ (5 + δ)/(1 - δ²) yields 4 + 4δ ≥ 5 + δ ⟺ <strong>δ ≥ 1/3</strong>.
                  </p>
                </div>
              </div>

              {/* Embedded Interactive Simulator */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <div className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  Interactive Discount Factor & Repeated Game Simulator
                </div>
                <RepeatedGameSimulator />
              </div>
            </div>
          )}

          {/* WEEK 5 FORMAL DERIVATIONS */}
          {selectedWeek.id === 5 && (
            <div className="space-y-6">
              {/* Baseline Game Tree */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 text-base">
                    1. The Strategic Move Game Tree: Commitment ($K$) vs. No Commitment (Slides 3, 11–13)
                  </h3>
                  <span className="text-xs font-mono bg-blue-100 px-2 py-0.5 rounded text-blue-700 font-bold">
                    3-Stage Strategic Move Tree
                  </span>
                </div>

                <p className="text-slate-600 text-xs">
                  Payoffs are specified as: <strong>(Entrant $u_E$, Incumbent $u_I$)</strong>. The Incumbent moves first at Stage 0!
                </p>

                {/* Visual 3-Stage Commitment Game Tree */}
                <div>
                  <CommitmentGameTree initialK={capacityK} />
                </div>

                {/* Step-by-step Backward Induction breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                    <strong className="text-blue-900 block font-bold">Step 1: Solve Incumbent Subgame</strong>
                    <div className="font-mono bg-white p-2 rounded border border-slate-200 space-y-0.5">
                      <div>u_I(Accommodate) = 2</div>
                      <div>u_I(Fight) = -1</div>
                      <div className="text-blue-700 font-bold">2 &gt; -1 ⇒ Rational response is Accommodate</div>
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      The threat to fight is dynamic inconsistent. Once entry occurs, fighting damages the incumbent.
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                    <strong className="text-emerald-900 block font-bold">Step 2: Entrant Backward Induces</strong>
                    <div className="font-mono bg-white p-2 rounded border border-slate-200 space-y-0.5">
                      <div>u_E(Enter) = 2 (anticipating Accommodate)</div>
                      <div>u_E(Stay Out) = 0</div>
                      <div className="text-emerald-700 font-bold">2 &gt; 0 ⇒ Rational choice is Enter</div>
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      Result: Entry occurs. Incumbent earns <strong>2</strong> instead of monopoly payoff <strong>5</strong>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Strategic Commitment Game & Interactive Tool */}
              <div className="border border-blue-200 bg-blue-50/30 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-blue-200 pb-3">
                  <div>
                    <h3 className="font-bold text-blue-950 text-base">
                      2. Transforming Payoffs Through Dedicated Capacity Investment (Slide 12–13)
                    </h3>
                    <p className="text-xs text-blue-800">
                      Invest upfront capital $K$ to change continuation incentives and make fighting credible.
                    </p>
                  </div>
                  <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                    Interactive Proof
                  </span>
                </div>

                {/* Interactive Slider for Capacity Cost K */}
                <div className="bg-white p-4 rounded-xl border border-blue-200 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <label className="text-xs font-bold text-slate-800">
                      Adjust Dedicated Capacity Investment Cost ($K$):
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        K = {capacityK.toFixed(1)}
                      </span>
                      <button
                        onClick={() => setCapacityK(1)}
                        className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 px-2 py-0.5 bg-slate-100 rounded"
                      >
                        Reset to Slide Default (K=1.0)
                      </button>
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="3.5"
                    step="0.5"
                    value={capacityK}
                    onChange={(e) => setCapacityK(parseFloat(e.target.value))}
                    className="w-full accent-blue-600"
                  />

                  {/* Calculations Table */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs font-mono text-center">
                    <div className="p-2 bg-slate-50 border rounded">
                      <div className="text-[10px] text-slate-500 uppercase">Monopoly Net Payoff</div>
                      <div className="font-bold text-slate-900 mt-0.5">{5 - capacityK >= 0 ? `5 - ${capacityK} = ${(5 - capacityK).toFixed(1)}` : "0"}</div>
                    </div>
                    <div className="p-2 bg-slate-50 border rounded">
                      <div className="text-[10px] text-slate-500 uppercase">Post-Entry Fight</div>
                      <div className="font-bold text-emerald-700 mt-0.5">{(1 - capacityK).toFixed(1)}</div>
                    </div>
                    <div className="p-2 bg-slate-50 border rounded">
                      <div className="text-[10px] text-slate-500 uppercase">Post-Entry Accommodate</div>
                      <div className="font-bold text-red-700 mt-0.5">{(0 - capacityK).toFixed(1)}</div>
                    </div>
                    <div className="p-2 bg-blue-50 border border-blue-200 rounded">
                      <div className="text-[10px] text-blue-700 uppercase font-semibold">Net Strategic Profit</div>
                      <div className="font-bold text-blue-900 text-sm mt-0.5">
                        {capacityK <= 3.0 ? (5 - capacityK).toFixed(1) : "2.0 (Accommodated)"}
                      </div>
                    </div>
                  </div>

                  {/* Live Status readout */}
                  <div className="p-3 rounded-lg border text-xs leading-relaxed bg-slate-50 border-slate-200">
                    {capacityK > 0 && capacityK <= 3.0 ? (
                      <div className="text-emerald-900 space-y-1">
                        <div className="font-bold flex items-center gap-1.5">
                          <span>✅</span> Strategic Commitment Succeeds! (Slides 12–13)
                        </div>
                        <div>
                          Because dedicated capacity lowered the marginal cost of production, post-entry Fight yields <strong>{(1 - capacityK).toFixed(1)}</strong> while Accommodate yields <strong>{(0 - capacityK).toFixed(1)}</strong>. Since {(1 - capacityK).toFixed(1)} &gt; {(0 - capacityK).toFixed(1)}, <strong>Fighting is credible!</strong>
                        </div>
                        <div>
                          The entrant stays out ($0 &gt; -1$). Net Incumbent Profit = <strong>{(5 - capacityK).toFixed(1)}</strong> (better than baseline $2.0$).
                        </div>
                      </div>
                    ) : capacityK > 3.0 ? (
                      <div className="text-amber-900 space-y-1">
                        <div className="font-bold flex items-center gap-1.5">
                          <span>⚠️</span> Over-investment Hazard:
                        </div>
                        <div>
                          Cost $K = {capacityK.toFixed(1)}$ is so massive that net profit $(5 - {capacityK.toFixed(1)} = {(5 - capacityK).toFixed(1)})$ is LESS than accommodating without commitment ($2.0$). Sunk capital destroys value!
                        </div>
                      </div>
                    ) : (
                      <div className="text-slate-700 space-y-1">
                        <div className="font-bold">Baseline Game (K = 0): Threat is empty. Entrant enters and incumbent accommodates for payoff of 2.0.</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sunk Cost Proof */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                <h3 className="font-bold text-slate-900 text-base">
                  3. Mathematical Proof: Sunk Costs Cancel Out (Slides 8, 24)
                </h3>
                <p className="text-slate-600 text-xs">
                  Why past expenditure $K$ fails to create credibility by itself:
                </p>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 font-mono text-xs space-y-2 text-slate-800">
                  <div className="text-slate-500">// Let K be past unrecoverable expenditure incurred before node t</div>
                  <div>Continuation Payoff(Fight) = u_Fight - K</div>
                  <div>Continuation Payoff(Accommodate) = u_Accommodate - K</div>
                  <div className="pt-1 text-blue-900 font-bold">
                    Comparing options: (u_Fight - K) &gt; (u_Accommodate - K)  ⟺  u_Fight &gt; u_Accommodate
                  </div>
                  <div className="text-emerald-800 pt-1 text-[11px]">
                    Q.E.D.: Because K cancels from both sides, past expenditure has zero impact on marginal optimization. A factory only commits if it alters the derivative of future production costs (∂C/∂q)!
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* WEEK 4 FORMAL DERIVATIONS */}
          {selectedWeek.id === 4 && (
            <div className="space-y-6">
              {/* Coffee Chain Payoff Table */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 text-base">
                    1. The Normal-Form Payoff Matrix (Slide 5)
                  </h3>
                  <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                    Payoffs: (Coffee Chain, Rival)
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full max-w-lg border-collapse text-center text-xs">
                    <thead>
                      <tr className="bg-slate-100 border border-slate-200 font-semibold text-slate-700">
                        <th className="p-2 border border-slate-200">Coffee Chain \ Rival</th>
                        <th className="p-2 border border-slate-200">Rival: Defend Mon (q)</th>
                        <th className="p-2 border border-slate-200">Rival: Defend Wed (1-q)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-2 border border-slate-200 font-bold bg-slate-50">Promote Monday (p)</td>
                        <td className="p-2.5 border border-slate-200 bg-white font-mono font-bold text-slate-800">(3, 3)</td>
                        <td className="p-2.5 border border-slate-200 bg-white font-mono font-bold text-slate-800">(6, 0)</td>
                      </tr>
                      <tr>
                        <td className="p-2 border border-slate-200 font-bold bg-slate-50">Promote Wednesday (1-p)</td>
                        <td className="p-2.5 border border-slate-200 bg-white font-mono font-bold text-slate-800">(5, 1)</td>
                        <td className="p-2.5 border border-slate-200 bg-white font-mono font-bold text-slate-800">(3, 2)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="callout callout-warning text-xs">
                  <strong>Best Response Cycling:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-0.5">
                    <li>[Mon, Mon] (3, 3) → Chain switches to Wed (5 &gt; 3)</li>
                    <li>[Wed, Mon] (5, 1) → Rival switches to Wed (2 &gt; 1)</li>
                    <li>[Wed, Wed] (3, 2) → Chain switches to Mon (6 &gt; 3)</li>
                    <li>[Mon, Wed] (6, 0) → Rival switches to Mon (3 &gt; 0)</li>
                  </ul>
                  <div className="mt-1 font-bold">Conclusion: No pure strategy Nash equilibrium exists.</div>
                </div>

                {/* Interactive Mixed Strategy Visualizer */}
                <div>
                  <MixedStrategyVisualizer initialPresetId="coffee_chain" />
                </div>
              </div>

              {/* Step-by-Step Indifference Principle Derivation */}
              <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 text-base">
                    2. The Indifference Principle Derivation (Slides 10–13)
                  </h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveStepW4(1)}
                      className={`px-2 py-0.5 text-xs rounded font-bold ${activeStepW4 === 1 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"}`}
                    >
                      Step 1 (p*)
                    </button>
                    <button
                      onClick={() => setActiveStepW4(2)}
                      className={`px-2 py-0.5 text-xs rounded font-bold ${activeStepW4 === 2 ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700"}`}
                    >
                      Step 2 (q*)
                    </button>
                    <button
                      onClick={() => setActiveStepW4(3)}
                      className={`px-2 py-0.5 text-xs rounded font-bold ${activeStepW4 === 3 ? "bg-purple-600 text-white" : "bg-slate-100 text-slate-700"}`}
                    >
                      Step 3 (Payoffs)
                    </button>
                  </div>
                </div>

                {activeStepW4 === 1 && (
                  <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="font-bold text-blue-900 text-sm">Step 1: Solve Chain's Probability Mix (p*)</div>
                    <p className="text-slate-600">
                      To make the Rival indifferent, set Rival's expected payoff from Defending Monday equal to Defending Wednesday:
                    </p>
                    <div className="bg-white p-3 rounded-lg border font-mono space-y-1">
                      <div>E[Rival(Defend Mon)] = 3·p + 1·(1 - p) = 1 + 2p</div>
                      <div>E[Rival(Defend Wed)] = 0·p + 2·(1 - p) = 2 - 2p</div>
                      <div className="text-blue-700 font-bold pt-1">
                        Equating payoffs: 1 + 2p = 2 - 2p ⟹ 4p = 1 ⟹ p* = 0.25
                      </div>
                    </div>
                    <div className="font-semibold text-slate-800">
                      Result: Chain promotes Monday 25%, Wednesday 75%.
                    </div>
                  </div>
                )}

                {activeStepW4 === 2 && (
                  <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="font-bold text-emerald-900 text-sm">Step 2: Solve Rival's Probability Mix (q*)</div>
                    <p className="text-slate-600">
                      To make the Chain indifferent, set Chain's expected payoff from Promoting Monday equal to Promoting Wednesday:
                    </p>
                    <div className="bg-white p-3 rounded-lg border font-mono space-y-1">
                      <div>E[Chain(Promote Mon)] = 3·q + 6·(1 - q) = 6 - 3q</div>
                      <div>E[Chain(Promote Wed)] = 5·q + 3·(1 - q) = 3 + 2q</div>
                      <div className="text-emerald-700 font-bold pt-1">
                        Equating payoffs: 6 - 3q = 3 + 2q ⟹ 5q = 3 ⟹ q* = 0.60
                      </div>
                    </div>
                    <div className="font-semibold text-slate-800">
                      Result: Rival defends Monday 60%, Wednesday 40%.
                    </div>
                  </div>
                )}

                {activeStepW4 === 3 && (
                  <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="font-bold text-purple-900 text-sm">Step 3: Calculate Equilibrium Expected Payoffs</div>
                    <div className="bg-white p-3 rounded-lg border font-mono space-y-1">
                      <div>Chain Expected Payoff: 6 - 3(0.60) = 5(0.60) + 3(0.40) = 4.2</div>
                      <div>Rival Expected Payoff: 1 + 2(0.25) = 2 - 2(0.25) = 1.5</div>
                    </div>
                    <div className="callout callout-note text-xs">
                      <strong>Executive Interpretation:</strong> Notice that Chain's expected profit is <strong>4.2</strong>, which is higher than the worst outcome (3) and lower than the uncountered peak (6). Both players achieve strategic stability.
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* WEEKS 0-3 FORMAL DERIVATIONS */}
          {selectedWeek.id === 0 && (
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Formal Foundations: Strategic Diagnosis (Week 0)
                  </h3>
                  <p className="text-slate-600 text-xs">
                    Mathematical distinction between Single-Agent Calculus Optimization and Interactive Game Theory.
                  </p>
                </div>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded">
                  Formal Analysis · Foundations
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs space-y-2">
                  <div className="text-blue-900 font-bold">
                    1. Formal Definition of a Strategic Game (Normal Form Tuple):
                  </div>
                  <div className="text-slate-800 pl-3 border-l-2 border-blue-400">
                    Γ = ⟨ N, (S_i)&#123;i ∈ N&#125;, (u_i)&#123;i ∈ N&#125; ⟩
                  </div>
                  <div className="text-slate-600 pl-3 text-[11px]">
                    • N = &#123;1, 2, ..., n&#125; : Finite set of rational decision-makers<br />
                    • S_i : Action space for player i. Strategy profile: s = (s_1, ..., s_n) ∈ S = ∏ S_i<br />
                    • u_i : S → ℝ : Payoff function mapping outcome s to real business rewards
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-slate-900">Single-Agent Decision Problem</div>
                    <div className="font-mono text-blue-950 bg-white p-2 rounded border border-slate-200 text-[11px]">
                      max_x π(x) ⟹ dπ/dx = 0
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      Nature is passive. Competitor choices are treated as exogenous parameters or fixed constants.
                    </p>
                  </div>

                  <div className="p-3.5 bg-blue-50/50 border border-blue-200 rounded-lg space-y-1.5">
                    <div className="font-bold text-blue-950">Strategic Interdependence (Game Theory)</div>
                    <div className="font-mono text-blue-950 bg-white p-2 rounded border border-blue-200 text-[11px]">
                      max_&#123;x_i&#125; π_i(x_i, x_-i) s.t. x_-i = BR_-i(x_i)
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      Rivals are intelligent agents whose optimal response x_-i actively shifts in reaction to x_i.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-slate-900 text-slate-100 rounded-lg space-y-2 text-xs font-mono">
                  <div className="text-amber-300 font-bold">5-Step Strategic Diagnostic Protocol:</div>
                  <div className="text-slate-300 space-y-1 text-[11px]">
                    <div>1. Decision Boundary ──&gt; Who are the stakeholders who must choose?</div>
                    <div>2. Game Space         ──&gt; Define players N, feasible actions A_i, and objective payoffs u_i</div>
                    <div>3. Timing Structure   ──&gt; Simultaneous (Payoff Matrix) vs. Sequential (Extensive Game Tree)</div>
                    <div>4. Formal Analysis    ──&gt; Compute Dominant Strategies, Best Responses, Nash Equilibrium, SPNE</div>
                    <div>5. Recommendation     ──&gt; Actionable strategy + boundary condition where prediction flips</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedWeek.id === 1 && (
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Formal Analysis: Dominant Strategies & Prisoner's Dilemma (Week 1)
                  </h3>
                  <p className="text-slate-600 text-xs">
                    Mathematical proof of Pareto inefficiency under strictly dominant defection.
                  </p>
                </div>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded">
                  Formal Analysis · Week 1
                </span>
              </div>

              <div className="space-y-3">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-xs border border-slate-200">
                    <thead>
                      <tr className="bg-slate-100 text-slate-800 font-bold">
                        <th className="p-2.5 border border-slate-200 text-left">Player 1 \ Player 2</th>
                        <th className="p-2.5 border border-slate-200 text-center bg-emerald-50/50">Cooperate (C)</th>
                        <th className="p-2.5 border border-slate-200 text-center bg-rose-50/50">Defect (D)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-2.5 border border-slate-200 font-bold bg-slate-50">Cooperate (C)</td>
                        <td className="p-2.5 border border-slate-200 text-center font-bold text-emerald-900 bg-emerald-50/30">
                          (3, 3) <span className="text-[10px] block text-emerald-700 font-normal">[Pareto Optimal]</span>
                        </td>
                        <td className="p-2.5 border border-slate-200 text-center text-slate-700">
                          (0, 5) <span className="text-[10px] block text-slate-500">(Sucker, Temptation)</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="p-2.5 border border-slate-200 font-bold bg-slate-50">Defect (D)</td>
                        <td className="p-2.5 border border-slate-200 text-center text-slate-700">
                          (5, 0) <span className="text-[10px] block text-slate-500">(Temptation, Sucker)</span>
                        </td>
                        <td className="p-2.5 border border-slate-200 text-center font-bold text-rose-900 bg-rose-50/40">
                          (1, 1) <span className="text-[10px] block text-rose-700 font-normal">[Unique Nash Eq]</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs space-y-2">
                  <div className="text-blue-900 font-bold">Mathematical Proof of Strict Dominance:</div>
                  <div className="text-slate-800 text-[11px] space-y-1">
                    <div>• If Player 2 plays C: u_1(D, C) = 5 &gt; 3 = u_1(C, C)  ⟹ Defect is strictly better</div>
                    <div>• If Player 2 plays D: u_1(D, D) = 1 &gt; 0 = u_1(C, D)  ⟹ Defect is strictly better</div>
                    <div className="text-rose-900 font-bold pt-1">
                      ⟹ ∀ s_2 ∈ &#123;C, D&#125;, u_1(D, s_2) &gt; u_1(C, s_2). Therefore D is strictly dominant for Player 1.
                    </div>
                    <div>By symmetry, D is strictly dominant for Player 2.</div>
                    <div className="text-blue-900 font-bold pt-1">
                      Pareto Suboptimality: (3, 3) ≻ (1, 1), yet (D, D) is the unique Nash Equilibrium.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedWeek.id === 2 && (
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Formal Analysis: Extensive Form & Backward Induction (Week 2)
                  </h3>
                  <p className="text-slate-600 text-xs">
                    Kuhn's Theorem, Subgame Perfect Nash Equilibrium (SPNE), and the Market Entry Tree.
                  </p>
                </div>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded">
                  Formal Analysis · Week 2
                </span>
              </div>

              <div className="space-y-4">
                {/* Visual Interactive Game Tree Diagram */}
                <div>
                  <GameTreeDiagram initialPresetId="entry_deterrence" />
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs space-y-2">
                  <div className="text-blue-900 font-bold">Backward Induction Step-by-Step Derivation:</div>
                  <div className="text-slate-800 text-[11px] space-y-1.5">
                    <div><strong>Step 1 (Subgame at Node 2):</strong> Facing entry, Incumbent compares u_I(Accommodate) = 2 vs. u_I(Fight) = -1.</div>
                    <div className="text-blue-900 font-semibold pl-3">
                      Since 2 &gt; -1, rational Incumbent chooses Accommodate. a_I*(Enter) = Accommodate.
                    </div>
                    <div><strong>Step 2 (Pruning Node 2):</strong> Replace Node 2 with the continuation payoff vector (2, 2).</div>
                    <div><strong>Step 3 (Entrant at Node 1):</strong> Entrant evaluates u_E(Enter) = 2 against u_E(Stay Out) = 0.</div>
                    <div className="text-emerald-900 font-semibold pl-3">
                      Since 2 &gt; 0, rational Entrant chooses Enter. a_E* = Enter.
                    </div>
                    <div className="text-slate-900 font-bold pt-1 border-t border-slate-200">
                      Subgame Perfect Equilibrium (SPNE): (Enter, Accommodate) yielding Payoffs (2, 2).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedWeek.id === 3 && (
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Formal Analysis: Nash Equilibrium & Oligopoly Models (Week 3)
                  </h3>
                  <p className="text-slate-600 text-xs">
                    Best Response Correspondences, IESDS Algorithm, Cournot Quantity vs. Bertrand Price Competition.
                  </p>
                </div>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded">
                  Formal Analysis · Week 3
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs space-y-2">
                  <div className="text-blue-900 font-bold">Nash Equilibrium Definition (Nash, 1950):</div>
                  <div className="text-slate-800 text-[11px]">
                    A strategy profile s* = (s_1*, ..., s_n*) is a Nash Equilibrium if and only if:<br />
                    <span className="font-bold text-blue-950">
                      s_i* ∈ BR_i(s_-i*) ⟺ u_i(s_i*, s_-i*) ≥ u_i(s_i, s_-i*)  ∀ s_i ∈ S_i, ∀ i ∈ N
                    </span>
                  </div>
                </div>

                {/* Interactive Dominance Solvable & IESDS Matrix Solver */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    Interactive IESDS Algorithm & Pure Strategy Nash Equilibrium Finder
                  </div>
                  <DominanceSolvableMatrix initialPresetId="classic_3x3" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                    <div className="font-bold text-slate-900 flex items-center justify-between">
                      <span>Cournot Duopoly (Quantity)</span>
                      <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded">Strategic Substitutes</span>
                    </div>
                    <div className="font-mono text-[11px] text-slate-700 space-y-1 bg-white p-2.5 rounded border border-slate-200">
                      <div>Market Price: P(Q) = a - b(q_1 + q_2)</div>
                      <div>Best Response: q_1(q_2) = (a - c - b q_2) / (2b)</div>
                      <div className="font-bold text-blue-900">Equilibrium Output: q_1* = q_2* = (a - c) / (3b)</div>
                      <div className="font-bold text-emerald-900">Equilibrium Price: P* = (a + 2c) / 3 &gt; MC</div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                    <div className="font-bold text-slate-900 flex items-center justify-between">
                      <span>Bertrand Duopoly (Price)</span>
                      <span className="text-[10px] px-1.5 py-0.5 bg-rose-100 text-rose-800 rounded">The Bertrand Trap</span>
                    </div>
                    <div className="font-mono text-[11px] text-slate-700 space-y-1 bg-white p-2.5 rounded border border-slate-200">
                      <div>Consumers buy from min(p_1, p_2)</div>
                      <div>Undercutting by ε &gt; 0 steals 100% market</div>
                      <div className="font-bold text-rose-900">Equilibrium Price: p_1* = p_2* = c = MC</div>
                      <div className="font-bold text-slate-900">Equilibrium Profits: Π_1* = Π_2* = 0</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 3: BUSINESS CASES & EXECUTIVE PLAYBOOK */}
      {/* ========================================================================= */}
      {learningMode === "cases" && (
        <ElaboratedBusinessCasesView
          currentWeekId={selectedWeek.id}
          onSelectWeek={onSelectWeek}
        />
      )}

      {/* ========================================================================= */}
      {/* MODE 4: FULL OFFICIAL MARKDOWN RECAP */}
      {/* ========================================================================= */}
      {learningMode === "fullRecap" && (
        <MarkdownRecapViewer
          currentWeekId={selectedWeek.id}
          onSelectWeek={onSelectWeek}
        />
      )}

      {/* FOOTER CORE CONCEPTS & CASES */}
      <div className="pt-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            Curriculum Core Concepts
          </h4>
          <ul className="space-y-1 text-slate-600">
            {selectedWeek.coreConcepts.map((c, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-blue-600 font-bold">•</span> {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              Real-World Strategic Applications
            </h4>
            <ul className="space-y-1 text-slate-600">
              {selectedWeek.businessCases.map((c, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-emerald-600 font-bold">•</span> {c}
                </li>
              ))}
            </ul>
          </div>
          <button
            onClick={() => setLearningMode("cases")}
            className="mt-3 text-[11px] font-semibold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 self-start"
          >
            <span>🏢</span> Open 4-Pillar Case Dossiers & Sources →
          </button>
        </div>
      </div>
    </div>
  );
};
