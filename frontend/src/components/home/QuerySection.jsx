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
    <section className="bg-black border border-white/5 rounded-3xl text-white py-14 relative overflow-hidden my-2" id="query-form">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.04),transparent_60%)]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column — Info + FAQs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <span className="uppercase tracking-[0.3em] text-xs font-bold text-[#D4AF37] mb-4 block">
              Inquiry Desk
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
              Have Questions? Talk to Our Engineers.
            </h2>
            <p className="text-white/60 font-sans leading-relaxed mb-12 max-w-lg text-sm md:text-base">
              Whether you are ready to construct your cottage, looking for premium modular kitchen layouts, or need expert engineering counsel on Himachali terrain builds — we are here.
            </p>

            {/* Quick FAQs inside Query section */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg text-[#D4AF37] mb-4 uppercase tracking-wider pl-1">Frequently Asked</h4>
              {faqs.map((faq, idx) => (
                <div 
                  key={idx}
                  className="border-b border-white/10 pb-3 cursor-pointer"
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
                      className="text-xs text-white/55 leading-relaxed pl-6 mt-1"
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
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/35 flex items-center justify-center">
                  <Send className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="text-left">
                  <h3 className="font-serif text-xl text-white">
                    Submit Query
                  </h3>
                  <p className="text-xs text-white/45">
                    We will route you directly to our WhatsApp Desk
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-white/60 mb-2 font-bold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-white/60 mb-2 font-bold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    required
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-white/60 mb-2 font-bold">
                    Service Needed
                  </label>
                  <div className="relative">
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors appearance-none cursor-pointer"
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
                  <label className="block text-[10px] uppercase tracking-wider text-white/60 mb-2 font-bold">
                    Inquiry Details
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your site constraints, plot details, or modular specifications..."
                    rows={4}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4AF37]/50 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4AF37] text-black py-4 uppercase text-xs font-bold tracking-wider hover:bg-[#E5C158] transition-colors hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] active:scale-[0.98] flex items-center justify-center gap-2 rounded-full border-none cursor-pointer"
                >
                  <MessageCircle size={16} /> Submit Inquiry via WhatsApp
                </button>
              </form>

              <div className="mt-5 flex items-center gap-2 justify-center text-[10px] text-white/40">
                <ShieldCheck size={12} className="text-green-400" />
                <span>Encrypted Direct routing. Response in 2 hours.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
