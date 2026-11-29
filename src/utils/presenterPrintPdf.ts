import { formatClassFileSlug, stripLeadingModulePrefix } from "./classLabeling";

export type PresenterPrintScope = "complete" | "main" | "appendix";

export interface PresenterPrintTitleOptions {
  weekId: number;
  weekTitle: string;
  scope: PresenterPrintScope;
  includeNotes: boolean;
  hasAppendix: boolean;
}

export interface PrintSessionSnapshot {
  active: boolean;
  hadDarkClass: boolean;
  prevTitle: string;
  prevBodyOverflow: string;
}

export interface AutoFitScaleOptions {
  /** Lowest allowable scale factor before stopping shrinkage (default: 0.64) */
  minScale?: number;
  /** Vertical safety buffer in pixels inside .print-slide-body (default: 4) */
  bufferPx?: number;
}

export interface TriggerPresenterPrintOptions {
  deckEl: HTMLElement | null;
  titleOptions: PresenterPrintTitleOptions;
  autoFitOptions?: AutoFitScaleOptions;
  /** Optional callback invoked right before window.print() opens */
  onBeforePrintDialog?: () => void;
  /** Optional callback invoked after print session ends and DOM state is restored */
  onAfterPrintCleanup?: () => void;
}

/**
 * Generates a clean, filesystem-safe PDF document title so browser "Save as PDF"
 * dialogs pre-populate a professional filename for the current module presentation.
 */
export function buildPresenterPdfFilename({
  weekId,
  weekTitle,
  scope,
  includeNotes,
  hasAppendix,
}: PresenterPrintTitleOptions): string {
  const slugTitle = stripLeadingModulePrefix(weekTitle)
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  const scopeSuffix =
    scope === "appendix"
      ? "-Supplementary"
      : scope === "main"
        ? "-Main-Slides"
        : hasAppendix
          ? "-Full-Deck"
          : "-Slides";

  const notesSuffix = includeNotes ? "-With-Notes" : "";
  const classPrefix = formatClassFileSlug(weekId);
  return slugTitle
    ? `${classPrefix}-${slugTitle}${scopeSuffix}${notesSuffix}`
    : `${classPrefix}${scopeSuffix}${notesSuffix}`;
}

/**
 * Measures each `.print-slide-page` inside a `.presenter-print-deck` container while
 * `body.preparing-print-slides` is applied off-screen, computing an exact `--print-scale`
 * CSS custom property on `.print-slide-scale-inner` so dense slides never clip or spill.
 */
export function applyAutoFitPrintScales(
  deckEl: HTMLElement | null,
  options: AutoFitScaleOptions = {}
): number {
  if (!deckEl) return 0;

  const minScale = options.minScale ?? 0.64;
  const bufferPx = options.bufferPx ?? 4;
  const pages = Array.from(deckEl.querySelectorAll(".print-slide-page")) as HTMLElement[];
  let scaledCount = 0;

  pages.forEach((page) => {
    const bodyEl = page.querySelector(".print-slide-body") as HTMLElement | null;
    const innerEl = page.querySelector(".print-slide-scale-inner") as HTMLElement | null;
    if (!bodyEl || !innerEl) return;

    innerEl.style.setProperty("--print-scale", "1");
    const availableHeight = bodyEl.clientHeight;
    const contentHeight = innerEl.scrollHeight;

    if (availableHeight > 120 && contentHeight > availableHeight + bufferPx) {
      const ratio = Math.max(
        minScale,
        Math.min(1, (availableHeight - bufferPx) / contentHeight)
      );
      innerEl.style.setProperty("--print-scale", ratio.toFixed(3));
      scaledCount++;
    }
  });

  return scaledCount;
}

/**
 * Removes inline `--print-scale` overrides applied during a print pass.
 */
export function resetAutoFitPrintScales(deckEl: HTMLElement | null): void {
  if (!deckEl) return;
  const inners = Array.from(
    deckEl.querySelectorAll(".print-slide-scale-inner")
  ) as HTMLElement[];
  inners.forEach((innerEl) => {
    innerEl.style.removeProperty("--print-scale");
  });
}

/**
 * Waits briefly for webfonts (KaTeX / Fraunces / Plus Jakarta Sans) and any images
 * inside the print deck to finish loading before measuring slide heights.
 */
export async function waitForPrintAssetsReady(
  deckEl: HTMLElement | null,
  timeoutMs = 1200
): Promise<void> {
  const tasks: Array<Promise<unknown>> = [];

  if (typeof document !== "undefined" && "fonts" in document && document.fonts?.ready) {
    tasks.push(document.fonts.ready.catch(() => undefined));
  }

  if (deckEl) {
    const imgs = Array.from(deckEl.querySelectorAll("img"));
    for (const img of imgs) {
      if (!img.complete) {
        tasks.push(
          new Promise<void>((resolve) => {
            const done = () => resolve();
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
          })
        );
      }
    }
  }

  if (tasks.length === 0) return;

  await Promise.race([
    Promise.all(tasks),
    new Promise<void>((resolve) => {
      setTimeout(resolve, timeoutMs);
    }),
  ]);
}

/**
 * Enters light-mode landscape print state using the existing `printing-slides`
 * and `.presenter-print-deck` CSS rules in `src/index.css`.
 */
export function beginPresenterPrintSession(
  titleOptions: PresenterPrintTitleOptions
): PrintSessionSnapshot {
  const hadDarkClass = document.documentElement.classList.contains("dark");
  const snapshot: PrintSessionSnapshot = {
    active: true,
    hadDarkClass,
    prevTitle: document.title,
    prevBodyOverflow: document.body.style.overflow,
  };

  document.title = buildPresenterPdfFilename(titleOptions);
  if (hadDarkClass) {
    document.documentElement.classList.remove("dark");
  }
  document.body.style.overflow = "visible";
  document.body.classList.add("printing-slides");

  return snapshot;
}

/**
 * Restores dark mode, document title, body overflow, and print scale overrides
 * after the browser print dialog finishes or is cancelled.
 */
export function endPresenterPrintSession(
  snapshot: PrintSessionSnapshot | null,
  deckEl?: HTMLElement | null
): void {
  document.body.classList.remove("preparing-print-slides");
  document.body.classList.remove("printing-slides");
  if (deckEl) {
    resetAutoFitPrintScales(deckEl);
  }
  if (!snapshot || !snapshot.active) return;

  document.body.style.overflow = snapshot.prevBodyOverflow;
  if (snapshot.hadDarkClass) {
    document.documentElement.classList.add("dark");
  }
  document.title = snapshot.prevTitle;
  snapshot.active = false;
}

function nextAnimationFrame(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(() => resolve());
    } else {
      setTimeout(resolve, 16);
    }
  });
}

/**
 * End-to-end Landscape Print-to-PDF workflow powered by `.presenter-print-deck`:
 * exits fullscreen if needed, prepares light-mode print styling, measures and auto-fits
 * every slide off-screen at 10.3in × 7.4in, opens `window.print()`, and restores the
 * previous UI state automatically via `afterprint` and print media-query listeners.
 */
export async function triggerPresenterPrintToPdf({
  deckEl,
  titleOptions,
  autoFitOptions,
  onBeforePrintDialog,
  onAfterPrintCleanup,
}: TriggerPresenterPrintOptions): Promise<PrintSessionSnapshot | null> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }

  // Exit native fullscreen first so browser print dialogs are never suppressed
  if (document.fullscreenElement && typeof document.exitFullscreen === "function") {
    try {
      await document.exitFullscreen();
    } catch {
      // Gracefully ignore when iframe policy restricts fullscreen exit
    }
  }

  const snapshot = beginPresenterPrintSession(titleOptions);
  let cleanedUp = false;

  const mediaQuery =
    typeof window.matchMedia === "function" ? window.matchMedia("print") : null;

  const finalize = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    window.removeEventListener("afterprint", finalize);
    if (mediaQuery && typeof mediaQuery.removeEventListener === "function") {
      mediaQuery.removeEventListener("change", handleMediaChange);
    }
    endPresenterPrintSession(snapshot, deckEl);
    onAfterPrintCleanup?.();
  };

  const handleMediaChange = (e: MediaQueryListEvent) => {
    if (!e.matches) {
      finalize();
    }
  };

  window.addEventListener("afterprint", finalize);
  if (mediaQuery && typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", handleMediaChange);
  }

  // Temporarily lay out `.presenter-print-deck` off-screen at landscape dimensions
  document.body.classList.add("preparing-print-slides");
  await waitForPrintAssetsReady(deckEl);
  await nextAnimationFrame();
  await nextAnimationFrame();

  applyAutoFitPrintScales(deckEl, autoFitOptions);
  document.body.classList.remove("preparing-print-slides");

  onBeforePrintDialog?.();

  if (typeof window.print === "function") {
    window.print();
  } else {
    finalize();
  }

  return snapshot;
}
