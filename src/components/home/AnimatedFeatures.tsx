"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, BookOpen, Brain, Code2, Layers, Trophy } from "lucide-react";

const features = [
    {
        icon: BookOpen,
        title: "500+ Interview Questions",
        description: "Carefully curated questions across 14 topics with beginner, professional, and real-project answers.",
        gradient: "from-blue-500/20 to-cyan-500/20",
        iconColor: "text-blue-400",
        borderColor: "border-blue-500/20",
    },
    {
        icon: Zap,
        title: "Animated Diagrams",
        description: "Visual flow diagrams for Event Loop, React rendering, Critical Rendering Path, and more.",
        gradient: "from-yellow-500/20 to-orange-500/20",
        iconColor: "text-yellow-400",
        borderColor: "border-yellow-500/20",
    },
    {
        icon: Brain,
        title: "MCQ Quizzes",
        description: "Test your knowledge with 20–30 multiple choice questions per topic. Instant explanations.",
        gradient: "from-violet-500/20 to-purple-500/20",
        iconColor: "text-violet-400",
        borderColor: "border-violet-500/20",
    },
    {
        icon: Code2,
        title: "Machine Coding Challenges",
        description: "Build real components: Todo, Counter, Accordion, Infinite Scroll, Debounced Search and more.",
        gradient: "from-emerald-500/20 to-teal-500/20",
        iconColor: "text-emerald-400",
        borderColor: "border-emerald-500/20",
    },
    {
        icon: Layers,
        title: "Flash Cards",
        description: "Flip-card style revision for quick concept refresh. Shuffle mode. Progress tracking.",
        gradient: "from-pink-500/20 to-rose-500/20",
        iconColor: "text-pink-400",
        borderColor: "border-pink-500/20",
    },
    {
        icon: Trophy,
        title: "Cheat Sheets",
        description: "One-page summaries for every topic — syntax, key concepts, and best practices at a glance.",
        gradient: "from-amber-500/20 to-yellow-500/20",
        iconColor: "text-amber-400",
        borderColor: "border-amber-500/20",
    },
];

export default function AnimatedFeatures() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-14"
            >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                    Everything You Need to{" "}
                    <span className="gradient-text">Succeed</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                    Not just a Q&A list — a complete interview preparation system designed to help
                    you understand deeply, not just memorize.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, i) => (
                    <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        whileHover={{ y: -4 }}
                        className={`rounded-2xl border bg-gradient-to-br ${feature.gradient} ${feature.borderColor} p-6 group cursor-default`}
                    >
                        <div className={`w-11 h-11 rounded-xl bg-black/20 flex items-center justify-center mb-4 ${feature.iconColor}`}>
                            <feature.icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-semibold text-base mb-2 group-hover:text-foreground transition-colors">
                            {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
