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
            className="section-padding"
            style={{ background: "var(--color-background)" }}
        >
            <div className="container-custom max-w-3xl">
                {/* Section Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                    style={{
                        fontFamily: "'Clash Display', Impact, sans-serif",
                        color: "var(--color-text-primary)",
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
                                className="rounded-lg overflow-hidden transition-colors duration-300"
                                style={{
                                    background:
                                        openIndex === index
                                            ? "var(--color-background)"
                                            : "var(--color-surface)",
                                    border: `2px solid ${openIndex === index
                                            ? "var(--color-accent)"
                                            : "var(--color-border)"
                                        }`,
                                }}
                                onMouseEnter={(e) => {
                                    if (openIndex !== index) {
                                        (e.currentTarget as HTMLElement).style.borderColor =
                                            "var(--color-accent)";
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (openIndex !== index) {
                                        (e.currentTarget as HTMLElement).style.borderColor =
                                            "var(--color-border)";
                                    }
                                }}
                            >
                                {/* Question */}
                                <button
                                    onClick={() => toggleItem(index)}
                                    className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                                >
                                    <span
                                        className="font-bold text-base md:text-lg pr-4"
                                        style={{ color: "var(--color-text-primary)" }}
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
                                                color:
                                                    openIndex === index
                                                        ? "var(--color-accent)"
                                                        : "var(--color-text-secondary)",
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
                                                style={{ color: "var(--color-text-secondary)" }}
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
