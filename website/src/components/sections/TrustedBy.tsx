"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import { HiStar } from "react-icons/hi";

export default function TrustedBy() {
    return (
        <section
            id="trusted"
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
                                        className="p-6 rounded-lg"
                                        style={{
                                            background: "var(--color-background)",
                                            border: "2px solid var(--color-border)",
                                        }}
                                    >
                                        {/* Stars */}
                                        <div className="flex gap-1 mb-3">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <HiStar
                                                    key={i}
                                                    className="text-lg"
                                                    style={{ color: "var(--color-accent)" }}
                                                />
                                            ))}
                                        </div>

                                        {/* Quote */}
                                        <p
                                            className="text-base italic mb-4 leading-relaxed"
                                            style={{ color: "var(--color-text-primary)" }}
                                        >
                                            "{testimonial.quote}"
                                        </p>

                                        {/* Author */}
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                                                style={{
                                                    background: "var(--color-accent)",
                                                    color: "white",
                                                }}
                                            >
                                                {testimonial.author.charAt(0)}
                                            </div>
                                            <div>
                                                <p
                                                    className="font-bold text-sm"
                                                    style={{ color: "var(--color-text-primary)" }}
                                                >
                                                    {testimonial.author}
                                                </p>
                                                <p
                                                    className="text-xs"
                                                    style={{ color: "var(--color-text-secondary)" }}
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
                                className="p-5 rounded-lg"
                                style={{
                                    background: "var(--color-background)",
                                    border: "2px solid var(--color-border)",
                                }}
                            >
                                {/* Stars */}
                                <div className="flex gap-1 mb-3">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <HiStar
                                            key={i}
                                            className="text-base"
                                            style={{ color: "var(--color-accent)" }}
                                        />
                                    ))}
                                </div>

                                {/* Quote */}
                                <p
                                    className="text-sm italic mb-4 leading-relaxed"
                                    style={{ color: "var(--color-text-primary)" }}
                                >
                                    "{testimonial.quote}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                                        style={{
                                            background: "var(--color-accent)",
                                            color: "white",
                                        }}
                                    >
                                        {testimonial.author.charAt(0)}
                                    </div>
                                    <div>
                                        <p
                                            className="font-bold text-sm"
                                            style={{ color: "var(--color-text-primary)" }}
                                        >
                                            {testimonial.author}
                                        </p>
                                        <p
                                            className="text-xs"
                                            style={{ color: "var(--color-text-secondary)" }}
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
