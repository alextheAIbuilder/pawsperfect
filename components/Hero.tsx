"use client";
import { motion } from "framer-motion";

const floatingPaws = ["🐾", "🐶", "🐱", "✂️", "🛁", "💙"];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#DBEAFE] via-white to-[#FED7AA]/30">
      {/* Floating background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Big circles */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#BFDBFE] rounded-full opacity-50" />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-[#FED7AA]/40 rounded-full" />
        <div className="absolute top-1/4 left-1/4 w-24 h-24 bg-[#F97316]/10 rounded-full" />

        {/* Floating paw/emoji elements */}
        {floatingPaws.map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl opacity-20 select-none pointer-events-none"
            style={{
              left: `${10 + i * 15}%`,
              top: `${10 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3 + i * 0.5,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
            {emoji}
          </motion.div>
        ))}

        {/* Decorative dots */}
        <div className="absolute top-20 right-32 grid grid-cols-5 gap-3 opacity-30">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-[#93C5FD]" />
          ))}
        </div>
        <div className="absolute bottom-32 left-24 grid grid-cols-4 gap-3 opacity-20">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-[#F97316]/10 border border-[#F97316]/30 rounded-full px-5 py-2 mb-8"
        >
          <span className="text-lg">🐾</span>
          <span className="font-nunito font-bold text-[#F97316] text-sm">Mobile · Stress-Free · 5★ Rated</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-fredoka text-6xl md:text-7xl lg:text-8xl text-[#1E3A5F] leading-tight mb-6"
        >
          Salon-Quality
          <br />
          Grooming at{" "}
          <span className="relative inline-block">
            <span className="text-[#F97316]">Your Doorstep</span>
            {/* Wavy underline */}
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
              <path d="M0 6 Q25 0 50 6 Q75 12 100 6 Q125 0 150 6 Q175 12 200 6" stroke="#F97316" strokeWidth="3" fill="none" strokeLinecap="round"/>
            </svg>
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="font-nunito text-lg md:text-xl text-[#1E3A5F]/70 max-w-2xl mx-auto mb-10"
        >
          We bring the spa to your pet. Professional groomers, equipped van, zero travel stress for your furry best friend.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#booking"
            className="group bg-[#F97316] text-white font-nunito font-bold text-lg px-10 py-4 rounded-full hover:bg-[#EA6B00] transition-all duration-300 shadow-lg shadow-[#F97316]/30 hover:shadow-xl hover:shadow-[#F97316]/40 hover:-translate-y-0.5 flex items-center gap-2"
          >
            🐶 Book Mobile Visit
          </a>
          <a
            href="#services"
            className="font-nunito font-semibold text-[#1E3A5F] text-lg hover:text-[#F97316] transition-colors flex items-center gap-2"
          >
            See Services <span className="text-[#F97316]">→</span>
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-wrap gap-6 justify-center mt-16"
        >
          {[
            { icon: "⭐", label: "4.9/5 Rating", sub: "2,400+ reviews" },
            { icon: "🚐", label: "Fully Mobile", sub: "We come to you" },
            { icon: "🛁", label: "Stress-Free", sub: "No kennel anxiety" },
            { icon: "💚", label: "Insured & Certified", sub: "Trained professionals" },
          ].map((badge) => (
            <div key={badge.label} className="text-center bg-white/80 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-sm shadow-[#DBEAFE]">
              <div className="text-2xl mb-1">{badge.icon}</div>
              <div className="font-nunito font-bold text-[#1E3A5F] text-sm">{badge.label}</div>
              <div className="font-nunito text-[#6B7280] text-xs">{badge.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full">
          <path d="M0 40 Q180 0 360 40 Q540 80 720 40 Q900 0 1080 40 Q1260 80 1440 40 L1440 80 L0 80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
