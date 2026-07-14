/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface LogoProps {
  variant?: "gold" | "dark" | "elegant";
  className?: string;
}

export default function Logo({ variant = "gold", className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Tandoor / Clay Oven Gold Icon Vector Code */}
      <svg
        viewBox="0 0 100 100"
        className={`h-11 w-11 transition-transform hover:scale-105 duration-300 ${
          variant === "gold" ? "text-amber-400" : variant === "dark" ? "text-neutral-900" : "text-amber-700"
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Tandoor Outline Pot Shape */}
        <path d="M30,22 L70,22 C72,22 75,22 76,26 C78,34 82,48 80,64 C78,76 70,86 50,86 C30,86 22,76 20,64 C18,48 22,34 24,26 C25,22 28,22 30,22 Z" />
        
        {/* Top Rim of Pot */}
        <ellipse cx="50" cy="22" rx="20" ry="4" strokeWidth="2" />
        
        {/* Bottom Base Accents */}
        <path d="M23,73 C30,80 40,83 50,83 C60,83 70,80 77,73" strokeWidth="1.5" />
        
        {/* Arch Opening (Brick Oven Entrance) */}
        <path d="M38,62 C38,50 62,50 62,62 L62,75 L38,75 Z" strokeWidth="2" />
        
        {/* Flame detail inside opening */}
        <path
          d="M50,56 C47,59 46,63 48,66 C49,67 51,68 52,66 C53,65 52,62 54,61 C56,60 57,61 56,63 C55,65 55,67 52,69 C48,72 52,75 50,75 C45,75 42,70 46,65 C48,63 48,59 50,56 Z"
          fill="currentColor"
          stroke="none"
          className="animate-pulse"
        />
        
        {/* Left Pot Side Vent Highlight */}
        <path d="M27,38 Q25,48 27,51" strokeWidth="1.5" />
      </svg>

      <div className="flex flex-col text-left leading-none">
        <span
          className={`font-serif text-lg tracking-[0.18em] font-semibold uppercase ${
            variant === "gold"
              ? "text-amber-200 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300"
              : variant === "dark"
              ? "text-neutral-900"
              : "text-amber-900"
          }`}
        >
          The Clay Oven
        </span>
        <span
          className={`text-[8.5px] uppercase tracking-[0.35em] mt-1 font-medium ${
            variant === "gold"
              ? "text-amber-400"
              : variant === "dark"
              ? "text-amber-700 font-semibold"
              : "text-warm-grey-600 font-medium"
          }`}
        >
          New Delhi
        </span>
      </div>
    </div>
  );
}
