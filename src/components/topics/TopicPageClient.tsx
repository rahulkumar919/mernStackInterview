"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Clock, BookOpen, Tag, BarChart2, Layers, FileText, Zap, Brain } from "lucide-react";
import type { Topic } from "@/data/topics";
import { javascriptQuestions, jsMCQs, javascriptFlashCards } from "@/data/javascript-questions";
import { reactQuestions, reactMCQs } from "@/data/react-questions";
import { htmlQuestions, htmlFlashCards, htmlMCQs } from "@/data/html-questions";
import { cssQuestions, cssFlashCards, cssMCQs } from "@/data/css-questions";
import { nextjsQuestions, nextjsFlashCards, nextjsMCQs } from "@/data/nextjs-questions";
import { gitQuestions, gitFlashCards, gitMCQs } from "@/data/git-questions";
import { hrQuestions, hrFlashCards } from "@/data/hr-questions";
import { systemDesignQuestions, systemDesignFlashCards } from "@/data/system-design-questions";
import { performanceQuestions, performanceFlashCards } from "@/data/performance-questions";
import QuestionCard from "./QuestionCard";
import FlashCards from "./FlashCards";
import MCQSection from "./MCQSection";
import DiagramsPanel from "@/components/diagrams/DiagramsPanel";
import CheatSheet from "./CheatSheet";
import Sidebar from "@/components/layout/Sidebar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const TABS = [
    { id: "questions", label: "Questions", icon: BookOpen },
    { id: "flashcards", label: "Flash Cards", icon: Zap },
    { id: "mcq", label: "MCQ Quiz", icon: Brain },
    { id: "diagrams", label: "Diagrams", icon: Layers },
    { id: "cheatsheet", label: "Cheat Sheet", icon: FileText },
];

function getTopicData(slug: string) {
    switch (slug) {
        case "javascript":
            return {
                questions: javascriptQuestions,
                mcqs: jsMCQs,
                flashCards: javascriptFlashCards,
            };
        case "react":
            return {
                questions: reactQuestions,
                mcqs: reactMCQs,
                flashCards: reactQuestions.map((q) => ({
                    front: q.question,
                    back: q.beginnerAnswer,
                    category: q.category,
                })),
            };
        case "html":
            return { questions: htmlQuestions, mcqs: htmlMCQs, flashCards: htmlFlashCards };
        case "css":
            return { questions: cssQuestions, mcqs: cssMCQs, flashCards: cssFlashCards };
        case "nextjs":
            return { questions: nextjsQuestions, mcqs: nextjsMCQs, flashCards: nextjsFlashCards };
        case "git":
            return { questions: gitQuestions, mcqs: gitMCQs, flashCards: gitFlashCards };
        case "hr-interview":
            return { questions: hrQuestions, mcqs: [], flashCards: hrFlashCards };
        case "system-design":
            return { questions: systemDesignQuestions, mcqs: [], flashCards: systemDesignFlashCards };
        case "performance":
            return { questions: performanceQuestions, mcqs: [], flashCards: performanceFlashCards };
        default:
            return { questions: [], mcqs: [], flashCards: [] };
    }
}

function getFlowDiagrams(slug: string) {
    const diagrams: Record<string, { title: string; steps: { label: string; description?: string; icon?: string }[]; direction?: "vertical" | "horizontal" }[]> = {
        javascript: [
            {
                title: "Event Loop Flow",
                steps: [
                    { label: "Call Stack", description: "Sync code executes here", icon: "📋" },
                    { label: "Web APIs", description: "setTimeout, fetch, DOM events", icon: "🌐" },
                    { label: "Task Queue", description: "Macrotasks wait here", icon: "📬" },
                    { label: "Microtask Queue", description: "Promises, queueMicrotask", icon: "⚡" },
                    { label: "Event Loop", description: "Picks tasks when stack is empty", icon: "🔄" },
                ],
            },
            {
                title: "Promise Flow",
                direction: "horizontal" as const,
                steps: [
                    { label: "Request", icon: "📤" },
                    { label: "Pending", icon: "⏳" },
                    { label: "Resolved / Rejected", icon: "✅" },
                    { label: "UI Updated", icon: "🖥️" },
                ],
            },
            {
                title: "Scope Chain",
                steps: [
                    { label: "Local Scope", description: "Variable looked up here first", icon: "🔍" },
                    { label: "Closure Scope", description: "Outer function variables", icon: "🔒" },
                    { label: "Module Scope", description: "Module-level variables", icon: "📦" },
                    { label: "Global Scope", description: "window / globalThis", icon: "🌍" },
                ],
            },
        ],
        react: [
            {
                title: "React Rendering Flow",
                steps: [
                    { label: "State / Props Change", icon: "🔄" },
                    { label: "React re-renders component", icon: "⚛️" },
                    { label: "New Virtual DOM created", icon: "🌳" },
                    { label: "Diffing (Reconciliation)", icon: "🔍" },
                    { label: "Minimal DOM updates applied", icon: "✅" },
                ],
            },
            {
                title: "useEffect Lifecycle",
                direction: "horizontal" as const,
                steps: [
                    { label: "Component Mounts", icon: "🐣" },
                    { label: "Effect Runs", icon: "⚡" },
                    { label: "Dependencies Change", icon: "🔄" },
                    { label: "Cleanup Runs", icon: "🧹" },
                    { label: "Effect Re-runs", icon: "♻️" },
                ],
            },
            {
                title: "Component Lifecycle (Hooks)",
                steps: [
                    { label: "Component Function Called", description: "On every render", icon: "📞" },
                    { label: "JSX Returned", description: "Describes UI", icon: "🎨" },
                    { label: "DOM Updated", description: "React commits changes", icon: "📝" },
                    { label: "useLayoutEffect", description: "Sync, before paint", icon: "🖌️" },
                    { label: "Browser Paints", description: "User sees changes", icon: "👁️" },
                    { label: "useEffect", description: "Async, after paint", icon: "⚡" },
                ],
            },
        ],
        nextjs: [
            {
                title: "Next.js Request Flow (SSR)",
                steps: [
                    { label: "User Request", icon: "👤" },
                    { label: "Edge/Server receives request", icon: "🌐" },
                    { label: "Server Component renders", icon: "⚙️" },
                    { label: "HTML streamed to client", icon: "📡" },
                    { label: "Client hydrates", icon: "💧" },
                    { label: "Interactive page", icon: "✅" },
                ],
            },
            {
                title: "App Router File Conventions",
                direction: "horizontal" as const,
                steps: [
                    { label: "layout.tsx", icon: "🗂️" },
                    { label: "loading.tsx", icon: "⏳" },
                    { label: "page.tsx", icon: "📄" },
                    { label: "error.tsx", icon: "❌" },
                    { label: "not-found.tsx", icon: "🔍" },
                ],
            },
        ],
        css: [
            {
                title: "CSS Box Model",
                steps: [
                    { label: "Content", description: "text, images — width × height", icon: "📝" },
                    { label: "Padding", description: "Inner space (inside border)", icon: "🟦" },
                    { label: "Border", description: "Visible boundary line", icon: "⬛" },
                    { label: "Margin", description: "Outer space (collapses vertically)", icon: "⬜" },
                ],
            },
            {
                title: "CSS Specificity (Highest → Lowest)",
                steps: [
                    { label: "!important", icon: "🚨" },
                    { label: "Inline styles", description: "style='color:red'", icon: "1️⃣" },
                    { label: "ID selectors", description: "#header", icon: "2️⃣" },
                    { label: "Classes / Attributes / Pseudo-classes", description: ".btn, [type], :hover", icon: "3️⃣" },
                    { label: "Elements / Pseudo-elements", description: "div, p, ::before", icon: "4️⃣" },
                ],
            },
        ],
        browser: [
            {
                title: "Critical Rendering Path",
                steps: [
                    { label: "HTML received", icon: "📄" },
                    { label: "DOM constructed", icon: "🌳" },
                    { label: "CSSOM constructed", description: "Blocks rendering", icon: "🎨" },
                    { label: "Render Tree built", icon: "🌲" },
                    { label: "Layout (Reflow)", description: "Calculate positions & sizes", icon: "📐" },
                    { label: "Paint", description: "Fill pixels", icon: "🖌️" },
                    { label: "Composite", description: "Layer assembly", icon: "🖼️" },
                ],
            },
        ],
    };
    return diagrams[slug] || [];
}

interface TopicPageClientProps {
    topic: Topic;
}

export default function TopicPageClient({ topic }: TopicPageClientProps) {
    const [activeTab, setActiveTab] = useState("questions");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [difficultyFilter, setDifficultyFilter] = useState<string>("All");

    const { questions, mcqs, flashCards } = getTopicData(topic.slug);

    const filteredQuestions =
        difficultyFilter === "All"
            ? questions
            : questions.filter((q) => q.difficulty === difficultyFilter);

    return (
        <div className="min-h-screen pt-16 flex">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex-1 min-w-0">
                {/* Hero Banner */}
                <div className={`relative bg-gradient-to-br ${topic.gradient} py-12 px-6 lg:px-10`}>
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="relative max-w-4xl">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <div className="flex items-center gap-3 mb-3">
                                <span className="text-4xl">{topic.icon}</span>
                                <div>
                                    <p className="text-white/70 text-sm font-medium">{topic.category}</p>
                                    <h1 className="text-3xl sm:text-4xl font-bold text-white">{topic.title}</h1>
                                </div>
                            </div>
                            <p className="text-white/80 max-w-xl mb-5">{topic.description}</p>
                            <div className="flex flex-wrap gap-3">
                                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-full text-white text-sm backdrop-blur-sm">
                                    <BookOpen className="w-3.5 h-3.5" /> {topic.questionCount}+ Questions
                                </span>
                                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-full text-white text-sm backdrop-blur-sm">
                                    <Clock className="w-3.5 h-3.5" /> {topic.estimatedTime}
                                </span>
                                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-full text-white text-sm backdrop-blur-sm">
                                    <BarChart2 className="w-3.5 h-3.5" /> {topic.difficulty}
                                </span>
                                {topic.tags.map((tag) => (
                                    <span key={tag} className="flex items-center gap-1 px-3 py-1.5 bg-white/10 rounded-full text-white text-xs backdrop-blur-sm">
                                        <Tag className="w-3 h-3" /> {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="sticky top-16 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50 px-4 lg:px-10">
                    <div className="flex gap-1 overflow-x-auto py-2">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
                                    activeTab === tab.id
                                        ? "bg-primary text-primary-foreground shadow-sm"
                                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                                )}
                            >
                                <tab.icon className="w-3.5 h-3.5" />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="px-4 lg:px-10 py-8 max-w-5xl">
                    {/* QUESTIONS TAB */}
                    {activeTab === "questions" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="flex flex-wrap items-center gap-3 mb-6">
                                <span className="text-sm text-muted-foreground font-medium">Filter:</span>
                                {["All", "Easy", "Medium", "Hard"].map((d) => (
                                    <button
                                        key={d}
                                        onClick={() => setDifficultyFilter(d)}
                                        className={cn(
                                            "px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                                            difficultyFilter === d
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-secondary text-muted-foreground hover:bg-accent"
                                        )}
                                    >
                                        {d}{" "}
                                        {d !== "All" && (
                                            <span className="opacity-60">
                                                ({questions.filter((q) => q.difficulty === d).length})
                                            </span>
                                        )}
                                    </button>
                                ))}
                                <span className="ml-auto text-sm text-muted-foreground">
                                    {filteredQuestions.length} questions
                                </span>
                            </div>

                            {filteredQuestions.length === 0 ? (
                                <div className="text-center py-16 text-muted-foreground">
                                    <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                    <p>No questions for this topic yet. Check back soon!</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {filteredQuestions.map((q, i) => (
                                        <motion.div
                                            key={q.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04 }}
                                        >
                                            <QuestionCard question={q} />
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* FLASH CARDS TAB */}
                    {activeTab === "flashcards" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            {flashCards.length > 0 ? (
                                <FlashCards cards={flashCards} title={`${topic.title} Flash Cards`} />
                            ) : (
                                <div className="text-center py-16 text-muted-foreground">
                                    <Zap className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                    <p>Flash cards coming soon for {topic.title}!</p>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* MCQ TAB */}
                    {activeTab === "mcq" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            {mcqs.length > 0 ? (
                                <MCQSection mcqs={mcqs} title={`${topic.title} Quiz`} />
                            ) : (
                                <div className="text-center py-16 text-muted-foreground">
                                    <Brain className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                    <p>MCQs coming soon for {topic.title}!</p>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* DIAGRAMS TAB */}
                    {activeTab === "diagrams" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <DiagramsPanel slug={topic.slug} />
                        </motion.div>
                    )}

                    {/* CHEAT SHEET TAB */}
                    {activeTab === "cheatsheet" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <CheatSheet slug={topic.slug} title={topic.title} />
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
