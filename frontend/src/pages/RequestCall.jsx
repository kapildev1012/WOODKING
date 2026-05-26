import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, CheckCircle2 } from 'lucide-react';

const RequestCall = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        serviceType: 'General Inquiry',
        query: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const text = `*New Consultation Request*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Service Type:* ${formData.serviceType}\n*Project Details/Query:* ${formData.query}`;
        const encodedText = encodeURIComponent(text);
        
        const whatsappUrl = `https://wa.me/918988310115?text=${encodedText}`;
        window.open(whatsappUrl, '_blank');
        
        setFormData({ name: '', phone: '', serviceType: 'General Inquiry', query: '' });
    };

    return (
        <div className="bg-[#FAFAFA] min-h-screen py-16 sm:py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
                
                {/* Decorative background blurs */}
                <div className="absolute top-0 left-10 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-10 w-72 h-72 bg-gray-200/50 rounded-full blur-3xl pointer-events-none" />

                <div className="text-center mb-12 sm:mb-16 relative z-10">
                    <motion.span 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="uppercase tracking-[0.3em] text-[10px] sm:text-xs font-bold text-[#D4AF37] mb-4 block"
                    >
                        Expert Consultation
                    </motion.span>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-5xl font-serif text-gray-900 mb-6"
                    >
                        Request a Call
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
                    >
                        Share a brief overview of your requirements. Our master builders and structural experts will review your request and contact you directly with tailored solutions.
                    </motion.p>
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="bg-white/80 backdrop-blur-xl p-6 sm:p-12 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-white/60 relative z-10"
                >
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 sm:gap-8">
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">Full Name *</label>
                                <input 
                                    required 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white focus:ring-4 focus:ring-[#D4AF37]/10 transition-all" 
                                    placeholder="Enter your full name" 
                                />
                            </div>
                            
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">Phone Number *</label>
                                <input 
                                    required 
                                    type="tel" 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white focus:ring-4 focus:ring-[#D4AF37]/10 transition-all" 
                                    placeholder="+91 98XXX XXXXX" 
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">Service Required *</label>
                            <select 
                                required 
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white focus:ring-4 focus:ring-[#D4AF37]/10 transition-all appearance-none cursor-pointer"
                            >
                                <option value="General Inquiry">General Inquiry</option>
                                <option value="New Construction / Building">New Construction / Building</option>
                                <option value="Interior Design & Furnishing">Interior Design & Furnishing</option>
                                <option value="Renovation / Remodeling">Renovation / Remodeling</option>
                                <option value="Custom Furniture">Custom Furniture</option>
                                <option value="Modular Kitchen & Wardrobe">Modular Kitchen & Wardrobe</option>
                                <option value="Material Sourcing / Export">Material Sourcing / Export</option>
                                <option value="Commercial Fit-outs">Commercial Fit-outs</option>
                                <option value="Consultation & Estimation">Consultation & Estimation</option>
                                <option value="Partnership / B2B">Partnership / B2B</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">Project Briefing / Query *</label>
                            <textarea 
                                required 
                                name="query"
                                value={formData.query}
                                onChange={handleChange}
                                rows="5"
                                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white focus:ring-4 focus:ring-[#D4AF37]/10 transition-all resize-none" 
                                placeholder="Please describe your project requirements, preferred materials, or any specific questions..." 
                            ></textarea>
                        </div>

                        <div className="pt-2">
                            <button 
                                type="submit" 
                                className="w-full sm:w-auto px-10 bg-gray-900 text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-black hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex justify-center items-center gap-3 rounded-full mx-auto"
                            >
                                <MessageSquare size={16} /> Submit via WhatsApp
                            </button>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-6 text-xs text-gray-500 font-medium">
                            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-[#D4AF37]"/> Fast Response</span>
                            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-[#D4AF37]"/> Direct Expert Access</span>
                            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-[#D4AF37]"/> Secure Details</span>
                        </div>

                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default RequestCall;
