"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Menu, X, Flame, ChevronRight, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "3D Muscle", href: "#muscle-3d", badge: "3D" },
    { name: "Equipment", href: "#equipment" },
    { name: "Programs", href: "#programs" },
    { name: "Virtual Tour", href: "#virtual-tour" },
    { name: "Coaches", href: "#trainers" },
    { name: "Calculators", href: "#calculators" },
    { name: "Membership", href: "#membership" },
    { name: "Contact", href: "#contact" },
  ];

  const toggleAudio = () => {
    setIsPlayingAudio(!isPlayingAudio);
  };

  return (
    <>
      {/* Scroll Progress Bar at very top */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-black/40">
        <div
          className="h-full bg-gradient-to-r from-[#C1121F] via-[#E5383B] to-[#FF1E27] transition-all duration-150 shadow-[0_0_12px_#C1121F]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Luxury Pill Navigation Bar */}
      <header className="fixed top-3 left-0 right-0 z-40 px-3 sm:px-6 lg:px-8 transition-all duration-300 pointer-events-none">
        <div
          className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 pointer-events-auto flex items-center justify-between px-3.5 sm:px-6 py-2.5 ${
            isScrolled
              ? "bg-[#121216]/95 backdrop-blur-2xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.85)]"
              : "bg-[#121216]/70 backdrop-blur-md border border-white/10"
          }`}
        >
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="p-2 rounded-xl bg-[#C1121F] text-white shadow-lg shadow-[#C1121F]/40 group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5 fill-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl tracking-wider text-white uppercase leading-none font-extrabold">
                APEX <span className="text-[#C1121F] text-glow-red">ELITE</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-gray-400 uppercase">
                LUXURY ATHLETIC CLUB
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-black/50 p-1.5 rounded-xl border border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 text-[11px] xl:text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-white hover:bg-[#C1121F]/25 hover:border-[#C1121F]/60 border border-transparent rounded-lg transition-all duration-200 flex items-center gap-1 whitespace-nowrap"
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span className="px-1.5 py-0.2 rounded text-[8px] font-mono bg-[#C1121F] text-white font-bold">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Audio Ambience Toggle */}
            <button
              onClick={toggleAudio}
              title={isPlayingAudio ? "Mute Gym Ambience" : "Play Gym Ambience"}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C1121F] text-gray-300 hover:text-white transition-all duration-200"
            >
              {isPlayingAudio ? (
                <Volume2 className="w-4 h-4 text-[#C1121F] animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            {/* VIP CTA Join Button */}
            <a
              href="#membership"
              className="hidden sm:inline-flex px-4.5 py-2.5 rounded-xl bg-[#C1121F] hover:bg-[#E5383B] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(193,18,31,0.5)] hover:scale-[1.03] items-center gap-1.5 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Join Club</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 pt-28 px-6 bg-[#09090B]/98 backdrop-blur-2xl lg:hidden flex flex-col justify-between pb-8"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-white/10 text-lg font-display uppercase tracking-wide text-gray-200 hover:text-[#C1121F]"
                >
                  <span className="flex items-center gap-2">
                    {link.name}
                    {link.badge && (
                      <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#C1121F] text-white">
                        {link.badge}
                      </span>
                    )}
                  </span>
                  <ChevronRight className="w-5 h-5 text-[#C1121F]" />
                </a>
              ))}
            </div>

            <a
              href="#membership"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-4 text-center rounded-xl bg-[#C1121F] text-white font-display text-lg uppercase tracking-wider shadow-xl shadow-[#C1121F]/30"
            >
              Claim Membership
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
