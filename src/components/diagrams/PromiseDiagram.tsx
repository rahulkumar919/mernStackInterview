"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";

const PROMISE_STEPS = [
    {
        state: "PENDING",
        color: "border-yellow-500 bg-yellow-500/10 text-yellow-400",
        dot: "bg-yellow-500",
        description: "Promise created. async operation in progress (fetch, timer, etc.)",
        icon: "⏳",
        code: "const p = new Promise((resolve, reject) => {\n  fetch('/api/data') // async op...\n});",
    },
    {
        state: "SETTLED",
        color: "border-gray-500 bg-gray-500/10 text-gray-400",
        dot: "bg-gray-500",
        description: "Operation completes. Promise either resolves OR rejects (never both).",
        icon: "⚡",
        code: "// One of these will be called:\nresolve(data);  // success path\nreject(error);  // failure path",
    },
    {
        state: "FULFILLED ✓",
        color: "border-emerald-500 bg-emerald-500/10 text-emerald-400",
        dot: "bg-emerald-500",
        description: "resolve(value) was called. .then() callbacks are queued as microtasks.",
        icon: "✅",
        code: "promise\n  .then(data => console.log(data))\n  .then(result => doNext(result));",
    },
    {
        state: "REJECTED ✗",
        color: "border-red-500 bg-red-500/10 text-red-400",
        dot: "bg-red-500",
        description: "reject(reason) was called. .catch() handler runs. Uncaught = console error.",
        icon: "❌",
        code: "promise\n  .catch(err => console.error(err))\n  .finally(() => setLoading(false));",
    },
];

const COMBINATORS = [
    { name: "Promise.all([])", desc: "Resolves when ALL resolve. Rejects on first rejection.", icon: "🤝", color: "text-blue-400" },
    { name: "Promise.allSettled([])", desc: "Waits for ALL to settle. Never rejects. Returns array of results.", icon: "🔍", color: "text-violet-400" },
    { name: "Promise.race([])", desc: "Resolves/rejects with the FIRST settled promise.", icon: "🏁", color: "text-orange-400" },
    { name: "Promise.any([])", desc: "Resolves with first FULFILLED. Rejects only if all reject.", icon: "⚡", color: "text-emerald-400" },
];

export default function PromiseDiagram() {
    const [activeState, setActiveState] = useState(0);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        if (!playing) return;
        if (activeState >= 2) { setPlaying(false); return; }
        const t = setTimeout(() => setActiveState(s => s + 1), 1500);
        return () => clearTimeout(t);
    }, [playing, activeState]);

    return (
        <div className="space-y-4">
            {/* State machine diagram */}
            <div className="rounded-2xl border border-border/50 bg-[#0d1117] overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 bg-[#161b22] border-b border-border/30">
                    <div className="flex items-center gap-3">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="text-sm text-gray-400 font-mono">promise-state-machine.js</span>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => { setActiveState(0); setPlaying(false); }} className="p-1.5 rounded hover:bg-white/10 text-gray-400">
                            <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => setPlaying(p => !p)} className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 text-xs">
                            <Play className="w-3 h-3" /> {playing ? "Pause" : "Animate"}
                        </button>
                    </div>
                </div>

                <div className="p-5">
                    {/* State boxes with arrows */}
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-0 mb-5 overflow-x-auto">
                        {/* Pending */}
                        <motion.div
                            animate={{ scale: activeState === 0 ? 1.05 : 1 }}
                            onClick={() => setActiveState(0)}
                            className={`shrink-0 rounded-xl border px-4 py-3 text-center cursor-pointer transition-all ${activeState === 0 ? PROMISE_STEPS[0].color + " ring-2 ring-yellow-500/30" : "border-white/10 bg-white/5 text-gray-400"}`}
                        >
                            <div className="text-2xl mb-1">⏳</div>
                            <p className="text-xs font-bold">PENDING</p>
                        </motion.div>

                        {/* Arrow to settled */}
                        <div className="sm:flex-1 flex items-center justify-center py-2 sm:py-0">
                            <div className="hidden sm:block w-full h-px bg-gradient-to-r from-yellow-500/50 to-gray-500/50 relative">
                                <span className="absolute right-0 -top-2 text-gray-500">▶</span>
                            </div>
                            <span className="sm:hidden text-gray-600">↓</span>
                        </div>

                        {/* Settled (fork) */}
                        <div className="shrink-0 flex flex-col gap-2">
                            {/* Fulfilled */}
                            <motion.div
                                animate={{ scale: activeState === 2 ? 1.05 : 1 }}
                                onClick={() => setActiveState(2)}
                                className={`rounded-xl border px-4 py-3 text-center cursor-pointer transition-all ${activeState === 2 ? PROMISE_STEPS[2].color + " ring-2 ring-emerald-500/30" : "border-white/10 bg-white/5 text-gray-400"}`}
                            >
                                <div className="text-2xl mb-1">✅</div>
                                <p className="text-xs font-bold">FULFILLED</p>
                                <p className="text-[10px] text-gray-500">resolve(value)</p>
                            </motion.div>
                            {/* Rejected */}
                            <motion.div
                                animate={{ scale: activeState === 3 ? 1.05 : 1 }}
                                onClick={() => setActiveState(3)}
                                className={`rounded-xl border px-4 py-3 text-center cursor-pointer transition-all ${activeState === 3 ? PROMISE_STEPS[3].color + " ring-2 ring-red-500/30" : "border-white/10 bg-white/5 text-gray-400"}`}
                            >
                                <div className="text-2xl mb-1">❌</div>
                                <p className="text-xs font-bold">REJECTED</p>
                                <p className="text-[10px] text-gray-500">reject(reason)</p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Detail panel */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeState}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="grid sm:grid-cols-2 gap-4"
                        >
                            <div className={`rounded-xl border p-4 ${PROMISE_STEPS[activeState].color}`}>
                                <p className="text-xs font-bold mb-1">{PROMISE_STEPS[activeState].state}</p>
                                <p className="text-xs text-gray-300 leading-relaxed">{PROMISE_STEPS[activeState].description}</p>
                            </div>
                            <pre className="text-[11px] font-mono text-emerald-300 bg-black/40 rounded-xl p-4 overflow-x-auto leading-relaxed border border-white/5">
                                {PROMISE_STEPS[activeState].code}
                            </pre>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Combinators */}
            <div className="rounded-2xl border border-border/50 bg-[#0d1117] overflow-hidden">
                <div className="px-5 py-3 bg-[#161b22] border-b border-border/30">
                    <span className="text-sm text-gray-400 font-mono">// Promise Combinators — when to use which</span>
                </div>
                <div className="p-4 grid sm:grid-cols-2 gap-3">
                    {COMBINATORS.map((c) => (
                        <div key={c.name} className="rounded-xl bg-white/5 border border-white/10 p-3">
                            <div className="flex items-center gap-2 mb-1.5">
                                <span>{c.icon}</span>
                                <code className={`text-xs font-mono font-bold ${c.color}`}>{c.name}</code>
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">{c.desc}</p>
                        </div>
                    ))}
                </div>
                <div className="px-4 pb-4">
                    <pre className="text-[11px] font-mono text-blue-300 bg-black/30 rounded-xl p-4 border border-white/5 overflow-x-auto">
                        {`// Real usage comparison
const [user, posts] = await Promise.all([
  fetchUser(id),   // if one fails → whole thing fails
  fetchPosts(id),
]);

const results = await Promise.allSettled([
  fetchUser(id),   // never throws, check each result
  fetchPosts(id),
]);
results.forEach(r => {
  if (r.status === 'fulfilled') use(r.value);
  else handle(r.reason);
});`}
                    </pre>
                </div>
            </div>
        </div>
    );
}
