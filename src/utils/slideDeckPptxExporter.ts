import type PptxGenJS from "pptxgenjs";
import katex from "katex";
import type {
  BeamerContentBlock,
  BeamerFrameSlide,
  BeamerGameTreeBranch,
  BeamerGameTreeDecision,
  BeamerGameTreeTerminal,
  BeamerListItem,
  BeamerMatrixCell,
} from "../data/curatedDecks";
import type { PresentationSlide, WeekPresentationSource } from "./presentationDeckBuilder";
import {
  formatClassFileSlug,
  formatClassLabel,
  stripLeadingModulePrefix,
} from "./classLabeling";
import { buildTikzDiagramSvg } from "./tikzSlideDiagrams";

export type PptxExportScope = "complete" | "main" | "appendix";
export type PptxFormatMode = "editable" | "visual";

export interface ExportWeekPptxOptions {
  week: Pick<WeekPresentationSource, "id" | "title" | "chineseTitle">;
  mainSlides: PresentationSlide[];
  appendixSlides: PresentationSlide[];
  scope: PptxExportScope;
  includeSpeakerNotes: boolean;
  formatMode: PptxFormatMode;
  onProgress?: (progress: { current: number; total: number; label: string }) => void;
}

export interface ExportWeekPptxResult {
  fileName: string;
  slideCount: number;
}

/** 16:9 Widescreen Executive Academic Palette (hex without leading #, as required by PptxGenJS) */
const PALETTE = {
  WHITE: "FFFFFF",
  CANVAS: "FFFFFF",
  INK: "0F172A",
  BODY: "334155",
  MUTED: "64748B",
  FAINT: "94A3B8",
  NAVY: "1E3A8A",
  BLUE: "1D4ED8",
  BLUE_BG: "EFF6FF",
  BLUE_BORDER: "BFDBFE",
  ROSE: "BE123C",
  ROSE_BG: "FFF1F2",
  EMERALD: "047857",
  EMERALD_BG: "ECFDF5",
  EMERALD_BORDER: "10B981",
  AMBER: "B45309",
  AMBER_DARK: "78350F",
  AMBER_BG: "FFFBEB",
  AMBER_BORDER: "FDE68A",
  CARD_BG: "F8FAFC",
  HEADER_BG: "F1F5F9",
  TABLE_HEAD: "1E293B",
  BORDER: "CBD5E1",
  SOFT_BORDER: "E2E8F0",
  GOLD: "C69214",
} as const;

const FONTS = {
  SERIF: "Georgia",
  SANS: "Calibri",
  MONO: "Consolas",
} as const;

const SLIDE_W = 13.333;
const SLIDE_H = 7.5;
const MARGIN_X = 0.6;
const CONTENT_W = SLIDE_W - MARGIN_X * 2; // 12.133"
const CONTENT_TOP = 1.36;
const CONTENT_BOTTOM = 6.84;
const CONTENT_H = CONTENT_BOTTOM - CONTENT_TOP; // 5.48"

interface RenderedImageAsset {
  dataUrl: string;
  widthPx: number;
  heightPx: number;
}

let cachedKatexFontCssPromise: Promise<string> | null = null;
const latexPngCache = new Map<string, RenderedImageAsset | null>();

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Extracts same-origin KaTeX @font-face rules and inlines their local Vite-served
 * .woff2 fonts as base64 data URIs once per session. This avoids cross-origin
 * stylesheet errors while ensuring razor-sharp Computer Modern / AMS math glyphs.
 */
async function getKatexFontEmbedCss(): Promise<string> {
  if (cachedKatexFontCssPromise) return cachedKatexFontCssPromise;

  cachedKatexFontCssPromise = (async () => {
    if (typeof document === "undefined") return "";
    const fontCssBlocks: string[] = [];
    const seen = new Set<string>();

    for (const sheet of Array.from(document.styleSheets)) {
      let rules: CSSRuleList;
      try {
        rules = sheet.cssRules;
      } catch {
        // Ignore cross-origin sheets safely
        continue;
      }
      if (!rules) continue;

      for (const rule of Array.from(rules)) {
        if (rule.type === CSSRule.FONT_FACE_RULE) {
          const cssText = rule.cssText;
          if (!/KaTeX_/i.test(cssText)) continue;
          if (seen.has(cssText)) continue;
          seen.add(cssText);

          // Inline woff2 (preferred) or woff url(...) references
          const woff2Match = cssText.match(/url\(["']?([^"')]+?\.woff2[^"')]*)["']?\)/i);
          const fallbackMatch = cssText.match(/url\(["']?([^"')]+?\.woff[^"')]*)["']?\)/i);
          const targetUrl = woff2Match?.[1] || fallbackMatch?.[1];
          const mime = woff2Match ? "font/woff2" : "font/woff";
          const format = woff2Match ? "woff2" : "woff";

          if (!targetUrl) continue;
          if (targetUrl.startsWith("data:")) {
            fontCssBlocks.push(cssText);
            continue;
          }

          try {
            const resolvedUrl = new URL(targetUrl, sheet.href || window.location.href).href;
            const res = await fetch(resolvedUrl);
            if (!res.ok) continue;
            const blob = await res.blob();
            const rawDataUrl = await blobToDataUrl(blob);
            const normalizedDataUrl = rawDataUrl.startsWith("data:font/")
              ? rawDataUrl
              : rawDataUrl.replace(/^data:[^;]+;/, `data:${mime};`);

            // Replace src declaration with clean single inlined data URI
            const rewritten = cssText.replace(
              /src\s*:[^;]+;/i,
              `src: url("${normalizedDataUrl}") format("${format}");`
            );
            fontCssBlocks.push(rewritten);
          } catch {
            // Skip font if unavailable
          }
        }
      }
    }

    return fontCssBlocks.join("\n");
  })();

  return cachedKatexFontCssPromise;
}

/** Graceful Unicode math fallback if browser canvas/foreignObject capture is unavailable */
export function latexToReadableUnicode(rawTex: string): string {
  let s = rawTex.trim();
  // Remove styling commands & spacing commands
  s = s.replace(/\\(displaystyle|textstyle|scriptstyle|quad|qquad|left|right|,|;|!)/g, " ");
  s = s.replace(/\\text\{([^}]*)\}/g, "$1");
  s = s.replace(/\\textbf\{([^}]*)\}/g, "$1");
  s = s.replace(/\\textit\{([^}]*)\}/g, "$1");
  s = s.replace(/\\mathrm\{([^}]*)\}/g, "$1");
  s = s.replace(/\\mathbf\{([^}]*)\}/g, "$1");
  s = s.replace(/\\mathcal\{([^}]*)\}/g, "$1");
  s = s.replace(/\\mathbb\{E\}/g, "𝔼");
  s = s.replace(/\\mathbb\{R\}/g, "ℝ");
  s = s.replace(/\\mathbb\{P\}/g, "ℙ");
  s = s.replace(/\\mathbb\{([^}]*)\}/g, "$1");
  s = s.replace(/\\operatorname\{([^}]*)\}/g, "$1");
  s = s.replace(/\\bar\{([^}]*)\}/g, "$1̄");
  s = s.replace(/\\hat\{([^}]*)\}/g, "$1̂");
  s = s.replace(/\\tilde\{([^}]*)\}/g, "$1̃");
  s = s.replace(/\\underline\{([^}]*)\}/g, "$1");
  s = s.replace(/\\overline\{([^}]*)\}/g, "$1");

  // Fractions: \frac{a}{b} -> (a)/(b)
  for (let pass = 0; pass < 4; pass++) {
    s = s.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, num, den) => {
      const cleanNum = num.trim();
      const cleanDen = den.trim();
      const wrapNum = cleanNum.includes(" ") || cleanNum.includes("+") || cleanNum.includes("-") ? `(${cleanNum})` : cleanNum;
      const wrapDen = cleanDen.includes(" ") || cleanDen.includes("+") || cleanDen.includes("-") ? `(${cleanDen})` : cleanDen;
      return `${wrapNum}/${wrapDen}`;
    });
  }

  // Square roots
  s = s.replace(/\\sqrt\{([^{}]+)\}/g, "√($1)");

  const replacements: Array<[RegExp, string]> = [
    [/\\alpha\b/g, "α"],
    [/\\beta\b/g, "β"],
    [/\\gamma\b/g, "γ"],
    [/\\delta\b/g, "δ"],
    [/\\Delta\b/g, "Δ"],
    [/\\epsilon\b|\\varepsilon\b/g, "ε"],
    [/\\theta\b/g, "θ"],
    [/\\lambda\b/g, "λ"],
    [/\\mu\b/g, "μ"],
    [/\\pi\b/g, "π"],
    [/\\Pi\b/g, "Π"],
    [/\\rho\b/g, "ρ"],
    [/\\sigma\b/g, "σ"],
    [/\\Sigma\b/g, "Σ"],
    [/\\tau\b/g, "τ"],
    [/\\phi\b|\\varphi\b/g, "φ"],
    [/\\omega\b/g, "ω"],
    [/\\Omega\b/g, "Ω"],
    [/\\infty\b/g, "∞"],
    [/\\sum\b/g, "∑"],
    [/\\prod\b/g, "∏"],
    [/\\int\b/g, "∫"],
    [/\\partial\b/g, "∂"],
    [/\\le\b|\\leq\b/g, "≤"],
    [/\\ge\b|\\geq\b/g, "≥"],
    [/\\neq\b|\\ne\b/g, "≠"],
    [/\\approx\b/g, "≈"],
    [/\\equiv\b/g, "≡"],
    [/\\times\b/g, "×"],
    [/\\cdot\b/g, "·"],
    [/\\pm\b/g, "±"],
    [/\\in\b/g, "∈"],
    [/\\notin\b/g, "∉"],
    [/\\subset\b/g, "⊂"],
    [/\\subseteq\b/g, "⊆"],
    [/\\forall\b/g, "∀"],
    [/\\exists\b/g, "∃"],
    [/\\Rightarrow\b|\\implies\b/g, "⇒"],
    [/\\Leftrightarrow\b|\\iff\b/g, "⇔"],
    [/\\to\b|\\rightarrow\b/g, "→"],
    [/\\leftarrow\b/g, "←"],
    [/\\mapsto\b/g, "↦"],
    [/\\max\b/g, "max"],
    [/\\min\b/g, "min"],
    [/\\arg\\max\b/g, "arg max"],
    [/\\argmax\b/g, "arg max"],
    [/\\ln\b/g, "ln"],
    [/\\log\b/g, "log"],
    [/\\exp\b/g, "exp"],
    [/\\Pr\b/g, "Pr"],
    [/\\ldots\b|\\dots\b|\\cdots\b/g, "…"],
    [/\\\{/g, "{"],
    [/\\\}/g, "}"],
    [/\\%/g, "%"],
    [/\\\\/g, "  |  "],
    [/&/g, " "],
  ];

  for (const [re, rep] of replacements) {
    s = s.replace(re, rep);
  }

  // Clean braces & simple super/subscripts
  s = s.replace(/\^\{?\*\}?/g, "*");
  s = s.replace(/\^\{2\}/g, "²").replace(/\^2\b/g, "²");
  s = s.replace(/\^\{3\}/g, "³").replace(/\^3\b/g, "³");
  s = s.replace(/_\{([^{}]+)\}/g, "_$1");
  s = s.replace(/\^\{([^{}]+)\}/g, "^$1");
  s = s.replace(/[{}]/g, "");
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

/**
 * Renders a LaTeX equation via KaTeX into an off-screen light-mode staging node
 * and captures it as a crisp 3x Retina transparent PNG data URL.
 */
async function renderLatexToPng(
  tex: string,
  displayMode: boolean,
  maxWidthPx = 860,
  fontSizePx = 22
): Promise<RenderedImageAsset | null> {
  const cacheKey = `${displayMode ? "D" : "I"}:${maxWidthPx}:${fontSizePx}:${tex}`;
  if (latexPngCache.has(cacheKey)) {
    return latexPngCache.get(cacheKey) ?? null;
  }

  if (typeof document === "undefined") return null;

  const fontEmbedCSS = await getKatexFontEmbedCss();

  const host = document.createElement("div");
  host.style.position = "fixed";
  host.style.left = "-99999px";
  host.style.top = "0";
  host.style.pointerEvents = "none";
  host.style.zIndex = "-1";
  host.style.background = "transparent";
  host.style.color = "#0F172A";
  host.style.padding = "6px 12px";
  host.style.display = "inline-block";
  host.style.maxWidth = `${maxWidthPx}px`;
  host.style.fontSize = `${fontSizePx}px`;
  host.style.lineHeight = "1.35";

  try {
    host.innerHTML = katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: "ignore",
    });

    // Eliminate KaTeX display top/bottom margin so bounding box is tight
    const displayEl = host.querySelector(".katex-display") as HTMLElement | null;
    if (displayEl) {
      displayEl.style.margin = "0";
      displayEl.style.overflow = "visible";
    }

    document.body.appendChild(host);
    // Allow layout pass
    await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));

    const rect = host.getBoundingClientRect();
    const widthPx = Math.max(24, Math.ceil(rect.width));
    const heightPx = Math.max(18, Math.ceil(rect.height));

    const { toPng } = await import("html-to-image");
    const dataUrl = await toPng(host, {
      pixelRatio: 3,
      width: widthPx,
      height: heightPx,
      cacheBust: false,
      fontEmbedCSS,
      style: {
        position: "static",
        left: "0",
        top: "0",
        margin: "0",
      },
    });

    const asset: RenderedImageAsset = { dataUrl, widthPx, heightPx };
    latexPngCache.set(cacheKey, asset);
    return asset;
  } catch {
    latexPngCache.set(cacheKey, null);
    return null;
  } finally {
    if (host.parentNode) {
      host.parentNode.removeChild(host);
    }
  }
}

/** Rasterizes a standalone inline-styled SVG string to a crisp 3x Retina PNG data URL */
async function rasterizeSvgToPng(
  svgMarkup: string,
  widthPx: number,
  heightPx: number
): Promise<RenderedImageAsset | null> {
  if (typeof document === "undefined") return null;
  const scale = 3;
  const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });

    const canvas = document.createElement("canvas");
    canvas.width = Math.round(widthPx * scale);
    canvas.height = Math.round(heightPx * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, widthPx, heightPx);
    return {
      dataUrl: canvas.toDataURL("image/png"),
      widthPx,
      heightPx,
    };
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Standalone inline-styled SVG generator for Beamer sequential Game Trees */
function buildGameTreeSvg(root: BeamerGameTreeDecision): { svg: string; w: number; h: number } {
  interface PosNode {
    x: number;
    y: number;
    node: BeamerGameTreeDecision | BeamerGameTreeTerminal;
    children: Array<{ branch: BeamerGameTreeBranch; child: PosNode; side: "left" | "right" }>;
  }

  const measure = (n: BeamerGameTreeDecision | BeamerGameTreeTerminal): { leaves: number; depth: number } => {
    if (n.kind === "terminal") return { leaves: 1, depth: 0 };
    const l = measure(n.branches[0].child);
    const r = measure(n.branches[1].child);
    return { leaves: l.leaves + r.leaves, depth: 1 + Math.max(l.depth, r.depth) };
  };

  const { leaves, depth } = measure(root);
  const isWide = leaves >= 5;
  const isDeep = depth >= 3;
  const width = isWide ? 680 : isDeep ? 540 : 480;
  const topPad = 46;
  const levelGap = isWide ? 74 : isDeep ? 72 : 78;
  const bottomPad = 42;
  const height = topPad + depth * levelGap + bottomPad;
  const padX = isWide ? 56 : isDeep ? 74 : 84;
  const usableW = width - padX * 2;
  const nodeR = isDeep ? 15 : 17;

  let leafIdx = 0;
  const layout = (n: BeamerGameTreeDecision | BeamerGameTreeTerminal, d: number): PosNode => {
    const y = topPad + d * levelGap;
    if (n.kind === "terminal") {
      const x = leaves <= 1 ? width / 2 : padX + (leafIdx / (leaves - 1)) * usableW;
      leafIdx += 1;
      return { x, y, node: n, children: [] };
    }
    const lc = layout(n.branches[0].child, d + 1);
    const rc = layout(n.branches[1].child, d + 1);
    return {
      x: (lc.x + rc.x) / 2,
      y,
      node: n,
      children: [
        { branch: n.branches[0], child: lc, side: "left" },
        { branch: n.branches[1], child: rc, side: "right" },
      ],
    };
  };

  const laidOut = layout(root, 0);
  const edgeLinesSvg: string[] = [];
  const nodeShapesSvg: string[] = [];
  const labelsSvg: string[] = [];

  const walk = (item: PosNode) => {
    for (const edge of item.children) {
      const isEq = edge.branch.highlight === "equilibrium";
      const dx = edge.child.x - item.x;
      const dy = edge.child.y - item.y;
      const dist = Math.hypot(dx, dy) || 1;
      const sx = item.x + (dx / dist) * nodeR;
      const sy = item.y + (dy / dist) * nodeR;
      const endOff = edge.child.node.kind === "decision" ? nodeR : 18;
      const ex = edge.child.x - (dx / dist) * endOff;
      const ey = edge.child.y - (dy / dist) * endOff;
      const mx = (sx + ex) / 2;
      const my = (sy + ey) / 2;
      const lx = edge.side === "left" ? mx - 10 : mx + 10;
      const anchor = edge.side === "left" ? "end" : "start";

      edgeLinesSvg.push(
        `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${
          isEq ? "#059669" : "#94A3B8"
        }" stroke-width="${isEq ? 3.2 : 1.8}" stroke-linecap="round" />`
      );
      labelsSvg.push(
        `<text x="${lx.toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="${anchor}" font-family="Calibri, Arial, sans-serif" font-size="13" font-weight="${
          isEq ? "700" : "500"
        }" fill="${isEq ? "#047857" : "#334155"}">${escapeXml(edge.branch.actionLabel)}</text>`
      );
      walk(edge.child);
    }

    if (item.node.kind === "decision") {
      const isP1 = item.node.player === "p1";
      const stroke = isP1 ? "#1D4ED8" : "#BE123C";
      const fill = isP1 ? "#EFF6FF" : "#FFF1F2";
      const labelAbove = item.y <= topPad + 2;

      nodeShapesSvg.push(
        `<circle cx="${item.x.toFixed(1)}" cy="${item.y.toFixed(1)}" r="${nodeR}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" />`
      );
      labelsSvg.push(
        `<text x="${item.x.toFixed(1)}" y="${(item.y + 4.5).toFixed(1)}" text-anchor="middle" font-family="Consolas, monospace" font-size="12.5" font-weight="700" fill="${stroke}">${escapeXml(
          item.node.symbol
        )}</text>`
      );
      if (item.node.label && item.node.label !== item.node.symbol) {
        labelsSvg.push(
          `<text x="${item.x.toFixed(1)}" y="${(labelAbove ? item.y - nodeR - 8 : item.y - nodeR - 6).toFixed(
            1
          )}" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="11.5" font-weight="600" fill="${stroke}">${escapeXml(
            item.node.label
          )}</text>`
        );
      }
    } else {
      const isEq = item.node.highlight === "equilibrium";
      const text = `(${item.node.p1}, ${item.node.p2})`;
      const boxW = Math.max(66, text.length * 8.4 + 14);
      const boxH = 26;

      nodeShapesSvg.push(
        `<rect x="${(item.x - boxW / 2).toFixed(1)}" y="${(item.y - boxH / 2).toFixed(1)}" width="${boxW.toFixed(
          1
        )}" height="${boxH}" rx="7" fill="${isEq ? "#ECFDF5" : "#FFFFFF"}" stroke="${
          isEq ? "#059669" : "#CBD5E1"
        }" stroke-width="${isEq ? 2.2 : 1.2}" />`
      );
      labelsSvg.push(
        `<text x="${item.x.toFixed(1)}" y="${(item.y + 4.5).toFixed(
          1
        )}" text-anchor="middle" font-family="Consolas, monospace" font-size="13" font-weight="700">` +
          `<tspan fill="#64748B">(</tspan>` +
          `<tspan fill="#1D4ED8">${escapeXml(item.node.p1)}</tspan>` +
          `<tspan fill="#64748B">, </tspan>` +
          `<tspan fill="#BE123C">${escapeXml(item.node.p2)}</tspan>` +
          `<tspan fill="#64748B">)</tspan>` +
          `</text>`
      );
    }
  };

  walk(laidOut);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="none" />
    ${edgeLinesSvg.join("\n")}
    ${nodeShapesSvg.join("\n")}
    ${labelsSvg.join("\n")}
  </svg>`;

  return { svg, w: width, h: height };
}

/** Standalone inline-styled SVG generator for Week 9 ZOPA diagram */
function buildZopaSvg(
  sellerLabel = "s (seller min)",
  buyerLabel = "b (buyer max)",
  zopaLabel = "ZOPA (gains from trade)"
): { svg: string; w: number; h: number } {
  const w = 560;
  const h = 152;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect x="148" y="48" width="264" height="32" rx="6" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6" />
    <line x1="42" y1="64" x2="518" y2="64" stroke="#475569" stroke-width="2" />
    <polygon points="518,59 528,64 518,69" fill="#475569" />
    <line x1="148" y1="42" x2="148" y2="86" stroke="#1D4ED8" stroke-width="2.5" />
    <line x1="412" y1="42" x2="412" y2="86" stroke="#BE123C" stroke-width="2.5" />
    <circle cx="280" cy="64" r="5.5" fill="#059669" />
    <text x="280" y="34" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#047857">${escapeXml(
      zopaLabel
    )}</text>
    <text x="280" y="102" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="700" fill="#0F172A">p (agreement)</text>
    <text x="148" y="122" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1D4ED8">${escapeXml(
      sellerLabel
    )}</text>
    <text x="412" y="122" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#BE123C">${escapeXml(
      buyerLabel
    )}</text>
    <text x="518" y="84" text-anchor="end" font-family="Calibri, Arial, sans-serif" font-size="11.5" fill="#64748B">Price</text>
  </svg>`;
  return { svg, w, h };
}

/** Standalone inline-styled SVG generator for Week 9 Nash Bargaining Solution diagram */
function buildNashBargainingSvg(): { svg: string; w: number; h: number } {
  const w = 560;
  const h = 325;
  const px = (x: number) => 64 + x * 52;
  const py = (y: number) => 282 - y * 42;
  const sampleCurve = (fn: (x: number) => number, x0: number, x1: number, steps: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      pts.push(`${i === 0 ? "M" : "L"} ${px(x).toFixed(1)} ${py(fn(x)).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  const frontierFn = (x: number) => 5.2 - 0.25 * Math.pow(x - 1.5, 2);
  const lowerFn = (x: number) => 1.2 + 3.0 / (x - 1.5);
  const tangentFn = (x: number) => 1.2 + 6.155 / (x - 1.5);
  const shadedPath = [
    `M ${px(1.5).toFixed(1)} ${py(1.2).toFixed(1)}`,
    `L ${px(1.5).toFixed(1)} ${py(5.2).toFixed(1)}`,
    ...Array.from({ length: 40 }, (_, i) => {
      const x = 1.5 + (4.0 * (i + 1)) / 40;
      return `L ${px(x).toFixed(1)} ${py(frontierFn(x)).toFixed(1)}`;
    }),
    `L ${px(5.5).toFixed(1)} ${py(1.2).toFixed(1)}`,
    "Z",
  ].join(" ");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155" />
      </marker>
    </defs>
    <path d="${shadedPath}" fill="#E2E8F0" fill-opacity="0.7" />
    <line x1="${px(0)}" y1="${py(0)}" x2="${px(8.0)}" y2="${py(0)}" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)" />
    <line x1="${px(0)}" y1="${py(0)}" x2="${px(0)}" y2="${py(5.9)}" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)" />
    <line x1="${px(1.5)}" y1="${py(0)}" x2="${px(1.5)}" y2="${py(5.5)}" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 4" />
    <line x1="${px(0)}" y1="${py(1.2)}" x2="${px(6.2)}" y2="${py(1.2)}" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 4" />
    <path d="${sampleCurve(frontierFn, 0.8, 5.8, 50)}" fill="none" stroke="#1E40AF" stroke-width="3" stroke-linecap="round" />
    <path d="${sampleCurve(lowerFn, 2.25, 5.3, 40)}" fill="none" stroke="#10B981" stroke-opacity="0.7" stroke-width="1.8" stroke-dasharray="5 4" />
    <path d="${sampleCurve(tangentFn, 2.62, 5.8, 45)}" fill="none" stroke="#059669" stroke-width="2.6" stroke-linecap="round" />
    <circle cx="${px(1.5)}" cy="${py(1.2)}" r="4.2" fill="#0F172A" />
    <circle cx="${px(3.81)}" cy="${py(3.87)}" r="5" fill="#059669" />
    <text x="${px(8.18)}" y="${py(0) + 4}" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="700" fill="#1E293B">x₁</text>
    <text x="${px(0)}" y="${py(6.1)}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="700" fill="#1E293B">x₂</text>
    <text x="${px(1.5)}" y="${py(0) + 18}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="12.5" fill="#1E293B">d₁</text>
    <text x="${px(0) - 10}" y="${py(1.2) + 4}" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-size="12.5" fill="#1E293B">d₂</text>
    <text x="${px(5.58)}" y="${py(1.68)}" font-family="Calibri, Arial, sans-serif" font-size="12" font-weight="700" fill="#1E40AF">efficient frontier</text>
    <text x="${px(5.88)}" y="${py(2.7)}" font-family="Calibri, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#047857">(x₁ − d₁)(x₂ − d₂) = c*</text>
    <text x="${px(1.68)}" y="${py(0.8)}" text-anchor="start" font-family="Calibri, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#1E293B">d = (d₁, d₂)</text>
    <text x="${px(3.96)}" y="${py(4.02)}" font-family="Calibri, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#047857">Nash solution</text>
  </svg>`;
  return { svg, w, h };
}

/** Formats native PowerPoint speaker notes from a slide's SpeakerNotesPayload */
function buildSpeakerNotesText(slide: PresentationSlide): string {
  const lines: string[] = [];
  lines.push(`${slide.sectionTag} — ${slide.title}`);
  lines.push(`Suggested Pacing: ~${slide.speakerNotes.suggestedMinutes} min`);
  lines.push("");
  if (slide.speakerNotes.talkingPoints.length > 0) {
    lines.push("Talking Points:");
    slide.speakerNotes.talkingPoints.forEach((pt, idx) => {
      lines.push(`  ${idx + 1}. ${pt}`);
    });
  }
  if (slide.speakerNotes.bilingualCue) {
    lines.push("");
    lines.push(`Bilingual Anchor: ${slide.speakerNotes.bilingualCue}`);
  }
  if (slide.speakerNotes.pitfallAlert) {
    lines.push("");
    lines.push(`Classroom Alert: ${slide.speakerNotes.pitfallAlert}`);
  }
  return lines.join("\n");
}

/** Adds standard executive academic header & footer chrome to a content slide */
function addSlideChrome(
  slide: PptxGenJS.Slide,
  sectionTag: string,
  title: string,
  footerLeft: string,
  footerRight: string
) {
  // Subtle top institutional accent strip
  slide.addShape("rect", {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: 0.06,
    fill: { color: PALETTE.NAVY },
    line: { color: PALETTE.NAVY, pt: 0 },
  });

  // Section Tag Eyebrow
  slide.addText(sectionTag, {
    x: MARGIN_X,
    y: 0.24,
    w: CONTENT_W,
    h: 0.24,
    fontFace: FONTS.SANS,
    fontSize: 10.5,
    bold: true,
    color: PALETTE.BLUE,
    margin: 0,
  });

  // Slide Title (Serif)
  const titleFontSize = title.length > 68 ? 19 : title.length > 52 ? 21.5 : 24;
  slide.addText(title, {
    x: MARGIN_X,
    y: 0.48,
    w: CONTENT_W,
    h: 0.62,
    fontFace: FONTS.SERIF,
    fontSize: titleFontSize,
    bold: true,
    color: PALETTE.INK,
    valign: "middle",
    margin: 0,
  });

  // Crisp Header Divider Rule
  slide.addShape("line", {
    x: MARGIN_X,
    y: 1.18,
    w: CONTENT_W,
    h: 0,
    line: { color: PALETTE.SOFT_BORDER, pt: 1.2 },
  });

  // Footer Divider & Metadata
  slide.addShape("line", {
    x: MARGIN_X,
    y: 6.96,
    w: CONTENT_W,
    h: 0,
    line: { color: PALETTE.SOFT_BORDER, pt: 0.8 },
  });

  slide.addText(footerLeft, {
    x: MARGIN_X,
    y: 7.02,
    w: CONTENT_W * 0.72,
    h: 0.3,
    fontFace: FONTS.SANS,
    fontSize: 9,
    color: PALETTE.MUTED,
    margin: 0,
  });

  slide.addText(footerRight, {
    x: MARGIN_X + CONTENT_W * 0.72,
    y: 7.02,
    w: CONTENT_W * 0.28,
    h: 0.3,
    fontFace: FONTS.MONO,
    fontSize: 9,
    color: PALETTE.MUTED,
    align: "right",
    margin: 0,
  });
}

/** Estimates wrapped line count for a string at given width (inches) and font size (pt) */
function estimateLines(text: string, widthIn: number, fontSizePt: number): number {
  if (!text) return 0;
  const avgCharIn = (fontSizePt * 0.52) / 72;
  const charsPerLine = Math.max(12, Math.floor(widthIn / avgCharIn));
  return Math.max(1, Math.ceil(text.length / charsPerLine));
}

function listItemPlainText(item: string | BeamerListItem): string {
  if (typeof item === "string") return item;
  let s = "";
  if (item.lead) s += `${item.lead} `;
  s += item.text;
  if (item.accent) s += `${item.accent.value}${item.accent.after ?? ""}`;
  if (item.payoffPair) s += `(${item.payoffPair.row}, ${item.payoffPair.col})${item.payoffPair.after ?? ""}`;
  if (item.math) s += ` ${latexToReadableUnicode(item.math)}`;
  return s;
}

/** Converts a list of BeamerListItems into PptxGenJS rich text runs preserving dual-coded colors */
function buildListItemTextRuns(
  items: Array<string | BeamerListItem>,
  ordered: boolean,
  fontSize: number
): PptxGenJS.TextProps[] {
  const runs: PptxGenJS.TextProps[] = [];
  items.forEach((item, idx) => {
    const prefix = ordered ? `${idx + 1}. ` : "• ";
    const isLast = idx === items.length - 1;

    if (typeof item === "string") {
      runs.push({
        text: `${prefix}${item}`,
        options: {
          fontFace: FONTS.SANS,
          fontSize,
          color: PALETTE.BODY,
          breakLine: !isLast,
          paraSpaceAfter: 4,
        },
      });
      return;
    }

    runs.push({
      text: prefix,
      options: {
        fontFace: FONTS.SANS,
        fontSize,
        bold: true,
        color: PALETTE.BLUE,
      },
    });

    if (item.lead) {
      runs.push({
        text: `${item.lead} `,
        options: {
          fontFace: FONTS.SANS,
          fontSize,
          bold: true,
          color: PALETTE.INK,
        },
      });
    }

    if (item.text) {
      runs.push({
        text: item.text,
        options: {
          fontFace: FONTS.SANS,
          fontSize,
          color: PALETTE.BODY,
        },
      });
    }

    if (item.accent) {
      const color =
        item.accent.role === "row"
          ? PALETTE.BLUE
          : item.accent.role === "col"
            ? PALETTE.ROSE
            : PALETTE.INK;
      runs.push({
        text: item.accent.value,
        options: {
          fontFace: FONTS.SANS,
          fontSize,
          bold: true,
          color,
        },
      });
      if (item.accent.after) {
        runs.push({
          text: item.accent.after,
          options: {
            fontFace: FONTS.SANS,
            fontSize,
            color: PALETTE.BODY,
          },
        });
      }
    }

    if (item.payoffPair) {
      runs.push(
        {
          text: "(",
          options: { fontFace: FONTS.MONO, fontSize: fontSize - 0.5, color: PALETTE.MUTED },
        },
        {
          text: item.payoffPair.row,
          options: { fontFace: FONTS.MONO, fontSize: fontSize - 0.5, bold: true, color: PALETTE.BLUE },
        },
        {
          text: ", ",
          options: { fontFace: FONTS.MONO, fontSize: fontSize - 0.5, color: PALETTE.MUTED },
        },
        {
          text: item.payoffPair.col,
          options: { fontFace: FONTS.MONO, fontSize: fontSize - 0.5, bold: true, color: PALETTE.ROSE },
        },
        {
          text: ")",
          options: { fontFace: FONTS.MONO, fontSize: fontSize - 0.5, color: PALETTE.MUTED },
        }
      );
      if (item.payoffPair.after) {
        runs.push({
          text: item.payoffPair.after,
          options: { fontFace: FONTS.SANS, fontSize, color: PALETTE.BODY },
        });
      }
    }

    if (item.math) {
      runs.push({
        text: `  ${latexToReadableUnicode(item.math)}`,
        options: {
          fontFace: FONTS.SERIF,
          italic: true,
          fontSize: fontSize - 0.5,
          color: PALETTE.INK,
        },
      });
    }

    if (!isLast) {
      runs.push({
        text: "\n",
        options: { fontSize, paraSpaceAfter: 4 },
      });
    }
  });
  return runs;
}

/** Estimates natural height (in inches) of a BeamerContentBlock at a given column width */
function estimateBlockHeight(block: BeamerContentBlock, w: number, scale = 1): number {
  const bodyFont = Math.max(10.5, 13 * scale);
  const lineH = (bodyFont * 1.42) / 72;

  switch (block.kind) {
    case "beamer-title":
    case "separator":
      return CONTENT_H;

    case "columns": {
      const colCount = block.middle ? 3 : 2;
      const gap = colCount === 3 ? 0.24 : 0.34;
      const colW = (w - gap * (colCount - 1)) / colCount;
      const sumCol = (blocks: BeamerContentBlock[]) =>
        blocks.reduce((acc, b) => acc + estimateBlockHeight(b, colW, scale) + 0.14 * scale, 0);
      const hLeft = sumCol(block.left);
      const hMid = block.middle ? sumCol(block.middle) : 0;
      const hRight = sumCol(block.right);
      return Math.max(hLeft, hMid, hRight, 1.4);
    }

    case "block": {
      let h = 0.34 * scale; // top & bottom card padding
      if (block.title) h += 0.42 * scale;
      const innerW = Math.max(1.5, w - 0.36);
      for (const p of block.paragraphs ?? []) {
        h += estimateLines(p, innerW, bodyFont) * lineH + 0.08 * scale;
      }
      if (block.mathLines && block.mathLines.length > 0) {
        h += block.mathLines.length * (0.58 * scale);
      }
      if (block.list && block.list.items.length > 0) {
        for (const item of block.list.items) {
          h += estimateLines(listItemPlainText(item), innerW - 0.2, bodyFont) * lineH + 0.06 * scale;
        }
      }
      if (block.example) {
        h += estimateLines(block.example, innerW, bodyFont - 1) * lineH + 0.12 * scale;
      }
      if (block.callout) {
        h += estimateLines(block.callout, innerW, bodyFont - 0.5) * lineH + 0.22 * scale;
      }
      return Math.max(0.85, h);
    }

    case "matrix": {
      const rows = block.rowHeaders.length + 1;
      const rowH = (block.compact ? 0.44 : 0.54) * scale;
      let h = rows * rowH + 0.12;
      if (block.legend) h += 0.28;
      if (block.caption) h += 0.26;
      return h;
    }

    case "game-tree":
      return (block.compact ? 2.65 : 3.35) * scale + (block.legend ? 0.26 : 0) + (block.caption ? 0.26 : 0);

    case "zopa-diagram":
      return 1.95 * scale + (block.caption ? 0.26 : 0);

    case "nash-bargaining-diagram":
      return 3.45 * scale + (block.caption ? 0.26 : 0);

    case "tikz-diagram":
      return (block.compact ? 2.3 : 3.05) * scale + (block.caption ? 0.26 : 0);

    case "list": {
      let h = block.heading ? 0.36 * scale : 0.05;
      for (const item of block.items) {
        h += estimateLines(listItemPlainText(item), w - 0.22, bodyFont) * lineH + 0.08 * scale;
      }
      return h;
    }

    case "table": {
      const headerH = 0.42 * scale;
      const rowH = Math.max(0.36, Math.min(0.56, 0.42 * scale));
      return headerH + block.rows.length * rowH + 0.12;
    }

    case "math":
      return 0.88 * scale + (block.caption ? 0.28 : 0);

    case "callout-line": {
      const titleFs = block.size === "xl" ? 18 * scale : 15.5 * scale;
      const lines = estimateLines(block.text, w - 0.5, titleFs);
      let h = 0.28 + lines * ((titleFs * 1.35) / 72);
      if (block.subtext) {
        h += estimateLines(block.subtext, w - 0.5, bodyFont - 1) * lineH + 0.1;
      }
      return h;
    }

    case "footnote":
      return 0.34;
  }
}

/** Places a rendered PNG image centered inside a bounding box preserving exact aspect ratio */
function addFittedImage(
  slide: PptxGenJS.Slide,
  asset: RenderedImageAsset,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number,
  align: "center" | "left" = "center"
) {
  // Natural size in inches at ~115 effective px/in so equations aren't blown up huge
  const naturalW = asset.widthPx / 108;
  const naturalH = asset.heightPx / 108;
  const scale = Math.min(1, boxW / naturalW, boxH / naturalH);
  const drawW = naturalW * scale;
  const drawH = naturalH * scale;
  const drawX = align === "center" ? boxX + (boxW - drawW) / 2 : boxX;
  const drawY = boxY + (boxH - drawH) / 2;

  slide.addImage({
    data: asset.dataUrl,
    x: drawX,
    y: drawY,
    w: drawW,
    h: drawH,
  });
}

/** Recursively renders a single BeamerContentBlock into native PowerPoint elements + high-DPI KaTeX/SVG assets */
async function renderBeamerBlockToPptx(
  slide: PptxGenJS.Slide,
  block: BeamerContentBlock,
  x: number,
  y: number,
  w: number,
  h: number,
  scale: number
): Promise<void> {
  const bodyFont = Math.max(10, Math.round(12.5 * scale * 2) / 2);
  const lineH = (bodyFont * 1.4) / 72;

  switch (block.kind) {
    case "columns": {
      const cols = block.middle
        ? [block.left, block.middle, block.right]
        : [block.left, block.right];
      const gap = cols.length === 3 ? 0.24 : 0.34;
      const colW = (w - gap * (cols.length - 1)) / cols.length;

      for (let c = 0; c < cols.length; c++) {
        const colX = x + c * (colW + gap);
        await renderBlockStackToPptx(slide, cols[c], colX, y, colW, h, scale);
      }
      return;
    }

    case "block": {
      const isAlert = block.tone === "alert";
      const bg = isAlert ? PALETTE.AMBER_BG : PALETTE.CARD_BG;
      const border = isAlert ? PALETTE.AMBER_BORDER : PALETTE.SOFT_BORDER;
      const titleColor = isAlert ? PALETTE.AMBER_DARK : PALETTE.NAVY;

      // Outer rounded card
      slide.addShape("roundRect", {
        x,
        y,
        w,
        h,
        rectRadius: 0.08,
        fill: { color: bg },
        line: { color: border, pt: 1 },
      });

      // Subtle left accent stripe on alert cards
      if (isAlert) {
        slide.addShape("rect", {
          x,
          y: y + 0.06,
          w: 0.06,
          h: Math.max(0.2, h - 0.12),
          fill: { color: PALETTE.AMBER },
          line: { color: PALETTE.AMBER, pt: 0 },
        });
      }

      const padX = isAlert ? 0.2 : 0.16;
      const innerX = x + padX;
      const innerW = Math.max(1.2, w - padX - 0.16);
      let curY = y + 0.13;
      const maxY = y + h - 0.1;

      if (block.title) {
        const titleH = Math.min(0.38, maxY - curY);
        slide.addText(block.title, {
          x: innerX,
          y: curY,
          w: innerW,
          h: titleH,
          fontFace: FONTS.SERIF,
          fontSize: Math.max(11.5, Math.round(14 * scale * 2) / 2),
          bold: true,
          color: titleColor,
          margin: 0,
          valign: "middle",
        });
        curY += titleH + 0.04;
        slide.addShape("line", {
          x: innerX,
          y: curY,
          w: innerW,
          h: 0,
          line: { color: border, pt: 0.75 },
        });
        curY += 0.08;
      }

      const paragraphs = block.paragraphs ?? [];
      const mathLines = block.mathLines ?? [];
      const interleave = mathLines.length > 0 && paragraphs.length === mathLines.length + 1;

      const renderParagraph = (p: string) => {
        if (curY >= maxY - 0.12) return;
        const lines = estimateLines(p, innerW, bodyFont);
        const pH = Math.min(maxY - curY, Math.max(0.24, lines * lineH + 0.05));
        slide.addText(p, {
          x: innerX,
          y: curY,
          w: innerW,
          h: pH,
          fontFace: FONTS.SANS,
          fontSize: bodyFont,
          color: PALETTE.BODY,
          margin: 0,
          valign: "top",
        });
        curY += pH + 0.05;
      };

      const renderMathLine = async (tex: string) => {
        if (curY >= maxY - 0.2) return;
        const eqBoxH = Math.min(0.62 * scale, maxY - curY);
        const png = await renderLatexToPng(tex, true, Math.round(innerW * 102), 20);
        if (png) {
          addFittedImage(slide, png, innerX, curY, innerW, eqBoxH, "center");
        } else {
          slide.addText(latexToReadableUnicode(tex), {
            x: innerX,
            y: curY,
            w: innerW,
            h: eqBoxH,
            fontFace: FONTS.SERIF,
            italic: true,
            fontSize: bodyFont,
            color: PALETTE.INK,
            align: "center",
            valign: "middle",
            margin: 0,
          });
        }
        curY += eqBoxH + 0.06;
      };

      if (interleave) {
        for (let i = 0; i < paragraphs.length; i++) {
          renderParagraph(paragraphs[i]);
          if (i < mathLines.length) {
            await renderMathLine(mathLines[i]);
          }
        }
      } else {
        if (block.mathPosition === "before") {
          for (const m of mathLines) await renderMathLine(m);
        }
        for (const p of paragraphs) renderParagraph(p);
        if (block.mathPosition !== "before") {
          for (const m of mathLines) await renderMathLine(m);
        }
      }

      if (block.list && block.list.items.length > 0 && curY < maxY - 0.15) {
        const reserveBottom = (block.example ? 0.34 : 0) + (block.callout ? 0.42 : 0);
        const availH = Math.max(0.3, maxY - curY - reserveBottom);
        const listRuns = buildListItemTextRuns(block.list.items, Boolean(block.list.ordered), bodyFont);
        slide.addText(listRuns, {
          x: innerX,
          y: curY,
          w: innerW,
          h: availH,
          margin: 0,
          valign: "top",
        });
        const estListH = block.list.items.reduce(
          (sum, it) => sum + estimateLines(listItemPlainText(it), innerW - 0.18, bodyFont) * lineH + 0.05,
          0
        );
        curY += Math.min(availH, estListH) + 0.06;
      }

      if (block.example && curY < maxY - 0.15) {
        const exH = Math.min(maxY - curY, Math.max(0.24, estimateLines(block.example, innerW, bodyFont - 1) * lineH + 0.06));
        slide.addText(block.example, {
          x: innerX,
          y: curY,
          w: innerW,
          h: exH,
          fontFace: FONTS.SANS,
          italic: true,
          fontSize: Math.max(9.5, bodyFont - 1),
          color: PALETTE.MUTED,
          margin: 0,
          valign: "top",
        });
        curY += exH + 0.05;
      }

      if (block.callout && curY < maxY - 0.12) {
        const cH = Math.max(0.24, maxY - curY);
        slide.addText(block.callout, {
          x: innerX,
          y: curY,
          w: innerW,
          h: cH,
          fontFace: FONTS.SANS,
          bold: true,
          fontSize: Math.max(10, bodyFont - 0.5),
          color: isAlert ? PALETTE.AMBER_DARK : PALETTE.BLUE,
          margin: 0,
          valign: "bottom",
        });
      }
      return;
    }

    case "matrix": {
      const colCount = block.colHeaders.length + 1;
      const rowCount = block.rowHeaders.length + 1;
      const firstColW = Math.min(2.2, w * 0.28);
      const cellW = (w - firstColW) / Math.max(1, block.colHeaders.length);
      const colW = [firstColW, ...Array(block.colHeaders.length).fill(cellW)];
      const legendReserve = (block.legend ? 0.26 : 0) + (block.caption ? 0.24 : 0);
      const tableH = Math.max(1.1, h - legendReserve - 0.08);
      const rowH = Math.min(0.66, tableH / rowCount);
      const cellFont = Math.max(10.5, Math.round((block.compact ? 11.5 : 13) * scale * 2) / 2);

      const tableRows: PptxGenJS.TableRow[] = [];

      // Header row
      const headerRow: PptxGenJS.TableCell[] = [
        {
          text: block.cornerLabel || "",
          options: {
            fill: { color: PALETTE.HEADER_BG },
            color: PALETTE.MUTED,
            fontFace: FONTS.SANS,
            fontSize: Math.max(9.5, cellFont - 1.5),
            bold: true,
            align: "center",
            valign: "middle",
          },
        },
      ];

      block.colHeaders.forEach((colLabel, j) => {
        const eliminated = block.eliminatedColAtStep?.[j] !== undefined;
        const colRuns: PptxGenJS.TextProps[] = [
          {
            text: colLabel,
            options: {
              color: eliminated ? PALETTE.FAINT : PALETTE.ROSE,
              fontFace: FONTS.SANS,
              fontSize: Math.max(10, cellFont - 1),
              bold: true,
              strike: eliminated,
            },
          },
        ];
        headerRow.push({
          text: colRuns,
          options: {
            fill: { color: eliminated ? "F1F5F9" : PALETTE.ROSE_BG },
            align: "center",
            valign: "middle",
          },
        });
      });
      tableRows.push(headerRow);

      // Body rows
      block.rowHeaders.forEach((rowLabel, i) => {
        const rowElim = block.eliminatedRowAtStep?.[i] !== undefined;
        const rowRuns: PptxGenJS.TextProps[] = [
          {
            text: rowLabel,
            options: {
              color: rowElim ? PALETTE.FAINT : PALETTE.BLUE,
              fontFace: FONTS.SANS,
              fontSize: Math.max(10, cellFont - 1),
              bold: true,
              strike: rowElim,
            },
          },
        ];
        const rowCells: PptxGenJS.TableCell[] = [
          {
            text: rowRuns,
            options: {
              fill: { color: rowElim ? "F1F5F9" : PALETTE.BLUE_BG },
              align: "center",
              valign: "middle",
            },
          },
        ];

        block.cells[i]?.forEach((cell: BeamerMatrixCell, j) => {
          const colElim = block.eliminatedColAtStep?.[j] !== undefined;
          const isElim = rowElim || colElim;
          const isEq = !isElim && cell.highlight === "equilibrium";
          const isMutual = !isElim && cell.highlight === "mutual";

          const cellBg = isElim
            ? "F8FAFC"
            : isEq
              ? PALETTE.EMERALD_BG
              : isMutual
                ? PALETTE.BLUE_BG
                : PALETTE.WHITE;

          const cellRuns: PptxGenJS.TextProps[] = [
            {
              text: "(",
              options: { fontFace: FONTS.MONO, fontSize: cellFont, color: isElim ? PALETTE.FAINT : PALETTE.MUTED },
            },
            {
              text: cell.row,
              options: {
                fontFace: FONTS.MONO,
                fontSize: cellFont,
                bold: !isElim && Boolean(cell.rowBestResponse),
                underline: !isElim && Boolean(cell.rowBestResponse) ? { style: "sng" } : undefined,
                strike: isElim,
                color: isElim ? PALETTE.FAINT : PALETTE.BLUE,
              },
            },
            {
              text: ", ",
              options: { fontFace: FONTS.MONO, fontSize: cellFont, color: isElim ? PALETTE.FAINT : PALETTE.MUTED },
            },
            {
              text: cell.col,
              options: {
                fontFace: FONTS.MONO,
                fontSize: cellFont,
                bold: !isElim && Boolean(cell.colBestResponse),
                underline: !isElim && Boolean(cell.colBestResponse) ? { style: "sng" } : undefined,
                strike: isElim,
                color: isElim ? PALETTE.FAINT : PALETTE.ROSE,
              },
            },
            {
              text: ")",
              options: { fontFace: FONTS.MONO, fontSize: cellFont, color: isElim ? PALETTE.FAINT : PALETTE.MUTED },
            },
          ];

          rowCells.push({
            text: cellRuns,
            options: {
              fill: { color: cellBg },
              align: "center",
              valign: "middle",
              border: isEq
                ? { type: "solid", color: PALETTE.EMERALD_BORDER, pt: 1.8 }
                : isMutual
                  ? { type: "solid", color: PALETTE.BLUE, pt: 1.4 }
                  : { type: "solid", color: PALETTE.BORDER, pt: 0.75 },
            },
          });
        });

        tableRows.push(rowCells);
      });

      slide.addTable(tableRows, {
        x,
        y,
        w,
        colW,
        rowH,
        border: { type: "solid", color: PALETTE.BORDER, pt: 0.75 },
        margin: [0.04, 0.06, 0.04, 0.06],
      });

      let metaY = y + rowCount * rowH + 0.08;
      if (block.legend) {
        slide.addText(
          [
            { text: "Row: ", options: { fontFace: FONTS.SANS, fontSize: 9.5, bold: true, color: PALETTE.BLUE } },
            { text: `${block.legend.rowLegend}   ·   `, options: { fontFace: FONTS.SANS, fontSize: 9.5, color: PALETTE.BODY } },
            { text: "Column: ", options: { fontFace: FONTS.SANS, fontSize: 9.5, bold: true, color: PALETTE.ROSE } },
            { text: block.legend.colLegend, options: { fontFace: FONTS.SANS, fontSize: 9.5, color: PALETTE.BODY } },
          ],
          { x, y: metaY, w, h: 0.24, align: "center", margin: 0 }
        );
        metaY += 0.24;
      }
      if (block.caption) {
        slide.addText(block.caption, {
          x,
          y: metaY,
          w,
          h: 0.24,
          fontFace: FONTS.SANS,
          italic: true,
          fontSize: 9.5,
          color: PALETTE.MUTED,
          align: "center",
          margin: 0,
        });
      }
      return;
    }

    case "game-tree": {
      const { svg, w: sw, h: sh } = buildGameTreeSvg(block.root);
      const png = await rasterizeSvgToPng(svg, sw, sh);
      const metaReserve = (block.legend ? 0.26 : 0) + (block.caption ? 0.24 : 0);
      const imgH = Math.max(1.2, h - metaReserve - 0.04);

      if (png) {
        addFittedImage(slide, png, x, y, w, imgH, "center");
      }

      let metaY = y + imgH + 0.04;
      if (block.legend) {
        slide.addText(
          [
            { text: "Player 1: ", options: { fontFace: FONTS.SANS, fontSize: 9.5, bold: true, color: PALETTE.BLUE } },
            { text: `${block.legend.p1Legend}   ·   `, options: { fontFace: FONTS.SANS, fontSize: 9.5, color: PALETTE.BODY } },
            { text: "Player 2: ", options: { fontFace: FONTS.SANS, fontSize: 9.5, bold: true, color: PALETTE.ROSE } },
            { text: block.legend.p2Legend, options: { fontFace: FONTS.SANS, fontSize: 9.5, color: PALETTE.BODY } },
          ],
          { x, y: metaY, w, h: 0.24, align: "center", margin: 0 }
        );
        metaY += 0.24;
      }
      if (block.caption) {
        slide.addText(block.caption, {
          x,
          y: metaY,
          w,
          h: 0.24,
          fontFace: FONTS.SANS,
          italic: true,
          fontSize: 9.5,
          color: PALETTE.MUTED,
          align: "center",
          margin: 0,
        });
      }
      return;
    }

    case "zopa-diagram": {
      const { svg, w: sw, h: sh } = buildZopaSvg(block.sellerLabel, block.buyerLabel, block.zopaLabel);
      const png = await rasterizeSvgToPng(svg, sw, sh);
      const imgH = Math.max(1.1, h - (block.caption ? 0.28 : 0));
      if (png) addFittedImage(slide, png, x, y, w, imgH, "center");
      if (block.caption) {
        slide.addText(block.caption, {
          x,
          y: y + imgH + 0.04,
          w,
          h: 0.24,
          fontFace: FONTS.SANS,
          italic: true,
          fontSize: 9.5,
          color: PALETTE.MUTED,
          align: "center",
          margin: 0,
        });
      }
      return;
    }

    case "nash-bargaining-diagram": {
      const { svg, w: sw, h: sh } = buildNashBargainingSvg();
      const png = await rasterizeSvgToPng(svg, sw, sh);
      const imgH = Math.max(1.5, h - (block.caption ? 0.28 : 0));
      if (png) addFittedImage(slide, png, x, y, w, imgH, "center");
      if (block.caption) {
        slide.addText(block.caption, {
          x,
          y: y + imgH + 0.04,
          w,
          h: 0.24,
          fontFace: FONTS.SANS,
          italic: true,
          fontSize: 9.5,
          color: PALETTE.MUTED,
          align: "center",
          margin: 0,
        });
      }
      return;
    }

    case "tikz-diagram": {
      const { svg, w: sw, h: sh } = buildTikzDiagramSvg(block.diagramId);
      const png = await rasterizeSvgToPng(svg, sw, sh);
      const imgH = Math.max(1.3, h - (block.caption ? 0.28 : 0));
      if (png) addFittedImage(slide, png, x, y, w, imgH, "center");
      if (block.caption) {
        slide.addText(block.caption, {
          x,
          y: y + imgH + 0.04,
          w,
          h: 0.24,
          fontFace: FONTS.SANS,
          italic: true,
          fontSize: 9.5,
          color: PALETTE.MUTED,
          align: "center",
          margin: 0,
        });
      }
      return;
    }

    case "list": {
      let curY = y;
      if (block.heading) {
        slide.addText(block.heading, {
          x,
          y: curY,
          w,
          h: 0.32,
          fontFace: FONTS.SERIF,
          fontSize: Math.max(11.5, bodyFont + 1),
          bold: true,
          color: PALETTE.INK,
          margin: 0,
        });
        curY += 0.34;
      }
      const runs = buildListItemTextRuns(block.items, Boolean(block.ordered), bodyFont);
      slide.addText(runs, {
        x,
        y: curY,
        w,
        h: Math.max(0.3, h - (curY - y)),
        margin: 0,
        valign: "top",
      });
      return;
    }

    case "table": {
      const colCount = Math.max(1, block.headers.length);
      const cellFont = Math.max(9.5, Math.round(11 * scale * 2) / 2);
      const rowH = Math.min(0.52, Math.max(0.3, h / (block.rows.length + 1)));

      const rows: PptxGenJS.TableRow[] = [
        block.headers.map((head, j): PptxGenJS.TableCell => ({
          text: head,
          options: {
            fill: { color: PALETTE.TABLE_HEAD },
            color: PALETTE.WHITE,
            fontFace: FONTS.SANS,
            fontSize: cellFont,
            bold: true,
            align: block.numericLastCol && j === colCount - 1 ? "right" : "left",
            valign: "middle",
          },
        })),
        ...block.rows.map((r, rIdx): PptxGenJS.TableRow =>
          r.map((val, j): PptxGenJS.TableCell => ({
            text: val,
            options: {
              fill: { color: rIdx % 2 === 1 ? PALETTE.CARD_BG : PALETTE.WHITE },
              color: j === 0 ? PALETTE.INK : PALETTE.BODY,
              fontFace: block.numericLastCol && j === colCount - 1 ? FONTS.MONO : FONTS.SANS,
              fontSize: cellFont,
              bold: j === 0,
              align: block.numericLastCol && j === colCount - 1 ? "right" : "left",
              valign: "middle",
            },
          }))
        ),
      ];

      slide.addTable(rows, {
        x,
        y,
        w,
        rowH,
        border: { type: "solid", color: PALETTE.SOFT_BORDER, pt: 0.75 },
        margin: [0.05, 0.08, 0.05, 0.08],
      });
      return;
    }

    case "math": {
      const captionH = block.caption ? 0.26 : 0;
      const boxH = Math.max(0.56, h - captionH);

      slide.addShape("roundRect", {
        x,
        y,
        w,
        h: boxH,
        rectRadius: 0.08,
        fill: { color: PALETTE.CARD_BG },
        line: { color: PALETTE.SOFT_BORDER, pt: 0.9 },
      });

      const png = await renderLatexToPng(block.tex, true, Math.round((w - 0.3) * 105), 22);
      if (png) {
        addFittedImage(slide, png, x + 0.14, y + 0.06, w - 0.28, boxH - 0.12, "center");
      } else {
        slide.addText(latexToReadableUnicode(block.tex), {
          x: x + 0.14,
          y,
          w: w - 0.28,
          h: boxH,
          fontFace: FONTS.SERIF,
          italic: true,
          fontSize: Math.max(12, bodyFont + 1),
          color: PALETTE.INK,
          align: "center",
          valign: "middle",
          margin: 0,
        });
      }

      if (block.caption) {
        slide.addText(block.caption, {
          x,
          y: y + boxH + 0.03,
          w,
          h: 0.23,
          fontFace: FONTS.SANS,
          italic: true,
          fontSize: 9.5,
          color: PALETTE.MUTED,
          align: "center",
          margin: 0,
        });
      }
      return;
    }

    case "callout-line": {
      slide.addShape("roundRect", {
        x,
        y,
        w,
        h,
        rectRadius: 0.08,
        fill: { color: PALETTE.BLUE_BG },
        line: { color: PALETTE.BLUE_BORDER, pt: 1 },
      });
      slide.addShape("rect", {
        x,
        y: y + 0.05,
        w: 0.07,
        h: Math.max(0.2, h - 0.1),
        fill: { color: PALETTE.BLUE },
        line: { color: PALETTE.BLUE, pt: 0 },
      });

      const titleFs = Math.max(12, Math.round((block.size === "xl" ? 17 : 14.5) * scale * 2) / 2);
      const runs: PptxGenJS.TextProps[] = [
        {
          text: block.text,
          options: {
            fontFace: FONTS.SERIF,
            fontSize: titleFs,
            bold: true,
            color: PALETTE.INK,
            breakLine: Boolean(block.subtext),
          },
        },
      ];
      if (block.subtext) {
        runs.push({
          text: block.subtext,
          options: {
            fontFace: FONTS.SANS,
            fontSize: Math.max(10, bodyFont - 0.5),
            color: PALETTE.BODY,
          },
        });
      }
      slide.addText(runs, {
        x: x + 0.22,
        y: y + 0.06,
        w: w - 0.34,
        h: Math.max(0.25, h - 0.12),
        valign: "middle",
        margin: 0,
      });
      return;
    }

    case "footnote": {
      slide.addText(block.text, {
        x,
        y,
        w,
        h: Math.max(0.24, h),
        fontFace: FONTS.SANS,
        italic: true,
        fontSize: 9.5,
        color: PALETTE.MUTED,
        valign: "bottom",
        margin: 0,
      });
      return;
    }

    default:
      return;
  }
}

/** Vertically lays out an array of BeamerContentBlocks inside (x, y, w, h) with proportional auto-fit */
async function renderBlockStackToPptx(
  slide: PptxGenJS.Slide,
  blocks: BeamerContentBlock[],
  x: number,
  y: number,
  w: number,
  availH: number,
  baseScale = 1
): Promise<void> {
  if (blocks.length === 0) return;

  const gap = 0.14 * baseScale;
  const estHeights = blocks.map((b) => estimateBlockHeight(b, w, baseScale));
  const totalEst = estHeights.reduce((a, b) => a + b, 0) + gap * Math.max(0, blocks.length - 1);

  let scale = baseScale;
  let actualHeights = estHeights;
  let actualGap = gap;

  if (totalEst > availH) {
    const ratio = availH / totalEst;
    scale = Math.max(0.74, baseScale * Math.sqrt(ratio));
    actualGap = Math.max(0.08, gap * ratio);
    const usable = Math.max(0.6, availH - actualGap * Math.max(0, blocks.length - 1));
    const sumEst = estHeights.reduce((a, b) => a + b, 0) || 1;
    actualHeights = estHeights.map((eh) => (eh / sumEst) * usable);
  } else if (blocks.length === 1 && (blocks[0].kind === "block" || blocks[0].kind === "columns")) {
    // Give single-card or full-column slides generous balanced height
    actualHeights = [Math.min(availH, Math.max(estHeights[0], availH * 0.88))];
  }

  let curY = y;
  for (let i = 0; i < blocks.length; i++) {
    const bh = Math.min(actualHeights[i], Math.max(0.25, y + availH - curY));
    await renderBeamerBlockToPptx(slide, blocks[i], x, curY, w, bh, scale);
    curY += bh + actualGap;
  }
}

/** Renders a curated BeamerFrameSlide into a native editable PowerPoint slide */
async function addBeamerSlideToPptx(
  pptx: PptxGenJS,
  s: BeamerFrameSlide,
  footerLeft: string,
  footerRight: string,
  includeSpeakerNotes: boolean
): Promise<void> {
  const slide = pptx.addSlide();
  slide.background = { color: PALETTE.CANVAS };

  const isTitleCover = s.blocks.length === 1 && s.blocks[0].kind === "beamer-title";
  const isSeparator = s.blocks.length === 1 && s.blocks[0].kind === "separator";

  if (isTitleCover && s.blocks[0].kind === "beamer-title") {
    const b = s.blocks[0];
    // Executive Navy Accent Band on top & thin gold rule
    slide.addShape("rect", {
      x: 0,
      y: 0,
      w: SLIDE_W,
      h: 0.16,
      fill: { color: PALETTE.NAVY },
      line: { color: PALETTE.NAVY, pt: 0 },
    });
    slide.addShape("rect", {
      x: 0,
      y: 0.16,
      w: SLIDE_W,
      h: 0.04,
      fill: { color: PALETTE.GOLD },
      line: { color: PALETTE.GOLD, pt: 0 },
    });

    // Subtle executive frame
    slide.addShape("roundRect", {
      x: 0.9,
      y: 0.85,
      w: SLIDE_W - 1.8,
      h: SLIDE_H - 1.65,
      rectRadius: 0.1,
      fill: { color: PALETTE.CARD_BG },
      line: { color: PALETTE.SOFT_BORDER, pt: 1 },
    });

    slide.addText(b.institute ? `${b.institute}  ·  ${b.term}` : b.term, {
      x: 1.4,
      y: 1.35,
      w: SLIDE_W - 2.8,
      h: 0.35,
      fontFace: FONTS.SANS,
      fontSize: 12,
      bold: true,
      color: PALETTE.BLUE,
      align: "center",
    });

    slide.addText(b.courseTitle, {
      x: 1.3,
      y: 1.9,
      w: SLIDE_W - 2.6,
      h: 1.35,
      fontFace: FONTS.SERIF,
      fontSize: b.courseTitle.length > 50 ? 29 : 34,
      bold: true,
      color: PALETTE.INK,
      align: "center",
      valign: "middle",
    });

    slide.addText(b.subtitle, {
      x: 1.5,
      y: 3.3,
      w: SLIDE_W - 3.0,
      h: 0.65,
      fontFace: FONTS.SANS,
      fontSize: 17,
      color: PALETTE.BODY,
      align: "center",
      valign: "middle",
    });

    slide.addShape("line", {
      x: SLIDE_W / 2 - 1.1,
      y: 4.18,
      w: 2.2,
      h: 0,
      line: { color: PALETTE.GOLD, pt: 2 },
    });

    slide.addText(b.hook, {
      x: 1.6,
      y: 4.45,
      w: SLIDE_W - 3.2,
      h: 1.05,
      fontFace: FONTS.SERIF,
      italic: true,
      fontSize: 17.5,
      color: PALETTE.NAVY,
      align: "center",
      valign: "middle",
    });

    slide.addText(b.author, {
      x: 1.4,
      y: 5.85,
      w: SLIDE_W - 2.8,
      h: 0.38,
      fontFace: FONTS.SANS,
      fontSize: 12.5,
      bold: true,
      color: PALETTE.MUTED,
      align: "center",
    });
  } else if (isSeparator && s.blocks[0].kind === "separator") {
    const b = s.blocks[0];
    slide.background = { color: PALETTE.NAVY };

    slide.addShape("rect", {
      x: 0,
      y: 0,
      w: SLIDE_W,
      h: 0.1,
      fill: { color: PALETTE.GOLD },
      line: { color: PALETTE.GOLD, pt: 0 },
    });

    slide.addText("APPENDIX  ·  INDEPENDENT REVISION MATERIAL", {
      x: 1.4,
      y: 1.85,
      w: SLIDE_W - 2.8,
      h: 0.34,
      fontFace: FONTS.SANS,
      fontSize: 11.5,
      bold: true,
      color: "93C5FD",
      align: "center",
    });

    slide.addText(b.title, {
      x: 1.2,
      y: 2.35,
      w: SLIDE_W - 2.4,
      h: 1.1,
      fontFace: FONTS.SERIF,
      fontSize: 34,
      bold: true,
      color: PALETTE.WHITE,
      align: "center",
      valign: "middle",
    });

    slide.addText(b.subtitle, {
      x: 1.6,
      y: 3.6,
      w: SLIDE_W - 3.2,
      h: 0.85,
      fontFace: FONTS.SANS,
      fontSize: 16.5,
      color: "E2E8F0",
      align: "center",
      valign: "middle",
    });

    slide.addShape("line", {
      x: SLIDE_W / 2 - 0.9,
      y: 4.72,
      w: 1.8,
      h: 0,
      line: { color: PALETTE.GOLD, pt: 2 },
    });

    slide.addText(b.note, {
      x: 1.6,
      y: 5.0,
      w: SLIDE_W - 3.2,
      h: 0.65,
      fontFace: FONTS.SANS,
      fontSize: 13,
      color: "CBD5E1",
      align: "center",
    });
  } else {
    addSlideChrome(slide, s.sectionTag, s.title, footerLeft, footerRight);
    await renderBlockStackToPptx(slide, s.blocks, MARGIN_X, CONTENT_TOP, CONTENT_W, CONTENT_H, 1);
  }

  if (includeSpeakerNotes) {
    slide.addNotes(buildSpeakerNotesText(s));
  }
}

/** Fallback renderer for any non-curated PresentationSlide variants */
async function addGenericSlideToPptx(
  pptx: PptxGenJS,
  s: Exclude<PresentationSlide, BeamerFrameSlide>,
  footerLeft: string,
  footerRight: string,
  includeSpeakerNotes: boolean
): Promise<void> {
  const slide = pptx.addSlide();
  slide.background = { color: PALETTE.CANVAS };
  addSlideChrome(slide, s.sectionTag, s.title, footerLeft, footerRight);

  if (s.kind === "intuition-math") {
    const pairH = CONTENT_H / Math.max(1, s.pairs.length) - 0.14;
    for (let i = 0; i < s.pairs.length; i++) {
      const pair = s.pairs[i];
      const py = CONTENT_TOP + i * (pairH + 0.14);
      slide.addShape("roundRect", {
        x: MARGIN_X,
        y: py,
        w: CONTENT_W,
        h: pairH,
        rectRadius: 0.08,
        fill: { color: PALETTE.CARD_BG },
        line: { color: PALETTE.SOFT_BORDER, pt: 1 },
      });
      slide.addText(pair.conceptTitle, {
        x: MARGIN_X + 0.2,
        y: py + 0.1,
        w: CONTENT_W - 0.4,
        h: 0.34,
        fontFace: FONTS.SERIF,
        fontSize: 14,
        bold: true,
        color: PALETTE.INK,
      });
      slide.addText(pair.managerialIntuition, {
        x: MARGIN_X + 0.2,
        y: py + 0.48,
        w: CONTENT_W * 0.46,
        h: pairH - 0.85,
        fontFace: FONTS.SANS,
        fontSize: 11.5,
        color: PALETTE.BODY,
      });
      const png = await renderLatexToPng(pair.formalLatex, true, 540, 20);
      if (png) {
        addFittedImage(slide, png, MARGIN_X + CONTENT_W * 0.5, py + 0.46, CONTENT_W * 0.47, pairH - 0.9, "center");
      } else {
        slide.addText(latexToReadableUnicode(pair.formalLatex), {
          x: MARGIN_X + CONTENT_W * 0.5,
          y: py + 0.46,
          w: CONTENT_W * 0.47,
          h: pairH - 0.9,
          fontFace: FONTS.SERIF,
          italic: true,
          fontSize: 12,
          color: PALETTE.INK,
          align: "center",
          valign: "middle",
        });
      }
      slide.addText(`Common Executive Trap: ${pair.commonTrap}`, {
        x: MARGIN_X + 0.2,
        y: py + pairH - 0.34,
        w: CONTENT_W - 0.4,
        h: 0.26,
        fontFace: FONTS.SANS,
        fontSize: 10,
        bold: true,
        color: PALETTE.AMBER_DARK,
      });
    }
  } else if (s.kind === "takeaway") {
    slide.addText(`“${s.academicTakeaway}”`, {
      x: MARGIN_X,
      y: CONTENT_TOP + 0.15,
      w: CONTENT_W,
      h: 1.5,
      fontFace: FONTS.SERIF,
      italic: true,
      fontSize: 22,
      bold: true,
      color: PALETTE.NAVY,
    });
    if (s.executiveSummary.length > 0) {
      const colW = (CONTENT_W - 0.4) / Math.max(1, s.executiveSummary.length);
      s.executiveSummary.forEach((pt, idx) => {
        slide.addShape("roundRect", {
          x: MARGIN_X + idx * (colW + 0.2),
          y: CONTENT_TOP + 2.0,
          w: colW,
          h: 2.9,
          rectRadius: 0.08,
          fill: { color: PALETTE.CARD_BG },
          line: { color: PALETTE.SOFT_BORDER, pt: 1 },
        });
        slide.addText(pt, {
          x: MARGIN_X + idx * (colW + 0.2) + 0.18,
          y: CONTENT_TOP + 2.2,
          w: colW - 0.36,
          h: 2.5,
          fontFace: FONTS.SANS,
          fontSize: 12,
          color: PALETTE.BODY,
        });
      });
    }
  } else {
    const summaryText =
      s.kind === "title"
        ? s.coreConcepts.map((c, i) => `${i + 1}. ${c}`).join("\n")
        : s.kind === "closing"
          ? `${s.academicTakeaway ?? ""}\n\n${s.businessCases.map((c) => `• ${c}`).join("\n")}`
          : s.speakerNotes.talkingPoints.map((t) => `• ${t}`).join("\n");
    slide.addText(summaryText, {
      x: MARGIN_X,
      y: CONTENT_TOP + 0.1,
      w: CONTENT_W,
      h: CONTENT_H - 0.2,
      fontFace: FONTS.SANS,
      fontSize: 13.5,
      color: PALETTE.BODY,
    });
  }

  if (includeSpeakerNotes) {
    slide.addNotes(buildSpeakerNotesText(s));
  }
}

/**
 * Visual Snapshot Mode: captures exact live-rendered 16:9 HTML slides (with KaTeX fonts inlined)
 * from an off-screen mount or provided print-slide DOM elements and embeds them full-bleed
 * onto 16:9 PowerPoint slides with native PowerPoint Speaker Notes attached.
 */
async function addVisualSnapshotSlideToPptx(
  pptx: PptxGenJS,
  domNode: HTMLElement,
  slideMeta: PresentationSlide,
  includeSpeakerNotes: boolean,
  fontEmbedCSS: string
): Promise<boolean> {
  try {
    const { toPng } = await import("html-to-image");
    const dataUrl = await toPng(domNode, {
      pixelRatio: 2,
      width: 1280,
      height: 720,
      backgroundColor: "#FFFFFF",
      cacheBust: false,
      fontEmbedCSS,
      style: {
        width: "1280px",
        height: "720px",
        margin: "0",
        transform: "none",
      },
    });

    const slide = pptx.addSlide();
    slide.background = { color: PALETTE.WHITE };
    slide.addImage({
      data: dataUrl,
      x: 0,
      y: 0,
      w: SLIDE_W,
      h: SLIDE_H,
    });
    if (includeSpeakerNotes) {
      slide.addNotes(buildSpeakerNotesText(slideMeta));
    }
    return true;
  } catch {
    return false;
  }
}

export function buildPptxFileName(
  week: Pick<WeekPresentationSource, "id" | "title">,
  scope: PptxExportScope,
  hasAppendix: boolean
): string {
  const slugTitle = stripLeadingModulePrefix(week.title)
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
  const classPrefix = formatClassFileSlug(week.id);
  return slugTitle
    ? `${classPrefix}-${slugTitle}${scopeSuffix}.pptx`
    : `${classPrefix}${scopeSuffix}.pptx`;
}

/**
 * Generates and downloads a professionally formatted 16:9 PowerPoint (.pptx) file
 * for the selected lecture module's slides, preserving layout, dual-coded payoff matrices,
 * SVG game-theory diagrams, KaTeX-rendered LaTeX equations, and native Presenter Speaker Notes.
 */
export async function exportWeekDeckToPptx(
  options: ExportWeekPptxOptions & { visualSlideElements?: HTMLElement[] }
): Promise<ExportWeekPptxResult> {
  const {
    week,
    mainSlides,
    appendixSlides,
    scope,
    includeSpeakerNotes,
    formatMode,
    onProgress,
    visualSlideElements,
  } = options;

  const hasAppendix = appendixSlides.length > 0;
  const entries: Array<{
    slide: PresentationSlide;
    footerLeft: string;
    slideBadge: string;
  }> = [];

  if (scope === "complete" || scope === "main") {
    mainSlides.forEach((s, idx) => {
      entries.push({
        slide: s,
        footerLeft: `Strategic Game Theory · ${formatClassLabel(week.id)}: ${week.title}`,
        slideBadge: `Slide ${String(idx + 1).padStart(2, "0")} / ${String(mainSlides.length).padStart(2, "0")}`,
      });
    });
  }

  if (scope === "complete" || scope === "appendix") {
    appendixSlides.forEach((s, idx) => {
      entries.push({
        slide: s,
        footerLeft: `Strategic Game Theory · ${formatClassLabel(week.id)}: ${week.title} · Supplementary Appendix`,
        slideBadge: `Appendix S${idx + 1} / ${appendixSlides.length}`,
      });
    });
  }

  const { default: PptxGenJS } = await import("pptxgenjs");
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "Prof. Chiu Yu Ko";
  pptx.company = "Game Theory for Business Strategy";
  pptx.subject = `Strategic Thinking: Game Theory for Business Strategy — ${formatClassLabel(week.id)}`;
  pptx.title = `${formatClassLabel(week.id)}: ${week.title}`;

  const total = entries.length;
  onProgress?.({ current: 0, total, label: "Loading KaTeX math fonts..." });
  const fontEmbedCSS = await getKatexFontEmbedCss();

  for (let i = 0; i < total; i++) {
    const entry = entries[i];
    onProgress?.({
      current: i + 1,
      total,
      label: `Building slide ${i + 1} of ${total}: ${entry.slide.title.slice(0, 36)}`,
    });

    const footerRight = `${entry.slideBadge} · ${i + 1}/${total}`;

    if (
      formatMode === "visual" &&
      visualSlideElements &&
      visualSlideElements[i]
    ) {
      const ok = await addVisualSnapshotSlideToPptx(
        pptx,
        visualSlideElements[i],
        entry.slide,
        includeSpeakerNotes,
        fontEmbedCSS
      );
      if (ok) continue;
    }

    if (entry.slide.kind === "beamer-frame") {
      await addBeamerSlideToPptx(
        pptx,
        entry.slide,
        entry.footerLeft,
        footerRight,
        includeSpeakerNotes
      );
    } else {
      await addGenericSlideToPptx(
        pptx,
        entry.slide,
        entry.footerLeft,
        footerRight,
        includeSpeakerNotes
      );
    }

    // Yield briefly to keep progress UI responsive
    if (i % 3 === 2) {
      await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
    }
  }

  onProgress?.({ current: total, total, label: "Packaging .pptx presentation..." });
  const fileName = buildPptxFileName(week, scope, hasAppendix);
  await pptx.writeFile({ fileName });

  return {
    fileName,
    slideCount: total,
  };
}
