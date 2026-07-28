"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", message: "", goal: "Tour Request" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", phone: "", message: "", goal: "Tour Request" });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // LOCATION & INQUIRIES
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            START YOUR TRANSFORMATION TODAY
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Book a private facility walkthrough, schedule an evaluation with a master coach, or reach out to our concierge desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details & Dark Vector Map (Left 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="p-6 rounded-3xl bg-[#121216] border border-white/10 glass-card flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#C1121F]/20 text-[#C1121F] shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-gray-400 uppercase">Headquarters</div>
                  <div className="text-lg font-bold font-display text-white mt-0.5">
                    APEX ELITE PERFORMANCE HUB
                  </div>
                  <div className="text-xs text-gray-300">
                    742 Olympic Boulevard, Penthouse District, New York, NY 10001
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-[#121216] border border-white/10 glass-card flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#C1121F]/20 text-[#C1121F] shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-gray-400 uppercase">Direct Concierge</div>
                  <div className="text-lg font-bold font-display text-white mt-0.5">
                    +1 (800) 888-APEX
                  </div>
                  <div className="text-xs text-gray-300">
                    24/7 Dedicated Member Services Desk
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-[#121216] border border-white/10 glass-card flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#C1121F]/20 text-[#C1121F] shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-gray-400 uppercase">Facility Access</div>
                  <div className="text-lg font-bold font-display text-white mt-0.5">
                    24 HOURS / 7 DAYS A WEEK
                  </div>
                  <div className="text-xs text-gray-300">
                    Staffed Concierge: 05:00 AM - 11:00 PM Daily
                  </div>
                </div>
              </div>
            </div>

            {/* Vector Map Placeholder Canvas Card */}
            <div className="h-48 rounded-3xl bg-[#121216] border border-white/10 glass-card relative overflow-hidden flex items-center justify-center p-6 text-center">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C1121F_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10 space-y-1">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono bg-[#C1121F] text-white">
                  LIVE SATELLITE RADAR
                </span>
                <div className="text-sm font-bold text-white font-display uppercase">
                  MANHATTAN ATHLETIC COMPLEX
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Right 7 cols) */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-[#121216] border border-white/10 glass-panel relative">
            <h3 className="text-2xl font-bold font-display text-white uppercase mb-2">
              SEND AN INQUIRY TO CONCIERGE
            </h3>
            <p className="text-xs text-gray-400 mb-6">
              Our team will get back to you within 60 minutes during staffed hours.
            </p>

            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#C1121F] mx-auto animate-bounce" />
                <div className="text-2xl font-bold font-display text-white uppercase">INQUIRY TRANSMITTED!</div>
                <p className="text-xs text-gray-300 max-w-sm mx-auto">
                  Thank you, {formState.name || "Athlete"}. A VIP Membership Concierge has received your inquiry.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Marcus Brody"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="marcus@apexelite.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 019-2834"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Inquiry Type</label>
                    <select
                      value={formState.goal}
                      onChange={(e) => setFormState({ ...formState, goal: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#121216] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    >
                      <option>Private VIP Tour Request</option>
                      <option>1-on-1 Coaching Inquiry</option>
                      <option>Corporate Group Membership</option>
                      <option>Media & Brand Sponsorship</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Message / Notes</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your fitness goals or scheduling preferences..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#C1121F] hover:bg-[#E5383B] text-white font-semibold text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#C1121F]/30 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Transmit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
