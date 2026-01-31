"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { HERO_CONTENT, NAV_LINKS, WHATSAPP_LINK } from "@/lib/constants";

// Dynamically import Spline to avoid SSR issues
const Spline = dynamic(() => import("@splinetool/react-spline"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center">
            <div
                className="w-12 h-12 border-4 rounded-full animate-spin"
                style={{ borderColor: "#D32F2F", borderTopColor: "transparent" }}
            />
        </div>
    ),
});

const SPLINE_SCENE_URL = "https://prod.spline.design/UU7jovUbuDkrKZrS/scene.splinecode";

export default function Hero() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <section
            id="hero"
            className="relative w-full overflow-hidden"
            style={{
                minHeight: "100vh",
                background: `linear-gradient(145deg, #f8f8f5 0%, #f0f0eb 40%, #e8e8e3 100%)`,
            }}
        >
            {/* Subtle texture overlay */}
            <div
                className="absolute inset-0 opacity-[0.15] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Smooth red gradient behind Spline - natural blend */}
            <div
                className="absolute top-0 right-0 w-[70%] h-full pointer-events-none"
                style={{
                    background: `
            radial-gradient(ellipse 100% 80% at 60% 50%, rgba(211, 47, 47, 0.25) 0%, rgba(211, 47, 47, 0.08) 40%, transparent 70%)
          `,
                }}
            />

            {/* Navigation Bar */}
            <nav className="relative z-50 w-full">
                <div className="container-custom flex items-center justify-between py-6 lg:py-8">
                    {/* Logo */}
                    <motion.a
                        href="#hero"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-2xl md:text-3xl font-bold tracking-wider"
                        style={{
                            fontFamily: "'Clash Display', Impact, sans-serif",
                            color: "#1a1a1a",
                        }}
                    >
                        TENET
                    </motion.a>

                    {/* Desktop Navigation */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="hidden md:flex items-center gap-8"
                    >
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-medium transition-colors duration-200 hover:text-accent"
                                style={{ color: "#1a1a1a" }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </motion.div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 z-50"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? (
                            <HiX className="text-2xl" style={{ color: "#1a1a1a" }} />
                        ) : (
                            <HiOutlineMenuAlt3 className="text-2xl" style={{ color: "#1a1a1a" }} />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 md:hidden"
                    >
                        <div className="container-custom py-4 flex flex-col gap-4">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-base font-medium py-2"
                                    style={{ color: "#1a1a1a" }}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </nav>

            {/* Main Content - Absolute positioning for better control */}
            <div className="container-custom relative z-10 h-[calc(100vh-100px)] flex items-center">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative z-20 max-w-xl"
                >
                    {/* Main Headline - Stacked like reference */}
                    <h1
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] mb-6 leading-[0.9]"
                        style={{
                            fontFamily: "'Clash Display', Impact, sans-serif",
                            color: "#1a1a1a",
                            letterSpacing: "-0.03em",
                            fontWeight: 800,
                        }}
                    >
                        {HERO_CONTENT.headline.split(" ").map((word, i) => (
                            <span key={i} className="block">
                                {word.toUpperCase()}
                            </span>
                        ))}
                    </h1>

                    {/* Subheadline */}
                    <p
                        className="text-base md:text-lg max-w-sm mb-10 leading-relaxed"
                        style={{ color: "#555" }}
                    >
                        {HERO_CONTENT.subheadline}
                    </p>

                    {/* CTA Button - Outlined Style like "DISCOVER" */}
                    <motion.a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02, backgroundColor: "#1a1a1a", color: "#fff" }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center justify-center px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300"
                        style={{
                            border: "2px solid #1a1a1a",
                            color: "#1a1a1a",
                            background: "transparent",
                        }}
                    >
                        DISCOVER
                    </motion.a>
                </motion.div>
            </div>

            {/* Spline Scene - Positioned to the right, not overlapping left content */}
            <div
                className="absolute top-0 right-0 w-full lg:w-[55%] h-full z-10 overflow-hidden"
                style={{
                    // Clip bottom to hide Spline watermark
                    clipPath: "inset(0 0 50px 0)",
                }}
            >
                {/* Fade overlay for smooth blend - on top but pointer-events-none */}
                <div
                    className="absolute inset-0 pointer-events-none z-10"
                    style={{
                        background: "linear-gradient(to right, rgba(248,248,245,1) 0%, rgba(248,248,245,0.8) 20%, rgba(248,248,245,0.3) 40%, transparent 60%)",
                    }}
                />
                {/* Spline - fully interactive */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.3 }}
                    className="w-full h-full"
                    style={{
                        // Add extra height so clipping doesn't cut the content
                        height: "calc(100% + 50px)",
                    }}
                >
                    <Spline scene={SPLINE_SCENE_URL} />
                </motion.div>
            </div>

            {/* Slide Indicators (right side) - Like reference */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-end gap-4 z-30"
            >
                <span className="text-3xl font-bold" style={{ color: "#1a1a1a" }}>
                    01
                </span>
                <span className="text-3xl font-bold" style={{ color: "#ccc" }}>
                    02
                </span>
                <div className="flex flex-col gap-2 mt-4">
                    <button
                        className="w-12 h-12 flex items-center justify-center transition-all duration-200 hover:bg-gray-100"
                        style={{ border: "1px solid #ddd", background: "rgba(255,255,255,0.8)" }}
                        aria-label="Next slide"
                    >
                        <span className="text-lg" style={{ color: "#1a1a1a" }}>
                            →
                        </span>
                    </button>
                    <button
                        className="w-12 h-12 flex items-center justify-center transition-all duration-200 hover:bg-gray-100"
                        style={{ border: "1px solid #ddd", background: "rgba(255,255,255,0.8)" }}
                        aria-label="Previous slide"
                    >
                        <span className="text-lg" style={{ color: "#1a1a1a" }}>
                            ←
                        </span>
                    </button>
                </div>
            </motion.div>
        </section>
    );
}
