import React, { useEffect, useMemo, useRef, useState } from "react";
import type { BeamerFrameSlide, CuratedWeekDeck } from "../data/curatedDecks";
import { BeamerSlideRenderer } from "./BeamerSlideRenderer";
import { buildDeckOutlineSections } from "./PresenterSectionOutline";
import { ExportPptxModal } from "./ExportPptxModal";
import { PrintToPdfModal } from "./PrintToPdfModal";
import { formatClassLabel, stripLeadingModulePrefix } from "../utils/classLabeling";
import { AnnotatedProse } from "./GlossaryTerm";
import { useGlossaryDictionary } from "../contexts/GlossaryDictionaryContext";
import {
  APPENDIX_CHECKS_EVENT,
  clearAppendixCheckAnswersForIds,
  readAppendixCheckAnswers,
  type AppendixCheckAnswerMap,
} from "../data/appendixSelfStudyCatalog";

interface UnifiedSlideWebViewProps {
  deck: CuratedWeekDeck;
  onPresentAt?: (launch: {
    weekId: number;
    section: "main" | "appendix";
    slideIndex: number;
  }) => void;
}

interface SlideWebSectionProps {
  slide: BeamerFrameSlide;
  indexLabel: string;
  section: "main" | "appendix";
  slideIndex: number;
  weekId: number;
  globalShowNotes: boolean;
  onPresentAt?: UnifiedSlideWebViewProps["onPresentAt"];
}

const SlideWebSection: React.FC<SlideWebSectionProps> = ({
  slide,
  indexLabel,
  section,
  slideIndex,
  weekId,
  globalShowNotes,
  onPresentAt,
}) => {
  const webStageCount = slide.baseRevealStepCount ?? (slide.revealStages?.length ?? 0);
  const maxStep = Math.max(0, webStageCount - 1);
  const hasSteps = maxStep > 0;

  // On the web reading view, default to full revealed state for effortless textbook reading;
  // clicking "Step-by-Step" enters interactive walkthrough mode starting at step 0.
  const [stepModeActive, setStepModeActive] = useState(false);
  const [revealStep, setRevealStep] = useState(maxStep);
  const [localNotesOpen, setLocalNotesOpen] = useState<boolean | null>(null);

  const notesVisible = localNotesOpen !== null ? localNotesOpen : globalShowNotes;
  const hasNotes =
    slide.speakerNotes.talkingPoints.length > 0 ||
    Boolean(slide.speakerNotes.pitfallAlert);

  const handleToggleStepMode = () => {
    if (stepModeActive) {
      setStepModeActive(false);
      setRevealStep(maxStep);
    } else {
      setStepModeActive(true);
      setRevealStep(0);
    }
  };

  return (
    <article
      id={`web-slide-${slide.id}`}
      className="lecture-slide-article group py-8 sm:py-10 first:pt-5 last:pb-4 scroll-mt-36"
    >
      {/* Quiet Editorial Margin Bar (Unboxed, Low-Chrome) */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`font-mono tabular-nums font-semibold shrink-0 ${
              section === "appendix"
                ? "text-amber-800 dark:text-amber-300"
                : "text-blue-800 dark:text-blue-400"
            }`}
          >
            {indexLabel}
          </span>
          {slide.sectionTag && (
            <>
              <span className="text-stone-300 dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-500 dark:text-slate-400 truncate">
                {slide.sectionTag}
              </span>
            </>
          )}
        </div>

        <div className="print-hide flex items-center gap-1 sm:gap-1.5 shrink-0 opacity-85 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          {hasSteps && (
            <button
              type="button"
              onClick={handleToggleStepMode}
              className={`px-2.5 py-1 rounded-md text-[11.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                stepModeActive
                  ? "bg-blue-800 dark:bg-blue-500 text-white"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800/80"
              }`}
              title="Toggle interactive step-by-step classroom reveal on this slide"
            >
              {stepModeActive ? "Show Full" : "Step-by-Step"}
            </button>
          )}

          {hasNotes && (
            <button
              type="button"
              aria-expanded={notesVisible}
              onClick={() => setLocalNotesOpen(!notesVisible)}
              className={`px-2.5 py-1 rounded-md text-[11.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                notesVisible
                  ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800/80"
              }`}
            >
              {notesVisible ? "Hide Note" : "Study Note"}
            </button>
          )}

          {onPresentAt && (
            <button
              type="button"
              onClick={() =>
                onPresentAt({
                  weekId,
                  section,
                  slideIndex,
                })
              }
              className="px-2.5 py-1 rounded-md text-[11.5px] font-medium text-slate-500 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-300 hover:bg-stone-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer whitespace-nowrap"
              title={`Open Presenter Mode directly on ${indexLabel}`}
            >
              Present ↗
            </button>
          )}
        </div>
      </div>

      {/* Seamless Editorial Textbook Content Flow (100% Parity with Presenter Mode) */}
      <div>
        <BeamerSlideRenderer
          slide={slide}
          revealStep={stepModeActive ? revealStep : maxStep}
          onChangeRevealStep={(nextStep) => {
            setStepModeActive(true);
            setRevealStep(nextStep);
          }}
          hideRevealBar={!stepModeActive}
          editorialWebMode
        />
      </div>

      {/* Collapsible Scholarly Marginalia / Instructor Notes Drawer */}
      {hasNotes && notesVisible && (
        <aside
          aria-label={`Instructor and study notes for ${slide.title}`}
          className="print-preserve-notes mt-6 px-5 py-4 rounded-xl border border-stone-200/85 dark:border-slate-800 bg-[#F7F5F0]/80 dark:bg-slate-950/55 space-y-2.5 text-xs animate-fadeIn"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-200/70 dark:border-slate-800">
            <span className="font-serif text-[13px] font-semibold text-slate-800 dark:text-slate-200">
              Instructor Commentary &amp; Study Notes
            </span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
              ~{slide.speakerNotes.suggestedMinutes} min
            </span>
          </div>

          <ul className="space-y-1.5 text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-4 max-w-[68ch]">
            {slide.speakerNotes.talkingPoints.map((pt, i) => (
              <li key={i}>
                <AnnotatedProse text={pt} maxTerms={4} />
              </li>
            ))}
          </ul>

          {slide.speakerNotes.pitfallAlert && (
            <p className="text-[13px] text-amber-900 dark:text-amber-300 pt-1 leading-relaxed max-w-[68ch]">
              <strong className="font-semibold">Watch out: </strong>
              <AnnotatedProse text={slide.speakerNotes.pitfallAlert} maxTerms={3} />
            </p>
          )}
        </aside>
      )}
    </article>
  );
};

export const UnifiedSlideWebView: React.FC<UnifiedSlideWebViewProps> = ({
  deck,
  onPresentAt,
}) => {
  const glossary = useGlossaryDictionary();
  const [globalShowNotes, setGlobalShowNotes] = useState(false);
  const [appendixShowNotes, setAppendixShowNotes] = useState(true);
  const [checkAnswers, setCheckAnswers] = useState<AppendixCheckAnswerMap>(() =>
    readAppendixCheckAnswers()
  );
  const [activeAnchorId, setActiveAnchorId] = useState<string>("main-opening");
  const [showExportPptxModal, setShowExportPptxModal] = useState(false);
  const [showPrintPdfModal, setShowPrintPdfModal] = useState(false);
  const [readingProgressPct, setReadingProgressPct] = useState(0);
  const streamContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncChecks = () => setCheckAnswers(readAppendixCheckAnswers());
    syncChecks();
    window.addEventListener(APPENDIX_CHECKS_EVENT, syncChecks);
    return () => window.removeEventListener(APPENDIX_CHECKS_EVENT, syncChecks);
  }, [deck.weekId]);

  const appendixCheckSlides = useMemo(
    () => deck.appendixSlides.filter((s) => Boolean(s.selfStudy?.pauseAndCheck)),
    [deck.appendixSlides]
  );

  const appendixCheckStats = useMemo(() => {
    let answered = 0;
    let passed = 0;
    for (const slide of appendixCheckSlides) {
      const check = slide.selfStudy?.pauseAndCheck;
      if (!check) continue;
      const picked = checkAnswers[slide.id];
      if (typeof picked === "number") {
        answered += 1;
        if (picked === check.correctIndex) {
          passed += 1;
        }
      }
    }
    return {
      total: appendixCheckSlides.length,
      answered,
      passed,
    };
  }, [appendixCheckSlides, checkAnswers]);

  const moduleTitle = useMemo(() => {
    const raw = deck.mainSlides[0]?.title ?? formatClassLabel(deck.weekId);
    return stripLeadingModulePrefix(raw) || formatClassLabel(deck.weekId);
  }, [deck.mainSlides, deck.weekId]);

  const mainSections = useMemo(
    () => buildDeckOutlineSections(deck.mainSlides, "main"),
    [deck.mainSlides]
  );

  const hasAppendix = deck.appendixSlides.length > 0;

  // Scroll-spy to highlight the reader's current thematic section in the sticky bar
  useEffect(() => {
    const anchorIds = [
      ...mainSections.map((s) => s.id),
      ...(hasAppendix ? ["web-supplementary"] : []),
    ];

    const elements = anchorIds
      .map((id) => document.getElementById(`web-section-${id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace(/^web-section-/, "");
          setActiveAnchorId(id);
        }
      },
      { rootMargin: "-130px 0px -65% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [mainSections, hasAppendix]);

  // Smooth reading-depth progress hairline along sticky chapter bar
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = streamContainerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight * 0.55);
      const scrolled = Math.min(totalScrollable, Math.max(0, 120 - rect.top));
      setReadingProgressPct(Math.round((scrolled / totalScrollable) * 100));
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [deck.weekId]);

  const scrollToSection = (sectionId: string) => {
    setActiveAnchorId(sectionId);
    const el = document.getElementById(`web-section-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div ref={streamContainerRef} className="space-y-6">
      {/* Quiet Editorial Edition Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="space-y-0.5 min-w-0">
          <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Unified Lecture Monograph · Identical Flow to Class Projection
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            {deck.mainSlides.length} core frames
            {hasAppendix ? ` · ${deck.appendixSlides.length} supplementary frames in appendix` : ""}
          </p>
        </div>

        <div className="print-hide flex flex-wrap items-center gap-2">
          {glossary && (
            <>
              <button
                type="button"
                role="switch"
                aria-checked={glossary.highlightsEnabled}
                onClick={glossary.toggleHighlights}
                title="Toggle automatic dotted underlines on key game theory terms"
                className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  glossary.highlightsEnabled
                    ? "bg-blue-50/80 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 border-blue-200 dark:border-blue-800/80"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-stone-200 dark:border-slate-700 hover:bg-stone-50 dark:hover:bg-slate-800"
                }`}
              >
                Term Links: {glossary.highlightsEnabled ? "On" : "Off"}
              </button>

              <button
                type="button"
                onClick={() => glossary.openDictionary()}
                aria-haspopup="dialog"
                className="px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-400/80 dark:hover:border-blue-500/80 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 transition-colors cursor-pointer whitespace-nowrap"
              >
                Term Dictionary
              </button>
            </>
          )}

          <button
            type="button"
            aria-pressed={globalShowNotes}
            onClick={() => setGlobalShowNotes((prev) => !prev)}
            className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              globalShowNotes
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-stone-200 dark:border-slate-700 hover:bg-stone-50 dark:hover:bg-slate-800"
            }`}
          >
            {globalShowNotes ? "Hide All Study Notes" : "Show All Study Notes"}
          </button>

          <button
            type="button"
            onClick={() => setShowExportPptxModal(true)}
            aria-haspopup="dialog"
            aria-expanded={showExportPptxModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-amber-400/80 dark:hover:border-amber-600/80 hover:bg-amber-50/40 dark:hover:bg-amber-950/30 transition-colors cursor-pointer whitespace-nowrap"
          >
            <svg
              className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8" />
              <path d="M12 17v4" />
              <path d="M9.5 13V7h2.7a2 2 0 1 1 0 4H9.5" />
            </svg>
            Export PPTX
          </button>

          <button
            type="button"
            onClick={() => setShowPrintPdfModal(true)}
            aria-haspopup="dialog"
            aria-expanded={showPrintPdfModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-400/80 dark:hover:border-blue-500/80 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 transition-colors cursor-pointer whitespace-nowrap"
          >
            <svg
              className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9V2h12v7" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            Print to PDF
          </button>

          {onPresentAt && (
            <button
              type="button"
              onClick={() =>
                onPresentAt({
                  weekId: deck.weekId,
                  section: "main",
                  slideIndex: 0,
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[34px] text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 3h20" />
                <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
                <path d="m7 21 5-5 5 5" />
              </svg>
              Present Slides
            </button>
          )}
        </div>
      </div>

      {/* Sticky Editorial Chapter Bar with Live Reading-Depth Hairline */}
      <nav
        aria-label="Class lecture sections"
        className="print-hide sticky top-[56px] z-20 -mx-6 sm:-mx-10 lg:-mx-14 px-6 sm:px-10 lg:px-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-y border-stone-200/90 dark:border-slate-800"
      >
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden"
        >
          <div
            className="h-full bg-blue-800 dark:bg-blue-400 transition-[width] duration-150 ease-out"
            style={{ width: `${readingProgressPct}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2 min-w-0 py-1">
          <div className="flex-1 min-w-0 flex items-stretch gap-1 overflow-x-auto overscroll-x-contain">
            {mainSections.map((sec) => {
              const isActive = activeAnchorId === sec.id;
              const range =
                sec.slideCount === 1
                  ? String(sec.startIndex + 1).padStart(2, "0")
                  : `${String(sec.startIndex + 1).padStart(2, "0")}–${String(sec.endIndex + 1).padStart(2, "0")}`;

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-2.5 py-2 text-xs flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                    isActive
                      ? "text-slate-950 dark:text-slate-50 font-semibold"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                  }`}
                >
                  <span
                    className={`font-mono tabular-nums text-[10.5px] ${
                      isActive
                        ? "text-blue-800 dark:text-blue-400 font-bold"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {sec.keyHint}.
                  </span>
                  <span>{sec.label}</span>
                  <span className="font-mono tabular-nums text-[10px] text-slate-400 dark:text-slate-500">
                    {range}
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 bottom-0 h-[2px] bg-blue-800 dark:bg-blue-400"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {hasAppendix && (
            <div className="pl-3 border-l border-stone-200 dark:border-slate-800 shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection("web-supplementary")}
                aria-current={activeAnchorId === "web-supplementary" ? "location" : undefined}
                className={`relative px-2 py-2 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                  activeAnchorId === "web-supplementary"
                    ? "text-amber-800 dark:text-amber-300 font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium"
                }`}
              >
                Appendix ({deck.appendixSlides.length})
                {activeAnchorId === "web-supplementary" && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1 bottom-0 h-[2px] bg-amber-700 dark:bg-amber-400"
                  />
                )}
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* CORE LECTURE STREAM (Clean Borderless Editorial Textbook Flow) */}
      <div className="lecture-notes-stream space-y-12 max-w-[820px] mx-auto pt-2">
        {mainSections.map((sec) => {
          const sectionSlides = deck.mainSlides.slice(sec.startIndex, sec.endIndex + 1);
          const rangeLabel =
            sec.slideCount === 1
              ? `Frame ${sec.startIndex + 1}`
              : `Frames ${sec.startIndex + 1}–${sec.endIndex + 1}`;

          return (
            <section
              key={sec.id}
              id={`web-section-${sec.id}`}
              className="scroll-mt-36"
            >
              {/* Chapter Section Heading */}
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b-2 border-stone-300/90 dark:border-slate-700">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono tabular-nums text-xs font-bold text-blue-800 dark:text-blue-400">
                    {sec.keyHint.padStart(2, "0")}
                  </span>
                  <h2 className="font-serif text-xl sm:text-[1.45rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight">
                    {sec.label}
                  </h2>
                </div>
                <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400 shrink-0">
                  {rangeLabel}
                </span>
              </div>

              {/* Continuous Hairline-Separated Textbook Slides */}
              <div className="divide-y divide-stone-200/90 dark:divide-slate-800">
                {sectionSlides.map((slide, offset) => {
                  const absoluteIdx = sec.startIndex + offset;
                  return (
                    <SlideWebSection
                      key={slide.id}
                      slide={slide}
                      indexLabel={`${String(absoluteIdx + 1).padStart(2, "0")} / ${String(deck.mainSlides.length).padStart(2, "0")}`}
                      section="main"
                      slideIndex={absoluteIdx}
                      weekId={deck.weekId}
                      globalShowNotes={globalShowNotes}
                      onPresentAt={onPresentAt}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* OPTIONAL SUPPLEMENTARY APPENDIX (Spacious 1040px Self-Study Canvas for Wide Tables & Figures) */}
      {hasAppendix && (
        <div className="lecture-notes-stream max-w-[1040px] mx-auto pt-4">
          <section
            id="web-section-web-supplementary"
            className="pt-10 border-t-2 border-stone-300 dark:border-slate-700 scroll-mt-36"
          >
            <div className="flex flex-col gap-4 pb-5 border-b border-stone-200 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                    Appendix · Self-Study Extensions ({deck.appendixSlides.length} Frames)
                  </div>
                  <h2 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight">
                    Supplementary Material, Worked Walkthroughs &amp; Self-Checks
                  </h2>
                  <p className="text-[13.5px] sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-[72ch]">
                    Designed for unhurried solo reading outside class. Every extension includes plain-English intuition, worked numerical walkthroughs, expanded study notes, and Pause &amp; Check self-tests—also staged cleanly in Presenter Mode.
                  </p>
                </div>

                {onPresentAt && (
                  <button
                    type="button"
                    onClick={() =>
                      onPresentAt({
                        weekId: deck.weekId,
                        section: "appendix",
                        slideIndex: 0,
                      })
                    }
                    className="print-hide px-3.5 py-2 rounded-lg border border-amber-300/90 dark:border-amber-700/80 bg-amber-50/70 dark:bg-amber-950/35 text-amber-900 dark:text-amber-200 text-xs font-semibold hover:bg-amber-100/70 dark:hover:bg-amber-900/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Present Appendix ({deck.appendixSlides.length}) ↗
                  </button>
                )}
              </div>

              {/* Self-Study Progress & Commentary Controls */}
              <div className="print-hide flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600 dark:text-slate-400">
                  {appendixCheckStats.total > 0 && (
                    <span className="font-mono tabular-nums font-medium text-slate-800 dark:text-slate-200">
                      Pause &amp; Check:{" "}
                      <span
                        className={
                          appendixCheckStats.passed === appendixCheckStats.total
                            ? "text-emerald-700 dark:text-emerald-400 font-semibold"
                            : "text-blue-800 dark:text-blue-300 font-semibold"
                        }
                      >
                        {appendixCheckStats.passed} / {appendixCheckStats.total} passed
                      </span>
                    </span>
                  )}
                  <span className="text-slate-500 dark:text-slate-400">
                    Study commentary open by default for self-study
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-pressed={appendixShowNotes}
                    onClick={() => setAppendixShowNotes((prev) => !prev)}
                    className="px-2.5 py-1.5 rounded-md border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800 font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {appendixShowNotes ? "Collapse Appendix Notes" : "Expand Appendix Notes"}
                  </button>

                  {appendixCheckStats.answered > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        clearAppendixCheckAnswersForIds(appendixCheckSlides.map((s) => s.id))
                      }
                      className="px-2.5 py-1.5 rounded-md border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 hover:bg-stone-50 dark:hover:bg-slate-800 font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Reset Checks
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="divide-y divide-stone-200/90 dark:divide-slate-800">
              {deck.appendixSlides.map((slide, idx) => (
                <SlideWebSection
                  key={slide.id}
                  slide={slide}
                  indexLabel={`Appendix S${idx + 1} / ${deck.appendixSlides.length}`}
                  section="appendix"
                  slideIndex={idx}
                  weekId={deck.weekId}
                  globalShowNotes={appendixShowNotes}
                  onPresentAt={onPresentAt}
                />
              ))}
            </div>
          </section>
        </div>
      )}

      <ExportPptxModal
        open={showExportPptxModal}
        week={{
          id: deck.weekId,
          title: moduleTitle,
        }}
        mainSlides={deck.mainSlides}
        appendixSlides={deck.appendixSlides}
        onClose={() => setShowExportPptxModal(false)}
      />

      <PrintToPdfModal
        open={showPrintPdfModal}
        weekId={deck.weekId}
        weekTitle={moduleTitle}
        mainSlides={deck.mainSlides}
        appendixSlides={deck.appendixSlides}
        onClose={() => setShowPrintPdfModal(false)}
      />
    </div>
  );
};
