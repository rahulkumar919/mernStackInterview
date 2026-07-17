"use client";
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, Quote, GitBranch, Lightbulb, Code2, Star } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { topMernQuestions } from "@/data/top-mern-questions";
import { topMernQuestions2 } from "@/data/top-mern-questions-2";
import { topMernQuestions3 } from "@/data/top-mern-questions-3";
import { topMernQuestions4 } from "@/data/top-mern-questions-4";
import { topMernQuestions5 } from "@/data/top-mern-questions-5";
import { topMernQuestions6 } from "@/data/top-mern-questions-6";
import { topMernQuestions7 } from "@/data/top-mern-questions-7";
import { topMernQuestions8 } from "@/data/top-mern-questions-8";
import { cn } from "@/lib/utils";

const ALL_QUESTIONS = [
    ...topMernQuestions,
    ...topMernQuestions2,
    ...topMernQuestions3,
    ...topMernQuestions4,
    ...topMernQuestions5,
    ...topMernQuestions6,
    ...topMernQuestions7,
    ...topMernQuestions8,
];

const CATEGORY_COLORS: Record<string, string> = {
    "JavaScript": "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    "React": "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    "Node.js": "bg-green-500/15 text-green-400 border-green-500/30",
    "MongoDB": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    "HTML & CSS": "bg-orange-500/15 text-orange-400 border-orange-500/30",
};

const DIFF_COLORS: Record<string, string> = {
    Easy: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    Medium: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    Hard: "bg-red-500/15 text-red-400 border-red-500/30",
};

function CopyButton({ code }: { code: string }) {
    const [copied, setCopied] = useState(false);
    return (
        <button onClick={async () => { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 transition-all flex items-center gap-1.5">
            {copied ? "✓ Copied" : "Copy"}
        </button>
    );
}

function QuestionCard({ q, index }: { q: typeof ALL_QUESTIONS[0]; index: number }) {
    const [open, setOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className={cn("rounded-2xl border overflow-hidden transition-all duration-300",
                open ? "border-primary/40 shadow-xl shadow-primary/8" : "border-border/50 bg-card/60 hover:border-border"
            )}
        >
            {/* Header */}
            <button onClick={() => setOpen(!open)}
                className="w-full flex items-start gap-4 p-5 sm:p-6 text-left hover:bg-accent/20 transition-colors group">
                <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 transition-all",
                    open ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary")}>
                    {q.number}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap gap-2 mb-2">
                        <span className={cn("px-2.5 py-0.5 rounded-full text-[11px] font-semibold border", CATEGORY_COLORS[q.category])}>
                            {q.category}
                        </span>
                        <span className={cn("px-2.5 py-0.5 rounded-full text-[11px] font-semibold border", DIFF_COLORS[q.difficulty])}>
                            {q.difficulty}
                        </span>
                    </div>
                    <h3 className="font-bold text-base sm:text-lg group-hover:text-primary transition-colors">
                        {q.title}
                    </h3>
                </div>
                <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 mt-1">
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
            </button>

            {/* Content */}
            <AnimatePresence>
                {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-7 space-y-5">
                            <div className="h-px bg-border/50" />

                            {/* Best Interview Answer */}
                            <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-5">
                                <div className="flex items-center gap-2 mb-3">
                                    <Quote className="w-4 h-4 text-violet-400" />
                                    <span className="text-sm font-bold text-violet-400 uppercase tracking-wide">Best Interview Answer</span>
                                </div>
                                <blockquote className="text-base text-foreground leading-relaxed font-medium border-l-4 border-violet-500 pl-4">
                                    &ldquo;{q.bestAnswer}&rdquo;
                                </blockquote>
                            </div>

                            {/* Real World Context */}
                            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Star className="w-4 h-4 text-emerald-400" />
                                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide">Real World — Fruit Shop Project</span>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">{q.realWorldContext}</p>
                            </div>

                            {/* Code Sections */}
                            {q.sections.map((section, si) => (
                                <div key={si}>
                                    <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                                        <Code2 className="w-4 h-4 text-primary" />
                                        {section.heading}
                                    </h4>
                                    {section.code && (
                                        <div className="rounded-2xl overflow-hidden border border-border/40 mb-3">
                                            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0d1117] border-b border-border/30">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="flex gap-1.5">
                                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                                    </div>
                                                    <span className="text-[11px] text-gray-500 font-mono">javascript</span>
                                                </div>
                                                <CopyButton code={section.code} />
                                            </div>
                                            <SyntaxHighlighter language="javascript" style={oneDark}
                                                customStyle={{ margin: 0, padding: "1.1rem 1.25rem", background: "#0d1117", fontSize: "0.8rem", lineHeight: "1.7" }}
                                                showLineNumbers lineNumberStyle={{ color: "rgba(255,255,255,0.15)", minWidth: "2em" }}>
                                                {section.code.trim()}
                                            </SyntaxHighlighter>
                                        </div>
                                    )}
                                    {section.explanation && (
                                        <p className="text-sm text-muted-foreground leading-relaxed bg-secondary/30 rounded-xl px-4 py-3">
                                            {section.explanation}
                                        </p>
                                    )}
                                </div>
                            ))}

                            {/* Key Takeaway */}
                            <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <GitBranch className="w-4 h-4 text-blue-400" />
                                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wide">Key Takeaway</span>
                                </div>
                                <p className="text-sm text-foreground font-medium leading-relaxed">{q.keyTakeaway}</p>
                            </div>

                            {/* Interview Tip */}
                            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Lightbulb className="w-4 h-4 text-amber-400" />
                                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wide">How to Answer in Interview</span>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">{q.interviewTip}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function TopQuestionsClient() {
    const [search, setSearch] = useState("");
    const [catFilter, setCatFilter] = useState("All");

    const categories = ["All", "JavaScript", "React", "Node.js", "MongoDB", "HTML & CSS"];

    const filtered = useMemo(() =>
        ALL_QUESTIONS.filter(q => {
            const s = search.toLowerCase();
            const matchSearch = !s || q.title.toLowerCase().includes(s) || q.bestAnswer.toLowerCase().includes(s);
            const matchCat = catFilter === "All" || q.category === catFilter;
            return matchSearch && matchCat;
        }),
        [search, catFilter]
    );

    return (
        <div className="min-h-screen pt-20 pb-20">
            {/* Hero */}
            <div className="relative overflow-hidden bg-gradient-to-b from-violet-950/25 to-background py-14 px-4 sm:px-6 text-center">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-yellow-500/8 rounded-full blur-3xl" />
                </div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-yellow-500/10 text-yellow-400 rounded-full text-sm font-bold border border-yellow-500/20 mb-5">
                        🔥 Most Asked in MERN Interviews
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        Top <span className="gradient-text">MERN Stack</span> Questions
                    </h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-6">
                        Best interview answers + real-world examples from a Fruit Shop MERN project.
                        Every answer written like a 10-year experienced developer would explain it.
                    </p>
                    <div className="flex justify-center gap-3 flex-wrap">
                        {[
                            { label: `${ALL_QUESTIONS.length} Questions`, color: "text-violet-400" },
                            { label: "ChatGPT-style Answers", color: "text-blue-400" },
                            { label: "Fruit Shop Examples", color: "text-emerald-400" },
                            { label: "Copy Code", color: "text-yellow-400" },
                        ].map(item => (
                            <div key={item.label} className="px-4 py-2 bg-card border border-border rounded-xl text-sm">
                                <span className={cn("font-bold", item.color)}>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
                {/* Search */}
                <div className="relative mb-5">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type="text" placeholder="Search questions (e.g. closure, useEffect, middleware...)"
                        value={search} onChange={e => setSearch(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 bg-card border border-border rounded-xl text-sm outline-none focus:border-primary/50 transition-colors" />
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {categories.map(c => (
                        <button key={c} onClick={() => setCatFilter(c)}
                            className={cn("px-4 py-2 rounded-full text-sm font-medium transition-all",
                                catFilter === c ? "bg-primary text-primary-foreground shadow-md" : "bg-secondary text-muted-foreground hover:bg-accent")}>
                            {c}
                            <span className="ml-1.5 opacity-60 text-xs">
                                ({c === "All" ? ALL_QUESTIONS.length : ALL_QUESTIONS.filter(q => q.category === c).length})
                            </span>
                        </button>
                    ))}
                </div>

                <p className="text-sm text-muted-foreground mb-5">
                    Showing <span className="font-semibold text-foreground">{filtered.length}</span> questions · Click to expand
                </p>

                {/* Questions */}
                <div className="space-y-3">
                    {filtered.map((q, i) => <QuestionCard key={q.id} q={q} index={i} />)}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-4xl mb-3">🔍</p>
                        <p className="text-muted-foreground">No questions found for &ldquo;{search}&rdquo;</p>
                    </div>
                )}
            </div>
        </div>
    );
}
