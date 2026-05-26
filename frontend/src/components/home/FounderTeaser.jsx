import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import React from "react";

export default function FounderTeaser() {
  const features = [
    { title: "Certified Quality", text: "ISI marked premium materials" },
    { title: "Expert Crew", text: "Terrain-specialized architects & structural engineers" },
    { title: "End-to-End Handling", text: "From custom 3D blueprinting to key handover" },
    { title: "Direct Sourcing", text: "Best mountain grade woods, zero middleman costs" },
  ];

  return (
    <section className="bg-white py-14 border-y border-black/5 rounded-3xl my-2 overflow-hidden text-black font-sans">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Portrait & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center relative min-h-[480px]"
          >
            {/* Gold bordered portrait frame */}
            <div 
              className="relative w-full max-w-[360px] aspect-[3/4] overflow-hidden rounded-3xl border-2 border-[#D4AF37] shadow-2xl z-10"
              style={{
                boxShadow: "0 20px 40px rgba(0,0,0,0.15), 0 0 25px rgba(212,175,55,0.2)"
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80" 
                alt="WoodKing Founder" 
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              {/* Gradient card shadow overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              
              {/* Founder Text */}
              <div className="absolute bottom-6 left-6 right-6 text-left">
                <p className="text-white text-lg font-serif font-black leading-tight tracking-wide">
                  SATISH KUMAR
                </p>
                <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest mt-1">
                  Founder & Master Builder
                </p>
              </div>
            </div>

            {/* Glowing wood-grain background design */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] z-0">
              <svg viewBox="0 0 400 400" className="w-[140%] h-[140%]" fill="none">
                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <circle
                    key={i}
                    cx="200"
                    cy="200"
                    r={28 * i}
                    stroke="#D4AF37"
                    strokeWidth="1"
                    strokeDasharray="5 5"
                  />
                ))}
              </svg>
            </div>

            {/* Float stats card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-4 right-4 sm:right-10 bg-black text-white px-6 py-4 rounded-2xl border border-[#D4AF37]/35 shadow-xl z-20"
            >
              <p className="text-3xl font-serif font-black text-[#D4AF37] leading-none">500+</p>
              <p className="text-[9px] uppercase tracking-widest text-white/60 mt-1">Premium Homes Built</p>
            </motion.div>
          </motion.div>

          {/* Right Column: Founder's Story & Letter */}
          <div className="flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="uppercase tracking-[0.3em] text-xs font-bold text-[#D4AF37] mb-4 block">Meet the Founder</span>
              <h2 className="text-4xl md:text-5xl font-serif text-black mb-8 leading-tight">
                Crafting Legacies in Wood & Stone.
              </h2>
              <div className="space-y-6 text-black/70 font-sans text-sm md:text-base leading-relaxed mb-10">
                <p>
                  "Founded in 2012 in the heart of Mandi, Himachal Pradesh, WoodKing began with a simple but non-negotiable vision: to bring structural trust, master craftsmanship, and luxury aesthetics to our mountain terrains."
                </p>
                <p>
                  "Building in Himachal requires specialized engineering. We ensure every foundation is reinforced, every wood panel is moisture-treated, and every design respects our native aesthetics. We stand by our core promise — **From Foundation to Finish**."
                </p>
              </div>

              {/* Trust Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {features.map((f, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex items-start gap-2.5"
                  >
                    <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-extrabold text-black text-xs uppercase tracking-wider mb-0.5">{f.title}</h4>
                      <p className="text-xs text-black/60 font-medium leading-normal">{f.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Digital Signature SVG */}
              <div className="flex items-center gap-6 mt-8">
                <svg viewBox="0 0 150 50" className="w-28 h-12 text-[#D4AF37] opacity-80 overflow-visible">
                  <path 
                    d="M10 30 C 25 10, 45 40, 60 20 C 75 5, 85 45, 100 25 C 115 10, 130 35, 140 15" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                  />
                  <path 
                    d="M30 25 L 120 25" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.2" 
                    strokeDasharray="4 4" 
                  />
                </svg>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest leading-none">SATISH KUMAR</p>
                  <p className="text-[10px] text-black/55 tracking-wider uppercase font-semibold mt-1">Founder, WoodKing Ecosystem</p>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
