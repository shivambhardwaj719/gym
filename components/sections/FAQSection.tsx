"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Search } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQ_DATA: FAQItem[] = [
  {
    question: "What are the operating hours at APEX ELITE?",
    answer: "APEX ELITE operates 24 Hours a day, 7 days a week, 365 days a year. Members enjoy 24/7 keycard access via our mobile app biometrics.",
    category: "Access",
  },
  {
    question: "Are guest passes included with membership?",
    answer: "Yes! Tier I members receive 2 guest passes per month, Tier II members receive 5 passes, and Tier III Private Coaching members receive unlimited guest passes.",
    category: "Membership",
  },
  {
    question: "How does the 3D Biomechanical Muscle Explorer work?",
    answer: "Our facility is equipped with real-time motion capture sensors and body scanning stations. After scanning, your profile generates 3D muscle heatmaps identifying strength imbalances and hypertrophy opportunities.",
    category: "3D Tech",
  },
  {
    question: "Is there a long-term contract requirement?",
    answer: "No long-term lock-in contracts. You can pause or cancel your membership with 30 days notice via the member portal.",
    category: "Billing",
  },
  {
    question: "What amenities are included in the Hyperbaric Spa?",
    answer: "The spa suite includes twin 38°F filtration cold plunge tanks, 180°F Cedarwood Infrared saunas, Normatec compression boots, and hyperbaric oxygen chambers.",
    category: "Spa",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = FAQ_DATA.filter(
    (f) =>
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            EVERYTHING YOU NEED TO KNOW
          </h2>

          <div className="relative w-full max-w-md mt-6">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search questions (e.g. 24/7 access, spa, contracts)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#121216] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C1121F]"
            />
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#121216] border border-white/10 glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-display text-lg uppercase tracking-wide text-white hover:text-[#C1121F] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#C1121F] shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-[#C1121F]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
