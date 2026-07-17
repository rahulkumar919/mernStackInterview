"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, BookOpen, Tag, Bookmark } from "lucide-react";
import { javascriptQuestions } from "@/data/javascript-questions";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function FeaturedQuestions() {
    const [expanded, setExpanded] = useState<string | null>(null);
    const featured = javascriptQuestions.slice(0, 5);

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                    Featured{" "}
                    <span className="gradient-text">Interview Questions</span>
                </h2>
                <p className="text-muted-foreground max-w-lg mx-auto">
                    Get a taste of the depth of content — with beginner and professional answers for every question.
                </p>
            </motion.div>

            <div className="space-y-3">
                {featured.map((q, i) => (
                    <motion.div
                        key={q.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
                    >
                        {/* Question Header */}
                        <button
                            onClick={() => setExpanded(expanded === q.id ? null : q.id)}
                            className="w-full flex items-start gap-4 p-5 text-left hover:bg-accent/30 transition-colors"
                        >
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                <BookOpen className="w-4 h-4 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                    <Badge
                                        variant={
                                            q.difficulty === "Easy"
                                                ? "easy"
                                                : q.difficulty === "Medium"
                                                    ? "medium"
                                                    : "hard"
                                        }
                                    >
                                        {q.difficulty}
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">{q.category}</span>
                                </div>
                                <p className="font-medium text-sm sm:text-base pr-4">{q.question}</p>
                            </div>
                            <motion.div
                                animate={{ rotate: expanded === q.id ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                                className="shrink-0 mt-1"
                            >
                                <ChevronDown className="w-5 h-5 text-muted-foreground" />
                            </motion.div>
                        </button>

                        {/* Answer */}
                        <AnimatePresence>
                            {expanded === q.id && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <div className="px-5 pb-5 space-y-4">
                                        <div className="h-px bg-border/50" />

                                        {/* Beginner Answer */}
                                        <div className="rounded-xl p-4 bg-emerald-500/5 border border-emerald-500/20">
                                            <p className="text-xs font-semibold text-emerald-400 mb-2 flex items-center gap-1.5">
                                                <Tag className="w-3.5 h-3.5" /> Beginner Answer
                                            </p>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {q.beginnerAnswer}
                                            </p>
                                        </div>

                                        {/* Professional Answer */}
                                        <div className="rounded-xl p-4 bg-violet-500/5 border border-violet-500/20">
                                            <p className="text-xs font-semibold text-violet-400 mb-2 flex items-center gap-1.5">
                                                <Tag className="w-3.5 h-3.5" /> Professional Answer
                                            </p>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {q.professionalAnswer}
                                            </p>
                                        </div>

                                        {/* Tags */}
                                        <div className="flex flex-wrap gap-2">
                                            {q.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-0.5 bg-secondary rounded-md text-xs text-muted-foreground"
                                                >
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mt-8"
            >
                <a
                    href="/topics/javascript"
                    className="inline-flex items-center gap-2 text-primary hover:underline text-sm font-medium"
                >
                    <BookOpen className="w-4 h-4" />
                    See all 80+ JavaScript questions →
                </a>
            </motion.div>
        </section>
    );
}
