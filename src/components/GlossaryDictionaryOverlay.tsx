import React, { useEffect, useMemo, useRef, useState } from "react";
import { GLOSSARY_LEXICON, type WorkedDerivation } from "../data/expositionData";
import { useGlossaryDictionary } from "../contexts/GlossaryDictionaryContext";
import { getEnrichedGlossaryTerm } from "../utils/glossaryEnricher";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";
import { MathTex } from "./MathTex";

type DetailTab = "derivation" | "business";
type SortOrder = "class" | "alpha";

export const GlossaryDictionaryOverlay: React.FC = () => {
  const ctx = useGlossaryDictionary();
  const isOpen = ctx?.isOpen ?? false;
  const activeTermId = ctx?.activeTermId ?? null;
  const searchSeed = ctx?.searchSeed ?? "";
  const highlightsEnabled = ctx?.highlightsEnabled ?? true;

  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState<number | "all">("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("class");
  const [detailTab, setDetailTab] = useState<DetailTab>("derivation");
  const [derivationSlot, setDerivationSlot] = useState<"primary" | "companion">("primary");
  const [stepIdx, setStepIdx] = useState(0);
  const [showAllSteps, setShowAllSteps] = useState(false);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const detailScrollRef = useRef<HTMLDivElement | null>(null);
  const termListRef = useRef<HTMLDivElement | null>(null);

  // Sync external searchSeed when opened
  useEffect(() => {
    if (isOpen) {
      if (searchSeed) {
        setQuery(searchSeed);
      }
      const timer = window.setTimeout(() => {
        if (!activeTermId) {
          searchInputRef.current?.focus();
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, searchSeed, activeTermId]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = GLOSSARY_LEXICON.filter((entry) => {
      if (classFilter !== "all" && entry.relatedWeekId !== classFilter) {
        return false;
      }
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.shortDefinition.toLowerCase().includes(q) ||
        entry.strategicTakeaway.toLowerCase().includes(q) ||
        (entry.aliases ?? []).some((a) => a.toLowerCase().includes(q)) ||
        formatClassLabel(entry.relatedWeekId).toLowerCase().includes(q) ||
        formatClassShort(entry.relatedWeekId).toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortOrder === "alpha") {
        return a.term.localeCompare(b.term);
      }
      if (a.relatedWeekId !== b.relatedWeekId) {
        return a.relatedWeekId - b.relatedWeekId;
      }
      return a.term.localeCompare(b.term);
    });
  }, [query, classFilter, sortOrder]);

  // Resolve currently displayed term (fallback to first filtered entry if none selected)
  const resolvedTermId = useMemo(() => {
    if (activeTermId && GLOSSARY_LEXICON.some((e) => e.id === activeTermId)) {
      return activeTermId;
    }
    return filteredEntries[0]?.id ?? GLOSSARY_LEXICON[0]?.id ?? null;
  }, [activeTermId, filteredEntries]);

  const enriched = useMemo(
    () => (resolvedTermId ? getEnrichedGlossaryTerm(resolvedTermId) : null),
    [resolvedTermId]
  );

  // Reset derivation stepper & case selection whenever the selected term changes
  useEffect(() => {
    if (!enriched) return;
    setDerivationSlot(enriched.preferredDerivationSlot);
    setStepIdx(0);
    setShowAllSteps(false);
    setActiveCaseIdx(0);
    detailScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [enriched?.entry.id, enriched?.preferredDerivationSlot]);

  // Keep the selected term visible in the left index rail across the expanded lexicon
  useEffect(() => {
    if (!isOpen || !resolvedTermId || !termListRef.current) return;
    const activeBtn = termListRef.current.querySelector<HTMLElement>(
      `[data-term-row-id="${resolvedTermId}"]`
    );
    activeBtn?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [isOpen, resolvedTermId, classFilter, sortOrder]);

  // Keyboard navigation: Escape closes, Up/Down cycles dictionary entries
  useEffect(() => {
    if (!isOpen || !ctx) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        ctx.closeOverlay();
        return;
      }

      const target = e.target as HTMLElement | null;
      const inInput = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (inInput) return;

      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (filteredEntries.length === 0) return;
        e.preventDefault();
        const curIdx = filteredEntries.findIndex((item) => item.id === resolvedTermId);
        const delta = e.key === "ArrowDown" ? 1 : -1;
        const nextIdx =
          curIdx === -1
            ? 0
            : (curIdx + delta + filteredEntries.length) % filteredEntries.length;
        ctx.setActiveTermId(filteredEntries[nextIdx].id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, ctx, filteredEntries, resolvedTermId]);

  if (!isOpen || !ctx) return null;

  const activeDerivation: WorkedDerivation | null =
    derivationSlot === "companion"
      ? enriched?.companionDerivation ?? enriched?.primaryDerivation ?? null
      : enriched?.primaryDerivation ?? enriched?.companionDerivation ?? null;

  const primaryFormulaPair = enriched?.matchedFormulaPairs[0] ?? null;
  const activeCase = enriched?.linkedCases[activeCaseIdx] ?? enriched?.linkedCases[0] ?? null;

  const handleJump = (weekId: number, subTab: "notes" | "simulator" | "exercise") => {
    ctx.closeOverlay();
    ctx.navigateToWeek?.(weekId, subTab);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-dictionary-heading"
      data-glossary-overlay="true"
      className="print-hide fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-2 sm:p-4 lg:p-6 animate-fadeIn"
      onClick={ctx.closeOverlay}
    >
      <div
        className="w-full max-w-6xl h-[92vh] sm:h-[88vh] flex flex-col rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* TOP OVERLAY HEADER (Clean Editorial Single-Row Controls) */}
        <header className="px-5 sm:px-6 py-4 border-b border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/75 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0 space-y-0.5">
            <h2
              id="glossary-dictionary-heading"
              className="font-serif text-lg sm:text-xl font-semibold text-slate-950 dark:text-slate-50 leading-tight"
            >
              Interactive Game Theory Dictionary
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              {GLOSSARY_LEXICON.length} canonical terms · Mathematical derivations &amp; MBA business dossiers
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0 flex-wrap">
            {/* Auto-Highlight Preference Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={highlightsEnabled}
              onClick={ctx.toggleHighlights}
              className={`inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                highlightsEnabled
                  ? "border-blue-300 dark:border-blue-700 bg-blue-50/75 dark:bg-blue-950/45 text-blue-900 dark:text-blue-200"
                  : "border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
              title="Toggle automatic inline term highlighting across lecture notes, recaps, and flashcards"
            >
              <span>Auto-Highlight Terms:</span>
              <span className="font-mono font-semibold">
                {highlightsEnabled ? "ON" : "OFF"}
              </span>
            </button>

            <button
              type="button"
              onClick={ctx.closeOverlay}
              aria-label="Close term dictionary overlay"
              className="px-3 py-1.5 min-h-[36px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              Close · Esc
            </button>
          </div>
        </header>

        {/* TWO-ZONE BODY: LEFT TERM INDEX + RIGHT DERIVATION & BUSINESS CONTEXT STAGE */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
          {/* LEFT RAIL: SEARCHABLE TERM-DICTIONARY INDEX */}
          <aside
            aria-label="Glossary term index"
            className="w-full lg:w-[320px] xl:w-[348px] shrink-0 border-b lg:border-b-0 lg:border-r border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/60 dark:bg-slate-950/50 flex flex-col max-h-[34vh] lg:max-h-none"
          >
            {/* Search & Sort Controls */}
            <div className="p-3.5 sm:p-4 border-b border-stone-200/80 dark:border-slate-800 space-y-2.5 shrink-0">
              <div className="relative">
                <label htmlFor="dictionary-search-input" className="sr-only">
                  Search game theory terms
                </label>
                <input
                  ref={searchInputRef}
                  id="dictionary-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search term, alias, or class..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-700 dark:focus:ring-blue-400"
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                  {filteredEntries.length} of {GLOSSARY_LEXICON.length} terms
                </span>
                <div
                  role="group"
                  aria-label="Sort dictionary terms"
                  className="flex items-center gap-0.5 p-0.5 rounded-md bg-stone-200/70 dark:bg-slate-900 border border-stone-200 dark:border-slate-800"
                >
                  <button
                    type="button"
                    aria-pressed={sortOrder === "class"}
                    onClick={() => setSortOrder("class")}
                    className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      sortOrder === "class"
                        ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    By Class
                  </button>
                  <button
                    type="button"
                    aria-pressed={sortOrder === "alpha"}
                    onClick={() => setSortOrder("alpha")}
                    className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      sortOrder === "alpha"
                        ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    A–Z
                  </button>
                </div>
              </div>

              {/* Compact Class Filter Strip */}
              <div
                role="group"
                aria-label="Filter terms by class"
                className="flex items-center gap-1 overflow-x-auto pb-0.5"
              >
                <button
                  type="button"
                  aria-pressed={classFilter === "all"}
                  onClick={() => setClassFilter("all")}
                  className={`px-2 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    classFilter === "all"
                      ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                      : "bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                  }`}
                >
                  All
                </button>
                {Array.from({ length: 12 }, (_, i) => i).map((wId) => (
                  <button
                    key={wId}
                    type="button"
                    aria-pressed={classFilter === wId}
                    onClick={() => setClassFilter(wId)}
                    className={`px-2 py-1 rounded font-mono tabular-nums text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      classFilter === wId
                        ? "bg-blue-800 dark:bg-blue-500 text-white font-semibold"
                        : "bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    {formatClassShort(wId)}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Term List */}
            <div
              ref={termListRef}
              className="flex-1 overflow-y-auto divide-y divide-stone-200/75 dark:divide-slate-800/80"
            >
              {filteredEntries.length === 0 ? (
                <div className="p-6 text-center space-y-2 text-xs text-slate-500 dark:text-slate-400">
                  <p>No glossary terms match “{query}”.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setClassFilter("all");
                    }}
                    className="font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                filteredEntries.map((entry) => {
                  const selected = entry.id === resolvedTermId;
                  return (
                    <button
                      key={entry.id}
                      data-term-row-id={entry.id}
                      type="button"
                      onClick={() => ctx.setActiveTermId(entry.id)}
                      aria-current={selected ? "true" : undefined}
                      className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                        selected
                          ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white"
                          : "hover:bg-white/75 dark:hover:bg-slate-900/60 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`font-serif text-[13.5px] leading-snug ${
                            selected
                              ? "font-semibold text-blue-900 dark:text-blue-300"
                              : "font-medium text-slate-900 dark:text-slate-100"
                          }`}
                        >
                          {entry.term}
                        </span>
                        <span className="font-mono tabular-nums text-[10.5px] text-slate-500 dark:text-slate-400 shrink-0">
                          {formatClassShort(entry.relatedWeekId)}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {entry.shortDefinition}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* RIGHT STAGE: DEEP MATHEMATICAL DERIVATION & BUSINESS CONTEXT */}
          <div
            ref={detailScrollRef}
            className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-7 lg:p-8 space-y-6 bg-white dark:bg-slate-900"
          >
            {enriched ? (
              <>
                {/* Term Identity & Direct Module Jump Bar */}
                <div className="space-y-3 pb-5 border-b border-stone-200/90 dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                        {enriched.classLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{enriched.classDomain}</span>
                      {enriched.entry.aliases && enriched.entry.aliases.length > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="truncate max-w-xs">
                            Also: {enriched.entry.aliases.slice(0, 3).join(", ")}
                          </span>
                        </>
                      )}
                    </div>

                    {ctx.navigateToWeek && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleJump(enriched.entry.relatedWeekId, "notes")}
                          className="px-2.5 py-1.5 rounded-lg border border-stone-200 dark:border-slate-700 bg-[#FBF9F5] dark:bg-slate-950 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Open {enriched.classShort} Notes →
                        </button>
                        <button
                          type="button"
                          onClick={() => handleJump(enriched.entry.relatedWeekId, "simulator")}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:opacity-90 text-xs font-semibold transition-opacity whitespace-nowrap cursor-pointer"
                        >
                          Launch Lab →
                        </button>
                      </div>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.8rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-snug text-balance">
                    {enriched.entry.term}
                  </h3>

                  <p className="text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed max-w-[68ch]">
                    {enriched.entry.shortDefinition}
                  </p>

                  {/* Canonical Formula Block */}
                  {enriched.entry.formulaLatex && (
                    <div className="mt-3 py-3.5 px-4 rounded-xl bg-[#FBF9F5] dark:bg-slate-950/75 border border-stone-200/90 dark:border-slate-800 overflow-x-auto text-slate-950 dark:text-slate-50">
                      <MathTex math={enriched.entry.formulaLatex} display />
                    </div>
                  )}

                  {/* Executive Takeaway & Exam Trap */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs leading-relaxed">
                    <div className="p-3.5 rounded-xl border border-stone-200/85 dark:border-slate-800 bg-[#F7F5F0]/55 dark:bg-slate-950/45 space-y-1">
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        Strategic Meaning
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {enriched.entry.strategicTakeaway}
                      </p>
                    </div>
                    {primaryFormulaPair && (
                      <div className="p-3.5 rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/45 dark:bg-amber-950/20 space-y-1">
                        <div className="font-semibold text-amber-950 dark:text-amber-200">
                          Common MBA Exam Pitfall · {primaryFormulaPair.conceptTitle}
                        </div>
                        <p className="text-amber-900/90 dark:text-amber-200/90">
                          {primaryFormulaPair.commonTrap}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* DEEP-DIVE SEGMENTED TABS: MATHEMATICAL DERIVATION vs. BUSINESS CONTEXT */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Term deep-dive view"
                    className="flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950 border border-stone-200/90 dark:border-slate-800 text-xs"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={detailTab === "derivation"}
                      onClick={() => setDetailTab("derivation")}
                      className={`px-3.5 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        detailTab === "derivation"
                          ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                      }`}
                    >
                      In-Depth Mathematical Derivation
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={detailTab === "business"}
                      onClick={() => setDetailTab("business")}
                      className={`px-3.5 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                        detailTab === "business"
                          ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                      }`}
                    >
                      Business Context &amp; Cases ({enriched.linkedCases.length})
                    </button>
                  </div>

                  {detailTab === "derivation" &&
                    enriched.primaryDerivation &&
                    enriched.companionDerivation && (
                      <div
                        role="group"
                        aria-label="Choose derivation track"
                        className="flex items-center gap-1 p-1 rounded-lg bg-[#F7F5F0] dark:bg-slate-950 border border-stone-200/90 dark:border-slate-800 text-xs"
                      >
                        <button
                          type="button"
                          aria-pressed={derivationSlot === "primary"}
                          onClick={() => {
                            setDerivationSlot("primary");
                            setStepIdx(0);
                          }}
                          className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            derivationSlot === "primary"
                              ? "bg-white dark:bg-slate-800 text-blue-900 dark:text-blue-300 font-semibold"
                              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                          }`}
                        >
                          Core Model
                        </button>
                        <button
                          type="button"
                          aria-pressed={derivationSlot === "companion"}
                          onClick={() => {
                            setDerivationSlot("companion");
                            setStepIdx(0);
                          }}
                          className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            derivationSlot === "companion"
                              ? "bg-white dark:bg-slate-800 text-blue-900 dark:text-blue-300 font-semibold"
                              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                          }`}
                        >
                          Applied Extension
                        </button>
                      </div>
                    )}
                </div>

                {/* TAB 1: INTERACTIVE STEP-BY-STEP MATHEMATICAL DERIVATION */}
                {detailTab === "derivation" && activeDerivation && (
                  <section
                    aria-label="In-depth mathematical derivation"
                    className="space-y-5 animate-fadeIn"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50">
                          {activeDerivation.title}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setShowAllSteps((prev) => !prev)}
                          className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                        >
                          {showAllSteps
                            ? "Switch to Step-by-Step"
                            : `View All ${activeDerivation.steps.length} Steps`}
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {activeDerivation.subtitle}
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1 max-w-[68ch]">
                        <strong className="font-semibold text-slate-900 dark:text-slate-100">
                          Setup:{" "}
                        </strong>
                        {activeDerivation.problemPrompt}
                      </p>
                    </div>

                    {!showAllSteps ? (
                      <div className="space-y-4">
                        {/* Step Selector Strip */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {activeDerivation.steps.map((s, idx) => (
                            <button
                              key={s.stepNumber}
                              type="button"
                              onClick={() => setStepIdx(idx)}
                              aria-current={idx === stepIdx ? "step" : undefined}
                              className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                                idx === stepIdx
                                  ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100 font-semibold"
                                  : idx < stepIdx
                                    ? "bg-blue-50/75 dark:bg-blue-950/35 text-blue-900 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-stone-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
                              }`}
                            >
                              {s.stepNumber}. {s.label}
                            </button>
                          ))}
                        </div>

                        {/* Active Step Proof Panel */}
                        {(() => {
                          const step =
                            activeDerivation.steps[stepIdx] ?? activeDerivation.steps[0];
                          return (
                            <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/60 p-5 space-y-3.5">
                              <div className="flex items-baseline justify-between gap-3 text-xs">
                                <span className="font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                                  Step {step.stepNumber} of {activeDerivation.steps.length} ·{" "}
                                  {step.label}
                                </span>
                                <span className="text-slate-500 dark:text-slate-400">
                                  {step.goal}
                                </span>
                              </div>

                              <div className="py-3.5 px-4 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 overflow-x-auto text-slate-950 dark:text-slate-50">
                                <MathTex math={step.mathLatex} display />
                              </div>

                              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed max-w-[66ch]">
                                {step.intuition}
                              </p>

                              {step.checkpointNote && (
                                <p className="text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-stone-200/80 dark:border-slate-800">
                                  <strong className="font-semibold text-slate-900 dark:text-slate-200">
                                    Verification Check:{" "}
                                  </strong>
                                  {step.checkpointNote}
                                </p>
                              )}

                              <div className="flex items-center justify-between pt-2">
                                <button
                                  type="button"
                                  disabled={stepIdx === 0}
                                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                                  className="px-3 py-1.5 min-h-[34px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                                >
                                  ← Previous Step
                                </button>
                                <button
                                  type="button"
                                  disabled={stepIdx >= activeDerivation.steps.length - 1}
                                  onClick={() =>
                                    setStepIdx((i) =>
                                      Math.min(activeDerivation.steps.length - 1, i + 1)
                                    )
                                  }
                                  className="px-3.5 py-1.5 min-h-[34px] rounded-lg bg-blue-800 dark:bg-blue-500 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                                >
                                  Next Step →
                                </button>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    ) : (
                      <ol className="space-y-4">
                        {activeDerivation.steps.map((step) => (
                          <li
                            key={step.stepNumber}
                            className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/60 p-4 space-y-2.5"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                              <span className="font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                                Step {step.stepNumber} · {step.label}
                              </span>
                              <span className="text-slate-500 dark:text-slate-400">
                                {step.goal}
                              </span>
                            </div>
                            <div className="py-2.5 px-3.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 overflow-x-auto text-slate-950 dark:text-slate-50">
                              <MathTex math={step.mathLatex} display />
                            </div>
                            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                              {step.intuition}
                            </p>
                          </li>
                        ))}
                      </ol>
                    )}

                    {/* Final Equilibrium Box */}
                    <div className="rounded-xl border border-emerald-200/90 dark:border-emerald-800/70 bg-emerald-50/45 dark:bg-emerald-950/20 p-4 space-y-2">
                      <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                        Equilibrium Result
                      </div>
                      <div className="overflow-x-auto text-slate-950 dark:text-slate-50">
                        <MathTex math={activeDerivation.finalResultLatex} display />
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {activeDerivation.finalTakeaway}
                      </p>
                    </div>

                    {/* Paired Intuition ↔ Formula Reading Guide */}
                    {enriched.matchedFormulaPairs.length > 0 && (
                      <div className="pt-4 border-t border-stone-200/85 dark:border-slate-800 space-y-3">
                        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Companion Formulas in {enriched.classLabel}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {enriched.matchedFormulaPairs.slice(0, 2).map((pair) => (
                            <div
                              key={pair.id}
                              className="p-3.5 rounded-xl border border-stone-200/85 dark:border-slate-800 bg-[#FBF9F5]/80 dark:bg-slate-950/50 space-y-2 text-xs"
                            >
                              <div className="font-serif font-semibold text-sm text-slate-950 dark:text-slate-100">
                                {pair.conceptTitle}
                              </div>
                              <div className="py-2 px-2.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/70 dark:border-slate-800 overflow-x-auto text-slate-950 dark:text-slate-50">
                                <MathTex math={pair.formalLatex} />
                              </div>
                              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                {pair.formalReadingGuide}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {/* TAB 2: REAL-WORLD BUSINESS CONTEXT & EXECUTIVE CASE DOSSIERS */}
                {detailTab === "business" && (
                  <section
                    aria-label="Real-world business context and case dossiers"
                    className="space-y-5 animate-fadeIn"
                  >
                    {enriched.linkedCases.length > 1 && (
                      <div
                        role="group"
                        aria-label="Select linked business case dossier"
                        className="flex items-center gap-1.5 flex-wrap text-xs"
                      >
                        {enriched.linkedCases.map((dossier, idx) => (
                          <button
                            key={dossier.id}
                            type="button"
                            aria-pressed={activeCaseIdx === idx}
                            onClick={() => setActiveCaseIdx(idx)}
                            className={`px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer text-left ${
                              activeCaseIdx === idx
                                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100 font-semibold"
                                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-stone-200 dark:border-slate-800 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                            }`}
                          >
                            {dossier.title}
                          </button>
                        ))}
                      </div>
                    )}

                    {activeCase && (
                      <article className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950/60 p-5 sm:p-6 space-y-5">
                        <div className="space-y-1 border-b border-stone-200/85 dark:border-slate-800 pb-4">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-blue-800 dark:text-blue-400">
                              {activeCase.industry}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{activeCase.timeframe}</span>
                            <span aria-hidden="true">·</span>
                            <span>{formatClassLabel(activeCase.weekId)}</span>
                          </div>
                          <h4 className="font-serif text-xl font-semibold text-slate-950 dark:text-slate-50">
                            {activeCase.title}
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {activeCase.subtitle}
                          </p>
                        </div>

                        <div className="space-y-3 text-sm text-slate-800 dark:text-slate-200 leading-relaxed max-w-[68ch]">
                          <p>
                            <strong className="font-semibold text-slate-950 dark:text-white">
                              Stakes:{" "}
                            </strong>
                            {activeCase.stakes}
                          </p>
                          <p>
                            <strong className="font-semibold text-slate-950 dark:text-white">
                              Strategic Dilemma:{" "}
                            </strong>
                            {activeCase.strategicDilemma}
                          </p>
                        </div>

                        {/* Structured Game Model Mapping */}
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-200/85 dark:border-slate-800 text-xs">
                          <div className="space-y-1">
                            <dt className="font-semibold text-slate-500 dark:text-slate-400">
                              Formal Model &amp; Equilibrium
                            </dt>
                            <dd className="text-slate-900 dark:text-slate-100 leading-relaxed">
                              {activeCase.gameModelMapping.modelType} —{" "}
                              <span className="font-medium text-blue-800 dark:text-blue-400">
                                {activeCase.gameModelMapping.equilibriumConcept}
                              </span>
                            </dd>
                          </div>
                          <div className="space-y-1">
                            <dt className="font-semibold text-slate-500 dark:text-slate-400">
                              Players &amp; Action Spaces
                            </dt>
                            <dd className="text-slate-700 dark:text-slate-300 leading-relaxed">
                              {activeCase.gameModelMapping.actionSpaces}
                            </dd>
                          </div>
                          <div className="sm:col-span-2 space-y-1">
                            <dt className="font-semibold text-slate-500 dark:text-slate-400">
                              Equilibrium Strategic Logic
                            </dt>
                            <dd className="text-slate-800 dark:text-slate-200 leading-relaxed">
                              {activeCase.gameModelMapping.strategicLogic}
                            </dd>
                          </div>
                        </dl>

                        {/* Empirical Outcome & Executive Takeaway */}
                        <div className="pt-4 border-t border-stone-200/85 dark:border-slate-800 space-y-3 text-xs sm:text-[13px] leading-relaxed">
                          <p className="text-slate-700 dark:text-slate-300">
                            <strong className="font-semibold text-slate-950 dark:text-white">
                              Empirical Outcome:{" "}
                            </strong>
                            {activeCase.empiricalOutcome}
                          </p>
                          <p className="text-slate-900 dark:text-slate-100 font-medium">
                            <strong className="font-semibold text-blue-900 dark:text-blue-300">
                              Boardroom Takeaway:{" "}
                            </strong>
                            {activeCase.executiveTakeaway}
                          </p>
                        </div>
                      </article>
                    )}
                  </section>
                )}

                {/* CROSS-LINKED RELATED TERMS FOOTER */}
                {enriched.relatedTerms.length > 0 && (
                  <footer className="pt-5 border-t border-stone-200/90 dark:border-slate-800 space-y-2.5">
                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Related Concepts in the Dictionary
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {enriched.relatedTerms.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => ctx.setActiveTermId(rel.id)}
                          className="px-3 py-1.5 rounded-lg border border-stone-200/90 dark:border-slate-800 bg-[#FBF9F5] dark:bg-slate-950 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-900 dark:hover:text-blue-300 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {rel.term}{" "}
                          <span className="font-mono text-[10.5px] text-slate-400 dark:text-slate-500 ml-1">
                            {formatClassShort(rel.relatedWeekId)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </footer>
                )}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
