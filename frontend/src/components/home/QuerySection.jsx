import { motion } from "framer-motion";
import { MessageCircle, Clock, Send, ShieldCheck, HelpCircle } from "lucide-react";
import React, { useState } from "react";

const serviceOptions = [
  "Complete House Construction",
  "Interior Design & Styling",
  "Premium Modular Kitchen",
  "Certified Material Supply",
  "Architecture & 3D Drafting",
  "Himachali Cottage Renovation",
];

const faqs = [
  { q: "Do you build in steep mountain terrains?", a: "Yes, our structural engineering team specialized in Himachali terrain builds conducts mandatory slope-stability, elevation and soil surveys before drafting blueprints." },
  { q: "Are your building materials certified?", a: "Absolutely. We supply 100% certified ISI marked steel, sand, clay bricks, and BIS-certified marine grade BWR plywood sourced directly from manufacturers." },
  { q: "How long does a full cottage construction take?", a: "A standard G+1 premium residential cottage takes between 8 to 12 months, taking into account seasonal weather variables in mountain elevations." },
];

export default function QuerySection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const messageText = `Namaste WoodKing!%0A%0A*NEW QUERY INQUIRY*%0A• *Name:* ${form.name}%0A• *Phone:* ${form.phone}%0A• *Service Needed:* ${form.service}%0A• *Message Details:* ${form.message}`;
    
    // WhatsApp Direct Endpoint (Founder conversion engine)
    window.open(`https://wa.me/918988310115?text=${messageText}`, "_blank");
  };

  return (
    <section className="bg-white border border-gray-100 rounded-3xl text-gray-900 py-10 relative overflow-hidden my-4" id="query-form">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.08),transparent_60%)] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Column — Info + FAQs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <span className="uppercase tracking-[0.3em] text-xs font-bold text-[#D4AF37] mb-2 block">
              Inquiry Desk
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-3">
              Have Questions? Talk to Our Engineers.
            </h2>
            <p className="text-gray-600 font-sans leading-relaxed mb-6 max-w-lg text-sm md:text-base">
              Whether you are ready to construct your cottage, looking for premium modular kitchen layouts, or need expert engineering counsel on Himachali terrain builds — we are here.
            </p>

            {/* Quick FAQs inside Query section */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg text-[#D4AF37] mb-2 uppercase tracking-wider pl-1">Frequently Asked</h4>
              {faqs.map((faq, idx) => (
                <div 
                   key={idx}
                  className="border-b border-gray-200 pb-3 cursor-pointer hover:bg-gray-50/80 rounded-xl px-2 -mx-2 transition-all duration-300"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                >
                  <div className="flex items-center justify-between gap-4 py-2">
                    <span className="text-sm font-bold tracking-wide hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                      <HelpCircle size={14} className="text-[#D4AF37]" /> {faq.q}
                    </span>
                    <span className="text-xs text-[#D4AF37]">{activeFaq === idx ? "−" : "+"}</span>
                  </div>
                  {activeFaq === idx && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="text-xs text-gray-500 leading-relaxed pl-6 mt-1"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Query Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="border border-white/40 rounded-2xl p-5 sm:p-8 bg-white/60 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-1 relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/35 flex items-center justify-center">
                  <Send className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="text-left">
                  <h3 className="font-serif text-lg sm:text-xl text-gray-900">
                    Submit Query
                  </h3>
                  <p className="text-[10px] sm:text-xs text-gray-500 leading-tight mt-0.5">
                    We will route you directly to our WhatsApp Desk
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 text-left">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1.5 font-bold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full bg-gray-50/80 border border-gray-200 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white hover:border-gray-300 hover:shadow-sm focus:shadow-md transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-bold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    required
                    className="w-full bg-gray-50/80 border border-gray-200 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white hover:border-gray-300 hover:shadow-sm focus:shadow-md transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-bold">
                    Service Needed
                  </label>
                  <div className="relative">
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-50/80 border border-gray-200 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white hover:border-gray-300 hover:shadow-sm focus:shadow-md transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-bold">
                    Inquiry Details
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your site constraints, plot details, or modular specifications..."
                    rows={4}
                    className="w-full bg-gray-50/80 border border-gray-200 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white hover:border-gray-300 hover:shadow-sm focus:shadow-md transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4AF37] text-black py-3.5 sm:py-4 uppercase text-[10px] sm:text-xs font-bold tracking-wider hover:bg-[#E5C158] hover:shadow-[0_8px_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 rounded-full border-none cursor-pointer mt-3"
                >
                  <MessageCircle size={16} /> Submit Inquiry via WhatsApp
                </button>
              </form>

              <div className="mt-5 flex items-center gap-2 justify-center text-[10px] text-gray-500">
                <ShieldCheck size={12} className="text-green-600" />
                <span>Encrypted Direct routing. Response in 2 hours.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
