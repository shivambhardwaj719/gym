"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Flame, CheckCircle, Search, Target, Zap, Dumbbell, ShieldCheck } from "lucide-react";

export interface ExerciseItem {
  id: string;
  name: string;
  category: "Chest" | "Back" | "Legs" | "Shoulders" | "Arms";
  difficulty: "Intermediate" | "Advanced" | "All Levels";
  primaryMuscle: string;
  secondaryMuscles: string[];
  recommendedSets: string;
  mechanics: string;
  imageUrl: string;
  gifUrl?: string;
  proTips: string[];
  commonMistakes: string[];
}

export const EXERCISE_DATABASE: ExerciseItem[] = [
  {
    id: "bench-press",
    name: "Barbell Bench Press",
    category: "Chest",
    difficulty: "Intermediate",
    primaryMuscle: "Pectoralis Major (85%)",
    secondaryMuscles: ["Anterior Deltoids (60%)", "Triceps Brachii (50%)", "Serratus Anterior (40%)"],
    recommendedSets: "4 Sets x 6 - 8 Reps",
    mechanics: "Horizontal Push Compound",
    imageUrl: "/images/bench_press_silhouette.png",
    gifUrl: "/images/barbell-bench-press.gif",
    proTips: [
      "Retract and depress scapula firmly into the bench pad",
      "Lower barbell to mid-sternum with a 45° elbow tuck",
      "Plant feet firmly and push ground for leg drive tension",
      "Squeeze pectorals together at full lockout position"
    ],
    commonMistakes: [
      "Flaring elbows wide to 90 degrees risking shoulder impingement",
      "Bouncing barbell explosively off sternum",
      "Lifting hips off bench during heavy press"
    ],
  },
  {
    id: "deadlift",
    name: "Conventional Barbell Deadlift",
    category: "Back",
    difficulty: "Advanced",
    primaryMuscle: "Posterior Chain & Erector Spinae (95%)",
    secondaryMuscles: ["Gluteus Maximus (90%)", "Hamstrings (85%)", "Forearm Grip (80%)"],
    recommendedSets: "3 Sets x 5 Reps",
    mechanics: "Hip Hinge Power Compound",
    imageUrl: "/images/deadlift_silhouette.png",
    gifUrl: "/images/conventional-barbell-deadlift.gif",
    proTips: ["Pull slack out of barbell before lifting", "Engage lats by pulling bar into shins", "Push the floor away through mid-foot"],
    commonMistakes: ["Rounding lumbar spine", "Hitching bar over knees"],
  },
  {
    id: "squat",
    name: "Barbell Back Squat",
    category: "Legs",
    difficulty: "Advanced",
    primaryMuscle: "Quadriceps Femoris (90%)",
    secondaryMuscles: ["Gluteus Maximus (85%)", "Core Stabilizers (75%)"],
    recommendedSets: "4 Sets x 6 - 10 Reps",
    mechanics: "Vertical Knee Hinge Compound",
    imageUrl: "/images/bench_press_silhouette.png",
    gifUrl: "/images/barbell-back-squat.gif",
    proTips: ["Break at hips and knees simultaneously", "Keep chest proud and spine neutral", "Squat parallel or slightly below 90°"],
    commonMistakes: ["Knees caving inward (valgus collapse)", "Rising hips faster than chest"],
  },
  {
    id: "overhead-press",
    name: "Seated Heavy Dumbbell Press",
    category: "Shoulders",
    difficulty: "Intermediate",
    primaryMuscle: "Deltoid Triad (88%)",
    secondaryMuscles: ["Upper Pectorals (45%)", "Triceps (65%)"],
    recommendedSets: "4 Sets x 8 - 12 Reps",
    mechanics: "Vertical Overhead Push",
    imageUrl: "/images/bench_press_silhouette.png",
    gifUrl: "/images/seated-dumble-press.gif",
    proTips: ["Press dumbbells in slight arc toward center", "Avoid excessive lower back arching", "Keep forearms perpendicular to ground"],
    commonMistakes: ["Pressing in front instead of directly overhead", "Partial range of motion"],
  },
  {
    id: "incline-flyes",
    name: "Incline Dumbbell Chest Flyes",
    category: "Chest",
    difficulty: "Intermediate",
    primaryMuscle: "Upper Pectoralis (90%)",
    secondaryMuscles: ["Anterior Deltoid (50%)", "Biceps Short Head (30%)"],
    recommendedSets: "3 Sets x 10 - 12 Reps",
    mechanics: "Incline Adduction Isolated",
    imageUrl: "/images/bench_press_silhouette.png",
    gifUrl: "/images/inclined-dumble-chest-flies.gif",
    proTips: ["Maintain fixed slight bend in elbows", "Focus on squeezing chest at apex"],
    commonMistakes: ["Bending elbows too much turning it into a press", "Over-stretching bottom range"],
  },
  {
    id: "lat-pulldown",
    name: "Wide-Grip Lat Pulldown",
    category: "Back",
    difficulty: "All Levels",
    primaryMuscle: "Latissimus Dorsi (92%)",
    secondaryMuscles: ["Rhomboids (70%)", "Biceps Brachii (60%)"],
    recommendedSets: "4 Sets x 10 - 12 Reps",
    mechanics: "Vertical Traction Pull",
    imageUrl: "/images/deadlift_silhouette.png",
    gifUrl: "/images/wide-grip-lat-pulldown.gif",
    proTips: ["Drive elbows down toward hip bones", "Slight torso lean back (15 degrees)"],
    commonMistakes: ["Swinging body momentum", "Pulling bar down behind neck"],
  },
];

export default function ExerciseVisualizer3D() {
  const [selectedExercise, setSelectedExercise] = useState<ExerciseItem>(EXERCISE_DATABASE[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredExercises = EXERCISE_DATABASE.filter(
    (ex) =>
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Search & Category Filter Header */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search exercises by name or muscle..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#121216] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C1121F] transition-colors shadow-inner"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", "Chest", "Back", "Legs", "Shoulders"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSearchQuery(cat === "All" ? "" : cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                (searchQuery === "" && cat === "All") || searchQuery.toLowerCase() === cat.toLowerCase()
                  ? "bg-[#C1121F] text-white font-bold border border-[#C1121F] shadow-lg shadow-[#C1121F]/30"
                  : "bg-white/5 border border-white/10 hover:border-[#C1121F] text-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Visualizer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cinematic Motion HUD Box (Left 7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Main Visualizer Screen Container */}
          <div className="relative rounded-3xl bg-[#0d0d12] border border-white/15 p-4 shadow-[0_0_50px_rgba(193,18,31,0.12)] overflow-hidden flex flex-col justify-between min-h-[460px] max-h-[540px]">
            {/* Ambient Red Glow Layer */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(193,18,31,0.12)_0%,transparent_70%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.3)_0%,transparent_30%,transparent_70%,rgba(0,0,0,0.5)_100%)] pointer-events-none z-10" />

            {/* Top Control Bar Header */}
            <div className="relative z-20 flex items-center justify-between gap-2 p-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#C1121F]/20 border border-[#C1121F]/40 text-[#C1121F] text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                  <Activity className="w-3.5 h-3.5 animate-pulse" /> LIVE MOTION HUD
                </span>
                <span className="px-3 py-1 rounded-full bg-black/60 border border-white/10 text-gray-300 text-xs font-mono">
                  {selectedExercise.difficulty}
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-black/60 border border-white/10 text-xs font-mono text-gray-400">
                {selectedExercise.recommendedSets}
              </span>
            </div>

            {/* Central High-Resolution GIF Display */}
            <div className="relative z-10 flex-1 flex items-center justify-center my-2 p-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedExercise.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="relative rounded-2xl overflow-hidden bg-white shadow-2xl border border-white/20 max-w-full flex items-center justify-center"
                >
                  <img
                    src={selectedExercise.gifUrl || selectedExercise.imageUrl}
                    alt={selectedExercise.name}
                    className="max-h-[380px] w-auto object-contain rounded-2xl p-1"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom HUD Telemetry Overlay Bar */}
            <div className="relative z-20 flex items-center justify-between gap-3 p-2 bg-black/70 backdrop-blur-md rounded-2xl border border-white/10">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#C1121F]" />
                <span className="text-xs font-mono text-white font-bold uppercase tracking-wide">
                  {selectedExercise.name}
                </span>
              </div>
              <div className="text-[11px] font-mono text-gray-400 truncate">
                <span className="text-[#C1121F] font-semibold">TARGET:</span> {selectedExercise.primaryMuscle}
              </div>
            </div>
          </div>
        </div>

        {/* Exercise Details & Form Guide (Right 5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Detail Info Card */}
          <div className="p-6 rounded-3xl bg-[#121216] border border-white/10 glass-card shadow-xl">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
              <img
                src={selectedExercise.imageUrl}
                alt={selectedExercise.name}
                className="w-12 h-12 rounded-xl object-cover border border-[#C1121F]/50 shadow-md shrink-0 bg-white"
              />
              <div>
                <h3 className="text-xl font-extrabold font-display text-white uppercase tracking-wider">
                  {selectedExercise.name}
                </h3>
                <div className="text-xs text-[#C1121F] font-mono font-semibold">
                  {selectedExercise.mechanics}
                </div>
              </div>
            </div>

            {/* Muscle Breakdown */}
            <div className="mb-4 space-y-2">
              <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">Primary Driver</div>
              <div className="p-3 rounded-xl bg-[#C1121F]/15 border border-[#C1121F]/30 text-xs font-semibold text-white flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#C1121F]" />
                {selectedExercise.primaryMuscle}
              </div>
            </div>

            <div className="mb-5 space-y-2">
              <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">Synergist Assistance</div>
              <div className="flex flex-wrap gap-2">
                {selectedExercise.secondaryMuscles.map((sec, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-900 text-zinc-300 border border-zinc-700/80"
                  >
                    {sec}
                  </span>
                ))}
              </div>
            </div>

            {/* Pro Form Cues */}
            <div>
              <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Biomechanical Form Cues</div>
              <div className="space-y-2">
                {selectedExercise.proTips.map((tip, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-300 bg-white/5 p-2 rounded-xl border border-white/5">
                    <CheckCircle className="w-3.5 h-3.5 text-[#C1121F] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Exercise Selection Grid with Image Thumbnails */}
          <div className="grid grid-cols-2 gap-2.5">
            {filteredExercises.map((ex) => (
              <button
                key={ex.id}
                onClick={() => setSelectedExercise(ex)}
                className={`p-2.5 rounded-2xl text-xs font-medium flex items-center gap-2.5 text-left transition-all ${
                  selectedExercise.id === ex.id
                    ? "bg-[#C1121F] text-white font-semibold shadow-lg shadow-[#C1121F]/30 border border-[#C1121F]"
                    : "bg-[#121216] text-gray-300 border border-white/10 hover:border-white/20 hover:bg-white/5"
                }`}
              >
                <img
                  src={ex.imageUrl}
                  alt={ex.name}
                  className="w-9 h-9 rounded-lg object-cover shrink-0 border border-white/10 bg-white p-0.5"
                />
                <div className="truncate">
                  <div className="truncate font-bold font-display uppercase tracking-wide leading-tight">
                    {ex.name}
                  </div>
                  <div className={`text-[10px] font-mono truncate ${selectedExercise.id === ex.id ? "text-white/80" : "text-gray-400"}`}>
                    {ex.category}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
