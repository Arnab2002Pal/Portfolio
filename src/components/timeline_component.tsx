"use client";
import React from "react";
import { motion } from "motion/react";
import { experience } from "@/app/utils/data";
import { staggerContainer, staggerItem } from "@/lib/motion";

const TimeLine = () => {
    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="flex flex-col"
        >
            {experience.map((role) => (
                <motion.article
                    key={role.role + role.dates}
                    variants={staggerItem}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-line first:border-t"
                >
                    <div className="md:col-span-4">
                        <div className="flex items-center gap-2">
                            <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight text-ink">
                                {role.role}
                            </h3>
                            {role.current && (
                                <span className="font-display text-[10px] tracking-[0.14em] uppercase text-accent bg-accent-soft px-2 py-0.5 rounded-full">
                                    Current
                                </span>
                            )}
                        </div>
                        <p className="mt-1 text-sm text-ink-2">{role.company}</p>
                        <p className="mt-0.5 text-xs text-faint">{role.location}</p>
                        <p className="mt-2 font-display text-xs tracking-[0.1em] uppercase text-muted">{role.dates}</p>
                    </div>

                    <ul className="md:col-span-8 flex flex-col gap-3">
                        {role.bullets.map((bullet, i) => (
                            <li key={i} className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-x-6 gap-y-1">
                                <span className="text-sm md:text-[15px] text-ink-2 leading-relaxed">{bullet.text}</span>
                                {bullet.metric && (
                                    <span className="shrink-0 font-display text-[11px] font-medium text-ink bg-canvas border border-line-strong rounded-full px-2.5 py-1 whitespace-nowrap">
                                        {bullet.metric}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </motion.article>
            ))}
        </motion.div>
    );
};

export default TimeLine;
