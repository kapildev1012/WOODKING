import React from "react";
import { assets } from "../assets/assets";
import { MapPin, Phone, Mail, Clock, Briefcase, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="bg-white text-gray-900 pb-20">
      {/* Header Section (Removed border-t) */}
      <div className="pt-12 sm:pt-16 pb-12 sm:pb-20 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="uppercase tracking-[0.3em] text-xs font-bold text-[#D4AF37] mb-4 block"
        >
          Connect With Us
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-serif text-gray-900 mb-6"
        >
          Let's Start Your Project
        </motion.h1>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left: Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-square shadow-2xl"
        >
          <img
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            src={assets.contact_img}
            alt="WoodKing Office"
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" }}
          />
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        </motion.div>

        {/* Right: Contact Details */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col justify-center space-y-12"
        >
          {/* Headquarters */}
          <div>
            <h3 className="text-2xl font-serif text-gray-900 mb-6 flex items-center gap-3">
              <MapPin className="text-[#D4AF37] shrink-0" size={24} /> WoodKing Headquarters
            </h3>
            <div className="space-y-4 pl-9 text-gray-600 font-sans text-sm sm:text-base">
              <p className="leading-relaxed">
                Vill. Sadwan, P.O. Gali<br />
                Distt. Kangra, Himachal Pradesh - 177108<br />
                India
              </p>
              <div className="pt-4 space-y-3">
                <p className="flex items-center gap-3"><Phone size={16} className="text-[#D4AF37] shrink-0" /> +91 89883 10115</p>
                <p className="flex items-center gap-3"><Mail size={16} className="text-[#D4AF37] shrink-0" /> satishfeb08@gmail.com</p>
                <p className="flex items-center gap-3"><Clock size={16} className="text-[#D4AF37] shrink-0" /> Mon-Sat: 9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          {/* Careers */}
          <div className="pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-serif text-gray-900 mb-4 flex items-center gap-3">
              <Briefcase className="text-[#D4AF37] shrink-0" size={24} /> Careers at WoodKing
            </h3>
            <p className="pl-9 text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">
              We are constantly seeking master craftsmen, architects, and structural engineers to join our growing team in the mountains.
            </p>
            <div className="pl-9">
              <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-900 px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300">
                Explore Openings <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
