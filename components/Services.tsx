"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    emoji: "🛁",
    name: "Bath & Brush",
    desc: "Full bath with premium shampoo & conditioner, blow dry, brush-out, and ear cleaning. Perfect for maintenance.",
    time: "60 min",
    highlight: false,
  },
  {
    emoji: "✂️",
    name: "Full Groom",
    desc: "Everything in Bath & Brush plus a breed-specific haircut, nail trim, ear pluck, and bandana/bow finish.",
    time: "90–120 min",
    highlight: true,
  },
  {
    emoji: "🌊",
    name: "De-Shedding Treatment",
    desc: "Specialized shampoo, intensive brush-out, and blow-out to dramatically reduce shedding for weeks.",
    time: "75 min",
    highlight: false,
  },
  {
    emoji: "🐾",
    name: "Nail Trim & Grind",
    desc: "Precise clipping and smoothing grind to prevent scratching. Includes paw pad moisturizing treatment.",
    time: "20 min",
    highlight: false,
  },
  {
    emoji: "🦷",
    name: "Teeth Brushing",
    desc: "Vet-approved enzymatic toothpaste and gentle brushing to support dental health and freshen breath.",
    time: "15 min",
    highlight: false,
  },
  {
    emoji: "🐶",
    name: "Puppy's First Groom",
    desc: "A gentle, fun introduction to grooming. Stress-free session designed to build positive associations early.",
    time: "45 min",
    highlight: false,
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#DBEAFE] rounded-full -translate-y-1/2 translate-x-1/3 opacity-50" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FED7AA]/40 rounded-full translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 bg-[#DBEAFE] rounded-full px-4 py-2 mb-4"
          >
            <span>✨</span>
            <span className="font-nunito font-bold text-[#1D4ED8] text-sm">What We Offer</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-fredoka text-5xl md:text-6xl text-[#1E3A5F]"
          >
            Grooming Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-nunito text-[#6B7280] text-lg max-w-xl mx-auto mt-3"
          >
            Every service performed in our fully-equipped mobile van at your home or office
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className={`group relative p-7 rounded-3xl border-2 transition-all duration-400 hover:shadow-xl hover:-translate-y-1 cursor-pointer ${
                svc.highlight
                  ? "border-[#F97316] bg-[#FFF7ED] shadow-lg shadow-[#F97316]/10"
                  : "border-[#DBEAFE] bg-white hover:border-[#93C5FD]"
              }`}
            >
              {svc.highlight && (
                <div className="absolute -top-3 left-6 bg-[#F97316] text-white font-nunito font-bold text-xs px-3 py-1 rounded-full">
                  Most Popular 🌟
                </div>
              )}

              {/* Emoji icon */}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform duration-300 ${
                svc.highlight ? "bg-[#F97316]/10" : "bg-[#DBEAFE]"
              }`}>
                {svc.emoji}
              </div>

              <h3 className="font-fredoka text-2xl text-[#1E3A5F] mb-2">{svc.name}</h3>
              <p className="font-nunito text-[#6B7280] text-sm leading-relaxed mb-5">{svc.desc}</p>

              <div className={`flex items-center gap-2 pt-4 border-t ${svc.highlight ? "border-[#F97316]/20" : "border-[#DBEAFE]"}`}>
                <span className="text-sm">⏱️</span>
                <span className="font-nunito font-semibold text-[#6B7280] text-sm">{svc.time}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
