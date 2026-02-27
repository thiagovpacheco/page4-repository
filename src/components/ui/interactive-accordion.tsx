"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"

interface AccordionItem {
    id: string
    number: string
    title: string
    content: string
}

const items: AccordionItem[] = [
    {
        id: "step-1",
        number: "01",
        title: "Discovery & Vision Alignment",
        content: "We begin by analyzing your brand's DNA. Our AI algorithms evaluate your current digital presence, goals, and market positioning to craft a pinpoint-accurate strategy.",
    },
    {
        id: "step-2",
        number: "02",
        title: "Autonomous Blueprinting",
        content: "Our proprietary engine instantly generates comprehensive architectural layouts. It creates data-backed wireframes and UX flows tailored specifically for maximum conversion.",
    },
    {
        id: "step-3",
        number: "03",
        title: "Intelligent Design & Build",
        content: "Watch as high-fidelity aesthetics and clean, scalable code are rendered simultaneously. We ensure your product is stunning, lightning-fast, and perfectly aligned with modern paradigms.",
    },
    {
        id: "step-4",
        number: "04",
        title: "Live Growth & Automation",
        content: "Once launched, Aigen automates your ongoing operations. It monitors user engagement, adapts to product trends, and dynamically optimizes your site to keep customers returning.",
    }
]

export function UniqueAccordion() {
    const [activeId, setActiveId] = useState<string | null>("step-1")
    const [hoveredId, setHoveredId] = useState<string | null>(null)

    return (
        <div className="w-full">
            <div className="space-y-0 text-left">
                {items.map((item, index) => {
                    const isActive = activeId === item.id
                    const isHovered = hoveredId === item.id

                    return (
                        <div key={item.id}>
                            <motion.button
                                onClick={() => setActiveId(isActive ? null : item.id)}
                                onMouseEnter={() => setHoveredId(item.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className="w-full group relative text-left"
                                initial={false}
                            >
                                <div className="flex items-center gap-6 py-6 md:py-8 px-2">
                                    {/* Number with animated circle */}
                                    <div className="relative flex items-center justify-center w-12 h-12 shrink-0">
                                        <motion.div
                                            className="absolute inset-0 rounded-full bg-white"
                                            initial={false}
                                            animate={{
                                                scale: isActive ? 1 : isHovered ? 0.85 : 0,
                                                opacity: isActive ? 1 : isHovered ? 0.1 : 0,
                                            }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 400,
                                                damping: 25,
                                            }}
                                        />
                                        <motion.span
                                            className="relative z-10 text-base md:text-lg font-bold tracking-wide"
                                            animate={{
                                                color: isActive ? "#000000" : "#9ca3af",
                                            }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            {item.number}
                                        </motion.span>
                                    </div>

                                    {/* Title */}
                                    <motion.h3
                                        className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
                                        animate={{
                                            x: isActive || isHovered ? 8 : 0,
                                            color: isActive
                                                ? "#ffffff"
                                                : isHovered
                                                    ? "#ffffff"
                                                    : "#9ca3af",
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 400,
                                            damping: 30,
                                        }}
                                    >
                                        {item.title}
                                    </motion.h3>

                                    {/* Animated indicator */}
                                    <div className="ml-auto flex items-center gap-3">
                                        <motion.div
                                            className="flex items-center justify-center w-10 h-10"
                                            animate={{ rotate: isActive ? 45 : 0 }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 300,
                                                damping: 20,
                                            }}
                                        >
                                            <motion.svg
                                                width="24"
                                                height="24"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                className="text-white"
                                                animate={{
                                                    opacity: isActive || isHovered ? 1 : 0.4,
                                                }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <motion.path
                                                    d="M8 1V15M1 8H15"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    initial={false}
                                                />
                                            </motion.svg>
                                        </motion.div>
                                    </div>
                                </div>

                                {/* Animated underline */}
                                <motion.div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-800 origin-left" initial={false} />
                                <motion.div
                                    className="absolute bottom-0 left-0 h-px bg-white origin-left"
                                    initial={{ scaleX: 0 }}
                                    animate={{
                                        scaleX: isActive ? 1 : isHovered ? 0.3 : 0,
                                    }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 30,
                                    }}
                                />
                            </motion.button>

                            {/* Content */}
                            <AnimatePresence mode="wait">
                                {isActive && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{
                                            height: "auto",
                                            opacity: 1,
                                            transition: {
                                                height: { type: "spring", stiffness: 300, damping: 30 },
                                                opacity: { duration: 0.2, delay: 0.1 },
                                            },
                                        }}
                                        exit={{
                                            height: 0,
                                            opacity: 0,
                                            transition: {
                                                height: { type: "spring", stiffness: 300, damping: 30 },
                                                opacity: { duration: 0.1 },
                                            },
                                        }}
                                        className="overflow-hidden"
                                    >
                                        <motion.p
                                            className="pl-[88px] pr-12 pb-8 text-gray-400 text-lg md:text-xl leading-relaxed text-left max-w-3xl"
                                            initial={{ y: -10 }}
                                            animate={{ y: 0 }}
                                            exit={{ y: -10 }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 300,
                                                damping: 25,
                                            }}
                                        >
                                            {item.content}
                                        </motion.p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
