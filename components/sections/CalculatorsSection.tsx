"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Flame, Activity, Droplets, Scale, Sparkles, CheckCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function CalculatorsSection() {
  const [activeTab, setActiveTab] = useState<"bmi" | "bmr" | "macros" | "water">("bmi");

  // Inputs
  const [weight, setWeight] = useState<number>(75); // kg
  const [height, setHeight] = useState<number>(178); // cm
  const [age, setAge] = useState<number>(26);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [activity, setActivity] = useState<number>(1.55); // moderate
  const [goal, setGoal] = useState<"cut" | "recomp" | "bulk">("recomp");
  const [workoutDuration, setWorkoutDuration] = useState<number>(60); // minutes

  // Calculated Results
  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#C1121F", "#E5383B", "#FFFFFF"],
    });
  };

  // BMI Calculation
  const bmiValue = (weight / Math.pow(height / 100, 2)).toFixed(1);
  const numericBmi = parseFloat(bmiValue);
  let bmiCategory = "Normal Weight";
  let bmiColor = "text-green-400";

  if (numericBmi < 18.5) {
    bmiCategory = "Underweight";
    bmiColor = "text-yellow-400";
  } else if (numericBmi >= 25 && numericBmi < 30) {
    bmiCategory = "Overweight";
    bmiColor = "text-[#C1121F]";
  } else if (numericBmi >= 30) {
    bmiCategory = "Obese Category";
    bmiColor = "text-[#C1121F]";
  }

  // BMR Calculation (Mifflin-St Jeor)
  const bmrBase =
    gender === "male"
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;

  const bmrValue = Math.round(bmrBase);
  const tdeeValue = Math.round(bmrBase * activity);

  // Macro Calculation
  let targetCalories = tdeeValue;
  if (goal === "cut") targetCalories -= 500;
  if (goal === "bulk") targetCalories += 400;

  const proteinGrams = Math.round(weight * 2.2); // 2.2g per kg
  const fatGrams = Math.round((targetCalories * 0.25) / 9);
  const carbGrams = Math.round((targetCalories - (proteinGrams * 4 + fatGrams * 9)) / 4);

  // Water Calculation
  const baseWaterLiters = (weight * 0.035) + (workoutDuration / 60) * 0.6;
  const waterLiters = baseWaterLiters.toFixed(1);

  return (
    <section id="calculators" className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // METABOLIC PROFILING
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            BIOMETRIC FITNESS & METABOLIC CALCULATOR SUITE
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Input your stats to instantly generate personalized caloric targets, macro distributions, hydration requirements, and BMI indices.
          </p>

          {/* Tab Selector */}
          <div className="mt-8 flex flex-wrap gap-2 justify-center">
            {[
              { id: "bmi", label: "BMI Index", icon: Scale },
              { id: "bmr", label: "BMR & TDEE", icon: Flame },
              { id: "macros", label: "Protein & Macros", icon: Activity },
              { id: "water", label: "Hydration Engine", icon: Droplets },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    triggerConfetti();
                  }}
                  className={`px-5 py-2.5 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${
                    activeTab === tab.id
                      ? "bg-[#C1121F] text-white shadow-lg shadow-[#C1121F]/30"
                      : "bg-[#121216] text-gray-400 border border-white/5 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" /> {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inputs Box (Left 6 cols) */}
          <div className="lg:col-span-6 p-8 rounded-3xl bg-[#121216] border border-white/10 glass-card">
            <h3 className="text-xl font-bold font-display uppercase text-white mb-6 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#C1121F]" /> Input Biometric Parameters
            </h3>

            <div className="space-y-6">
              {/* Weight Slider */}
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-300 mb-2">
                  <span>Body Weight</span>
                  <span className="text-[#C1121F] font-bold">{weight} KG ({Math.round(weight * 2.205)} LBS)</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="160"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-[#C1121F] bg-zinc-800 rounded-lg h-2"
                />
              </div>

              {/* Height Slider */}
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-300 mb-2">
                  <span>Height</span>
                  <span className="text-[#C1121F] font-bold">{height} CM ({Math.floor(height / 30.48)}' {Math.round((height % 30.48) / 2.54)}")</span>
                </div>
                <input
                  type="range"
                  min="140"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-[#C1121F] bg-zinc-800 rounded-lg h-2"
                />
              </div>

              {/* Age Slider */}
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-300 mb-2">
                  <span>Age</span>
                  <span className="text-[#C1121F] font-bold">{age} Years</span>
                </div>
                <input
                  type="range"
                  min="16"
                  max="80"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-[#C1121F] bg-zinc-800 rounded-lg h-2"
                />
              </div>

              {/* Gender & Activity Selectors */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5 uppercase">Biological Gender</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGender("male")}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-medium transition-all ${
                        gender === "male"
                          ? "bg-[#C1121F] text-white"
                          : "bg-white/5 text-gray-400 border border-white/10"
                      }`}
                    >
                      Male
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender("female")}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-medium transition-all ${
                        gender === "female"
                          ? "bg-[#C1121F] text-white"
                          : "bg-white/5 text-gray-400 border border-white/10"
                      }`}
                    >
                      Female
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5 uppercase">Activity Multiplier</label>
                  <select
                    value={activity}
                    onChange={(e) => setActivity(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121216] border border-white/10 text-white text-xs focus:outline-none focus:border-[#C1121F]"
                  >
                    <option value={1.2}>Sedentary (Office job)</option>
                    <option value={1.375}>Lightly Active (1-3 days)</option>
                    <option value={1.55}>Moderately Active (3-5 days)</option>
                    <option value={1.725}>Very Active (6-7 days)</option>
                    <option value={1.9}>Extreme Athlete (2x/day)</option>
                  </select>
                </div>
              </div>

              {/* Goal Selector */}
              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1.5 uppercase">Primary Athletic Goal</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "cut", label: "Fat Loss (-500 kcal)" },
                    { id: "recomp", label: "Recomposition" },
                    { id: "bulk", label: "Lean Muscle (+400)" },
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoal(g.id as any)}
                      className={`py-2.5 rounded-xl text-xs font-medium transition-all ${
                        goal === g.id
                          ? "bg-[#C1121F] text-white font-semibold"
                          : "bg-white/5 text-gray-400 border border-white/10"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Output Display Box (Right 6 cols) */}
          <div className="lg:col-span-6 p-8 rounded-3xl bg-[#121216] border border-white/10 glass-panel relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#C1121F]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono uppercase text-[#C1121F] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Live Biometric Report
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-mono bg-white/10 text-white">
                APEX ENGINE v4
              </span>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "bmi" && (
                <motion.div
                  key="bmi"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                    <div className="text-xs font-mono text-gray-400 uppercase">Calculated Body Mass Index</div>
                    <div className="text-6xl font-black font-display text-white text-glow-red mt-2">
                      {bmiValue}
                    </div>
                    <div className={`text-sm font-bold font-mono uppercase mt-2 ${bmiColor}`}>
                      Status: {bmiCategory}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 space-y-2">
                    <div className="font-semibold text-white">APEX Clinical Recommendation:</div>
                    <p>
                      A BMI of {bmiValue} indicates optimal mass-to-height ratio for high-intensity strength training. Pair with 2.2g of protein per kg to optimize muscle protein synthesis.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === "bmr" && (
                <motion.div
                  key="bmr"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                      <div className="text-xs font-mono text-gray-400 uppercase">Basal Metabolic Rate</div>
                      <div className="text-4xl font-black font-display text-white mt-1">
                        {bmrValue} <span className="text-xs font-mono text-[#C1121F]">KCAL</span>
                      </div>
                      <div className="text-[10px] font-mono text-gray-400 mt-1">At Complete Rest</div>
                    </div>

                    <div className="p-6 rounded-2xl bg-[#C1121F]/15 border border-[#C1121F]/30 text-center">
                      <div className="text-xs font-mono text-gray-300 uppercase">Daily TDEE Target</div>
                      <div className="text-4xl font-black font-display text-white mt-1">
                        {tdeeValue} <span className="text-xs font-mono text-white">KCAL</span>
                      </div>
                      <div className="text-[10px] font-mono text-[#C1121F] font-bold mt-1">Maintenance Level</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 space-y-2">
                    <div className="font-semibold text-white">Energy Expenditure Summary:</div>
                    <p>
                      Your body burns {bmrValue} calories daily just maintaining vital functions. With your activity multiplier, your Total Daily Energy Expenditure (TDEE) is {tdeeValue} kcal/day.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === "macros" && (
                <motion.div
                  key="macros"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-4"
                >
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                    <div className="text-xs font-mono text-gray-400 uppercase">Caloric Goal ({goal.toUpperCase()})</div>
                    <div className="text-4xl font-black font-display text-[#C1121F] text-glow-red mt-1">
                      {targetCalories} KCAL / DAY
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                      <div className="text-2xl font-bold font-display text-white">{proteinGrams}G</div>
                      <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">Protein (40%)</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                      <div className="text-2xl font-bold font-display text-white">{carbGrams}G</div>
                      <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">Carbs (35%)</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                      <div className="text-2xl font-bold font-display text-white">{fatGrams}G</div>
                      <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">Fats (25%)</div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "water" && (
                <motion.div
                  key="water"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  <div className="p-6 rounded-2xl bg-[#C1121F]/15 border border-[#C1121F]/40 text-center">
                    <div className="text-xs font-mono text-gray-300 uppercase">Daily Hydration Target</div>
                    <div className="text-6xl font-black font-display text-white text-glow-red mt-2">
                      {waterLiters} <span className="text-xl font-mono text-[#C1121F]">LITERS</span>
                    </div>
                    <div className="text-xs font-mono text-gray-300 mt-2">
                      ({Math.round(parseFloat(waterLiters) * 33.814)} Fl Oz)
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 space-y-2">
                    <div className="font-semibold text-white">Hydration Protocol:</div>
                    <p>
                      Consume 500ml upon waking, 750ml during workout training, and distribute the remaining {waterLiters}L steadily throughout the day.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
