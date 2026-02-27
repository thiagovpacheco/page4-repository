import React from 'react';
import { motion } from 'motion/react';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const footerLinks = [
    {
        title: "Product",
        links: ["Features", "Integrations", "Pricing", "Changelog"],
    },
    {
        title: "Company",
        links: ["About Us", "Careers", "Blog", "Contact"],
    },
    {
        title: "Legal",
        links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    },
];

const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
];

export function Footer() {
    return (
        <footer className="w-full bg-black text-white pt-20 pb-10 px-6 border-t border-white/10 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/[0.03] rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">

                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex items-center gap-3 text-2xl font-bold tracking-tight mb-6"
                        >
                            <div className="w-6 h-6 bg-white rounded-sm rotate-45 flex items-center justify-center">
                                <div className="w-3 h-3 bg-black rounded-sm"></div>
                            </div>
                            <span>aigen.</span>
                        </motion.div>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-gray-400 text-sm md:text-base max-w-sm mb-8 leading-relaxed"
                        >
                            Elevating digital experiences directly into the future. Aigen blends unmatched design with powerful artificial intelligence for visionary brands.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex items-center gap-4"
                        >
                            {socialLinks.map((social, idx) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={idx}
                                        href={social.href}
                                        aria-label={social.label}
                                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                                    >
                                        <Icon className="w-4 h-4" />
                                    </a>
                                )
                            })}
                        </motion.div>
                    </div>

                    {/* Links Columns */}
                    {footerLinks.map((group, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 * (idx + 2) }}
                            className="flex flex-col gap-4"
                        >
                            <h4 className="text-white font-medium mb-3">{group.title}</h4>
                            <ul className="flex flex-col gap-3">
                                {group.links.map((link, linkIdx) => (
                                    <li key={linkIdx}>
                                        <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors relative inline-block group">
                                            {link}
                                            <span className="absolute left-0 -bottom-0.5 w-0 h-[1px] bg-white transition-all group-hover:w-full"></span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
                >
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} Aigen Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
