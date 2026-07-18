import React from "react";

type IconProps = { size?: number; className?: string };

const base = (size: number, className?: string) => ({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true as const,
});

export const XMark = ({ size = 18, className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

export const Github = ({ size = 18, className }: IconProps) => (
    <svg {...base(size, className)}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
);

export const Linkedin = ({ size = 18, className }: IconProps) => (
    <svg {...base(size, className)}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

export const ArrowUpRight = ({ size = 18, className }: IconProps) => (
    <svg {...base(size, className)}>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
    </svg>
);

export const FileText = ({ size = 18, className }: IconProps) => (
    <svg {...base(size, className)}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
);

export const Menu = ({ size = 22, className }: IconProps) => (
    <svg {...base(size, className)}>
        <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

export const Close = ({ size = 22, className }: IconProps) => (
    <svg {...base(size, className)}>
        <path d="M18 6 6 18M6 6l12 12" />
    </svg>
);
