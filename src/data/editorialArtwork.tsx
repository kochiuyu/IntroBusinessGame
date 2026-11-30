import React, { useEffect, useMemo, useRef, useState } from "react";
import mastheadArt from "../assets/images/editorial_overview_masthead_1795874702333.webp";
import phaseMapArt from "../assets/images/editorial_phase_map_1795874702217.webp";
import phaseShapeArt from "../assets/images/editorial_phase_shape_1795874703552.webp";
import phaseDealsArt from "../assets/images/editorial_phase_deals_1795874705657.webp";
import phaseCapstoneArt from "../assets/images/editorial_phase_capstone_1795874705498.webp";
import {
  getProgressiveLqipDataUri,
  resolveOptimizedWebpUrl,
} from "../utils/webpImageOptimizer";

export type EditorialArtKey =
  | "masthead"
  | "foundations"
  | "phase1"
  | "phase2"
  | "phase3"
  | "capstone";

export interface EditorialArtSpec {
  key: EditorialArtKey;
  src: string;
  alt: string;
  plateLabel: string;
  fallbackGradient: string;
}

export const EDITORIAL_ARTWORK: Record<EditorialArtKey, EditorialArtSpec> = {
  masthead: {
    key: "masthead",
    src: mastheadArt,
    alt: "Architectural ink-and-wash blueprint of decision trees, brass compass, and intersecting game-theory equilibrium curves",
    plateLabel: "Plate 00 · Strategic Architecture",
    fallbackGradient:
      "from-[#F7F5F0] via-blue-50/70 to-emerald-50/50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900",
  },
  foundations: {
    key: "foundations",
    src: mastheadArt,
    alt: "Editorial blueprint showing diagnostic compass, decision trees, and competitive matrices for strategic foundations",
    plateLabel: "Plate 00 · Foundations",
    fallbackGradient:
      "from-[#F7F5F0] via-stone-100 to-blue-50/60 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900",
  },
  phase1: {
    key: "phase1",
    src: phaseMapArt,
    alt: "Editorial ink-and-wash illustration of game matrices, sequential branching trees, and chess knight and rook strategy silhouettes",
    plateLabel: "Plate I · Map the Competitive Game",
    fallbackGradient:
      "from-[#F7F5F0] via-blue-50/65 to-stone-100 dark:from-slate-900 dark:via-blue-950/35 dark:to-slate-900",
  },
  phase2: {
    key: "phase2",
    src: phaseShapeArt,
    alt: "Editorial ink-and-wash illustration of a cantilever commitment bridge, industrial capacity arches, and repeated cooperation rings",
    plateLabel: "Plate II · Shape Rival Behavior",
    fallbackGradient:
      "from-[#F7F5F0] via-emerald-50/60 to-blue-50/50 dark:from-slate-900 dark:via-emerald-950/30 dark:to-slate-900",
  },
  phase3: {
    key: "phase3",
    src: phaseDealsArt,
    alt: "Editorial ink-and-wash illustration of antique brass balance scales, sealed auction envelopes, prism lens, and Pareto bargaining curves",
    plateLabel: "Plate III · Auctions, Bargaining & Information",
    fallbackGradient:
      "from-[#F7F5F0] via-amber-50/60 to-emerald-50/45 dark:from-slate-900 dark:via-amber-950/25 dark:to-slate-900",
  },
  capstone: {
    key: "capstone",
    src: phaseCapstoneArt,
    alt: "Editorial ink-and-wash illustration of an executive brass astrolabe and architectural compass synthesizing strategic bridges and equilibrium arcs",
    plateLabel: "Plate IV · Executive Synthesis",
    fallbackGradient:
      "from-[#F7F5F0] via-amber-50/55 to-blue-50/60 dark:from-slate-900 dark:via-slate-800 dark:to-blue-950/35",
  },
};

export function getEditorialArtForWeek(weekId: number): EditorialArtSpec {
  if (weekId <= 0) return EDITORIAL_ARTWORK.foundations;
  if (weekId <= 3) return EDITORIAL_ARTWORK.phase1;
  if (weekId <= 6) return EDITORIAL_ARTWORK.phase2;
  if (weekId <= 10) return EDITORIAL_ARTWORK.phase3;
  return EDITORIAL_ARTWORK.capstone;
}

export function getEditorialArtForPhase(phaseId: string): EditorialArtSpec {
  if (phaseId === "foundations") return EDITORIAL_ARTWORK.foundations;
  if (phaseId === "phase1") return EDITORIAL_ARTWORK.phase1;
  if (phaseId === "phase2") return EDITORIAL_ARTWORK.phase2;
  if (phaseId === "phase3") return EDITORIAL_ARTWORK.phase3;
  if (phaseId === "capstone") return EDITORIAL_ARTWORK.capstone;
  return EDITORIAL_ARTWORK.masthead;
}

interface EditorialArtPlateProps {
  art: EditorialArtSpec;
  className?: string;
  imgClassName?: string;
  caption?: string;
  showPlateCaption?: boolean;
  priority?: boolean;
}

export const EditorialArtPlate: React.FC<EditorialArtPlateProps> = ({
  art,
  className = "",
  imgClassName = "",
  caption,
  showPlateCaption = false,
  priority = false,
}) => {
  const resolved = useMemo(() => resolveOptimizedWebpUrl(art.src), [art.src]);
  const [useFallbackRaster, setUseFallbackRaster] = useState(false);
  const [failed, setFailed] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const activeSrc = useFallbackRaster ? resolved.originalSrc : resolved.src;
  const lqipDataUri = useMemo(
    () => getProgressiveLqipDataUri(activeSrc),
    [activeSrc]
  );

  useEffect(() => {
    setUseFallbackRaster(false);
    setFailed(false);
  }, [art.src]);

  // Synchronously reveal already-cached images to avoid blur flicker; otherwise wait for load/decode
  useEffect(() => {
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [activeSrc]);

  const handleImageLoad = () => {
    const imgEl = imgRef.current;
    if (imgEl && typeof imgEl.decode === "function") {
      imgEl
        .decode()
        .catch(() => undefined)
        .finally(() => setIsLoaded(true));
    } else {
      setIsLoaded(true);
    }
  };

  const handleImageError = () => {
    if (!useFallbackRaster && resolved.isWebpOptimized && resolved.src !== resolved.originalSrc) {
      setUseFallbackRaster(true);
      return;
    }
    setFailed(true);
    setIsLoaded(true);
  };

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0] dark:bg-slate-900 ${className}`}
    >
      {!failed ? (
        <>
          {/* Instant inline-SVG blurred LQIP wash shown while high-res WebP loads */}
          <div
            aria-hidden="true"
            className={`webp-lqip-backdrop pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-500 ease-out ${
              isLoaded ? "opacity-0" : "opacity-100"
            }`}
            style={{ backgroundImage: `url("${lqipDataUri}")` }}
          />
          <img
            ref={imgRef}
            src={activeSrc}
            alt={art.alt}
            referrerPolicy="no-referrer"
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            data-priority={priority ? "true" : undefined}
            data-blur-up-managed="react"
            data-blur-up={isLoaded ? "loaded" : "loading"}
            onLoad={handleImageLoad}
            onError={handleImageError}
            className={`webp-blur-up relative w-full h-full object-cover dark:brightness-[0.86] dark:contrast-[1.06] ${imgClassName}`}
          />
        </>
      ) : (
        <div
          className={`w-full h-full bg-gradient-to-br ${art.fallbackGradient} flex items-center justify-center p-4`}
          role="img"
          aria-label={art.alt}
        >
          <span className="font-serif text-xs font-medium text-slate-600 dark:text-slate-300">
            {art.plateLabel}
          </span>
        </div>
      )}

      {showPlateCaption && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-transparent"
          />
          <div className="pointer-events-none absolute inset-x-3 bottom-2 flex items-center justify-between gap-2 text-[11px] font-medium text-stone-100">
            <span className="truncate">{caption ?? art.plateLabel}</span>
          </div>
        </>
      )}
    </div>
  );
};
