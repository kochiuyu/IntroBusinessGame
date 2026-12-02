import React, { useLayoutEffect, useRef, useState } from "react";

interface PresenterAutoFitBodyProps {
  /** Key that triggers immediate re-measurement (e.g. slide ID, reveal step, text scale) */
  resetKey: string;
  /** Vertically center body content when it fits naturally inside available height */
  centerWhenFits?: boolean;
  /** Minimum allowable scale factor before stopping shrinkage (default: 0.54) */
  minScale?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Zero-scroll body container for locked 16:9 Present Mode slides.
 * Measures the natural unscaled height of slide content against the available body slot:
 * - When content fits naturally, it renders at 1.0x and vertically centers inside the slot.
 * - When dense content exceeds the slot height, it gently scales down from top-center
 *   so 100% of the slide stays visible without scrollbars or jumping headers.
 */
export const PresenterAutoFitBody: React.FC<PresenterAutoFitBodyProps> = ({
  resetKey,
  centerWhenFits = true,
  minScale = 0.54,
  className = "",
  children,
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [fitState, setFitState] = useState<{ scale: number; contentHeight: number }>({
    scale: 1,
    contentHeight: 0,
  });

  useLayoutEffect(() => {
    const viewportEl = viewportRef.current;
    const contentEl = contentRef.current;
    if (!viewportEl || !contentEl) return;

    const measure = () => {
      const style = window.getComputedStyle(viewportEl);
      const padY =
        (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
      const availH = viewportEl.clientHeight - padY;
      const contentH = contentEl.scrollHeight;
      if (availH <= 80 || contentH <= 0) return;

      const nextScale =
        contentH > availH + 1
          ? Math.max(minScale, Math.min(1, (availH - 2) / contentH))
          : 1;

      setFitState((prev) =>
        Math.abs(prev.scale - nextScale) > 0.003 ||
        Math.abs(prev.contentHeight - contentH) > 1
          ? { scale: nextScale, contentHeight: contentH }
          : prev
      );
    };

    measure();
    const raf1 = window.requestAnimationFrame(measure);
    const raf2 = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(measure);
    });

    const ro = new ResizeObserver(measure);
    ro.observe(contentEl);
    ro.observe(viewportEl);

    let cancelled = false;
    if (typeof document !== "undefined" && "fonts" in document && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      ro.disconnect();
    };
  }, [resetKey, minScale]);

  const isAutoFitted = fitState.scale < 0.999;

  return (
    <div
      ref={viewportRef}
      className={`flex-1 min-h-0 overflow-hidden flex flex-col ${className}`}
    >
      <div
        className={`w-full ${centerWhenFits && !isAutoFitted ? "my-auto" : ""}`}
        style={
          isAutoFitted && fitState.contentHeight > 0
            ? {
                height: `${Math.ceil(fitState.contentHeight * fitState.scale)}px`,
              }
            : undefined
        }
      >
        <div
          ref={contentRef}
          className="w-full"
          style={
            isAutoFitted
              ? {
                  transform: `scale(${fitState.scale})`,
                  transformOrigin: "top center",
                }
              : undefined
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
};
