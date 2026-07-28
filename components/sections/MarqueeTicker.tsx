"use client";

import { Flame } from "lucide-react";

export default function MarqueeTicker() {
  const marqueeItems = [
    "APEX ATHLETICS",
    "HYPER RECOVERY SPA",
    "UNSTOPPABLE STRENGTH",
    "REAL-TIME 3D ANALYTICS",
    "PRIVATE COACHING",
    "OLYMPIC POWERLIFTING",
    "BIO-METRIC OPTIMIZATION",
    "FORGE YOUR LEGACY",
  ];

  return (
    <div className="w-full bg-[#121216] border-y border-white/10 py-5 overflow-hidden relative">
      {/* Gradient Fades on Edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#09090B] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#09090B] to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-6">
            <span className="text-2xl font-extrabold font-display uppercase tracking-widest text-gray-300 hover:text-[#C1121F] transition-colors">
              {item}
            </span>
            <Flame className="w-4 h-4 text-[#C1121F] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
