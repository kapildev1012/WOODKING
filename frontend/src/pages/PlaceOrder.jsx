import axios from "axios";
import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setFormData((data) => ({ ...data, [name]: value }));
  };

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Order Payment",
      description: "Order Payment",
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        try {
          const { data } = await axios.post(
            backendUrl + "/api/order/verifyRazorpay",
            response,
            { headers: { token } }
          );
          if (data.success) {
            navigate("/orders");
            setCartItems({});
          }
        } catch (error) {
          console.log(error);
          toast.error(error.message);
        }
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!token) {
      toast.error("Please log in to place an order.");
      return;
    }

    try {
      let orderItems = [];

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );
            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      const subtotal = getCartAmount();
      const deliveryCharge = subtotal > 0 && subtotal < 200 ? 30 : 0;
      const tax = +((subtotal + deliveryCharge) * 0.05).toFixed(2);
      const discount = subtotal > 2000 ? 100 : subtotal > 1500 ? 50 : subtotal > 1000 ? 30 : 0;
      const finalAmount = subtotal === 0 ? 0 : subtotal + deliveryCharge + tax - discount;

      let orderData = {
        address: formData,
        items: orderItems,
        amount: finalAmount,
        deliveryCharge: deliveryCharge,
        discount: discount,
      };

      switch (method) {
        case "cod":
          const response = await axios.post(
            backendUrl + "/api/order/place",
            orderData,
            { headers: { token } }
          );
          if (response.data.success) {
            setCartItems({});
            navigate("/orders");
          } else {
            toast.error(response.data.message);
          }
          break;

        case "stripe":
          const responseStripe = await axios.post(
            backendUrl + "/api/order/stripe",
            orderData,
            { headers: { token } }
          );
          if (responseStripe.data.success) {
            const { session_url } = responseStripe.data;
            window.location.replace(session_url);
          } else {
            toast.error(responseStripe.data.message);
          }
          break;

        case "razorpay":
          const responseRazorpay = await axios.post(
            backendUrl + "/api/order/razorpay",
            orderData,
            { headers: { token } }
          );
          if (responseRazorpay.data.success) {
            initPay(responseRazorpay.data.order);
          }
          break;

        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col md:flex-row justify-between gap-8 pt-8 sm:pt-10 md:pt-12 lg:pt-14 min-h-[80vh] max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 text-gray-800"
    >
      {/* ------------- Left Side: Shipping Info ---------------- */}
      <div className="flex flex-col gap-4 w-full md:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>
        <div className="flex gap-3">
          <input
            required
            onChange={onChangeHandler}
            name="firstName"
            value={formData.firstName}
            className="border border-gray-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none rounded-xl py-2.5 px-4 w-full transition-all text-sm font-sans placeholder-gray-400 bg-gray-50/50 focus:bg-white"
            type="text"
            placeholder="First name"
          />
          <input
            required
            onChange={onChangeHandler}
            name="lastName"
            value={formData.lastName}
            className="border border-gray-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none rounded-xl py-2.5 px-4 w-full transition-all text-sm font-sans placeholder-gray-400 bg-gray-50/50 focus:bg-white"
            type="text"
            placeholder="Last name"
          />
        </div>
        <input
          required
          onChange={onChangeHandler}
          name="email"
          value={formData.email}
          className="border border-gray-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none rounded-xl py-2.5 px-4 w-full transition-all text-sm font-sans placeholder-gray-400 bg-gray-50/50 focus:bg-white"
          type="email"
          placeholder="Email address"
        />
        <input
          required
          onChange={onChangeHandler}
          name="street"
          value={formData.street}
          className="border border-gray-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none rounded-xl py-2.5 px-4 w-full transition-all text-sm font-sans placeholder-gray-400 bg-gray-50/50 focus:bg-white"
          type="text"
          placeholder="Street"
        />
        <div className="flex gap-3">
          <input
            required
            onChange={onChangeHandler}
            name="city"
            value={formData.city}
            className="border border-gray-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none rounded-xl py-2.5 px-4 w-full transition-all text-sm font-sans placeholder-gray-400 bg-gray-50/50 focus:bg-white"
            type="text"
            placeholder="City"
          />
          <input
            onChange={onChangeHandler}
            name="state"
            value={formData.state}
            className="border border-gray-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none rounded-xl py-2.5 px-4 w-full transition-all text-sm font-sans placeholder-gray-400 bg-gray-50/50 focus:bg-white"
            type="text"
            placeholder="State"
          />
        </div>
        <div className="flex gap-3">
          <input
            required
            onChange={onChangeHandler}
            name="zipcode"
            value={formData.zipcode}
            className="border border-gray-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none rounded-xl py-2.5 px-4 w-full transition-all text-sm font-number placeholder-gray-400 bg-gray-50/50 focus:bg-white"
            type="number"
            placeholder="Zipcode"
          />
          <input
            required
            onChange={onChangeHandler}
            name="country"
            value={formData.country}
            className="border border-gray-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none rounded-xl py-2.5 px-4 w-full transition-all text-sm font-sans placeholder-gray-400 bg-gray-50/50 focus:bg-white"
            type="text"
            placeholder="Country"
          />
        </div>
        <input
          required
          onChange={onChangeHandler}
          name="phone"
          value={formData.phone}
          className="border border-gray-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none rounded-xl py-2.5 px-4 w-full transition-all text-sm font-number placeholder-gray-400 bg-gray-50/50 focus:bg-white"
          type="number"
          placeholder="Phone"
        />
      </div>

      {/* ------------- Right Side: Checkout and Payment ------------------ */}
      <div className="flex-1 lg:max-w-[500px] mt-8 md:-mt-16 space-y-6">
        <CartTotal />

        <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm space-y-6">
          <div className="border-b pb-3">
            <Title text1={"PAYMENT"} text2={"METHOD"} />
          </div>
          <div className="flex flex-col gap-3">
            <div
              onClick={() => setMethod("stripe")}
              className={`flex items-center gap-4 border rounded-xl p-3.5 px-4 cursor-pointer transition-all duration-300 ${
                method === "stripe"
                  ? "border-[#D4AF37] bg-amber-50/30 shadow-sm"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <span
                className={`min-w-4 h-4 border rounded-full flex items-center justify-center transition-all ${
                  method === "stripe" ? "border-[#D4AF37]" : "border-gray-300"
                }`}
              >
                {method === "stripe" && <span className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full animate-fadeIn" />}
              </span>
              <div className="h-6 flex items-center pl-2">
                <img className="h-4 object-contain" src={assets.stripe_logo} alt="Stripe" />
              </div>
            </div>

            <div
              onClick={() => setMethod("razorpay")}
              className={`flex items-center gap-4 border rounded-xl p-3.5 px-4 cursor-pointer transition-all duration-300 ${
                method === "razorpay"
                  ? "border-[#D4AF37] bg-amber-50/30 shadow-sm"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <span
                className={`min-w-4 h-4 border rounded-full flex items-center justify-center transition-all ${
                  method === "razorpay" ? "border-[#D4AF37]" : "border-gray-300"
                }`}
              >
                {method === "razorpay" && <span className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full animate-fadeIn" />}
              </span>
              <div className="h-6 flex items-center pl-2">
                <img className="h-4 object-contain" src={assets.razorpay_logo} alt="Razorpay" />
              </div>
            </div>

            <div
              onClick={() => setMethod("cod")}
              className={`flex items-center gap-4 border rounded-xl p-3.5 px-4 cursor-pointer transition-all duration-300 ${
                method === "cod"
                  ? "border-[#D4AF37] bg-amber-50/30 shadow-sm"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <span
                className={`min-w-4 h-4 border rounded-full flex items-center justify-center transition-all ${
                  method === "cod" ? "border-[#D4AF37]" : "border-gray-300"
                }`}
              >
                {method === "cod" && <span className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full animate-fadeIn" />}
              </span>
              <div className="h-6 flex items-center pl-2">
                <p className="text-gray-700 text-xs font-bold uppercase tracking-widest">
                  CASH ON DELIVERY
                </p>
              </div>
            </div>
          </div>

          <div className="w-full text-end pt-4">
            <button
              type="submit"
              className="bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:shadow-[0_4px_15px_rgba(212,175,55,0.35)] text-black font-bold px-12 py-4 rounded-full transition-all duration-300 w-full text-xs uppercase tracking-widest cursor-pointer border-none"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
