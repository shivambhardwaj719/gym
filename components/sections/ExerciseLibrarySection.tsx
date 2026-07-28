"use client";

import ExerciseVisualizer3D from "@/components/3d/ExerciseVisualizer3D";

export default function ExerciseLibrarySection() {
  return (
    <section className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // MASTER MOVEMENT DATABASE
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            3D EXERCISE DEMO & FORM LIBRARY
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Master the execution of core lifts with real-time pose motion trajectories, primary driver activation metrics, and form cues.
          </p>
        </div>

        <ExerciseVisualizer3D />
      </div>
    </section>
  );
}
