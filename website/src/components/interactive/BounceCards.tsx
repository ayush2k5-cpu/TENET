"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface BounceCardsProps {
    className?: string;
    cards: {
        icon: React.ReactNode;
        title: string;
        color?: string;
    }[];
    containerWidth?: number;
    containerHeight?: number;
    animationDelay?: number;
    animationStagger?: number;
    easeType?: string;
    transformStyles?: string[];
    enableHover?: boolean;
}

export default function BounceCards({
    className = "",
    cards,
    containerWidth = 900,
    containerHeight = 350,
    animationDelay = 0.5,
    animationStagger = 0.12,
    easeType = "elastic.out(1, 0.5)",
    transformStyles = [],
    enableHover = true,
}: BounceCardsProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const cardElements = container.querySelectorAll(".bounce-card");

        // Initial state - cards are scaled down and invisible
        gsap.set(cardElements, {
            scale: 0,
            opacity: 0,
            y: 150,
        });

        // Animate cards in with bounce effect
        gsap.to(cardElements, {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 1.4,
            ease: easeType,
            stagger: animationStagger,
            delay: animationDelay,
        });
    }, [animationDelay, animationStagger, easeType]);

    // Default transform styles - more spread out
    const defaultTransforms = [
        "rotate(-12deg) translate(-200px, 30px)",
        "rotate(-5deg) translate(-80px, -15px)",
        "rotate(5deg) translate(80px, -15px)",
        "rotate(12deg) translate(200px, 30px)",
    ];

    const transforms = transformStyles.length > 0 ? transformStyles : defaultTransforms;

    return (
        <div
            ref={containerRef}
            className={`relative flex items-center justify-center ${className}`}
            style={{
                width: containerWidth,
                height: containerHeight,
            }}
        >
            {cards.map((card, index) => (
                <div
                    key={index}
                    className="bounce-card absolute cursor-pointer transition-all duration-300"
                    style={{
                        transform: transforms[index % transforms.length],
                        zIndex: cards.length - index,
                    }}
                    onMouseEnter={(e) => {
                        if (enableHover) {
                            gsap.to(e.currentTarget, {
                                scale: 1.15,
                                zIndex: 100,
                                duration: 0.3,
                                ease: "power2.out",
                            });
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (enableHover) {
                            gsap.to(e.currentTarget, {
                                scale: 1,
                                zIndex: cards.length - index,
                                duration: 0.3,
                                ease: "power2.out",
                            });
                        }
                    }}
                >
                    <div
                        className="flex flex-col items-center justify-center rounded-3xl shadow-2xl backdrop-blur-sm"
                        style={{
                            width: "180px",
                            height: "180px",
                            padding: "24px",
                            background: card.color || "rgba(255, 255, 255, 0.98)",
                            border: "2px solid rgba(0, 0, 0, 0.06)",
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
                        }}
                    >
                        <div className="text-5xl mb-4">{card.icon}</div>
                        <span
                            className="text-sm font-bold text-center leading-tight tracking-wide"
                            style={{ color: "#1a1a1a" }}
                        >
                            {card.title}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}
