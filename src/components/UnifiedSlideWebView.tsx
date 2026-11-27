import React, { useEffect, useMemo, useState } from "react";
import type { BeamerFrameSlide, CuratedWeekDeck } from "../data/curatedDecks";
import { BeamerSlideRenderer } from "./BeamerSlideRenderer";
import { buildDeckOutlineSections } from "./PresenterSectionOutline";

interface UnifiedSlideWebViewProps {
  deck: CuratedWeekDeck;
  onPresentAt?: (launch: {
    weekId: number;
    section: "main" | "appendix";
    slideIndex: number;
  }) => void;
}

interface SlideWebCardProps {
  slide: BeamerFrameSlide;
  indexLabel: string;
  section: "main" | "appendix";
  slideIndex: number;
  weekId: number;
  globalShowNotes: boolean;
  onPresentAt?: UnifiedSlideWebViewProps["onPresentAt"];
}

const SlideWebCard: React.FC<SlideWebCardProps> = ({
  slide,
  indexLabel,
  section,
  slideIndex,
  weekId,
  globalShowNotes,
  onPresentAt,
}) => {
  const maxStep = slide.revealStages ? Math.max(0, slide.revealStages.length - 1) : 0;
  const hasSteps = maxStep > 0;

  // On the web reading view, default to full revealed state for effortless study;
  // clicking "Step-by-Step" enters interactive walkthrough mode starting at step 0.
  const [stepModeActive, setStepModeActive] = useState(false);
  const [revealStep, setRevealStep] = useState(maxStep);
  const [localNotesOpen, setLocalNotesOpen] = useState<boolean | null>(null);

  const notesVisible = localNotesOpen !== null ? localNotesOpen : globalShowNotes;
  const hasNotes =
    slide.speakerNotes.talkingPoints.length > 0 ||
    Boolean(slide.speakerNotes.bilingualCue) ||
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
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden scroll-mt-32"
    >
      {/* Quiet Editorial Card Control Header */}
      <div className="px-5 sm:px-7 py-2.5 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/80 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`font-mono tabular-nums font-semibold shrink-0 ${
              section === "appendix"
                ? "text-amber-800 dark:text-amber-300"
                : "text-blue-700 dark:text-blue-400"
            }`}
          >
            {indexLabel}
          </span>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-600 dark:text-slate-400 truncate">
            {slide.title}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {hasSteps && (
            <button
              type="button"
              onClick={handleToggleStepMode}
              className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                stepModeActive
                  ? "bg-blue-700 dark:bg-blue-500 text-white border-blue-700 dark:border-blue-500"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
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
              className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                notesVisible
                  ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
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
              className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              title={`Open Presenter Mode directly on ${indexLabel}`}
            >
              Present ↗
            </button>
          )}
        </div>
      </div>

      {/* Exact Same Beamer Slide Content as Presenter Mode */}
      <div className="px-5 sm:px-8 py-6 sm:py-7">
        <BeamerSlideRenderer
          slide={slide}
          revealStep={stepModeActive ? revealStep : maxStep}
          onChangeRevealStep={(nextStep) => {
            setStepModeActive(true);
            setRevealStep(nextStep);
          }}
          hideRevealBar={!stepModeActive}
        />
      </div>

      {/* Collapsible Instructor / Study Notes Drawer */}
      {hasNotes && notesVisible && (
        <div className="px-5 sm:px-8 py-4 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-950/60 space-y-2.5 text-xs animate-fadeIn">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Instructor &amp; Study Notes
            </span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
              ~{slide.speakerNotes.suggestedMinutes} min
            </span>
          </div>

          <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-4">
            {slide.speakerNotes.talkingPoints.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>

          {slide.speakerNotes.bilingualCue && (
            <p className="text-slate-600 dark:text-slate-400 pt-1">
              <strong className="text-slate-800 dark:text-slate-200">中文要點：</strong>
              {slide.speakerNotes.bilingualCue}
            </p>
          )}

          {slide.speakerNotes.pitfallAlert && (
            <p className="text-amber-900 dark:text-amber-300 pt-1">
              <strong className="font-semibold">Watch out: </strong>
              {slide.speakerNotes.pitfallAlert}
            </p>
          )}
        </div>
      )}
    </article>
  );
};

export const UnifiedSlideWebView: React.FC<UnifiedSlideWebViewProps> = ({
  deck,
  onPresentAt,
}) => {
  const [globalShowNotes, setGlobalShowNotes] = useState(false);
  const [activeAnchorId, setActiveAnchorId] = useState<string>("main-opening");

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
      { rootMargin: "-120px 0px -65% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [mainSections, hasAppendix]);

  const scrollToSection = (sectionId: string) => {
    setActiveAnchorId(sectionId);
    const el = document.getElementById(`web-section-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Unified Source-of-Truth Top Action Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-0.5">
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
            Unified Slides &amp; Notes · Same Flow as Class Projection
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
            {deck.mainSlides.length} core slides
            {hasAppendix ? ` · ${deck.appendixSlides.length} optional supplementary slides at the end` : ""}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            aria-pressed={globalShowNotes}
            onClick={() => setGlobalShowNotes((prev) => !prev)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              globalShowNotes
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            {globalShowNotes ? "Hide All Study Notes" : "Show All Study Notes"}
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
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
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

      {/* Sticky Thematic Section Outline Bar (Mirrors Presenter Mode Outline) */}
      <nav
        aria-label="Week lecture sections"
        className="sticky top-[57px] z-20 -mx-1 px-3 py-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs shadow-xs"
      >
        <div className="flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-stretch gap-1 min-w-0">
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
                        ? "text-blue-700 dark:text-blue-400 font-bold"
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
                      className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-blue-700 dark:bg-blue-400"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {hasAppendix && (
            <div className="pl-2.5 border-l border-slate-200 dark:border-slate-800 shrink-0">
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
                Supplementary ({deck.appendixSlides.length})
                {activeAnchorId === "web-supplementary" && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1 bottom-0 h-[2px] rounded-full bg-amber-600 dark:bg-amber-400"
                  />
                )}
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* CORE LECTURE SLIDES (Grouped in Exact Thematic Order) */}
      <div className="space-y-12 max-w-4xl mx-auto">
        {mainSections.map((sec) => {
          const sectionSlides = deck.mainSlides.slice(sec.startIndex, sec.endIndex + 1);
          const rangeLabel =
            sec.slideCount === 1
              ? `Slide ${sec.startIndex + 1}`
              : `Slides ${sec.startIndex + 1}–${sec.endIndex + 1}`;

          return (
            <section
              key={sec.id}
              id={`web-section-${sec.id}`}
              className="space-y-5 scroll-mt-32"
            >
              <div className="flex items-baseline justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono tabular-nums text-xs font-bold text-blue-700 dark:text-blue-400">
                    {sec.keyHint.padStart(2, "0")}
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50 tracking-tight">
                    {sec.label}
                  </h2>
                </div>
                <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400 shrink-0">
                  {rangeLabel}
                </span>
              </div>

              <div className="space-y-5">
                {sectionSlides.map((slide, offset) => {
                  const absoluteIdx = sec.startIndex + offset;
                  return (
                    <SlideWebCard
                      key={slide.id}
                      slide={slide}
                      indexLabel={`Slide ${String(absoluteIdx + 1).padStart(2, "0")} / ${String(deck.mainSlides.length).padStart(2, "0")}`}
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

        {/* OPTIONAL SUPPLEMENTARY SECTION AT THE END (100% Parity with Slide Appendix) */}
        {hasAppendix && (
          <section
            id="web-section-web-supplementary"
            className="pt-8 border-t-2 border-slate-300 dark:border-slate-700 space-y-6 scroll-mt-32"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                  Optional Supplementary Material · Not Part of Core {deck.mainSlides.length}-Slide Count
                </div>
                <h2 className="font-serif text-2xl font-semibold text-slate-900 dark:text-slate-50 tracking-tight">
                  Supplementary Slides &amp; Reference
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Identical to the Supplementary Appendix in Presenter Mode. Use for deeper payoff construction, dominance checks, sensitivity analysis, and quick revision.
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
                  className="px-3.5 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 text-xs font-semibold hover:bg-amber-100/70 dark:hover:bg-amber-900/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Present Supplementary ({deck.appendixSlides.length}) ↗
                </button>
              )}
            </div>

            <div className="space-y-5">
              {deck.appendixSlides.map((slide, idx) => (
                <SlideWebCard
                  key={slide.id}
                  slide={slide}
                  indexLabel={`Supplementary S${idx + 1} / ${deck.appendixSlides.length}`}
                  section="appendix"
                  slideIndex={idx}
                  weekId={deck.weekId}
                  globalShowNotes={globalShowNotes}
                  onPresentAt={onPresentAt}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
