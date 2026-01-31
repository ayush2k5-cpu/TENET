"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { HiOutlineTemplate, HiOutlineDeviceMobile, HiOutlineChatAlt2, HiOutlineLightningBolt } from "react-icons/hi";
import Lightning from "@/components/interactive/Lightning";
import InfiniteMenu from "@/components/interactive/InfiniteMenu";

const SERVICE_ITEMS = [
    {
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80", // Web Presence
        link: "#",
        title: "A Web Presence",
        description: "Complete website with customised design and development. Everything you need to get started.",
    },
    {
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80", // Mobile Responsive
        link: "#",
        title: "100% Mobile Responsive",
        description: "Looks perfect on phones, tablets, and desktops. Your customers get a great experience everywhere.",
    },
    {
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80", // Chat Integration
        link: "#",
        title: "Chat Integration",
        description: "Click-to-chat buttons that connect customers directly to your WhatsApp, Instagram or Discord.",
    },
    {
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80", // Fast Delivery
        link: "#",
        title: "Fast Delivery",
        description: "Ready in few weeks, not months. We work efficiently so you can start growing faster.",
    },
];

const INDUSTRY_ITEMS = [
    {
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop",
        link: "#",
        title: "Gym Website",
        description: "Modern fitness center templates with booking integration",
    },
    {
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop",
        link: "#",
        title: "Salon Website",
        description: "Elegant beauty salon designs with appointment scheduling",
    },
    {
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=400&fit=crop",
        link: "#",
        title: "Clinic Website",
        description: "Professional healthcare sites with patient portal",
    },
    {
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop",
        link: "#",
        title: "Restaurant Website",
        description: "Appetizing designs with online menu & reservations",
    },
];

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
            className="relative py-24 lg:py-32 overflow-hidden min-h-screen flex items-center"
        >
            {/* Background Image - High resolution with cover */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: "url('/storm-clouds-bg.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center center",
                    backgroundRepeat: "no-repeat",
                }}
            />

            {/* Lightning Animation Overlay */}
            <div className="absolute inset-0 z-[1]">
                <Lightning
                    hue={45}
                    xOffset={0}
                    speed={2.5}
                    intensity={0.8}
                    size={2}
                />
            </div>

            {/* Subtle dark gradient overlay for text readability */}
            <div
                className="absolute inset-0 z-[2]"
                style={{
                    background: "linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0.5) 100%)",
                }}
            />

            <div className="container-custom relative z-10">
                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl mb-4"
                        style={{
                            fontFamily: "'Clash Display', Impact, sans-serif",
                            color: "#fff",
                            textShadow: "0 4px 30px rgba(0, 0, 0, 0.5)",
                        }}
                    >
                        What You Get with{" "}
                        <span style={{ color: "#FFD54F" }}>TENET</span>
                    </h2>
                    <p
                        className="text-lg max-w-2xl mx-auto"
                        style={{ color: "rgba(255, 255, 255, 0.8)" }}
                    >
                        Everything you need to establish your digital legacy
                    </p>
                </motion.div>

                {/* Services Infinite Menu - Rectangular Portal */}
                <div
                    className="w-full max-w-6xl mx-auto h-[600px] mb-20 relative rounded-3xl overflow-hidden glass-panel border border-[#FFD54F]/30 shadow-[0_0_60px_rgba(255,213,79,0.15)]"
                >
                    <InfiniteMenu items={SERVICE_ITEMS} scale={1} />
                </div>

                {/* Decorative divider */}
                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-16 mb-16 flex items-center justify-center gap-4"
                >
                    <div
                        className="h-px w-24"
                        style={{ background: "linear-gradient(to right, transparent, rgba(255, 213, 79, 0.5))" }}
                    />
                    <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: "#FFD54F" }}
                    />
                    <div
                        className="h-px w-24"
                        style={{ background: "linear-gradient(to left, transparent, rgba(255, 213, 79, 0.5))" }}
                    />
                </motion.div>

                {/* Industry Showcase - InfiniteMenu */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <p
                        className="text-center mb-4 text-lg"
                        style={{ color: "rgba(255, 255, 255, 0.6)" }}
                    >
                        Beautiful designs for every industry
                    </p>

                    {/* Industry Showcase Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {INDUSTRY_ITEMS.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer"
                                style={{
                                    boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                                }}
                            >
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                                </div>

                                {/* Content */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                    <h3
                                        className="text-2xl font-bold mb-2 transform transition-transform duration-300 group-hover:-translate-y-2"
                                        style={{ color: "#fff", fontFamily: "'Clash Display', sans-serif" }}
                                    >
                                        {item.title}
                                    </h3>

                                    <p
                                        className="text-sm leading-relaxed opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                                        style={{ color: "rgba(255, 255, 255, 0.8)" }}
                                    >
                                        {item.description}
                                    </p>
                                </div>

                                {/* Hover Border/Glow */}
                                <div
                                    className="absolute inset-0 border-2 border-transparent transition-colors duration-300 group-hover:border-[#FFD54F]/50 rounded-2xl pointer-events-none"
                                />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
