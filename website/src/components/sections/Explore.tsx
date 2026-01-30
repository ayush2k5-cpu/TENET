"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { HiOutlineTemplate, HiOutlineDeviceMobile, HiOutlineChatAlt2, HiOutlineLightningBolt } from "react-icons/hi";

const iconMap: { [key: string]: React.ElementType } = {
    layout: HiOutlineTemplate,
    smartphone: HiOutlineDeviceMobile,
    "message-circle": HiOutlineChatAlt2,
    rocket: HiOutlineLightningBolt,
};

export default function Explore() {
    return (
        <section
            id="explore"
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
                    What You Get with TENET
                </motion.h2>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
                    {SERVICES.map((service, index) => {
                        const IconComponent = iconMap[service.icon] || HiOutlineTemplate;
                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                    ease: "easeOut",
                                }}
                                className="card group cursor-pointer"
                                style={{ background: "var(--color-background)" }}
                            >
                                {/* Icon */}
                                <div
                                    className="w-14 h-14 rounded-lg flex items-center justify-center mb-4 transition-colors duration-300"
                                    style={{
                                        background: "rgba(211, 47, 47, 0.1)",
                                        border: "1px solid var(--color-border)",
                                    }}
                                >
                                    <IconComponent
                                        className="text-2xl transition-colors duration-300"
                                        style={{ color: "var(--color-accent)" }}
                                    />
                                </div>

                                {/* Title */}
                                <h3
                                    className="text-xl font-bold mb-2"
                                    style={{ color: "var(--color-text-primary)" }}
                                >
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p
                                    className="text-sm leading-relaxed"
                                    style={{ color: "var(--color-text-secondary)" }}
                                >
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Device Mockups */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-16 md:mt-20"
                >
                    <p
                        className="text-center mb-8 text-lg"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        Beautiful designs for every industry
                    </p>

                    {/* Mockup Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        {["Gym", "Salon", "Clinic"].map((type, index) => (
                            <motion.div
                                key={type}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                                className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
                                style={{
                                    background: "var(--color-background)",
                                    border: "2px solid var(--color-border)",
                                }}
                            >
                                {/* Placeholder for mockup */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <div className="text-5xl mb-2 opacity-50">
                                        {type === "Gym" ? "🏋️" : type === "Salon" ? "💇" : "🏥"}
                                    </div>
                                    <span
                                        className="text-sm font-medium"
                                        style={{ color: "var(--color-text-secondary)" }}
                                    >
                                        {type} Website
                                    </span>
                                </div>

                                {/* Hover Overlay */}
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                                    style={{
                                        background: "linear-gradient(135deg, rgba(211, 47, 47, 0.9), rgba(183, 28, 28, 0.8))",
                                    }}
                                >
                                    <span className="text-white font-medium">View Demo</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
