"use client";

import { useEffect, useRef, useState } from "react";

interface LightningProps {
    hue?: number;
    xOffset?: number;
    speed?: number;
    intensity?: number;
    size?: number;
}

export default function Lightning({
    hue = 45,
    xOffset = 0,
    speed = 1,
    intensity = 1,
    size = 1,
}: LightningProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    // Handle resize
    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                setDimensions({
                    width: containerRef.current.offsetWidth,
                    height: containerRef.current.offsetHeight,
                });
            }
        };

        updateDimensions();
        window.addEventListener("resize", updateDimensions);
        return () => window.removeEventListener("resize", updateDimensions);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || dimensions.width === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Set canvas size with device pixel ratio for sharpness
        const dpr = window.devicePixelRatio || 1;
        canvas.width = dimensions.width * dpr;
        canvas.height = dimensions.height * dpr;
        ctx.scale(dpr, dpr);

        let animationId: number;

        interface Bolt {
            segments: { x: number; y: number }[];
            alpha: number;
            width: number;
            branches: { segments: { x: number; y: number }[]; alpha: number }[];
        }

        const bolts: Bolt[] = [];

        // Create a lightning bolt path
        const createBoltPath = (
            x1: number,
            y1: number,
            x2: number,
            y2: number,
            displace: number
        ): { x: number; y: number }[] => {
            if (displace < 5) {
                return [{ x: x1, y: y1 }, { x: x2, y: y2 }];
            }

            const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
            const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displace * 0.3;

            const left = createBoltPath(x1, y1, midX, midY, displace / 2);
            const right = createBoltPath(midX, midY, x2, y2, displace / 2);

            return [...left.slice(0, -1), ...right];
        };

        const spawnBolt = () => {
            const w = dimensions.width;
            const h = dimensions.height;
            const centerX = w * 0.5 + xOffset * w * 0.3;

            const startX = centerX + (Math.random() - 0.5) * w * 0.3;
            const startY = 0;
            const endX = centerX + (Math.random() - 0.5) * w * 0.4;
            const endY = h;

            const segments = createBoltPath(startX, startY, endX, endY, 150 * size);

            const branches: { segments: { x: number; y: number }[]; alpha: number }[] = [];

            // Add 1-3 branches
            const numBranches = Math.floor(Math.random() * 3) + 1;
            for (let i = 0; i < numBranches; i++) {
                const idx = Math.floor(Math.random() * (segments.length - 2)) + 1;
                const p = segments[idx];
                const branchEnd = {
                    x: p.x + (Math.random() - 0.5) * 200 * size,
                    y: p.y + Math.random() * 150 * size + 50,
                };
                branches.push({
                    segments: createBoltPath(p.x, p.y, branchEnd.x, branchEnd.y, 50 * size),
                    alpha: 0.7,
                });
            }

            bolts.push({
                segments,
                alpha: 1,
                width: 3 * size,
                branches,
            });
        };

        const drawBolt = (
            segments: { x: number; y: number }[],
            alpha: number,
            width: number
        ) => {
            if (segments.length < 2) return;

            // Outer glow
            ctx.beginPath();
            ctx.moveTo(segments[0].x, segments[0].y);
            for (let i = 1; i < segments.length; i++) {
                ctx.lineTo(segments[i].x, segments[i].y);
            }
            ctx.strokeStyle = `hsla(${hue}, 100%, 60%, ${alpha * 0.3 * intensity})`;
            ctx.lineWidth = width * 4;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.stroke();

            // Middle glow
            ctx.beginPath();
            ctx.moveTo(segments[0].x, segments[0].y);
            for (let i = 1; i < segments.length; i++) {
                ctx.lineTo(segments[i].x, segments[i].y);
            }
            ctx.strokeStyle = `hsla(${hue}, 100%, 70%, ${alpha * 0.6 * intensity})`;
            ctx.lineWidth = width * 2;
            ctx.stroke();

            // Core
            ctx.beginPath();
            ctx.moveTo(segments[0].x, segments[0].y);
            for (let i = 1; i < segments.length; i++) {
                ctx.lineTo(segments[i].x, segments[i].y);
            }
            ctx.strokeStyle = `hsla(${hue}, 80%, 90%, ${alpha * intensity})`;
            ctx.lineWidth = width;
            ctx.stroke();
        };

        const animate = () => {
            ctx.clearRect(0, 0, dimensions.width, dimensions.height);

            // Random chance to spawn a new bolt
            if (Math.random() < 0.015 * speed) {
                spawnBolt();
            }

            // Update and draw all bolts
            for (let i = bolts.length - 1; i >= 0; i--) {
                const bolt = bolts[i];

                // Draw main bolt
                drawBolt(bolt.segments, bolt.alpha, bolt.width);

                // Draw branches
                for (const branch of bolt.branches) {
                    drawBolt(branch.segments, bolt.alpha * branch.alpha, bolt.width * 0.6);
                }

                // Fade out
                bolt.alpha -= 0.03 * speed;

                if (bolt.alpha <= 0) {
                    bolts.splice(i, 1);
                }
            }

            animationId = requestAnimationFrame(animate);
        };

        // Start with one bolt immediately
        spawnBolt();
        animate();

        return () => {
            cancelAnimationFrame(animationId);
        };
    }, [dimensions, hue, xOffset, speed, intensity, size]);

    return (
        <div ref={containerRef} className="absolute inset-0 w-full h-full">
            <canvas
                ref={canvasRef}
                className="w-full h-full"
                style={{
                    display: "block",
                    mixBlendMode: "screen",
                }}
            />
        </div>
    );
}
