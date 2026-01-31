"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_ITEMS } from "@/lib/constants";
import { HiChevronDown } from "react-icons/hi";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleItem = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section
            id="faq"
            className="section-padding relative overflow-hidden"
            style={{
                background: `linear-gradient(180deg, #f0f0eb 0%, #f5f5f0 50%, #f0f0eb 100%)`,
            }}
        >
            {/* Subtle texture overlay */}
            <div
                className="absolute inset-0 opacity-[0.12] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Soft gradient accent */}
            <div
                className="absolute top-0 left-0 w-[50%] h-[50%] pointer-events-none"
                style={{
                    background: `radial-gradient(ellipse 80% 80% at 0% 0%, rgba(211, 47, 47, 0.05) 0%, transparent 60%)`,
                }}
            />

            <div className="container-custom max-w-3xl relative z-10">
                {/* Section Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                    style={{
                        fontFamily: "'Clash Display', Impact, sans-serif",
                        color: "#1a1a1a",
                    }}
                >
                    Frequently Asked Questions
                </motion.h2>

                {/* Accordion */}
                <div className="space-y-4">
                    {FAQ_ITEMS.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-30px" }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                            <div
                                className="rounded-2xl overflow-hidden transition-all duration-300 backdrop-blur-md"
                                style={{
                                    background: openIndex === index
                                        ? "rgba(255, 255, 255, 0.9)"
                                        : "rgba(255, 255, 255, 0.6)",
                                    border: `1px solid ${openIndex === index
                                        ? "#D32F2F"
                                        : "rgba(0, 0, 0, 0.08)"
                                        }`,
                                    boxShadow: openIndex === index
                                        ? "0 8px 32px rgba(211, 47, 47, 0.1)"
                                        : "0 4px 16px rgba(0, 0, 0, 0.04)",
                                }}
                            >
                                {/* Question */}
                                <button
                                    onClick={() => toggleItem(index)}
                                    className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                                >
                                    <span
                                        className="font-bold text-base md:text-lg pr-4"
                                        style={{ color: "#1a1a1a" }}
                                    >
                                        {item.question}
                                    </span>
                                    <motion.span
                                        animate={{ rotate: openIndex === index ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="flex-shrink-0"
                                    >
                                        <HiChevronDown
                                            className="text-xl"
                                            style={{
                                                color: openIndex === index
                                                    ? "#D32F2F"
                                                    : "#666",
                                            }}
                                        />
                                    </motion.span>
                                </button>

                                {/* Answer */}
                                <AnimatePresence initial={false}>
                                    {openIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div
                                                className="px-5 md:px-6 pb-5 md:pb-6"
                                                style={{ color: "#555" }}
                                            >
                                                <p className="text-sm md:text-base leading-relaxed">
                                                    {item.answer}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
