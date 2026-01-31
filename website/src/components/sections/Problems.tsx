"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HiOutlineCurrencyDollar, HiOutlineDesktopComputer, HiOutlineDeviceMobile, HiOutlineLocationMarker } from "react-icons/hi";
import BounceCards from "@/components/interactive/BounceCards";

const PROBLEM_CARDS = [
    {
        icon: <HiOutlineCurrencyDollar className="w-10 h-10 text-red-500" />,
        title: "Overpriced",
        color: "rgba(255, 250, 250, 0.98)",
    },
    {
        icon: <HiOutlineDesktopComputer className="w-10 h-10 text-amber-600" />,
        title: "Outdated Designs",
        color: "rgba(255, 253, 250, 0.98)",
    },
    {
        icon: <HiOutlineDeviceMobile className="w-10 h-10 text-rose-500" />,
        title: "No Mobile Focus",
        color: "rgba(255, 250, 253, 0.98)",
    },
    {
        icon: <HiOutlineLocationMarker className="w-10 h-10 text-purple-500" />,
        title: "No Local Reach",
        color: "rgba(253, 250, 255, 0.98)",
    },
];

// Japanese cloud (kumo) inspired SVG pattern
const EMBROIDERY_PATTERN = `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C43333' stroke-width='0.5' opacity='0.15'%3E%3C!-- Japanese cloud/wave pattern --%3E%3Cpath d='M20 50 Q30 40 40 50 Q50 60 60 50 Q70 40 80 50' /%3E%3Cpath d='M120 30 Q130 20 140 30 Q150 40 160 30' /%3E%3Cpath d='M10 120 Q20 110 30 120 Q40 130 50 120 Q60 110 70 120' /%3E%3Cpath d='M150 100 Q160 90 170 100 Q180 110 190 100' /%3E%3C!-- Spiral/wave elements --%3E%3Ccircle cx='100' cy='100' r='20' /%3E%3Ccircle cx='100' cy='100' r='25' /%3E%3Cpath d='M90 100 Q100 85 110 100 Q100 115 90 100' /%3E%3C!-- Small decorative dots --%3E%3Ccircle cx='30' cy='170' r='2' fill='%23C43333' /%3E%3Ccircle cx='170' cy='50' r='2' fill='%23C43333' /%3E%3Ccircle cx='50' cy='30' r='1.5' fill='%23C43333' /%3E%3Ccircle cx='180' cy='150' r='1.5' fill='%23C43333' /%3E%3C!-- Flowing lines like water/silk --%3E%3Cpath d='M0 160 Q25 155 50 160 Q75 165 100 160 Q125 155 150 160 Q175 165 200 160' /%3E%3Cpath d='M0 40 Q25 35 50 40 Q75 45 100 40 Q125 35 150 40 Q175 45 200 40' /%3E%3C/g%3E%3C/svg%3E")`;

// Decorative flower SVG (spider lily inspired)
const FlowerDecoration = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg
        className={className}
        style={style}
        width="120"
        height="150"
        viewBox="0 0 120 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M60 150 Q55 120 60 90"
            stroke="#C43333"
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
        />
        <g transform="translate(60, 70)" opacity="0.25">
            {/* Petals radiating outward */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                <path
                    key={angle}
                    d={`M0 0 Q${Math.cos((angle * Math.PI) / 180) * 10} ${Math.sin((angle * Math.PI) / 180) * 10 - 15} ${Math.cos((angle * Math.PI) / 180) * 35} ${Math.sin((angle * Math.PI) / 180) * 35 - 5}`}
                    stroke="#C43333"
                    strokeWidth="1"
                    fill="none"
                    transform={`rotate(${angle})`}
                />
            ))}
            <circle cx="0" cy="0" r="5" fill="#C43333" opacity="0.4" />
        </g>
    </svg>
);

export default function Problems() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="problems"
            className="relative py-24 lg:py-32 overflow-hidden"
            style={{
                // Gradual transition from light (Hero) to warm cream
                background: `linear-gradient(180deg, 
          #f8f8f5 0%, 
          #f5f4f0 30%, 
          #f2f0ec 60%,
          #efede8 100%
        )`,
            }}
        >
            {/* Japanese embroidery pattern overlay */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: EMBROIDERY_PATTERN,
                    backgroundSize: "200px 200px",
                }}
            />

            {/* Decorative flower elements */}
            <FlowerDecoration
                className="absolute top-20 right-10 hidden lg:block"
                style={{ transform: "rotate(15deg)" }}
            />
            <FlowerDecoration
                className="absolute bottom-20 left-10 hidden lg:block"
                style={{ transform: "rotate(-20deg) scale(0.8)" }}
            />

            {/* Decorative red circles - subtle */}
            <div
                className="absolute top-1/4 right-1/4 w-40 h-40 rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(211, 47, 47, 0.08) 0%, transparent 70%)",
                }}
            />
            <div
                className="absolute bottom-1/3 left-1/5 w-32 h-32 rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(211, 47, 47, 0.06) 0%, transparent 70%)",
                }}
            />

            <div className="container-custom relative z-10">
                {/* Section Header */}
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl mb-6"
                        style={{
                            fontFamily: "'Clash Display', Impact, sans-serif",
                            color: "#1a1a1a",
                            letterSpacing: "-0.02em",
                            fontWeight: 700,
                        }}
                    >
                        The Problem with
                        <br />
                        <span style={{ color: "#C43333" }}>Traditional Agencies</span>
                    </h2>
                    <p
                        className="text-lg max-w-2xl mx-auto"
                        style={{ color: "#555" }}
                    >
                        Why local businesses struggle with outdated web solutions
                    </p>
                </motion.div>

                {/* Bounce Cards - Bigger and more spread */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex justify-center"
                >
                    <BounceCards
                        className="custom-bounceCards"
                        cards={PROBLEM_CARDS}
                        containerWidth={900}
                        containerHeight={300}
                        animationDelay={0.5}
                        animationStagger={0.12}
                        easeType="elastic.out(1, 0.5)"
                        enableHover={true}
                    />
                </motion.div>
            </div>
        </section>
    );
}
