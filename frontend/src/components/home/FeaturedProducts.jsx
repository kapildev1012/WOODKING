import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../../context/ShopContext";
import ProductItem from "../ProductItem";

export default function FeaturedProducts() {
  const { products } = useContext(ShopContext);

  // Take first 4 products for display
  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <section className="bg-white py-14 border-y border-black/5 rounded-3xl my-2">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <span className="uppercase tracking-[0.3em] text-xs font-bold text-[#D4AF37] mb-4 block">
            Featured Collection
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-black mb-4">
            Trending Products
          </h2>
        </div>

        {/* 4-Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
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
        <div className="mt-12 text-center">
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
