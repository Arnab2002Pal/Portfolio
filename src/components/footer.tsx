import React from "react";
import { education, achievements, certifications } from "@/app/utils/data";

const Footer = () => {
    return (
        <footer className="border-t border-line">
            <div className="mx-auto max-w-6xl px-6 md:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-5">
                    <p className="font-display text-xl font-bold tracking-tight text-ink">Arnab Kumar Pal</p>
                    <p className="mt-2 text-sm text-muted max-w-xs">
                        Backend &amp; systems engineer building AI-powered products end-to-end.
                    </p>
                </div>
                <div className="md:col-span-4 md:border-l md:border-line md:pl-8">
                    <p className="font-display text-[11px] tracking-[0.18em] uppercase text-faint">Education</p>
                    <p className="mt-2 text-sm text-ink">{education.degree}</p>
                    <p className="text-xs text-muted">{education.school}</p>
                    <p className="text-xs text-muted">{education.dates}</p>
                </div>
                <div className="md:col-span-3 md:border-l md:border-line md:pl-8">
                    <p className="font-display text-[11px] tracking-[0.18em] uppercase text-faint">Achievements</p>
                    {achievements.map((a) => (
                        <p key={a} className="mt-2 text-xs text-muted">{a}</p>
                    ))}

                    <p className="mt-6 font-display text-[11px] tracking-[0.18em] uppercase text-faint">Certifications</p>
                    {certifications.map((c) => (
                        <a
                            key={c.credentialUrl}
                            href={c.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 block text-xs text-muted hover:text-accent transition-colors"
                        >
                            {c.title} <span className="text-faint">— {c.issuer}, {c.date}</span>
                        </a>
                    ))}
                </div>
            </div>
            <div className="border-t border-line">
                <div className="mx-auto max-w-6xl px-6 md:px-10 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-faint">
                    <span>© {new Date().getFullYear()} Arnab Kumar Pal. All rights reserved.</span>
                    <span>Built with Next.js · Fueled by coffee</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
