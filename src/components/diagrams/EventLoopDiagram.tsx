"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw, StepForward } from "lucide-react";

const STEPS = [
    {
        id: 0,
        title: "1. Synchronous Code Runs",
        description: "console.log('start') is pushed onto the Call Stack and executed immediately.",
        callStack: ["console.log('start')"],
        webApis: [],
        macroQueue: [],
        microQueue: [],
        output: ["start"],
        highlight: "callStack",
    },
    {
        id: 1,
        title: "2. setTimeout Registered",
        description: "setTimeout(cb, 0) is handed off to the Web APIs timer. It does NOT block the Call Stack.",
        callStack: ["setTimeout(cb, 0)"],
        webApis: ["Timer (0ms)"],
        macroQueue: [],
        microQueue: [],
        output: ["start"],
        highlight: "webApis",
    },
    {
        id: 2,
        title: "3. Promise Microtask Queued",
        description: "Promise.resolve().then(cb) — the .then() callback goes into the Microtask Queue immediately.",
        callStack: ["Promise.resolve().then()"],
        webApis: ["Timer (0ms)"],
        macroQueue: [],
        microQueue: ["Promise callback"],
        output: ["start"],
        highlight: "microQueue",
    },
    {
        id: 3,
        title: "4. More Sync Code",
        description: "console.log('end') executes synchronously. Call stack clears after this.",
        callStack: ["console.log('end')"],
        webApis: ["Timer (0ms) ✓"],
        macroQueue: ["setTimeout callback"],
        microQueue: ["Promise callback"],
        output: ["start", "end"],
        highlight: "callStack",
    },
    {
        id: 4,
        title: "5. Microtasks Drain First",
        description: "Call stack is empty. Event Loop checks Microtask Queue FIRST — drains it completely before macrotasks.",
        callStack: ["Promise callback"],
        webApis: [],
        macroQueue: ["setTimeout callback"],
        microQueue: [],
        output: ["start", "end", "Promise (microtask)"],
        highlight: "microQueue",
    },
    {
        id: 5,
        title: "6. Macrotask Runs",
        description: "Microtask queue is empty. Event Loop now picks ONE macrotask from the Task Queue.",
        callStack: ["setTimeout callback"],
        webApis: [],
        macroQueue: [],
        microQueue: [],
        output: ["start", "end", "Promise (microtask)", "setTimeout (macrotask)"],
        highlight: "macroQueue",
    },
];

const BOX_COLORS: Record<string, string> = {
    callStack: "border-violet-500 bg-violet-500/10",
    webApis: "border-blue-500 bg-blue-500/10",
    macroQueue: "border-orange-500 bg-orange-500/10",
    microQueue: "border-emerald-500 bg-emerald-500/10",
    output: "border-gray-500 bg-gray-500/10",
};

const HIGHLIGHT_COLORS: Record<string, string> = {
    callStack: "ring-2 ring-violet-500 shadow-lg shadow-violet-500/30",
    webApis: "ring-2 ring-blue-500 shadow-lg shadow-blue-500/30",
    macroQueue: "ring-2 ring-orange-500 shadow-lg shadow-orange-500/30",
    microQueue: "ring-2 ring-emerald-500 shadow-lg shadow-emerald-500/30",
};

export default function EventLoopDiagram() {
    const [step, setStep] = useState(0);
    const [playing, setPlaying] = useState(false);

    const current = STEPS[step];

    useEffect(() => {
        if (!playing) return;
        if (step >= STEPS.length - 1) { setPlaying(false); return; }
        const t = setTimeout(() => setStep(s => s + 1), 1800);
        return () => clearTimeout(t);
    }, [playing, step]);

    const reset = () => { setStep(0); setPlaying(false); };
    const next = () => { if (step < STEPS.length - 1) setStep(s => s + 1); };

    return (
        <div className="rounded-2xl border border-border/50 bg-[#0d1117] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 bg-[#161b22] border-b border-border/30">
                <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-sm text-gray-400 font-mono">event-loop.js — Interactive</span>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={reset} className="p-1.5 rounded-md hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                        <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={next} disabled={step >= STEPS.length - 1} className="p-1.5 rounded-md hover:bg-white/10 text-gray-400 hover:text-white transition-colors disabled:opacity-30">
                        <StepForward className="w-3.5 h-3.5" />
                    </button>
                    <button
                        onClick={() => setPlaying(p => !p)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-violet-500 hover:bg-violet-600 text-white text-xs font-medium transition-colors"
                    >
                        <Play className="w-3 h-3" />
                        {playing ? "Pause" : "Play"}
                    </button>
                </div>
            </div>

            {/* Step indicator */}
            <div className="px-5 py-3 border-b border-border/20">
                <div className="flex gap-1.5 mb-2">
                    {STEPS.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => { setStep(i); setPlaying(false); }}
                            className={`h-1.5 flex-1 rounded-full transition-all ${i === step ? "bg-violet-500" : i < step ? "bg-violet-500/40" : "bg-white/10"}`}
                        />
                    ))}
                </div>
                <div className="flex items-start gap-2">
                    <span className="text-xs font-mono text-violet-400 shrink-0 mt-0.5">Step {step + 1}/{STEPS.length}</span>
                    <div>
                        <p className="text-sm font-semibold text-white">{current.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{current.description}</p>
                    </div>
                </div>
            </div>

            {/* Diagram */}
            <div className="p-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { key: "callStack", label: "📋 Call Stack", items: current.callStack, desc: "LIFO — sync code runs here" },
                    { key: "webApis", label: "🌐 Web APIs", items: current.webApis, desc: "Timer, fetch, DOM events" },
                    { key: "microQueue", label: "⚡ Microtask Queue", items: current.microQueue, desc: "Promises, queueMicrotask" },
                    { key: "macroQueue", label: "📬 Macrotask Queue", items: current.macroQueue, desc: "setTimeout, setInterval" },
                ].map(({ key, label, items, desc }) => (
                    <div
                        key={key}
                        className={`rounded-xl border p-3 transition-all duration-300 ${BOX_COLORS[key]} ${current.highlight === key ? HIGHLIGHT_COLORS[key] : ""}`}
                    >
                        <p className="text-xs font-bold text-white mb-0.5">{label}</p>
                        <p className="text-[10px] text-gray-500 mb-2">{desc}</p>
                        <div className="min-h-[40px] space-y-1">
                            <AnimatePresence mode="popLayout">
                                {items.map((item, i) => (
                                    <motion.div
                                        key={item + i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10, scale: 0.8 }}
                                        transition={{ duration: 0.3 }}
                                        className="px-2 py-1 bg-white/10 rounded text-[11px] font-mono text-white border border-white/10"
                                    >
                                        {item}
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {items.length === 0 && (
                                <p className="text-[10px] text-gray-600 italic">empty</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Output */}
            <div className="mx-5 mb-5 rounded-xl border border-gray-700 bg-black/30 p-3">
                <p className="text-[11px] text-gray-500 font-mono mb-2">// Console Output</p>
                <div className="flex flex-wrap gap-2">
                    <AnimatePresence>
                        {current.output.map((line, i) => (
                            <motion.span
                                key={line + i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded text-[11px] font-mono text-emerald-400"
                            >
                                {line}
                            </motion.span>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Legend */}
            <div className="px-5 pb-4">
                <p className="text-[10px] text-gray-600 font-mono">
                    💡 Key Rule: Microtasks (Promises) drain <strong className="text-gray-400">completely</strong> before any Macrotask (setTimeout) runs — even setTimeout(fn, 0)
                </p>
            </div>
        </div>
    );
}
