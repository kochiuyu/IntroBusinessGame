import React, { useState, useMemo, useEffect, useRef } from "react";
import { marked } from "marked";
import katex from "katex";
import { FULL_RECAPS_MARKDOWN, ALL_WEEKS_COMBINED_MARKDOWN } from "../data/recapsMarkdown";
import {
  escapeHtmlAttr,
  isSafeImageUrl,
  observeAndOptimizeRasterImages,
  resolveOptimizedWebpUrl,
  rewriteHtmlRasterImagesToWebp,
} from "../utils/webpImageOptimizer";
import {
  formatClassFileSlug,
  formatClassLabel,
  formatClassShort,
} from "../utils/classLabeling";
import { useGlossaryDictionary } from "../contexts/GlossaryDictionaryContext";
import { highlightGlossaryTermsInHtml } from "../utils/glossaryEnricher";

interface MarkdownRecapViewerProps {
  currentWeekId: number;
  onSelectWeek?: (weekId: number) => void;
}

const WEEKS_METADATA = [
  { id: 0, title: "Class 1: Strategic Diagnosis", tag: "Foundations" },
  { id: 1, title: "Class 2: Intro & Dilemmas", tag: "Prisoner's Dilemma" },
  { id: 2, title: "Class 3: Sequential Games", tag: "Backward Induction" },
  { id: 3, title: "Class 4: Simultaneous Moves", tag: "Nash Equilibrium" },
  { id: 4, title: "Class 5: Mixed Strategies", tag: "Randomisation" },
  { id: 5, title: "Class 6: Strategic Commitment", tag: "Credible Moves" },
  { id: 6, title: "Class 7: Repeated Games", tag: "Grim Trigger & Folk Theorem" },
  { id: 7, title: "Class 8: Auctions I — Bidding & Rules", tag: "Four Formats & Vickrey Dominance" },
  { id: 8, title: "Class 9: Auctions II — Mechanism Design", tag: "Winner's Curse, Cartels & GSP" },
  { id: 9, title: "Class 10: Bargaining & Negotiation", tag: "Nash vs Rubinstein & Deal Structuring" },
  { id: 10, title: "Class 11: Asymmetric Information", tag: "Adverse Selection, Moral Hazard & Signalling" },
  { id: 11, title: "Class 12: Course Conclusion & Synthesis", tag: "10-Class Executive Integration" },
];

export const MarkdownRecapViewer: React.FC<MarkdownRecapViewerProps> = ({
  currentWeekId,
  onSelectWeek,
}) => {
  const glossary = useGlossaryDictionary();
  const highlightsEnabled = glossary ? glossary.highlightsEnabled : true;
  // Selected scope: 0-11 for individual weeks, or -1 for All Weeks Combined Compendium
  const [activeScope, setActiveScope] = useState<number>(() => {
    return currentWeekId in FULL_RECAPS_MARKDOWN ? currentWeekId : -1;
  });
  const [viewMode, setViewMode] = useState<"formatted" | "raw">("formatted");
  const [searchQuery, setSearchQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState<string>("");
  const formattedBodyRef = useRef<HTMLDivElement | null>(null);

  // Sync with currentWeekId if prop changes
  useEffect(() => {
    if (currentWeekId in FULL_RECAPS_MARKDOWN) {
      setActiveScope(currentWeekId);
    } else {
      setActiveScope(-1);
    }
  }, [currentWeekId]);

  // Retrieve raw markdown text based on active scope
  const rawMarkdown = useMemo(() => {
    if (activeScope === -1) {
      return ALL_WEEKS_COMBINED_MARKDOWN;
    }
    return FULL_RECAPS_MARKDOWN[activeScope] || ALL_WEEKS_COMBINED_MARKDOWN;
  }, [activeScope]);

  // Extract headings for Table of Contents with unique IDs
  const headings = useMemo(() => {
    const list: { level: number; text: string; id: string }[] = [];
    if (!rawMarkdown) return list;

    const lines = rawMarkdown.split("\n");
    const idCounts: Record<string, number> = {};
    for (const line of lines) {
      const match = line.match(/^(#{1,3})\s+(.+)$/);
      if (match) {
        const level = match[1].length;
        const text = match[2].trim().replace(/\*\*/g, "").replace(/\*/g, "");
        const raw = text.replace(/<[^>]+>/g, "").trim();
        let baseId = raw
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-") || "section";
        if (idCounts[baseId]) {
          idCounts[baseId]++;
          baseId = `${baseId}-${idCounts[baseId]}`;
        } else {
          idCounts[baseId] = 1;
        }
        list.push({ level, text, id: baseId });
      }
    }
    return list;
  }, [rawMarkdown]);

  // Parse markdown to HTML using marked with custom header IDs, KaTeX math, and options
  const parsedHtml = useMemo(() => {
    if (!rawMarkdown) return "";

    try {
      // Pre-process LaTeX Math with KaTeX
      let preprocessed = rawMarkdown;

      // 1. Display Math $$...$$
      preprocessed = preprocessed.replace(/\$\$([\s\S]+?)\$\$/g, (match, formula) => {
        try {
          return katex.renderToString(formula.trim(), { displayMode: true, throwOnError: false });
        } catch {
          return match;
        }
      });

      // 2. Inline Math $...$ (ignoring currency like $50M or $10)
      preprocessed = preprocessed.replace(/(?<!\\)(?<!\$)\$(?!\d|\s)([^\$\n]+?)(?<!\s)\$(?!\$)/g, (match, formula) => {
        try {
          return katex.renderToString(formula.trim(), { displayMode: false, throwOnError: false });
        } catch {
          return match;
        }
      });

      // Configure marked with custom heading IDs so TOC jumps cleanly
      const idCounts: Record<string, number> = {};
      const customRenderer = new marked.Renderer();
      customRenderer.heading = ({ depth, text }: { tokens: any[]; depth: number; text: string }) => {
        const raw = text.replace(/<[^>]+>/g, "").trim();
        let baseId = raw
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-") || "section";
        if (idCounts[baseId]) {
          idCounts[baseId]++;
          baseId = `${baseId}-${idCounts[baseId]}`;
        } else {
          idCounts[baseId] = 1;
        }
        return `<h${depth} id="${baseId}" class="scroll-mt-20 group relative cursor-pointer">${text}</h${depth}>\n`;
      };

      customRenderer.image = ({
        href,
        title,
        text,
      }: {
        href: string;
        title?: string | null;
        text?: string;
      }) => {
        const rawHref = (href ?? "").trim();
        if (!rawHref || !isSafeImageUrl(rawHref)) {
          return escapeHtmlAttr(text ?? "");
        }
        const resolved = resolveOptimizedWebpUrl(rawHref);
        const titleAttr = title ? ` title="${escapeHtmlAttr(title)}"` : "";
        const fallbackAttr = resolved.isWebpOptimized
          ? ` data-original-raster-src="${escapeHtmlAttr(resolved.originalSrc)}"`
          : "";
        return `<img src="${escapeHtmlAttr(resolved.src)}" alt="${escapeHtmlAttr(text ?? "")}"${titleAttr}${fallbackAttr} data-blur-up="loading" loading="lazy" decoding="async" class="webp-blur-up max-w-full h-auto rounded-lg" />`;
      };

      let html = marked.parse(preprocessed, {
        gfm: true,
        breaks: true,
        renderer: customRenderer,
      }) as string;

      // Upgrade any inline HTML <img> tags inside markdown recaps to optimized WebP
      html = rewriteHtmlRasterImagesToWebp(html);

      // If user typed a search query, highlight matching text in rendered HTML
      if (searchQuery.trim().length > 1) {
        try {
          const safeQuery = searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const regex = new RegExp(`(?![^<]*>)(${safeQuery})`, "gi");
          html = html.replace(regex, `<mark class="bg-amber-200 text-amber-950 px-1 rounded font-bold">$1</mark>`);
        } catch {
          // fallback if regex error
        }
      }

      // Automatically highlight canonical game theory terms (skipping KaTeX, headings, code, and search marks)
      if (highlightsEnabled) {
        html = highlightGlossaryTermsInHtml(html, activeScope === -1 ? 52 : 28);
      }

      return html;
    } catch (err) {
      console.error("Error parsing markdown:", err);
      return `<p class="text-rose-600">Error rendering markdown content.</p>`;
    }
  }, [rawMarkdown, searchQuery, highlightsEnabled, activeScope]);

  // Attach progressive blur-up reveal and automatic raster fallback listeners for rewritten WebP images
  useEffect(() => {
    if (viewMode !== "formatted") return;
    return observeAndOptimizeRasterImages(formattedBodyRef.current, {
      progressiveBlurUp: true,
    });
  }, [parsedHtml, viewMode]);

  // Word count and reading time calculation
  const stats = useMemo(() => {
    if (!rawMarkdown) return { words: 0, readTime: 0 };
    const words = rawMarkdown.trim().split(/\s+/).length;
    const readTime = Math.ceil(words / 200);
    return { words, readTime };
  }, [rawMarkdown]);

  // Search match count
  const matchCount = useMemo(() => {
    if (!searchQuery.trim() || !rawMarkdown) return 0;
    try {
      const safeQuery = searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const matches = rawMarkdown.match(new RegExp(safeQuery, "gi"));
      return matches ? matches.length : 0;
    } catch {
      return 0;
    }
  }, [searchQuery, rawMarkdown]);

  const handleCopy = () => {
    if (!rawMarkdown) return;
    navigator.clipboard.writeText(rawMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!rawMarkdown) return;
    const blob = new Blob([rawMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download =
      activeScope === -1
        ? "all-classes-compendium.md"
        : `${formatClassFileSlug(activeScope)}-recap.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const scrollToHeading = (id: string) => {
    setActiveHeadingId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* SCOPE SELECTOR (WEEK BUTTONS + FULL COMPENDIUM) */}
      <div className="print-hide bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200/90 dark:border-slate-800 pb-3">
          <div>
            <h3 className="font-serif font-semibold text-slate-950 dark:text-slate-100 text-base">
              Official Course Recaps &amp; Compendium (.md)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Academic lecture recaps with full proofs, payoff tables, and MBA case studies.
            </p>
          </div>
          <div className="text-xs font-medium text-stone-600 dark:text-slate-300 tabular-nums shrink-0">
            {stats.words.toLocaleString()} words · ~{stats.readTime} min read
          </div>
        </div>

        {/* Scope Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap text-xs" role="group" aria-label="Select recap class or full compendium">
          {WEEKS_METADATA.map((w) => (
            <button
              type="button"
              key={w.id}
              onClick={() => {
                setActiveScope(w.id);
                onSelectWeek?.(w.id);
              }}
              aria-pressed={activeScope === w.id}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeScope === w.id
                  ? "bg-blue-800 dark:bg-blue-600 text-white font-semibold"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-stone-200/90 dark:border-slate-800 hover:bg-[#FBF9F5] dark:hover:bg-slate-800"
              }`}
            >
              <span className="font-mono tabular-nums">{formatClassShort(w.id)}</span>
              <span
                className={
                  activeScope === w.id ? "text-blue-100 font-normal" : "text-stone-500 dark:text-slate-400 font-normal"
                }
              >
                {w.tag}
              </span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => setActiveScope(-1)}
            aria-pressed={activeScope === -1}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              activeScope === -1
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-stone-200/90 dark:border-slate-800 hover:bg-[#FBF9F5] dark:hover:bg-slate-800"
            }`}
          >
            Complete Compendium (Classes 1–12)
          </button>
        </div>

        {/* Notice if a week lacks a dedicated markdown recap */}
        {!(currentWeekId in FULL_RECAPS_MARKDOWN) && activeScope === -1 && (
          <div className="bg-blue-50/80 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-lg p-3 text-xs text-blue-950 dark:text-blue-200 flex items-center justify-between gap-2 animate-fadeIn">
            <span>
              <strong>{formatClassLabel(currentWeekId)} Notice:</strong> Displaying the Complete Course Compendium (Classes 1–12).
            </span>
            <button
              type="button"
              onClick={() => {
                setActiveScope(0);
                onSelectWeek?.(0);
              }}
              className="px-2.5 py-1 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-slate-800 text-blue-800 dark:text-blue-300 font-semibold rounded border border-blue-200 dark:border-blue-700 shrink-0 text-xs transition-colors cursor-pointer"
            >
              Start with Class 1
            </button>
          </div>
        )}
      </div>

      {/* DOCUMENT ACTION TOOLBAR */}
      <div className="print-hide bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 rounded-xl p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search within recap text"
            placeholder="Search recap (e.g. Cortés, Indifference, Nash, TSMC)..."
            className="w-full text-xs px-3 py-2 border border-stone-300/90 dark:border-slate-700 rounded-lg bg-[#FBF9F5] dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 dark:focus:ring-blue-400 pr-24"
          />
          {searchQuery && (
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5" aria-live="polite">
              <span className="text-xs px-1.5 py-0.5 bg-blue-50 dark:bg-blue-900/70 text-blue-900 dark:text-blue-200 rounded font-semibold tabular-nums">
                {matchCount} match{matchCount === 1 ? "" : "es"}
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-xs font-semibold px-1.5 py-0.5 rounded cursor-pointer"
                aria-label="Clear search query"
              >
                ×
              </button>
            </div>
          )}
        </div>

        {/* View Mode & Actions */}
        <div className="flex items-center gap-2 self-end md:self-auto flex-wrap">
          {/* Formatted vs Raw Mode Toggle */}
          <div
            role="tablist"
            aria-label="Recap display format"
            className="flex items-center bg-[#F7F5F0] dark:bg-slate-950 p-0.5 rounded-lg border border-stone-200/90 dark:border-slate-800 text-xs font-medium"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "formatted"}
              onClick={() => setViewMode("formatted")}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === "formatted"
                  ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
              }`}
            >
              Article View
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "raw"}
              onClick={() => setViewMode("raw")}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === "raw"
                  ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-50 border border-stone-200/90 dark:border-slate-700 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent"
              }`}
            >
              Raw Markdown
            </button>
          </div>

          {glossary && viewMode === "formatted" && (
            <>
              <button
                type="button"
                role="switch"
                aria-checked={glossary.highlightsEnabled}
                onClick={glossary.toggleHighlights}
                title="Toggle automatic game theory term highlights in this recap"
                className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  glossary.highlightsEnabled
                    ? "bg-blue-50/80 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 border-blue-200 dark:border-blue-800/80"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-stone-200/90 dark:border-slate-700 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
                }`}
              >
                Term Links: {glossary.highlightsEnabled ? "On" : "Off"}
              </button>

              <button
                type="button"
                onClick={() => glossary.openDictionary()}
                aria-haspopup="dialog"
                className="px-3 py-1.5 min-h-[34px] bg-white dark:bg-slate-900 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 border border-stone-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Term Dictionary
              </button>
            </>
          )}

          {/* Copy Button */}
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 min-h-[34px] bg-white dark:bg-slate-900 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 border border-stone-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            aria-label="Copy entire markdown to clipboard"
          >
            <span aria-live="polite">{copied ? "Copied!" : "Copy .md"}</span>
          </button>

          {/* Download Button */}
          <button
            type="button"
            onClick={handleDownload}
            className="px-3.5 py-1.5 min-h-[34px] bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Download .md
          </button>
        </div>
      </div>

      {/* TABLE OF CONTENTS (QUICK JUMP BAR) */}
      {headings.length > 0 && viewMode === "formatted" && (
        <nav aria-label="Recap Table of Contents" className="print-hide bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 rounded-xl p-3 text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-slate-900 dark:text-slate-100 text-xs">
              Table of Contents
            </span>
            <span className="text-xs text-stone-500 dark:text-slate-400 tabular-nums">
              {headings.length} sections
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {headings.map((h, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => scrollToHeading(h.id)}
                className={`px-2.5 py-1.5 rounded-md text-xs whitespace-nowrap transition-colors border cursor-pointer ${
                  activeHeadingId === h.id
                    ? "bg-blue-800 dark:bg-blue-600 text-white border-blue-800 dark:border-blue-500 font-semibold"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-stone-200/90 dark:border-slate-800 hover:bg-blue-50/70 dark:hover:bg-slate-800 hover:text-blue-900 dark:hover:text-blue-300 hover:border-blue-200 dark:hover:border-slate-700"
                } ${h.level === 1 ? "font-bold" : h.level === 2 ? "font-medium" : ""}`}
              >
                {h.text}
              </button>
            ))}
          </div>
        </nav>
      )}

      {/* DOCUMENT CONTAINER */}
      <div className="pt-4 border-t border-stone-200/90 dark:border-slate-800">
        {/* Source File Info */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-stone-200/90 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400 font-mono">
          <div>
            Source:{" "}
            <span className="text-slate-900 dark:text-slate-100 font-semibold">
              {activeScope === -1
                ? "all-classes-compendium.md (Classes 1–12)"
                : `${formatClassFileSlug(activeScope)}-recap.md`}
            </span>
          </div>
          <div className="text-stone-500 dark:text-slate-400 font-sans">
            Executive Curriculum · Applied Game Theory
          </div>
        </div>

        {/* FORMATTED MARKDOWN READER */}
        {viewMode === "formatted" ? (
          <div
            ref={formattedBodyRef}
            onClick={(e) => {
              const target = e.target as HTMLElement | null;
              const termBtn = target?.closest<HTMLElement>("[data-glossary-term-id]");
              const termId = termBtn?.dataset.glossaryTermId;
              if (termId && glossary) {
                e.preventDefault();
                e.stopPropagation();
                glossary.openTermOverlay(termId);
              }
            }}
            className="prose-recap max-w-none text-slate-800 dark:text-slate-200 text-sm leading-relaxed overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: parsedHtml }}
          />
        ) : (
          /* RAW MARKDOWN CODE VIEWER */
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400 font-mono pb-2">
              <span>Plain Markdown Source (GFM)</span>
              <span className="tabular-nums">{rawMarkdown.length.toLocaleString()} characters</span>
            </div>
            <pre className="p-4 bg-slate-900 dark:bg-slate-950 text-slate-100 rounded-xl font-mono text-xs overflow-x-auto whitespace-pre leading-relaxed border border-slate-800 max-h-[700px] overflow-y-auto">
              {rawMarkdown}
            </pre>
          </div>
        )}
      </div>

      {/* DOCUMENT FOOTER CITATION */}
      <div className="p-4 bg-[#F7F5F0]/85 dark:bg-slate-950/65 border border-stone-200/90 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-900 dark:text-slate-100">Academic Citation:</span>
          <span>
            Strategic Thinking: Game Theory for Business Strategy.
          </span>
        </div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="print-hide text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 font-semibold self-start sm:self-auto flex items-center gap-1 cursor-pointer"
        >
          <span>↑</span> Back to Top
        </button>
      </div>
    </div>
  );
};
