"use client";

import { motion } from "framer-motion";
import { Award, Zap, ShieldCheck, Trophy, ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  const stats = [
    { label: "Square Footage", value: "25,000+", subtext: "State-of-the-Art Arena" },
    { label: "Elite Coaches", value: "45+", subtext: "IFBB & CSCS Certified" },
    { label: "Goal Success Rate", value: "99.8%", subtext: "Verified Transformations" },
    { label: "Active Members", value: "12,500+", subtext: "Global Athlete Network" },
  ];

  const features = [
    {
      icon: Award,
      title: "Commercial-Grade Rogue Equipment",
      description: "Custom laser-cut power cages, Eleiko calibrated competition plates, and custom knurled bars.",
    },
    {
      icon: Zap,
      title: "3D Biomechanical Muscle Tracking",
      description: "Every member receives real-time motion capture and hypertrophy load distribution analysis.",
    },
    {
      icon: ShieldCheck,
      title: "Hyperbaric & Cold Plunge Spa",
      description: "Infrared saunas, 38°F cryo cold plunges, and compression recovery lounges.",
    },
    {
      icon: Trophy,
      title: "Private Bespoke Coaching",
      description: "1-on-1 personalized nutrition protocols, metabolic profiling, and movement screening.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#09090B] relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-[#C1121F]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Tag */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // THE APEX STANDARD
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display uppercase tracking-tight text-white max-w-3xl">
            DESIGNED FOR THOSE WHO REFUSE TO MEDIOCRE
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl">
            Apex Elite is not a standard commercial gym. It is an ultra-exclusive athletic sanctuary engineered for peak physical output, mental fortitude, and aesthetic excellence.
          </p>
        </div>

        {/* Grid Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
          {/* Visual Showcase (Left 6 Cols) */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative h-64 rounded-3xl overflow-hidden glass-card border border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80"
                  alt="Apex Elite Heavy Lifting Zone"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs font-mono text-[#C1121F]">ZONE 01</div>
                  <div className="text-sm font-bold font-display uppercase">Heavy Dumbbell Pit</div>
                </div>
              </div>

              <div className="relative h-44 rounded-3xl overflow-hidden glass-card border border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80"
                  alt="CrossFit Arena"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-xs font-mono text-[#C1121F]">ZONE 02</div>
                  <div className="text-sm font-bold font-display uppercase">CrossFit Rig Arena</div>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="relative h-44 rounded-3xl overflow-hidden glass-card border border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80"
                  alt="Hyperbaric Spa"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-xs font-mono text-[#C1121F]">ZONE 03</div>
                  <div className="text-sm font-bold font-display uppercase">Recovery & Spa</div>
                </div>
              </div>

              <div className="relative h-64 rounded-3xl overflow-hidden glass-card border border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80"
                  alt="Private Coaching Studio"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-xs font-mono text-[#C1121F]">ZONE 04</div>
                  <div className="text-sm font-bold font-display uppercase">Private Coaching</div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Detail (Right 6 Cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * idx }}
                    className="p-6 rounded-3xl bg-[#121216] border border-white/10 glass-card hover:border-[#C1121F]/40 transition-all duration-300"
                  >
                    <div className="p-3 w-fit rounded-2xl bg-[#C1121F]/20 text-[#C1121F] border border-[#C1121F]/40 mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold font-display text-white uppercase mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {feat.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Counter Statistics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-[#121216] border border-white/10 glass-panel">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <span className="text-4xl sm:text-5xl font-black font-display text-[#C1121F] text-glow-red">
                {stat.value}
              </span>
              <span className="text-sm font-bold text-white uppercase mt-1">
                {stat.label}
              </span>
              <span className="text-xs font-mono text-gray-400 mt-0.5">
                {stat.subtext}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
