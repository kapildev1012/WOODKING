import { motion, AnimatePresence } from "framer-motion";
import { PhoneCall, ArrowRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

export default function HeroSection() {
  const heroImages = [assets.hero_img, assets.hero_img2, assets.hero_img3];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen bg-white text-black overflow-hidden flex items-center -mt-4 pb-16">
      
      {/* Soft Background Accent */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gray-50 to-transparent" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-8 sm:px-12 md:px-24 relative z-10 w-full flex-grow flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full py-6">
          
          {/* Left Column — Text content */}
          <div className="w-full lg:w-1/2 text-left relative z-10 py-6">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-3 mb-6 border border-gray-200 rounded-full px-4 py-2 bg-white shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-600 font-bold">
                Premium Construction Ecosystem
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif mb-6 leading-[1.15]"
            >
              <span className="italic font-light block text-gray-800">Crafting Your</span>
              <span className="font-bold text-[#D4AF37] drop-shadow-sm">Mountain Legacy</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-sm md:text-base text-gray-600 mb-8 max-w-lg leading-relaxed font-sans"
            >
              From Foundation to Finish. We combine century-old craftsmanship with modern architectural precision to build enduring, luxury homes that stand the test of time.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row flex-wrap gap-4"
            >
              <Link to="/request-call">
                <button className="bg-[#D4AF37] text-white px-8 py-4 uppercase text-xs font-bold tracking-wider hover:bg-black transition-all duration-300 shadow-[0_8px_20px_rgba(212,175,55,0.3)] rounded-full flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto border-none">
                  <PhoneCall size={16} /> Request Call
                </button>
              </Link>
              <Link to="/collection">
                <button className="bg-white border-2 border-gray-900 text-gray-900 px-8 py-4 uppercase text-xs font-bold tracking-wider hover:bg-gray-900 hover:text-white transition-all duration-300 rounded-full flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto shadow-sm">
                  Explore Materials <ArrowRight size={16} />
                </button>
              </Link>
            </motion.div>

            {/* Quick Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-12 flex items-center gap-8 border-t border-gray-100 pt-8"
            >
              <div>
                <p className="text-2xl font-serif font-bold text-gray-900">500+</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1">Projects Done</p>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div>
                <p className="text-2xl font-serif font-bold text-gray-900">12+</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1">Years Exp.</p>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div>
                <p className="text-2xl font-serif font-bold text-gray-900">100%</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1">Satisfaction</p>
              </div>
            </motion.div>
            
          </div>

          {/* Right Column — Clean Image with Shadow */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, x: 20 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="relative w-full max-w-[500px] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] bg-white p-2"
            >
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <AnimatePresence>
                  <motion.img
                    key={currentImage}
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    src={heroImages[currentImage]}
                    alt="Premium WoodKing Project"
                    className="w-full h-full object-cover object-center absolute inset-0"
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" }}
                  />
                </AnimatePresence>
                {/* Soft gradient overlay for elegance */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50">
                    <p className="text-gray-900 font-serif italic text-sm border-l-2 border-[#D4AF37] pl-3">
                      "Building homes that echo the grandeur of the mountains."
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
