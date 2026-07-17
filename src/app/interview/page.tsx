"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Code2, Database, Server, Globe, Layers, User, ArrowRight, BookOpen } from "lucide-react";

const sections = [
    { id: "html", label: "HTML", icon: Globe, color: "from-orange-500 to-red-500", border: "border-orange-500/30", q: 12, desc: "Semantic HTML, DOM, Forms, Storage, Browser rendering" },
    { id: "css", label: "CSS", icon: Layers, color: "from-blue-500 to-cyan-500", border: "border-blue-500/30", q: 8, desc: "Box model, Flexbox, Grid, Positioning, Display types" },
    { id: "javascript", label: "JavaScript", icon: Code2, color: "from-yellow-400 to-orange-400", border: "border-yellow-500/30", q: 15, desc: "Async/Await, Closures, Event Loop, Promises, Hoisting" },
    { id: "react", label: "React", icon: Code2, color: "from-cyan-400 to-blue-500", border: "border-cyan-500/30", q: 20, desc: "Hooks, Virtual DOM, State, Context, Performance" },
    { id: "node", label: "Node.js & Express", icon: Server, color: "from-green-500 to-emerald-600", border: "border-green-500/30", q: 12, desc: "Event loop, Middleware, REST API, JWT, CORS" },
    { id: "mongodb", label: "MongoDB", icon: Database, color: "from-emerald-500 to-teal-600", border: "border-emerald-500/30", q: 10, desc: "CRUD, Aggregation, Indexing, Mongoose, Schema design" },
    { id: "project", label: "Project & HR", icon: User, color: "from-violet-500 to-purple-600", border: "border-violet-500/30", q: 10, desc: "Fruit shop, Architecture, Auth flow, Tell me about yourself" },
];

export default function InterviewPage() {
    return (
        <div className="min-h-screen pt-20 pb-20">
            {/* Hero */}
            <div className="relative bg-gradient-to-b from-violet-950/20 to-background py-14 px-4 sm:px-6 text-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                </div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-500/10 text-violet-400 rounded-full text-sm font-medium border border-violet-500/20 mb-4">
                        <BookOpen className="w-4 h-4" /> MERN Stack Interview Prep
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        Complete <span className="gradient-text">Interview Guide</span>
                    </h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        All questions with simple, clear answers — exactly how you would explain in an interview.
                        Based on your personal notes + 10 years industry experience.
                    </p>
                    <div className="flex justify-center gap-4 mt-6 flex-wrap">
                        <div className="px-4 py-2 bg-card border border-border rounded-xl text-sm">
                            <span className="font-bold text-violet-400">7</span> Topics
                        </div>
                        <div className="px-4 py-2 bg-card border border-border rounded-xl text-sm">
                            <span className="font-bold text-blue-400">80+</span> Questions
                        </div>
                        <div className="px-4 py-2 bg-card border border-border rounded-xl text-sm">
                            <span className="font-bold text-emerald-400">Flow</span> Diagrams
                        </div>
                        <div className="px-4 py-2 bg-card border border-border rounded-xl text-sm">
                            <span className="font-bold text-yellow-400">Code</span> Examples
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Section Cards */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {sections.map((s, i) => (
                    <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                        <Link href={`/interview/${s.id}`}>
                            <div className={`rounded-2xl border ${s.border} bg-card/60 p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer hover:-translate-y-1`}>
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4 shadow-lg`}>
                                    <s.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{s.label}</h3>
                                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{s.desc}</p>
                                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                                    <span className="text-xs text-muted-foreground">{s.q} questions</span>
                                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* Quick tip */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-10">
                <div className="rounded-2xl bg-gradient-to-r from-violet-500/10 to-blue-500/10 border border-violet-500/20 p-6">
                    <p className="text-sm font-semibold text-violet-400 mb-2">💡 Interview Tip</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        Always answer in this structure: <strong className="text-foreground">Definition → Why we use it → How it works → Code example (if needed)</strong>.
                        Keep answers simple, clear, and confident. If you don&apos;t know something, say &quot;I&apos;m still learning that&quot; — it&apos;s better than guessing.
                    </p>
                </div>
            </div>
        </div>
    );
}
