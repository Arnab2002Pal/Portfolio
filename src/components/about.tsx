"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { staggerContainer, staggerItem } from "@/lib/motion";
import portrait from "../../public/assets/profile2.jpeg";

const facts = [
    { label: "Role", value: "Full Stack Developer, Bot2Do" },
    { label: "Based in", value: "Kolkata, India · Remote" },
    { label: "Focus", value: "Distributed Systems · AI · SaaS" },
    { label: "Experience", value: "2+ years in production" },
];

const About = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
                <p className="font-display text-2xl md:text-4xl font-medium text-ink leading-[1.15] tracking-tight text-balance">
                    I take end-to-end ownership of the systems I build — from database schema
                    and API architecture through <span className="text-accent">CI/CD</span> and cloud infrastructure.
                </p>
                <p className="mt-8 text-base md:text-lg text-ink-2 leading-relaxed max-w-2xl">
                    A full-stack engineer with 2+ years of production experience across
                    high-concurrency NestJS and Elixir/OTP environments. I specialise in
                    event-driven architecture, LLM integration, and scalable backend engineering —
                    and I&apos;m currently driving independent full-stack product development as
                    sole architect and engineer.
                </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-line lg:pl-8 flex flex-col gap-6">
                <div className="relative aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-lg border border-line group">
                    <Image
                        src={portrait}
                        alt="Arnab Kumar Pal"
                        fill
                        sizes="220px"
                        className="object-cover grayscale contrast-[1.05] group-hover:grayscale-0 transition-all duration-500"
                    />
                </div>

                <motion.dl
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex flex-col divide-y divide-line"
                >
                    {facts.map((f) => (
                        <motion.div key={f.label} variants={staggerItem} className="py-4 first:pt-0">
                            <dt className="font-display text-[11px] tracking-[0.18em] uppercase text-faint">{f.label}</dt>
                            <dd className="mt-1 text-sm text-ink">{f.value}</dd>
                        </motion.div>
                    ))}
                </motion.dl>
            </div>
        </div>
    );
};

export default About;
