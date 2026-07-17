"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MCQ {
    id: string;
    question: string;
    options: string[];
    correct: number;
    explanation: string;
}

interface MCQSectionProps {
    mcqs: MCQ[];
    title?: string;
}

export default function MCQSection({ mcqs, title = "MCQ Quiz" }: MCQSectionProps) {
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [submitted, setSubmitted] = useState(false);
    const [currentQ, setCurrentQ] = useState(0);

    const handleAnswer = (questionId: string, optionIndex: number) => {
        if (submitted) return;
        setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    };

    const correct = mcqs.filter((q) => answers[q.id] === q.correct).length;
    const score = Math.round((correct / mcqs.length) * 100);

    const reset = () => {
        setAnswers({});
        setSubmitted(false);
        setCurrentQ(0);
    };

    const currentMCQ = mcqs[currentQ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">🧠 {title}</h3>
                {submitted && (
                    <Button variant="ghost" size="sm" onClick={reset} className="gap-2">
                        <RotateCcw className="w-4 h-4" />
                        Reset
                    </Button>
                )}
            </div>

            {/* Score (submitted) */}
            <AnimatePresence>
                {submitted && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={cn(
                            "rounded-2xl p-6 text-center border",
                            score >= 80
                                ? "bg-emerald-500/10 border-emerald-500/30"
                                : score >= 60
                                    ? "bg-yellow-500/10 border-yellow-500/30"
                                    : "bg-red-500/10 border-red-500/30"
                        )}
                    >
                        <Trophy className={cn(
                            "w-10 h-10 mx-auto mb-3",
                            score >= 80 ? "text-emerald-400" : score >= 60 ? "text-yellow-400" : "text-red-400"
                        )} />
                        <p className="text-3xl font-bold mb-1">{score}%</p>
                        <p className="text-sm text-muted-foreground">
                            {correct} / {mcqs.length} correct —{" "}
                            {score >= 80 ? "Excellent! 🎉" : score >= 60 ? "Good job! Keep going 💪" : "Keep practicing 📚"}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Question Navigation (non-submitted) */}
            {!submitted && (
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Question {currentQ + 1} of {mcqs.length}</span>
                    <div className="w-32 h-1.5 bg-secondary rounded-full">
                        <div
                            className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full transition-all"
                            style={{ width: `${((currentQ + 1) / mcqs.length) * 100}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Questions */}
            {submitted ? (
                // Show all questions with answers
                <div className="space-y-6">
                    {mcqs.map((q, qi) => (
                        <div key={q.id} className="rounded-2xl border border-border/50 p-5">
                            <p className="font-medium mb-4 text-sm">{qi + 1}. {q.question}</p>
                            <div className="space-y-2">
                                {q.options.map((option, i) => {
                                    const userAnswer = answers[q.id];
                                    const isCorrect = i === q.correct;
                                    const isSelected = userAnswer === i;
                                    return (
                                        <div
                                            key={i}
                                            className={cn(
                                                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all",
                                                isCorrect ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400" :
                                                    isSelected && !isCorrect ? "bg-red-500/10 border border-red-500/30 text-red-400" :
                                                        "bg-secondary/50 border border-transparent"
                                            )}
                                        >
                                            {isCorrect ? <CheckCircle2 className="w-4 h-4 shrink-0" /> :
                                                isSelected ? <XCircle className="w-4 h-4 shrink-0" /> :
                                                    <span className="w-4 h-4 shrink-0" />}
                                            {option}
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="mt-3 p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                                <p className="text-xs text-amber-400 font-medium mb-1">Explanation</p>
                                <p className="text-xs text-muted-foreground">{q.explanation}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                // Show one question at a time
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentMCQ.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="rounded-2xl border border-border/50 p-5 sm:p-6"
                    >
                        <p className="font-medium mb-5">{currentMCQ.question}</p>
                        <div className="space-y-2.5">
                            {currentMCQ.options.map((option, i) => {
                                const isSelected = answers[currentMCQ.id] === i;
                                return (
                                    <button
                                        key={i}
                                        onClick={() => handleAnswer(currentMCQ.id, i)}
                                        className={cn(
                                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-left transition-all border",
                                            isSelected
                                                ? "border-primary bg-primary/10 text-primary"
                                                : "border-border/50 bg-secondary/30 hover:border-primary/30 hover:bg-primary/5"
                                        )}
                                    >
                                        <span className={cn(
                                            "w-6 h-6 rounded-full border text-xs flex items-center justify-center font-medium shrink-0 transition-all",
                                            isSelected
                                                ? "border-primary bg-primary text-primary-foreground"
                                                : "border-border"
                                        )}>
                                            {String.fromCharCode(65 + i)}
                                        </span>
                                        {option}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Navigation */}
                        <div className="flex justify-between mt-6">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
                                disabled={currentQ === 0}
                            >
                                Previous
                            </Button>
                            {currentQ < mcqs.length - 1 ? (
                                <Button
                                    variant="gradient"
                                    size="sm"
                                    onClick={() => setCurrentQ(currentQ + 1)}
                                    disabled={answers[currentMCQ.id] === undefined}
                                >
                                    Next Question
                                </Button>
                            ) : (
                                <Button
                                    variant="gradient"
                                    size="sm"
                                    onClick={() => setSubmitted(true)}
                                    disabled={Object.keys(answers).length < mcqs.length}
                                >
                                    Submit Quiz
                                </Button>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            )}
        </div>
    );
}
