import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../../context/ShopContext";
import ProductItem from "../ProductItem";

export default function FeaturedProducts() {
  const { products } = useContext(ShopContext);

  // Top 3 highest-rated products
  const featuredProducts = [...(products || [])]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3);

  return (
    <section className="bg-white py-5 border-y border-black/5 rounded-3xl my-1">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-6 sm:mb-8">
          <span className="uppercase tracking-[0.3em] text-xs font-bold text-[#D4AF37] mb-2 block">
            Featured Collection
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-black mb-3">
            Trending Products
          </h2>
        </div>

        {/* 3-Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredProducts.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
              rating={item.rating}
              subCategory={item.subCategory}
            />
          ))}
        </div>

        {/* View More Button */}
        <div className="mt-6 sm:mt-8 text-center">
          <Link
            to="/collection"
            className="inline-flex items-center justify-center px-8 py-3 border border-black text-black uppercase tracking-widest text-xs font-bold hover:bg-black hover:text-white transition-colors duration-300"
          >
            View More Products
          </Link>
        </div>
      </div>
    </section>
  );
}
