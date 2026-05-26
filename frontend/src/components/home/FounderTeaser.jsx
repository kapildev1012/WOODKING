import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import React from "react";

export default function FounderTeaser() {
  const features = [
    { title: "Army Veteran Precision", text: "25+ years of disciplined service & absolute integrity" },
    { title: "13+ Years Artistry", text: "Over 13 years of premium master timbercraft & engineering" },
    { title: "Certified Quality", text: "ISI marked premium materials" },
    { title: "Terrain Experts", text: "Specialized architects & structural engineers" },
  ];

  return (
    <section className="bg-white py-5 border-y border-black/5 rounded-3xl my-1 overflow-hidden text-black font-sans">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Column: Portrait & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[480px]"
          >
            {/* Gold bordered portrait frame */}
            <div 
              className="relative w-full max-w-[320px] aspect-[4/5] overflow-hidden rounded-3xl border-2 border-[#D4AF37] shadow-2xl z-10"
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

          </motion.div>

          {/* Right Column: Founder's Story & Letter */}
          <div className="flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-black mb-4 sm:mb-8 leading-tight">
                WoodKing Founder
              </h2>
              <div className="space-y-5 text-black/75 font-sans text-sm md:text-base leading-relaxed mb-6 sm:mb-8 italic">
                <p>
                  "Serving our nation in the Indian Army for over 25 years instilled in me a relentless discipline, respect for challenging mountain terrains, and an uncompromising commitment to absolute trust and integrity. After my retirement, I channeled this military precision into master timbercraft and structural woodworking, dedicating over 13 years (13+ years) to establishing WoodKing in Kangra, Himachal Pradesh."
                </p>
                <p>
                  "Building in high-altitude zones requires highly specialized engineering. From reinforced foundation layouts to weather-resistant, kiln-dried custom timber frames, we ensure every detail is built to endure generations."
                </p>
              </div>

              {/* Trust Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 sm:mb-10">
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
              <div className="flex items-center gap-6 mt-4 sm:mt-8">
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
                  <p className="text-[10px] text-[#D4AF37] tracking-wider uppercase font-bold mt-1">Founder & Indian Army Veteran</p>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
