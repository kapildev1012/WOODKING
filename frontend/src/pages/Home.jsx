import React from "react";
import HeroSection from "../components/home/HeroSection";
import InfiniteMarquee from "../components/home/InfiniteMarquee";
import ProductCategoriesGrid from "../components/home/ProductCategoriesGrid";
import FeaturedProducts from "../components/home/FeaturedProducts";
import CostEstimator from "../components/home/CostEstimator";
import FounderTeaser from "../components/home/FounderTeaser";
import QuerySection from "../components/home/QuerySection";

const Home = () => {
  return (
    <div className="flex flex-col gap-4 bg-white">
      {/* 1. Dark Parallax Hero Section (Slideshow Images Restored) */}
      <HeroSection />

      {/* 2. Infinite Brand Marquee (Looping Ticker) */}
      <InfiniteMarquee />

      {/* 3. 10-Category Asymmetric Product Grid (Light Contrast White/Black/Gold Theme with Photos) */}
      <ProductCategoriesGrid />

      {/* 3.5 Featured Products Grid */}
      <FeaturedProducts />

      {/* 4. Deeply Personal Founder & Author Story (Signature & Portrait) */}
      <FounderTeaser />

      {/* 5. Interactive Smart Cost Estimator (Math Equations Engine) */}
      <CostEstimator />

      {/* 6. Robust Consultation Booking & Inquiry Section (FAQ + WhatsApp Engine) */}
      <QuerySection />
    </div>
  );
};

export default Home;
