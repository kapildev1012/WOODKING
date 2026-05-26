import { motion, AnimatePresence } from "framer-motion";
import { PhoneCall, ArrowRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

export default function HeroSection() {
  const heroImages = [assets.hero_img, assets.hero_img2, assets.hero_img3];
  const imageLabels = ["Premium", "Luxury", "Exclusive"];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 3000); // Change image every 3 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen lg:min-h-[90vh] bg-[#FAFAFA] text-black overflow-hidden flex items-center pt-8 sm:pt-12 pb-16 lg:pb-0">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-gradient-to-b from-[#D4AF37]/5 to-transparent blur-3xl" />
        <div className="absolute bottom-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-t from-gray-200/40 to-transparent blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10 w-full flex-grow flex items-center">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8 w-full">
          
          {/* Text Column — Top on Mobile, Left on Desktop */}
          <div className="w-full lg:w-1/2 text-center lg:text-left relative z-10 flex flex-col items-center lg:items-start">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-[1px] w-8 sm:w-12 bg-[#D4AF37]"></span>
              <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-[10px] sm:text-xs font-bold">Premium Materials</span>
              <span className="h-[1px] w-8 sm:w-12 bg-[#D4AF37]"></span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-[1.05] text-gray-900"
            >
              <span className="block font-light text-gray-800 mb-2">Mastering Woodwork</span>
              <span className="block">
                <span className="font-light italic text-gray-700">with </span>
                <span className="font-bold text-[#D4AF37] drop-shadow-sm">WoodKing</span>
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-sm sm:text-base text-gray-600 mb-10 max-w-lg leading-relaxed font-sans"
            >
              Where nature's raw beauty meets master carpentry. We source certified sustainable woods to create custom-milled panels, designer kitchen fittings, and premium structural timber elements built to endure.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row flex-wrap gap-4 w-full sm:w-auto justify-center lg:justify-start"
            >
              <Link to="/request-call" className="w-full sm:w-auto">
                <button className="bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-black px-8 py-3.5 uppercase text-xs font-bold tracking-widest hover:shadow-[0_8px_25px_rgba(212,175,55,0.4)] transition-all duration-300 rounded-full flex items-center justify-center gap-3 w-full sm:w-auto shadow-md">
                  <PhoneCall size={16} /> Request Call
                </button>
              </Link>
              <Link to="/collection" className="w-full sm:w-auto">
                <button className="bg-white border border-gray-200 text-gray-900 px-8 py-3.5 uppercase text-xs font-bold tracking-widest hover:border-gray-900 transition-all duration-300 rounded-full flex items-center justify-center gap-3 w-full sm:w-auto shadow-sm group">
                  Explore Timber <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </motion.div>

            {/* Quick Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-12 flex items-center justify-center lg:justify-start gap-6 sm:gap-10 border-t border-gray-200 pt-6 w-full max-w-lg"
            >
              <div className="text-center lg:text-left">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">1256</p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1">Creations</p>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="text-center lg:text-left">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">13+</p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1">Years Artistry</p>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="text-center lg:text-left">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">100%</p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1">Certified</p>
              </div>
            </motion.div>
            
          </div>

          {/* Photo Column — Bottom on Mobile, Right on Desktop */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-4 lg:mt-0">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[560px] aspect-square sm:aspect-[5/4] lg:aspect-[4/3] rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] bg-white p-2 sm:p-3"
            >
              <div className="w-full h-full rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden relative">
                <AnimatePresence>
                  <motion.img
                    key={currentImage}
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    src={heroImages[currentImage]}
                    alt="Premium WoodKing Project"
                    className="w-full h-full object-cover object-center absolute inset-0"
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" }}
                  />
                </AnimatePresence>
                
                {/* Elegant overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
                
                <div className="absolute top-4 sm:top-6 right-4 sm:right-6 bg-white/90 backdrop-blur-md rounded-full py-2 px-4 flex items-center gap-2 shadow-xl">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse shadow-[0_0_8px_#D4AF37]" />
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-bold text-gray-900">{imageLabels[currentImage]}</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
