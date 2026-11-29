import React, { useEffect, useState } from "react";

export interface OutlineItem {
  id: string;
  title: string;
}

interface ExpositionOutlineRailProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  /** Change trigger to rescan headings when week or tab changes */
  scanKey: string;
  showExpandControl: boolean;
  isAllExpanded: boolean;
  onToggleExpandAll: () => void;
  showGlossary: boolean;
  onToggleGlossary: () => void;
  onJumpToLab?: () => void;
}

export const ExpositionOutlineRail: React.FC<ExpositionOutlineRailProps> = ({
  containerRef,
  scanKey,
  showExpandControl,
  isAllExpanded,
  onToggleExpandAll,
  showGlossary,
  onToggleGlossary,
  onJumpToLab,
}) => {
  const [items, setItems] = useState<OutlineItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [progressPct, setProgressPct] = useState<number>(0);

  // Discover outline anchors inside the active exposition container
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const scan = () => {
      const nodes = Array.from(
        root.querySelectorAll(
          "[data-outline-item='true'], #concept-diagram, #worked-derivation, #intuition-vs-math"
        )
      ) as HTMLElement[];
      const found: OutlineItem[] = [];
      nodes.forEach((el) => {
        if (!el.id) return;
        let label = el.getAttribute("data-outline-title") || "";
        if (!label) {
          if (el.id === "concept-diagram") label = "Concept Diagram";
          else if (el.id === "worked-derivation") label = "Step-by-Step Derivation";
          else if (el.id === "intuition-vs-math") label = "Intuition vs. Formal Math";
        }
        if (label) {
          found.push({ id: el.id, title: label });
        }
      });
      setItems(found);
      if (found.length > 0) {
        setActiveId((prev) => (found.some((f) => f.id === prev) ? prev : found[0].id));
      }
    };

    const rafId = window.requestAnimationFrame(scan);
    return () => window.cancelAnimationFrame(rafId);
  }, [containerRef, scanKey]);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const root = containerRef.current;
    if (!root || items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-14% 0px -65% 0px",
        threshold: [0, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [containerRef, items]);

  // Scroll-linked reading depth percentage
  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const root = containerRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const totalScrollable = Math.max(1, root.offsetHeight - window.innerHeight * 0.55);
      const scrolled = Math.max(0, -rect.top + 110);
      const pct = Math.min(100, Math.max(0, Math.round((scrolled / totalScrollable) * 100)));
      setProgressPct(pct);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [containerRef, scanKey]);

  const jumpToSection = (id: string) => {
    window.dispatchEvent(new CustomEvent("editorial-section-open", { detail: { id } }));
    setActiveId(id);
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    <>
      {/* Thin Top Reading Progress Hairline (fixed under sticky header, 2px tall) */}
      <div
        aria-hidden="true"
        className="print-hide fixed top-14 left-0 right-0 z-30 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-blue-700 dark:bg-blue-400 origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progressPct / 100})` }}
        />
      </div>

      {/* Compact Non-Sticky Jump Strip for Viewports < xl */}
      {items.length > 0 && (
        <nav
          aria-label="Jump to section in notes"
          className="print-hide order-1 xl:hidden w-full flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-stone-200/90 dark:border-slate-800 text-xs"
        >
          <span className="text-[11px] font-medium text-stone-500 dark:text-slate-400 whitespace-nowrap shrink-0 mr-1">
            Jump to:
          </span>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpToSection(item.id)}
              className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeId === item.id
                  ? "bg-blue-50/90 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-[#F7F5F0] dark:hover:bg-slate-800"
              }`}
            >
              {item.title.length > 32 ? `${item.title.slice(0, 32)}…` : item.title}
            </button>
          ))}
        </nav>
      )}

      {/* Desktop Sticky Right-Hand Margin Outline (xl+) */}
      <aside
        aria-label="On this page"
        className="print-hide order-2 hidden xl:block w-56 shrink-0"
      >
        <div className="sticky top-24 space-y-5 pl-5 border-l border-stone-200/90 dark:border-slate-800">
          {/* Reading Depth Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                On This Page
              </span>
              <span className="font-mono tabular-nums text-stone-500 dark:text-slate-400">
                {progressPct}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Lecture notes reading progress"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-1 w-full rounded-full bg-stone-200/80 dark:bg-slate-800 overflow-hidden"
            >
              <div
                className="h-full bg-blue-800 dark:bg-blue-400 origin-left transition-transform duration-150"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
          </div>

          {/* Section Links */}
          {items.length > 0 && (
            <nav aria-label="Section outline">
              <ul className="space-y-1 text-xs">
                {items.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => jumpToSection(item.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`w-full text-left py-1.5 px-2 -mx-2 rounded-md leading-snug transition-colors cursor-pointer ${
                          isActive
                            ? "text-blue-800 dark:text-blue-300 font-semibold bg-blue-50/75 dark:bg-blue-950/40"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-[#F7F5F0]/80 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        <span className="line-clamp-2">{item.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}

          {/* Margin Quick Controls */}
          <div className="pt-4 border-t border-stone-200/90 dark:border-slate-800 space-y-1.5 text-xs">
            {showExpandControl && (
              <button
                type="button"
                onClick={onToggleExpandAll}
                className="w-full text-left py-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
              >
                {isAllExpanded ? "Collapse all sections" : "Expand all sections"}
              </button>
            )}
            <button
              type="button"
              onClick={onToggleGlossary}
              className="w-full text-left py-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
            >
              {showGlossary ? "Hide quick glossary" : "Open quick glossary"}
            </button>
            {onJumpToLab && (
              <button
                type="button"
                onClick={onJumpToLab}
                className="w-full text-left py-1 font-medium text-blue-800 dark:text-blue-400 hover:underline transition-colors cursor-pointer"
              >
                Open Interactive Lab →
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};
