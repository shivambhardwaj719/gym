"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Flame, Zap, Shield, Sparkles, ChevronRight, X, Clock, Users, Trophy } from "lucide-react";

export interface ProgramItem {
  id: string;
  title: string;
  category: "Strength" | "Fat Loss" | "CrossFit" | "Bodybuilding" | "Combat";
  tagline: string;
  duration: string;
  intensity: "High" | "Maximum" | "Extreme";
  targetGroup: string;
  bgImage: string;
  highlights: string[];
  fullSyllabus: string[];
}

export const PROGRAM_DATA: ProgramItem[] = [
  {
    id: "apex-strength",
    title: "Apex Power & Hypertrophy",
    category: "Strength",
    tagline: "Heavy compound periodization engineered for maximum raw power and muscle thickness.",
    duration: "12-Week Protocol",
    intensity: "Maximum",
    targetGroup: "Powerlifters & Advanced Lifters",
    bgImage: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    highlights: ["RPE Auto-Regulation", "Calibrated Eleiko Barbell Load", "1-on-1 Form Screening"],
    fullSyllabus: [
      "Phase 1: Accumulation & Neural Adaptation (Weeks 1-4)",
      "Phase 2: Heavy Triples & Intensity Peak (Weeks 5-8)",
      "Phase 3: Taper, Max Single Testing & Deload (Weeks 9-12)",
    ],
  },
  {
    id: "fat-shred",
    title: "Metabolic Shred & Conditioning",
    category: "Fat Loss",
    tagline: "High-yield EPOC interval training engineered for rapid fat oxidation without muscle catabolism.",
    duration: "8-Week Protocol",
    intensity: "Extreme",
    targetGroup: "Fat Loss & Athletic Conditioning",
    bgImage: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=800&q=80",
    highlights: ["Heart Rate Telemetry Zone 4", "Air Bike Sprints", "Sled Pushes & Rope Slams"],
    fullSyllabus: [
      "Phase 1: Glycogen Depletion & Aerobic Base (Weeks 1-3)",
      "Phase 2: Lactic Threshold Ramp & Tabata Circuit (Weeks 4-6)",
      "Phase 3: Peak Fat Oxidation & Body Comp Reveal (Weeks 7-8)",
    ],
  },
  {
    id: "crossfit-arena",
    title: "CrossFit & Functional Warfare",
    category: "CrossFit",
    tagline: "Olympic weightlifting meets high-volume gymnastic endurance in our 4,000 sq ft rig arena.",
    duration: "Ongoing Membership",
    intensity: "Maximum",
    targetGroup: "Competitive Functional Athletes",
    bgImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    highlights: ["Daily WOD Leaderboards", "Ring Muscle-Up Progressions", "Snatch & Clean Mastery"],
    fullSyllabus: [
      "Daily Skill & Movement Primer (15 Min)",
      "Heavy Lift Strength Component (20 Min)",
      "High-Intensity WOD Workout of the Day (25 Min)",
    ],
  },
  {
    id: "pro-bodybuilding",
    title: "Aesthetic Olympia Bodybuilding",
    category: "Bodybuilding",
    tagline: "High-volume targeted isolation, peak tension angles, and muscle fiber separation.",
    duration: "16-Week Prep Track",
    intensity: "High",
    targetGroup: "Bodybuilders & Physique Athletes",
    bgImage: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
    highlights: ["Symmetry & Proportion Profiling", "Intra-set Occlusion Training", "Pose Coaching"],
    fullSyllabus: [
      "V-Taper Upper Body Specialization",
      "Quad Sweep & Posterior Chain Hypertrophy",
      "Peak Conditioning & Posing Routine Refinement",
    ],
  },
  {
    id: "combat-boxing",
    title: "Strike Force Combat & Boxing",
    tagline: "Heavy bag rounds, focus mitt footwork, and core trunk rotation with championship fighters.",
    category: "Combat",
    duration: "10-Week Camp",
    intensity: "Extreme",
    targetGroup: "Striking & Endurance Enthusiasts",
    bgImage: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80",
    highlights: ["Pro Leather Heavy Bags", "Speed Bag Coordination", "Conditioning Sparring"],
    fullSyllabus: [
      "Stance, Footwork & Combination Mechanics",
      "12-Round Heavy Bag Power Conditioning",
      "Defensive Slip & Core Rotational Power",
    ],
  },
];

export default function ProgramsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalProgram, setActiveModalProgram] = useState<ProgramItem | null>(null);

  const categories = ["All", "Strength", "Fat Loss", "CrossFit", "Bodybuilding", "Combat"];

  const filteredPrograms = PROGRAM_DATA.filter(
    (p) => selectedCategory === "All" || p.category === selectedCategory
  );

  return (
    <section id="programs" className="py-24 bg-[#09090B] relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#C1121F]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // ELITE TRAINING MODULES
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            WORLD-CLASS PERFORMANCE DISCIPLINES
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Choose your specialized athletic discipline. Every program is built upon exercise science, bio-mechanics, and periodized overload.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-[#C1121F] text-white shadow-lg shadow-[#C1121F]/30"
                    : "bg-[#121216] text-gray-400 border border-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((prog) => (
              <motion.div
                key={prog.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl overflow-hidden bg-[#121216] border border-white/10 glass-card flex flex-col justify-between hover:border-[#C1121F]/60 transition-all duration-500 shadow-xl"
              >
                {/* Image Banner */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={prog.bgImage}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/50 to-transparent" />

                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#C1121F] text-white shadow-md">
                      {prog.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-black/60 backdrop-blur-md text-gray-300 border border-white/10">
                      {prog.intensity} Intensity
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-2xl font-bold font-display text-white uppercase tracking-wide group-hover:text-[#C1121F] transition-colors mb-2">
                      {prog.title}
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed mb-6">
                      {prog.tagline}
                    </p>

                    <div className="space-y-2 mb-6">
                      {prog.highlights.map((high, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                          <Flame className="w-3.5 h-3.5 text-[#C1121F] shrink-0" />
                          <span>{high}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveModalProgram(prog)}
                    className="w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-[#C1121F] hover:border-[#C1121F] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg"
                  >
                    View Program Syllabus <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Program Detail Modal */}
      <AnimatePresence>
        {activeModalProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-2xl p-8 rounded-3xl bg-[#121216] border border-white/15 shadow-2xl glass-card relative overflow-hidden"
            >
              <button
                onClick={() => setActiveModalProgram(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-mono uppercase text-[#C1121F]">
                {activeModalProgram.category} Protocol
              </span>
              <h3 className="text-3xl font-extrabold font-display text-white uppercase mt-1 mb-3">
                {activeModalProgram.title}
              </h3>

              <div className="flex flex-wrap gap-4 mb-6 text-xs text-gray-400 font-mono">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5">
                  <Clock className="w-3.5 h-3.5 text-[#C1121F]" /> {activeModalProgram.duration}
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5">
                  <Users className="w-3.5 h-3.5 text-[#C1121F]" /> {activeModalProgram.targetGroup}
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#C1121F]/20 text-[#C1121F]">
                  <Trophy className="w-3.5 h-3.5" /> {activeModalProgram.intensity} Intensity
                </span>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                {activeModalProgram.tagline}
              </p>

              <h4 className="text-xs font-mono uppercase text-gray-400 mb-3">
                Periodized Program Syllabus Phases:
              </h4>
              <div className="space-y-3 mb-8">
                {activeModalProgram.fullSyllabus.map((phase, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-gray-200 font-medium flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#C1121F]/20 text-[#C1121F] flex items-center justify-center font-mono font-bold shrink-0">
                      {idx + 1}
                    </div>
                    <span>{phase}</span>
                  </div>
                ))}
              </div>

              <a
                href="#membership"
                onClick={() => setActiveModalProgram(null)}
                className="w-full py-4 rounded-2xl bg-[#C1121F] hover:bg-[#E5383B] text-white text-center font-semibold text-sm uppercase tracking-wider block transition-all shadow-xl shadow-[#C1121F]/30"
              >
                Enroll In This Program
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
