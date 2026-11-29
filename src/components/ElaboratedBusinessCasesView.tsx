import React, { useEffect, useMemo, useState } from "react";
import {
  BUSINESS_CASES_DATA,
  getWeekBusinessCases,
  CaseDossier,
  CaseCitation,
} from "../data/businessCasesData";
import { EditorialSection } from "./EditorialSection";
import { EditorialArtPlate, getEditorialArtForWeek } from "../data/editorialArtwork";
import { BusinessCaseDiagram } from "./StrategicCaseDiagrams";
import { BusinessCasePayoffLab } from "./BusinessCasePayoffLab";
import { formatClassLabel } from "../utils/classLabeling";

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

  useEffect(() => {
    setSelectedCaseIndex(0);
    setSourceFilter("all");
  }, [currentWeekId]);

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
    <div className="space-y-6 text-slate-800 dark:text-slate-200 animate-fadeIn">
      {/* Quiet Editorial Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-stone-200/90 dark:border-slate-800">
        <div className="space-y-1">
          <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
            {formatClassLabel(currentWeekId)} · Applied Business Case Dossiers
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
            Real-World Case Studies
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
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
            className="px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            {expandSignal?.mode === "expand" ? "Collapse All" : "Expand All"}
          </button>
          <button
            type="button"
            onClick={() => setShowAllWeeksExplorer(!showAllWeeksExplorer)}
            className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
              showAllWeeksExplorer
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-stone-200/90 dark:border-slate-800 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
            }`}
          >
            {showAllWeeksExplorer ? "Close Case Index" : "Browse All Cases"}
          </button>
          <button
            type="button"
            onClick={handleCopyCaseBrief}
            disabled={!activeCase}
            className="px-3.5 py-1.5 min-h-[34px] text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
          >
            <span aria-live="polite">{copiedStatus ? "Copied Brief" : "Copy Brief"}</span>
          </button>
        </div>
      </div>

      {/* Cross-Curriculum Case Explorer Drawer */}
      {showAllWeeksExplorer && (
        <div className="bg-[#F7F5F0]/85 dark:bg-slate-950/60 border border-stone-200/90 dark:border-slate-800 rounded-xl p-5 space-y-4 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                Curriculum Case Index (Classes 1–12)
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Search by company, industry, or game-theoretic concept.
              </p>
            </div>
            <div className="relative">
              <input
                type="search"
                aria-label="Search business cases across all classes"
                placeholder="Search cases, companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 px-3 py-2 text-xs border border-stone-300/90 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-2 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-semibold cursor-pointer"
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
                className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  c.weekId === currentWeekId && activeCase?.id === c.id
                    ? "bg-blue-50/70 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800"
                    : "bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-800 hover:border-stone-300 dark:hover:border-slate-600 hover:bg-[#FBF9F5] dark:hover:bg-slate-800/70"
                }`}
              >
                <div className="text-xs font-medium text-stone-500 dark:text-slate-400 mb-1">
                  {formatClassLabel(c.weekId)} · Case {c.caseNumber} · {c.industry.split("/")[0].trim()}
                </div>
                <div className="font-semibold text-xs text-slate-900 dark:text-slate-100 line-clamp-1">{c.title}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 mt-0.5">{c.players.slice(0, 2).join(" vs. ")}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Case Switcher (when class has multiple cases) */}
      {weekCases.length > 1 && (
        <div
          role="tablist"
          aria-label="Select business case for this class"
          className="flex items-center gap-1 p-1 bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 rounded-lg w-fit max-w-full overflow-x-auto"
        >
          {weekCases.map((c, idx) => (
            <button
              type="button"
              role="tab"
              aria-selected={selectedCaseIndex === idx}
              key={c.id}
              onClick={() => setSelectedCaseIndex(idx)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCaseIndex === idx
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-100 border border-stone-200/90 dark:border-slate-700 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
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
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Case {activeCase.caseNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{activeCase.industry}</span>
                <span aria-hidden="true">·</span>
                <span>{activeCase.timeframe}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700 dark:text-slate-300 font-medium">Stakes: {activeCase.stakes}</span>
              </div>
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug text-balance">
                {activeCase.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">{activeCase.subtitle}</p>
              <div className="text-xs text-slate-600 dark:text-slate-400 pt-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Actors:</span>{" "}
                {activeCase.players.join(" · ")}
              </div>
            </div>

            {/* Visual Dossier Plate & Game-Theoretic Architecture Diagram */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch pt-1">
              <div className="xl:col-span-4">
                <EditorialArtPlate
                  art={getEditorialArtForWeek(activeCase.weekId)}
                  className="h-40 sm:h-44 xl:h-full min-h-[164px] w-full"
                  showPlateCaption
                  caption={`${activeCase.industry.split("/")[0].trim()} · ${formatClassLabel(activeCase.weekId)}`}
                />
              </div>
              <div className="xl:col-span-8">
                <BusinessCaseDiagram dossier={activeCase} />
              </div>
            </div>

            {/* Key Takeaway & Strategic Dilemma Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-stone-200/90 dark:border-slate-800">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                  Executive Takeaway
                </div>
                <p className="text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  “{activeCase.executiveTakeaway}”
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Core Strategic Dilemma
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeCase.strategicDilemma}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Payoff Matrix & Equilibrium Sensitivity Lab */}
          <BusinessCasePayoffLab dossier={activeCase} />

          {/* Collapsible Deep-Dive Sections */}
          <div className="border-t border-stone-200/90 dark:border-slate-800">
            <EditorialSection
              title="1. Market Context & Strategic Conditions"
              summary="Industry structure, asset positions, and timing before strategic interaction begins."
              defaultOpen={false}
              expandSignal={expandSignal}
            >
              <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl whitespace-pre-line">
                {activeCase.context}
              </p>
            </EditorialSection>

            <EditorialSection
              title={`2. Game-Theoretic Model Mapping — ${activeCase.gameModelMapping.modelType}`}
              summary={`Equilibrium concept: ${activeCase.gameModelMapping.equilibriumConcept}`}
              defaultOpen={true}
              expandSignal={expandSignal}
            >
              <dl className="divide-y divide-stone-200/90 dark:divide-slate-800 border border-stone-200/90 dark:border-slate-800 rounded-xl bg-[#F7F5F0]/80 dark:bg-slate-950/55 text-sm">
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-stone-600 dark:text-slate-400">Players & Objectives</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 text-slate-800 dark:text-slate-200">{activeCase.gameModelMapping.players}</dd>
                </div>
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-stone-600 dark:text-slate-400">Action Spaces & Timing</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 text-slate-800 dark:text-slate-200">{activeCase.gameModelMapping.actionSpaces}</dd>
                </div>
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-stone-600 dark:text-slate-400">Information Structure</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 text-slate-800 dark:text-slate-200">{activeCase.gameModelMapping.informationStructure}</dd>
                </div>
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-stone-600 dark:text-slate-400">Equilibrium Concept</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 font-medium text-blue-900 dark:text-blue-200">{activeCase.gameModelMapping.equilibriumConcept}</dd>
                </div>
                <div className="p-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold text-stone-600 dark:text-slate-400">Strategic Mechanism</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2 text-slate-700 dark:text-slate-300 leading-relaxed">{activeCase.gameModelMapping.strategicLogic}</dd>
                </div>
              </dl>
            </EditorialSection>

            <EditorialSection
              title="3. Empirical Outcome & Market Verification"
              summary="What happened in practice and how market behavior matched equilibrium predictions."
              defaultOpen={false}
              expandSignal={expandSignal}
            >
              <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl whitespace-pre-line">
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
                <div
                  role="tablist"
                  aria-label="Filter case sources"
                  className="flex items-center gap-1 p-1 bg-[#F7F5F0] dark:bg-slate-950/70 border border-stone-200/90 dark:border-slate-800 rounded-lg w-fit text-xs"
                >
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
                      role="tab"
                      aria-selected={sourceFilter === tab.id}
                      key={tab.id}
                      onClick={() => setSourceFilter(tab.id)}
                      className={`px-2.5 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        sourceFilter === tab.id
                          ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-100 border border-stone-200/90 dark:border-slate-700 font-semibold"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="divide-y divide-stone-200/90 dark:divide-slate-800 border border-stone-200/90 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
                  {filteredSources.map((source, sIdx) => (
                    <div key={sIdx} className="p-4 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
                        <span>
                          {getCitationLabel(source.type)} · {source.year}
                          {source.referenceId ? ` · ${source.referenceId}` : ""}
                        </span>
                        {source.url && (
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-200"
                          >
                            Source Link ↗
                          </a>
                        )}
                      </div>
                      <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        {source.title}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">{source.authorsOrSource}</div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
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
                  <table className="w-full border-collapse text-xs sm:text-sm border border-stone-200/90 dark:border-slate-800">
                    <thead>
                      <tr className="bg-[#F7F5F0]/90 dark:bg-slate-950/60 border-b border-stone-200/90 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                        <th className="p-3 border-r border-stone-200/90 dark:border-slate-800 text-left font-semibold w-1/2">
                          Commitment Is More Valuable When
                        </th>
                        <th className="p-3 text-left font-semibold w-1/2">
                          Flexibility Is More Valuable When
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200/90 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                      <tr>
                        <td className="p-3 border-r border-stone-200/90 dark:border-slate-800">
                          Rival response is highly sensitive to future incentives (strategic substitutes)
                        </td>
                        <td className="p-3">
                          Demand, technology, or regulations are deeply volatile
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-r border-stone-200/90 dark:border-slate-800">
                          Scarce resources or first-mover moats can be secured early (EUV lithography, spectrum)
                        </td>
                        <td className="p-3">
                          Digital or hardware assets face rapid technological obsolescence
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-r border-stone-200/90 dark:border-slate-800">
                          Reversal would destroy executive or institutional credibility
                        </td>
                        <td className="p-3">
                          Staged learning, prototyping, and real-option value are critical
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-r border-stone-200/90 dark:border-slate-800">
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
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                <li>
                  <strong className="text-slate-900 dark:text-slate-100">1. Order of Play:</strong> Clarify whether rivals move simultaneously (normal form) or sequentially with observable commitment (extensive form).
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-slate-100">2. Observability:</strong> If competitors cannot independently audit your move, it carries zero deterrence or signalling value.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-slate-100">3. Sunk Costs vs. Marginal Incentives:</strong> Ignore historical spend unless it permanently changes tomorrow&apos;s marginal cost curve.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-slate-100">4. Subgame Credibility:</strong> Verify whether your organization will still execute the threatened action when tested at the future decision node.
                </li>
              </ul>
            </EditorialSection>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center bg-[#F7F5F0]/85 dark:bg-slate-950/60 rounded-xl border border-stone-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm">
          No case studies found for this class.
        </div>
      )}
    </div>
  );
};
