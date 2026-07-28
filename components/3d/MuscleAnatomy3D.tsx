"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Flame, Target, Zap, ChevronRight, Sparkles, Activity } from "lucide-react";

export interface MuscleGroup {
  id: string;
  name: string;
  category: "Upper Push" | "Upper Pull" | "Core" | "Lower Body";
  targetExercises: string[];
  equipmentRequired: string[];
  stimulusRating: number;
  recommendedReps: string;
  description: string;
  coordinates: { x: number; y: number };
  svgHighlight: string;
}

export const MUSCLE_DATA: MuscleGroup[] = [
  {
    id: "chest",
    name: "Pectoralis Major (Chest)",
    category: "Upper Push",
    targetExercises: ["Incline Barbell Bench Press", "Weighted Cable Flyes", "Heavy Dumbbell Press"],
    equipmentRequired: ["Olympic Barbell", "Cable Crossover", "Adjustable Bench"],
    stimulusRating: 9.6,
    recommendedReps: "6 - 12 Reps",
    description: "Primary driver for upper body pressing power. Focused activation creates full upper chest density and lateral fiber separation.",
    coordinates: { x: 50, y: 32 },
    svgHighlight: "M 75 80 Q 100 95 125 80 L 125 110 Q 100 120 75 110 Z",
  },
  {
    id: "shoulders",
    name: "Deltoids (Shoulders)",
    category: "Upper Push",
    targetExercises: ["Seated Overhead Dumbbell Press", "Cable Lateral Raises", "Face Pulls"],
    equipmentRequired: ["Dumbbells", "Cable Station", "Rope Attachment"],
    stimulusRating: 9.4,
    recommendedReps: "8 - 15 Reps",
    description: "Creates 3D capped shoulder aesthetic. Deltoid heads require high-tension isolation combined with heavy compound overhead pressing.",
    coordinates: { x: 38, y: 28 },
    svgHighlight: "M 45 75 Q 60 70 70 85 L 55 115 Z",
  },
  {
    id: "biceps",
    name: "Biceps Brachii",
    category: "Upper Pull",
    targetExercises: ["Standing EZ-Bar Curls", "Incline Dumbbell Curls", "Spider Curls"],
    equipmentRequired: ["EZ-Bar", "Dumbbells", "Preacher Bench"],
    stimulusRating: 9.1,
    recommendedReps: "10 - 15 Reps",
    description: "Targeted pull muscle group. Emphasizes peak arm flexion and forearm grip endurance for maximum arm circumference.",
    coordinates: { x: 32, y: 38 },
    svgHighlight: "M 35 115 Q 45 120 42 150 Q 30 145 35 115 Z",
  },
  {
    id: "triceps",
    name: "Triceps Brachii",
    category: "Upper Push",
    targetExercises: ["Heavy Dips", "Overhead Cable Extension", "Close-Grip Bench Press"],
    equipmentRequired: ["Dip Station", "Cable Tower", "Barbell"],
    stimulusRating: 9.3,
    recommendedReps: "8 - 12 Reps",
    description: "Comprises 60% of upper arm mass. Focus on full long-head stretch at elbow extension for explosive pressing power.",
    coordinates: { x: 68, y: 38 },
    svgHighlight: "M 165 115 Q 155 120 158 150 Q 170 145 165 115 Z",
  },
  {
    id: "back",
    name: "Latissimus Dorsi & Traps (Back)",
    category: "Upper Pull",
    targetExercises: ["Weighted Pull-Ups", "Heavy Conventional Deadlifts", "Seated Cable Rows"],
    equipmentRequired: ["Pull-up Rig", "Olympic Barbell", "Row Machine"],
    stimulusRating: 9.8,
    recommendedReps: "6 - 10 Reps",
    description: "The foundation of a V-Taper torso. Heavy rows and lat pulldowns build immense back depth, spinal stability, and grip power.",
    coordinates: { x: 50, y: 25 },
    svgHighlight: "M 70 70 L 130 70 L 140 130 L 60 130 Z",
  },
  {
    id: "abs",
    name: "Rectus Abdominis & Obliques (Core)",
    category: "Core",
    targetExercises: ["Hanging Leg Raises", "Cable Rope Crunches", "Ab Wheel Rollouts"],
    equipmentRequired: ["Ab Wheel", "Cable Rope", "Captain's Chair"],
    stimulusRating: 8.9,
    recommendedReps: "12 - 20 Reps",
    description: "Stabilizes trunk compression during heavy compound lifts. Core training enhances rotational force and abdominal definition.",
    coordinates: { x: 50, y: 46 },
    svgHighlight: "M 80 125 L 120 125 L 115 190 L 85 190 Z",
  },
  {
    id: "quads",
    name: "Quadriceps (Legs)",
    category: "Lower Body",
    targetExercises: ["Barbell Back Squat", "Leg Press", "Bulgarian Split Squats"],
    equipmentRequired: ["Power Cage", "Leg Press Machine", "Dumbbells"],
    stimulusRating: 9.9,
    recommendedReps: "6 - 12 Reps",
    description: "The engine of lower body power. High-volume leg pressing and deep squatting drive maximum hormonal response and leg sweeps.",
    coordinates: { x: 44, y: 65 },
    svgHighlight: "M 75 200 L 98 200 L 95 280 L 78 280 Z",
  },
  {
    id: "glutes",
    name: "Gluteus Maximus & Hamstrings",
    category: "Lower Body",
    targetExercises: ["Barbell Hip Thrusts", "Romanian Deadlifts", "Seated Hamstring Curls"],
    equipmentRequired: ["Hip Thrust Bench", "Olympic Barbell", "Hamstring Curl"],
    stimulusRating: 9.7,
    recommendedReps: "8 - 12 Reps",
    description: "Essential posterior chain muscle group. Maximizes sprint acceleration, vertical leap power, and lower back protection.",
    coordinates: { x: 56, y: 75 },
    svgHighlight: "M 102 200 L 125 200 L 122 280 L 105 280 Z",
  },
];

export default function MuscleAnatomy3D() {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup>(MUSCLE_DATA[0]);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Anatomy Visualizer Canvas Box (Left 6 cols) */}
      <div className="lg:col-span-6 relative flex flex-col items-center justify-center p-8 rounded-3xl bg-[#121216]/95 border border-white/15 glass-panel shadow-2xl min-h-[540px]">
        {/* Header Badges */}
        <div className="w-full flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#C1121F] animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-wider text-gray-300 font-bold">
              3D BIOMECHANICAL HEATMAP
            </span>
          </div>
          <span className="px-3.5 py-1 text-xs font-mono rounded-full bg-[#C1121F] text-white font-bold shadow-lg shadow-[#C1121F]/30">
            {selectedMuscle.category}
          </span>
        </div>

        {/* Anatomical Silhouette & Neon Hotspots */}
        <div className="relative w-full max-w-[360px] h-[460px] flex items-center justify-center">
          {/* Neon Torso SVG Diagram */}
          <svg
            viewBox="0 0 200 360"
            className="w-full h-full text-[#C1121F] drop-shadow-[0_0_20px_rgba(193,18,31,0.3)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {/* Cybernetic Grid Outline */}
            <circle cx="100" cy="35" r="18" stroke="#ffffff" strokeOpacity="0.4" strokeDasharray="3 3" />
            <path d="M92 53 L108 53 L112 65 L88 65 Z" stroke="#ffffff" strokeOpacity="0.5" />
            <path d="M60 70 L140 70 L165 95 L152 140 L132 170 L122 200 L124 265 L116 335 L102 335 L100 220 L98 335 L84 335 L76 265 L78 200 L68 170 L48 140 L35 95 Z" stroke="#ffffff" strokeOpacity="0.4" />

            {/* Active Muscle Highlight Fill */}
            <path
              d={selectedMuscle.svgHighlight}
              fill="#C1121F"
              fillOpacity="0.45"
              stroke="#FF1E27"
              strokeWidth="2"
              className="transition-all duration-500 animate-pulse"
            />
          </svg>

          {/* Target Hotspot Buttons */}
          {MUSCLE_DATA.map((muscle) => {
            const isSelected = selectedMuscle.id === muscle.id;

            return (
              <button
                key={muscle.id}
                onClick={() => setSelectedMuscle(muscle)}
                onMouseEnter={() => setSelectedMuscle(muscle)}
                style={{
                  top: `${muscle.coordinates.y}%`,
                  left: `${muscle.coordinates.x}%`,
                }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-20"
              >
                <div className="relative flex items-center justify-center">
                  {isSelected && (
                    <span className="absolute inline-flex h-12 w-12 rounded-full bg-[#C1121F] opacity-75 animate-ping" />
                  )}

                  <div
                    className={`h-6 w-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                      isSelected
                        ? "bg-[#C1121F] border-white scale-125 shadow-[0_0_25px_#C1121F]"
                        : "bg-[#121216] border-[#C1121F]/70 group-hover:scale-110 group-hover:border-white"
                    }`}
                  >
                    <div
                      className={`h-2 w-2 rounded-full ${
                        isSelected ? "bg-white" : "bg-[#C1121F]"
                      }`}
                    />
                  </div>

                  <span
                    className={`absolute left-full ml-3 whitespace-nowrap px-3 py-1 rounded-lg text-xs font-mono font-bold tracking-wide transition-all duration-200 pointer-events-none ${
                      isSelected
                        ? "bg-[#C1121F] text-white opacity-100 translate-x-0 shadow-xl"
                        : "bg-black/80 text-gray-300 border border-white/10 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  >
                    {muscle.name.split(" ")[0]}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-gray-400 font-mono text-center">
          Tap or hover any anatomical node to inspect biomechanics & exercise targeting.
        </p>
      </div>

      {/* Target Muscle Detail Drawer (Right 6 cols) */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedMuscle.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="p-8 rounded-3xl bg-[#121216] border border-white/15 glass-card relative overflow-hidden shadow-2xl"
          >
            {/* Background Crimson Glow */}
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-[#C1121F]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3.5">
                <div className="p-3.5 rounded-2xl bg-[#C1121F] text-white shadow-lg shadow-[#C1121F]/40">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold font-display text-white tracking-wide uppercase">
                    {selectedMuscle.name}
                  </h3>
                  <span className="text-xs text-[#C1121F] font-mono font-bold">
                    PRIMARY DRIVER // {selectedMuscle.category}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed mb-6">
              {selectedMuscle.description}
            </p>

            {/* Stimulus & Rep Specs */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-3">
                <Flame className="w-5 h-5 text-[#C1121F]" />
                <div>
                  <div className="text-xs text-gray-400 font-mono uppercase">Stimulus Rating</div>
                  <div className="text-xl font-bold text-white font-display text-glow-red">
                    {selectedMuscle.stimulusRating} / 10
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-3">
                <Zap className="w-5 h-5 text-[#C1121F]" />
                <div>
                  <div className="text-xs text-gray-400 font-mono uppercase">Hypertrophy Reps</div>
                  <div className="text-xl font-bold text-white font-display">
                    {selectedMuscle.recommendedReps}
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Lifts */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-gray-300 mb-3 flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-[#C1121F]" /> Master Exercise Progressions
              </h4>
              <div className="space-y-2">
                {selectedMuscle.targetExercises.map((exercise, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#C1121F]/60 transition-colors"
                  >
                    <span className="text-sm font-semibold text-gray-100">{exercise}</span>
                    <ChevronRight className="w-4 h-4 text-[#C1121F]" />
                  </div>
                ))}
              </div>
            </div>

            {/* Required Equipment */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                Required Equipment Suite
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedMuscle.equipmentRequired.map((equip, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-mono bg-white/5 text-gray-200 border border-white/10"
                  >
                    {equip}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
