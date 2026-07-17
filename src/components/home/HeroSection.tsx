"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Sparkles,
    Code2,
    Zap,
    Trophy,
    BookOpen,
    Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingBadges = [
    { label: "Closures", color: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30", delay: 0, x: -20, y: 20 },
    { label: "useEffect", color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30", delay: 0.5, x: 20, y: -15 },
    { label: "Event Loop", color: "bg-purple-500/20 text-purple-300 border-purple-500/30", delay: 1, x: -10, y: -20 },
    { label: "SSR / SSG", color: "bg-green-500/20 text-green-300 border-green-500/30", delay: 1.5, x: 15, y: 25 },
    { label: "Prototypes", color: "bg-pink-500/20 text-pink-300 border-pink-500/30", delay: 0.3, x: -25, y: 10 },
    { label: "Virtual DOM", color: "bg-blue-500/20 text-blue-300 border-blue-500/30", delay: 0.8, x: 25, y: -10 },
];

const stats = [
    { label: "Topics Covered", value: "14+", icon: BookOpen },
    { label: "Interview Questions", value: "500+", icon: Code2 },
    { label: "Developers Helped", value: "10K+", icon: Trophy },
    { label: "Companies Targeted", value: "50+", icon: Zap },
];

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-background to-background" />
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            </div>

            {/* Grid Pattern */}
            <div
                className="absolute inset-0 -z-10 opacity-20"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(148 163 184 / 0.15)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e")`,
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
                    >
                        <Sparkles className="w-4 h-4" />
                        Premium Frontend Interview Preparation
                        <ArrowRight className="w-4 h-4" />
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight"
                    >
                        Ace Your{" "}
                        <span className="gradient-text">Frontend</span>
                        <br />
                        Interview
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        Master JavaScript, React, Next.js, CSS, System Design and more.
                        500+ curated interview questions with animated explanations, code examples,
                        and real interview answers.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <Link href="/topics">
                            <Button variant="gradient" size="lg" className="gap-2 group">
                                Start Preparing Now
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link href="/roadmap">
                            <Button variant="outline" size="lg" className="gap-2">
                                <Play className="w-4 h-4" />
                                View Roadmap
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Floating Concept Badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="relative h-20 mb-16 hidden sm:block"
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            {floatingBadges.map((badge, i) => (
                                <motion.span
                                    key={badge.label}
                                    animate={{
                                        y: [badge.y, badge.y - 8, badge.y],
                                        x: [badge.x, badge.x + 3, badge.x],
                                    }}
                                    transition={{
                                        duration: 3 + i * 0.5,
                                        repeat: Infinity,
                                        delay: badge.delay,
                                        ease: "easeInOut",
                                    }}
                                    className={`absolute px-3 py-1.5 rounded-full text-xs font-medium border backdrop-blur-sm ${badge.color}`}
                                    style={{ left: `${15 + i * 14}%` }}
                                >
                                    {badge.label}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6"
                    >
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                                className="glass-card rounded-2xl p-5 text-center"
                            >
                                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                                    <stat.icon className="w-5 h-5 text-primary" />
                                </div>
                                <div className="text-2xl font-bold gradient-text mb-1">
                                    {stat.value}
                                </div>
                                <div className="text-xs text-muted-foreground">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-muted-foreground">Scroll to explore</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-5 h-8 rounded-full border-2 border-border flex items-start justify-center p-1"
                >
                    <div className="w-1 h-2 bg-primary rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
}
