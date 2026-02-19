"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const pets = [
  { emoji: "🐩", name: "Bella", breed: "Standard Poodle", service: "Full Groom" },
  { emoji: "🐕", name: "Max", breed: "Golden Retriever", service: "De-Shedding" },
  { emoji: "🐱", name: "Luna", breed: "Persian Cat", service: "Full Groom" },
  { emoji: "🦮", name: "Cooper", breed: "Bernese Mountain Dog", service: "Bath & Brush" },
  { emoji: "🐶", name: "Daisy", breed: "Shih Tzu", service: "Full Groom" },
  { emoji: "🐩", name: "Rocky", breed: "Miniature Poodle", service: "Puppy First Groom" },
  { emoji: "🐕‍🦺", name: "Scout", breed: "Border Collie", service: "De-Shedding" },
  { emoji: "🐱", name: "Mochi", breed: "Ragdoll Cat", service: "Bath & Brush" },
];

const bgColors = [
  "from-[#DBEAFE] to-[#BFDBFE]",
  "from-[#FFF7ED] to-[#FED7AA]",
  "from-[#F0FDF4] to-[#BBF7D0]",
  "from-[#FDF4FF] to-[#E9D5FF]",
  "from-[#FFF1F2] to-[#FECDD3]",
  "from-[#DBEAFE] to-[#E0F2FE]",
  "from-[#FFFBEB] to-[#FDE68A]",
  "from-[#F0FDF4] to-[#DBEAFE]",
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="section-padding bg-[#F8FAFF] relative">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 bg-[#F97316]/10 rounded-full px-4 py-2 mb-4"
          >
            <span>📸</span>
            <span className="font-nunito font-bold text-[#F97316] text-sm">Happy Clients</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-fredoka text-5xl md:text-6xl text-[#1E3A5F]"
          >
            Pet Gallery 🐾
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-nunito text-[#6B7280] max-w-lg mx-auto mt-3"
          >
            Before and after transformations, fresh-groomed fur babies, and happy tails!
          </motion.p>
        </div>

        {/* Pet Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {pets.map((pet, i) => (
            <motion.div
              key={pet.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * i }}
              className={`group relative rounded-3xl overflow-hidden border-2 border-transparent hover:border-[#F97316]/50 transition-all duration-400 hover:shadow-lg hover:-translate-y-1 cursor-pointer ${i === 0 || i === 5 ? "row-span-2" : ""}`}
              style={{ aspectRatio: i === 0 || i === 5 ? "1/2" : "1/1" }}
            >
              {/* Pet card */}
              <div className={`absolute inset-0 bg-gradient-to-br ${bgColors[i]} flex flex-col items-center justify-center p-4`}>
                <div className={`text-center group-hover:scale-110 transition-transform duration-300 ${i === 0 || i === 5 ? "text-8xl" : "text-6xl"}`}>
                  {pet.emoji}
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-[#1E3A5F]/0 group-hover:bg-[#1E3A5F]/80 transition-all duration-400 flex items-end p-4">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-400 w-full">
                  <p className="font-fredoka text-white text-lg">{pet.name}</p>
                  <p className="font-nunito text-[#93C5FD] text-xs">{pet.breed}</p>
                  <span className="inline-block mt-1 bg-[#F97316] text-white font-nunito font-bold text-xs px-2 py-0.5 rounded-full">
                    {pet.service}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <a href="#" className="font-nunito font-bold text-[#F97316] hover:text-[#EA6B00] transition-colors flex items-center gap-2 justify-center">
            See more on Instagram 📷 @pawsperfectgrooming
          </a>
        </motion.div>
      </div>
    </section>
  );
}
