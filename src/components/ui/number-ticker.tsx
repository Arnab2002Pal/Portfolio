"use client";
import React, { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "motion/react";

interface NumberTickerProps {
    value: number;
    prefix?: string;
    suffix?: string;
    className?: string;
}

const NumberTicker = ({ value, prefix = "", suffix = "", className }: NumberTickerProps) => {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { damping: 30, stiffness: 100 });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, motionValue, value]);

    useEffect(() => {
        const unsubscribe = springValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = `${prefix}${Math.round(latest)}${suffix}`;
            }
        });
        return () => unsubscribe();
    }, [springValue, prefix, suffix]);

    return (
        <motion.span ref={ref} className={className}>
            {prefix}0{suffix}
        </motion.span>
    );
};

export default NumberTicker;
