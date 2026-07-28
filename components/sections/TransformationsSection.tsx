"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, Play, Quote, Trophy, ArrowRight } from "lucide-react";

export default function TransformationsSection() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  return (
    <section className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // PROVEN TRANSFORMATION ENGINE
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            REAL ATHLETES. UNSTOPPABLE RESULTS.
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Drag the interactive slider to reveal real body transformations achieved through APEX ELITE protocols.
          </p>
        </div>

        {/* Before / After Slider Showcase Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Slider Element (Left 7 Cols) */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative h-[480px] rounded-3xl overflow-hidden glass-card border border-white/10 shadow-2xl cursor-ew-resize select-none"
            >
              {/* After Image (Background) */}
              <img
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80"
                alt="After Transformation"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#C1121F] text-white">
                AFTER (Week 16)
              </span>

              {/* Before Image (Clipped Overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80"
                  alt="Before Transformation"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: containerRef.current ? containerRef.current.clientWidth : "100%" }}
                />
                <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-mono uppercase bg-black/70 text-white border border-white/20">
                  BEFORE (Week 01)
                </span>
              </div>

              {/* Draggable Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white z-20 pointer-events-none shadow-[0_0_15px_#C1121F]"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#C1121F] border-2 border-white shadow-xl flex items-center justify-center text-white text-xs font-bold">
                  ↔
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 font-mono text-center mt-3">
              Drag mouse or touch left/right to compare transformation before and after.
            </p>
          </div>

          {/* Member Testimonial Card (Right 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-8 rounded-3xl bg-[#121216] border border-white/10 glass-card">
              <Quote className="w-8 h-8 text-[#C1121F] mb-4 opacity-80" />
              <p className="text-base text-gray-200 leading-relaxed italic mb-6">
                "APEX ELITE completely altered my mindset and body composition. The 3D biomechanical screening caught alignment flaws that had held back my deadlift for years. In 16 weeks, I dropped 8% body fat while adding 45 LBS to my total."
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <div className="text-lg font-bold font-display text-white uppercase">Dominic Vance</div>
                  <div className="text-xs text-[#C1121F] font-mono">Tier II Apex Member • 16 Weeks</div>
                </div>

                <div className="p-3 rounded-2xl bg-[#C1121F]/15 border border-[#C1121F]/30 text-right">
                  <div className="text-xl font-black font-display text-white">-24 LBS</div>
                  <div className="text-[10px] font-mono text-gray-400 uppercase">Body Fat Lost</div>
                </div>
              </div>
            </div>

            {/* Verified Metrics Badges */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                <div className="text-xl font-black font-display text-[#C1121F]">+18 LBS</div>
                <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">Lean Mass</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                <div className="text-xl font-black font-display text-white">-9.4%</div>
                <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">Body Fat</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                <div className="text-xl font-black font-display text-[#C1121F]">+65 LBS</div>
                <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">Squat Max</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
