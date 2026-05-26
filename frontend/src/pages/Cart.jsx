import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import { FaTruck, FaUndo, FaTrash } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Title from "../components/Title";

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    updateQuantity,
    getCartAmount,
    getCartCount,
  } = useContext(ShopContext);

  const navigate = useNavigate();
  const [cartData, setCartData] = useState([]);

  const subtotal = getCartAmount();
  const cartCount = getCartCount();
  const freeDeliveryThreshold = 200;
  const isEligibleForFreeDelivery = subtotal >= freeDeliveryThreshold;

  // Discount logic
  const discount =
    subtotal > 2000 ? 100 : subtotal > 1500 ? 50 : subtotal > 1000 ? 30 : 0;
  const bulkDiscount = cartCount >= 115 ? 30 : 0;
  const deliveryFee = isEligibleForFreeDelivery ? 0 : 30;
  const totalAfterDiscount = subtotal - discount - bulkDiscount;
  const tax =
    subtotal > 0 ? +((totalAfterDiscount + deliveryFee) * 0.05).toFixed(2) : 0;

  useEffect(() => {
    if (products.length > 0) {
      const temp = [];
      for (const id in cartItems) {
        for (const size in cartItems[id]) {
          const qty = cartItems[id][size];
          if (qty > 0) temp.push({ _id: id, size, quantity: qty });
        }
      }
      setCartData(temp);
    }
  }, [cartItems, products]);

  return (
    <div className="p-4 sm:p-6 md:p-8 lg:p-10 bg-white min-h-screen max-w-screen-xl mx-auto pb-32 text-gray-800">
      <div className="text-center text-2xl sm:text-3xl font-serif mb-8">
        <Title text1={"YOUR"} text2={"CART"} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartData.length === 0 ? (
            <div className="bg-white rounded-2xl border border-black/5 p-8 shadow-sm text-center flex flex-col items-center animate-fade-in">
              <div className="text-[3rem] animate-bounce mb-2">🛒</div>
              <h2 className="text-xl font-serif font-bold text-gray-800 mb-2">
                Your Cart is Empty
              </h2>
              <p className="text-xs text-gray-500 max-w-xs mb-6">
                Discover our premium architectural materials and luxury finishes.
              </p>
              <button
                onClick={() => navigate("/collection")}
                className="bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-black font-semibold px-6 py-2.5 rounded-full text-xs tracking-wider uppercase shadow-[0_2px_10px_rgba(212,175,55,0.3)] hover:shadow-[0_4px_15px_rgba(212,175,55,0.4)] transition-all"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cartData.map((item, i) => {
              const p = products.find((prod) => prod._id === item._id);
              if (!p) return null;

              return (
                <div
                  key={i}
                  className="bg-white flex flex-row items-start sm:items-center gap-4 p-4 rounded-2xl border border-black/5 shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 overflow-hidden rounded-xl bg-gray-50 flex-shrink-0 relative border border-black/5">
                    <img
                      src={p.image[0]}
                      alt={p.name}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                    {p.bestseller && (
                      <span className="absolute top-1 left-1 bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-bold">
                        Best
                      </span>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-1">
                      <h2 className="font-serif font-bold text-sm sm:text-base text-gray-900 leading-tight">
                        {p.name}
                      </h2>
                      <p className="font-bold text-sm sm:text-base text-black whitespace-nowrap ml-2 font-number">
                        {currency}{(p.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    
                    <p className="text-[11px] text-gray-500 mb-2">Size: <span className="font-bold text-gray-700 font-number">{item.size}</span></p>
                    
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg overflow-hidden">
                        <span className="text-[10px] text-gray-500 px-2 font-medium">QTY</span>
                        <select
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item._id, item.size, +e.target.value)
                          }
                          className="bg-transparent text-xs font-semibold py-1 pr-2 outline-none cursor-pointer font-number"
                        >
                          {[...Array(10).keys()].map((n) => (
                            <option key={n + 1} value={n + 1} className="font-number">
                              {n + 1}
                            </option>
                          ))}
                        </select>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateQuantity(item._id, item.size, 0)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                      >
                        <FaTrash className="text-sm" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Order Summary */}
        {cartData.length > 0 && (
          <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm sticky top-24 h-fit">
            <h2 className="text-lg font-serif font-bold mb-4 text-gray-900 border-b pb-3">
              Order Summary
            </h2>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex justify-between">
                <span>Items</span>
                <span className="font-semibold text-gray-900 font-number">{cartCount}</span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900 font-number">
                  {currency} {subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className={isEligibleForFreeDelivery ? "text-green-600 font-semibold" : "font-semibold text-gray-900 font-number"}>
                  {isEligibleForFreeDelivery
                    ? "Free"
                    : `${currency} ${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (5%)</span>
                <span className="font-semibold text-gray-900 font-number">
                  {currency} {tax.toFixed(2)}
                </span>
              </div>

              {/* Discount applied */}
              {discount > 0 && (
                <div className="flex justify-between text-sm font-semibold text-green-600">
                  <span>Applied Offer</span>
                  <span className="font-number">
                    − {currency} {discount.toFixed(2)}
                  </span>
                </div>
              )}

              {/* Offers Block */}
              <div className="border border-[#D4AF37]/30 p-3 rounded-xl bg-[#D4AF37]/5 text-xs space-y-2 mt-4">
                <p className="font-bold text-[#D4AF37] mb-1 text-[10px] uppercase tracking-wider">
                  Available Offers
                </p>
                <div className="flex justify-between items-center font-number">
                  <span>₹100 OFF on orders ₹2000+</span>
                  <span className={subtotal >= 2000 ? "text-green-600 font-bold" : "text-gray-400"}>
                    {subtotal >= 2000 ? "✓" : ""}
                  </span>
                </div>
                <div className="flex justify-between items-center font-number">
                  <span>₹50 OFF on orders ₹1500+</span>
                  <span className={subtotal >= 1500 && subtotal < 2000 ? "text-green-600 font-bold" : "text-gray-400"}>
                    {subtotal >= 1500 && subtotal < 2000 ? "✓" : ""}
                  </span>
                </div>
                <div className="flex justify-between items-center font-number">
                  <span>₹30 OFF on orders ₹1000+</span>
                  <span className={subtotal >= 1000 && subtotal < 1500 ? "text-green-600 font-bold" : "text-gray-400"}>
                    {subtotal >= 1000 && subtotal < 1500 ? "✓" : ""}
                  </span>
                </div>
                {subtotal < 1000 && (
                  <p className="text-right text-[10px] text-gray-500 italic mt-1 font-number">
                    Add ₹{1000 - subtotal} more to unlock first offer
                  </p>
                )}
              </div>

              <div className="border-t border-gray-100 pt-3 mt-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-base text-gray-900">Total</span>
                  <span className="font-black text-xl text-black font-number">
                    {currency} {(totalAfterDiscount + deliveryFee + tax).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate("/place-order")}
                className="w-full bg-black hover:bg-gray-800 text-white text-xs tracking-widest uppercase font-bold py-3.5 mt-6 rounded-full shadow-md transition-all duration-300 cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
