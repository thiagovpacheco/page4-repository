import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { cn } from "@/src/lib/utils"

interface Feature {
    step: string
    title?: string
    content: string
    image: string
}

interface FeatureStepsProps {
    features: Feature[]
    className?: string
    title?: string
    autoPlayInterval?: number
    imageHeight?: string
}

export function FeatureSteps({
    features,
    className,
    title = "How to get Started",
    autoPlayInterval = 3000,
    imageHeight = "h-[400px]",
}: FeatureStepsProps) {
    const [currentFeature, setCurrentFeature] = useState(0)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            if (progress < 100) {
                setProgress((prev) => prev + 100 / (autoPlayInterval / 100))
            } else {
                setCurrentFeature((prev) => (prev + 1) % features.length)
                setProgress(0)
            }
        }, 100)

        return () => clearInterval(timer)
    }, [progress, features.length, autoPlayInterval])

    return (
        <div className={cn("p-12 md:p-24 lg:p-32", className)}>
            <div className="max-w-7xl mx-auto w-full relative">
                {/* Global Progress Bar at the top of the section */}
                <div className="w-full h-1 bg-neutral-800 overflow-hidden rounded-full mb-16">
                    <motion.div
                        className="h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                        initial={{ width: "0%" }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.1 }}
                    />
                </div>

                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 text-center tracking-tight">
                    {title}
                </h2>

                <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-16">
                    <div className="order-2 md:order-1 space-y-12">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="flex items-start gap-6 md:gap-10 cursor-pointer relative"
                                initial={{ opacity: 0.3 }}
                                animate={{ opacity: index === currentFeature ? 1 : 0.3 }}
                                transition={{ duration: 0.5 }}
                                onClick={() => {
                                    setCurrentFeature(index)
                                    setProgress(0)
                                }}
                            >
                                <motion.div
                                    className={cn(
                                        "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 shrink-0 mt-1",
                                        index === currentFeature
                                            ? "bg-white border-white text-black scale-110 shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                                            : "bg-neutral-900 border-neutral-700",
                                    )}
                                >
                                    {index <= currentFeature ? (
                                        <span className="text-xl font-bold">✓</span>
                                    ) : (
                                        <span className="text-xl font-semibold">{index + 1}</span>
                                    )}
                                </motion.div>

                                <div className="flex-1">
                                    <h3 className="text-2xl md:text-3xl font-bold mb-3">
                                        {feature.title || feature.step}
                                    </h3>
                                    <p className="text-base md:text-xl text-gray-400 leading-relaxed">
                                        {feature.content}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div
                        className={cn(
                            "order-1 md:order-2 relative h-[200px] md:h-[300px] lg:h-[400px] overflow-hidden rounded-lg"
                        )}
                    >
                        <AnimatePresence mode="wait">
                            {features.map(
                                (feature, index) =>
                                    index === currentFeature && (
                                        <motion.div
                                            key={index}
                                            className="absolute inset-0 rounded-lg overflow-hidden"
                                            initial={{ y: 100, opacity: 0, rotateX: -20 }}
                                            animate={{ y: 0, opacity: 1, rotateX: 0 }}
                                            exit={{ y: -100, opacity: 0, rotateX: 20 }}
                                            transition={{ duration: 0.5, ease: "easeInOut" }}
                                        >
                                            <img
                                                src={feature.image}
                                                alt={feature.step}
                                                className="w-full h-full object-cover transition-transform transform"
                                                loading="lazy"
                                            />
                                            <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black via-black/50 to-transparent" />
                                        </motion.div>
                                    ),
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    )
}
