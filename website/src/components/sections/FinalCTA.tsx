"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { FINAL_CTA, WHATSAPP_LINK } from "@/lib/constants";

export default function FinalCTA() {
    return (
        <section
            id="contact"
            className="py-16 md:py-24 lg:py-32"
            style={{
                background: "linear-gradient(135deg, #D32F2F 0%, #B71C1C 100%)",
            }}
        >
            <div className="container-custom text-center">
                {/* Headline */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl lg:text-5xl mb-6"
                    style={{
                        fontFamily: "'Clash Display', Impact, sans-serif",
                        color: "white",
                    }}
                >
                    {FINAL_CTA.headline}
                </motion.h2>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-lg md:text-xl max-w-2xl mx-auto mb-10"
                    style={{ color: "rgba(255, 255, 255, 0.85)" }}
                >
                    {FINAL_CTA.subheadline}
                </motion.p>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-lg px-10 py-5 animate-pulse-subtle"
                        style={{
                            minWidth: "220px",
                            height: "64px",
                            fontSize: "1.125rem",
                        }}
                    >
                        <FaWhatsapp className="text-xl" />
                        {FINAL_CTA.ctaText}
                    </a>
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-16 pt-8"
                    style={{ borderTop: "1px solid rgba(255, 255, 255, 0.2)" }}
                >
                    {/* Logo */}
                    <div
                        className="text-2xl font-bold mb-4"
                        style={{
                            fontFamily: "'Clash Display', Impact, sans-serif",
                            color: "white",
                        }}
                    >
                        TENET
                    </div>

                    {/* Copyright */}
                    <p
                        className="text-sm"
                        style={{ color: "rgba(255, 255, 255, 0.6)" }}
                    >
                        {FINAL_CTA.footer}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
