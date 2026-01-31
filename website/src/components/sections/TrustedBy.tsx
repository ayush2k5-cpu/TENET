"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import { HiStar } from "react-icons/hi";

export default function TrustedBy() {
    return (
        <section
            id="trusted"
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
                className="absolute bottom-0 left-0 w-full h-[50%] pointer-events-none"
                style={{
                    background: `radial-gradient(ellipse 100% 80% at 50% 100%, rgba(211, 47, 47, 0.06) 0%, transparent 60%)`,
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
                        color: "#1a1a1a",
                    }}
                >
                    What Our Clients Say
                </motion.h2>

                {/* Testimonial Cards */}
                <div className="relative max-w-4xl mx-auto">
                    {/* Desktop: Stacked Cards Layout */}
                    <div className="hidden md:block relative" style={{ height: "400px" }}>
                        {TESTIMONIALS.map((testimonial, index) => {
                            const rotations = [-2, 0, 1, -1];
                            const offsets = [0, 30, 60, 90];
                            return (
                                <motion.div
                                    key={testimonial.author}
                                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.15,
                                        type: "spring",
                                        stiffness: 100,
                                    }}
                                    whileHover={{
                                        y: -10,
                                        zIndex: 50,
                                        transition: { duration: 0.2 }
                                    }}
                                    className="absolute left-1/2 -translate-x-1/2 w-full max-w-lg cursor-pointer"
                                    style={{
                                        top: `${offsets[index]}px`,
                                        transform: `translateX(-50%) rotate(${rotations[index]}deg)`,
                                        zIndex: TESTIMONIALS.length - index,
                                    }}
                                >
                                    <div
                                        className="p-6 rounded-2xl backdrop-blur-md"
                                        style={{
                                            background: "rgba(255, 255, 255, 0.7)",
                                            border: "1px solid rgba(0, 0, 0, 0.08)",
                                            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
                                        }}
                                    >
                                        {/* Stars */}
                                        <div className="flex gap-1 mb-3">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <HiStar
                                                    key={i}
                                                    className="text-lg"
                                                    style={{ color: "#D32F2F" }}
                                                />
                                            ))}
                                        </div>

                                        {/* Quote */}
                                        <p
                                            className="text-base italic mb-4 leading-relaxed"
                                            style={{ color: "#333" }}
                                        >
                                            &ldquo;{testimonial.quote}&rdquo;
                                        </p>

                                        {/* Author */}
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                                                style={{
                                                    background: "#D32F2F",
                                                    color: "white",
                                                }}
                                            >
                                                {testimonial.author.charAt(0)}
                                            </div>
                                            <div>
                                                <p
                                                    className="font-bold text-sm"
                                                    style={{ color: "#1a1a1a" }}
                                                >
                                                    {testimonial.author}
                                                </p>
                                                <p
                                                    className="text-xs"
                                                    style={{ color: "#666" }}
                                                >
                                                    {testimonial.business}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Mobile: Simple Stack */}
                    <div className="md:hidden space-y-4">
                        {TESTIMONIALS.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.author}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-30px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="p-5 rounded-2xl backdrop-blur-md"
                                style={{
                                    background: "rgba(255, 255, 255, 0.7)",
                                    border: "1px solid rgba(0, 0, 0, 0.08)",
                                    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.06)",
                                }}
                            >
                                {/* Stars */}
                                <div className="flex gap-1 mb-3">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <HiStar
                                            key={i}
                                            className="text-base"
                                            style={{ color: "#D32F2F" }}
                                        />
                                    ))}
                                </div>

                                {/* Quote */}
                                <p
                                    className="text-sm italic mb-4 leading-relaxed"
                                    style={{ color: "#333" }}
                                >
                                    &ldquo;{testimonial.quote}&rdquo;
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                                        style={{
                                            background: "#D32F2F",
                                            color: "white",
                                        }}
                                    >
                                        {testimonial.author.charAt(0)}
                                    </div>
                                    <div>
                                        <p
                                            className="font-bold text-sm"
                                            style={{ color: "#1a1a1a" }}
                                        >
                                            {testimonial.author}
                                        </p>
                                        <p
                                            className="text-xs"
                                            style={{ color: "#666" }}
                                        >
                                            {testimonial.business}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
