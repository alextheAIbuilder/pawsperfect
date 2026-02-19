"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const reviews = [
  {
    name: "Jennifer K.",
    pet: "Bella, Goldendoodle",
    rating: 5,
    text: "I've been using PawsPerfect for 2 years now and it's the best decision I ever made. Bella used to shake the whole car ride to the groomer. Now she literally runs to the van when she sees it pull up!",
    emoji: "🐕",
    date: "February 2026",
  },
  {
    name: "David & Tom",
    pet: "Cooper & Scout, both Huskies",
    rating: 5,
    text: "Getting two high-energy Huskies groomed used to be a nightmare. Mike handles them so effortlessly. The de-shedding treatment actually works — our house has never been cleaner.",
    emoji: "🐺",
    date: "January 2026",
  },
  {
    name: "Michelle Park",
    pet: "Luna, Persian Cat",
    rating: 5,
    text: "A mobile groomer that does CATS?! I was skeptical but Aisha is absolutely wonderful. Luna, who hates everyone, actually purrs during her grooming sessions. We're lifetime customers.",
    emoji: "🐱",
    date: "December 2025",
  },
  {
    name: "Ryan O.",
    pet: "Pretzel, French Bulldog",
    rating: 5,
    text: "As a first-time dog owner, I didn't know what to expect. Jake made Pretzel's first groom so fun and stress-free. He sent me photos during the session and the results were adorable!",
    emoji: "🐶",
    date: "February 2026",
  },
];

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  return (
    <section id="reviews" className="section-padding bg-white relative overflow-hidden">
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path d="M0 30 Q180 60 360 30 Q540 0 720 30 Q900 60 1080 30 Q1260 0 1440 30 L1440 0 L0 0 Z" fill="#F8FAFF" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 bg-[#DBEAFE] rounded-full px-4 py-2 mb-4"
          >
            <span>⭐</span>
            <span className="font-nunito font-bold text-[#1D4ED8] text-sm">Happy Tails & Happy Parents</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-fredoka text-5xl md:text-6xl text-[#1E3A5F]"
          >
            What Pet Parents Say
          </motion.h2>
        </div>

        {/* Featured Review */}
        <div className="max-w-3xl mx-auto mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-gradient-to-br from-[#DBEAFE] to-white rounded-3xl p-10 border-2 border-[#BFDBFE] shadow-lg"
            >
              <div className="flex items-center gap-2 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-[#F97316] text-xl">★</span>
                ))}
              </div>

              <p className="font-nunito text-[#1E3A5F] text-lg leading-relaxed mb-6">
                &ldquo;{reviews[active].text}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#F97316]/10 rounded-full flex items-center justify-center text-3xl">
                  {reviews[active].emoji}
                </div>
                <div>
                  <div className="font-nunito font-bold text-[#1E3A5F]">{reviews[active].name}</div>
                  <div className="font-nunito text-[#F97316] text-sm font-semibold">{reviews[active].pet}</div>
                  <div className="font-nunito text-[#6B7280] text-xs">{reviews[active].date}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav dots */}
          <div className="flex gap-3 justify-center mt-6">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === active ? "bg-[#F97316] w-8" : "bg-[#DBEAFE] w-2.5 hover:bg-[#93C5FD]"
                }`}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mini review cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {reviews.map((rev, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-left p-4 rounded-2xl border-2 transition-all duration-300 hover:shadow-md ${
                i === active
                  ? "border-[#F97316] bg-[#FFF7ED]"
                  : "border-[#DBEAFE] bg-[#F8FAFF] hover:border-[#93C5FD]"
              }`}
            >
              <div className="text-2xl mb-2">{rev.emoji}</div>
              <p className="font-nunito font-bold text-[#1E3A5F] text-xs">{rev.name}</p>
              <p className="font-nunito text-[#F97316] text-xs">{rev.pet}</p>
              <p className="font-nunito text-[#6B7280] text-xs mt-1 line-clamp-2">{rev.text}</p>
            </button>
          ))}
        </div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 mt-14"
        >
          {[
            { platform: "Google", rating: "4.9", count: "2,400+ reviews", emoji: "🔍" },
            { platform: "Yelp", rating: "5.0", count: "680+ reviews", emoji: "⭐" },
            { platform: "Facebook", rating: "4.9", count: "1,100+ reviews", emoji: "👍" },
          ].map((r) => (
            <div key={r.platform} className="bg-[#F8FAFF] border-2 border-[#DBEAFE] rounded-2xl px-6 py-4 text-center flex items-center gap-4">
              <span className="text-3xl">{r.emoji}</span>
              <div>
                <div className="font-fredoka text-3xl text-[#F97316]">{r.rating}</div>
                <div className="font-nunito font-bold text-[#1E3A5F] text-sm">{r.platform}</div>
                <div className="font-nunito text-[#6B7280] text-xs">{r.count}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
