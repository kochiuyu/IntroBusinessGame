import React, { useMemo } from "react";
import katex from "katex";

interface MathTexProps {
  tex?: string;
  math?: string;
  display?: boolean;
  ariaLabel?: string;
  className?: string;
}

export const MathTex: React.FC<MathTexProps> = ({
  tex,
  math,
  display = false,
  ariaLabel,
  className = "",
}) => {
  const formula = tex ?? math ?? "";
  const html = useMemo(() => {
    try {
      return katex.renderToString(formula, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return formula;
    }
  }, [formula, display]);

  if (display) {
    return (
      <div
        role="math"
        aria-label={ariaLabel || formula}
        className={`overflow-x-auto overflow-y-hidden py-1 max-w-full ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      role="math"
      aria-label={ariaLabel || formula}
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
