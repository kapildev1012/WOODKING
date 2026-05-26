import React, { useState } from 'react';
import Title from '../components/Title';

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
        
        // Clear form after submission
        setFormData({ name: '', phone: '', serviceType: 'General Inquiry', query: '' });
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12 mb-20">
            <div className="text-center mb-10">
                <Title text1="REQUEST A" text2="CALL" />
                <p className="text-gray-500 mt-3 text-sm md:text-base max-w-xl mx-auto">
                    Provide us with a brief overview of your requirements, and our structural experts will get back to you promptly with tailored solutions.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input 
                        required 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all bg-gray-50/50" 
                        placeholder="Enter your full name" 
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input 
                        required 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all bg-gray-50/50" 
                        placeholder="e.g. +91 98765 43210" 
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service Required *</label>
                    <select 
                        required 
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all bg-gray-50/50 appearance-none cursor-pointer"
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
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Briefing / Query *</label>
                    <textarea 
                        required 
                        name="query"
                        value={formData.query}
                        onChange={handleChange}
                        rows="6"
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all resize-none bg-gray-50/50" 
                        placeholder="Please describe your project requirements, preferred materials, or any specific questions you have for our engineers..." 
                    ></textarea>
                </div>

                <button 
                    type="submit" 
                    className="mt-4 w-full bg-black text-white font-semibold py-4 rounded-lg hover:bg-gray-900 transition-colors duration-300 flex justify-center items-center gap-2"
                >
                    Submit & Send via WhatsApp
                </button>
            </form>
        </div>
    );
};

export default RequestCall;
