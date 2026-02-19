"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: "🚿",
    title: "Professional Grooming Station",
    desc: "Stainless steel tub, non-slip surfaces, and warm water on demand for a comfortable bath experience.",
  },
  {
    icon: "💨",
    title: "High-Velocity Dryer",
    desc: "Professional blow dryers that reduce drying time by 70% — no more shivering after the bath.",
  },
  {
    icon: "🌡️",
    title: "Climate Controlled",
    desc: "Temperature-regulated interior keeps your pet comfortable year-round, rain or shine.",
  },
  {
    icon: "🔒",
    title: "Secure Safety System",
    desc: "Non-slip mats, safety restraints, and enclosed environment — no escape risk, no other animals.",
  },
  {
    icon: "✂️",
    title: "Pro-Grade Tools",
    desc: "Andis, Wahl, and Chris Christensen equipment — the same brands groomers use in top salons.",
  },
  {
    icon: "🌿",
    title: "Natural Products Only",
    desc: "Pet-safe, hypoallergenic shampoos and conditioners. Fragrance options upon request.",
  },
];

export default function Van() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="van" className="section-padding bg-[#1E3A5F] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F97316]/5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#DBEAFE]/5 rounded-full translate-y-1/3 -translate-x-1/4" />
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "radial-gradient(circle, #F97316 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 bg-[#F97316]/20 border border-[#F97316]/30 rounded-full px-4 py-2 mb-4"
          >
            <span>🚐</span>
            <span className="font-nunito font-bold text-[#FB923C] text-sm">Our Mobile Studio</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-fredoka text-5xl md:text-6xl text-white"
          >
            The Grooming Van
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-nunito text-[#93C5FD] text-lg max-w-xl mx-auto mt-3"
          >
            A fully-equipped mobile spa on wheels. Everything your pet needs, no salon trip required.
          </motion.p>
        </div>

        {/* Van illustration + features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Van visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Illustrated van using CSS */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#2A4F7F] to-[#1E3A5F] rounded-3xl p-10 border border-[#DBEAFE]/10 shadow-2xl">
                {/* Van emoji representation */}
                <div className="text-center mb-6">
                  <div className="text-8xl">🚐</div>
                </div>
                {/* Van stats */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { num: "100%", label: "Self-Contained" },
                    { num: "1", label: "Pet at a Time" },
                    { num: "15mi", label: "Travel Radius" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center bg-white/5 rounded-2xl p-4">
                      <div className="font-fredoka text-2xl text-[#F97316]">{stat.num}</div>
                      <div className="font-nunito text-[#93C5FD] text-xs mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Paws branding */}
                <div className="mt-6 text-center">
                  <span className="font-fredoka text-3xl text-[#DBEAFE] opacity-40">PawsPerfect 🐾</span>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-[#F97316] text-white rounded-2xl px-4 py-2 shadow-lg"
              >
                <div className="font-nunito font-bold text-sm">Zero Cage Stress! 🐶</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#F97316]/40 rounded-2xl p-5 transition-all duration-300"
              >
                <div className="text-2xl mb-3">{feat.icon}</div>
                <h4 className="font-fredoka text-lg text-white mb-2">{feat.title}</h4>
                <p className="font-nunito text-[#93C5FD] text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
