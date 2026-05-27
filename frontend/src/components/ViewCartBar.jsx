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

    const [showSummary, setShowSummary] = useState(false);

    const totalItems = getCartCount?.() || 0;
    const totalAmount = getCartAmount?.() || 0;

    // Auto-close summary when on /cart
    useEffect(() => {
        if (location.pathname === "/cart") {
            setShowSummary(false);
        }
    }, [location.pathname]);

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
            .filter((p) => p)
            .map((p) => p.image1 || (Array.isArray(p.image) ? p.image[0] : p.image))
            .filter(Boolean)
            .slice(0, 3);
    };

    const images = getCartImages();

    const getCartDetails = () => {
        const list = [];
        for (const itemId in cartItems) {
            for (const size in cartItems[itemId]) {
                const qty = cartItems[itemId][size];
                if (qty > 0) {
                    const product = products.find((p) => p._id === itemId);
                    if (product) {
                        list.push({
                            ...product,
                            size,
                            quantity: qty,
                        });
                    }
                }
            }
        }
        return list;
    };

    const handleBarClick = () => {
        if (totalItems > 0 && location.pathname !== "/cart") {
            setShowSummary((prev) => !prev);
        }
    };    return ( <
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
                        borderRadius: "14px",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        background: "rgba(10, 10, 10, 0.94)",
                        backdropFilter: "blur(20px) saturate(180%)",
                        WebkitBackdropFilter: "blur(20px) saturate(180%)",
                        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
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
                        p className = "text-white font-bold text-xs leading-none" >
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
                            { width: "1px", height: "20px", background: "rgba(212, 175, 55, 0.25)", flexShrink: 0 } }
                        />

                        { /* Center: Cart Info */ } <
                        div className = "flex-1 min-w-0 text-left pl-1" >
                        <
                        p className = "text-[#D4AF37] text-xs font-black leading-none tracking-wider font-serif" >
                        VIEW CART <
                        /p> <
                        p className = "text-[10px] text-white truncate leading-none mt-1 font-number font-medium" >
                        { totalItems } { totalItems === 1 ? "item" : "items" } • <span className="font-semibold">{ currency }{ totalAmount.toLocaleString("en-IN") }</span> <
                        /p> <
                        /div>

                        { /* Divider */ } <
                        div style = {
                            { width: "1px", height: "20px", background: "rgba(212, 175, 55, 0.25)", flexShrink: 0 } }
                        />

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
                        div className = "mt-2 mx-1 p-5 text-sm relative rounded-2xl border border-white/10"
                        style = {
                            {
                                background: "rgba(10, 10, 10, 0.95)",
                                backdropFilter: "blur(20px) saturate(180%)",
                                WebkitBackdropFilter: "blur(20px) saturate(180%)",
                                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
                            }
                        } >
                        <
                        div className = "absolute -inset-1 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-transparent rounded-2xl blur-md pointer-events-none z-0" / >

                        <
                        div className = "flex items-center justify-between mb-4 z-10 relative" >
                        <
                        div className = "flex items-center gap-2" >
                        <
                        FaGift className = "text-white/80" / >
                        <
                        p className = "font-bold text-xs text-white" > Your Cart Summary < /p> <
                        /div> <
                        span className = "text-[9px] text-white/80 uppercase tracking-wider font-bold" >
                        WoodKing Premium <
                        /span> <
                        /div>

                        <
                        div className = "flex items-center justify-between z-10 relative mb-4" >
                        <
                        p className = "text-white/80 text-xs font-semibold leading-relaxed" > { totalItems } { totalItems === 1 ? "item" : "items" } in cart <
                        /p> <
                        div className = "relative flex items-center -space-x-2" > {
                            images.map((img, idx) => ( <
                                img key = { idx }
                                src = { img }
                                alt = "Cart Item"
                                className = "w-6 h-6 rounded-full border border-white/20 shadow object-cover"
                                style = {
                                    { zIndex: 5 - idx } }
                                />
                            ))
                        } <
                        /div> <
                        /div>

                        { /* Detailed Cart Item Briefing List */ } <
                        div className = "space-y-2 mb-4 z-10 relative max-h-[140px] overflow-y-auto pr-1 text-left" > {
                            getCartDetails().map((item, idx) => ( <
                                div key = { idx }
                                className = "flex items-center justify-between text-xs py-1.5 border-b border-white/5 last:border-0" >
                                <
                                div className = "flex items-center gap-2 min-w-0" >
                                <
                                img src = { item.image1 || (Array.isArray(item.image) ? item.image[0] : item.image) || "https://via.placeholder.com/40" }
                                alt = { item.name }
                                className = "w-7 h-7 rounded-md object-cover border border-white/10" /
                                >
                                <
                                div className = "min-w-0 text-left" >
                                <
                                p className = "text-white/90 font-medium truncate w-[140px]" > { item.name } < /p> <
                                p className = "text-white/40 text-[10px] mt-0.5 font-number" > Size: { item.size } • Qty: { item.quantity } < /p> <
                                /div> <
                                /div> <
                                span className = "text-white font-bold font-number" > { currency }{ (item.price * item.quantity).toLocaleString("en-IN") } <
                                /span> <
                                /div>
                            ))
                        } <
                        /div>

                        <
                        div className = "flex items-center justify-between border-t border-white/5 pt-3 mb-3 z-10 relative" >
                        <
                        span className = "text-white/50 text-xs font-semibold" > Cart Total < /span> <
                        span className = "text-white font-black text-lg font-number" > { currency }{ totalAmount.toLocaleString("en-IN") } <
                        /span> <
                        /div>

                        { /* Premium Quality & Logistics Badges as styled pills */ } <
                        div className = "flex flex-row items-center gap-1.5 text-[8px] z-10 relative text-left pb-3 overflow-x-auto scrollbar-none" >
                        <
                        button className = "bg-green-500/10 border border-green-500/30 px-2 py-0.5 rounded-full text-green-300 font-bold tracking-wider flex items-center gap-1 cursor-default hover:bg-green-500/20 transition duration-200 flex-shrink-0" >
                        <
                        span className = "w-1 h-1 rounded-full bg-green-400 animate-pulse" / >
                        Sustainable Wood <
                        /button> <
                        button className = "bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-2 py-0.5 rounded-full text-[#D4AF37] font-bold tracking-wider flex items-center gap-1 cursor-default hover:bg-[#D4AF37]/20 transition duration-200 flex-shrink-0" >
                        <
                        span className = "w-1 h-1 rounded-full bg-[#D4AF37]" / >
                        Transit Insured <
                        /button> <
                        button className = "bg-sky-500/10 border border-sky-500/30 px-2 py-0.5 rounded-full text-sky-300 font-bold tracking-wider flex items-center gap-1 cursor-default hover:bg-sky-500/20 transition duration-200 flex-shrink-0" >
                        <
                        span className = "w-1 h-1 rounded-full bg-sky-400" / >
                        Secure Checkout <
                        /button> <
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