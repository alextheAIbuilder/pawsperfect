"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Our Van", href: "#van" },
  { label: "Groomers", href: "#groomers" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md shadow-[#DBEAFE]/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#F97316] rounded-full flex items-center justify-center text-white text-xl group-hover:bg-[#EA6B00] transition-colors duration-300">
            🐾
          </div>
          <span className="font-fredoka text-2xl text-[#1E3A5F]">
            Paws<span className="text-[#F97316]">Perfect</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-nunito font-600 text-sm text-[#1E3A5F] hover:text-[#F97316] transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#F97316] rounded-full group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a
            href="#booking"
            className="bg-[#F97316] text-white font-nunito font-bold text-sm px-6 py-2.5 rounded-full hover:bg-[#EA6B00] transition-colors duration-300 shadow-md shadow-[#F97316]/30"
          >
            Book Mobile Visit
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-0.5 bg-[#F97316] rounded transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`h-0.5 bg-[#F97316] rounded transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 bg-[#F97316] rounded transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white/98 border-t border-[#DBEAFE] overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-nunito font-semibold text-[#1E3A5F] hover:text-[#F97316] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className="bg-[#F97316] text-white font-nunito font-bold text-sm px-6 py-3 rounded-full text-center hover:bg-[#EA6B00] transition-colors"
              >
                Book Mobile Visit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
