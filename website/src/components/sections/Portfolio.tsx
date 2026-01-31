"use client";

import { motion } from "framer-motion";
import ChromaGrid from "@/components/interactive/ChromaGrid";
import { PORTFOLIO_PROJECTS } from "@/lib/constants";

// Transform portfolio data to ChromaGrid format
const PORTFOLIO_ITEMS = PORTFOLIO_PROJECTS.map((project, index) => {
    // Sophisticated monochrome gradients for light theme
    const gradientColors = [
        "linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(245, 245, 240, 0.95))",
        "linear-gradient(210deg, rgba(250, 250, 245, 0.9), rgba(240, 240, 235, 0.95))",
        "linear-gradient(165deg, rgba(255, 255, 250, 0.9), rgba(245, 245, 240, 0.95))",
        "linear-gradient(195deg, rgba(248, 248, 245, 0.9), rgba(240, 240, 235, 0.95))",
        "linear-gradient(225deg, rgba(252, 252, 248, 0.9), rgba(242, 242, 238, 0.95))",
        "linear-gradient(135deg, rgba(255, 255, 252, 0.9), rgba(245, 245, 242, 0.95))",
    ];

    // Subtle border colors - soft grays and creams
    const borderColors = ["#D32F2F", "#1a1a1a", "#D32F2F", "#1a1a1a", "#D32F2F", "#1a1a1a"];

    return {
        image: project.image || `https://images.unsplash.com/photo-${1534438327276 + index * 1000}?w=400&h=300&fit=crop`,
        title: project.title,
        subtitle: project.category,
        handle: "",
        borderColor: borderColors[index % borderColors.length],
        gradient: gradientColors[index % gradientColors.length],
        url: "#",
    };
});

export default function Portfolio() {
    return (
        <section
            id="portfolio"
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
                className="absolute top-0 right-0 w-[60%] h-[50%] pointer-events-none"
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
                    className="text-center mb-8"
                    style={{
                        fontFamily: "'Clash Display', Impact, sans-serif",
                        color: "#1a1a1a",
                    }}
                >
                    Our Work
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-center mb-12 max-w-2xl mx-auto"
                    style={{ color: "#555" }}
                >
                    Explore our portfolio of stunning websites built for businesses like yours
                </motion.p>

                {/* ChromaGrid Portfolio */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{ height: "700px", position: "relative" }}
                >
                    <ChromaGrid
                        items={PORTFOLIO_ITEMS}
                        radius={350}
                        damping={0.45}
                        fadeOut={0.6}
                        ease="power3.out"
                        columns={3}
                    />
                </motion.div>
            </div>
        </section>
    );
}
