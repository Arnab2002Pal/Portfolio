"use client";
import React, { useEffect, useRef } from "react";

const DotGrid = ({ className = "" }: { className?: string }) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let raf = 0;
        const onMove = (e: MouseEvent) => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const rect = el.getBoundingClientRect();
                el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                el.style.setProperty("--my", `${e.clientY - rect.top}px`);
            });
        };
        window.addEventListener("mousemove", onMove);
        return () => {
            window.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
            {/* ambient base grid — always visible so the effect never disappears */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: "radial-gradient(#d2d2cd 1.2px, transparent 1.2px)",
                    backgroundSize: "24px 24px",
                    opacity: 0.6,
                }}
            />
            {/* reactive spotlight — brightens near the cursor */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: "radial-gradient(#8f8f89 1.2px, transparent 1.2px)",
                    backgroundSize: "24px 24px",
                    WebkitMaskImage:
                        "radial-gradient(280px circle at var(--mx, 50%) var(--my, 20%), #000 0%, transparent 75%)",
                    maskImage:
                        "radial-gradient(280px circle at var(--mx, 50%) var(--my, 20%), #000 0%, transparent 75%)",
                }}
            />
        </div>
    );
};

export default DotGrid;
