"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FlashCard {
    front: string;
    back: string;
    category?: string;
}

interface FlashCardsProps {
    cards: FlashCard[];
    title?: string;
}

export default function FlashCards({ cards, title = "Flash Cards" }: FlashCardsProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const [shuffledCards, setShuffledCards] = useState(cards);

    const current = shuffledCards[currentIndex];

    const next = () => {
        setFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % shuffledCards.length);
        }, 150);
    };

    const prev = () => {
        setFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + shuffledCards.length) % shuffledCards.length);
        }, 150);
    };

    const shuffle = () => {
        const shuffled = [...shuffledCards].sort(() => Math.random() - 0.5);
        setShuffledCards(shuffled);
        setCurrentIndex(0);
        setFlipped(false);
    };

    const reset = () => {
        setCurrentIndex(0);
        setFlipped(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    🃏 {title}
                </h3>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                        {currentIndex + 1} / {shuffledCards.length}
                    </span>
                    <Button variant="ghost" size="icon" onClick={shuffle}>
                        <Shuffle className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={reset}>
                        <RotateCcw className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            {/* Progress */}
            <div className="w-full h-1.5 bg-secondary rounded-full">
                <div
                    className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / shuffledCards.length) * 100}%` }}
                />
            </div>

            {/* Card */}
            <div
                className="cursor-pointer select-none"
                onClick={() => setFlipped(!flipped)}
                style={{ perspective: "1000px" }}
            >
                <motion.div
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.5, type: "spring", damping: 20 }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="relative w-full h-56 sm:h-64"
                >
                    {/* Front */}
                    <div
                        className="absolute inset-0 rounded-2xl border border-border/50 bg-gradient-to-br from-violet-500/10 to-blue-500/10 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center"
                        style={{ backfaceVisibility: "hidden" }}
                    >
                        <span className="text-xs text-primary font-medium mb-4 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                            {current?.category || "Question"} — Tap to reveal
                        </span>
                        <p className="text-lg font-semibold leading-relaxed">{current?.front}</p>
                    </div>

                    {/* Back */}
                    <div
                        className="absolute inset-0 rounded-2xl border border-primary/30 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center"
                        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                    >
                        <span className="text-xs text-emerald-400 font-medium mb-4 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                            Answer
                        </span>
                        <p className="text-sm text-muted-foreground leading-relaxed">{current?.back}</p>
                    </div>
                </motion.div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4">
                <Button variant="outline" size="icon" onClick={prev}>
                    <ChevronLeft className="w-4 h-4" />
                </Button>

                <div className="flex gap-1.5">
                    {shuffledCards.slice(
                        Math.max(0, currentIndex - 2),
                        Math.min(shuffledCards.length, currentIndex + 3)
                    ).map((_, i) => {
                        const realIndex = Math.max(0, currentIndex - 2) + i;
                        return (
                            <button
                                key={realIndex}
                                onClick={() => { setCurrentIndex(realIndex); setFlipped(false); }}
                                className={`w-2 h-2 rounded-full transition-all ${realIndex === currentIndex
                                        ? "bg-primary w-4"
                                        : "bg-secondary hover:bg-muted-foreground"
                                    }`}
                            />
                        );
                    })}
                </div>

                <Button variant="outline" size="icon" onClick={next}>
                    <ChevronRight className="w-4 h-4" />
                </Button>
            </div>

            <p className="text-center text-xs text-muted-foreground">
                Click the card to flip it
            </p>
        </div>
    );
}
