"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const sizes = [
  {
    label: "Small",
    emoji: "🐩",
    examples: "Chihuahua, Yorkie, Maltese",
    weight: "Under 15 lbs",
    bath: "$45",
    fullGroom: "$65",
    deShed: "$55",
    color: "#DBEAFE",
    border: "#93C5FD",
  },
  {
    label: "Medium",
    emoji: "🐕",
    examples: "Beagle, Cocker Spaniel, Shih Tzu",
    weight: "15–35 lbs",
    bath: "$65",
    fullGroom: "$85",
    deShed: "$75",
    color: "#FFF7ED",
    border: "#F97316",
    popular: true,
  },
  {
    label: "Large",
    emoji: "🦮",
    examples: "Labrador, Golden, Boxer",
    weight: "35–65 lbs",
    bath: "$85",
    fullGroom: "$110",
    deShed: "$99",
    color: "#DBEAFE",
    border: "#93C5FD",
  },
  {
    label: "Extra Large",
    emoji: "🐻",
    examples: "Husky, Bernese, Newfoundland",
    weight: "65+ lbs",
    bath: "$110",
    fullGroom: "$145",
    deShed: "$135",
    color: "#DBEAFE",
    border: "#93C5FD",
  },
];

const addOns = [
  { service: "Teeth Brushing", price: "$15" },
  { service: "Nail Trim Only", price: "$18" },
  { service: "Nail Grind (polish)", price: "$10" },
  { service: "Flea Treatment", price: "$25" },
  { service: "Blueberry Facial", price: "$20" },
  { service: "Paw Balm Treatment", price: "$12" },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="section-padding bg-[#F8FAFF] relative overflow-hidden">
      {/* Paw print decoration */}
      <div className="absolute top-10 right-10 text-8xl opacity-5 select-none">🐾</div>
      <div className="absolute bottom-10 left-10 text-8xl opacity-5 select-none">🐾</div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 bg-[#F97316]/10 rounded-full px-4 py-2 mb-4"
          >
            <span>💰</span>
            <span className="font-nunito font-bold text-[#F97316] text-sm">Transparent Pricing</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-fredoka text-5xl md:text-6xl text-[#1E3A5F]"
          >
            Pricing by Pet Size
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-nunito text-[#6B7280] max-w-lg mx-auto mt-3"
          >
            No surprise fees. All prices include our in-van supplies, premium products, and travel within 15 miles.
          </motion.p>
        </div>

        {/* Size cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {sizes.map((size, i) => (
            <motion.div
              key={size.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className={`relative rounded-3xl p-6 border-2 ${size.popular ? "shadow-xl shadow-[#F97316]/15 scale-105" : "shadow-sm"}`}
              style={{ backgroundColor: size.color, borderColor: size.border }}
            >
              {size.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F97316] text-white font-nunito font-bold text-xs px-4 py-1 rounded-full whitespace-nowrap">
                  Most Popular 🐾
                </div>
              )}

              <div className="text-4xl mb-3">{size.emoji}</div>
              <h3 className="font-fredoka text-2xl text-[#1E3A5F] mb-1">{size.label}</h3>
              <p className="font-nunito text-[#6B7280] text-xs mb-1">{size.examples}</p>
              <p className="font-nunito font-bold text-[#1D4ED8] text-xs mb-5">{size.weight}</p>

              <div className="space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="font-nunito text-[#6B7280] text-sm">Bath & Brush</span>
                  <span className="font-nunito font-bold text-[#1E3A5F]">{size.bath}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-nunito text-[#6B7280] text-sm">Full Groom</span>
                  <span className="font-nunito font-bold text-[#F97316] text-lg">{size.fullGroom}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-nunito text-[#6B7280] text-sm">De-Shedding</span>
                  <span className="font-nunito font-bold text-[#1E3A5F]">{size.deShed}</span>
                </div>
              </div>

              <a
                href="#booking"
                className="mt-5 block text-center bg-[#F97316] text-white font-nunito font-bold text-sm py-2.5 rounded-full hover:bg-[#EA6B00] transition-colors duration-300"
              >
                Book Now
              </a>
            </motion.div>
          ))}
        </div>

        {/* Add-ons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-3xl border-2 border-[#DBEAFE] p-8"
        >
          <h3 className="font-fredoka text-3xl text-[#1E3A5F] text-center mb-6">À La Carte Add-Ons</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {addOns.map((addon) => (
              <div key={addon.service} className="text-center p-4 rounded-2xl bg-[#F8FAFF] hover:bg-[#DBEAFE] transition-colors duration-300">
                <div className="font-nunito font-bold text-[#F97316] text-xl mb-1">{addon.price}</div>
                <div className="font-nunito text-[#1E3A5F] text-xs font-semibold">{addon.service}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
