"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Clock, ChevronDown, Eye, EyeOff, Lightbulb, CheckCircle } from "lucide-react";
import { machineCodingChallenges } from "@/data/machine-coding";
import CodeBlock from "@/components/topics/CodeBlock";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const difficultyColors = {
    Easy: "from-emerald-500 to-teal-500",
    Medium: "from-yellow-400 to-orange-500",
    Hard: "from-red-500 to-rose-600",
};

export default function MachineCodingPage() {
    const [activeId, setActiveId] = useState<string | null>(null);
    const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});
    const [showHints, setShowHints] = useState<Record<string, boolean>>({});
    const [filter, setFilter] = useState("All");

    const filtered =
        filter === "All"
            ? machineCodingChallenges
            : machineCodingChallenges.filter((c) => c.difficulty === filter);

    const toggleSolution = (id: string) =>
        setShowSolution((prev) => ({ ...prev, [id]: !prev[id] }));
    const toggleHints = (id: string) =>
        setShowHints((prev) => ({ ...prev, [id]: !prev[id] }));

    return (
        <div className="min-h-screen pt-20 pb-20">
            {/* Hero */}
            <div className="relative bg-gradient-to-b from-blue-950/20 to-background py-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
                    <div className="absolute top-0 right-1/3 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl" />
                </div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-sm font-medium border border-blue-500/20 mb-4">
                        <Code2 className="w-4 h-4" /> Machine Coding Challenges
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        Build Under <span className="gradient-text">Pressure</span>
                    </h1>
                    <p className="text-muted-foreground max-w-xl mx-auto text-lg">
                        Real machine coding challenges asked in frontend interviews. Build components
                        from scratch with requirements, hints, and complete solutions.
                    </p>
                </motion.div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                {/* Filter */}
                <div className="flex gap-2 flex-wrap mb-8 justify-center">
                    {["All", "Easy", "Medium", "Hard"].map((d) => (
                        <button
                            key={d}
                            onClick={() => setFilter(d)}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                                filter === d
                                    ? "bg-primary text-primary-foreground shadow-md"
                                    : "bg-secondary text-muted-foreground hover:bg-accent"
                            )}
                        >
                            {d}
                        </button>
                    ))}
                </div>

                {/* Stats bar */}
                <div className="grid grid-cols-3 gap-4 mb-10">
                    {[
                        { label: "Total Challenges", value: machineCodingChallenges.length, icon: "🎯" },
                        { label: "Easy", value: machineCodingChallenges.filter((c) => c.difficulty === "Easy").length, icon: "🟢" },
                        { label: "Medium + Hard", value: machineCodingChallenges.filter((c) => c.difficulty !== "Easy").length, icon: "🔥" },
                    ].map((stat) => (
                        <div key={stat.label} className="glass-card rounded-2xl p-4 text-center border border-border/50">
                            <div className="text-2xl mb-1">{stat.icon}</div>
                            <div className="text-xl font-bold gradient-text">{stat.value}</div>
                            <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Challenges */}
                <div className="space-y-5">
                    {filtered.map((challenge, i) => {
                        const isExpanded = activeId === challenge.id;
                        return (
                            <motion.div
                                key={challenge.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.06 }}
                                className={cn(
                                    "rounded-2xl border overflow-hidden transition-all duration-300",
                                    isExpanded
                                        ? "border-primary/30 shadow-lg shadow-primary/5"
                                        : "border-border/50 bg-card/50"
                                )}
                            >
                                {/* Card Header */}
                                <button
                                    onClick={() => setActiveId(isExpanded ? null : challenge.id)}
                                    className="w-full flex items-start gap-4 p-5 sm:p-6 text-left hover:bg-accent/20 transition-colors"
                                >
                                    {/* Difficulty badge */}
                                    <div
                                        className={cn(
                                            "w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center shrink-0 text-white font-bold text-sm shadow-lg",
                                            difficultyColors[challenge.difficulty]
                                        )}
                                    >
                                        {i + 1}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                            <Badge
                                                variant={
                                                    challenge.difficulty === "Easy"
                                                        ? "easy"
                                                        : challenge.difficulty === "Medium"
                                                            ? "medium"
                                                            : "hard"
                                                }
                                            >
                                                {challenge.difficulty}
                                            </Badge>
                                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                                <Clock className="w-3 h-3" /> {challenge.timeLimit}
                                            </span>
                                        </div>
                                        <h3 className="font-semibold text-base sm:text-lg">{challenge.title}</h3>
                                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                                            {challenge.description}
                                        </p>
                                        {/* Concepts */}
                                        <div className="flex flex-wrap gap-1.5 mt-2">
                                            {challenge.concepts.map((c) => (
                                                <span
                                                    key={c}
                                                    className="px-2 py-0.5 bg-secondary text-xs text-muted-foreground rounded-md"
                                                >
                                                    {c}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <motion.div
                                        animate={{ rotate: isExpanded ? 180 : 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="shrink-0 mt-1"
                                    >
                                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                                    </motion.div>
                                </button>

                                {/* Expanded Content */}
                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-5 sm:px-6 pb-6 space-y-6">
                                                <div className="h-px bg-border/50" />

                                                {/* Description */}
                                                <div>
                                                    <h4 className="text-sm font-semibold mb-2">Problem Statement</h4>
                                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                                        {challenge.description}
                                                    </p>
                                                </div>

                                                {/* Requirements */}
                                                <div className="rounded-xl p-4 bg-violet-500/5 border border-violet-500/20">
                                                    <h4 className="text-sm font-semibold text-violet-400 mb-3 flex items-center gap-2">
                                                        <CheckCircle className="w-4 h-4" /> Requirements
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {challenge.requirements.map((req, j) => (
                                                            <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                                                                <span className="text-violet-400 shrink-0">→</span>
                                                                {req}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Hints toggle */}
                                                <div>
                                                    <button
                                                        onClick={() => toggleHints(challenge.id)}
                                                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 text-sm font-medium hover:bg-amber-500/20 transition-colors"
                                                    >
                                                        <Lightbulb className="w-4 h-4" />
                                                        {showHints[challenge.id] ? "Hide Hints" : "Show Hints"}
                                                    </button>
                                                    <AnimatePresence>
                                                        {showHints[challenge.id] && (
                                                            <motion.div
                                                                initial={{ opacity: 0, height: 0 }}
                                                                animate={{ opacity: 1, height: "auto" }}
                                                                exit={{ opacity: 0, height: 0 }}
                                                                className="overflow-hidden mt-3"
                                                            >
                                                                <div className="rounded-xl p-4 bg-amber-500/5 border border-amber-500/20">
                                                                    <ul className="space-y-2">
                                                                        {challenge.hints.map((hint, j) => (
                                                                            <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                                                                                <span className="text-amber-400 font-bold shrink-0">
                                                                                    {j + 1}.
                                                                                </span>
                                                                                {hint}
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>

                                                {/* Starter Code */}
                                                <div>
                                                    <h4 className="text-sm font-semibold mb-3">Starter Code</h4>
                                                    <CodeBlock
                                                        code={challenge.starterCode}
                                                        language="jsx"
                                                        title={`${challenge.title.toLowerCase().replace(/ /g, "-")}.jsx`}
                                                    />
                                                </div>

                                                {/* Solution toggle */}
                                                <div>
                                                    <button
                                                        onClick={() => toggleSolution(challenge.id)}
                                                        className={cn(
                                                            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border",
                                                            showSolution[challenge.id]
                                                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                                                                : "bg-secondary text-muted-foreground border-transparent hover:border-primary/30"
                                                        )}
                                                    >
                                                        {showSolution[challenge.id] ? (
                                                            <EyeOff className="w-4 h-4" />
                                                        ) : (
                                                            <Eye className="w-4 h-4" />
                                                        )}
                                                        {showSolution[challenge.id] ? "Hide Solution" : "Reveal Solution"}
                                                    </button>

                                                    <AnimatePresence>
                                                        {showSolution[challenge.id] && (
                                                            <motion.div
                                                                initial={{ opacity: 0, height: 0 }}
                                                                animate={{ opacity: 1, height: "auto" }}
                                                                exit={{ opacity: 0, height: 0 }}
                                                                className="overflow-hidden mt-4"
                                                            >
                                                                <div className="rounded-xl border border-emerald-500/20 overflow-hidden">
                                                                    <div className="px-4 py-2 bg-emerald-500/10 border-b border-emerald-500/20 flex items-center gap-2">
                                                                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                                                                        <span className="text-sm font-medium text-emerald-400">
                                                                            Complete Solution
                                                                        </span>
                                                                    </div>
                                                                    <CodeBlock
                                                                        code={challenge.solutionCode}
                                                                        language="jsx"
                                                                        title="solution.jsx"
                                                                        showLineNumbers
                                                                    />
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
