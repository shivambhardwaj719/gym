"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Globe, Share2, Calendar, CheckCircle2, X, Star } from "lucide-react";

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string[];
  achievements: string[];
  image: string;
  bio: string;
}

export const TRAINERS_LIST: TrainerItem[] = [
  {
    id: "marcus-vane",
    name: "Marcus Vane",
    role: "Head of Hypertrophy & Powerlifting",
    experience: "14+ Years Experience",
    specialty: ["Raw Powerlifting", "Biomechanical Alignment", "Muscle Hypertrophy"],
    achievements: ["IFBB Pro Card Holder", "National Powerlifting Champion (83KG Class)", "CSCS Master Specialist"],
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80",
    bio: "Former collegiate strength coach specializing in periodized heavy compound progression and elite physique sculpting.",
  },
  {
    id: "elena-rostova",
    name: "Elena Rostova",
    role: "Director of Functional Athletics & CrossFit",
    experience: "11+ Years Experience",
    specialty: ["Olympic Weightlifting", "CrossFit Games Prep", "Gymnastics Skill Work"],
    achievements: ["3x CrossFit Regional Athlete", "USAW Level 2 Certified", "Poliquin BioSignature Specialist"],
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=80",
    bio: "Engineers high-intensity conditioning, mobility work, and Olympic lifting progressions for competitive multi-sport athletes.",
  },
  {
    id: "jaxson-pierce",
    name: "Jaxson Pierce",
    role: "Lead Combat & HIIT Conditioning Coach",
    experience: "9+ Years Experience",
    specialty: ["Boxing Strike Mechanics", "EPOC Fat Oxidation", "Core Rotational Power"],
    achievements: ["Golden Gloves Champion", "NASM Performance Specialist", "Certified Tactical Trainer"],
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80",
    bio: "Combines pro boxing footwork and heavy bag strike conditioning with high-yield metabolic intervals for rapid transformation.",
  },
];

export default function TrainersSection() {
  const [bookingTrainer, setBookingTrainer] = useState<TrainerItem | null>(null);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      setBookingTrainer(null);
    }, 2500);
  };

  return (
    <section id="trainers" className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // WORLD-CLASS COACHING FACULTY
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            MEET OUR MASTER ATHLETIC COACHES
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Train under IFBB pros, CSCS strength specialists, and former Olympic athletes committed to your physical evolution.
          </p>
        </div>

        {/* Trainer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAINERS_LIST.map((trainer) => (
            <div
              key={trainer.id}
              className="group relative rounded-3xl overflow-hidden bg-[#121216] border border-white/10 glass-card flex flex-col justify-between hover:border-[#C1121F]/60 transition-all duration-500 shadow-xl"
            >
              {/* Photo Box */}
              <div className="relative h-80 w-full overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent" />

                <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-mono bg-black/60 backdrop-blur-md text-white border border-white/10">
                  {trainer.experience}
                </span>
              </div>

              {/* Info Body */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-2xl font-bold font-display text-white uppercase group-hover:text-[#C1121F] transition-colors">
                    {trainer.name}
                  </h3>
                  <div className="text-xs text-[#C1121F] font-mono mb-3">
                    {trainer.role}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">
                    {trainer.bio}
                  </p>

                  {/* Achievements */}
                  <div className="space-y-1.5 mb-6">
                    {trainer.achievements.map((ach, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                        <Award className="w-3.5 h-3.5 text-[#C1121F] shrink-0" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setBookingTrainer(trainer)}
                  className="w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-[#C1121F] hover:border-[#C1121F] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                >
                  <Calendar className="w-4 h-4" /> Book 1-on-1 Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Drawer Modal */}
      <AnimatePresence>
        {bookingTrainer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-lg p-8 rounded-3xl bg-[#121216] border border-white/15 shadow-2xl glass-card relative"
            >
              <button
                onClick={() => setBookingTrainer(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-mono uppercase text-[#C1121F]">Bespoke Coaching Request</span>
              <h3 className="text-2xl font-bold font-display text-white uppercase mt-1 mb-2">
                Book Session with {bookingTrainer.name}
              </h3>
              <p className="text-xs text-gray-400 mb-6">
                Reserve your 60-minute private evaluation & biometric movement screening session.
              </p>

              {bookingSubmitted ? (
                <div className="p-6 rounded-2xl bg-[#C1121F]/20 border border-[#C1121F] text-center text-white space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-[#C1121F] mx-auto animate-bounce" />
                  <div className="text-lg font-bold font-display uppercase">Booking Confirmed!</div>
                  <div className="text-xs text-gray-300">
                    Our coaching team will reach out via SMS/Email within 2 hours to confirm your schedule.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Turner"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@apexelite.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Primary Athletic Goal</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-[#121216] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]">
                      <option>Max Powerlifting & Strength</option>
                      <option>Body Fat Shred & Conditioning</option>
                      <option>Hypertrophy & Physique Building</option>
                      <option>Olympic Lifting & CrossFit</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#C1121F] hover:bg-[#E5383B] text-white font-semibold text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#C1121F]/30"
                  >
                    Confirm Private Evaluation
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
