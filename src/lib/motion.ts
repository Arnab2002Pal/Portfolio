import type { Variants } from "motion/react";

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] } },
};

export const staggerContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export const staggerItem: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.19, 1, 0.22, 1] } },
};

export const revealLine: Variants = {
    hidden: { opacity: 0, y: "110%" },
    visible: { opacity: 1, y: "0%", transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] } },
};
