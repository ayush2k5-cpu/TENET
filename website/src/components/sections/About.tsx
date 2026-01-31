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
            className="section-padding relative overflow-hidden"
            style={{
                background: `linear-gradient(180deg, #1a1a1a 0%, #222222 50%, #1a1a1a 100%)`,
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
                className="absolute top-0 right-0 w-[50%] h-[60%] pointer-events-none"
                style={{
                    background: `radial-gradient(ellipse 80% 80% at 100% 0%, rgba(211, 47, 47, 0.06) 0%, transparent 60%)`,
                }}
            />

            <div className="container-custom relative z-10">
                {/* Section Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                    style={{
                        fontFamily: "'Clash Display', Impact, sans-serif",
                        color: "#ffffff",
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
                            style={{ color: "#ffffff" }}
                        >
                            Our Story
                        </h3>
                        <div
                            className="space-y-4 text-base leading-relaxed"
                            style={{ color: "rgba(255, 255, 255, 0.8)" }}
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
                            className="aspect-square rounded-2xl flex flex-col items-center justify-center backdrop-blur-md"
                            style={{
                                background: "rgba(255, 255, 255, 0.6)",
                                border: "1px solid rgba(0, 0, 0, 0.08)",
                                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.06)",
                            }}
                        >
                            <span className="text-6xl mb-4">👥</span>
                            <span
                                className="text-sm font-medium"
                                style={{ color: "#ffffff" }}
                            >
                                TENET Team
                            </span>
                            <span
                                className="text-xs mt-1"
                                style={{ color: "rgba(255, 255, 255, 0.6)" }}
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
                                        style={{ color: "#D32F2F" }}
                                    />
                                    <span
                                        className="text-sm font-medium"
                                        style={{ color: "rgba(255, 255, 255, 0.8)" }}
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
