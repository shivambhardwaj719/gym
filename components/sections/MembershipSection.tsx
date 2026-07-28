"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Check, Sparkles, Flame, ArrowRight, X } from "lucide-react";
import confetti from "canvas-confetti";

export default function MembershipSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [checkoutDone, setCheckoutDone] = useState(false);

  const plans = [
    {
      id: "club",
      name: "TIER I: CLUB ACCESS",
      monthlyPrice: 149,
      annualPrice: 119,
      tagline: "Unrestricted facility access for dedicated lifters.",
      popular: false,
      features: [
        "Full Access to 25,000 Sq Ft Facility",
        "Rogue & Eleiko Free Weight Zone",
        "Biometric Locker & Sauna Access",
        "3D Exercise Library & App Access",
        "2 Guest Passes Per Month",
      ],
    },
    {
      id: "apex-elite",
      name: "TIER II: APEX ELITE",
      monthlyPrice: 249,
      annualPrice: 199,
      tagline: "The complete athletic package for serious competitors.",
      popular: true,
      features: [
        "All Tier I Club Features Included",
        "Unlimited Cryo Cold Plunge & Spa",
        "Unlimited Group Classes & WODs",
        "Monthly 3D Biomechanical Muscle Scan",
        "1-on-1 Nutrition & Macro Profiling",
        "5 Guest Passes Per Month",
      ],
    },
    {
      id: "private-coaching",
      name: "TIER III: PRIVATE COACHING",
      monthlyPrice: 499,
      annualPrice: 399,
      tagline: "Bespoke 1-on-1 private coaching & athletic suite.",
      popular: false,
      features: [
        "All Tier II Apex Elite Features Included",
        "4x Monthly 1-on-1 Private Sessions",
        "Custom Periodized Program Design",
        "Priority Reserve Spot for All Classes",
        "Unlimited Cold Press Juice & Whey Bar",
        "Dedicated Private Locker Suite",
      ],
    },
  ];

  const handleJoinClick = (planName: string) => {
    setSelectedTier(planName);
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#C1121F", "#E5383B", "#FFFFFF"],
    });
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutDone(true);
    setTimeout(() => {
      setCheckoutDone(false);
      setSelectedTier(null);
    }, 2500);
  };

  return (
    <section id="membership" className="py-24 bg-[#09090B] relative overflow-hidden">
      {/* Background Red Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#C1121F]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // MEMBERSHIP PRIVILEGES
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            CHOOSE YOUR LEVEL OF DOMINANCE
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            No long-term contracts. Transparent luxury pricing with all-inclusive access to state-of-the-art machinery and recovery spas.
          </p>

          {/* Billing Toggle */}
          <div className="mt-8 flex items-center gap-3 p-1.5 rounded-2xl bg-[#121216] border border-white/10 glass-panel">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                billingCycle === "monthly"
                  ? "bg-[#C1121F] text-white shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>

            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${
                billingCycle === "annual"
                  ? "bg-[#C1121F] text-white shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Annual Billing
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-white text-[#C1121F] font-bold">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const price = billingCycle === "annual" ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-500 glass-card ${
                  plan.popular
                    ? "bg-[#121216] border-2 border-[#C1121F] shadow-[0_0_35px_rgba(193,18,31,0.25)] scale-[1.03] z-10"
                    : "bg-[#121216] border border-white/10 hover:border-white/20"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#C1121F] text-white text-[10px] font-mono font-bold uppercase tracking-widest shadow-lg flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> MOST POPULAR ATHLETE TIER
                  </div>
                )}

                <div>
                  <div className="text-xs font-mono text-[#C1121F] uppercase mb-1">
                    {plan.name}
                  </div>
                  <div className="flex items-baseline gap-1 my-3">
                    <span className="text-5xl font-black font-display text-white text-glow-red">
                      ${price}
                    </span>
                    <span className="text-xs font-mono text-gray-400">/ MONTH</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed mb-6">
                    {plan.tagline}
                  </p>

                  <div className="space-y-3 mb-8">
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                        <div className="p-0.5 rounded-full bg-[#C1121F]/20 text-[#C1121F] shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleJoinClick(plan.name)}
                  className={`w-full py-4 rounded-2xl font-semibold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
                    plan.popular
                      ? "bg-[#C1121F] hover:bg-[#E5383B] text-white shadow-xl shadow-[#C1121F]/40 hover:scale-[1.02]"
                      : "bg-white/5 border border-white/10 hover:bg-[#C1121F] hover:border-[#C1121F] text-white"
                  }`}
                >
                  Claim Membership Pass <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Checkout Drawer Modal */}
      <AnimatePresence>
        {selectedTier && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-lg p-8 rounded-3xl bg-[#121216] border border-white/15 shadow-2xl glass-card relative"
            >
              <button
                onClick={() => setSelectedTier(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-mono uppercase text-[#C1121F]">Instant Membership Activation</span>
              <h3 className="text-2xl font-bold font-display text-white uppercase mt-1 mb-2">
                Join {selectedTier}
              </h3>
              <p className="text-xs text-gray-400 mb-6">
                Billing Cycle: {billingCycle.toUpperCase()} • Immediate Digital Keycard Access
              </p>

              {checkoutDone ? (
                <div className="p-6 rounded-2xl bg-[#C1121F]/20 border border-[#C1121F] text-center text-white space-y-2">
                  <Flame className="w-10 h-10 text-[#C1121F] mx-auto animate-bounce" />
                  <div className="text-xl font-bold font-display uppercase">WELCOME TO APEX ELITE!</div>
                  <div className="text-xs text-gray-300">
                    Your digital keycard and welcome onboarding packet have been sent to your email.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Taylor Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="taylor@apexelite.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Payment Method</label>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 flex items-center justify-between">
                      <span>Apple Pay / Credit Card / Debit</span>
                      <span className="text-[#C1121F] font-mono font-bold">256-BIT ENCRYPTED</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#C1121F] hover:bg-[#E5383B] text-white font-semibold text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#C1121F]/30"
                  >
                    Complete Membership Pass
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
