"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import {
    HiOutlineChatAlt2,
    HiOutlineTemplate,
    HiOutlineCloudUpload,
    HiOutlineLightningBolt,
} from "react-icons/hi";

const iconMap: { [key: string]: React.ElementType } = {
    "message-circle": HiOutlineChatAlt2,
    layout: HiOutlineTemplate,
    upload: HiOutlineCloudUpload,
    rocket: HiOutlineLightningBolt,
};

export default function HowItWorks() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const progressWidth = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);

    return (
        <section
            id="how-it-works"
            ref={sectionRef}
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
                    className="text-center mb-16 md:mb-20"
                    style={{
                        fontFamily: "'Clash Display', Impact, sans-serif",
                        color: "var(--color-text-primary)",
                    }}
                >
                    Simple Process, Fast Results
                </motion.h2>

                {/* Desktop Timeline */}
                <div className="hidden md:block relative max-w-5xl mx-auto">
                    {/* Timeline Track */}
                    <div className="absolute top-16 left-0 right-0 h-1 bg-[var(--color-border)]">
                        <motion.div
                            className="h-full origin-left"
                            style={{
                                width: progressWidth,
                                background: "var(--color-accent)",
                            }}
                        />
                    </div>

                    {/* Steps */}
                    <div className="grid grid-cols-4 gap-8">
                        {PROCESS_STEPS.map((step, index) => {
                            const IconComponent = iconMap[step.icon] || HiOutlineChatAlt2;
                            return (
                                <motion.div
                                    key={step.number}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: index * 0.15 }}
                                    className="flex flex-col items-center text-center"
                                >
                                    {/* Icon above line */}
                                    <div
                                        className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                                        style={{
                                            background: "rgba(211, 47, 47, 0.1)",
                                            border: "1px solid var(--color-border)",
                                        }}
                                    >
                                        <IconComponent
                                            className="text-xl"
                                            style={{ color: "var(--color-accent)" }}
                                        />
                                    </div>

                                    {/* Number Circle on line */}
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center mb-4 font-bold text-lg"
                                        style={{
                                            background: "var(--color-accent)",
                                            color: "white",
                                        }}
                                    >
                                        {step.number}
                                    </div>

                                    {/* Title */}
                                    <h4
                                        className="font-bold mb-2"
                                        style={{ color: "var(--color-text-primary)" }}
                                    >
                                        {step.title}
                                    </h4>

                                    {/* Description */}
                                    <p
                                        className="text-sm leading-relaxed"
                                        style={{ color: "var(--color-text-secondary)" }}
                                    >
                                        {step.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Mobile Timeline (Vertical) */}
                <div className="md:hidden relative">
                    {/* Vertical Line */}
                    <div
                        className="absolute left-6 top-0 bottom-0 w-0.5"
                        style={{ background: "var(--color-border)" }}
                    />

                    <div className="space-y-8">
                        {PROCESS_STEPS.map((step, index) => {
                            const IconComponent = iconMap[step.icon] || HiOutlineChatAlt2;
                            return (
                                <motion.div
                                    key={step.number}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="flex gap-4 pl-2"
                                >
                                    {/* Number Circle */}
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 z-10"
                                        style={{
                                            background: "var(--color-accent)",
                                            color: "white",
                                        }}
                                    >
                                        {step.number}
                                    </div>

                                    {/* Content */}
                                    <div className="pt-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <IconComponent
                                                className="text-lg"
                                                style={{ color: "var(--color-accent)" }}
                                            />
                                            <h4
                                                className="font-bold"
                                                style={{ color: "var(--color-text-primary)" }}
                                            >
                                                {step.title}
                                            </h4>
                                        </div>
                                        <p
                                            className="text-sm leading-relaxed"
                                            style={{ color: "var(--color-text-secondary)" }}
                                        >
                                            {step.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
