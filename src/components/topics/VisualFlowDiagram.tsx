"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

interface FlowStep {
    label: string;
    description?: string;
    color?: string;
    icon?: string;
}

interface VisualFlowDiagramProps {
    title: string;
    steps: FlowStep[];
    direction?: "vertical" | "horizontal";
    animated?: boolean;
}

export default function VisualFlowDiagram({
    title,
    steps,
    direction = "vertical",
    animated = true,
}: VisualFlowDiagramProps) {
    const defaultColors = [
        "from-violet-500/20 to-violet-600/20 border-violet-500/30 text-violet-300",
        "from-blue-500/20 to-blue-600/20 border-blue-500/30 text-blue-300",
        "from-cyan-500/20 to-cyan-600/20 border-cyan-500/30 text-cyan-300",
        "from-emerald-500/20 to-emerald-600/20 border-emerald-500/30 text-emerald-300",
        "from-yellow-500/20 to-yellow-600/20 border-yellow-500/30 text-yellow-300",
        "from-orange-500/20 to-orange-600/20 border-orange-500/30 text-orange-300",
        "from-pink-500/20 to-pink-600/20 border-pink-500/30 text-pink-300",
    ];

    if (direction === "horizontal") {
        return (
            <div className="rounded-2xl border border-border/50 p-6 bg-card/50">
                <h4 className="text-sm font-semibold text-muted-foreground mb-6 flex items-center gap-2">
                    <span className="text-lg">🔄</span> {title}
                </h4>
                <div className="flex flex-wrap items-center gap-3 justify-center">
                    {steps.map((step, i) => {
                        const colorClass = step.color || defaultColors[i % defaultColors.length];
                        return (
                            <React.Fragment key={i}>
                                <motion.div
                                    initial={animated ? { opacity: 0, scale: 0.8 } : {}}
                                    whileInView={animated ? { opacity: 1, scale: 1 } : {}}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15 }}
                                    className={`flex flex-col items-center justify-center px-4 py-3 rounded-xl border bg-gradient-to-br min-w-[100px] text-center ${colorClass}`}
                                >
                                    {step.icon && <span className="text-xl mb-1">{step.icon}</span>}
                                    <span className="text-sm font-semibold">{step.label}</span>
                                    {step.description && (
                                        <span className="text-xs opacity-70 mt-1">{step.description}</span>
                                    )}
                                </motion.div>
                                {i < steps.length - 1 && (
                                    <motion.div
                                        initial={animated ? { opacity: 0 } : {}}
                                        whileInView={animated ? { opacity: 1 } : {}}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.15 + 0.1 }}
                                    >
                                        <ArrowRight className="w-5 h-5 text-muted-foreground" />
                                    </motion.div>
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-border/50 p-6 bg-card/50">
            <h4 className="text-sm font-semibold text-muted-foreground mb-6 flex items-center gap-2">
                <span className="text-lg">🔄</span> {title}
            </h4>
            <div className="flex flex-col items-center gap-0">
                {steps.map((step, i) => {
                    const colorClass = step.color || defaultColors[i % defaultColors.length];
                    return (
                        <React.Fragment key={i}>
                            <motion.div
                                initial={animated ? { opacity: 0, y: 20 } : {}}
                                whileInView={animated ? { opacity: 1, y: 0 } : {}}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className={`w-full max-w-xs flex items-center gap-3 px-5 py-3.5 rounded-xl border bg-gradient-to-r ${colorClass}`}
                            >
                                {step.icon && <span className="text-xl">{step.icon}</span>}
                                <div>
                                    <p className="font-semibold text-sm">{step.label}</p>
                                    {step.description && (
                                        <p className="text-xs opacity-70 mt-0.5">{step.description}</p>
                                    )}
                                </div>
                            </motion.div>
                            {i < steps.length - 1 && (
                                <motion.div
                                    initial={animated ? { opacity: 0 } : {}}
                                    whileInView={animated ? { opacity: 1 } : {}}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15 + 0.1 }}
                                    className="py-1"
                                >
                                    <ArrowDown className="w-5 h-5 text-muted-foreground" />
                                </motion.div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
}
