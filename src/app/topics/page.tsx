"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
    Search,
    Clock,
    BookOpen,
    ArrowRight,
    Filter,
} from "lucide-react";
import { topics, categories, getTopicsByCategory } from "@/data/topics";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function TopicsPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filtered = getTopicsByCategory(category).filter(
        (t) =>
            t.title.toLowerCase().includes(search.toLowerCase()) ||
            t.description.toLowerCase().includes(search.toLowerCase()) ||
            t.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))
    );

    const difficultyVariant = {
        Beginner: "easy" as const,
        Intermediate: "medium" as const,
        Advanced: "hard" as const,
        Mixed: "default" as const,
    };

    return (
        <div className="min-h-screen pt-20">
            {/* Header */}
            <div className="relative bg-gradient-to-b from-violet-950/20 to-background py-16 px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        All <span className="gradient-text">Topics</span>
                    </h1>
                    <p className="text-muted-foreground max-w-lg mx-auto text-lg mb-8">
                        {topics.length} topics covering everything you need for your frontend interview
                    </p>

                    {/* Search */}
                    <div className="max-w-md mx-auto relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search topics..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-card border border-border rounded-xl text-sm outline-none focus:border-primary/50 transition-colors"
                        />
                    </div>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                {/* Category Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-wrap gap-2 justify-center mb-10"
                >
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mr-2">
                        <Filter className="w-4 h-4" />
                        Filter:
                    </div>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat)}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                                category === cat
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-accent"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Results count */}
                <p className="text-sm text-muted-foreground mb-6 text-center">
                    Showing {filtered.length} of {topics.length} topics
                </p>

                {/* Topics Grid */}
                {filtered.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-muted-foreground">No topics found for &ldquo;{search}&rdquo;</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {filtered.map((topic, i) => (
                            <motion.div
                                key={topic.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: i * 0.04 }}
                            >
                                <Link href={`/topics/${topic.slug}`}>
                                    <div className="glass-card rounded-2xl p-5 h-full group cursor-pointer border border-border/50 hover:border-primary/30 transition-all duration-300">
                                        <div
                                            className={cn(
                                                "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl mb-4 shadow-lg",
                                                topic.gradient
                                            )}
                                        >
                                            {topic.icon}
                                        </div>

                                        <h3 className="font-semibold text-base mb-2 group-hover:text-primary transition-colors">
                                            {topic.title}
                                        </h3>
                                        <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                                            {topic.description}
                                        </p>

                                        <div className="flex flex-wrap gap-1.5 mb-4">
                                            {topic.tags.slice(0, 3).map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-0.5 bg-secondary rounded-md text-xs text-muted-foreground"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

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

                                        <div className="flex justify-end mt-3">
                                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
