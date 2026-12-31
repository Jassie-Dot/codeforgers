import React from "react";

export function BrandMark({ className = "h-7 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left chevron (<) + lower forged slash hook */}
      <g>
        <path
          d="M50 8L59 17L27 50L44.5 67.5L48.5 55.5H61.5L51 92L10 50L50 8Z"
          fill="#141414"
        />
        <path
          d="M59 17L50.5 34.5L35 50L46 61L44.5 67.5L27 50L59 17Z"
          fill="#E13636"
        />
      </g>

      {/* Exact 180-degree symmetric right chevron (>) + upper forged slash hook */}
      <g transform="rotate(180 60 50)">
        <path
          d="M50 8L59 17L27 50L44.5 67.5L48.5 55.5H61.5L51 92L10 50L50 8Z"
          fill="#141414"
        />
        <path
          d="M59 17L50.5 34.5L35 50L46 61L44.5 67.5L27 50L59 17Z"
          fill="#E13636"
        />
      </g>
    </svg>
  );
}
