"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock, ChevronDown, ArrowRight, BookOpen } from "lucide-react";
import { roadmapSteps } from "@/data/roadmap";
import { topics } from "@/data/topics";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { getLocalStorage, setLocalStorage } from "@/lib/utils";

export default function RoadmapPage() {
    const [completedWeeks, setCompletedWeeks] = useState<string[]>(() =>
        getLocalStorage("completedWeeks", ["1", "2"])
    );
    const [expanded, setExpanded] = useState<string[]>(["1"]);

    const toggleComplete = (id: string) => {
        const updated = completedWeeks.includes(id)
            ? completedWeeks.filter((w) => w !== id)
            : [...completedWeeks, id];
        setCompletedWeeks(updated);
        setLocalStorage("completedWeeks", updated);
    };

    const toggleExpand = (id: string) => {
        setExpanded((prev) =>
            prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
        );
    };

    const progress = Math.round((completedWeeks.length / roadmapSteps.length) * 100);

    return (
        <div className="min-h-screen pt-20 pb-20">
            {/* Hero */}
            <div className="relative overflow-hidden bg-gradient-to-b from-violet-950/20 to-background py-16 px-4 sm:px-6 lg:px-8 text-center">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                </div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 mb-4">
                        8-Week Study Plan
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        Interview <span className="gradient-text">Roadmap</span>
                    </h1>
                    <p className="text-muted-foreground max-w-lg mx-auto text-lg mb-8">
                        A structured 8-week plan to go from foundations to landing your dream frontend role.
                    </p>

                    {/* Progress Bar */}
                    <div className="max-w-md mx-auto">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-muted-foreground">Overall Progress</span>
                            <span className="font-semibold gradient-text">{progress}%</span>
                        </div>
                        <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full"
                            />
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                            {completedWeeks.length} of {roadmapSteps.length} weeks completed
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Roadmap Steps */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500/50 via-border to-transparent" />

                    <div className="space-y-4">
                        {roadmapSteps.map((step, i) => {
                            const isComplete = completedWeeks.includes(step.id);
                            const isExpanded = expanded.includes(step.id);
                            const relatedTopics = topics.filter((t) =>
                                step.topics.some((topic) =>
                                    t.title.toLowerCase().includes(topic.toLowerCase().split(" ")[0])
                                )
                            );

                            return (
                                <motion.div
                                    key={step.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.07 }}
                                    className={cn(
                                        "ml-14 rounded-2xl border transition-all duration-300",
                                        isComplete
                                            ? "border-emerald-500/30 bg-emerald-500/5"
                                            : "border-border/50 bg-card/50"
                                    )}
                                >
                                    {/* Step dot */}
                                    <div
                                        className={cn(
                                            "absolute left-3.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                                            isComplete
                                                ? "bg-emerald-500 border-emerald-500"
                                                : "bg-background border-border"
                                        )}
                                        style={{ marginTop: "1.25rem" }}
                                    >
                                        {isComplete ? (
                                            <CheckCircle2 className="w-3 h-3 text-white" />
                                        ) : (
                                            <span className="text-[10px] font-bold text-muted-foreground">{i + 1}</span>
                                        )}
                                    </div>

                                    {/* Header */}
                                    <div
                                        className="flex items-center gap-3 p-5 cursor-pointer"
                                        onClick={() => toggleExpand(step.id)}
                                    >
                                        <span
                                            className={cn(
                                                "px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r shrink-0",
                                                step.color
                                            )}
                                        >
                                            {step.week}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold">{step.title}</h3>
                                            <p className="text-xs text-muted-foreground mt-0.5">
                                                {step.topics.length} topics to cover
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3 shrink-0">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleComplete(step.id);
                                                }}
                                                className={cn(
                                                    "px-3 py-1.5 rounded-lg text-xs font-medium transition-all border",
                                                    isComplete
                                                        ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                                                        : "bg-secondary text-muted-foreground border-transparent hover:border-primary/30"
                                                )}
                                            >
                                                {isComplete ? "✓ Done" : "Mark Done"}
                                            </button>
                                            <motion.div
                                                animate={{ rotate: isExpanded ? 180 : 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <ChevronDown className="w-4 h-4 text-muted-foreground" />
                                            </motion.div>
                                        </div>
                                    </div>

                                    {/* Expanded content */}
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="px-5 pb-5"
                                        >
                                            <div className="h-px bg-border/50 mb-4" />
                                            {/* Topics */}
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {step.topics.map((topic) => (
                                                    <span
                                                        key={topic}
                                                        className="px-3 py-1.5 bg-secondary/70 rounded-lg text-sm font-medium"
                                                    >
                                                        {topic}
                                                    </span>
                                                ))}
                                            </div>
                                            {/* Related topic links */}
                                            {relatedTopics.length > 0 && (
                                                <div>
                                                    <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                                                        <BookOpen className="w-3 h-3" /> Study these topics:
                                                    </p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {relatedTopics.map((t) => (
                                                            <Link
                                                                key={t.id}
                                                                href={`/topics/${t.slug}`}
                                                                className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-medium hover:bg-primary/20 transition-colors border border-primary/20 group"
                                                            >
                                                                {t.icon} {t.title}
                                                                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Completion message */}
                {completedWeeks.length === roadmapSteps.length && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-12 text-center p-8 rounded-3xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/30"
                    >
                        <div className="text-5xl mb-3">🎉</div>
                        <h2 className="text-2xl font-bold mb-2">Roadmap Complete!</h2>
                        <p className="text-muted-foreground mb-4">
                            You&apos;ve completed the entire 8-week roadmap. Time to ace those interviews!
                        </p>
                        <Link href="/topics">
                            <button className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                                Review All Topics →
                            </button>
                        </Link>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
