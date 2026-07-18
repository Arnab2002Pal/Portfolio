"use client";
import React from "react";
import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";

export const Kicker = ({ index, label }: { index: string; label: string }) => (
    <div className="font-display text-[11px] tracking-[0.22em] uppercase text-muted flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span className="h-px w-6 bg-line-strong" />
        <span>{label}</span>
    </div>
);

interface SectionProps {
    id: string;
    index: string;
    label: string;
    title?: string;
    children: React.ReactNode;
}

const Section = ({ id, index, label, title, children }: SectionProps) => {
    return (
        <section id={id} className="border-t border-line">
            <div className="mx-auto max-w-6xl px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-12 py-20 md:py-32">
                <div className="md:col-span-3">
                    <div className="md:sticky md:top-28 flex flex-col gap-5">
                        <Kicker index={index} label={label} />
                        {title && (
                            <h2 className="font-display text-2xl md:text-[2rem] font-bold tracking-tight text-ink leading-[1.05]">
                                {title}
                            </h2>
                        )}
                    </div>
                </div>
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="md:col-span-9"
                >
                    {children}
                </motion.div>
            </div>
        </section>
    );
};

export default Section;
