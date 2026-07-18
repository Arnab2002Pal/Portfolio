"use client";
import React from "react";
import { motion } from "motion/react";
import { Github, Linkedin, ArrowUpRight, XMark } from "./ui/icons";
import NumberTicker from "./ui/number-ticker";
import DotGrid from "./ui/dot-grid";
import Magnetic from "./ui/magnetic";
import { heroMetrics } from "@/app/utils/data";
import { revealLine, staggerContainer, staggerItem } from "@/lib/motion";

const Intro = () => {
    return (
        <header className="relative border-b border-line overflow-hidden">
            <DotGrid />
            <div className="relative mx-auto max-w-6xl px-6 md:px-10 pt-32 md:pt-44 pb-14 md:pb-16">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="font-display text-[11px] tracking-[0.22em] uppercase text-accent flex items-center gap-3"
                >
                    <span className="h-px w-8 bg-accent/50" />
                    Backend &amp; Systems · AI · Full-Stack
                </motion.div>

                <h1 className="mt-6 font-display font-bold text-ink tracking-tighter leading-[0.85] text-[clamp(3rem,13vw,10.5rem)]">
                    <span className="block overflow-hidden">
                        <motion.span variants={revealLine} initial="hidden" animate="visible" className="block">
                            Arnab
                        </motion.span>
                    </span>
                    <span className="block overflow-hidden">
                        <motion.span
                            variants={revealLine}
                            initial="hidden"
                            animate="visible"
                            transition={{ delay: 0.08 }}
                            className="block"
                        >
                            Kumar Pal
                        </motion.span>
                    </span>
                </h1>

                <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.7 }}
                        className="md:col-span-7 text-lg md:text-2xl text-ink-2 leading-snug max-w-2xl"
                    >
                        I design distributed systems and AI-powered backends — multi-tenant SaaS,
                        event-driven architecture, and LLM pipelines, shipped end-to-end.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45, duration: 0.7 }}
                        className="md:col-span-5 md:border-l md:border-line md:pl-10 flex flex-col justify-between gap-6"
                    >
                        <p className="text-sm text-muted leading-relaxed">
                            Currently Full Stack Developer at Bot2Do — sole architect and engineer
                            of a multi-tenant conversational-AI platform.
                        </p>
                        <div className="flex items-center gap-4">
                            <Magnetic>
                                <a
                                    href={process.env.NEXT_PUBLIC_RESUME}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2 font-display text-sm font-medium bg-ink text-white pl-5 pr-4 py-3 rounded-full hover:bg-accent transition-colors duration-300"
                                >
                                    View résumé
                                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            </Magnetic>
                            <div className="flex items-center gap-3 text-muted">
                                <a href={process.env.NEXT_PUBLIC_X} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-ink transition-colors" aria-label="X">
                                    <XMark size={16} />
                                </a>
                                <a href={process.env.NEXT_PUBLIC_GITHUB} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-ink transition-colors" aria-label="GitHub">
                                    <Github size={18} />
                                </a>
                                <a href={process.env.NEXT_PUBLIC_LINKEDIN} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-ink transition-colors" aria-label="LinkedIn">
                                    <Linkedin size={18} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative border-t border-line grid grid-cols-2 md:grid-cols-4"
            >
                {heroMetrics.map((metric) => (
                    <motion.div
                        key={metric.label}
                        variants={staggerItem}
                        className="px-6 md:px-10 py-8 border-line [&:not(:nth-child(2n))]:border-r md:[&:not(:nth-child(4n))]:border-r [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:border-t-0"
                    >
                        <NumberTicker
                            value={metric.value}
                            prefix={metric.prefix}
                            suffix={metric.suffix}
                            className="font-display text-3xl md:text-5xl font-bold text-ink tracking-tight"
                        />
                        <div className="mt-2 text-xs md:text-sm text-muted">{metric.label}</div>
                    </motion.div>
                ))}
            </motion.div>
        </header>
    );
};

export default Intro;
