"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ChevronDown,
    Bookmark,
    BookmarkCheck,
    Tag,
    AlertCircle,
    Lightbulb,
    Code,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Question } from "@/data/javascript-questions";
import { cn } from "@/lib/utils";
import CodeBlock from "./CodeBlock";
import { getLocalStorage, setLocalStorage } from "@/lib/utils";

interface QuestionCardProps {
    question: Question;
    defaultExpanded?: boolean;
}

export default function QuestionCard({ question, defaultExpanded = false }: QuestionCardProps) {
    const [expanded, setExpanded] = useState(defaultExpanded);
    const [activeTab, setActiveTab] = useState<"beginner" | "professional" | "real">("beginner");
    const [bookmarked, setBookmarked] = useState(() => {
        const saved = getLocalStorage<string[]>("bookmarks", []);
        return saved.includes(question.id);
    });

    const toggleBookmark = (e: React.MouseEvent) => {
        e.stopPropagation();
        const saved = getLocalStorage<string[]>("bookmarks", []);
        const updated = bookmarked
            ? saved.filter((id) => id !== question.id)
            : [...saved, question.id];
        setLocalStorage("bookmarks", updated);
        setBookmarked(!bookmarked);
    };

    const difficultyVariant = {
        Easy: "easy" as const,
        Medium: "medium" as const,
        Hard: "hard" as const,
    };

    return (
        <div className={cn(
            "rounded-2xl border bg-card/60 backdrop-blur-sm overflow-hidden transition-all duration-300",
            expanded ? "border-primary/30 shadow-lg shadow-primary/5" : "border-border/50"
        )}>
            {/* Header */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full flex items-start gap-4 p-5 text-left hover:bg-accent/20 transition-colors group"
            >
                <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                    expanded ? "bg-primary/20" : "bg-secondary"
                )}>
                    <span className="text-sm">
                        {question.difficulty === "Easy" ? "🟢" : question.difficulty === "Medium" ? "🟡" : "🔴"}
                    </span>
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant={difficultyVariant[question.difficulty]}>
                            {question.difficulty}
                        </Badge>
                        <span className="text-xs text-muted-foreground px-2 py-0.5 bg-secondary rounded-full">
                            {question.category}
                        </span>
                    </div>
                    <p className="font-medium text-sm sm:text-base group-hover:text-primary transition-colors pr-8">
                        {question.question}
                    </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <button
                        onClick={toggleBookmark}
                        className="hover:text-primary transition-colors p-1"
                    >
                        {bookmarked ? (
                            <BookmarkCheck className="w-4 h-4 text-primary fill-primary" />
                        ) : (
                            <Bookmark className="w-4 h-4 text-muted-foreground" />
                        )}
                    </button>
                    <motion.div
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    </motion.div>
                </div>
            </button>

            {/* Expanded Content */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-6 space-y-5">
                            <div className="h-px bg-border/50" />

                            {/* Answer Tabs */}
                            <div className="flex gap-2 flex-wrap">
                                {(["beginner", "professional", question.realProjectAnswer ? "real" : null].filter(Boolean) as string[]).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab as typeof activeTab)}
                                        className={cn(
                                            "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                                            activeTab === tab
                                                ? tab === "beginner"
                                                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                                    : tab === "professional"
                                                        ? "bg-violet-500/20 text-violet-400 border border-violet-500/30"
                                                        : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                                                : "bg-secondary text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        {tab === "beginner" ? "🌱 Beginner" :
                                            tab === "professional" ? "💼 Professional" : "🚀 Real Project"}
                                    </button>
                                ))}
                            </div>

                            {/* Answer Content */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    transition={{ duration: 0.2 }}
                                    className={cn(
                                        "rounded-xl p-4 border",
                                        activeTab === "beginner" ? "bg-emerald-500/5 border-emerald-500/20" :
                                            activeTab === "professional" ? "bg-violet-500/5 border-violet-500/20" :
                                                "bg-blue-500/5 border-blue-500/20"
                                    )}
                                >
                                    <p className="text-sm text-foreground leading-relaxed">
                                        {activeTab === "beginner"
                                            ? question.beginnerAnswer
                                            : activeTab === "professional"
                                                ? question.professionalAnswer
                                                : question.realProjectAnswer}
                                    </p>
                                </motion.div>
                            </AnimatePresence>

                            {/* Code Example */}
                            {question.codeExample && (
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <Code className="w-4 h-4 text-primary" />
                                        <span className="text-sm font-medium">Code Example</span>
                                    </div>
                                    <CodeBlock code={question.codeExample} language="javascript" />
                                </div>
                            )}

                            {/* Common Mistakes */}
                            {question.commonMistakes && question.commonMistakes.length > 0 && (
                                <div className="rounded-xl p-4 bg-red-500/5 border border-red-500/20">
                                    <div className="flex items-center gap-2 mb-3">
                                        <AlertCircle className="w-4 h-4 text-red-400" />
                                        <span className="text-sm font-semibold text-red-400">Common Mistakes</span>
                                    </div>
                                    <ul className="space-y-2">
                                        {question.commonMistakes.map((mistake, i) => (
                                            <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                                                <span className="text-red-400 shrink-0">✗</span>
                                                {mistake}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Follow-up Questions */}
                            {question.followUpQuestions && question.followUpQuestions.length > 0 && (
                                <div className="rounded-xl p-4 bg-amber-500/5 border border-amber-500/20">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Lightbulb className="w-4 h-4 text-amber-400" />
                                        <span className="text-sm font-semibold text-amber-400">Follow-up Questions</span>
                                    </div>
                                    <ul className="space-y-1.5">
                                        {question.followUpQuestions.map((q, i) => (
                                            <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                                                <span className="text-amber-400 shrink-0">→</span>
                                                {q}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 pt-2 border-t border-border/30">
                                {question.tags.map((tag) => (
                                    <span key={tag} className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Tag className="w-3 h-3" />
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
