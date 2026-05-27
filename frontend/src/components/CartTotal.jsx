import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
  const { currency, getCartAmount } = useContext(ShopContext);

  const subtotal = getCartAmount();
  const delivery_fee = subtotal > 0 && subtotal < 200 ? 30 : 0;
  const tax = +((subtotal + delivery_fee) * 0.05).toFixed(2);
  const total = subtotal === 0 ? 0 : subtotal + delivery_fee + tax;

  const discount =
    subtotal > 2000 ? 100 : subtotal > 1500 ? 50 : subtotal > 1000 ? 30 : 0;

  return (
    <div className="w-full bg-white p-4 rounded-2xl shadow-md">
      {/* Title */}
      <div className="text-2xl mb-4">
        <Title text1={"CART"} text2={"TOTALS"} />
      </div>

      {/* Totals */}
      <div className="flex flex-col gap-2 text-sm text-gray-800">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p className="font-number">
            {currency} {subtotal.toFixed(2)}
          </p>
        </div>

        <div className="flex justify-between">
          <p>Shipping Fee</p>
          <p className="font-number">
            {currency} {delivery_fee.toFixed(2)}
          </p>
        </div>

        <div className="flex justify-between">
          <p>Tax (5%)</p>
          <p className="font-number">
            {currency} {tax.toFixed(2)}
          </p>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-green-700 font-medium">
            <span>Offer Applied</span>
            <span className="font-number">
              - {currency} {discount.toFixed(2)}
            </span>
          </div>
        )}

        <hr className="my-2" />

        <div className="flex justify-between font-bold text-base">
          <span>Total</span>
          <span className="font-number text-lg text-gray-900">
            {currency} {(total - discount).toFixed(2)}
          </span>
        </div>



        {/* Info Section */}
        <hr className="my-4" />
        <div className="text-xs text-gray-600 space-y-1">
          <p>100% Secure Payment</p>
          <p>Delivery estimated in 3-5 business days</p>
          <p>Easy returns & refunds</p>
          <p>Tax Included: 5%</p>
          <p>Customer support: <span className="font-number">+91-89883-10115</span></p>
        </div>

        {/* Rating Section */}
        <div className="mt-6 pt-5 border-t border-gray-100 bg-amber-50/20 p-4 rounded-xl border border-amber-100/30">
          <p className="text-[10px] font-black text-[#D4AF37] tracking-[2px] uppercase mb-2">
            Rate Your Cart Experience
          </p>
          <RatingStars />
        </div>
      </div>
    </div>
  );
};

const RatingStars = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleRating = (value) => {
    setRating(value);
    setSubmitted(true);
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`text-2xl transition-all duration-200 focus:outline-none cursor-pointer ${
              (hover || rating) >= star
                ? "text-[#D4AF37] scale-110 drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)]"
                : "text-gray-300 hover:text-gray-400"
            }`}
            onClick={() => handleRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(null)}
          >
            ★
          </button>
        ))}
      </div>
      {submitted && (
        <p className="text-emerald-700 text-xs font-bold mt-2 animate-fadeIn flex items-center gap-1.5 bg-emerald-50/60 p-2 rounded-lg border border-emerald-100/30 self-start">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          Thank you for rating us {rating} star{rating > 1 ? "s" : ""}!
        </p>
      )}
    </div>
  );
};

export default CartTotal;
