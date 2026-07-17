"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Target, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InterviewCountdown() {
    const [targetDate, setTargetDate] = useState<Date | null>(null);
    const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Default: 14 days from now
        const stored = localStorage.getItem("interviewDate");
        if (stored) {
            setTargetDate(new Date(stored));
        } else {
            const defaultDate = new Date();
            defaultDate.setDate(defaultDate.getDate() + 14);
            setTargetDate(defaultDate);
            localStorage.setItem("interviewDate", defaultDate.toISOString());
        }
    }, []);

    useEffect(() => {
        if (!targetDate) return;
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate.getTime() - now;
            if (distance < 0) {
                setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }
            setCountdown({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000),
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [targetDate]);

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const date = new Date(e.target.value);
        setTargetDate(date);
        localStorage.setItem("interviewDate", date.toISOString());
    };

    if (!mounted) return null;

    const urgency =
        countdown.days <= 3 ? "text-red-400" :
            countdown.days <= 7 ? "text-yellow-400" :
                "text-emerald-400";

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative rounded-3xl overflow-hidden border border-violet-500/20 bg-gradient-to-br from-violet-950/40 via-background to-blue-950/40 p-8 sm:p-12"
                >
                    {/* Background glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -z-10" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10" />

                    <div className="flex flex-col lg:flex-row items-center gap-8">
                        {/* Left: Content */}
                        <div className="flex-1 text-center lg:text-left">
                            <div className="flex items-center gap-2 justify-center lg:justify-start mb-4">
                                <Target className="w-5 h-5 text-primary" />
                                <span className="text-sm font-medium text-primary">Interview Countdown</span>
                            </div>

                            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                                Your Interview in{" "}
                                <span className={cn("font-extrabold", urgency)}>
                                    {countdown.days} Days
                                </span>
                            </h2>
                            <p className="text-muted-foreground mb-6">
                                Set your interview date and track your preparation progress.
                                {countdown.days <= 7 && countdown.days > 0 && (
                                    <span className="text-yellow-400 font-medium"> Time to focus!</span>
                                )}
                            </p>

                            {/* Date Picker */}
                            <div className="flex flex-col sm:flex-row gap-3">
                                <div className="flex items-center gap-2 px-4 py-2.5 bg-secondary rounded-xl border border-border flex-1">
                                    <Calendar className="w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="date"
                                        onChange={handleDateChange}
                                        defaultValue={targetDate?.toISOString().split("T")[0]}
                                        className="bg-transparent text-sm outline-none flex-1 text-foreground"
                                    />
                                </div>
                                <Button variant="gradient" className="gap-2 shrink-0">
                                    <Bell className="w-4 h-4" />
                                    Set Date
                                </Button>
                            </div>
                        </div>

                        {/* Right: Countdown Display */}
                        <div className="flex gap-3 sm:gap-4">
                            {[
                                { label: "Days", value: countdown.days },
                                { label: "Hours", value: countdown.hours },
                                { label: "Min", value: countdown.minutes },
                                { label: "Sec", value: countdown.seconds },
                            ].map((unit) => (
                                <div key={unit.label} className="text-center">
                                    <motion.div
                                        key={unit.value}
                                        animate={{ scale: [1.05, 1] }}
                                        transition={{ duration: 0.3 }}
                                        className="w-16 sm:w-20 h-16 sm:h-20 bg-secondary/80 backdrop-blur rounded-2xl border border-border/50 flex items-center justify-center mb-2"
                                    >
                                        <span className={cn("text-2xl sm:text-3xl font-bold tabular-nums", urgency)}>
                                            {String(unit.value).padStart(2, "0")}
                                        </span>
                                    </motion.div>
                                    <span className="text-xs text-muted-foreground">{unit.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Progress hints */}
                    <div className="mt-8 pt-8 border-t border-border/30 grid grid-cols-3 gap-4 text-center">
                        {[
                            { label: "Topics Mastered", value: "4", icon: "✅" },
                            { label: "Questions Done", value: "120", icon: "💡" },
                            { label: "Days Streak", value: "3", icon: "🔥" },
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="text-2xl mb-1">{item.icon}</div>
                                <div className="text-lg font-bold">{item.value}</div>
                                <div className="text-xs text-muted-foreground">{item.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function cn(...classes: (string | undefined | false)[]) {
    return classes.filter(Boolean).join(" ");
}
