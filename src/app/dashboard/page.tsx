"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    Trophy, Flame, BookOpen, Bookmark, Clock, BarChart2,
    CheckCircle2, Target, Calendar, TrendingUp, Zap, Star
} from "lucide-react";
import Link from "next/link";
import { topics } from "@/data/topics";
import { javascriptQuestions } from "@/data/javascript-questions";
import { reactQuestions } from "@/data/react-questions";
import { Progress } from "@/components/ui/progress";
import { getLocalStorage, setLocalStorage } from "@/lib/utils";
import { cn } from "@/lib/utils";

const ALL_QUESTIONS = [...javascriptQuestions, ...reactQuestions];

function StatCard({
    icon: Icon, label, value, sub, color,
}: {
    icon: React.ElementType; label: string; value: string | number; sub?: string; color: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-5 border border-border/50"
        >
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", color)}>
                <Icon className="w-5 h-5 text-white" />
            </div>
            <div className="text-2xl font-bold mb-0.5">{value}</div>
            <div className="text-sm font-medium">{label}</div>
            {sub && <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>}
        </motion.div>
    );
}

export default function DashboardPage() {
    const [bookmarks, setBookmarks] = useState<string[]>([]);
    const [completedTopics, setCompletedTopics] = useState<string[]>([]);
    const [streak, setStreak] = useState(3);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        setBookmarks(getLocalStorage<string[]>("bookmarks", []));
        setCompletedTopics(getLocalStorage<string[]>("completedTopics", ["html", "css"]));
    }, []);

    const toggleTopicComplete = (slug: string) => {
        const updated = completedTopics.includes(slug)
            ? completedTopics.filter((s) => s !== slug)
            : [...completedTopics, slug];
        setCompletedTopics(updated);
        setLocalStorage("completedTopics", updated);
    };

    const removeBookmark = (id: string) => {
        const updated = bookmarks.filter((b) => b !== id);
        setBookmarks(updated);
        setLocalStorage("bookmarks", updated);
    };

    const bookmarkedQuestions = ALL_QUESTIONS.filter((q) => bookmarks.includes(q.id));
    const overallProgress = Math.round((completedTopics.length / topics.length) * 100);

    const weeklyActivity = [
        { day: "Mon", questions: 12, color: "bg-violet-500" },
        { day: "Tue", questions: 8, color: "bg-violet-400" },
        { day: "Wed", questions: 15, color: "bg-violet-500" },
        { day: "Thu", questions: 5, color: "bg-violet-300" },
        { day: "Fri", questions: 20, color: "bg-violet-600" },
        { day: "Sat", questions: 10, color: "bg-violet-400" },
        { day: "Sun", questions: 0, color: "bg-secondary" },
    ];

    if (!mounted) return null;

    return (
        <div className="min-h-screen pt-20 pb-20">
            {/* Header */}
            <div className="relative bg-gradient-to-b from-violet-950/20 to-background py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                                <Trophy className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-bold">Revision Dashboard</h1>
                                <p className="text-muted-foreground text-sm">Track your interview preparation progress</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <StatCard icon={Flame} label="Day Streak" value={streak} sub="days in a row" color="bg-orange-500" />
                    <StatCard icon={CheckCircle2} label="Topics Done" value={completedTopics.length} sub={`of ${topics.length} total`} color="bg-emerald-500" />
                    <StatCard icon={Bookmark} label="Bookmarks" value={bookmarks.length} sub="saved questions" color="bg-violet-500" />
                    <StatCard icon={Star} label="Questions Done" value={120} sub="this week" color="bg-blue-500" />
                </div>

                {/* Overall Progress */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card rounded-2xl p-6 border border-border/50"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-primary" />
                            <h2 className="font-semibold">Overall Progress</h2>
                        </div>
                        <span className="text-2xl font-bold gradient-text">{overallProgress}%</span>
                    </div>
                    <Progress value={overallProgress} className="h-3 mb-2" />
                    <p className="text-sm text-muted-foreground">
                        {completedTopics.length} of {topics.length} topics completed
                    </p>
                </motion.div>

                {/* Weekly Activity */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="glass-card rounded-2xl p-6 border border-border/50"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <BarChart2 className="w-5 h-5 text-primary" />
                        <h2 className="font-semibold">This Week&apos;s Activity</h2>
                    </div>
                    <div className="flex items-end justify-between gap-2 h-24">
                        {weeklyActivity.map((day) => (
                            <div key={day.day} className="flex flex-col items-center gap-1 flex-1">
                                <div className="w-full flex items-end justify-center" style={{ height: "80px" }}>
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: day.questions === 0 ? "4px" : `${(day.questions / 20) * 80}px` }}
                                        transition={{ duration: 0.8, delay: 0.2 }}
                                        className={cn("w-full max-w-[36px] rounded-t-md", day.color)}
                                    />
                                </div>
                                <span className="text-xs text-muted-foreground">{day.day}</span>
                                <span className="text-xs font-medium">{day.questions}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Topics Progress */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card rounded-2xl p-6 border border-border/50"
                >
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-primary" />
                            <h2 className="font-semibold">Topic Progress</h2>
                        </div>
                        <span className="text-sm text-muted-foreground">Click to mark complete</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {topics.map((topic) => {
                            const isDone = completedTopics.includes(topic.slug);
                            return (
                                <div
                                    key={topic.id}
                                    className={cn(
                                        "flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all group",
                                        isDone
                                            ? "border-emerald-500/30 bg-emerald-500/5"
                                            : "border-border/50 hover:border-primary/30 hover:bg-accent/30"
                                    )}
                                    onClick={() => toggleTopicComplete(topic.slug)}
                                >
                                    <div
                                        className={cn(
                                            "w-9 h-9 rounded-lg bg-gradient-to-br flex items-center justify-center text-lg shrink-0 shadow-sm",
                                            topic.gradient
                                        )}
                                    >
                                        {topic.icon}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{topic.title}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {topic.questionCount} questions · {topic.estimatedTime}
                                        </p>
                                    </div>
                                    <div className={cn(
                                        "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
                                        isDone ? "border-emerald-500 bg-emerald-500" : "border-border group-hover:border-primary"
                                    )}>
                                        {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Bookmarked Questions */}
                <motion.div
                    id="bookmarks"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="glass-card rounded-2xl p-6 border border-border/50"
                >
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-2">
                            <Bookmark className="w-5 h-5 text-primary" />
                            <h2 className="font-semibold">Saved Questions</h2>
                        </div>
                        <span className="text-sm text-muted-foreground">
                            {bookmarkedQuestions.length} bookmarked
                        </span>
                    </div>

                    {bookmarkedQuestions.length === 0 ? (
                        <div className="text-center py-10">
                            <Bookmark className="w-10 h-10 mx-auto mb-3 text-muted-foreground/30" />
                            <p className="text-muted-foreground text-sm">No bookmarks yet.</p>
                            <p className="text-muted-foreground text-xs mt-1">
                                Click the bookmark icon on any question to save it here.
                            </p>
                            <Link href="/topics/javascript" className="inline-block mt-3">
                                <button className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm hover:bg-primary/20 transition-colors">
                                    Browse Questions
                                </button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {bookmarkedQuestions.map((q) => (
                                <div
                                    key={q.id}
                                    className="flex items-start gap-3 p-3.5 rounded-xl bg-secondary/30 border border-border/30"
                                >
                                    <span className="text-sm mt-0.5">
                                        {q.difficulty === "Easy" ? "🟢" : q.difficulty === "Medium" ? "🟡" : "🔴"}
                                    </span>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium">{q.question}</p>
                                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                                            {q.beginnerAnswer}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => removeBookmark(q.id)}
                                        className="text-muted-foreground hover:text-destructive transition-colors shrink-0 text-xs"
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* Quick Access */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card rounded-2xl p-6 border border-border/50"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <Zap className="w-5 h-5 text-primary" />
                        <h2 className="font-semibold">Quick Access</h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                            { label: "JavaScript", href: "/topics/javascript", icon: "⚡", color: "from-yellow-400/20 to-orange-500/20 border-yellow-500/20" },
                            { label: "React", href: "/topics/react", icon: "⚛️", color: "from-cyan-400/20 to-blue-500/20 border-cyan-500/20" },
                            { label: "Next.js", href: "/topics/nextjs", icon: "▲", color: "from-gray-500/20 to-gray-700/20 border-gray-500/20" },
                            { label: "Machine Coding", href: "/machine-coding", icon: "💻", color: "from-violet-400/20 to-purple-600/20 border-violet-500/20" },
                        ].map((item) => (
                            <Link key={item.label} href={item.href}>
                                <div className={cn(
                                    "flex items-center gap-2 p-3.5 rounded-xl border bg-gradient-to-br transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer",
                                    item.color
                                )}>
                                    <span className="text-xl">{item.icon}</span>
                                    <span className="text-sm font-medium">{item.label}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
