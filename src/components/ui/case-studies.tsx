import React, { useEffect, useState } from "react";
import { Monitor, LayoutDashboard, Users } from "lucide-react";
import CountUp from "react-countup";
import { motion } from "motion/react";

/** Hook: respects user's motion preferences */
function usePrefersReducedMotion() {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        if (typeof window === "undefined" || !("matchMedia" in window)) return;
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
        setReduced(mq.matches);
        mq.addEventListener?.("change", onChange);
        return () => mq.removeEventListener?.("change", onChange);
    }, []);
    return reduced;
}

/** Utility: parse a metric like "98%", "3.8x", "$1,200+", "1.5M", "€23.4k" */
function parseMetricValue(raw: string) {
    const value = (raw ?? "").toString().trim();
    const m = value.match(
        /^([^\d\-+]*?)\s*([\-+]?\d{1,3}(?:,\d{3})*(?:\.\d+)?)\s*([^\d\s]*)$/
    );
    if (!m) {
        return { prefix: "", end: 0, suffix: value, decimals: 0 };
    }
    const [, prefix, num, suffix] = m;
    const normalized = num.replace(/,/g, "");
    const end = parseFloat(normalized);
    const decimals = (normalized.split(".")[1]?.length ?? 0);
    return {
        prefix: prefix ?? "",
        end: isNaN(end) ? 0 : end,
        suffix: suffix ?? "",
        decimals,
    };
}

/** Small component: one animated metric */
function MetricStat({ value, label, sub, duration = 1.6 }: { value: string; label: string; sub?: string; duration?: number; key?: React.Key }) {
    const reduceMotion = usePrefersReducedMotion();
    const { prefix, end, suffix, decimals } = parseMetricValue(value);

    return (
        <div className="flex flex-col gap-2 text-left p-6 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-3xl font-bold text-black sm:text-4xl tracking-tight" aria-label={`${label} ${value}`}>
                {prefix}
                {reduceMotion ? (
                    <span>
                        {end.toLocaleString(undefined, {
                            minimumFractionDigits: decimals,
                            maximumFractionDigits: decimals,
                        })}
                    </span>
                ) : (
                    <CountUp
                        end={end}
                        decimals={decimals}
                        duration={duration}
                        separator=","
                        enableScrollSpy
                        scrollSpyOnce
                    />
                )}
                {suffix}
            </p>
            <p className="font-semibold text-gray-900 text-left">
                {label}
            </p>
            {sub ? (
                <p className="text-gray-500 text-sm text-left">{sub}</p>
            ) : null}
        </div>
    );
}

export default function Casestudies() {
    const caseStudies = [
        {
            id: 1,
            quote: "With Aigen, our design workflow is finally in sync. Ideas turn into assets seamlessly, and we ship new features 40% faster without compromising aesthetic quality.",
            name: "Sarah Chen",
            role: "Lead Product Designer",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
            icon: Monitor,
            title: "Design Intelligence",
            metrics: [
                { value: "40%", label: "Faster Delivery", sub: "Asset shipping speed" },
                { value: "95%", label: "Client Satisfaction", sub: "Based on internal survey" },
            ],
        },
        {
            id: 2,
            quote: "Aigen gave us a unified overview experience. Our ops team reduced time spent on context switching and improved clarity across all digital projects.",
            name: "Marcus Reynolds",
            role: "Operations Director",
            image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=600&auto=format&fit=crop",
            icon: LayoutDashboard,
            title: "Operational Clarity",
            metrics: [
                { value: "3.5x", label: "Efficiency Gain", sub: "Across automated workflows" },
                { value: "70%", label: "Reduced Errors", sub: "In data reporting" },
            ],
        },
        {
            id: 3,
            quote: "The autonomous features in Aigen changed the way our marketing operates. Everything is more targeted, and engagement scaling is perfectly seamless.",
            name: "Elena Rodriguez",
            role: "Head of Growth",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop",
            icon: Users,
            title: "Growth Automation",
            metrics: [
                { value: "2x", label: "Audience Reach", sub: "For new campaigns" },
                { value: "88%", label: "Engagement Boost", sub: "Active user base" },
            ],
        },
    ];

    return (
        <section id="case-studies" className="py-24 md:py-32 bg-white text-black" aria-labelledby="case-studies-heading">
            <div className="container mx-auto px-6 max-w-[1400px]">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col gap-4 text-center max-w-2xl mx-auto"
                >
                    <h2 id="case-studies-heading" className="text-4xl font-bold md:text-5xl lg:text-6xl text-black tracking-tight">
                        Real results with Aigen
                    </h2>
                    <p className="text-gray-500 text-lg md:text-xl">
                        From design systems to operations—Aigen powers teams with speed, clarity, and consistency.
                    </p>
                </motion.div>

                {/* Cases */}
                <div className="mt-20 flex flex-col gap-20 lg:gap-32">
                    {caseStudies.map((study, idx) => {
                        const reversed = idx % 2 === 1;
                        return (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8 }}
                                key={study.id}
                                className="grid gap-12 lg:grid-cols-3 xl:gap-24 items-center border-b border-gray-100 pb-20 last:border-0 last:pb-0"
                            >
                                {/* Left: Image + Quote */}
                                <div
                                    className={[
                                        "flex flex-col md:flex-row items-center gap-10 lg:col-span-2 lg:border-r border-gray-100 lg:pr-12 xl:pr-16 text-left",
                                        reversed
                                            ? "lg:order-2 lg:border-r-0 lg:border-l lg:pl-12 xl:pl-16 lg:pr-0"
                                            : "",
                                    ].join(" ")}
                                >
                                    <img
                                        src={study.image}
                                        alt={`${study.name} portrait`}
                                        className="w-full max-w-[280px] h-auto aspect-[4/5] rounded-3xl object-cover ring-1 ring-gray-200 shadow-xl"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <figure className="flex flex-col justify-center gap-8 text-left py-4">
                                        <blockquote className="text-left">
                                            <h3 className="text-2xl lg:text-3xl font-bold text-black leading-tight mb-4">
                                                {study.title}
                                            </h3>
                                            <p className="text-gray-600 text-lg lg:text-xl leading-relaxed italic">
                                                "{study.quote}"
                                            </p>
                                        </blockquote>
                                        <figcaption className="flex items-center gap-4 mt-2">
                                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                                <study.icon size={20} />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-base font-bold text-black">
                                                    {study.name}
                                                </span>
                                                <span className="text-sm font-medium text-gray-500">
                                                    {study.role}
                                                </span>
                                            </div>
                                        </figcaption>
                                    </figure>
                                </div>

                                {/* Right: Metrics */}
                                <div
                                    className={[
                                        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 self-center text-left",
                                        reversed ? "lg:order-1" : "",
                                    ].join(" ")}
                                >
                                    {study.metrics.map((metric, i) => (
                                        <MetricStat
                                            key={`${study.id}-${i}`}
                                            value={metric.value}
                                            label={metric.label}
                                            sub={metric.sub}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
