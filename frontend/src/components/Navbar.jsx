import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import { Menu, X, ArrowUpRight, Search, ShoppingCart, User, LogOut, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function handleNavClick(e, id, setMobileOpen) {
    if (setMobileOpen) setMobileOpen(false);
}

const NAV_LINKS = [
    { label: 'Home',       path: '/',           tag: 'Start here' },
    { label: 'Collection', path: '/collection', tag: 'Our products' },
    { label: 'About',      path: '/about',      tag: 'Our story' },
    { label: 'Contact',    path: '/contact',    tag: "Let's talk" },
    { label: 'Request Call', path: '/request-call', tag: "Consultation" },
];

export default function Navbar() {
    const [scrolled, setScrolled]     = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [hovered, setHovered]       = useState(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const {
        setShowSearch,
        getCartCount,
        navigate,
        token,
        setToken,
        setCartItems,
    } = useContext(ShopContext);

    const logout = () => {
        navigate("/login");
        localStorage.removeItem("token");
        setToken("");
        setCartItems({});
        setDropdownOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 0);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            {/* ══════════════════════════════════════════
                DESKTOP NAV
            ══════════════════════════════════════════ */}
            <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden sm:block">
                <nav style={{
                    display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 6px',
                    borderRadius: '100px',
                    border: scrolled ? '1px solid rgba(139,92,246,0.12)' : '1px solid transparent',
                    background: scrolled ? 'rgba(255,250,240,0.95)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(24px)' : 'none', WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
                    boxShadow: scrolled
                        ? '0 4px 30px rgba(139,92,246,0.1), 0 1px 3px rgba(0,0,0,0.04)'
                        : 'none',
                    transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)',
                }}>
                    <Link to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', padding: '0 12px' }}>
                        <span style={{ 
                            fontSize: '18px', 
                            fontWeight: '900', 
                            letterSpacing: '0.15em', 
                            textTransform: 'uppercase', 
                            fontFamily: 'var(--font-cormorant)', 
                            color: '#000000',
                            userSelect: 'none'
                        }}>
                            WoodKing
                        </span>
                    </Link>
                    
                    <div style={{ width:'1px', height:'20px', background: 'rgba(0,0,0,0.12)', margin:'0 4px', flexShrink:0 }} />

                    {NAV_LINKS.map(link => (
                        <NavLink key={link.path} to={link.path} onClick={e => handleNavClick(e, link.path)}
                            style={({ isActive }) => ({ 
                                padding: '6px 16px', borderRadius: '100px', fontSize: '13px', fontWeight: '500', 
                                color: isActive ? '#000' : 'rgba(0,0,0,0.6)', 
                                textDecoration: 'none', transition: 'all 0.2s ease', whiteSpace: 'nowrap', letterSpacing: '0.01em', 
                                background: isActive ? 'rgba(0,0,0,0.05)' : 'transparent' 
                            })}
                            onMouseEnter={e => { 
                                e.currentTarget.style.color = '#000'; 
                                e.currentTarget.style.background = 'rgba(0,0,0,0.05)'; 
                            }}
                            onMouseLeave={e => { 
                                if(!e.currentTarget.classList.contains('active')){ 
                                    e.currentTarget.style.color = 'rgba(0,0,0,0.6)'; 
                                    e.currentTarget.style.background='transparent'; 
                                }
                            }}>
                            {link.label}
                        </NavLink>
                    ))}
                    
                    <div style={{ width:'1px', height:'20px', background: 'rgba(0,0,0,0.12)', margin:'0 4px', flexShrink:0 }} />
                    
                    <button onClick={() => { setShowSearch(true); navigate("/collection"); }}
                        style={{ padding: '6px 10px', borderRadius: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(0,0,0,0.6)', textDecoration: 'none', transition: 'all 0.2s ease', background: 'transparent', border: 'none', cursor: 'pointer' }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#000'; e.currentTarget.style.background = 'rgba(0,0,0,0.05)'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(0,0,0,0.6)'; e.currentTarget.style.background='transparent'; }}>
                        <Search size={18} />
                    </button>

                    <Link to="/cart"
                        style={{ position: 'relative', padding: '6px 10px', borderRadius: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(0,0,0,0.6)', textDecoration: 'none', transition: 'all 0.2s ease' }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#000'; e.currentTarget.style.background = 'rgba(0,0,0,0.05)'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(0,0,0,0.6)'; e.currentTarget.style.background='transparent'; }}>
                        <ShoppingCart size={18} />
                        {getCartCount() > 0 && (
                            <span style={{ position: 'absolute', top: '0', right: '0', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', fontSize: '10px', borderRadius: '50%', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                {getCartCount()}
                            </span>
                        )}
                    </Link>

                    <div style={{ position: 'relative' }} ref={dropdownRef}>
                        <button onClick={() => token ? setDropdownOpen(!dropdownOpen) : navigate("/login")}
                            style={{ padding: '6px 10px', borderRadius: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(0,0,0,0.6)', textDecoration: 'none', transition: 'all 0.2s ease', background: 'transparent', border: 'none', cursor: 'pointer' }}
                            onMouseEnter={e => { e.currentTarget.style.color = '#000'; e.currentTarget.style.background = 'rgba(0,0,0,0.05)'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(0,0,0,0.6)'; e.currentTarget.style.background='transparent'; }}>
                            <User size={18} />
                        </button>

                        {token && dropdownOpen && (
                            <div style={{ position: 'absolute', right: 0, top: 'calc(100% + 10px)', width: '200px', background: 'rgba(8,10,22,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', overflow: 'hidden', backdropFilter: 'blur(20px)', boxShadow: '0 10px 40px rgba(0,0,0,0.5)', zIndex: 100 }}>
                                <div onClick={() => { navigate("/"); setDropdownOpen(false); }} style={{ padding: '12px 16px', color: 'rgba(255,255,255,0.8)', fontSize: '14px', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.05)'} onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                                    My Profile
                                </div>
                                <div onClick={() => { navigate("/orders"); setDropdownOpen(false); }} style={{ padding: '12px 16px', color: 'rgba(255,255,255,0.8)', fontSize: '14px', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.05)'} onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                                    Orders
                                </div>
                                <div onClick={logout} style={{ padding: '12px 16px', color: '#ef4444', fontSize: '14px', cursor: 'pointer', transition: 'background 0.2s', borderTop: '1px solid rgba(255,255,255,0.05)' }} onMouseEnter={e => e.currentTarget.style.background='rgba(239,68,68,0.1)'} onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                                    Logout
                                </div>
                            </div>
                        )}
                    </div>
                </nav>
            </header>

            {/* ══════════════════════════════════════════
                MOBILE TOP PILL
            ══════════════════════════════════════════ */}
            <header className={`fixed top-3 left-1/2 -translate-x-1/2 z-[998] w-[92vw] sm:hidden transition-all duration-500 ${mobileOpen ? 'opacity-0 -translate-y-3 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
                <div className="flex items-center justify-between w-full" style={{
                    padding: '14px 10px 14px 22px', borderRadius: '100px',
                    border: scrolled ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0)',
                    background: scrolled ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0)',
                    backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'blur(0px) saturate(100%)', WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'blur(0px) saturate(100%)',
                    boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.3)' : '0 4px 30px rgba(0,0,0,0)',
                    transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)',
                }}>
                    <Link to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} style={{ textDecoration: 'none' }}>
                        <span 
                            className="text-[12px] font-black tracking-[0.2em] uppercase select-none font-serif transition-colors duration-500" 
                            style={{ color: scrolled ? '#ffffff' : '#000000' }}
                        >
                            WoodKing
                        </span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <Link to="/cart" className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500" 
                            style={{ 
                                background: scrolled ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                                color: scrolled ? '#ffffff' : 'rgba(0,0,0,0.6)'
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = scrolled ? '#ffffff' : '#000000'}
                            onMouseLeave={e => e.currentTarget.style.color = scrolled ? '#ffffff' : 'rgba(0,0,0,0.6)'}
                        >
                            <ShoppingCart size={16} />
                            {getCartCount() > 0 && (
                                <span style={{ position: 'absolute', top: '-2px', right: '-2px', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', fontSize: '9px', borderRadius: '50%', width: '14px', height: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                    {getCartCount()}
                                </span>
                            )}
                        </Link>
                        <button 
                            onClick={() => token ? navigate("/orders") : navigate("/login")}
                            className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500" 
                            style={{ 
                                background: scrolled ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                                color: scrolled ? '#ffffff' : 'rgba(0,0,0,0.6)'
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = scrolled ? '#ffffff' : '#000000'}
                            onMouseLeave={e => e.currentTarget.style.color = scrolled ? '#ffffff' : 'rgba(0,0,0,0.6)'}
                        >
                            <User size={16} />
                        </button>
                        <motion.button whileTap={{ scale: 0.88 }} onClick={() => setMobileOpen(true)} aria-label="Open menu"
                            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500"
                            style={{ 
                                background: scrolled ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)', 
                                border: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)', 
                                cursor: 'pointer'
                            }}>
                            <Menu size={17} color={scrolled ? "#ffffff" : "#000000"} strokeWidth={2.5} className="transition-colors duration-500" />
                        </motion.button>
                    </div>
                </div>
            </header>

            {/* ══════════════════════════════════════════
                WORLD-CLASS FULLSCREEN MOBILE MENU
            ══════════════════════════════════════════ */}
            <AnimatePresence mode="wait">
                {mobileOpen && (
                    <motion.div
                        key="nav-overlay"
                        initial={{ clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ clipPath: 'inset(0 0 0% 0)' }}
                        exit={{ clipPath: 'inset(0 0 100% 0)' }}
                        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 z-[1000] sm:hidden flex flex-col"
                        style={{ background: '#FFFFFF' }}
                    >
                        {/* ── Rich background layers ── */}
                        {/* Grain */}
                        <div aria-hidden className="absolute inset-0 pointer-events-none" style={{
                            opacity: 0.02,
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`,
                            backgroundSize: '200px 200px',
                        }} />
                        {/* Top-right glow */}
                        <div aria-hidden className="absolute top-0 right-0 pointer-events-none" style={{
                            width: '320px', height: '320px',
                            background: 'radial-gradient(circle at 90% 5%, rgba(139,92,246,0.08) 0%, transparent 60%)',
                        }} />
                        {/* Bottom-left accent */}
                        <div aria-hidden className="absolute bottom-0 left-0 pointer-events-none" style={{
                            width: '200px', height: '200px',
                            background: 'radial-gradient(circle at 10% 90%, rgba(99,102,241,0.05) 0%, transparent 65%)',
                        }} />
                        {/* Top inner shadow */}
                        <div aria-hidden className="absolute top-0 left-0 right-0 pointer-events-none" style={{
                            height: '150px',
                            background: 'linear-gradient(to bottom, rgba(255,255,255,0.3) 0%, transparent 100%)',
                        }} />
                        {/* Bottom inner shadow */}
                        <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{
                            height: '200px',
                            background: 'linear-gradient(to top, rgba(0,0,0,0.12) 0%, transparent 100%)',
                        }} />
                        {/* Side vignette */}
                        <div aria-hidden className="absolute inset-0 pointer-events-none" style={{
                            boxShadow: 'inset 0 0 100px rgba(0,0,0,0.08), inset 0 0 30px rgba(0,0,0,0.04)',
                        }} />

                        {/* ── HEADER ── */}
                        <div className="shrink-0 flex items-start justify-between" style={{ padding: '28px 28px 0' }}>
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={{ delay: 0.22, duration: 0.35, ease: 'easeOut' }}
                                className="flex flex-col"
                            >
                                <Link to="/" onClick={() => { setMobileOpen(false); window.scrollTo({top: 0, behavior: 'smooth'}); }} style={{ textDecoration: 'none' }}>
                                    <span style={{ color: '#1a1a1a', fontWeight: 900, fontFamily: 'var(--font-cormorant)', fontSize: '24px', lineHeight: 1 }}>
                                        WoodKing
                                    </span>
                                </Link>
                                <span style={{ color: 'rgba(0,0,0,0.4)', fontSize: '9.5px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 500, marginTop: '5px' }}>
                                    Premium Construction
                                </span>
                            </motion.div>

                            <motion.button
                                initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
                                transition={{ delay: 0.2, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                                whileTap={{ scale: 0.84 }}
                                onClick={() => setMobileOpen(false)}
                                aria-label="Close menu"
                                style={{
                                    width: '40px', height: '40px', borderRadius: '50%', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                    background: 'rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.08)',
                                    cursor: 'pointer',
                                }}
                            >
                                <X size={16} color="rgba(0,0,0,0.6)" strokeWidth={2} />
                            </motion.button>
                        </div>

                        {/* Top divider */}
                        <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            animate={{ scaleX: 1 }}
                            exit={{ scaleX: 0, originX: 1 }}
                            transition={{ delay: 0.28, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            style={{ height: '1px', background: 'rgba(0,0,0,0.08)', margin: '24px 28px 0', flexShrink: 0 }}
                        />

                        {/* ── NAV ITEMS ── */}
                        <nav style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-evenly', padding: '0 28px' }}>
                            {NAV_LINKS.map((link, i) => (
                                <div key={link.path} style={{ overflow: 'hidden' }}>
                                    <Link
                                        to={link.path}
                                        onClick={e => handleNavClick(e, link.path, setMobileOpen)}
                                        onMouseEnter={() => setHovered(link.path)}
                                        onMouseLeave={() => setHovered(null)}
                                        style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', padding: '12px 14px', borderBottom: '1px solid rgba(0,0,0,0.06)', transition: 'all 0.25s ease', borderRadius: '12px', margin: '0px 0' }}
                                        onTouchStart={e => e.currentTarget.style.opacity = '0.5'}
                                        onTouchEnd={e => e.currentTarget.style.opacity = '1'}
                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateX(6px)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateX(0)'; }}
                                    >
                                        <motion.div
                                            initial={{ y: '110%' }}
                                            animate={{ y: 0 }}
                                            exit={{ y: '110%' }}
                                            transition={{ duration: 0.55, delay: 0.24 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                                            style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}
                                        >
                                            {/* Number */}
                                            <span style={{
                                                fontSize: '8.5px', fontWeight: 800, letterSpacing: '0.14em',
                                                color: hovered === link.path ? 'rgba(139,92,246,0.8)' : 'rgba(0,0,0,0.25)',
                                                lineHeight: 1, minWidth: '16px', flexShrink: 0,
                                                transition: 'color 0.2s',
                                            }}>
                                                {String(i + 1).padStart(2, '0')}
                                            </span>

                                            {/* Label */}
                                            <span style={{
                                                fontSize: '1.15rem', fontWeight: 900, textTransform: 'uppercase',
                                                fontFamily: 'var(--font-cormorant)',
                                                letterSpacing: '-0.02em', lineHeight: 1.0, flex: 1,
                                                color: hovered === link.path ? 'rgba(0,0,0,0.4)' : '#1a1a1a',
                                                transition: 'color 0.25s ease',
                                            }}>
                                                {link.label}
                                            </span>

                                            {/* Tag label */}
                                            <span style={{
                                                fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em',
                                                textTransform: 'uppercase', flexShrink: 0,
                                                color: 'rgba(139,92,246,0.7)',
                                                opacity: hovered === link.path ? 1 : 0,
                                                transform: hovered === link.path ? 'translateX(0)' : 'translateX(8px)',
                                                transition: 'opacity 0.25s, transform 0.25s',
                                            }}>
                                                {link.tag}
                                            </span>

                                            <ArrowUpRight
                                                size={16} strokeWidth={2.5}
                                                style={{
                                                    flexShrink: 0,
                                                    color: 'rgba(139,92,246,0.7)',
                                                    opacity: hovered === link.path ? 1 : 0,
                                                    transform: hovered === link.path ? 'translate(1px,-1px)' : 'translate(0,0)',
                                                    transition: 'opacity 0.2s, transform 0.2s',
                                                }}
                                            />
                                        </motion.div>
                                    </Link>
                                </div>
                            ))}

                            {/* ACCOUNT LINKS FOR MOBILE */}
                            {token ? (
                                <>
                                    <div style={{ overflow: 'hidden' }}>
                                        <Link
                                            to="/orders"
                                            onClick={e => handleNavClick(e, "/orders", setMobileOpen)}
                                            onMouseEnter={() => setHovered("/orders")}
                                            onMouseLeave={() => setHovered(null)}
                                            style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', padding: '12px 14px', borderBottom: '1px solid rgba(0,0,0,0.06)', transition: 'all 0.25s ease', borderRadius: '12px', margin: '0px 0' }}
                                            onTouchStart={e => e.currentTarget.style.opacity = '0.5'}
                                            onTouchEnd={e => e.currentTarget.style.opacity = '1'}
                                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateX(6px)'; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateX(0)'; }}
                                        >
                                            <motion.div
                                                initial={{ y: '110%' }}
                                                animate={{ y: 0 }}
                                                exit={{ y: '110%' }}
                                                transition={{ duration: 0.55, delay: 0.24 + NAV_LINKS.length * 0.07, ease: [0.16, 1, 0.3, 1] }}
                                                style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}
                                            >
                                                <span style={{ fontSize: '8.5px', fontWeight: 800, letterSpacing: '0.14em', color: hovered === "/orders" ? 'rgba(139,92,246,0.8)' : 'rgba(0,0,0,0.25)', lineHeight: 1, minWidth: '16px', flexShrink: 0, transition: 'color 0.2s' }}>06</span>
                                                <span style={{ fontSize: '1.15rem', fontWeight: 900, textTransform: 'uppercase', fontFamily: 'var(--font-cormorant)', letterSpacing: '-0.02em', lineHeight: 1.0, flex: 1, color: hovered === "/orders" ? 'rgba(0,0,0,0.4)' : '#1a1a1a', transition: 'color 0.25s ease' }}>Orders</span>
                                                <span style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', flexShrink: 0, color: 'rgba(139,92,246,0.7)', opacity: hovered === "/orders" ? 1 : 0, transform: hovered === "/orders" ? 'translateX(0)' : 'translateX(8px)', transition: 'opacity 0.25s, transform 0.25s' }}>Track</span>
                                                <ArrowUpRight size={16} strokeWidth={2.5} style={{ flexShrink: 0, color: 'rgba(139,92,246,0.7)', opacity: hovered === "/orders" ? 1 : 0, transform: hovered === "/orders" ? 'translate(1px,-1px)' : 'translate(0,0)', transition: 'opacity 0.2s, transform 0.2s' }} />
                                            </motion.div>
                                        </Link>
                                    </div>
                                    <div style={{ overflow: 'hidden' }}>
                                        <div
                                            onClick={() => { logout(); setMobileOpen(false); }}
                                            onMouseEnter={() => setHovered("logout")}
                                            onMouseLeave={() => setHovered(null)}
                                            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', padding: '12px 14px', borderBottom: '1px solid rgba(0,0,0,0.06)', transition: 'all 0.25s ease', borderRadius: '12px', margin: '0px 0' }}
                                            onTouchStart={e => e.currentTarget.style.opacity = '0.5'}
                                            onTouchEnd={e => e.currentTarget.style.opacity = '1'}
                                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.05)'; e.currentTarget.style.transform = 'translateX(6px)'; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateX(0)'; }}
                                        >
                                            <motion.div
                                                initial={{ y: '110%' }}
                                                animate={{ y: 0 }}
                                                exit={{ y: '110%' }}
                                                transition={{ duration: 0.55, delay: 0.24 + (NAV_LINKS.length + 1) * 0.07, ease: [0.16, 1, 0.3, 1] }}
                                                style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}
                                            >
                                                <span style={{ fontSize: '8.5px', fontWeight: 800, letterSpacing: '0.14em', color: hovered === "logout" ? 'rgba(239,68,68,0.8)' : 'rgba(0,0,0,0.25)', lineHeight: 1, minWidth: '16px', flexShrink: 0, transition: 'color 0.2s' }}>07</span>
                                                <span style={{ fontSize: '1.15rem', fontWeight: 900, textTransform: 'uppercase', fontFamily: 'var(--font-cormorant)', letterSpacing: '-0.02em', lineHeight: 1.0, flex: 1, color: hovered === "logout" ? 'rgba(239,68,68,0.8)' : '#1a1a1a', transition: 'color 0.25s ease' }}>Logout</span>
                                                <span style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', flexShrink: 0, color: 'rgba(239,68,68,0.7)', opacity: hovered === "logout" ? 1 : 0, transform: hovered === "logout" ? 'translateX(0)' : 'translateX(8px)', transition: 'opacity 0.25s, transform 0.25s' }}>Leave</span>
                                                <LogOut size={16} strokeWidth={2.5} style={{ flexShrink: 0, color: 'rgba(239,68,68,0.7)', opacity: hovered === "logout" ? 1 : 0, transform: hovered === "logout" ? 'translate(1px,-1px)' : 'translate(0,0)', transition: 'opacity 0.2s, transform 0.2s' }} />
                                            </motion.div>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div style={{ overflow: 'hidden' }}>
                                    <Link
                                        to="/login"
                                        onClick={e => handleNavClick(e, "/login", setMobileOpen)}
                                        onMouseEnter={() => setHovered("/login")}
                                        onMouseLeave={() => setHovered(null)}
                                        style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', padding: '12px 14px', borderBottom: '1px solid rgba(0,0,0,0.06)', transition: 'all 0.25s ease', borderRadius: '12px', margin: '0px 0' }}
                                        onTouchStart={e => e.currentTarget.style.opacity = '0.5'}
                                        onTouchEnd={e => e.currentTarget.style.opacity = '1'}
                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateX(6px)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateX(0)'; }}
                                    >
                                        <motion.div
                                            initial={{ y: '110%' }}
                                            animate={{ y: 0 }}
                                            exit={{ y: '110%' }}
                                            transition={{ duration: 0.55, delay: 0.24 + NAV_LINKS.length * 0.07, ease: [0.16, 1, 0.3, 1] }}
                                            style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}
                                        >
                                            <span style={{ fontSize: '8.5px', fontWeight: 800, letterSpacing: '0.14em', color: hovered === "/login" ? 'rgba(139,92,246,0.8)' : 'rgba(0,0,0,0.25)', lineHeight: 1, minWidth: '16px', flexShrink: 0, transition: 'color 0.2s' }}>06</span>
                                            <span style={{ fontSize: '1.15rem', fontWeight: 900, textTransform: 'uppercase', fontFamily: 'var(--font-cormorant)', letterSpacing: '-0.02em', lineHeight: 1.0, flex: 1, color: hovered === "/login" ? 'rgba(0,0,0,0.4)' : '#1a1a1a', transition: 'color 0.25s ease' }}>Login</span>
                                            <span style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', flexShrink: 0, color: 'rgba(139,92,246,0.7)', opacity: hovered === "/login" ? 1 : 0, transform: hovered === "/login" ? 'translateX(0)' : 'translateX(8px)', transition: 'opacity 0.25s, transform 0.25s' }}>My Account</span>
                                            <ArrowUpRight size={16} strokeWidth={2.5} style={{ flexShrink: 0, color: 'rgba(139,92,246,0.7)', opacity: hovered === "/login" ? 1 : 0, transform: hovered === "/login" ? 'translate(1px,-1px)' : 'translate(0,0)', transition: 'opacity 0.2s, transform 0.2s' }} />
                                        </motion.div>
                                    </Link>
                                </div>
                            )}

                        </nav>

                        {/* ══ PREMIUM FOOTER ══ */}
                        <motion.footer
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ delay: 0.56, duration: 0.38, ease: 'easeOut' }}
                            style={{ flexShrink: 0, padding: '0 28px 30px' }}
                        >
                            {/* Divider */}
                            <div style={{ height: '1px', background: 'rgba(0,0,0,0.08)', marginBottom: '18px' }} />

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '12px 20px', alignItems: 'end' }}>

                                {/* Left */}
                                <div>
                                    <p style={{ fontSize: '9px', color: 'rgba(0,0,0,0.3)', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, marginBottom: '6px', lineHeight: 1 }}>
                                        Contact Us
                                    </p>
                                    <a href="mailto:satishfeb08@gmail.com" style={{ textDecoration: 'none', display: 'block' }}>
                                        <span style={{
                                            fontSize: '12.5px', fontWeight: 600, letterSpacing: '0.01em',
                                            color: 'rgba(0,0,0,0.5)',
                                            transition: 'color 0.2s',
                                        }}
                                            onMouseEnter={e => e.currentTarget.style.color = '#000'}
                                            onMouseLeave={e => e.currentTarget.style.color = 'rgba(0,0,0,0.5)'}
                                        >
                                            satishfeb08@gmail.com ↗
                                        </span>
                                    </a>
                                </div>


                                
                                {/* Social links row */}
                                <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                                    {[
                                        { label: 'Instagram', short: 'ig',  href: 'https://instagram.com/woodking' },
                                        { label: 'Facebook',  short: 'fb',  href: 'https://facebook.com/woodking' },
                                        { label: 'Twitter',   short: 'x',   href: 'https://x.com/woodking' },
                                        { label: 'Email',     short: '✉',   href: 'mailto:satishfeb08@gmail.com' },
                                    ].map(s => (
                                        <a key={s.short} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                                            style={{
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                height: '30px', padding: '0 12px', borderRadius: '6px',
                                                background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.08)',
                                                color: 'rgba(0,0,0,0.35)', fontSize: '9.5px', fontWeight: 800,
                                                letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none',
                                                transition: 'all 0.15s ease', whiteSpace: 'nowrap',
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.06)'; e.currentTarget.style.color = '#000'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.15)'; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.03)'; e.currentTarget.style.color = 'rgba(0,0,0,0.35)'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)'; }}
                                        >
                                            {s.short}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.footer>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
