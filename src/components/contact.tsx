"use client";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight } from "./ui/icons";

const ContactForm = () => {
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const serviceId = process.env.NEXT_PUBLIC_EMAIL_SERVICE_ID as string;
        const templateId = process.env.NEXT_PUBLIC_EMAIL_TEMPLATE_ID as string;
        const publicKey = process.env.NEXT_PUBLIC_EMAIL_PUBLIC_KEY as string;
        try {
            await emailjs.send(serviceId, templateId, formData, publicKey);
            setFormData({ name: "", email: "", subject: "", message: "" });
            setSent(true);
        } catch (error) {
            console.error("Error sending email:", error);
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full bg-transparent border-b border-line py-3 text-ink placeholder:text-faint focus:outline-none focus:border-ink transition-colors";

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col gap-6">
                <p className="font-display text-3xl md:text-5xl font-bold tracking-tight text-ink leading-[1.02]">
                    Let&apos;s build something.
                </p>
                <a
                    href="mailto:arnabpal2002@gmail.com"
                    className="group inline-flex items-center gap-2 text-lg text-ink-2 hover:text-accent transition-colors w-fit"
                >
                    arnabpal2002@gmail.com
                    <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <div className="flex gap-6 text-sm text-muted">
                    <a href={process.env.NEXT_PUBLIC_GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">GitHub</a>
                    <a href={process.env.NEXT_PUBLIC_LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">LinkedIn</a>
                    <a href={process.env.NEXT_PUBLIC_X} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">X</a>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required className={inputClass} />
                    <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className={inputClass} />
                </div>
                <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} required className={inputClass} />
                <textarea name="message" rows={4} placeholder="Message" value={formData.message} onChange={handleChange} required className={`${inputClass} resize-none`} />
                <button
                    type="submit"
                    disabled={loading}
                    className="group self-start inline-flex items-center gap-2 font-display text-sm font-medium bg-ink text-white pl-6 pr-5 py-3 rounded-full hover:bg-accent transition-colors duration-300 disabled:opacity-60 mt-2"
                >
                    {loading ? "Sending…" : sent ? "Sent — thank you" : "Send message"}
                    {!loading && !sent && <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                </button>
            </form>
        </div>
    );
};

export default ContactForm;
