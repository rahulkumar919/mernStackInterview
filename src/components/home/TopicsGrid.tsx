"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, BookOpen, BarChart } from "lucide-react";
import { topics, categories, getTopicsByCategory } from "@/data/topics";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const difficultyVariant = {
    Beginner: "easy" as const,
    Intermediate: "medium" as const,
    Advanced: "hard" as const,
    Mixed: "default" as const,
};

export default function TopicsGrid() {
    const [activeCategory, setActiveCategory] = useState("All");
    const filtered = getTopicsByCategory(activeCategory);

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                    All Topics <span className="gradient-text">Covered</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                    Everything you need to prepare for a frontend interview — from HTML basics
                    to advanced system design.
                </p>
            </motion.div>

            {/* Category Filter */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-wrap justify-center gap-2 mb-10"
            >
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-all",
                            activeCategory === cat
                                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-accent"
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </motion.div>

            {/* Topics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((topic, i) => (
                    <motion.div
                        key={topic.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.05 }}
                    >
                        <Link href={`/topics/${topic.slug}`}>
                            <div className="glass-card rounded-2xl p-5 h-full group cursor-pointer border border-border/50 hover:border-primary/30 transition-all duration-300">
                                {/* Icon + Gradient */}
                                <div
                                    className={cn(
                                        "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl mb-4 shadow-lg",
                                        topic.gradient
                                    )}
                                >
                                    {topic.icon}
                                </div>

                                {/* Title */}
                                <h3 className="font-semibold text-base mb-2 group-hover:text-primary transition-colors">
                                    {topic.title}
                                </h3>

                                {/* Description */}
                                <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                                    {topic.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {topic.tags.slice(0, 2).map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2 py-0.5 bg-secondary rounded-md text-xs text-muted-foreground"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Stats */}
                                <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border/50 pt-3">
                                    <div className="flex items-center gap-1">
                                        <BookOpen className="w-3 h-3" />
                                        <span>{topic.questionCount} Q&A</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        <span>{topic.estimatedTime}</span>
                                    </div>
                                    <Badge variant={difficultyVariant[topic.difficulty]}>
                                        {topic.difficulty}
                                    </Badge>
                                </div>

                                {/* Arrow */}
                                <div className="flex justify-end mt-3">
                                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* View All CTA */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mt-12"
            >
                <Link href="/topics">
                    <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 group">
                        <BarChart className="w-4 h-4" />
                        View All Topics
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </Link>
            </motion.div>
        </section>
    );
}
