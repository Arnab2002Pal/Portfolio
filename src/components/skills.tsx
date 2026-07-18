"use client";
import React from "react";
import { motion } from "motion/react";
import { skills } from "@/app/utils/data";
import { staggerContainer, staggerItem } from "@/lib/motion";

const spans = [
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-2",
    "md:col-span-4",
    "md:col-span-3",
    "md:col-span-3",
];

const Skills = () => {
    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-6 gap-px bg-line border border-line rounded-2xl overflow-hidden"
        >
            {skills.map((category, i) => (
                <motion.div
                    key={category.label}
                    variants={staggerItem}
                    className={`bg-canvas p-6 md:p-7 ${spans[i % spans.length]} group hover:bg-paper transition-colors duration-300`}
                >
                    <div className="flex items-baseline gap-2">
                        <span className="font-display text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="font-display text-sm font-semibold tracking-tight text-ink uppercase tracking-[0.08em]">
                            {category.label}
                        </h3>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                        {category.items.map((item) => (
                            <li key={item} className="text-sm text-ink-2 group-hover:text-ink transition-colors">
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            ))}
        </motion.div>
    );
};

export default Skills;
