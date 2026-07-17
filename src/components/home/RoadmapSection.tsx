"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, ArrowRight } from "lucide-react";
import { roadmapSteps } from "@/data/roadmap";
import Link from "next/link";

export default function RoadmapSection() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-14"
            >
                <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4 inline-block border border-primary/20">
                    8-Week Plan
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                    Your Interview{" "}
                    <span className="gradient-text">Roadmap</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                    Follow this structured 8-week path to go from foundations to interview-ready.
                </p>
            </motion.div>

            {/* Timeline */}
            <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-border to-transparent -translate-x-px" />

                <div className="space-y-8">
                    {roadmapSteps.map((step, i) => {
                        const isLeft = i % 2 === 0;
                        const isCompleted = i < 2;

                        return (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className={`relative flex items-center gap-4 sm:gap-0 ${isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                                    } pl-10 sm:pl-0`}
                            >
                                {/* Timeline dot */}
                                <div className="absolute left-0 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 border-background flex items-center justify-center z-10"
                                    style={{
                                        background: isCompleted
                                            ? "rgb(139 92 246)"
                                            : "rgb(30 30 40)",
                                        borderColor: isCompleted ? "rgb(139 92 246)" : "rgb(70 70 80)",
                                    }}
                                >
                                    {isCompleted ? (
                                        <CheckCircle2 className="w-4 h-4 text-white" />
                                    ) : (
                                        <span className="text-xs font-bold text-muted-foreground">{i + 1}</span>
                                    )}
                                </div>

                                {/* Card */}
                                <div
                                    className={`flex-1 sm:max-w-[45%] ${isLeft ? "sm:mr-auto sm:pr-10" : "sm:ml-auto sm:pl-10"
                                        }`}
                                >
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="glass-card rounded-2xl p-5 border border-border/50 hover:border-primary/30 group"
                                    >
                                        {/* Header */}
                                        <div className="flex items-center gap-3 mb-3">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${step.color}`}
                                            >
                                                {step.week}
                                            </span>
                                            {isCompleted && (
                                                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full text-xs border border-emerald-500/30">
                                                    Completed
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="font-semibold text-base mb-3 group-hover:text-primary transition-colors">
                                            {step.title}
                                        </h3>

                                        <div className="flex flex-wrap gap-2">
                                            {step.topics.map((topic) => (
                                                <span
                                                    key={topic}
                                                    className="px-2.5 py-1 bg-secondary/60 rounded-lg text-xs text-muted-foreground"
                                                >
                                                    {topic}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mt-12"
            >
                <Link href="/roadmap">
                    <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-primary/30 text-primary hover:bg-primary/10 transition-all font-medium group">
                        View Full Roadmap
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </Link>
            </motion.div>
        </section>
    );
}
