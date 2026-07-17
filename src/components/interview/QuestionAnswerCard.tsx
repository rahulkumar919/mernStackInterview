"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Lightbulb, GitBranch, Copy, Check } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { IQ } from "@/data/js-interview-questions";
import { cn } from "@/lib/utils";

const diffColors = {
    Easy: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    Medium: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    Hard: "bg-red-500/15 text-red-400 border-red-500/30",
};

interface Props { question: IQ; index: number; }

export default function QuestionAnswerCard({ question: q, index }: Props) {
    const [open, setOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        if (!q.code) return;
        await navigator.clipboard.writeText(q.code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className={cn(
                "rounded-2xl border overflow-hidden transition-all duration-300",
                open ? "border-primary/30 shadow-lg shadow-primary/5" : "border-border/50 bg-card/60"
            )}
        >
            {/* Question Header */}
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-start gap-4 p-5 text-left hover:bg-accent/20 transition-colors group"
            >
                {/* Number badge */}
                <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",
                    open ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                )}>
                    {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap gap-2 mb-1.5">
                        <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold border", diffColors[q.difficulty])}>
                            {q.difficulty}
                        </span>
                        <span className="px-2 py-0.5 bg-secondary rounded-full text-[11px] text-muted-foreground">
                            {q.category}
                        </span>
                    </div>
                    <p className="font-semibold text-sm sm:text-base leading-snug group-hover:text-primary transition-colors">
                        {q.q}
                    </p>
                </div>

                <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0 mt-1">
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
            </button>

            {/* Answer */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-6 space-y-4">
                            <div className="h-px bg-border/50" />

                            {/* Main Answer */}
                            <div className="rounded-xl bg-violet-500/5 border border-violet-500/20 p-4">
                                <p className="text-xs font-bold text-violet-400 mb-2 uppercase tracking-wide">Answer</p>
                                <p className="text-sm text-foreground leading-relaxed">{q.answer}</p>
                            </div>

                            {/* Key Points */}
                            {q.points && q.points.length > 0 && (
                                <div className="rounded-xl bg-blue-500/5 border border-blue-500/20 p-4">
                                    <p className="text-xs font-bold text-blue-400 mb-3 uppercase tracking-wide">Key Points to Remember</p>
                                    <ul className="space-y-1.5">
                                        {q.points.map((point, i) => (
                                            <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                                                <span className="text-blue-400 shrink-0 font-bold">→</span>
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Flow Diagram */}
                            {q.flow && q.flow.length > 0 && (
                                <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/20 p-4">
                                    <div className="flex items-center gap-2 mb-3">
                                        <GitBranch className="w-4 h-4 text-emerald-400" />
                                        <p className="text-xs font-bold text-emerald-400 uppercase tracking-wide">Flow / How It Works</p>
                                    </div>
                                    <div className="flex flex-col gap-0">
                                        {q.flow.map((step, i) => (
                                            <div key={i} className="flex flex-col items-start">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-[10px] font-bold text-emerald-400 shrink-0">
                                                        {i + 1}
                                                    </div>
                                                    <span className="text-sm text-muted-foreground">{step}</span>
                                                </div>
                                                {i < q.flow!.length - 1 && (
                                                    <div className="ml-3 w-px h-4 bg-emerald-500/20" />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Code Example */}
                            {q.code && (
                                <div>
                                    <div className="rounded-2xl overflow-hidden border border-border/50">
                                        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f0f1a] border-b border-border/30">
                                            <div className="flex items-center gap-3">
                                                <div className="flex gap-1.5">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                                </div>
                                                <span className="text-[11px] text-muted-foreground font-mono">example.js</span>
                                            </div>
                                            <button onClick={copy} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-all">
                                                {copied ? <><Check className="w-3 h-3 text-emerald-400" /><span className="text-emerald-400">Copied!</span></> : <><Copy className="w-3 h-3" /><span>Copy</span></>}
                                            </button>
                                        </div>
                                        <SyntaxHighlighter
                                            language="javascript"
                                            style={oneDark}
                                            customStyle={{ margin: 0, padding: "1rem", background: "#0d1117", fontSize: "0.78rem", lineHeight: "1.7" }}
                                            showLineNumbers
                                            lineNumberStyle={{ color: "rgba(255,255,255,0.2)", minWidth: "2em" }}
                                        >
                                            {q.code.trim()}
                                        </SyntaxHighlighter>
                                    </div>
                                </div>
                            )}

                            {/* Interview Tip */}
                            {q.tip && (
                                <div className="rounded-xl bg-amber-500/5 border border-amber-500/20 p-4">
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <Lightbulb className="w-4 h-4 text-amber-400" />
                                        <p className="text-xs font-bold text-amber-400 uppercase tracking-wide">Interview Tip</p>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{q.tip}</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
