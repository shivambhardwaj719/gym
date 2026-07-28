"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown, Play, Flame, ShieldCheck, Zap } from "lucide-react";
import HeroCanvas from "@/components/3d/HeroCanvas";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen pt-36 sm:pt-40 lg:pt-44 pb-20 flex items-center justify-center overflow-hidden bg-[#09090B] carbon-pattern">
      {/* Dynamic Background Crimson Aura Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#C1121F]/20 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-[600px] h-[600px] bg-[#E5383B]/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-10 right-1/3 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Column: Agency Typography & High Impact Action */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Glowing Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C1121F]/15 border border-[#C1121F]/50 mb-6 shadow-lg shadow-[#C1121F]/20"
          >
            <Flame className="w-4 h-4 text-[#C1121F] animate-bounce" />
            <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              NEXT-GEN LUXURY ATHLETIC CLUB // 3D HYPER-SIMULATION
            </span>
          </motion.div>

          {/* Staggered Heading */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold font-display uppercase tracking-tight text-white leading-[0.88] mb-6 drop-shadow-2xl">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="block"
            >
              FORGE YOUR
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="block text-gradient-crimson text-glow-red"
            >
              STRONGEST
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="block text-white"
            >
              SELF.
            </motion.span>
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="text-lg sm:text-xl text-gray-300 font-normal max-w-xl leading-relaxed mb-8"
          >
            Unleash raw power inside an ultra-exclusive 25,000 sq ft performance sanctuary. Featuring interactive 3D biomechanics, Eleiko competition rigs, and hyperbaric recovery spas.
          </motion.p>

          {/* CTA Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#membership"
              className="w-full sm:w-auto px-9 py-4.5 rounded-2xl bg-[#C1121F] hover:bg-[#E5383B] text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_35px_rgba(193,18,31,0.5)] flex items-center justify-center gap-3 hover:scale-[1.04]"
            >
              Claim Pass <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#muscle-3d"
              className="w-full sm:w-auto px-8 py-4.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#C1121F] text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-3 glass-panel hover:scale-[1.02]"
            >
              <Play className="w-4 h-4 text-[#C1121F] fill-[#C1121F]" /> 3D Muscle Visualizer
            </a>
          </motion.div>

          {/* Trust Metric Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center gap-8 text-gray-400"
          >
            <div>
              <div className="text-3xl font-black font-display text-white text-glow-red">25,000</div>
              <div className="text-[11px] font-mono uppercase text-gray-400">Sq Ft Performance Arena</div>
            </div>
            <div className="h-8 w-px bg-white/10 hidden sm:block" />
            <div>
              <div className="text-3xl font-black font-display text-white">45+</div>
              <div className="text-[11px] font-mono uppercase text-gray-400">Master CSCS Coaches</div>
            </div>
            <div className="h-8 w-px bg-white/10 hidden sm:block" />
            <div>
              <div className="text-3xl font-black font-display text-[#C1121F]">60 FPS</div>
              <div className="text-[11px] font-mono uppercase text-gray-400">Real-Time WebGL Canvas</div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: 3D Interactive WebGL Canvas Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="lg:col-span-5 h-[520px] lg:h-[640px] relative rounded-3xl overflow-hidden glass-card border border-white/15 shadow-[0_0_60px_rgba(0,0,0,0.8)] border-gradient-crimson"
        >
          <HeroCanvas />

          {/* Floating Live Telemetry Badge */}
          <div className="absolute top-4 left-4 z-20 px-3.5 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center gap-2 text-[11px] font-mono text-white">
            <span className="w-2 h-2 rounded-full bg-[#C1121F] animate-ping" />
            <span>REAL-TIME 3D ORBIT ACTIVE</span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-none p-3.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-between text-xs text-gray-300">
            <span className="font-mono text-gray-300 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#C1121F]" /> Drag canvas to rotate camera
            </span>
            <span className="text-[#C1121F] font-bold font-mono">APEX ENGINE v4.2</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs font-mono uppercase text-gray-400 hover:text-[#C1121F] transition-colors"
      >
        <span>Scroll To Discover</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#C1121F]" />
      </motion.a>
    </section>
  );
}
