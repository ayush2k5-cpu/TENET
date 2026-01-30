"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PORTFOLIO_PROJECTS } from "@/lib/constants";

export default function Portfolio() {
    return (
        <section
            id="portfolio"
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
                    Our Work
                </motion.h2>

                {/* Portfolio Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
                    {PORTFOLIO_PROJECTS.map((project, index) => (
                        <PortfolioCard
                            key={project.id}
                            project={project}
                            index={index}
                            isLarge={index === 0 || index === 3}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

interface PortfolioCardProps {
    project: (typeof PORTFOLIO_PROJECTS)[0];
    index: number;
    isLarge: boolean;
}

function PortfolioCard({ project, index, isLarge }: PortfolioCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 150, damping: 15 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    const rotateX = useTransform(y, [-20, 20], [5, -5]);
    const rotateY = useTransform(x, [-20, 20], [-5, 5]);

    const categoryEmojis: { [key: string]: string } = {
        Fitness: "🏋️",
        "Beauty & Wellness": "💇",
        Healthcare: "🏥",
        "Food & Dining": "🍽️",
        Hospitality: "🏨",
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        mouseX.set((e.clientX - centerX) / 10);
        mouseY.set((e.clientY - centerY) / 10);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className={`group relative cursor-pointer rounded-lg overflow-hidden ${isLarge ? "md:col-span-2" : ""
                }`}
        >
            <div
                className="aspect-[4/3] relative"
                style={{
                    background: "var(--color-surface)",
                    border: "2px solid var(--color-border)",
                }}
            >
                {/* Placeholder Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl mb-3 opacity-60">
                        {categoryEmojis[project.category] || "🌐"}
                    </span>
                    <span
                        className="text-sm font-medium"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        {project.title}
                    </span>
                </div>

                {/* Hover Overlay */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center"
                    style={{
                        background:
                            "linear-gradient(135deg, rgba(211, 47, 47, 0.9), rgba(183, 28, 28, 0.85))",
                    }}
                >
                    <h4
                        className="text-xl font-bold mb-1"
                        style={{ color: "white" }}
                    >
                        {project.title}
                    </h4>
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
                        {project.category}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
