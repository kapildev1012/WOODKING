import React from "react";
import { assets } from "../assets/assets";
import Title from "../components/Title";

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Page Title */}
      <div className="text-center pt-20 sm:pt-24 md:pt-20 lg:pt-24 pb-4">
        <div className="text-3xl font-serif">
          <Title text1={"ABOUT"} text2={"US"} />
        </div>
        <p className="text-xs text-gray-400 font-serif italic tracking-widest mt-2 uppercase">
          Crafting Timeless Structures & Luxury Spaces
        </p>
      </div>

      {/* Main Heritage Section */}
      <div className="my-8 flex flex-col lg:flex-row items-center gap-8 lg:gap-16 pb-10">
        {/* Left: Luxury Image Container */}
        <div className="w-full lg:w-1/2 relative flex justify-center">
          <div className="absolute inset-0 border border-[#D4AF37]/30 rounded-2xl transform translate-x-3 translate-y-3 pointer-events-none hidden sm:block z-0" />
          <img
            className="w-full max-w-[500px] rounded-2xl shadow-xl border border-black/5 relative z-10 object-cover"
            src={assets.about_img}
            alt="About WoodKing"
          />
        </div>

        {/* Right: Heritage Content */}
        <div className="flex flex-col gap-6 lg:w-1/2 text-gray-600 relative z-10 px-2 sm:px-0">
          <span className="text-[#D4AF37] font-serif uppercase tracking-[0.2em] text-xs font-bold">
            The WoodKing Heritage
          </span>
          <h3 className="text-2xl font-serif text-gray-900 leading-tight">
            Elevating Mountain Architecture with Timeless Precision
          </h3>
          <p className="text-sm leading-relaxed text-gray-600">
            Welcome to WoodKing, your ultimate destination for premium
            mountain construction and luxury architectural materials! We are dedicated
            to providing our clients with a seamless building experience by offering a wide
            range of high-quality products, from structural steel and cement to imported
            Deodar wood and premium modular kitchens.
          </p>
          <p className="text-sm leading-relaxed text-gray-600">
            At WoodKing, we strive to deliver exceptional structural integrity, a vast
            selection of interior finishes, and superior service. Since our inception,
            we've worked tirelessly to curate a diverse selection of high-quality building
            materials that cater to every architectural preference, from foundational strength
            to aesthetic beauty.
          </p>

          <div className="border-l-2 border-[#D4AF37] pl-4 my-2">
            <span className="block font-serif text-gray-800 font-semibold text-lg italic">
              Our Mission
            </span>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              To empower creators and homeowners with unmatched choice, ultimate durability,
              and professional confidence throughout the entire architectural journey.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="pt-2 pb-4 text-center">
        <div className="text-2xl font-serif">
          <Title text1={"WHY"} text2={"CHOOSE US"} />
        </div>
        <p className="text-xs text-gray-400 font-serif italic tracking-widest mt-1 uppercase">
          Uncompromising Standards of Excellence
        </p>
      </div>

      {/* Value Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-16 px-2 sm:px-0">
        {/* Pillar 1 */}
        <div className="bg-gradient-to-b from-white to-gray-50/50 border border-black/[0.06] hover:border-[#D4AF37]/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 flex flex-col gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-bl-full pointer-events-none transition-all duration-500 group-hover:scale-110" />
          <span className="font-serif text-3xl font-extrabold text-[#D4AF37]/30 select-none">
            01
          </span>
          <h4 className="font-serif text-lg font-bold text-gray-900 leading-tight">
            Quality Assurance
          </h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            We meticulously select and vet each product to ensure it meets our
            stringent quality and durability standards.
          </p>
        </div>

        {/* Pillar 2 */}
        <div className="bg-gradient-to-b from-white to-gray-50/50 border border-black/[0.06] hover:border-[#D4AF37]/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 flex flex-col gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-bl-full pointer-events-none transition-all duration-500 group-hover:scale-110" />
          <span className="font-serif text-3xl font-extrabold text-[#D4AF37]/30 select-none">
            02
          </span>
          <h4 className="font-serif text-lg font-bold text-gray-900 leading-tight">
            Convenience
          </h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            With our user-friendly interface and hassle-free ordering process,
            sourcing high-end materials has never been easier.
          </p>
        </div>

        {/* Pillar 3 */}
        <div className="bg-gradient-to-b from-white to-gray-50/50 border border-black/[0.06] hover:border-[#D4AF37]/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 flex flex-col gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-bl-full pointer-events-none transition-all duration-500 group-hover:scale-110" />
          <span className="font-serif text-3xl font-extrabold text-[#D4AF37]/30 select-none">
            03
          </span>
          <h4 className="font-serif text-lg font-bold text-gray-900 leading-tight">
            Exceptional Service
          </h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Our team of dedicated design and structural specialists is here to assist
            you at every phase, ensuring complete satisfaction.
          </p>
        </div>
      </div>

    </div>
  );
};

export default About;
