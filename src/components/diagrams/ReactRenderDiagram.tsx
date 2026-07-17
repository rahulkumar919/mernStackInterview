"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";

const PHASES = [
    {
        id: "trigger",
        label: "1. Trigger",
        icon: "⚡",
        color: "border-yellow-500 bg-yellow-500/10 text-yellow-400",
        desc: "State change, prop change, or forceUpdate() causes a re-render trigger.",
        detail: "setState(newVal), dispatch(action), parent re-renders, context value changes",
    },
    {
        id: "render",
        label: "2. Render Phase",
        icon: "🔄",
        color: "border-violet-500 bg-violet-500/10 text-violet-400",
        desc: "React calls your component function to get the new JSX description. PURE — no side effects.",
        detail: "Component function runs → returns new React element tree → React compares with previous",
    },
    {
        id: "diff",
        label: "3. Reconciliation (Diffing)",
        icon: "🔍",
        color: "border-blue-500 bg-blue-500/10 text-blue-400",
        desc: "React's diffing algorithm (Fiber) compares old vs new virtual DOM trees in O(n) time.",
        detail: "Same type → update props. Different type → unmount + remount. Keys → identify stable items",
    },
    {
        id: "commit",
        label: "4. Commit Phase",
        icon: "📝",
        color: "border-orange-500 bg-orange-500/10 text-orange-400",
        desc: "React applies the minimal changes to the real DOM. This is the only phase that touches the DOM.",
        detail: "Before paint: useLayoutEffect runs. DOM mutations applied. After paint: useEffect runs.",
    },
    {
        id: "paint",
        label: "5. Browser Paint",
        icon: "🎨",
        color: "border-emerald-500 bg-emerald-500/10 text-emerald-400",
        desc: "Browser paints the updated pixels to screen. User sees the new UI.",
        detail: "useEffect cleanup from previous render, then new useEffect callbacks fire asynchronously.",
    },
];

export default function ReactRenderDiagram() {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(false);

    React.useEffect(() => {
        if (!playing) return;
        if (active >= PHASES.length - 1) { setPlaying(false); return; }
        const t = setTimeout(() => setActive(s => s + 1), 1400);
        return () => clearTimeout(t);
    }, [playing, active]);

    return (
        <div className="rounded-2xl border border-border/50 bg-[#0d1117] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 bg-[#161b22] border-b border-border/30">
                <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-sm text-gray-400 font-mono">react-render-cycle.js</span>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => { setActive(0); setPlaying(false); }} className="p-1.5 rounded hover:bg-white/10 text-gray-400">
                        <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => { setPlaying(p => !p); if (active >= PHASES.length - 1) setActive(0); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 text-xs">
                        <Play className="w-3 h-3" /> {playing ? "Pause" : "Animate"}
                    </button>
                </div>
            </div>

            {/* Phase pipeline */}
            <div className="p-5">
                <div className="flex flex-col sm:flex-row items-stretch gap-2 mb-5 overflow-x-auto">
                    {PHASES.map((phase, i) => (
                        <React.Fragment key={phase.id}>
                            <motion.button
                                animate={{ scale: active === i ? 1.04 : 1, opacity: active < i ? 0.5 : 1 }}
                                onClick={() => { setActive(i); setPlaying(false); }}
                                className={`flex-1 rounded-xl border p-3 text-center transition-all duration-300 cursor-pointer min-w-[100px] ${phase.color} ${active === i ? "ring-2 ring-white/20 shadow-lg" : ""}`}
                            >
                                <div className="text-xl mb-1">{phase.icon}</div>
                                <p className="text-[11px] font-bold leading-tight">{phase.label}</p>
                            </motion.button>
                            {i < PHASES.length - 1 && (
                                <div className="flex items-center justify-center sm:rotate-0 rotate-90">
                                    <motion.span
                                        animate={{ color: active > i ? "#a78bfa" : "#374151" }}
                                        className="text-gray-700 font-mono text-lg"
                                    >→</motion.span>
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Detail panel */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className={`rounded-xl border p-4 ${PHASES[active].color}`}
                    >
                        <p className="text-sm font-bold mb-1.5">{PHASES[active].label}: {PHASES[active].icon}</p>
                        <p className="text-xs text-gray-200 leading-relaxed mb-2">{PHASES[active].desc}</p>
                        <p className="text-[11px] text-gray-400 leading-relaxed border-t border-white/10 pt-2">{PHASES[active].detail}</p>
                    </motion.div>
                </AnimatePresence>

                {/* Code annotations */}
                <pre className="mt-4 text-[11px] font-mono text-blue-200 bg-black/40 rounded-xl p-4 border border-white/5 overflow-x-auto leading-relaxed">
                    {`function MyComponent({ count }) {      // ← Render phase: function called
  // 🔄 RENDER: runs on every re-render (keep pure!)

  const doubled = count * 2;           // ← computed during render

  useLayoutEffect(() => {              // ← Commit phase (before paint, sync)
    // Measure DOM, sync mutations
  }, [count]);

  useEffect(() => {                    // ← After paint (async)
    // Data fetching, subscriptions
    return () => cleanup();            // ← Cleanup on next render or unmount
  }, [count]);

  return <div>{doubled}</div>;         // ← Returns React element (not real DOM)
}`}
                </pre>

                <div className="mt-3 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
                    <p className="text-[11px] text-amber-400 leading-relaxed">
                        💡 <strong>Key insight:</strong> The "Render phase" doesn't touch the DOM — it's pure calculation.
                        Only the "Commit phase" makes actual DOM changes. This lets React pause, restart, or abandon renders safely (Concurrent Mode).
                    </p>
                </div>
            </div>
        </div>
    );
}
