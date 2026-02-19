"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const services = ["Bath & Brush", "Full Groom", "De-Shedding Treatment", "Nail Trim & Grind", "Teeth Brushing", "Puppy's First Groom"];
const sizes = ["Small (under 15 lbs)", "Medium (15–35 lbs)", "Large (35–65 lbs)", "Extra Large (65+ lbs)"];
const groomers = ["No Preference", "Sarah Chen", "Mike Torres", "Aisha Patel", "Jake Morales"];
const times = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

export default function Booking() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="section-padding bg-gradient-to-br from-[#DBEAFE] via-white to-[#FED7AA]/20 relative overflow-hidden">
      {/* Decorative paws */}
      <div className="absolute top-10 right-10 text-9xl opacity-5 select-none rotate-12">🐾</div>
      <div className="absolute bottom-10 left-5 text-7xl opacity-5 select-none -rotate-12">🐾</div>

      <div className="max-w-6xl mx-auto px-6 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left: Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              className="inline-flex items-center gap-2 bg-[#F97316]/10 rounded-full px-4 py-2 mb-5"
            >
              <span>📅</span>
              <span className="font-nunito font-bold text-[#F97316] text-sm">Easy Online Booking</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-fredoka text-5xl md:text-6xl text-[#1E3A5F] leading-tight mb-4"
            >
              Book Your
              <br />
              <span className="text-[#F97316]">Mobile Visit</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="font-nunito text-[#6B7280] text-lg leading-relaxed mb-8"
            >
              We&apos;ll come to you! Fill out the form and we&apos;ll confirm your appointment within 2 hours. New clients get 15% off their first visit!
            </motion.p>

            {/* How it works */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="space-y-5"
            >
              {[
                { num: "1", emoji: "📋", text: "Fill out the booking form with your pet details" },
                { num: "2", emoji: "📱", text: "We confirm your time slot within 2 hours" },
                { num: "3", emoji: "🚐", text: "Our van arrives at your location on schedule" },
                { num: "4", emoji: "✨", text: "Sit back — your pet gets pampered!" },
              ].map((step) => (
                <div key={step.num} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F97316] text-white rounded-full flex items-center justify-center font-fredoka text-lg flex-shrink-0">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 flex-1 shadow-sm">
                    <span className="text-xl">{step.emoji}</span>
                    <span className="font-nunito text-[#1E3A5F] text-sm font-semibold">{step.text}</span>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Service area */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-8 bg-[#DBEAFE] rounded-2xl p-5"
            >
              <h4 className="font-fredoka text-xl text-[#1E3A5F] mb-2">📍 Service Area</h4>
              <p className="font-nunito text-[#6B7280] text-sm">We serve all of Austin, TX and surrounding areas within 15 miles. Travel fee of $10 applies beyond 10 miles.</p>
              <p className="font-nunito text-[#F97316] font-bold text-sm mt-2">📞 (512) 555-7PAW</p>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl border-2 border-[#DBEAFE] p-8 shadow-xl shadow-[#DBEAFE]/50">
                {/* New client badge */}
                <div className="bg-[#F97316]/10 border border-[#F97316]/20 rounded-2xl px-4 py-3 mb-6 text-center">
                  <span className="font-nunito font-bold text-[#F97316]">🎉 New Client? Get 15% off your first visit!</span>
                </div>

                {/* Owner section */}
                <h3 className="font-fredoka text-xl text-[#1E3A5F] mb-4">Your Info</h3>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">First Name</label>
                    <input type="text" required placeholder="Jennifer" className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] placeholder-[#6B7280]/40 transition-colors" />
                  </div>
                  <div>
                    <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Last Name</label>
                    <input type="text" required placeholder="Kim" className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] placeholder-[#6B7280]/40 transition-colors" />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Email</label>
                  <input type="email" required placeholder="jennifer@email.com" className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] placeholder-[#6B7280]/40 transition-colors" />
                </div>
                <div className="mb-5">
                  <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Phone</label>
                  <input type="tel" required placeholder="(512) 555-0000" className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] placeholder-[#6B7280]/40 transition-colors" />
                </div>

                {/* Pet section */}
                <h3 className="font-fredoka text-xl text-[#1E3A5F] mb-4">Your Pet 🐾</h3>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Pet Name</label>
                    <input type="text" required placeholder="Bella" className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] placeholder-[#6B7280]/40 transition-colors" />
                  </div>
                  <div>
                    <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Breed</label>
                    <input type="text" placeholder="Goldendoodle" className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] placeholder-[#6B7280]/40 transition-colors" />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Pet Size</label>
                  <select required className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] transition-colors">
                    <option value="">Select pet size...</option>
                    {sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Service</label>
                  <select required className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] transition-colors">
                    <option value="">Choose a service...</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Preferred Groomer</label>
                  <select className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] transition-colors">
                    {groomers.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>

                {/* Date/Time */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Date</label>
                    <input type="date" required className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] transition-colors" />
                  </div>
                  <div>
                    <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Time</label>
                    <select className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] transition-colors">
                      {times.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                {/* Address */}
                <div className="mb-3">
                  <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Your Address</label>
                  <input type="text" required placeholder="123 Main St, Austin, TX" className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] placeholder-[#6B7280]/40 transition-colors" />
                </div>

                {/* Special notes */}
                <div className="mb-5">
                  <label className="font-nunito font-bold text-[#1E3A5F] text-xs uppercase tracking-wide block mb-1">Anything we should know?</label>
                  <textarea rows={3} placeholder="Allergies, temperament, specific style requests, anxious around loud noises..." className="w-full border-2 border-[#DBEAFE] rounded-xl text-[#1E3A5F] font-nunito text-sm px-4 py-3 focus:outline-none focus:border-[#F97316] placeholder-[#6B7280]/40 transition-colors resize-none" />
                </div>

                <button type="submit" className="w-full bg-[#F97316] text-white font-nunito font-bold text-base py-4 rounded-2xl hover:bg-[#EA6B00] transition-colors duration-300 shadow-lg shadow-[#F97316]/30 flex items-center justify-center gap-2">
                  🐾 Book My Mobile Visit
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl border-2 border-[#F97316] p-12 text-center shadow-xl"
              >
                <div className="text-7xl mb-6">🎉</div>
                <h3 className="font-fredoka text-4xl text-[#1E3A5F] mb-3">Booking Confirmed!</h3>
                <p className="font-nunito text-[#6B7280] text-lg mb-4">
                  We&apos;ll send you a confirmation text within 2 hours. Get ready for a happy, freshly groomed pet!
                </p>
                <div className="text-4xl">🐾✨🐶</div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
