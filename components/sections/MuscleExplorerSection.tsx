"use client";

import MuscleAnatomy3D from "@/components/3d/MuscleAnatomy3D";

export default function MuscleExplorerSection() {
  return (
    <section id="muscle-3d" className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // BIOMECHANICAL ANALYTICS
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            INTERACTIVE 3D MUSCLE ANATOMY EXPLORER
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Select any muscle group on the interactive 3D visualizer to inspect exercise targeting, optimal rep ranges, and movement biomechanics.
          </p>
        </div>

        <MuscleAnatomy3D />
      </div>
    </section>
  );
}
