"use client";
import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, ArrowLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import QuestionAnswerCard from "./QuestionAnswerCard";
import { jsQuestions, jsMoreQuestions } from "@/data/js-interview-questions";
import { reactInterviewQuestions, reactMoreQuestions } from "@/data/react-interview-questions";
import { nodeExpressQuestions, nodeMoreQuestions } from "@/data/node-express-questions";
import { mongodbQuestions } from "@/data/mongodb-questions";
import { projectQuestions } from "@/data/project-questions";
import { htmlInterviewQuestions, cssInterviewQuestions } from "@/data/all-interview-questions";
import type { IQ } from "@/data/js-interview-questions";
import { cn } from "@/lib/utils";

const META: Record<string, { label: string; icon: string; gradient: string; desc: string }> = {
    html: { label: "HTML", icon: "🌐", gradient: "from-orange-500 to-red-500", desc: "Structure, semantic elements, DOM, storage, browser rendering" },
    css: { label: "CSS", icon: "🎨", gradient: "from-blue-500 to-cyan-500", desc: "Box model, Flexbox, Grid, positioning, display types" },
    javascript: { label: "JavaScript", icon: "⚡", gradient: "from-yellow-400 to-orange-400", desc: "Async, closures, event loop, hoisting, this keyword, promises" },
    react: { label: "React", icon: "⚛️", gradient: "from-cyan-400 to-blue-500", desc: "Hooks, Virtual DOM, state, context, performance optimization" },
    node: { label: "Node.js & Express", icon: "🟢", gradient: "from-green-500 to-emerald-600", desc: "Middleware, REST API, JWT auth, CORS, routing" },
    mongodb: { label: "MongoDB", icon: "🍃", gradient: "from-emerald-500 to-teal-600", desc: "CRUD, aggregation, indexing, Mongoose, schema design" },
    project: { label: "Project & HR", icon: "💼", gradient: "from-violet-500 to-purple-600", desc: "Fruit shop project, architecture, auth flow, HR questions" },
};

// Convert html/css question format to IQ format
function toIQ(q: { id: string; question: string; category: string; difficulty: "Easy" | "Medium" | "Hard"; answer: string; keyPoints: string[]; codeExample?: string; flowDiagram?: string[]; tip?: string }): IQ {
    return {
        id: q.id,
        q: q.question,
        category: q.category,
        difficulty: q.difficulty,
        answer: q.answer,
        points: q.keyPoints,
        code: q.codeExample,
        flow: q.flowDiagram,
        tip: q.tip,
    };
}

function getQuestions(topic: string): IQ[] {
    switch (topic) {
        case "html": return htmlInterviewQuestions.map(toIQ);
        case "css": return cssInterviewQuestions.map(toIQ);
        case "javascript": return [...jsQuestions, ...jsMoreQuestions];
        case "react": return [...reactInterviewQuestions, ...reactMoreQuestions];
        case "node": return [...nodeExpressQuestions, ...nodeMoreQuestions];
        case "mongodb": return mongodbQuestions;
        case "project": return projectQuestions;
        default: return [];
    }
}

export default function InterviewTopicClient({ topic }: { topic: string }) {
    const meta = META[topic];
    const allQuestions = getQuestions(topic);
    const [search, setSearch] = useState("");
    const [diffFilter, setDiffFilter] = useState("All");
    const [catFilter, setCatFilter] = useState("All");

    const categories = useMemo(() => {
        const cats = [...new Set(allQuestions.map(q => q.category))];
        return ["All", ...cats];
    }, [allQuestions]);

    const filtered = useMemo(() =>
        allQuestions.filter(q => {
            const matchSearch = search === "" || q.q.toLowerCase().includes(search.toLowerCase()) || q.answer.toLowerCase().includes(search.toLowerCase());
            const matchDiff = diffFilter === "All" || q.difficulty === diffFilter;
            const matchCat = catFilter === "All" || q.category === catFilter;
            return matchSearch && matchDiff && matchCat;
        }),
        [allQuestions, search, diffFilter, catFilter]
    );

    return (
        <div className="min-h-screen pt-16 pb-20">
            {/* Banner */}
            <div className={`relative bg-gradient-to-br ${meta.gradient} py-10 px-6 lg:px-12`}>
                <div className="absolute inset-0 bg-black/45" />
                <div className="relative max-w-4xl">
                    <Link href="/interview" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Interview Prep
                    </Link>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-4xl">{meta.icon}</span>
                        <h1 className="text-3xl sm:text-4xl font-bold text-white">{meta.label}</h1>
                    </div>
                    <p className="text-white/75 max-w-xl">{meta.desc}</p>
                    <div className="flex flex-wrap gap-3 mt-4">
                        <span className="px-3 py-1.5 bg-white/15 backdrop-blur rounded-full text-white text-xs">
                            {allQuestions.length} Questions
                        </span>
                        <span className="px-3 py-1.5 bg-white/15 backdrop-blur rounded-full text-white text-xs">
                            {allQuestions.filter(q => q.difficulty === "Easy").length} Easy · {allQuestions.filter(q => q.difficulty === "Medium").length} Medium · {allQuestions.filter(q => q.difficulty === "Hard").length} Hard
                        </span>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
                {/* Search */}
                <div className="relative mb-5">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search questions..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-card border border-border rounded-xl text-sm outline-none focus:border-primary/50 transition-colors"
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {["All", "Easy", "Medium", "Hard"].map(d => (
                        <button key={d} onClick={() => setDiffFilter(d)}
                            className={cn("px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                                diffFilter === d ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-accent")}>
                            {d}
                        </button>
                    ))}
                    <div className="w-px bg-border/50 mx-1" />
                    {categories.map(c => (
                        <button key={c} onClick={() => setCatFilter(c)}
                            className={cn("px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                                catFilter === c ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "bg-secondary text-muted-foreground hover:bg-accent")}>
                            {c}
                        </button>
                    ))}
                </div>

                {/* Count */}
                <p className="text-sm text-muted-foreground mb-6">
                    Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {allQuestions.length} questions
                </p>

                {/* Questions */}
                {filtered.length === 0 ? (
                    <div className="text-center py-16 text-muted-foreground">
                        <p className="text-4xl mb-3">🔍</p>
                        <p>No questions found for &ldquo;{search}&rdquo;</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filtered.map((q, i) => (
                            <QuestionAnswerCard key={q.id} question={q} index={i} />
                        ))}
                    </div>
                )}

                {/* Navigation to next topic */}
                <div className="mt-12 grid grid-cols-2 gap-3">
                    {Object.entries(META).map(([key, val]) => key !== topic && (
                        <Link key={key} href={`/interview/${key}`}>
                            <div className="flex items-center gap-2 p-3 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-accent/30 transition-all group text-sm">
                                <span>{val.icon}</span>
                                <span className="font-medium text-sm">{val.label}</span>
                                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground ml-auto group-hover:translate-x-0.5 transition-transform" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
