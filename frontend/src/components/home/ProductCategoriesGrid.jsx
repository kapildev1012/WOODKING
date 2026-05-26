import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  { 
    name: "Wood & Plywood", 
    desc: "Premium grade MR & BWR plywood, veneers, and laminates for lasting interiors.", 
    bg: "bg-[#0A0806] border-[#D4AF37]/25 text-white", 
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80",
    span: "md:col-span-2 md:row-span-2 sm:min-h-[400px] min-h-0" 
  },
  { 
    name: "Premium Tiles", 
    desc: "Imported Italian marble & premium large-format ceramic tiles.", 
    bg: "bg-[#FAF8F5] border-black/5 text-black", 
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    span: "sm:min-h-[250px] min-h-0" 
  },
  { 
    name: "Modular Kitchens", 
    desc: "Custom designed luxury kitchens with soft-close mechanisms.", 
    bg: "bg-[#121212] border-white/5 text-white", 
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80",
    span: "sm:min-h-[250px] min-h-0" 
  },
  { 
    name: "Doors & Windows", 
    desc: "Teakwood, UPVC, and metal modern security fixtures.", 
    bg: "bg-[#FAF8F5] border-black/5 text-black", 
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
    span: "sm:min-h-[250px] min-h-0" 
  },
  { 
    name: "Interior Solutions", 
    desc: "Complete sliding wardrobe systems, architectural paneling.", 
    bg: "bg-[#0A0806] border-[#D4AF37]/30 text-gold", 
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
    span: "sm:min-h-[250px] min-h-0" 
  },
  { 
    name: "Steel & Iron", 
    desc: "Premium quality TMT rebars & structural steel girders.", 
    bg: "bg-[#1C1F22] border-white/5 text-white", 
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    span: "md:col-span-2 sm:min-h-[250px] min-h-0" 
  },
  { 
    name: "Cement & Sand", 
    desc: "Ultra-high strength structural OPC & PPC grade cements.", 
    bg: "bg-[#F2EFEA] border-black/5 text-black", 
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80",
    span: "sm:min-h-[250px] min-h-0" 
  },
  { 
    name: "Bricks & Blocks", 
    desc: "High-density clay red bricks & modern aerated AAC blocks.", 
    bg: "bg-[#FAF8F5] border-black/5 text-black", 
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    span: "sm:min-h-[250px] min-h-0" 
  },
  { 
    name: "Architecture", 
    desc: "Full detailed structural floor plans & premium 3D modeling.", 
    bg: "bg-[#0B0F0F] border-white/5 text-white", 
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80",
    span: "sm:min-h-[250px] min-h-0" 
  },
];

export default function ProductCategoriesGrid() {
  const navigate = useNavigate();

  return (
    <section className="bg-white py-14 border-y border-black/5 rounded-3xl my-2">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="uppercase tracking-[0.3em] text-xs font-bold text-[#D4AF37] mb-4 block">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-serif text-black mb-4">Everything Your Home Requires.</h2>
            <p className="text-black/60 font-sans text-sm md:text-base leading-relaxed">From raw foundation materials to premium luxury finishes, we provide a complete, vertically integrated ecosystem for building and designing your dream space.</p>
          </motion.div>
          <motion.button 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            onClick={() => navigate("/collection")}
            className="shrink-0 border-b border-[#D4AF37] pb-1.5 text-xs uppercase tracking-widest font-black text-[#D4AF37] hover:text-black hover:border-black transition-all duration-300 inline-flex items-center gap-2"
          >
            View All Products <ArrowRight size={16} />
          </motion.button>
        </div>
      </div>

      {/* Infinite Looping Carousel (Full Bleed) */}
      <div className="overflow-hidden relative w-full pt-4 pb-8">
          <motion.div
            className="flex gap-5 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 45,
                ease: "linear",
              },
            }}
          >
            {[...categories, ...categories].map((cat, idx) => (
              <div
                key={idx}
                onClick={() => navigate("/collection")}
                className={`group relative overflow-hidden rounded-2xl p-6 sm:p-8 flex flex-col justify-end cursor-pointer border hover:border-[#D4AF37]/50 transition-all duration-500 ease-out hover:shadow-[0_12px_40px_rgba(212,175,55,0.12)] hover:-translate-y-2 transform-gpu h-[240px] sm:h-[300px] shrink-0 active:scale-[0.97] ${cat.bg} ${cat.span.includes("col-span-2") ? "w-[300px] sm:w-[500px]" : "w-[280px] sm:w-[350px]"}`}
              >
                {/* Category Background Photo (with luxury grayscale to full-color scale hover & active dark effects) */}
                {cat.image ? (
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out transform-gpu will-change-transform scale-100 group-hover:scale-105 pointer-events-none brightness-[0.8] group-hover:brightness-[0.7] group-active:brightness-[0.5]"
                    style={{ backgroundImage: `url(${cat.image})` }}
                  />
                ) : (
                  /* Dynamic Custom Gradient Highlight for the Consultation card (No background photo, darkens on tap) */
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37] via-[#E5C158] to-[#B8901C] transition-all duration-700 group-hover:scale-105 pointer-events-none group-active:brightness-[0.7]" />
                )}

                {/* Gradient Dark Overlay (always active on mobile for white text legibility, only active on dark cards for desktop, deepens on active click) */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none transition-all duration-300 group-active:from-black/95 group-active:via-black/70 ${
                    cat.bg.includes("text-white") || !cat.image ? "opacity-90" : "opacity-90 md:opacity-0"
                  }`} 
                />
                
                {/* Gradient Light Overlay (only active on desktop for light card themes to retain design system consistency) */}
                {cat.bg.includes("text-black") && cat.image && (
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent opacity-85 pointer-events-none hidden md:block" 
                    style={{ mixBlendMode: "overlay" }} 
                  />
                )}

                <div className="relative z-10 text-left">
                  {/* Title: Always white on mobile viewports for photo readability, styled responsively on desktop */}
                  <h3 className={`text-xl sm:text-2xl md:text-3xl font-serif mb-2 transform-gpu transition-all duration-500 ease-out group-hover:-translate-y-1 text-white md:${
                    cat.bg.includes("text-black") && !cat.bg.includes("text-white") ? "text-black font-extrabold" : "text-white"
                  }`}>
                    {cat.name}
                  </h3>
                  
                  {/* Expandable description */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500">
                    <div className="overflow-hidden">
                      <p className={`text-xs md:text-sm pb-2 transform-gpu translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out text-white/95 md:${
                        cat.bg.includes("text-black") && !cat.bg.includes("text-white") ? "text-black/85 font-semibold" : "text-white/85 font-medium"
                      }`}>
                        {cat.desc}
                      </p>
                    </div>
                  </div>

                  {/* Arrow fade in */}
                  <div className="absolute right-0 bottom-0 opacity-0 group-hover:opacity-100 transform-gpu translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500 ease-out">
                    <ArrowRight 
                      size={20} 
                      className={`max-md:text-white md:${
                        cat.bg.includes("text-black") && !cat.bg.includes("text-white") ? "text-black" : "text-[#D4AF37]"
                      }`} 
                    />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
    </section>
  );
}
