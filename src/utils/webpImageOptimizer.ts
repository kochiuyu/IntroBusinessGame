import mastheadWebp from "../assets/images/editorial_overview_masthead_1795874702333.webp";
import phaseMapWebp from "../assets/images/editorial_phase_map_1795874702217.webp";
import phaseShapeWebp from "../assets/images/editorial_phase_shape_1795874703552.webp";
import phaseDealsWebp from "../assets/images/editorial_phase_deals_1795874705657.webp";
import phaseCapstoneWebp from "../assets/images/editorial_phase_capstone_1795874705498.webp";

export interface WebpResolveOptions {
  /** Override detected browser WebP capability (useful for testing or opt-out) */
  preferWebp?: boolean;
  /** Optional custom map from raster path or filename stem to an optimized WebP URL */
  customMap?: Record<string, string>;
  /**
   * When false (default), cross-origin http(s) URLs are left unchanged unless present in
   * `customMap` or `OPTIMIZED_WEBP_MANIFEST`, avoiding broken third-party image URLs.
   */
  allowExternalRewrite?: boolean;
}

export interface WebpResolution {
  src: string;
  originalSrc: string;
  isWebpOptimized: boolean;
  source: "manifest" | "rewritten" | "unchanged";
}

export interface WebpDomOptions extends WebpResolveOptions {
  /** Apply loading="lazy" to non-priority images (default: true) */
  lazyLoad?: boolean;
  /** Apply decoding="async" to images (default: true) */
  asyncDecode?: boolean;
  /**
   * Apply a progressive blur-up loading transition with an inline LQIP backdrop
   * while high-resolution WebP images load and decode (default: true).
   */
  progressiveBlurUp?: boolean;
}

export interface WebpDomOptimizationResult {
  scanned: number;
  replaced: number;
  cleanup: () => void;
}

/**
 * Bundled Vite WebP asset manifest keyed by normalized filename stem (without extension)
 * and semantic aliases so relative GitHub Pages paths resolve reliably to hashed assets.
 */
export const OPTIMIZED_WEBP_MANIFEST: Record<string, string> = {
  editorial_overview_masthead_1795874702333: mastheadWebp,
  editorial_phase_map_1795874702217: phaseMapWebp,
  editorial_phase_shape_1795874703552: phaseShapeWebp,
  editorial_phase_deals_1795874705657: phaseDealsWebp,
  editorial_phase_capstone_1795874705498: phaseCapstoneWebp,
  "overview-masthead": mastheadWebp,
  "phase-map": phaseMapWebp,
  "phase-shape": phaseShapeWebp,
  "phase-deals": phaseDealsWebp,
  "phase-capstone": phaseCapstoneWebp,
};

function buildSvgWashLqip(c1: string, c2: string, c3: string, accent: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 18" preserveAspectRatio="none">` +
    `<defs>` +
    `<linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">` +
    `<stop offset="0%" stop-color="${c1}"/>` +
    `<stop offset="55%" stop-color="${c2}"/>` +
    `<stop offset="100%" stop-color="${c3}"/>` +
    `</linearGradient>` +
    `<radialGradient id="a" cx="72%" cy="38%" r="55%">` +
    `<stop offset="0%" stop-color="${accent}" stop-opacity="0.32"/>` +
    `<stop offset="100%" stop-color="${accent}" stop-opacity="0"/>` +
    `</radialGradient>` +
    `</defs>` +
    `<rect width="32" height="18" fill="url(#g)"/>` +
    `<rect width="32" height="18" fill="url(#a)"/>` +
    `</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const DEFAULT_BLUR_UP_LQIP = buildSvgWashLqip("#f5f2eb", "#e7e3d8", "#dbe4f0", "#1e3a8a");

const LQIP_BY_STEM: Record<string, string> = {
  editorial_overview_masthead_1795874702333: buildSvgWashLqip("#f6f3ec", "#e6ecf5", "#d9e4ec", "#1d4ed8"),
  "overview-masthead": buildSvgWashLqip("#f6f3ec", "#e6ecf5", "#d9e4ec", "#1d4ed8"),
  editorial_phase_map_1795874702217: buildSvgWashLqip("#f6f3ec", "#e4ebf7", "#dce3ef", "#1e40af"),
  "phase-map": buildSvgWashLqip("#f6f3ec", "#e4ebf7", "#dce3ef", "#1e40af"),
  editorial_phase_shape_1795874703552: buildSvgWashLqip("#f5f3ec", "#e2efe9", "#dbe7f2", "#047857"),
  "phase-shape": buildSvgWashLqip("#f5f3ec", "#e2efe9", "#dbe7f2", "#047857"),
  editorial_phase_deals_1795874705657: buildSvgWashLqip("#f7f3ea", "#f2eadb", "#e3ede6", "#b45309"),
  "phase-deals": buildSvgWashLqip("#f7f3ea", "#f2eadb", "#e3ede6", "#b45309"),
  editorial_phase_capstone_1795874705498: buildSvgWashLqip("#f6f2e8", "#ece6d6", "#dce5f2", "#92400e"),
  "phase-capstone": buildSvgWashLqip("#f6f2e8", "#ece6d6", "#dce5f2", "#92400e"),
};

/**
 * Returns an ultra-lightweight inline SVG low-quality image placeholder (LQIP)
 * tailored to the image's palette for instant progressive blur-up rendering with
 * zero extra network requests.
 */
export function getProgressiveLqipDataUri(src?: string): string {
  const raw = (src ?? "").trim();
  if (!raw) return DEFAULT_BLUR_UP_LQIP;

  // Match exact bundled Vite asset URLs first
  for (const [stem, assetUrl] of Object.entries(OPTIMIZED_WEBP_MANIFEST)) {
    if (assetUrl === raw && LQIP_BY_STEM[stem]) {
      return LQIP_BY_STEM[stem];
    }
  }

  const normalized = raw.toLowerCase();
  for (const [stem, lqip] of Object.entries(LQIP_BY_STEM)) {
    if (normalized.includes(stem)) {
      return lqip;
    }
  }

  return DEFAULT_BLUR_UP_LQIP;
}

const RASTER_EXTENSION_RE = /\.(png|jpe?g|bmp|tiff?)$/i;
const SKIP_EXTENSION_RE = /\.(webp|avif|svg|gif)$/i;
const WEBP_EXTENSION_RE = /\.webp(?:[?#]|$)/i;
const UNSAFE_PROTOCOL_RE = /^\s*(javascript|vbscript):/i;
const EXTERNAL_URL_RE = /^(https?:)?\/\//i;

let cachedWebpSupport: boolean | null = null;

/**
 * Synchronous, cached feature detection for browser WebP decoding/encoding support.
 * Safely defaults to `true` in non-DOM / SSR contexts where modern evergreen browsers apply.
 */
export function supportsWebP(forceOverride?: boolean): boolean {
  if (typeof forceOverride === "boolean") {
    return forceOverride;
  }
  if (cachedWebpSupport !== null) {
    return cachedWebpSupport;
  }
  if (typeof document === "undefined") {
    return true;
  }
  try {
    const canvas = document.createElement("canvas");
    if (typeof canvas?.toDataURL !== "function") {
      cachedWebpSupport = true;
      return cachedWebpSupport;
    }
    canvas.width = 1;
    canvas.height = 1;
    const dataUrl = canvas.toDataURL("image/webp");
    // Some headless/minimal DOM shims return empty string; treat only explicit non-webp image outputs as unsupported
    cachedWebpSupport = !dataUrl || dataUrl.startsWith("data:image/webp");
    return cachedWebpSupport;
  } catch {
    cachedWebpSupport = true;
    return cachedWebpSupport;
  }
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (UNSAFE_PROTOCOL_RE.test(trimmed)) return false;
  if (/^data:/i.test(trimmed) && !/^data:image\//i.test(trimmed)) return false;
  return true;
}

function splitUrlParts(rawUrl: string): { path: string; suffix: string } {
  const match = rawUrl.match(/^([^?#]*)(.*)$/);
  return {
    path: match ? match[1] : rawUrl,
    suffix: match ? match[2] : "",
  };
}

function extractNormalizedStem(urlPath: string): string {
  const clean = urlPath.replace(/\\/g, "/");
  const base = clean.slice(clean.lastIndexOf("/") + 1);
  // Strip raster extension AND any Vite content hash suffix (e.g., name-Ab12Cd34.png -> name)
  const withoutExt = base.replace(RASTER_EXTENSION_RE, "");
  return withoutExt.toLowerCase();
}

function isSameOriginUrl(url: string): boolean {
  if (!EXTERNAL_URL_RE.test(url)) return true;
  if (typeof window === "undefined" || !window.location?.origin) return false;
  try {
    const parsed = new URL(url, window.location.origin);
    return parsed.origin === window.location.origin;
  } catch {
    return false;
  }
}

/**
 * Resolves a high-resolution raster image URL (`.png`, `.jpg`, `.jpeg`, `.bmp`, `.tiff`)
 * to its optimized `.webp` counterpart, prioritizing bundled Vite WebP manifest entries
 * and preserving query strings and hash fragments for GitHub Pages compatibility.
 */
export function resolveOptimizedWebpUrl(
  rawSrc: string,
  options: WebpResolveOptions = {}
): WebpResolution {
  const originalSrc = (rawSrc ?? "").trim();
  if (!originalSrc || !isSafeImageUrl(originalSrc)) {
    return { src: originalSrc, originalSrc, isWebpOptimized: false, source: "unchanged" };
  }

  const preferWebp = options.preferWebp ?? supportsWebP();
  if (!preferWebp) {
    return { src: originalSrc, originalSrc, isWebpOptimized: false, source: "unchanged" };
  }

  // Never rewrite inline data/blob URLs or already-modern/vector/animated formats
  if (/^(data|blob):/i.test(originalSrc)) {
    return { src: originalSrc, originalSrc, isWebpOptimized: false, source: "unchanged" };
  }

  const { path: urlPath, suffix } = splitUrlParts(originalSrc);
  if (SKIP_EXTENSION_RE.test(urlPath)) {
    return { src: originalSrc, originalSrc, isWebpOptimized: false, source: "unchanged" };
  }

  // 1. Exact or stem match in customMap / bundled OPTIMIZED_WEBP_MANIFEST
  const stem = extractNormalizedStem(urlPath);
  const customMap = options.customMap;
  if (customMap) {
    const customHit = customMap[originalSrc] ?? customMap[urlPath] ?? customMap[stem];
    if (customHit) {
      return {
        src: customHit,
        originalSrc,
        isWebpOptimized: true,
        source: "manifest",
      };
    }
  }

  const manifestHit =
    OPTIMIZED_WEBP_MANIFEST[originalSrc] ??
    OPTIMIZED_WEBP_MANIFEST[urlPath] ??
    OPTIMIZED_WEBP_MANIFEST[stem];
  if (manifestHit) {
    return {
      src: manifestHit,
      originalSrc,
      isWebpOptimized: true,
      source: "manifest",
    };
  }

  // 2. Only rewrite eligible raster extensions
  if (!RASTER_EXTENSION_RE.test(urlPath)) {
    return { src: originalSrc, originalSrc, isWebpOptimized: false, source: "unchanged" };
  }

  // 3. Guard against breaking external third-party URLs unless explicitly opted in
  if (!options.allowExternalRewrite && !isSameOriginUrl(originalSrc)) {
    return { src: originalSrc, originalSrc, isWebpOptimized: false, source: "unchanged" };
  }

  const rewritten = `${urlPath.replace(RASTER_EXTENSION_RE, ".webp")}${suffix}`;
  return {
    src: rewritten,
    originalSrc,
    isWebpOptimized: true,
    source: "rewritten",
  };
}

/**
 * Rewrites eligible raster URLs inside a responsive `srcset` attribute string while
 * preserving width (`800w`) and pixel-density (`2x`) descriptors.
 */
export function rewriteSrcSetToWebp(
  srcSet: string,
  options: WebpResolveOptions = {}
): { srcSet: string; changed: boolean } {
  const trimmed = (srcSet ?? "").trim();
  if (!trimmed) return { srcSet: trimmed, changed: false };

  let changed = false;
  const parts = trimmed.split(",").map((entry) => {
    const candidate = entry.trim();
    if (!candidate) return candidate;
    const match = candidate.match(/^(\S+)(\s+.*)?$/);
    if (!match) return candidate;
    const [, candidateUrl, descriptor = ""] = match;
    const resolved = resolveOptimizedWebpUrl(candidateUrl, options);
    if (resolved.isWebpOptimized && resolved.src !== candidateUrl) {
      changed = true;
      return `${resolved.src}${descriptor}`;
    }
    return candidate;
  });

  return { srcSet: parts.join(", "), changed };
}

/**
 * Escapes text for safe insertion inside HTML double-quoted attribute values.
 */
export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Rewrites high-resolution raster `<img>` elements inside an HTML string (e.g., parsed
 * Markdown lecture recaps) to optimized `.webp` URLs before the browser issues network
 * requests, preserving `data-original-raster-src` for automatic fallback and marking
 * images with progressive blur-up loading hooks.
 */
export function rewriteHtmlRasterImagesToWebp(
  html: string,
  options: WebpResolveOptions = {}
): string {
  if (!html || !html.includes("<img")) return html;

  return html.replace(/<img\b([^>]*?)(\/?)>/gi, (_fullMatch, rawAttrs: string, selfClose: string) => {
    let attrs = rawAttrs;
    let optimizedOriginalSrc: string | null = null;
    let isWebpTarget = false;

    attrs = attrs.replace(
      /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')/i,
      (srcMatch, doubleQuoted: string | undefined, singleQuoted: string | undefined) => {
        const rawUrl = doubleQuoted ?? singleQuoted ?? "";
        const resolved = resolveOptimizedWebpUrl(rawUrl, options);
        if (WEBP_EXTENSION_RE.test(resolved.src)) {
          isWebpTarget = true;
        }
        if (!resolved.isWebpOptimized) return srcMatch;
        optimizedOriginalSrc = resolved.originalSrc;
        isWebpTarget = true;
        return `src="${escapeHtmlAttr(resolved.src)}"`;
      }
    );

    attrs = attrs.replace(
      /\bsrcset\s*=\s*(?:"([^"]*)"|'([^']*)')/i,
      (srcSetMatch, doubleQuoted: string | undefined, singleQuoted: string | undefined) => {
        const rawSrcSet = doubleQuoted ?? singleQuoted ?? "";
        const rewritten = rewriteSrcSetToWebp(rawSrcSet, options);
        if (!rewritten.changed) return srcSetMatch;
        isWebpTarget = true;
        return `srcset="${escapeHtmlAttr(rewritten.srcSet)}"`;
      }
    );

    if (optimizedOriginalSrc && !/\bdata-original-raster-src\s*=/i.test(attrs)) {
      attrs += ` data-original-raster-src="${escapeHtmlAttr(optimizedOriginalSrc)}"`;
    }
    if (!/\bloading\s*=/i.test(attrs)) {
      attrs += ` loading="lazy"`;
    }
    if (!/\bdecoding\s*=/i.test(attrs)) {
      attrs += ` decoding="async"`;
    }
    if (isWebpTarget) {
      if (!/\bdata-blur-up\s*=/i.test(attrs)) {
        attrs += ` data-blur-up="loading"`;
      }
      if (/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i.test(attrs)) {
        attrs = attrs.replace(
          /\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i,
          (_clsMatch, doubleQuoted: string | undefined, singleQuoted: string | undefined) => {
            const existing = doubleQuoted ?? singleQuoted ?? "";
            if (existing.split(/\s+/).includes("webp-blur-up")) {
              return `class="${escapeHtmlAttr(existing)}"`;
            }
            return `class="${escapeHtmlAttr(`${existing} webp-blur-up`.trim())}"`;
          }
        );
      } else {
        attrs += ` class="webp-blur-up"`;
      }
    }

    return `<img${attrs}${selfClose}>`;
  });
}

/**
 * Attaches a progressive blur-up loading lifecycle to an `<img>` element so it
 * displays a soft blurred LQIP backdrop immediately and smoothly sharpens once
 * the high-resolution WebP finishes loading and decoding.
 */
export function applyProgressiveBlurUp(
  img: HTMLImageElement,
  options: { lqipDataUri?: string; resolvedSrc?: string } = {}
): () => void {
  // Respect components that manage their own progressive blur-up lifecycle (e.g., EditorialArtPlate)
  if (img.getAttribute("data-blur-up-managed") === "react") {
    return () => {};
  }

  img.classList.add("webp-blur-up");

  // Already decoded & cached: mark loaded immediately with zero blur flash
  if (img.complete && img.naturalWidth > 0) {
    img.setAttribute("data-blur-up", "loaded");
    img.style.removeProperty("background-image");
    img.style.removeProperty("background-size");
    img.style.removeProperty("background-position");
    return () => {};
  }

  if (img.getAttribute("data-blur-up-bound") === "true") {
    return () => {};
  }

  let cancelled = false;
  let rafId = 0;
  let clearBgTimer: ReturnType<typeof setTimeout> | null = null;

  const lqip = options.lqipDataUri ?? getProgressiveLqipDataUri(options.resolvedSrc ?? img.getAttribute("src") ?? "");
  img.setAttribute("data-blur-up", "loading");
  img.setAttribute("data-blur-up-bound", "true");
  img.style.backgroundImage = `url("${lqip}")`;
  img.style.backgroundSize = "cover";
  img.style.backgroundPosition = "center";

  const reveal = () => {
    if (cancelled) return;
    const finish = () => {
      if (cancelled) return;
      img.setAttribute("data-blur-up", "loaded");
      clearBgTimer = setTimeout(() => {
        if (cancelled) return;
        img.style.removeProperty("background-image");
        img.style.removeProperty("background-size");
        img.style.removeProperty("background-position");
      }, 540);
    };

    if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      rafId = window.requestAnimationFrame(finish);
    } else {
      finish();
    }
  };

  const handleLoad = () => {
    if (typeof img.decode === "function") {
      img.decode().catch(() => undefined).finally(reveal);
    } else {
      reveal();
    }
  };

  const handleError = () => {
    // If a raster fallback is about to swap in, wait for the fallback load event
    const hasPendingFallback =
      Boolean(img.getAttribute("data-original-raster-src")) &&
      img.getAttribute("data-webp-fallback-applied") !== "true";
    if (hasPendingFallback) return;
    reveal();
  };

  img.addEventListener("load", handleLoad);
  img.addEventListener("error", handleError);

  return () => {
    cancelled = true;
    if (rafId && typeof window !== "undefined" && typeof window.cancelAnimationFrame === "function") {
      window.cancelAnimationFrame(rafId);
    }
    if (clearBgTimer) {
      clearTimeout(clearBgTimer);
    }
    img.removeEventListener("load", handleLoad);
    img.removeEventListener("error", handleError);
    img.removeAttribute("data-blur-up-bound");
  };
}

/**
 * Dynamically scans a rendered DOM subtree (such as `LectureNotesView`) and upgrades
 * high-resolution raster `<img>` and `<source>` elements to optimized `.webp` URLs,
 * applying lazy loading, async decoding, progressive blur-up transitions, and
 * automatic raster fallback if a `.webp` asset is missing on the server.
 */
export function replaceRasterImagesWithWebp(
  container: HTMLElement | null,
  options: WebpDomOptions = {}
): WebpDomOptimizationResult {
  if (!container) {
    return { scanned: 0, replaced: 0, cleanup: () => {} };
  }

  const {
    lazyLoad = true,
    asyncDecode = true,
    progressiveBlurUp = true,
    ...resolveOptions
  } = options;
  const cleanups: Array<() => void> = [];
  let scanned = 0;
  let replaced = 0;

  const images = Array.from(container.querySelectorAll("img"));
  for (const img of images) {
    scanned++;

    // Skip images that already fell back to their original raster after a 404
    if (img.getAttribute("data-webp-fallback-applied") === "true") {
      continue;
    }

    const isPriority =
      img.getAttribute("data-priority") === "true" ||
      img.getAttribute("fetchpriority") === "high";

    if (lazyLoad && !isPriority && !img.getAttribute("loading")) {
      img.setAttribute("loading", "lazy");
    }
    if (asyncDecode && !img.getAttribute("decoding")) {
      img.setAttribute("decoding", "async");
    }

    const rawSrc = img.getAttribute("src") ?? "";
    const existingOriginal = img.getAttribute("data-original-raster-src");
    const rawSrcSet = img.getAttribute("srcset") ?? "";

    let didReplace = false;
    let effectiveSrc = rawSrc;
    let fallbackSrc = existingOriginal ?? "";
    let fallbackSrcSet = img.getAttribute("data-original-raster-srcset") ?? "";

    if (rawSrc) {
      const resolved = resolveOptimizedWebpUrl(rawSrc, resolveOptions);
      if (resolved.isWebpOptimized && resolved.src !== rawSrc) {
        fallbackSrc = fallbackSrc || resolved.originalSrc;
        img.setAttribute("data-original-raster-src", fallbackSrc);
        img.setAttribute("src", resolved.src);
        img.setAttribute("data-webp-optimized", "true");
        effectiveSrc = resolved.src;
        didReplace = true;
      }
    }

    if (rawSrcSet) {
      const rewritten = rewriteSrcSetToWebp(rawSrcSet, resolveOptions);
      if (rewritten.changed) {
        fallbackSrcSet = fallbackSrcSet || rawSrcSet;
        img.setAttribute("data-original-raster-srcset", fallbackSrcSet);
        img.setAttribute("srcset", rewritten.srcSet);
        img.setAttribute("data-webp-optimized", "true");
        didReplace = true;
      }
    }

    if (didReplace) {
      replaced++;
    }

    // Apply progressive blur-up loading to optimized WebP images (both rewritten and native .webp)
    const isWebpImage =
      didReplace ||
      img.getAttribute("data-webp-optimized") === "true" ||
      WEBP_EXTENSION_RE.test(effectiveSrc) ||
      Boolean(existingOriginal);

    if (progressiveBlurUp && isWebpImage) {
      cleanups.push(applyProgressiveBlurUp(img, { resolvedSrc: effectiveSrc }));
    }

    // Wire one-time graceful fallback to original raster if the optimized WebP fails to load
    const hasFallbackTarget = Boolean(fallbackSrc || fallbackSrcSet);
    if (hasFallbackTarget && img.getAttribute("data-webp-fallback-bound") !== "true") {
      img.setAttribute("data-webp-fallback-bound", "true");
      const handleError = () => {
        img.setAttribute("data-webp-fallback-applied", "true");
        img.removeAttribute("data-webp-optimized");
        const origSrc = img.getAttribute("data-original-raster-src");
        const origSrcSet = img.getAttribute("data-original-raster-srcset");
        if (origSrc && img.getAttribute("src") !== origSrc) {
          img.setAttribute("src", origSrc);
        }
        if (origSrcSet && img.getAttribute("srcset") !== origSrcSet) {
          img.setAttribute("srcset", origSrcSet);
        }
        img.removeEventListener("error", handleError);
      };
      img.addEventListener("error", handleError);
      cleanups.push(() => {
        img.removeEventListener("error", handleError);
        img.removeAttribute("data-webp-fallback-bound");
      });
    }
  }

  // Also upgrade <source srcset="..."> elements inside <picture> when non-WebP raster candidates exist
  const sources = Array.from(container.querySelectorAll("source[srcset]"));
  for (const source of sources) {
    const typeAttr = (source.getAttribute("type") ?? "").toLowerCase();
    if (typeAttr && typeAttr !== "image/png" && typeAttr !== "image/jpeg") {
      continue;
    }
    const rawSrcSet = source.getAttribute("srcset") ?? "";
    const rewritten = rewriteSrcSetToWebp(rawSrcSet, resolveOptions);
    if (rewritten.changed) {
      source.setAttribute("srcset", rewritten.srcSet);
      if (typeAttr) {
        source.setAttribute("type", "image/webp");
      }
      replaced++;
    }
  }

  return {
    scanned,
    replaced,
    cleanup: () => {
      for (const fn of cleanups) fn();
    },
  };
}

/**
 * Runs `replaceRasterImagesWithWebp` immediately on `container` and watches for dynamically
 * mounted images (e.g., expanding editorial sections, switching tabs, or loading Markdown recaps)
 * via a scoped MutationObserver. Returns a cleanup function.
 */
export function observeAndOptimizeRasterImages(
  container: HTMLElement | null,
  options: WebpDomOptions = {}
): () => void {
  if (!container) return () => {};

  const activeCleanups: Array<() => void> = [];
  const runPass = () => {
    const result = replaceRasterImagesWithWebp(container, options);
    activeCleanups.push(result.cleanup);
  };

  runPass();

  if (typeof MutationObserver === "undefined") {
    return () => {
      for (const fn of activeCleanups) fn();
    };
  }

  let scheduled = false;
  const observer = new MutationObserver((mutations) => {
    let shouldRescan = false;
    for (const m of mutations) {
      if (m.type === "childList" && m.addedNodes.length > 0) {
        shouldRescan = true;
        break;
      }
      if (
        m.type === "attributes" &&
        m.target instanceof Element &&
        m.target.tagName.toLowerCase() === "img" &&
        m.target.getAttribute("data-webp-fallback-applied") !== "true"
      ) {
        shouldRescan = true;
        break;
      }
    }
    if (shouldRescan && !scheduled) {
      scheduled = true;
      queueMicrotask(() => {
        scheduled = false;
        runPass();
      });
    }
  });

  observer.observe(container, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src", "srcset"],
  });

  return () => {
    observer.disconnect();
    for (const fn of activeCleanups) fn();
  };
}
