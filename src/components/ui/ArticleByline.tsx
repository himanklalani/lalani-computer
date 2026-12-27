import React from "react";

export interface ArticleBylineProps {
  reviewedDate?: string;
  scopeNote?: string;
  className?: string;
}

export function ArticleByline({
  reviewedDate = "27 Dec 2026",
  scopeNote,
  className = "",
}: ArticleBylineProps) {
  return (
    <p
      className={`text-xs sm:text-sm text-text-dark/65 font-medium leading-relaxed ${className}`.trim()}
    >
      <span>Reviewed by Lalani Computers Engineering Desk, Fort, Mumbai</span>
      <span className="mx-2 text-primary/40" aria-hidden="true">
        |
      </span>
      <span>Last reviewed: {reviewedDate}</span>
      {scopeNote ? (
        <>
          <span className="mx-2 text-primary/40" aria-hidden="true">
            |
          </span>
          <span>{scopeNote}</span>
        </>
      ) : null}
    </p>
  );
}

