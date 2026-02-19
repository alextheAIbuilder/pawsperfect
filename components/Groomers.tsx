"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const groomers = [
  {
    name: "Sarah Chen",
    title: "Lead Groomer & Founder",
    years: "10 yrs",
    specialty: "All breeds · Doodles · Senior pets",
    bio: "Certified Master Groomer with a background in veterinary tech. Sarah founded PawsPerfect after realizing how stressful salon trips are for anxious pets.",
    emoji: "👩",
    pets: "Mom to 3 rescues 🐱🐕🐕",
  },
  {
    name: "Mike Torres",
    title: "Senior Groomer",
    years: "7 yrs",
    specialty: "Large breeds · De-shedding",
    bio: "Mike specializes in working with large breeds and dogs that other groomers struggle with. His calm energy puts even the most anxious dogs at ease.",
    emoji: "👨",
    pets: "Dog dad to Bruno, a 90lb lab 🐕",
  },
  {
    name: "Aisha Patel",
    title: "Groomer & Cat Specialist",
    years: "5 yrs",
    specialty: "Cats · Small breeds · Styling",
    bio: "One of the few mobile groomers certified in cat grooming. Aisha brings the same gentle touch to kitties that makes PawsPerfect stand out.",
    emoji: "👩",
    pets: "Cat mom to Luna & Mochi 🐱🐱",
  },
  {
    name: "Jake Morales",
    title: "Groomer & Customer Care",
    years: "4 yrs",
    specialty: "Puppy intro · Styling · Creative",
    bio: "Jake is your pet's best new friend. His specialty is puppies' first grooming experiences, ensuring every pup learns to love spa day.",
    emoji: "👦",
    pets: "Puppy parent to Pretzel 🥨🐶",
  },
];

export default function Groomers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="groomers" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#DBEAFE] via-[#F97316] to-[#DBEAFE]" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 bg-[#DBEAFE] rounded-full px-4 py-2 mb-4"
          >
            <span>💙</span>
            <span className="font-nunito font-bold text-[#1D4ED8] text-sm">Pet Lovers, Every One</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-fredoka text-5xl md:text-6xl text-[#1E3A5F]"
          >
            Meet Our Groomers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-nunito text-[#6B7280] text-lg max-w-lg mx-auto mt-3"
          >
            Certified, insured, and genuinely obsessed with animals. Your pet is in the best hands.
          </motion.p>
        </div>

        {/* Groomers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {groomers.map((groomer, i) => (
            <motion.div
              key={groomer.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.12 * i }}
              className="group"
            >
              {/* Avatar */}
              <div className="relative mb-5">
                <div className="w-full aspect-square rounded-3xl bg-gradient-to-br from-[#DBEAFE] to-[#BFDBFE] flex items-center justify-center border-2 border-[#DBEAFE] group-hover:border-[#F97316]/50 transition-colors duration-500 overflow-hidden">
                  <div className="text-8xl">{groomer.emoji}</div>
                  {/* Decorative paws */}
                  <div className="absolute bottom-3 right-3 text-2xl opacity-20">🐾</div>
                  <div className="absolute top-3 left-3 text-lg opacity-20">🐾</div>
                </div>
                {/* Years badge */}
                <div className="absolute -bottom-3 -right-3 bg-[#F97316] text-white font-nunito font-bold text-xs px-3 py-1 rounded-full shadow-md">
                  {groomer.years} exp
                </div>
              </div>

              {/* Info */}
              <div>
                <h3 className="font-fredoka text-xl text-[#1E3A5F]">{groomer.name}</h3>
                <p className="font-nunito font-bold text-[#F97316] text-xs uppercase tracking-wide mb-1">{groomer.title}</p>
                <p className="font-nunito text-[#1D4ED8] text-xs mb-3">🎯 {groomer.specialty}</p>
                <p className="font-nunito text-[#6B7280] text-sm leading-relaxed mb-3">{groomer.bio}</p>
                <p className="font-nunito text-xs text-[#6B7280] bg-[#F8FAFF] rounded-xl px-3 py-2">{groomer.pets}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
