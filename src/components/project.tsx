"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Github, ArrowUpRight, FileText } from "./ui/icons";
import { projects, ProjectEntry } from "@/app/utils/data";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/lib/motion";
import DotGrid from "./ui/dot-grid";

const ProjectCard = ({ project, featured = false }: { project: ProjectEntry; featured?: boolean }) => {
    return (
        <motion.article
            variants={staggerItem}
            className={cn(
                "group relative flex flex-col border border-line rounded-2xl overflow-hidden bg-paper hover:border-ink transition-colors duration-300",
                featured ? "md:col-span-4 md:row-span-2" : "md:col-span-4"
            )}
        >
            {project.image ? (
                <div className={cn("w-full overflow-hidden border-b border-line", featured ? "aspect-[16/10]" : "aspect-[16/9]")}>
                    <Image
                        src={project.image}
                        alt={project.title}
                        sizes="(max-width: 768px) 100vw, 450px"
                        placeholder="blur"
                        className="w-full h-full object-cover grayscale contrast-[1.05] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
                    />
                </div>
            ) : (
                <div className={cn("relative w-full flex items-end p-5 border-b border-line bg-canvas overflow-hidden", featured ? "aspect-[16/10]" : "aspect-[16/9]")}>
                    <DotGrid />
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
                        className="absolute top-0 left-0 right-0 h-px bg-accent/40 origin-left"
                    />
                    <span className="relative font-display text-xs tracking-[0.14em] uppercase text-muted group-hover:text-accent transition-colors duration-300">
                        {featured ? "// architecture" : "// system"}
                    </span>
                </div>
            )}

            <div className="flex flex-col gap-3 p-5 md:p-6 flex-1">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight text-ink">{project.title}</h3>
                        <p className="mt-1 text-xs text-muted">{project.subtitle}</p>
                    </div>
                    {project.links.website ? (
                        <a href={project.links.website} target="_blank" rel="noopener noreferrer" className="shrink-0 text-muted hover:text-accent transition-colors" aria-label="Live site">
                            <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    ) : null}
                </div>

                <p className="text-sm text-ink-2 leading-relaxed">{project.summary}</p>

                <ul className="flex flex-col gap-1.5 mt-1">
                    {project.metrics.map((m) => (
                        <li key={m} className="flex items-center gap-2 text-[13px] text-ink-2">
                            <span className="h-1 w-1 rounded-full bg-accent shrink-0" />
                            {m}
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
                    {project.stack.map((tech) => (
                        <span key={tech} className="font-display text-[11px] text-muted border border-line rounded-md px-2 py-0.5">
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-4 pt-2 border-t border-line mt-1">
                    {project.links.github && (
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors pt-3">
                            <Github size={14} /> Code
                        </a>
                    )}
                    {project.links.notion && (
                        <a href={project.links.notion} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors pt-3">
                            <FileText size={14} /> Notes
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
};

const Project = () => {
    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-1 md:grid-cols-8 auto-rows-auto gap-5"
        >
            {projects.map((project, i) => (
                <ProjectCard key={project.title} project={project} featured={i === 0} />
            ))}
        </motion.div>
    );
};

export default Project;
