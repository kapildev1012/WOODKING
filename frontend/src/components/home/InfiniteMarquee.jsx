import { motion } from "framer-motion";
import React from "react";

const marqueeItems = [
  "Premium Plywood", "Modular Kitchens", "Italian Tiles", "Steel & Iron", 
  "Doors & Windows", "Home Consultation", "Architecture Planning", 
  "Interior Design", "Marble & Granite", "False Ceilings", "Bricks & Cement"
];

export default function InfiniteMarquee() {
  return (
    <div className="bg-[#0f0e0c] border-y border-[#D4AF37]/20 overflow-hidden py-5 flex relative group -mt-4 mb-2 rounded-xl">
      <motion.div
        animate={{ x: [0, "-50%"] }}
        transition={{ 
          repeat: Infinity, 
          ease: "linear", 
          duration: 35 
        }}
        className="flex whitespace-nowrap group-hover:[animation-play-state:paused]"
      >
        {/* Double the array to ensure seamless looping */}
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <div key={index} className="flex items-center">
            <span className="text-xs md:text-sm font-sans uppercase tracking-[0.25em] text-white/80 px-8">
              {item}
            </span>
            <div className="w-2.5 h-2.5 rotate-45 bg-[#D4AF37]/50 mx-4 shrink-0 shadow-[0_0_8px_rgba(212,175,55,0.3)]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
