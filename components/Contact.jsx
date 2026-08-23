'use client';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { socialLinks } from '@/lib/data.js';
import Image from 'next/image';
import toast from 'react-hot-toast';

const Contact = () => {
    const [sendingMessage, setSendingMessage] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSendingMessage(true);
        try {
            const messageReq = async () => {
                const res = await fetch("/api/message", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                });
                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.message || "Something went wrong while sending the message.");
                }
                return res.json();
            }

            toast.promise(messageReq(), {
                loading: "Sending message...",
                success: (data) => {
                    setFormData({ name: '', email: '', message: '', });
                    setIsSubmitted(true);
                    setSendingMessage(false);
                    setTimeout(() => {
                        setIsSubmitted(false);
                    }, 3000);
                    return data.message
                },
                error: (err) => {
                    setSendingMessage(false);
                    return err.message;
                }
            })

        } catch (error) {
            toast.error(error.message);
            setSendingMessage(false);
        }
    };

    return (
        <section id="contact" className="px-6 py-20 md:py-28 border-b border-border">
            <div className="max-w-content mx-auto">

                <div className="max-md:text-center \mb-14">
                    <p className="section-eyebrow mb-3">~/contact</p>
                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-ink max-md:text-center md:max-w-2xl">
                        Let<span className="font-body">&apos;</span>s Work Together
                    </h2>
                    <p className="mb-5 mt-2 sm:text-lg leading-relaxed max-md:text-center md:max-w-5xl text-muted">
                        Whether you&apos;re looking for a full-stack developer for a project, exploring
                        internship opportunities, or need freelance development work, I&apos;d love to hear
                        from you.
                    </p>
                    <p className="mb-5 mt-2 sm:text-lg leading-relaxed max-md:text-center md:max-w-5xl text-muted">
                        Send me a message I&apos;m active on multiple platforms. Feel free to reach out through any of these
                        channels.
                    </p>
                </div>

                <div className="mt-14 grid md:grid-cols-2 gap-12 px-2 md:px-6">
                    {/* Contact Form */}
                    <div className="space-y-6">

                        <form onSubmit={handleSubmit} className="space-y-4 flex flex-col items-end">
                            <div className="w-full">
                                <label className="block text-sm font-semibold mb-1">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 rounded-md border border-border focus:border-border-high focus:outline-none"
                                    placeholder="Your name"
                                />
                            </div>

                            <div className="w-full">
                                <label className="block text-sm font-semibold mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 rounded-md border border-border focus:border-border-high focus:outline-none"
                                    placeholder="Your email@example.com"
                                />
                            </div>

                            <div className="w-full">
                                <label className="block text-sm font-semibold mb-1">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="w-full px-3 py-2 rounded-md border border-border focus:border-border-high focus:outline-none resize-none"
                                    placeholder="Tell me more about your project..."
                                ></textarea>
                            </div>

                            {isSubmitted ? (
                                <button className="px-3 py-2 flex gap-x-2.5 rounded-md bg-green-700 cursor-not-allowed">
                                    <Image src="/icons/check-mark.png" alt="check-mark" width={24} height={24} className="w-6 h-6" />
                                    Succeeded
                                </button>
                            ) : (
                                sendingMessage ? (
                                    <button type="submit" disabled={sendingMessage} className="px-8.5 py-2 rounded-md bg-accent-dim/70 hover:bg-accent-dim disabled:cursor-wait disabled:opacity-50 transition-color duration-200 cursor-pointer" >
                                        Sending...
                                    </button>
                                ) : (
                                    <button type="submit" disabled={sendingMessage} className="px-4 py-2 rounded-md bg-accent-dim/70 hover:bg-accent-dim disabled:cursor-wait disabled:opacity-50 transition-color duration-200 cursor-pointer" >
                                        Send Message
                                    </button>
                                )
                            )}
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div>

                        <div className="space-y-3.5 mt-5">
                            {socialLinks.map((link) => {
                                return (
                                    <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 px-4 py-3 bg-blue-900/10 group border border-border/50 hover:border-border-high hover:scale-101 rounded-md transition-all duration-200"                                        >
                                        <Image src={link.icon} alt={link.label} width={24} height={24} className="w-6 h-6 text-slate-400" />
                                        <span className="text-muted font-semibold group-hover:text-accent-dim transition-colors">
                                            {link.label}
                                        </span>
                                        <ExternalLink className="w-4 h-4 ml-auto text-muted group-hover:text-accent-dim transition-colors" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>
                {/* Quick Info */}
                <div className="flex items-center justify-around mt-5 py-4 border-t border-border">
                    <div className="flex items-center gap-1 sm:gap-2 md:gap-4 bg-surface px-1 md:px-2 py-1 rounded-md border border-gray-500 select-none hover:bg-surface2 hover:-translate-y-1 transition-all duration-200">
                        <Image src="/icons/Availability.png" width={28} height={28} alt="Availability_Icon" className="w-7 h-7 object-cover" />
                        <div>
                            <p className="text-sm md:text-base text-white font-semibold">Availability</p>
                            <p className="text-slate-400 text-sm">Remote Work</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2 md:gap-4 bg-surface px-1 md:px-2 py-1 rounded-md border border-gray-500 select-none hover:bg-surface2 hover:-translate-y-1 transition-all duration-200">
                        <Image src="/icons/Response_Time.png" width={32} height={32} alt="Response_Time_Icon" className="w-7 h-7 object-cover" />
                        <div>
                            <p className="text-sm md:text-base text-white font-semibold">Response Time</p>
                            <p className="text-slate-400 text-sm ">24/7 Support</p>
                        </div>
                    </div>
                </div>
            </div>

        </section >
    );
}

export default Contact;