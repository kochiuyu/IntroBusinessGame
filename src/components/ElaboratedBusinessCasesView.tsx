import React, { useMemo, useState } from "react";
import {
  BUSINESS_CASES_DATA,
  getWeekBusinessCases,
  CaseDossier,
  CaseCitation,
} from "../data/businessCasesData";
import { EditorialSection } from "./EditorialSection";

interface ElaboratedBusinessCasesViewProps {
  currentWeekId: number;
  onSelectWeek?: (weekId: number) => void;
}

export const ElaboratedBusinessCasesView: React.FC<ElaboratedBusinessCasesViewProps> = ({
  currentWeekId,
  onSelectWeek,
}) => {
  const weekCases = useMemo(() => getWeekBusinessCases(currentWeekId), [currentWeekId]);
  const [selectedCaseIndex, setSelectedCaseIndex] = useState<number>(0);
  const [sourceFilter, setSourceFilter] = useState<"all" | "academic" | "businessCase" | "industryReport">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showAllWeeksExplorer, setShowAllWeeksExplorer] = useState<boolean>(false);
  const [copiedStatus, setCopiedStatus] = useState<boolean>(false);
  const [expandSignal, setExpandSignal] = useState<{ mode: "expand" | "collapse"; seq: number } | null>(null);

  const activeCase: CaseDossier | undefined = weekCases[selectedCaseIndex] || weekCases[0];

  const allFilteredCases = useMemo(() => {
    if (!searchQuery.trim()) return BUSINESS_CASES_DATA;
    const q = searchQuery.toLowerCase();
    return BUSINESS_CASES_DATA.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.players.some((p) => p.toLowerCase().includes(q)) ||
        c.context.toLowerCase().includes(q) ||
        c.strategicDilemma.toLowerCase().includes(q) ||
        c.gameModelMapping.modelType.toLowerCase().includes(q) ||
        c.sources.some(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.authorsOrSource.toLowerCase().includes(q)
        )
    );
  }, [searchQuery]);

  const filteredSources = useMemo(() => {
    if (!activeCase) return [];
    if (sourceFilter === "all") return activeCase.sources;
    return activeCase.sources.filter((s) => s.type === sourceFilter);
  }, [activeCase, sourceFilter]);

  const handleCopyCaseBrief = () => {
    if (!activeCase) return;
    const text = `BUSINESS CASE DOSSIER: ${activeCase.title}
Subtitle: ${activeCase.subtitle}
Industry: ${activeCase.industry}
Key Players: ${activeCase.players.join(", ")}
Timeframe & Stakes: ${activeCase.timeframe} | ${activeCase.stakes}

[1. STRATEGIC CONTEXT & MARKET CONDITIONS]
${activeCase.context}

[2. STRATEGIC DILEMMA & PAYOFF CONFLICT]
${activeCase.strategicDilemma}

[3. GAME THEORETIC MODEL MAPPING]
- Model Architecture: ${activeCase.gameModelMapping.modelType}
- Player Roles: ${activeCase.gameModelMapping.players}
- Action Sets: ${activeCase.gameModelMapping.actionSpaces}
- Information & Timing: ${activeCase.gameModelMapping.informationStructure}
- Equilibrium Concept: ${activeCase.gameModelMapping.equilibriumConcept}
- Strategic Logic: ${activeCase.gameModelMapping.strategicLogic}

[4. EMPIRICAL OUTCOME & REAL-WORLD LESSONS]
${activeCase.empiricalOutcome}

[EXECUTIVE TAKEAWAY]
${activeCase.executiveTakeaway}

[VERIFIED SOURCES & CITATIONS]
${activeCase.sources
  .map(
    (s, idx) =>
      `${idx + 1}. [${s.type.toUpperCase()}] ${s.title} - ${s.authorsOrSource} (${s.year}) ${s.referenceId ? `[${s.referenceId}]` : ""}\n   Annotation: ${s.annotation}`
  )
  .join("\n\n")}`;

    navigator.clipboard.writeText(text);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  const getCitationLabel = (type: CaseCitation["type"]) => {
    switch (type) {
      case "academic":
        return "Academic Paper";
      case "businessCase":
        return "HBS / Business Case";
      case "industryReport":
        return "Industry & Regulatory";
    }
  };

  return (
    <div className="space-y-6 text-slate-800 animate-fadeIn">
      {/* Quiet Editorial Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            Week {currentWeekId} · Applied Business Case Dossiers
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight text-balance">
            Real-World Case Studies
          </h3>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Key dilemma and executive takeaway first—expand context, formal model mapping, empirical outcome, and sources as needed.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={() =>
              setExpandSignal((prev) => ({
                mode: prev?.mode === "expand" ? "collapse" : "expand",
                seq: (prev?.seq || 0) + 1,
              }))
            }
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            {expandSignal?.mode === "expand" ? "Collapse All" : "Expand All"}
          </button>
          <button
            type="button"
            onClick={() => setShowAllWeeksExplorer(!showAllWeeksExplorer)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              showAllWeeksExplorer
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {showAllWeeksExplorer ? "Close Case Index" : "Browse All Cases"}
          </button>
          <button
            type="button"
            onClick={handleCopyCaseBrief}
            disabled={!activeCase}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-colors whitespace-nowrap"
          >
            {copiedStatus ? "Copied Brief" : "Copy Brief"}
          </button>
        </div>
      </div>

      {/* Cross-Curriculum Case Explorer Drawer */}
      {showAllWeeksExplorer && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-semibold text-slate-900 text-sm">
                Curriculum Case Index (Weeks 0–11)
              </h4>
              <p className="text-xs text-slate-500">
                Search by company, industry, or game-theoretic concept.
              </p>
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Search cases, companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 px-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1.5 text-xs text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-80 overflow-y-auto pr-1">
            {allFilteredCases.map((c) => (
              <button
                type="button"
                key={c.id}
                onClick={() => {
                  onSelectWeek?.(c.weekId);
                  setSelectedCaseIndex(c.caseNumber - 1);
                  setShowAllWeeksExplorer(false);
                }}
                className={`p-3.5 rounded-lg border text-left transition-colors ${
                  c.weekId === currentWeekId && activeCase?.id === c.id
                    ? "bg-blue-50/70 border-blue-300"
                    : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70"
                }`}
              >
                <div className="text-[11px] font-medium text-slate-500 mb-1">
                  Week {c.weekId} · Case {c.caseNumber} · {c.industry.split("/")[0].trim()}
                </div>
                <div className="font-semibold text-xs text-slate-900 line-clamp-1">{c.title}</div>
                <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{c.players.slice(0, 2).join(" vs. ")}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Case Switcher (when week has multiple cases) */}
      {weekCases.length > 1 && (
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit max-w-full overflow-x-auto">
          {weekCases.map((c, idx) => (
            <button
              type="button"
              key={c.id}
              onClick={() => setSelectedCaseIndex(idx)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCaseIndex === idx
                  ? "bg-white text-slate-900 shadow-xs font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Case {c.caseNumber}: {c.title.length > 36 ? `${c.title.slice(0, 36)}…` : c.title}
            </button>
          ))}
        </div>
      )}

      {/* Active Case Dossier */}
      {activeCase ? (
        <div className="space-y-6">
          {/* Concise Dossier Lead (Always Visible) */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Case {activeCase.caseNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{activeCase.industry}</span>
                <span aria-hidden="true">·</span>
                <span>{activeCase.timeframe}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700 font-medium">Stakes: {activeCase.stakes}</span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 leading-snug text-balance">
                {activeCase.title}
              </h4>
              <p className="text-sm text-slate-600">{activeCase.subtitle}</p>
              <div className="text-xs text-slate-500 pt-1">
                <span className="font-medium text-slate-700">Actors:</span>{" "}
                {activeCase.players.join(" · ")}
              </div>
            </div>

            {/* Key Takeaway & Strategic Dilemma Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-blue-700">
                  Executive Takeaway
                </div>
                <p className="text-[15px] font-medium text-slate-900 leading-relaxed">
                  “{activeCase.executiveTakeaway}”
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-700">
                  Core Strategic Dilemma
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeCase.strategicDilemma}
                </p>
              </div>
            </div>
          </div>

          {/* Collapsible Deep-Dive Sections */}
          <div className="border-t border-slate-200">
            <EditorialSection
              title="1. Market Context & Strategic Conditions"
              summary="Industry structure, asset positions, and timing before strategic interaction begins."
              defaultOpen={false}
              expandSignal={expandSignal}
            >
              <p className="text-[15px] text-slate-700 leading-relaxed max-w-3xl whitespace-pre-line">
                {activeCase.context}
              </p>
            </EditorialSection>

            <EditorialSection
              title={`2. Game-Theoretic Model Mapping — ${activeCase.gameModelMapping.modelType}`}
              summary={`Equilibrium concept: ${activeCase.gameModelMapping.equilibriumConcept}`}
              defaultOpen={true}
              expandSignal={expandSignal}
            >
              <dl className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50/50 text-sm">
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-slate-500">Players & Objectives</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 text-slate-800">{activeCase.gameModelMapping.players}</dd>
                </div>
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-slate-500">Action Spaces & Timing</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 text-slate-800">{activeCase.gameModelMapping.actionSpaces}</dd>
                </div>
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-slate-500">Information Structure</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 text-slate-800">{activeCase.gameModelMapping.informationStructure}</dd>
                </div>
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-slate-500">Equilibrium Concept</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 font-medium text-blue-900">{activeCase.gameModelMapping.equilibriumConcept}</dd>
                </div>
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-slate-500">Strategic Mechanism</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 text-slate-700 leading-relaxed">{activeCase.gameModelMapping.strategicLogic}</dd>
                </div>
              </dl>
            </EditorialSection>

            <EditorialSection
              title="3. Empirical Outcome & Market Verification"
              summary="What happened in practice and how market behavior matched equilibrium predictions."
              defaultOpen={false}
              expandSignal={expandSignal}
            >
              <p className="text-[15px] text-slate-700 leading-relaxed max-w-3xl whitespace-pre-line">
                {activeCase.empiricalOutcome}
              </p>
            </EditorialSection>

            <EditorialSection
              title={`4. Verified Sources & Citations (${activeCase.sources.length})`}
              summary="Academic papers, business school cases, and industry filings supporting this dossier."
              defaultOpen={false}
              expandSignal={expandSignal}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit text-xs">
                  {(
                    [
                      { id: "all", label: `All (${activeCase.sources.length})` },
                      { id: "academic", label: "Academic" },
                      { id: "businessCase", label: "HBS / Case" },
                      { id: "industryReport", label: "Industry" },
                    ] as const
                  ).map((tab) => (
                    <button
                      type="button"
                      key={tab.id}
                      onClick={() => setSourceFilter(tab.id)}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap ${
                        sourceFilter === tab.id
                          ? "bg-white text-slate-900 shadow-xs font-semibold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
                  {filteredSources.map((source, sIdx) => (
                    <div key={sIdx} className="p-4 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span>
                          {getCitationLabel(source.type)} · {source.year}
                          {source.referenceId ? ` · ${source.referenceId}` : ""}
                        </span>
                        {source.url && (
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-blue-700 hover:text-blue-900"
                          >
                            Source Link ↗
                          </a>
                        )}
                      </div>
                      <div className="font-semibold text-sm text-slate-900">
                        {source.title}
                      </div>
                      <div className="text-xs text-slate-600">{source.authorsOrSource}</div>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        {source.annotation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </EditorialSection>

            {currentWeekId === 5 && (
              <EditorialSection
                title="Executive Decision Matrix: Commitment vs. Flexibility"
                summary="When to lock in irreversible resources versus preserving strategic agility."
                defaultOpen={false}
                expandSignal={expandSignal}
              >
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-xs sm:text-sm border border-slate-200">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                        <th className="p-3 border-r border-slate-200 text-left font-semibold w-1/2">
                          Commitment Is More Valuable When
                        </th>
                        <th className="p-3 text-left font-semibold w-1/2">
                          Flexibility Is More Valuable When
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-700">
                      <tr>
                        <td className="p-3 border-r border-slate-200">
                          Rival response is highly sensitive to future incentives (strategic substitutes)
                        </td>
                        <td className="p-3">
                          Demand, technology, or regulations are deeply volatile
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-r border-slate-200">
                          Scarce resources or first-mover moats can be secured early (EUV lithography, spectrum)
                        </td>
                        <td className="p-3">
                          Digital or hardware assets face rapid technological obsolescence
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-r border-slate-200">
                          Reversal would destroy executive or institutional credibility
                        </td>
                        <td className="p-3">
                          Staged learning, prototyping, and real-option value are critical
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-r border-slate-200">
                          Rivals cannot easily imitate or bypass the commitment
                        </td>
                        <td className="p-3">
                          Competitors can cheaply duplicate or bypass the barrier
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </EditorialSection>
            )}

            <EditorialSection
              title="Executive Checklist for Case Diagnosis"
              summary="Four rapid checks before committing capital or reacting to a competitor."
              defaultOpen={false}
              expandSignal={expandSignal}
            >
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed max-w-3xl">
                <li>
                  <strong className="text-slate-900">1. Order of Play:</strong> Clarify whether rivals move simultaneously (normal form) or sequentially with observable commitment (extensive form).
                </li>
                <li>
                  <strong className="text-slate-900">2. Observability:</strong> If competitors cannot independently audit your move, it carries zero deterrence or signalling value.
                </li>
                <li>
                  <strong className="text-slate-900">3. Sunk Costs vs. Marginal Incentives:</strong> Ignore historical spend unless it permanently changes tomorrow&apos;s marginal cost curve.
                </li>
                <li>
                  <strong className="text-slate-900">4. Subgame Credibility:</strong> Verify whether your organization will still execute the threatened action when tested at the future decision node.
                </li>
              </ul>
            </EditorialSection>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-sm">
          No case studies found for this week.
        </div>
      )}
    </div>
  );
};
