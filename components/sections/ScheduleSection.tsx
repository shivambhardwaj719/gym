"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, User, Flame, CheckCircle, X, Calendar } from "lucide-react";

export interface ClassSession {
  id: string;
  title: string;
  time: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  trainer: string;
  intensity: "High" | "Maximum" | "Extreme";
  spotsLeft: number;
  location: string;
}

export const CLASS_TIMETABLE: ClassSession[] = [
  // Monday
  {
    id: "mon-1",
    title: "Apex Heavy Bench & Press Mechanics",
    time: "06:00 AM - 07:15 AM",
    day: "Monday",
    trainer: "Marcus Vane",
    intensity: "Maximum",
    spotsLeft: 4,
    location: "Heavy Iron Pit",
  },
  {
    id: "mon-2",
    title: "Metabolic HIIT & Sled Warfare",
    time: "08:30 AM - 09:30 AM",
    day: "Monday",
    trainer: "Jaxson Pierce",
    intensity: "Extreme",
    spotsLeft: 6,
    location: "Turf Arena",
  },
  {
    id: "mon-3",
    title: "CrossFit Games Hero WOD",
    time: "05:30 PM - 06:45 PM",
    day: "Monday",
    trainer: "Elena Rostova",
    intensity: "Extreme",
    spotsLeft: 2,
    location: "CrossFit Rig",
  },

  // Tuesday
  {
    id: "tue-1",
    title: "Olympic Snatch & Clean Technical Mastery",
    time: "07:00 AM - 08:15 AM",
    day: "Tuesday",
    trainer: "Elena Rostova",
    intensity: "Maximum",
    spotsLeft: 5,
    location: "Platform 1",
  },
  {
    id: "tue-2",
    title: "Aesthetic V-Taper Back & Lat Hypertrophy",
    time: "06:00 PM - 07:15 PM",
    day: "Tuesday",
    trainer: "Marcus Vane",
    intensity: "High",
    spotsLeft: 8,
    location: "Machine Arena",
  },

  // Wednesday
  {
    id: "wed-1",
    title: "Pro Strike Boxing & Footwork Camp",
    time: "08:00 AM - 09:15 AM",
    day: "Wednesday",
    trainer: "Jaxson Pierce",
    intensity: "Extreme",
    spotsLeft: 3,
    location: "Combat Ring",
  },
  {
    id: "wed-2",
    title: "Heavy Conventional Deadlift & Pulls",
    time: "05:00 PM - 06:30 PM",
    day: "Wednesday",
    trainer: "Marcus Vane",
    intensity: "Maximum",
    spotsLeft: 1,
    location: "Heavy Pit",
  },

  // Thursday
  {
    id: "thu-1",
    title: "Quad Sweep & Glute Thrust Hypertrophy",
    time: "07:00 AM - 08:15 AM",
    day: "Thursday",
    trainer: "Marcus Vane",
    intensity: "High",
    spotsLeft: 7,
    location: "Leg Station",
  },
  {
    id: "thu-2",
    title: "CrossFit Endurance & Ring Gymnastics",
    time: "06:00 PM - 07:15 PM",
    day: "Thursday",
    trainer: "Elena Rostova",
    intensity: "Extreme",
    spotsLeft: 4,
    location: "CrossFit Rig",
  },

  // Friday
  {
    id: "fri-1",
    title: "Friday Night Powerlifting Max Singles",
    time: "05:30 PM - 07:00 PM",
    day: "Friday",
    trainer: "Marcus Vane",
    intensity: "Maximum",
    spotsLeft: 2,
    location: "Platform 1",
  },

  // Saturday
  {
    id: "sat-1",
    title: "Weekend Team Warfare WOD",
    time: "09:00 AM - 10:30 AM",
    day: "Saturday",
    trainer: "Elena Rostova",
    intensity: "Extreme",
    spotsLeft: 5,
    location: "Full Facility",
  },

  // Sunday
  {
    id: "sun-1",
    title: "Hyperbaric Sauna & Cryo Mobility Reset",
    time: "10:00 AM - 11:30 AM",
    day: "Sunday",
    trainer: "Jaxson Pierce",
    intensity: "High",
    spotsLeft: 9,
    location: "Recovery Spa",
  },
];

export default function ScheduleSection() {
  const [selectedDay, setSelectedDay] = useState<ClassSession["day"]>("Monday");
  const [reservedClass, setReservedClass] = useState<ClassSession | null>(null);
  const [reservationComplete, setReservationComplete] = useState(false);

  const days: ClassSession["day"][] = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const daySessions = CLASS_TIMETABLE.filter((c) => c.day === selectedDay);

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationComplete(true);
    setTimeout(() => {
      setReservationComplete(false);
      setReservedClass(null);
    }, 2500);
  };

  return (
    <section id="schedule" className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C1121F] mb-3">
            // MASTER TIMETABLE
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase text-white">
            WEEKLY ATHLETIC CLASS SCHEDULE
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl text-sm sm:text-base">
            Reserve your spot in high-intensity group WODs, heavy powerlifting clinics, or recovery mobility sessions.
          </p>

          {/* Day Pills */}
          <div className="mt-8 flex flex-wrap gap-2 justify-center">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all ${
                  selectedDay === day
                    ? "bg-[#C1121F] text-white shadow-lg shadow-[#C1121F]/30"
                    : "bg-[#121216] text-gray-400 border border-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Timetable Cards Grid */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <AnimatePresence mode="popLayout">
            {daySessions.map((session) => (
              <motion.div
                key={session.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="p-6 rounded-3xl bg-[#121216] border border-white/10 glass-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-[#C1121F]/50 transition-all shadow-xl"
              >
                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center min-w-[150px]">
                    <div className="text-xs font-mono text-gray-400 flex items-center justify-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#C1121F]" /> Time
                    </div>
                    <div className="text-sm font-bold text-white font-mono mt-1">
                      {session.time}
                    </div>
                  </div>

                  <div>
                    <div className="flex gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-[#C1121F]/20 text-[#C1121F] border border-[#C1121F]/40">
                        {session.intensity} Intensity
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-white/5 text-gray-400">
                        {session.location}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-display text-white uppercase tracking-wide">
                      {session.title}
                    </h3>
                    <div className="text-xs text-gray-400 font-mono mt-1 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#C1121F]" /> Led by Coach {session.trainer}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
                  <div className="text-right">
                    <div className="text-xs font-mono text-[#C1121F] font-bold">
                      {session.spotsLeft} SPOTS LEFT
                    </div>
                    <div className="text-[10px] font-mono text-gray-400">Limited Capacity</div>
                  </div>

                  <button
                    onClick={() => setReservedClass(session)}
                    className="px-6 py-3 rounded-xl bg-[#C1121F] hover:bg-[#E5383B] text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-lg shadow-[#C1121F]/25 hover:scale-105"
                  >
                    Reserve Spot
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Reservation Drawer Modal */}
      <AnimatePresence>
        {reservedClass && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md p-8 rounded-3xl bg-[#121216] border border-white/15 shadow-2xl glass-card relative"
            >
              <button
                onClick={() => setReservedClass(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-mono uppercase text-[#C1121F]">Class Registration</span>
              <h3 className="text-2xl font-bold font-display text-white uppercase mt-1 mb-2">
                {reservedClass.title}
              </h3>
              <p className="text-xs text-gray-400 mb-6">
                {reservedClass.day} • {reservedClass.time} ({reservedClass.location})
              </p>

              {reservationComplete ? (
                <div className="p-6 rounded-2xl bg-[#C1121F]/20 border border-[#C1121F] text-center text-white space-y-2">
                  <CheckCircle className="w-10 h-10 text-[#C1121F] mx-auto animate-bounce" />
                  <div className="text-lg font-bold font-display uppercase">Spot Reserved!</div>
                  <div className="text-xs text-gray-300">
                    A confirmation pass has been added to your member profile. See you on the floor!
                  </div>
                </div>
              ) : (
                <form onSubmit={handleReserveSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Athlete Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jordan Reed"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Member ID or Phone</label>
                    <input
                      type="text"
                      required
                      placeholder="APEX-88492"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#C1121F] hover:bg-[#E5383B] text-white font-semibold text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#C1121F]/30"
                  >
                    Confirm Spot Pass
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
