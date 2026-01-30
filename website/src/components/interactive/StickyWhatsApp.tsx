"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_LINK } from "@/lib/constants";

export default function StickyWhatsApp() {
    const [isVisible, setIsVisible] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Check if mobile
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024);
        };

        // Check scroll position
        const handleScroll = () => {
            const scrolled = window.scrollY > window.innerHeight;
            setIsVisible(scrolled);
        };

        checkMobile();
        handleScroll();

        window.addEventListener("resize", checkMobile);
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("resize", checkMobile);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Only show on mobile
    if (!isMobile) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
                    style={{
                        background: "var(--color-whatsapp)",
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
                    }}
                    aria-label="Chat on WhatsApp"
                >
                    <FaWhatsapp className="text-white text-2xl" />

                    {/* Pulse Ring Animation */}
                    <motion.span
                        className="absolute inset-0 rounded-full"
                        style={{
                            background: "var(--color-whatsapp)",
                        }}
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.7, 0, 0.7],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                </motion.a>
            )}
        </AnimatePresence>
    );
}
