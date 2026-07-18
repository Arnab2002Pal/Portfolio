"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, Close } from "./ui/icons";
import Magnetic from "./ui/magnetic";

const links = [
    { label: "About", href: "#about_section" },
    { label: "Skills", href: "#skill_section" },
    { label: "Experience", href: "#experince_section" },
    { label: "Work", href: "#project_section" },
    { label: "Contact", href: "#contact_section" },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <div id="home_section">
            <nav className="fixed top-0 left-0 right-0 z-50 bg-canvas/80 backdrop-blur-md border-b border-line">
                <div className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between">
                    <a href="#home_section" className="font-display font-bold tracking-tight text-ink text-sm">
                        AKP<span className="text-accent">.</span>
                    </a>

                    <ul className="hidden md:flex items-center gap-9 text-sm text-muted">
                        {links.map((l) => (
                            <li key={l.href}>
                                <a href={l.href} className="relative hover:text-ink transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent hover:after:w-full after:transition-all after:duration-300">
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="hidden md:block">
                        <Magnetic>
                            <a
                                href={process.env.NEXT_PUBLIC_RESUME}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-display text-xs font-medium bg-ink text-white px-4 py-2 rounded-full hover:bg-accent transition-colors"
                            >
                                Résumé
                            </a>
                        </Magnetic>
                    </div>

                    <button className="md:hidden text-ink" onClick={() => setOpen(!open)} aria-label="Menu">
                        {open ? <Close size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="md:hidden border-t border-line bg-canvas px-6"
                        >
                            <ul className="flex flex-col">
                                {links.map((l) => (
                                    <li key={l.href} className="border-b border-line last:border-0">
                                        <a
                                            href={l.href}
                                            onClick={() => setOpen(false)}
                                            className="block py-3 text-muted hover:text-ink transition-colors"
                                        >
                                            {l.label}
                                        </a>
                                    </li>
                                ))}
                                <li className="py-4">
                                    <a
                                        href={process.env.NEXT_PUBLIC_RESUME}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setOpen(false)}
                                        className="inline-block font-display text-xs font-medium bg-ink text-white px-4 py-2 rounded-full"
                                    >
                                        Résumé
                                    </a>
                                </li>
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </div>
    );
};

export default Navbar;
