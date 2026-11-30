import React, { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Download,
  LayoutGrid,
  List,
  Presentation,
  Search,
  BookOpen,
  X,
} from "lucide-react";
import { BeamerTikzDiagram } from "./BeamerTikzDiagram";
import { TikzAutoLegend } from "./TikzAutoLegend";
import {
  getResolvedVisualCatalog,
  VISUAL_CATEGORIES,
  type ResolvedVisualCatalogEntry,
  type VisualCategoryId,
  type VisualDeckLayer,
} from "../data/visualLibraryCatalog";
import { buildTikzDiagramSvg } from "../utils/tikzSlideDiagrams";
import { generateTikzDiagramLegend } from "../utils/tikzLegendGenerator";
import { formatClassLabel, formatClassShort } from "../utils/classLabeling";

export interface AppendixVisualsProps {
  /** Navigate directly to a class's lecture notes */
  onOpenWeek: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  /** Optional handler to open Classroom Presenter Mode at the exact slide containing the diagram */
  onPresentSlide?: (
    weekId: number,
    opts: { section: "main" | "appendix"; slideIndex: number }
  ) => void;
  /** Optional accessibility / status toast announcement */
  onAnnouncement?: (message: string) => void;
  /** Optional compact section mode when embedded at the end of OverviewRoadmapView */
  embedded?: boolean;
  /** Optional button to jump to the full dedicated Visual Library view when embedded */
  onOpenFullLibrary?: () => void;
}

type CategoryFilter = "all" | VisualCategoryId;
type LayerFilter = "all" | VisualDeckLayer;
type ViewMode = "grid" | "list";

const CATEGORY_LABEL_MAP: Record<VisualCategoryId, string> = {
  "equilibrium-curves": "Equilibrium Curves",
  "logic-flows": "Logic Flows & Trees",
  "auctions-bidding": "Auctions & Bidding",
  "bargaining-info": "Bargaining & Info",
};

export const AppendixVisuals: React.FC<AppendixVisualsProps> = ({
  onOpenWeek,
  onPresentSlide,
  onAnnouncement,
  embedded = false,
  onOpenFullLibrary,
}) => {
  const allVisuals = useMemo(() => getResolvedVisualCatalog(), []);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [layer, setLayer] = useState<LayerFilter>("all");
  const [classFilter, setClassFilter] = useState<number | "all">("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [showLegends, setShowLegends] = useState(true);
  const [expandedLegendIds, setExpandedLegendIds] = useState<Record<string, boolean>>({});

  const legendDiagramIds = useMemo(() => {
    const ids = new Set<string>();
    for (const item of allVisuals) {
      if (generateTikzDiagramLegend(item.id)) {
        ids.add(item.id);
      }
    }
    return ids;
  }, [allVisuals]);

  const toggleSingleLegend = (diagramId: string) => {
    setExpandedLegendIds((prev) => ({
      ...prev,
      [diagramId]: !prev[diagramId],
    }));
  };

  // Compute category counts under current search/layer/class constraints for accurate tab numbers
  const categoryCounts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const counts: Record<CategoryFilter, number> = {
      all: 0,
      "equilibrium-curves": 0,
      "logic-flows": 0,
      "auctions-bidding": 0,
      "bargaining-info": 0,
    };

    for (const item of allVisuals) {
      if (layer !== "all" && item.layer !== layer) continue;
      if (classFilter !== "all" && item.weekId !== classFilter) continue;
      if (q) {
        const haystack = [
          item.title,
          item.takeaway,
          item.formula ?? "",
          item.slideTitle ?? "",
          formatClassLabel(item.weekId),
          formatClassShort(item.weekId),
          CATEGORY_LABEL_MAP[item.category],
          item.layer === "appendix" ? "appendix supplementary" : "core main slide",
          ...item.keywords,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) continue;
      }
      counts.all += 1;
      counts[item.category] += 1;
    }

    return counts;
  }, [allVisuals, query, layer, classFilter]);

  const filteredVisuals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allVisuals.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (layer !== "all" && item.layer !== layer) return false;
      if (classFilter !== "all" && item.weekId !== classFilter) return false;
      if (!q) return true;

      const haystack = [
        item.title,
        item.takeaway,
        item.formula ?? "",
        item.slideTitle ?? "",
        formatClassLabel(item.weekId),
        formatClassShort(item.weekId),
        CATEGORY_LABEL_MAP[item.category],
        item.layer === "appendix" ? "appendix supplementary" : "core main slide",
        ...item.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allVisuals, query, category, layer, classFilter]);

  const hasActiveFilters =
    query.trim().length > 0 ||
    category !== "all" ||
    layer !== "all" ||
    classFilter !== "all";

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setLayer("all");
    setClassFilter("all");
  };

  const handleDownloadSvg = (entry: ResolvedVisualCatalogEntry) => {
    try {
      const { svg } = buildTikzDiagramSvg(entry.id);
      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${formatClassShort(entry.weekId).toLowerCase()}-${entry.id}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      onAnnouncement?.(`Downloaded SVG diagram: ${entry.title}`);
    } catch {
      onAnnouncement?.("Could not export SVG diagram.");
    }
  };

  const coreCount = useMemo(
    () => allVisuals.filter((v) => v.layer === "core").length,
    [allVisuals]
  );
  const appendixCount = allVisuals.length - coreCount;

  return (
    <section
      id="appendix-visuals-library"
      aria-labelledby="appendix-visuals-heading"
      className={
        embedded
          ? "pt-8 border-t border-stone-200/90 dark:border-slate-800 space-y-6"
          : "bg-white dark:bg-slate-900/95 border border-stone-200/90 dark:border-slate-800 rounded-2xl px-6 sm:px-10 lg:px-12 py-7 sm:py-10 space-y-7 animate-fadeIn"
      }
    >
      {/* Editorial Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="font-mono tabular-nums text-blue-800 dark:text-blue-400 font-semibold">
              Visual Reference Appendix
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{allVisuals.length} Vector Diagrams</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {coreCount} Core Slides / {appendixCount} Appendix Slides
            </span>
          </div>
          <h2
            id="appendix-visuals-heading"
            className="font-serif text-2xl sm:text-[1.85rem] font-semibold text-slate-950 dark:text-slate-50 tracking-tight leading-tight text-balance"
          >
            Equilibrium Curves &amp; Model Logic Library
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Search and filter every TikZ-style illustration across Classes 1–12 without digging
            through lecture decks. Click any diagram to zoom in, download the standalone SVG, or
            jump directly to its classroom slide.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {embedded && onOpenFullLibrary && (
            <button
              type="button"
              onClick={onOpenFullLibrary}
              className="px-3.5 py-2 min-h-[40px] rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-600/60 dark:hover:border-blue-400/70 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Full Library View
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setShowLegends((prev) => !prev);
              setExpandedLegendIds({});
            }}
            aria-pressed={showLegends}
            title="Show or hide standardized reading keys for equilibrium curve diagrams"
            className={`px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showLegends
                ? "border-blue-700/60 dark:border-blue-400/60 bg-blue-50/70 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200 font-semibold"
                : "border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
            }`}
          >
            Curve Legends: {showLegends ? "On" : "Off"}
          </button>
          <div
            role="group"
            aria-label="Library layout"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-stone-100/90 dark:bg-slate-800/90 border border-stone-200/80 dark:border-slate-700/80 shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[32px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[32px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === "list"
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              <List className="w-3.5 h-3.5" aria-hidden="true" />
              Study List
            </button>
          </div>
        </div>
      </div>

      {/* Search & Filter Control Strip */}
      <div className="space-y-3.5 pb-5 border-b border-stone-200/80 dark:border-slate-800">
        {/* Top Row: Search + Class Select + Deck Layer Toggle */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search models, curves, or concepts (e.g., Cournot, δ*, Lemons, Rubinstein, Vickrey)..."
              aria-label="Search visual illustrations"
              className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-950/70 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 dark:focus:border-blue-400 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <select
              aria-label="Filter by class"
              value={classFilter === "all" ? "all" : String(classFilter)}
              onChange={(e) =>
                setClassFilter(e.target.value === "all" ? "all" : Number(e.target.value))
              }
              className="min-h-[42px] px-3 py-2 rounded-lg border border-stone-200/90 dark:border-slate-700 bg-white dark:bg-slate-950/70 text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600/30 cursor-pointer"
            >
              <option value="all">All Classes (C1–C12)</option>
              {Array.from({ length: 12 }, (_, idx) => (
                <option key={idx} value={String(idx)}>
                  {formatClassLabel(idx)}
                </option>
              ))}
            </select>

            <div
              role="group"
              aria-label="Filter by deck source"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-stone-100/90 dark:bg-slate-800/90 border border-stone-200/80 dark:border-slate-700/80"
            >
              {(
                [
                  { id: "all", label: "All Slides" },
                  { id: "core", label: "Core" },
                  { id: "appendix", label: "Appendix" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLayer(opt.id)}
                  aria-pressed={layer === opt.id}
                  className={`px-2.5 py-1.5 min-h-[32px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    layer === opt.id
                      ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Segmented Tabs + Active Match Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Diagram categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === "all"}
              onClick={() => setCategory("all")}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === "all"
                  ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                  : "bg-stone-100/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-stone-200/80 dark:hover:bg-slate-800"
              }`}
            >
              All Diagrams{" "}
              <span className="ml-1 font-mono tabular-nums opacity-75">
                {categoryCounts.all}
              </span>
            </button>
            {VISUAL_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold"
                      : "bg-stone-100/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-stone-200/80 dark:hover:bg-slate-800"
                  }`}
                >
                  {cat.shortLabel}{" "}
                  <span className="ml-1 font-mono tabular-nums opacity-75">
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 shrink-0">
            <span className="tabular-nums">
              Showing{" "}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                {filteredVisuals.length}
              </strong>{" "}
              of {allVisuals.length}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-blue-800 dark:text-blue-400 hover:underline font-medium whitespace-nowrap cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Gallery / Study List */}
      {filteredVisuals.length === 0 ? (
        <div className="py-14 px-6 text-center rounded-xl border border-dashed border-stone-300 dark:border-slate-700 bg-stone-50/70 dark:bg-slate-900/50 space-y-3">
          <p className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
            No matching diagrams found
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Try searching by model name (such as Cournot, Rubinstein, Lemons, or Vickrey) or clear
            your active category and class filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-1 px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-white transition-colors cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {filteredVisuals.map((entry) => {
            const hasLegend = legendDiagramIds.has(entry.id);
            const isLegendVisible =
              hasLegend && (showLegends || Boolean(expandedLegendIds[entry.id]));

            return (
              <article
                key={entry.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#FDFCF9] dark:bg-slate-900/75 p-5 sm:p-6 space-y-4 transition-colors hover:border-stone-300 dark:hover:border-slate-700"
              >
                <div className="space-y-3">
                  {/* Clean Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
                      {formatClassLabel(entry.weekId)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.layer === "appendix" ? "Appendix" : "Core Slide"}</span>
                    <span aria-hidden="true">·</span>
                    <span>{CATEGORY_LABEL_MAP[entry.category]}</span>
                  </div>

                  {/* Title & Intuition */}
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-[17px] font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                      {entry.title}
                    </h3>
                    <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {entry.takeaway}
                    </p>
                  </div>

                  {/* Crisp Interactive TikZ SVG (click-to-enlarge + standardized legend in lightbox) */}
                  <div className="pt-1">
                    <BeamerTikzDiagram
                      diagramId={entry.id}
                      compact
                      modalFooter={
                        hasLegend ? (
                          <TikzAutoLegend diagramId={entry.id} density="relaxed" />
                        ) : undefined
                      }
                    />
                  </div>

                  {/* Optional Formula Line */}
                  {entry.formula && (
                    <div className="pt-1 flex items-baseline gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <span className="text-slate-400 dark:text-slate-500 shrink-0">Key relation:</span>
                      <code className="font-mono tabular-nums text-[12px] font-semibold text-slate-900 dark:text-slate-100 break-words">
                        {entry.formula}
                      </code>
                    </div>
                  )}

                  {/* Standardized Auto-Generated Legend for Equilibrium & Coordinate Curve Diagrams */}
                  {hasLegend && (
                    isLegendVisible ? (
                      <TikzAutoLegend diagramId={entry.id} density="compact" />
                    ) : (
                      <div className="pt-2 border-t border-stone-200/70 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => toggleSingleLegend(entry.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer"
                        >
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                          Show reading key (axes, points &amp; regions)
                        </button>
                      </div>
                    )
                  )}
                </div>

                {/* Hairline Footer Actions */}
                <div className="pt-3.5 border-t border-stone-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenWeek(entry.weekId, "notes")}
                      className="inline-flex items-center gap-1.5 min-h-[34px] font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Open {formatClassShort(entry.weekId)} Notes
                    </button>
                    {onPresentSlide && (
                      <button
                        type="button"
                        onClick={() =>
                          onPresentSlide(entry.weekId, {
                            section: entry.slideSection,
                            slideIndex: entry.slideIndex,
                          })
                        }
                        className="inline-flex items-center gap-1.5 min-h-[34px] font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:underline whitespace-nowrap cursor-pointer"
                      >
                        <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                        View Slide
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {hasLegend && !showLegends && expandedLegendIds[entry.id] && (
                      <button
                        type="button"
                        onClick={() => toggleSingleLegend(entry.id)}
                        className="inline-flex items-center gap-1 px-2 py-1.5 min-h-[34px] rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        Hide key
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDownloadSvg(entry)}
                      aria-label={`Download ${entry.title} as SVG`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[34px] rounded-md text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      SVG
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="divide-y divide-stone-200/80 dark:divide-slate-800 border-t border-b border-stone-200/80 dark:border-slate-800">
          {filteredVisuals.map((entry) => {
            const hasLegend = legendDiagramIds.has(entry.id);
            const isLegendVisible =
              hasLegend && (showLegends || Boolean(expandedLegendIds[entry.id]));

            return (
              <article
                key={entry.id}
                className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-6">
                  <BeamerTikzDiagram
                    diagramId={entry.id}
                    compact
                    modalFooter={
                      hasLegend ? (
                        <TikzAutoLegend diagramId={entry.id} density="relaxed" />
                      ) : undefined
                    }
                  />
                </div>
                <div className="lg:col-span-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums font-semibold text-blue-800 dark:text-blue-400">
                      {formatClassLabel(entry.weekId)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.layer === "appendix" ? "Appendix Slide" : "Core Slide"}</span>
                    <span aria-hidden="true">·</span>
                    <span>{CATEGORY_LABEL_MAP[entry.category]}</span>
                  </div>

                  <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50 leading-snug">
                    {entry.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {entry.takeaway}
                  </p>

                  {entry.formula && (
                    <div className="text-xs text-slate-700 dark:text-slate-300">
                      <span className="text-slate-400 dark:text-slate-500 mr-2">Key relation:</span>
                      <code className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {entry.formula}
                      </code>
                    </div>
                  )}

                  {entry.slideTitle && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Source slide:{" "}
                      <span className="text-slate-700 dark:text-slate-200">{entry.slideTitle}</span>
                    </p>
                  )}

                  {hasLegend && (
                    isLegendVisible ? (
                      <TikzAutoLegend diagramId={entry.id} density="relaxed" />
                    ) : (
                      <div className="pt-2 border-t border-stone-200/70 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => toggleSingleLegend(entry.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer"
                        >
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                          Show reading key (axes, points &amp; regions)
                        </button>
                      </div>
                    )
                  )}

                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => onOpenWeek(entry.weekId, "notes")}
                      className="inline-flex items-center gap-1.5 min-h-[36px] font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Open {formatClassLabel(entry.weekId)}
                    </button>
                    {onPresentSlide && (
                      <button
                        type="button"
                        onClick={() =>
                          onPresentSlide(entry.weekId, {
                            section: entry.slideSection,
                            slideIndex: entry.slideIndex,
                          })
                        }
                        className="inline-flex items-center gap-1.5 min-h-[36px] font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:underline whitespace-nowrap cursor-pointer"
                      >
                        <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                        Open in Presenter
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDownloadSvg(entry)}
                      className="inline-flex items-center gap-1.5 min-h-[36px] font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Download SVG
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
