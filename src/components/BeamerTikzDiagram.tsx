import React, { useId, useState } from "react";
import type { TikzDiagramId } from "../data/curatedDecks/types";
import {
  getTikzDiagramScene,
  layoutTikzText,
  orderTikzPrimitivesForOverlay,
  TIKZ_LIGHT_HEX,
  type TikzArrowTone,
  type TikzPrimitive,
  type TikzTone,
} from "../utils/tikzSlideDiagrams";
import { SvgLightboxModal } from "./SvgLightboxModal";
import { TikzAutoLegend } from "./TikzAutoLegend";

interface BeamerTikzDiagramProps {
  diagramId: TikzDiagramId;
  caption?: string;
  compact?: boolean;
  expandedScale?: boolean;
  effectiveStep?: number;
  isPrintMode?: boolean;
  presentationMode?: boolean;
  modalFooter?: React.ReactNode;
}

const STROKE_CLASSES: Record<TikzTone, string> = {
  ink: "stroke-slate-900 dark:stroke-slate-100",
  axis: "stroke-slate-700 dark:stroke-slate-300",
  muted: "stroke-slate-500 dark:stroke-slate-400",
  border: "stroke-slate-300 dark:stroke-slate-600",
  paper: "stroke-white dark:stroke-slate-900",
  tint: "stroke-slate-100 dark:stroke-slate-800",
  blue: "stroke-blue-700 dark:stroke-blue-400",
  blueSoft: "stroke-blue-200 dark:stroke-blue-800",
  rose: "stroke-rose-700 dark:stroke-rose-400",
  roseSoft: "stroke-rose-200 dark:stroke-rose-800",
  emerald: "stroke-emerald-700 dark:stroke-emerald-400",
  emeraldSoft: "stroke-emerald-200 dark:stroke-emerald-800",
  amber: "stroke-amber-700 dark:stroke-amber-400",
  amberSoft: "stroke-amber-200 dark:stroke-amber-800",
};

const FILL_CLASSES: Record<TikzTone, string> = {
  ink: "fill-slate-900 dark:fill-slate-100",
  axis: "fill-slate-700 dark:fill-slate-300",
  muted: "fill-slate-500 dark:fill-slate-400",
  border: "fill-slate-300 dark:fill-slate-600",
  paper: "fill-white dark:fill-slate-900",
  tint: "fill-slate-50 dark:fill-slate-800/80",
  blue: "fill-blue-700 dark:fill-blue-400",
  blueSoft: "fill-blue-100 dark:fill-blue-950/70",
  rose: "fill-rose-700 dark:fill-rose-400",
  roseSoft: "fill-rose-100 dark:fill-rose-950/65",
  emerald: "fill-emerald-700 dark:fill-emerald-400",
  emeraldSoft: "fill-emerald-100 dark:fill-emerald-950/65",
  amber: "fill-amber-700 dark:fill-amber-400",
  amberSoft: "fill-amber-100 dark:fill-amber-950/60",
};

const ARROW_TONES: TikzArrowTone[] = ["axis", "blue", "rose", "emerald", "amber", "muted"];

function textFontClass(family?: "sans" | "serif" | "mono"): string {
  if (family === "serif") return "font-serif";
  if (family === "mono") return "font-mono tabular-nums";
  return "font-sans";
}

function textWeightClass(weight?: "normal" | "medium" | "semibold" | "bold"): string {
  if (weight === "bold") return "font-bold";
  if (weight === "semibold") return "font-semibold";
  if (weight === "medium") return "font-medium";
  return "font-normal";
}

export const BeamerTikzDiagram: React.FC<BeamerTikzDiagramProps> = ({
  diagramId,
  caption,
  compact = false,
  expandedScale = false,
  effectiveStep,
  isPrintMode = false,
  presentationMode = false,
  modalFooter,
}) => {
  const rawId = useId();
  const basePrefix = `tikz-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const scene = getTikzDiagramScene(diagramId);
  const [isExpanded, setIsExpanded] = useState(false);

  const orderedPrimitives = orderTikzPrimitivesForOverlay(scene.primitives);

  const renderPrimitive = (p: TikzPrimitive, idx: number, markerPrefix: string) => {
    const isHidden =
      !isPrintMode &&
      effectiveStep !== undefined &&
      p.stage !== undefined &&
      effectiveStep < p.stage;

    const revealClass = isPrintMode
      ? ""
      : `transition-opacity duration-200 motion-reduce:transition-none print:opacity-100 ${
          isHidden ? "opacity-0" : "opacity-100"
        }`;

    switch (p.type) {
      case "line":
        return (
          <line
            key={idx}
            x1={p.x1}
            y1={p.y1}
            x2={p.x2}
            y2={p.y2}
            stroke={isPrintMode ? TIKZ_LIGHT_HEX[p.stroke] : undefined}
            className={`${isPrintMode ? "" : STROKE_CLASSES[p.stroke]} ${revealClass}`}
            strokeWidth={p.strokeWidth ?? 1.6}
            strokeLinecap="round"
            strokeDasharray={p.dash}
            markerStart={p.arrowStart ? `url(#${markerPrefix}-${p.arrowStart})` : undefined}
            markerEnd={p.arrowEnd ? `url(#${markerPrefix}-${p.arrowEnd})` : undefined}
            strokeOpacity={p.opacity}
          />
        );

      case "path": {
        const hasFill = Boolean(p.fill && p.fill !== "none");
        const fillClass = hasFill && p.fill && p.fill !== "none" ? FILL_CLASSES[p.fill] : "fill-none";
        const strokeClass = p.stroke ? STROKE_CLASSES[p.stroke] : "";
        return (
          <path
            key={idx}
            d={p.d}
            fill={
              isPrintMode
                ? hasFill && p.fill && p.fill !== "none"
                  ? TIKZ_LIGHT_HEX[p.fill]
                  : "none"
                : undefined
            }
            stroke={isPrintMode && p.stroke ? TIKZ_LIGHT_HEX[p.stroke] : undefined}
            className={`${isPrintMode ? "" : `${fillClass} ${strokeClass}`} ${revealClass}`}
            strokeWidth={p.stroke ? (p.strokeWidth ?? 1.6) : undefined}
            strokeLinecap={p.stroke ? "round" : undefined}
            strokeLinejoin={p.stroke ? "round" : undefined}
            strokeDasharray={p.dash}
            markerStart={p.arrowStart ? `url(#${markerPrefix}-${p.arrowStart})` : undefined}
            markerEnd={p.arrowEnd ? `url(#${markerPrefix}-${p.arrowEnd})` : undefined}
            fillOpacity={hasFill ? p.opacity : undefined}
            strokeOpacity={p.stroke ? p.opacity : undefined}
          />
        );
      }

      case "rect": {
        const hasFill = Boolean(p.fill && p.fill !== "none");
        const hasStroke = Boolean(p.stroke && p.stroke !== "none");
        const fillClass = hasFill && p.fill && p.fill !== "none" ? FILL_CLASSES[p.fill] : "fill-none";
        const strokeClass =
          hasStroke && p.stroke && p.stroke !== "none" ? STROKE_CLASSES[p.stroke] : "";
        return (
          <rect
            key={idx}
            x={p.x}
            y={p.y}
            width={p.w}
            height={p.h}
            rx={p.rx}
            fill={
              isPrintMode
                ? hasFill && p.fill && p.fill !== "none"
                  ? TIKZ_LIGHT_HEX[p.fill]
                  : "none"
                : undefined
            }
            stroke={
              isPrintMode && hasStroke && p.stroke && p.stroke !== "none"
                ? TIKZ_LIGHT_HEX[p.stroke]
                : undefined
            }
            className={`${isPrintMode ? "" : `${fillClass} ${strokeClass}`} ${revealClass}`}
            strokeWidth={hasStroke ? (p.strokeWidth ?? 1.4) : undefined}
            strokeDasharray={p.dash}
            fillOpacity={hasFill ? p.opacity : undefined}
            strokeOpacity={hasStroke ? p.opacity : undefined}
          />
        );
      }

      case "circle": {
        const hasFill = Boolean(p.fill && p.fill !== "none");
        const hasStroke = Boolean(p.stroke && p.stroke !== "none");
        const fillClass = hasFill && p.fill && p.fill !== "none" ? FILL_CLASSES[p.fill] : "fill-none";
        const strokeClass =
          hasStroke && p.stroke && p.stroke !== "none" ? STROKE_CLASSES[p.stroke] : "";
        return (
          <circle
            key={idx}
            cx={p.cx}
            cy={p.cy}
            r={p.r}
            fill={
              isPrintMode
                ? hasFill && p.fill && p.fill !== "none"
                  ? TIKZ_LIGHT_HEX[p.fill]
                  : "none"
                : undefined
            }
            stroke={
              isPrintMode && hasStroke && p.stroke && p.stroke !== "none"
                ? TIKZ_LIGHT_HEX[p.stroke]
                : undefined
            }
            className={`${isPrintMode ? "" : `${fillClass} ${strokeClass}`} ${revealClass}`}
            strokeWidth={hasStroke ? (p.strokeWidth ?? 1.4) : undefined}
            fillOpacity={hasFill ? p.opacity : undefined}
            strokeOpacity={hasStroke ? p.opacity : undefined}
          />
        );
      }

      case "polygon": {
        const hasFill = Boolean(p.fill && p.fill !== "none");
        const hasStroke = Boolean(p.stroke && p.stroke !== "none");
        const fillClass = hasFill && p.fill && p.fill !== "none" ? FILL_CLASSES[p.fill] : "fill-none";
        const strokeClass =
          hasStroke && p.stroke && p.stroke !== "none" ? STROKE_CLASSES[p.stroke] : "";
        return (
          <polygon
            key={idx}
            points={p.points}
            fill={
              isPrintMode
                ? hasFill && p.fill && p.fill !== "none"
                  ? TIKZ_LIGHT_HEX[p.fill]
                  : "none"
                : undefined
            }
            stroke={
              isPrintMode && hasStroke && p.stroke && p.stroke !== "none"
                ? TIKZ_LIGHT_HEX[p.stroke]
                : undefined
            }
            className={`${isPrintMode ? "" : `${fillClass} ${strokeClass}`} ${revealClass}`}
            strokeWidth={hasStroke ? (p.strokeWidth ?? 1.4) : undefined}
            fillOpacity={hasFill ? p.opacity : undefined}
            strokeOpacity={hasStroke ? p.opacity : undefined}
          />
        );
      }

      case "text": {
        const baseSize = p.size ?? 11;
        const scriptSize = Number((baseSize * 0.74).toFixed(1));
        const laidOut = layoutTikzText(p, scene);
        let currentShift = 0;
        return (
          <text
            key={idx}
            x={p.x}
            y={p.y}
            textAnchor={p.anchor ?? "start"}
            fontSize={baseSize}
            fill={isPrintMode ? TIKZ_LIGHT_HEX[p.tone] : undefined}
            className={`${isPrintMode ? "" : FILL_CLASSES[p.tone]} ${textFontClass(p.family)} ${textWeightClass(p.weight)} ${p.italic ? "italic" : ""} ${revealClass}`}
            fillOpacity={p.opacity}
          >
            {laidOut.truncated && <title>{laidOut.fullText}</title>}
            {laidOut.lines.map((lineRuns, lineIdx) => (
              <React.Fragment key={lineIdx}>
                {lineRuns.map((run, rIdx) => {
                  const isLineStart = lineIdx > 0 && rIdx === 0;
                  const targetShift =
                    run.script === "sub" ? 2.6 : run.script === "sup" ? -3.2 : 0;
                  const dy = Number(
                    ((isLineStart ? laidOut.lineHeight : 0) + targetShift - currentShift).toFixed(1)
                  );
                  currentShift = targetShift;
                  if (!isLineStart && !run.script && dy === 0) {
                    return <React.Fragment key={rIdx}>{run.text}</React.Fragment>;
                  }
                  return (
                    <tspan
                      key={rIdx}
                      x={isLineStart ? p.x : undefined}
                      dy={dy !== 0 ? dy : undefined}
                      fontSize={run.script ? scriptSize : undefined}
                    >
                      {run.text}
                    </tspan>
                  );
                })}
              </React.Fragment>
            ))}
          </text>
        );
      }
    }
  };

  const inlineMaxHeightClass = expandedScale
    ? presentationMode
      ? compact
        ? "max-h-[305px]"
        : "max-h-[340px]"
      : "max-h-[430px]"
    : presentationMode
      ? compact
        ? "max-h-[245px]"
        : "max-h-[270px]"
      : compact
        ? "max-h-[215px]"
        : "max-h-[300px]";

  const renderSvg = (markerPrefix: string, expandedView: boolean) => (
    <svg
      viewBox={`0 0 ${scene.width} ${scene.height}`}
      role="img"
      aria-label={scene.ariaLabel}
      className={
        expandedView
          ? "w-full h-auto block mx-auto overflow-hidden"
          : `beamer-tikz-svg w-full max-w-full h-auto block mx-auto overflow-hidden ${inlineMaxHeightClass}`
      }
    >
      <defs>
        {ARROW_TONES.map((tone) => (
          <marker
            key={tone}
            id={`${markerPrefix}-${tone}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path
              d="M 1 1.5 L 9 5 L 1 8.5 z"
              fill={isPrintMode ? TIKZ_LIGHT_HEX[tone] : undefined}
              className={isPrintMode ? "" : FILL_CLASSES[tone]}
            />
          </marker>
        ))}
      </defs>
      {orderedPrimitives.map((primitive, idx) =>
        renderPrimitive(primitive, idx, markerPrefix)
      )}
    </svg>
  );

  const openExpanded = (e: React.SyntheticEvent) => {
    if (isPrintMode) return;
    e.stopPropagation();
    setIsExpanded(true);
  };

  return (
    <figure className="beamer-tikz-wrapper space-y-1.5 flex flex-col items-center w-full min-w-0 max-w-full overflow-hidden">
      <div
        role={isPrintMode ? undefined : "button"}
        tabIndex={isPrintMode ? undefined : 0}
        onClick={isPrintMode ? undefined : openExpanded}
        onKeyDown={
          isPrintMode
            ? undefined
            : (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openExpanded(e);
                }
              }
        }
        aria-label={isPrintMode ? undefined : `Enlarge diagram: ${caption || scene.ariaLabel}`}
        title={isPrintMode ? undefined : "Click to enlarge diagram"}
        className={`beamer-tikz-frame group relative w-full min-w-0 max-w-full overflow-hidden rounded-xl border ${
          presentationMode ? "p-2" : "p-2.5 sm:p-3"
        } print:bg-white print:border-slate-200 transition-colors ${
          isPrintMode
            ? "bg-white border-slate-200"
            : "bg-white/95 dark:bg-slate-900/75 border-stone-200/90 dark:border-slate-800 cursor-zoom-in hover:border-blue-400/80 dark:hover:border-blue-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/60"
        } ${
          expandedScale
            ? presentationMode
              ? "max-w-full"
              : "max-w-[920px]"
            : compact
              ? "max-w-[620px]"
              : "max-w-[660px]"
        }`}
      >
        {renderSvg(`${basePrefix}-inline`, false)}
        {!isPrintMode && (
          <span
            aria-hidden="true"
            className={`print-hide pointer-events-none absolute top-2 right-2 w-6 h-6 rounded-md bg-white/90 dark:bg-slate-900/90 border border-stone-200/90 dark:border-slate-700 text-slate-500 dark:text-slate-400 inline-flex items-center justify-center transition-opacity shadow-xs ${
              presentationMode
                ? "opacity-75 group-hover:opacity-100 group-focus-visible:opacity-100"
                : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            }`}
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="m21 3-7 7" />
              <path d="m3 21 7-7" />
            </svg>
          </span>
        )}
      </div>
      {caption && (
        <figcaption
          title={caption}
          className={`beamer-tikz-caption w-full min-w-0 ${
            expandedScale ? "max-w-3xl text-[13.5px]" : "max-w-2xl text-xs"
          } text-center italic leading-snug break-words [overflow-wrap:anywhere] line-clamp-2 print:line-clamp-none ${
            isPrintMode ? "text-slate-600" : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {caption}
        </figcaption>
      )}
      {!isPrintMode && (
        <SvgLightboxModal
          isOpen={isExpanded}
          onClose={() => setIsExpanded(false)}
          title={scene.ariaLabel}
          caption={caption}
          footer={
            modalFooter ??
            (presentationMode ? (
              <TikzAutoLegend diagramId={diagramId} density="relaxed" />
            ) : undefined)
          }
        >
          {renderSvg(`${basePrefix}-modal`, true)}
        </SvgLightboxModal>
      )}
    </figure>
  );
};
