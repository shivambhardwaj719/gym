"use client";

import EquipmentViewer3D from "@/components/3d/EquipmentViewer3D";

export default function EquipmentSection() {
  return (
    <section id="equipment" className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // COMMERCIAL GRADE SHOWROOM
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            VIRTUAL 3D GYM EQUIPMENT SHOWROOM
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Rotate and inspect our commercial-grade Rogue & Eleiko strength machinery with physical 3D materials and technical spec sheets.
          </p>
        </div>

        <EquipmentViewer3D />
      </div>
    </section>
  );
}
