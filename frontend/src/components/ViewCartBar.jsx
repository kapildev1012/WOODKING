import { AnimatePresence, motion } from "framer-motion";
import React, { useContext, useEffect, useState } from "react";
import { FaChevronRight, FaGift } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import emptyCartImg from "../assets/empty-cart.png";
import { ShopContext } from "../context/ShopContext";

// Helper to generate random offer time
const getRandomTime = () => Math.floor(Math.random() * (3600 - 300 + 1)) + 300;

const ViewCartBar = () => {
    const {
        getCartCount,
        getCartAmount,
        products,
        cartItems,
        currency = "₹",
    } = useContext(ShopContext);

    const navigate = useNavigate();
    const location = useLocation();

    const [offerTime, setOfferTime] = useState(getRandomTime());
    const [secondsLeft, setSecondsLeft] = useState(offerTime);
    const [showSummary, setShowSummary] = useState(false);

    const totalItems = getCartCount?.() || 0;
    const totalAmount = getCartAmount?.() || 0;

    // Countdown timer
    useEffect(() => {
        const interval = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    const newTime = getRandomTime();
                    setOfferTime(newTime);
                    return newTime;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Auto-close summary when on /cart
    useEffect(() => {
        if (location.pathname === "/cart") {
            setShowSummary(false);
        }
    }, [location.pathname]);

    const formatTime = (secs) => {
        const min = Math.floor(secs / 60);
        const sec = secs % 60;
        return min >= 1 ? `${min}m ${sec}s left` : `${sec}s left`;
    };

    const timerPercent = ((offerTime - secondsLeft) / offerTime) * 100;
    const timerColor = secondsLeft <= 60 ? "text-red-400" : "text-green-400";

    const handleCartClick = (e) => {
        e.stopPropagation();
        navigate("/cart");
    };

    const handleSelectItems = (e) => {
        e.stopPropagation();
        navigate("/collection");
    };

    const getCartImages = () => {
        return Object.keys(cartItems)
            .map((id) => products.find((p) => p._id === id))
            .filter((p) => p?.image)
            .map((p) => p.image)
            .slice(0, 3);
    };

    const images = getCartImages();

    const handleBarClick = () => {
        if (totalItems > 0 && location.pathname !== "/cart") {
            setShowSummary((prev) => !prev);
        }
    };

    return ( <
        AnimatePresence > { /* ⚠️ Hide ViewCartBar on /cart route to avoid redundancy */ } {
            location.pathname !== "/cart" && ( <
                motion.div onClick = { handleBarClick }
                initial = {
                    { y: 100, x: "-50%", opacity: 0 } }
                animate = {
                    { y: 0, x: "-50%", opacity: 1 } }
                exit = {
                    { y: 100, x: "-50%", opacity: 0 } }
                transition = {
                    { type: "spring", stiffness: 220, damping: 20 } }
                className = "fixed bottom-4 sm:hidden z-[999] w-[92vw] cursor-pointer flex flex-col justify-center"
                style = {
                    {
                        left: "50%",
                        padding: "14px 10px 14px 22px",
                        borderRadius: "100px",
                        border: "1px solid rgba(255,255,255,0.1)",
                        background: "rgba(0,0,0,0.85)",
                        backdropFilter: "blur(20px) saturate(180%)",
                        WebkitBackdropFilter: "blur(20px) saturate(180%)",
                        boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
                        transition: "all 0.3s ease",
                    }
                } >
                {
                    totalItems === 0 ? (
                        /* ══════════════════════════════════════════
                           EMPTY STATE CAPSULE
                        ══════════════════════════════════════════ */
                        <
                        div className = "flex items-center justify-between w-full gap-4" >
                        <
                        div className = "flex items-center gap-3" >
                        <
                        img src = { emptyCartImg }
                        alt = "Empty Cart"
                        className = "w-8 h-8 rounded-full object-cover border border-white/10" /
                        >
                        <
                        div className = "text-left" >
                        <
                        p className = "text-red-400 font-bold text-xs leading-none" >
                        Cart is empty <
                        /p> <
                        p className = "text-white/40 text-[10px] mt-1 leading-none font-sans" >
                        Explore our eco - friendly materials <
                        /p> <
                        /div> <
                        /div> <
                        button onClick = { handleSelectItems }
                        style = {
                            {
                                padding: "6px 16px",
                                borderRadius: "100px",
                                fontSize: "11px",
                                fontWeight: "700",
                                color: "#120C08",
                                background: "linear-gradient(135deg, #D4AF37, #E5C158)",
                                boxShadow: "0 2px 8px rgba(212,175,55,0.25)",
                                border: "none",
                                cursor: "pointer",
                                marginRight: "8px",
                            }
                        } >
                        Explore <
                        /button> <
                        /div>
                    ) : (
                        /* ══════════════════════════════════════════
                           ACTIVE STATE CAPSULE (Navbar Parallel)
                        ══════════════════════════════════════════ */
                        <
                        div className = "flex items-center justify-between w-full gap-2" > { /* Left: Overlapping item photos */ } <
                        div className = "flex items-center gap-2" >
                        <
                        div className = "relative w-[56px] h-8 flex-shrink-0" > {
                            images.map((img, idx) => ( <
                                img key = { idx }
                                src = { img }
                                alt = "cart item"
                                className = "w-8 h-8 rounded-full object-cover border border-[#D4AF37]/50 absolute top-0 transition-transform duration-200"
                                style = {
                                    {
                                        left: `${idx * 14}px`,
                                        zIndex: 10 - idx,
                                    }
                                }
                                />
                            ))
                        } <
                        /div> <
                        /div>

                        { /* Divider */ } <
                        div style = {
                            { width: "1px", height: "20px", background: "rgba(212,175, 55, 0.25)", flexShrink: 0 } }
                        />

                        { /* Center: Cart Info */ } <
                        div className = "flex-1 min-w-0 text-left pl-1" >
                        <
                        p className = "text-[#D4AF37] text-xs font-black leading-none tracking-wider font-serif" >
                        VIEW CART <
                        /p> <
                        p className = "text-[10px] text-white/60 truncate leading-none mt-1 font-sans font-medium" > { totalItems } { totalItems === 1 ? "item" : "items" }• { currency } { totalAmount.toLocaleString("en-IN") } <
                        /p> <
                        /div>

                        { /* Divider */ } <
                        div style = {
                            { width: "1px", height: "20px", background: "rgba(212,175, 55, 0.25)", flexShrink: 0 } }
                        />

                        { /* Right: Countdown Timer */ } <
                        div className = { `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold border flex-shrink-0 ${
                  secondsLeft <= 60
                    ? "bg-red-950/20 border-red-500/50 text-red-300"
                    : "bg-green-950/20 border-green-500/50 text-green-300"
                }` } >
                        <
                        FaGift size = { 10 }
                        /> <
                        span > { formatTime(secondsLeft) } < /span> <
                        /div>

                        { /* Action Button */ } <
                        button onClick = { handleCartClick }
                        style = {
                            {
                                padding: "6px 14px",
                                borderRadius: "100px",
                                fontSize: "11px",
                                fontWeight: "800",
                                color: "#120C08",
                                background: "linear-gradient(135deg, #D4AF37, #E5C158)",
                                boxShadow: "0 2px 10px rgba(212,175,55,0.3)",
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                border: "none",
                                cursor: "pointer",
                            }
                        } >
                        Checkout < FaChevronRight size = { 8 }
                        /> <
                        /button> <
                        /div>
                    )
                }

                { /* Detailed Summary Popup (Expanding vertically) */ } <
                AnimatePresence > {
                    showSummary && ( <
                        motion.div initial = {
                            { opacity: 0, height: 0 } }
                        animate = {
                            { opacity: 1, height: "auto" } }
                        exit = {
                            { opacity: 0, height: 0 } }
                        transition = {
                            { duration: 0.3 } }
                        className = "overflow-hidden w-full" >
                        <
                        div className = "mt-2 mx-1 p-5 text-sm text-white relative rounded-3xl border border-[#D4AF37]/20"
                        style = {
                            {
                                background: "rgba(18, 14, 11, 0.95)",
                            }
                        } >
                        <
                        div className = "absolute -inset-1 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-transparent rounded-3xl blur-md pointer-events-none z-0" / >

                        <
                        div className = "flex items-center justify-between mb-4 z-10 relative" >
                        <
                        div className = "flex items-center gap-2" >
                        <
                        FaGift className = { secondsLeft <= 60 ? "text-red-400 animate-pulse" : "text-green-400" }
                        /> <
                        p className = { `font-bold text-xs ${timerColor} animate-pulse` } > { formatTime(secondsLeft) }
                        left
                        for this offer!
                        <
                        /p> <
                        /div> <
                        span className = "text-[9px] text-[#D4AF37] uppercase tracking-wider font-bold" >
                        Limited Time Offer <
                        /span> <
                        /div>

                        <
                        div className = "flex items-center justify-between z-10 relative mb-4" >
                        <
                        p className = "text-white text-xs font-semibold leading-relaxed" > { totalItems } { totalItems === 1 ? "item" : "items" } in cart <
                        /p> <
                        div className = "relative flex items-center -space-x-2" > {
                            images.map((img, idx) => ( <
                                img key = { idx }
                                src = { img }
                                alt = "Cart Item"
                                className = "w-6 h-6 rounded-full border border-white/30 shadow object-cover"
                                style = {
                                    { zIndex: 5 - idx } }
                                />
                            ))
                        } <
                        /div> <
                        /div>

                        <
                        div className = "flex items-center justify-between border-t border-white/5 pt-3 mb-4 z-10 relative" >
                        <
                        span className = "text-white/40 text-xs" > Cart Total < /span> <
                        span className = "text-[#D4AF37] font-black text-base font-serif" > { currency } { totalAmount.toLocaleString("en-IN") } <
                        /span> <
                        /div>

                        { /* Promo Tags */ } <
                        div className = "flex flex-wrap items-center gap-2 text-[9px] z-10 relative" >
                        <
                        span className = "bg-green-500/10 border border-green-500/30 px-2 py-0.5 rounded-full text-green-300" >
                        Fast Checkout <
                        /span> <
                        span className = "bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-2 py-0.5 rounded-full text-[#D4AF37]" >
                        Hot Deal <
                        /span> <
                        span className = "bg-sky-500/10 border border-sky-500/30 px-2 py-0.5 rounded-full text-sky-200" >
                        Free Advisory Delivery <
                        /span> <
                        /div>

                        <
                        div className = "pt-5 z-10 relative" >
                        <
                        button onClick = { handleCartClick }
                        className = "w-full flex justify-center items-center gap-2 text-xs font-bold uppercase bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] text-black py-2.5 rounded-full shadow transition-all duration-300" >
                        Go to Cart < FaChevronRight size = { 10 }
                        /> <
                        /button> <
                        /div> <
                        /div> <
                        /motion.div>
                    )
                } <
                /AnimatePresence> <
                /motion.div>
            )
        } <
        /AnimatePresence>
    );
};

export default ViewCartBar;