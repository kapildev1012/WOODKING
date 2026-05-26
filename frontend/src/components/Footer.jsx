import { Instagram, Facebook, Youtube, Linkedin, Phone, Mail, MapPin, Clock } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-900 pt-20 pb-10 border-t border-gray-200 font-sans mt-12 rounded-3xl mb-4 shadow-sm">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <Link to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="text-2xl font-serif uppercase tracking-widest block text-gray-900 text-decoration-none">
              Wood<span className="text-[#D4AF37] font-light">King</span>
            </Link>
            <p className="text-sm md:text-base text-black leading-relaxed font-sans max-w-xs">
              Premium home construction and interior solutions in Himachal Pradesh. From Foundation to Finish.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white hover:border-transparent hover:shadow-md transition-all duration-300">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white hover:border-transparent hover:shadow-md transition-all duration-300">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white hover:border-transparent hover:shadow-md transition-all duration-300">
                <Youtube size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white hover:border-transparent hover:shadow-md transition-all duration-300">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="font-serif text-sm text-[#D4AF37] mb-6 uppercase tracking-widest font-black">Services</h4>
            <ul className="space-y-4 font-sans text-sm md:text-base text-black pl-0">
              <li><Link to="/about" className="hover:text-[#D4AF37] transition-all text-decoration-none text-black">Construction</Link></li>
              <li><Link to="/collection" className="hover:text-[#D4AF37] transition-all text-decoration-none text-black">Interior Design</Link></li>
              <li><Link to="/collection" className="hover:text-[#D4AF37] transition-all text-decoration-none text-black">Architecture Planning</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4AF37] transition-all text-decoration-none text-black">Consultation</Link></li>
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h4 className="font-serif text-sm text-[#D4AF37] mb-6 uppercase tracking-widest font-black">Products</h4>
            <ul className="space-y-4 font-sans text-sm md:text-base text-black pl-0">
              <li><Link to="/collection" className="hover:text-[#D4AF37] transition-all text-decoration-none text-black">Premium Plywood</Link></li>
              <li><Link to="/collection" className="hover:text-[#D4AF37] transition-all text-decoration-none text-black">Modular Kitchens</Link></li>
              <li><Link to="/collection" className="hover:text-[#D4AF37] transition-all text-decoration-none text-black">Italian Tiles</Link></li>
              <li><Link to="/collection" className="hover:text-[#D4AF37] transition-all text-decoration-none text-black">Steel & Iron</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-serif text-sm text-[#D4AF37] mb-6 uppercase tracking-widest font-black">Contact Us</h4>
            <ul className="space-y-4 font-sans text-sm md:text-base text-black pl-0">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="leading-relaxed">Vill. Sadwan, P.O. Gali, Distt. Kangra, Himachal Pradesh - 177108</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#D4AF37] shrink-0" />
                <span>+91 89883 10115</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#D4AF37] shrink-0" />
                <span>satishfeb08@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-[#D4AF37] shrink-0" />
                <span>Mon-Sat: 9AM - 7PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-black">
          <p>&copy; {new Date().getFullYear()} WoodKing. All rights reserved.</p>
          <p className="font-serif italic tracking-wider text-[#D4AF37]/80">From Foundation to Finish.</p>
        </div>
      </div>
    </footer>
  );
}
