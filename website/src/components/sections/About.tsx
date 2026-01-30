"use client";

import { motion } from "framer-motion";
import { ABOUT_CONTENT } from "@/lib/constants";
import { HiShieldCheck, HiLocationMarker, HiLightningBolt } from "react-icons/hi";

const iconMap: { [key: string]: React.ElementType } = {
    "shield-check": HiShieldCheck,
    "map-pin": HiLocationMarker,
    zap: HiLightningBolt,
};

export default function About() {
    return (
        <section
            id="about"
            className="section-padding"
            style={{ background: "var(--color-surface)" }}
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
                    {ABOUT_CONTENT.headline}
                </motion.h2>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 max-w-5xl mx-auto items-center">
                    {/* Story Text - 3 columns */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-3"
                    >
                        <h3
                            className="text-xl md:text-2xl font-bold mb-4"
                            style={{ color: "var(--color-text-primary)" }}
                        >
                            Our Story
                        </h3>
                        <div
                            className="space-y-4 text-base leading-relaxed"
                            style={{ color: "var(--color-text-secondary)" }}
                        >
                            {ABOUT_CONTENT.story.split("\n\n").map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </motion.div>

                    {/* Team Image Placeholder - 2 columns */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="md:col-span-2"
                    >
                        <div
                            className="aspect-square rounded-lg flex flex-col items-center justify-center"
                            style={{
                                background: "var(--color-background)",
                                border: "2px solid var(--color-border)",
                            }}
                        >
                            <span className="text-6xl mb-4">👥</span>
                            <span
                                className="text-sm font-medium"
                                style={{ color: "var(--color-text-secondary)" }}
                            >
                                TENET Team
                            </span>
                            <span
                                className="text-xs mt-1"
                                style={{ color: "var(--color-text-secondary)" }}
                            >
                                Bijapur, Karnataka
                            </span>
                        </div>
                    </motion.div>
                </div>

                {/* Trust Badges */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-12 md:mt-16"
                >
                    <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                        {ABOUT_CONTENT.badges.map((badge, index) => {
                            const IconComponent = iconMap[badge.icon] || HiShieldCheck;
                            return (
                                <motion.div
                                    key={badge.text}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                                    className="flex items-center gap-2"
                                >
                                    <IconComponent
                                        className="text-xl"
                                        style={{ color: "var(--color-accent)" }}
                                    />
                                    <span
                                        className="text-sm font-medium"
                                        style={{ color: "var(--color-text-secondary)" }}
                                    >
                                        {badge.text}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
