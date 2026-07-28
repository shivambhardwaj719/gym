"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles, Volume2, ShieldCheck, MapPin, ArrowRight } from "lucide-react";

export interface ZoneItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  sqft: string;
  amenities: string[];
  hotspots: { title: string; x: number; y: number }[];
}

export const TOUR_ZONES: ZoneItem[] = [
  {
    id: "heavy-pit",
    name: "Zone 01: Heavy Dumbbell & Iron Pit",
    tagline: "Custom calibrated dumbbells from 5 lbs up to 150 lbs, Eleiko competition benches, and sound-absorbing rubber flooring.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    sqft: "7,500 SQ FT",
    amenities: ["Rubberized Deadlift Platforms", "Custom Laser-Cut Power Cages", "Magnetized Dumbbell Racks"],
    hotspots: [
      { title: "Calibrated Eleiko Plates", x: 30, y: 55 },
      { title: "Heavy Dumbbell Rack (150 LBS)", x: 70, y: 65 },
    ],
  },
  {
    id: "crossfit-rig",
    name: "Zone 02: CrossFit & Functional Arena",
    tagline: "4,000 sq ft turf track, wall ball targets, high-ring pull-up rigs, Concept2 Rowers, and Air Bikes.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    sqft: "4,000 SQ FT",
    amenities: ["Concept2 Ergometers", "Competition Plyo Boxes", "Sled Dragging Turf Track"],
    hotspots: [
      { title: "Rogue Monster Rig", x: 45, y: 40 },
      { title: "Sled Sprint Track", x: 80, y: 75 },
    ],
  },
  {
    id: "cryo-spa",
    name: "Zone 03: Hyperbaric Spa & Cryo Plunge",
    tagline: "38°F filtration cold plunge tanks, 180°F Cedarwood Infrared Saunas, and Normatec compression suites.",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80",
    sqft: "5,000 SQ FT",
    amenities: ["Twin Cryo Plunges", "Infrared Sauna Cabins", "Hyperbaric Oxygen Chamber"],
    hotspots: [
      { title: "38°F Cold Plunge Tank", x: 25, y: 60 },
      { title: "Cedar Infrared Sauna", x: 75, y: 50 },
    ],
  },
  {
    id: "fuel-bar",
    name: "Zone 04: Fuel & Supplement Lounge",
    tagline: "Cold-pressed juices, organic Whey Isolate shakes, pre-workout espresso bar, and meal prep chillers.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    sqft: "3,500 SQ FT",
    amenities: ["Grass-Fed Whey Bar", "Macro-Engineered Meals", "High-Speed Fiber Wi-Fi Lounge"],
    hotspots: [
      { title: "Organic Protein Station", x: 50, y: 50 },
    ],
  },
];

export default function VirtualTourSection() {
  const [activeZone, setActiveZone] = useState<ZoneItem>(TOUR_ZONES[0]);

  return (
    <section id="virtual-tour" className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // IMMERSIVE WALKTHROUGH
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            VIRTUAL 360° GYM EXPERIENCE TOUR
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Explore every corner of APEX ELITE. Switch between specialized training arenas, recovery spas, and fuel bars.
          </p>

          {/* Zone Selector Pills */}
          <div className="mt-8 flex flex-wrap gap-2 justify-center">
            {TOUR_ZONES.map((zone) => (
              <button
                key={zone.id}
                onClick={() => setActiveZone(zone)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeZone.id === zone.id
                    ? "bg-[#C1121F] text-white shadow-lg shadow-[#C1121F]/30"
                    : "bg-[#121216] text-gray-400 border border-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                {zone.name.split(":")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Panoramic Viewer Box */}
        <div className="relative rounded-3xl overflow-hidden bg-[#121216] border border-white/10 glass-panel shadow-2xl min-h-[500px] flex flex-col justify-end">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeZone.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 z-0"
            >
              <img
                src={activeZone.image}
                alt={activeZone.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-black/40 to-black/20" />
            </motion.div>
          </AnimatePresence>

          {/* Hotspot Markers */}
          {activeZone.hotspots.map((spot, idx) => (
            <div
              key={idx}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className="absolute z-20 transform -translate-x-1/2 -translate-y-1/2 group"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-[#C1121F] opacity-75 animate-ping" />
                <div className="h-5 w-5 rounded-full bg-[#C1121F] border-2 border-white shadow-lg shadow-[#C1121F] flex items-center justify-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                </div>
                <div className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {spot.title}
                </div>
              </div>
            </div>
          ))}

          {/* Bottom Info Bar Overlay */}
          <div className="relative z-10 p-8 glass-card border-t border-white/10 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-md text-[10px] font-mono bg-[#C1121F] text-white">
                  {activeZone.sqft}
                </span>
                <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-[#C1121F]" /> 360° Interactive Environment
                </span>
              </div>
              <h3 className="text-2xl font-bold font-display uppercase text-white">
                {activeZone.name}
              </h3>
              <p className="text-xs text-gray-300 mt-1">
                {activeZone.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeZone.amenities.map((am, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono bg-white/5 border border-white/10 text-gray-300 flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C1121F]" /> {am}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
