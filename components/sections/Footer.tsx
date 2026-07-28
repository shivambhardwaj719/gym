"use client";

import { Flame, ArrowUp, Globe, Video, Share2, ShieldAlert } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#09090B] border-t border-white/10 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand Col (Left 4 cols) */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <a href="#" className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-xl bg-[#C1121F] text-white shadow-lg">
                  <Flame className="w-5 h-5 fill-white" />
                </div>
                <span className="font-display text-2xl tracking-wider text-white uppercase">
                  APEX <span className="text-[#C1121F]">ELITE</span>
                </span>
              </a>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                An ultra-exclusive 25,000 sq ft luxury athletic facility engineered for peak human output, real-time 3D biomechanics, and unyielding aesthetic transformation.
              </p>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <a
                href="#"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C1121F] text-gray-400 hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C1121F] text-gray-400 hover:text-white transition-colors"
              >
                <Video className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C1121F] text-gray-400 hover:text-white transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (Middle 4 cols) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-4">
                EXPLORE CLUB
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li><a href="#about" className="hover:text-[#C1121F] transition-colors">Brand Ethos</a></li>
                <li><a href="#muscle-3d" className="hover:text-[#C1121F] transition-colors">3D Muscle Explorer</a></li>
                <li><a href="#equipment" className="hover:text-[#C1121F] transition-colors">3D Showroom</a></li>
                <li><a href="#programs" className="hover:text-[#C1121F] transition-colors">Training Protocols</a></li>
                <li><a href="#virtual-tour" className="hover:text-[#C1121F] transition-colors">Virtual 360 Tour</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-4">
                ATHLETE UTILITIES
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li><a href="#trainers" className="hover:text-[#C1121F] transition-colors">Master Coaches</a></li>
                <li><a href="#calculators" className="hover:text-[#C1121F] transition-colors">Biometric Calculators</a></li>
                <li><a href="#schedule" className="hover:text-[#C1121F] transition-colors">Class Timetable</a></li>
                <li><a href="#membership" className="hover:text-[#C1121F] transition-colors">Pricing Privileges</a></li>
                <li><a href="#contact" className="hover:text-[#C1121F] transition-colors">VIP Concierge</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Box (Right 4 cols) */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-2">
                JOIN THE ATHLETE DISPATCH
              </h4>
              <p className="text-xs text-gray-400 mb-4">
                Receive weekly biomechanics research, periodization tips, and private event invites.
              </p>

              <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter email address..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#C1121F]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#C1121F] hover:bg-[#E5383B] text-white font-semibold text-xs uppercase tracking-wider transition-colors shrink-0"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="mt-6 flex items-center gap-2 text-xs font-mono uppercase text-gray-400 hover:text-[#C1121F] transition-colors self-start"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 text-[#C1121F]" />
            </button>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-mono gap-4">
          <div>
            © {new Date().getFullYear()} APEX ELITE PERFORMANCE CLUB. ALL RIGHTS RESERVED.
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Privilege</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Liability Waiver</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
