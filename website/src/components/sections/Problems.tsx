"use client";

import { motion } from "framer-motion";
import { PROBLEMS } from "@/lib/constants";

export default function Problems() {
    return (
        <section
            id="problems"
            className="section-padding"
            style={{ background: "var(--color-background)" }}
        >
            <div className="container-custom">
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
                    The Problem with Traditional Agencies
                </motion.h2>

                {/* Bubble Menu - Problem Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto">
                    {PROBLEMS.map((problem, index) => (
                        <motion.div
                            key={problem.title}
                            initial={{ opacity: 0, y: 30, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                                ease: "easeOut",
                            }}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="group relative"
                        >
                            {/* Bubble */}
                            <div
                                className="aspect-square rounded-full flex flex-col items-center justify-center text-center p-4 cursor-pointer transition-all duration-300"
                                style={{
                                    background: "var(--color-surface)",
                                    border: "2px solid var(--color-border)",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.borderColor =
                                        "var(--color-accent)";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.borderColor =
                                        "var(--color-border)";
                                }}
                            >
                                <span className="text-3xl md:text-4xl mb-2">{problem.emoji}</span>
                                <span
                                    className="text-xs md:text-sm font-medium"
                                    style={{ color: "var(--color-text-primary)" }}
                                >
                                    {problem.title}
                                </span>
                            </div>

                            {/* Tooltip */}
                            <div
                                className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-48 p-3 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-10 pointer-events-none"
                                style={{
                                    background: "var(--color-surface)",
                                    border: "1px solid var(--color-border)",
                                }}
                            >
                                <p
                                    className="text-xs leading-relaxed"
                                    style={{ color: "var(--color-text-secondary)" }}
                                >
                                    {problem.description}
                                </p>
                                {/* Arrow */}
                                <div
                                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45"
                                    style={{
                                        background: "var(--color-surface)",
                                        borderTop: "1px solid var(--color-border)",
                                        borderLeft: "1px solid var(--color-border)",
                                    }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Before/After Comparison Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-20 max-w-3xl mx-auto"
                >
                    <p
                        className="text-center mb-8 text-lg"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        See the difference a modern website makes
                    </p>

                    {/* Simple Before/After Visual */}
                    <div className="grid grid-cols-2 gap-4 md:gap-8">
                        {/* Before */}
                        <div
                            className="rounded-lg p-6 text-center"
                            style={{
                                background: "var(--color-surface)",
                                border: "2px solid var(--color-border)",
                            }}
                        >
                            <div className="text-4xl mb-3">😬</div>
                            <h4
                                className="font-bold mb-2"
                                style={{ color: "var(--color-text-primary)" }}
                            >
                                Before
                            </h4>
                            <ul
                                className="text-sm text-left space-y-1"
                                style={{ color: "var(--color-text-secondary)" }}
                            >
                                <li>• Outdated design</li>
                                <li>• Not mobile-friendly</li>
                                <li>• Slow loading</li>
                                <li>• No clear CTA</li>
                            </ul>
                        </div>

                        {/* After */}
                        <div
                            className="rounded-lg p-6 text-center relative overflow-hidden"
                            style={{
                                background: "linear-gradient(135deg, rgba(211, 47, 47, 0.1), rgba(183, 28, 28, 0.05))",
                                border: "2px solid var(--color-accent)",
                            }}
                        >
                            <div className="text-4xl mb-3">🚀</div>
                            <h4
                                className="font-bold mb-2"
                                style={{ color: "var(--color-text-primary)" }}
                            >
                                After TENET
                            </h4>
                            <ul
                                className="text-sm text-left space-y-1"
                                style={{ color: "var(--color-text-secondary)" }}
                            >
                                <li>✓ Modern & clean</li>
                                <li>✓ Mobile-first</li>
                                <li>✓ Lightning fast</li>
                                <li>✓ WhatsApp ready</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
