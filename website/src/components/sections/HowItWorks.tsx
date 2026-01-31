"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Stepper, { Step } from "@/components/interactive/Stepper";
import {
    HiOutlineChatAlt2,
    HiOutlineTemplate,
    HiOutlineCloudUpload,
    HiOutlineLightningBolt,
} from "react-icons/hi";

// Dynamically import Particles to avoid SSR issues with WebGL
const Particles = dynamic(() => import("@/components/interactive/Particles"), {
    ssr: false,
});

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="section-padding relative overflow-hidden"
            style={{
                background: `linear-gradient(180deg, #f0f0eb 0%, #f8f8f5 50%, #f0f0eb 100%)`,
            }}
        >
            {/* Particles Background */}
            <Particles
                particleColors={["#1a1a1a", "#333333", "#D32F2F"]}
                particleCount={300}
                particleSpread={12}
                speed={0.1}
                particleBaseSize={120}
                moveParticlesOnHover={true}
                alphaParticles={false}
                disableRotation={false}
            />

            {/* Subtle texture overlay */}
            <div
                className="absolute inset-0 opacity-[0.12] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Soft gradient accent */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[60%] pointer-events-none"
                style={{
                    background: `radial-gradient(ellipse 80% 60% at 50% 0%, rgba(211, 47, 47, 0.08) 0%, transparent 70%)`,
                }}
            />

            <div className="container-custom relative z-10">
                {/* Section Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8 md:mb-12"
                    style={{
                        fontFamily: "'Clash Display', Impact, sans-serif",
                        color: "#1a1a1a",
                    }}
                >
                    Simple Process, Fast Results
                </motion.h2>

                {/* Stepper Component */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Stepper
                        initialStep={1}
                        onStepChange={(step) => {
                            console.log("Step changed to:", step);
                        }}
                        onFinalStepCompleted={() => console.log("All steps completed!")}
                        backButtonText="Previous"
                        nextButtonText="Next"
                    >
                        {/* Step 1: Connect */}
                        <Step>
                            <div className="flex items-center gap-3 mb-4">
                                <div
                                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                                    style={{
                                        background: "rgba(255, 213, 79, 0.1)",
                                        border: "1px solid rgba(255, 213, 79, 0.3)",
                                    }}
                                >
                                    <HiOutlineChatAlt2 className="text-2xl" style={{ color: "#FFD54F" }} />
                                </div>
                            </div>
                            <h2>Connect with us</h2>
                            <p>
                                Message us with your business details and requirements. Tell us about your
                                vision, target audience, and any specific features you need. We&apos;ll get back
                                to you within 24 hours with a custom plan.
                            </p>
                        </Step>

                        {/* Step 2: Choose Template */}
                        <Step>
                            <div className="flex items-center gap-3 mb-4">
                                <div
                                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                                    style={{
                                        background: "rgba(255, 213, 79, 0.1)",
                                        border: "1px solid rgba(255, 213, 79, 0.3)",
                                    }}
                                >
                                    <HiOutlineTemplate className="text-2xl" style={{ color: "#FFD54F" }} />
                                </div>
                            </div>
                            <h2>Choose Template</h2>
                            <p>
                                Pick from our collection of modern and fully customizable designs, or get a
                                completely custom design tailored to your brand. Each template is optimized
                                for speed and conversions.
                            </p>
                        </Step>

                        {/* Step 3: Send Content */}
                        <Step>
                            <div className="flex items-center gap-3 mb-4">
                                <div
                                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                                    style={{
                                        background: "rgba(255, 213, 79, 0.1)",
                                        border: "1px solid rgba(255, 213, 79, 0.3)",
                                    }}
                                >
                                    <HiOutlineCloudUpload className="text-2xl" style={{ color: "#FFD54F" }} />
                                </div>
                            </div>
                            <h2>Send Content</h2>
                            <p>
                                Share your photos, text, and branding materials. We handle the rest—from
                                layout optimization to image compression. Your content, our expertise,
                                stunning results.
                            </p>
                        </Step>

                        {/* Step 4: Launch */}
                        <Step>
                            <div className="flex items-center gap-3 mb-4">
                                <div
                                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                                    style={{
                                        background: "rgba(255, 213, 79, 0.1)",
                                        border: "1px solid rgba(255, 213, 79, 0.3)",
                                    }}
                                >
                                    <HiOutlineLightningBolt className="text-2xl" style={{ color: "#FFD54F" }} />
                                </div>
                            </div>
                            <h2>Launch</h2>
                            <p>
                                You go live and congratulations—you belong to the elite! Your website is now
                                live, fast, and ready to convert visitors into customers. Welcome to the
                                modern web.
                            </p>
                        </Step>
                    </Stepper>
                </motion.div>
            </div>
        </section>
    );
}
