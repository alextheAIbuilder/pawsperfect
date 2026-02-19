"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1E3A5F] py-16 px-6 relative overflow-hidden">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path d="M0 30 Q360 60 720 30 Q1080 0 1440 30 L1440 0 L0 0 Z" fill="white" />
        </svg>
      </div>

      {/* Paw watermark */}
      <div className="absolute bottom-5 right-10 text-8xl opacity-5 select-none">🐾</div>

      <div className="max-w-7xl mx-auto pt-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-[#F97316] rounded-full flex items-center justify-center text-xl">🐾</div>
              <span className="font-fredoka text-2xl text-white">
                Paws<span className="text-[#F97316]">Perfect</span>
              </span>
            </div>
            <p className="font-nunito text-[#93C5FD] text-sm leading-relaxed mb-5">
              Salon-quality mobile pet grooming delivered to your doorstep. Stress-free for pets, convenient for you.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { label: "📷", name: "Instagram" },
                { label: "👍", name: "Facebook" },
                { label: "🐦", name: "TikTok" },
              ].map((s) => (
                <a
                  key={s.name}
                  href="#"
                  title={s.name}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F97316] transition-colors duration-300 text-lg"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-fredoka text-lg text-white mb-5">Services</h4>
            <ul className="space-y-2.5">
              {["Bath & Brush", "Full Groom", "De-Shedding", "Nail Trim & Grind", "Teeth Brushing", "Puppy First Groom"].map((s) => (
                <li key={s}>
                  <a href="#services" className="font-nunito text-sm text-[#93C5FD] hover:text-[#F97316] transition-colors flex items-center gap-2">
                    <span className="text-[#F97316] text-xs">🐾</span> {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-fredoka text-lg text-white mb-5">Company</h4>
            <ul className="space-y-2.5">
              {[
                ["#groomers", "Our Groomers"],
                ["#van", "Our Van"],
                ["#gallery", "Pet Gallery"],
                ["#pricing", "Pricing"],
                ["#reviews", "Reviews"],
                ["#booking", "Book Now"],
              ].map(([href, label]) => (
                <li key={label}>
                  <a href={href} className="font-nunito text-sm text-[#93C5FD] hover:text-[#F97316] transition-colors flex items-center gap-2">
                    <span className="text-[#F97316] text-xs">🐾</span> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-fredoka text-lg text-white mb-5">Get in Touch</h4>
            <div className="space-y-4">
              <div>
                <p className="font-nunito font-bold text-[#F97316] text-xs uppercase tracking-wide mb-1">Phone / Text</p>
                <p className="font-nunito text-[#93C5FD] text-sm">(512) 555-7PAW</p>
              </div>
              <div>
                <p className="font-nunito font-bold text-[#F97316] text-xs uppercase tracking-wide mb-1">Email</p>
                <p className="font-nunito text-[#93C5FD] text-sm">hello@pawsperfect.com</p>
              </div>
              <div>
                <p className="font-nunito font-bold text-[#F97316] text-xs uppercase tracking-wide mb-1">Hours</p>
                <p className="font-nunito text-[#93C5FD] text-sm">Mon – Sat: 8AM – 6PM<br />Sunday: 9AM – 4PM</p>
              </div>
              <div>
                <p className="font-nunito font-bold text-[#F97316] text-xs uppercase tracking-wide mb-1">Service Area</p>
                <p className="font-nunito text-[#93C5FD] text-sm">Austin, TX & surrounding areas (15-mile radius)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-nunito text-[#93C5FD]/60 text-xs">
            © {year} PawsPerfect Mobile Grooming. All rights reserved. Made with 🐾 for pet lovers.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a key={l} href="#" className="font-nunito text-[#93C5FD]/60 text-xs hover:text-[#F97316] transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
