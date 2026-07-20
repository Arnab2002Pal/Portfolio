import image1 from "../../../public/assets/KuberSS.png"
import image2 from "../../../public/assets/AutoReviewer.png"
import image3 from "../../../public/assets/Vercel.png"
import image4 from "../../../public/assets/Job_Import.png"
import type { StaticImageData } from "next/image"

export type Bullet = { text: string; metric?: string };

export type ExperienceEntry = {
    role: string;
    company: string;
    location: string;
    dates: string;
    current?: boolean;
    bullets: Bullet[];
};

export const experience: ExperienceEntry[] = [
    {
        role: "Full Stack Developer",
        company: "Bot2Do Technologies",
        location: "Remote",
        dates: "Mar 2025 – Present",
        current: true,
        bullets: [
            { text: "Owned a multi-tenant auth service end-to-end with FusionAuth", metric: "zero-touch tenant onboarding" },
            { text: "Indexed MongoDB for high-concurrency modules", metric: "API 10s → 800ms (−92%)" },
            { text: "Built a self-expiring consultation-request engine — in-memory timer registry with MongoDB-backed crash recovery", metric: "zero missed reroutes, even on restart" },
            { text: "Consolidated auth middleware into one Passport JWT strategy across 50+ endpoints", metric: "−70% redundant auth logic" },
            { text: "Eliminated NestJS circular dependencies via forwardRef", metric: "−15% module load time" },
            { text: "Owned client relationships directly — gathered requirements and shipped them as production features", metric: "solo requirement-to-production" },
            { text: "Mentored interns and collaborated across PM, design, and QA teams", metric: "cross-functional delivery" },
        ],
    },
    {
        role: "Associate Software Engineer",
        company: "Azilen Technologies",
        location: "Gujarat, India · Intern → Full-time",
        dates: "Jul 2024 – Dec 2024",
        bullets: [
            { text: "Built a resilient chat engine using Elixir/OTP supervision trees", metric: "+25% delivery reliability" },
            { text: "Migrated 10+ legacy systems into a centralized SaaS architecture via custom ETL pipelines", metric: "100% data integrity" },
            { text: "Authored 21+ RESTful APIs using Test-Driven Development", metric: "−30% production bugs" },
        ],
    },
    {
        role: "Software Engineer Intern",
        company: "Azilen Technologies",
        location: "Gujarat, India",
        dates: "Jan 2024 – Jun 2024",
        bullets: [
            { text: "Integrated Phoenix LiveView and WebSockets for real-time tracking", metric: "−40% update latency" },
            { text: "Rewrote N+1 PostgreSQL queries with indexed joins", metric: "+20% UI speed" },
        ],
    },
];

export type ProjectEntry = {
    title: string;
    subtitle: string;
    summary: string;
    stack: string[];
    metrics: string[];
    links: { github?: string; website?: string; notion?: string };
    flagship?: boolean;
    image?: StaticImageData;
};

export const projects: ProjectEntry[] = [
    {
        title: "B2B SaaS — Conversational AI & Booking Engine",
        subtitle: "Webhook-driven conversational platform · Active pilot",
        summary: "Solo-architected a webhook-driven conversational platform for the service-industry vertical: QR-based token validation with Redis-backed sessions, and a 10-stage AI classification pipeline for multilingual voice intake.",
        stack: ["NestJS 10", "TypeScript", "AWS ECS Fargate", "Redis", "Claude API", "Whisper"],
        metrics: ["Sub-200ms webhook response", "$0.015 AI cost / session", "100+ languages voice intake", "Infra cost 7× cheaper (Cloudflare Tunnel)"],
        links: { github: "https://github.com/Arnab2002Pal" },
        flagship: true,
    },
    {
        title: "Scalable Job Importer",
        subtitle: "Distributed task queue",
        summary: "Architected a distributed task queue with a 50-worker concurrency limit to process high-volume daily job records asynchronously.",
        stack: ["Node.js", "Redis", "BullMQ", "Docker"],
        metrics: ["DB write contention −60%", "Eliminated peak-load timeouts"],
        links: { github: "https://github.com/Arnab2002Pal" },
        image: image4,
    },
    {
        title: "AI-Finance Management App",
        subtitle: "Financial SaaS · Live demo",
        summary: "An AI-powered financial management app delivering personalized budgeting and investment insights using LLM-driven trend analysis.",
        stack: ["Next.js", "OpenAI API", "Prisma", "PostgreSQL"],
        metrics: ["Time-to-insight: 2h → <5 min", "Deployment cadence +50% (Docker CI/CD)"],
        links: {
            github: "https://github.com/Arnab2002Pal/ai-finance",
            website: "https://finance.arnab-personal.tech/",
            notion: "https://www.notion.so/AI-Finance-Tracker-Web-Application-a16dae2af62b457f9d8d615902a1b07c",
        },
        image: image1,
    },
    {
        title: "Vercel-Clone",
        subtitle: "Microservices deployment platform",
        summary: "Orchestrated a microservices architecture — upload service, build worker, deploy orchestrator — for fast static-site deployment.",
        stack: ["Node.js", "Redis", "AWS S3", "Microservices"],
        metrics: ["Upload speed +90% (S3 parallel uploads)", "Build-to-deploy time −40%"],
        links: {
            github: "https://github.com/Arnab2002Pal/vercel-clone",
            notion: "https://www.notion.so/Vercel-Clone-15e91fcbd83580318248daa127b03ebb?pvs=4",
        },
        image: image3,
    },
    {
        title: "GitHub Auto-Reviewer Bot",
        subtitle: "DevOps automation · Live demo",
        summary: "An AI-driven GitHub PR review tool automating bug detection and performance flags via webhooks and background processing.",
        stack: ["TypeScript", "Gemini AI", "Node.js", "BullMQ"],
        metrics: ["Manual review time −40%", "95% precision on security flags"],
        links: {
            github: "https://github.com/Arnab2002Pal/Code_Review",
            website: "https://auto-reviewer.arnab-personal.tech/",
            notion: "https://www.notion.so/Code-Reviewer-15791fcbd835800886a7d25c2071eed4?pvs=4",
        },
        image: image2,
    },
];

export type SkillCategory = { label: string; items: string[] };

export const skills: SkillCategory[] = [
    {
        label: "Backend & Systems",
        items: ["Node.js", "NestJS", "Express", "Elixir / Phoenix", "Event-Driven Arch.", "Distributed Systems"],
    },
    {
        label: "AI Engineering",
        items: ["Claude API", "OpenAI", "Gemini", "Whisper (STT)", "LLM Pipelines"],
    },
    {
        label: "Data",
        items: ["PostgreSQL", "MongoDB", "Redis / BullMQ", "Prisma ORM"],
    },
    {
        label: "Cloud & DevOps",
        items: ["AWS (EC2 / S3 / ECS Fargate)", "Docker", "Kubernetes", "GitHub Actions", "Nginx", "Cloudflare"],
    },
    {
        label: "Frontend",
        items: ["React", "Next.js", "Tailwind CSS"],
    },
    {
        label: "Languages",
        items: ["TypeScript", "JavaScript", "Elixir", "Python", "SQL"],
    },
];

export type HeroMetric = { value: number; prefix?: string; suffix?: string; label: string };

export const heroMetrics: HeroMetric[] = [
    { value: 92, suffix: "%", label: "faster API response" },
    { value: 200, prefix: "<", suffix: "ms", label: "webhook response time" },
    { value: 100, suffix: "+", label: "languages via voice AI" },
    { value: 2, suffix: "+", label: "years in production" },
];

export const education = {
    degree: "B.Tech in Computer Engineering",
    school: "Ganpat University — U.V. Patel College of Engineering",
    dates: "Aug 2020 – May 2024",
};

export const achievements = [
    "Hackathon 2022 — Smart Learning Management System (Frontend Developer)",
];

export type Certification = {
    title: string;
    issuer: string;
    date: string;
    credentialUrl: string;
};

export const certifications: Certification[] = [
    {
        title: "Building with the Claude API",
        issuer: "Anthropic Education",
        date: "Jul 2026",
        credentialUrl: "https://verify.skilljar.com/c/p2f46jcdfyii",
    },
];
