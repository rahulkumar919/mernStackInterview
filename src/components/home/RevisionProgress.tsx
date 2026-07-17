"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, ArrowRight, TrendingUp } from "lucide-react";
import { topics } from "@/data/topics";
import { getLocalStorage } from "@/lib/utils";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function RevisionProgress() {
    const [completed, setCompleted] = useState<string[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        setCompleted(getLocalStorage<string[]>("completedTopics", ["html", "css"]));
    }, []);

    const progress = mounted ? Math.round((completed.length / topics.length) * 100) : 14;

    const topicRows = [
        topics.slice(0, 5),
        topics.slice(5, 10),
        topics.slice(10),
    ];

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                    Track Your <span className="gradient-text">Revision Progress</span>
                </h2>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    Your progress is saved locally. Mark topics complete as you study and watch the progress grow.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm p-8"
            >
                {/* Overall progress bar */}
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        <span className="font-semibold">Overall Progress</span>
                    </div>
                    <span className="text-2xl font-bold gradient-text">{progress}%</span>
                </div>
                <div className="w-full h-3 bg-secondary rounded-full mb-8 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-violet-500 via-blue-500 to-emerald-500 rounded-full"
                    />
                </div>

                {/* Topics grid */}
                <div className="space-y-3">
                    {topicRows.map((row, ri) => (
                        <div key={ri} className="flex flex-wrap gap-2">
                            {row.map((topic, i) => {
                                const isDone = completed.includes(topic.slug);
                                return (
                                    <motion.div
                                        key={topic.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: (ri * 5 + i) * 0.05 }}
                                    >
                                        <Link href={`/topics/${topic.slug}`}>
                                            <div className={cn(
                                                "flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all cursor-pointer group",
                                                isDone
                                                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                                                    : "border-border/50 hover:border-primary/40 hover:bg-primary/5 text-muted-foreground hover:text-foreground"
                                            )}>
                                                <span className="text-base">{topic.icon}</span>
                                                <span>{topic.title}</span>
                                                {isDone
                                                    ? <CheckCircle2 className="w-3.5 h-3.5 ml-1" />
                                                    : <Circle className="w-3 h-3 ml-1 opacity-40 group-hover:opacity-70" />
                                                }
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-border/50">
                    <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">{mounted ? completed.length : 2}</span> of {topics.length} topics completed
                    </p>
                    <Link href="/dashboard">
                        <button className="flex items-center gap-2 text-sm text-primary hover:underline font-medium group">
                            View Full Dashboard
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}
