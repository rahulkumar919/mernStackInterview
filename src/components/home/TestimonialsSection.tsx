"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-14"
            >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                    Developers Who{" "}
                    <span className="gradient-text">Cracked It</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                    Real stories from developers who landed their dream roles using this platform.
                </p>
            </motion.div>

            {/* Testimonials grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((t, i) => (
                    <motion.div
                        key={t.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="glass-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 relative group"
                    >
                        {/* Quote icon */}
                        <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />

                        {/* Stars */}
                        <div className="flex gap-1 mb-4">
                            {Array.from({ length: t.rating }).map((_, j) => (
                                <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>

                        {/* Content */}
                        <p className="text-sm text-muted-foreground leading-relaxed mb-6 relative z-10">
                            &ldquo;{t.content}&rdquo;
                        </p>

                        {/* Outcome badge */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20 mb-4">
                            🎉 {t.outcome}
                        </div>

                        {/* Author */}
                        <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                                {t.avatar}
                            </div>
                            <div>
                                <p className="text-sm font-semibold">{t.name}</p>
                                <p className="text-xs text-muted-foreground">
                                    {t.role} @ {t.company}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
