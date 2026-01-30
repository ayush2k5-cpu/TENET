"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";
import { HERO_CONTENT, WHATSAPP_LINK } from "@/lib/constants";

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{ background: "var(--color-background)" }}
        >
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0"
                    style={{
                        background: `
              radial-gradient(ellipse at 30% 20%, rgba(211, 47, 47, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 80%, rgba(211, 47, 47, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 50%, rgba(26, 26, 26, 0.8) 0%, transparent 100%)
            `,
                    }}
                />
                {/* Grain texture overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                    }}
                />
            </div>

            {/* Content */}
            <div className="container-custom relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Main Headline */}
                    <h1
                        className="mb-6"
                        style={{
                            fontFamily: "'Clash Display', Impact, sans-serif",
                            color: "var(--color-text-primary)",
                        }}
                    >
                        {HERO_CONTENT.headline}
                    </h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="text-lg md:text-xl max-w-2xl mx-auto mb-12"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        {HERO_CONTENT.subheadline}
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    >
                        <a
                            href={WHATSAPP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-lg px-8 py-4 animate-pulse-subtle"
                            style={{ minWidth: "200px", height: "56px" }}
                        >
                            <FaWhatsapp className="text-xl" />
                            {HERO_CONTENT.ctaText}
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-2 cursor-pointer"
                    onClick={() => {
                        document
                            .getElementById("problems")
                            ?.scrollIntoView({ behavior: "smooth" });
                    }}
                >
                    <span
                        className="text-sm"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        Scroll to explore
                    </span>
                    <HiChevronDown
                        className="text-2xl"
                        style={{ color: "var(--color-text-secondary)" }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
