"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TrueFocusProps {
    beforeItems: string[];
    afterItems: string[];
    blurAmount?: number;
    borderColor?: string;
    animationDuration?: number;
    pauseBetweenAnimations?: number;
}

export default function TrueFocus({
    beforeItems,
    afterItems,
    blurAmount = 4,
    borderColor = "#D32F2F",
    animationDuration = 0.5,
    pauseBetweenAnimations = 2,
}: TrueFocusProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showAfter, setShowAfter] = useState(false);
    const items = showAfter ? afterItems : beforeItems;
    const totalItems = items.length;

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => {
                if (prev >= totalItems - 1) {
                    // When we complete one list, switch to the other
                    setTimeout(() => setShowAfter((s) => !s), pauseBetweenAnimations * 1000 / 2);
                    return 0;
                }
                return prev + 1;
            });
        }, pauseBetweenAnimations * 1000);

        return () => clearInterval(interval);
    }, [totalItems, pauseBetweenAnimations]);

    return (
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-4xl mx-auto">
            {/* Before Card */}
            <motion.div
                className="flex-1 p-8 rounded-2xl relative overflow-hidden"
                animate={{
                    opacity: showAfter ? 0.6 : 1,
                    scale: showAfter ? 0.98 : 1,
                }}
                transition={{ duration: animationDuration }}
                style={{
                    background: "rgba(30, 30, 30, 0.95)",
                    border: showAfter ? "1px solid rgba(255,255,255,0.1)" : `2px solid ${borderColor}`,
                }}
            >
                <div className="text-4xl mb-4">😐</div>
                <h3 className="text-xl font-bold text-white mb-6">Before</h3>
                <ul className="text-left space-y-3">
                    {beforeItems.map((item, index) => (
                        <motion.li
                            key={item}
                            className="text-sm transition-all duration-300"
                            style={{
                                filter: !showAfter && currentIndex === index ? "blur(0px)" : `blur(${blurAmount}px)`,
                                opacity: !showAfter && currentIndex === index ? 1 : 0.5,
                                color: "#9ca3af",
                            }}
                        >
                            • {item}
                        </motion.li>
                    ))}
                </ul>
            </motion.div>

            {/* After Card */}
            <motion.div
                className="flex-1 p-8 rounded-2xl relative overflow-hidden"
                animate={{
                    opacity: showAfter ? 1 : 0.6,
                    scale: showAfter ? 1 : 0.98,
                }}
                transition={{ duration: animationDuration }}
                style={{
                    background: "linear-gradient(135deg, rgba(211, 47, 47, 0.15) 0%, rgba(30, 30, 30, 0.95) 100%)",
                    border: showAfter ? `2px solid ${borderColor}` : "1px solid rgba(255,255,255,0.1)",
                }}
            >
                {/* Glow effect */}
                <AnimatePresence>
                    {showAfter && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background: "radial-gradient(ellipse at top, rgba(211, 47, 47, 0.25) 0%, transparent 60%)",
                            }}
                        />
                    )}
                </AnimatePresence>

                <div className="relative z-10">
                    <div className="text-4xl mb-4">🚀</div>
                    <h3 className="font-bold mb-6" style={{ color: "#D32F2F", fontSize: "1.25rem" }}>
                        After TENET
                    </h3>
                    <ul className="text-left space-y-3">
                        {afterItems.map((item, index) => (
                            <motion.li
                                key={item}
                                className="flex items-center gap-2 text-sm transition-all duration-300"
                                style={{
                                    filter: showAfter && currentIndex === index ? "blur(0px)" : `blur(${blurAmount}px)`,
                                    opacity: showAfter && currentIndex === index ? 1 : 0.5,
                                    color: "#d1d5db",
                                }}
                            >
                                <span className="text-green-400">✓</span> {item}
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </motion.div>
        </div>
    );
}
