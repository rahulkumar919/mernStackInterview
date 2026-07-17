"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ClosureDiagram() {
    const [step, setStep] = useState(0);

    const steps = [
        {
            title: "Step 1: outer() is called",
            desc: "A new Execution Context is created for outer(). Variable x = 10 lives in its local scope.",
            code: `function outer() {\n  let x = 10; // ← created here\n  function inner() {\n    console.log(x);\n  }\n  return inner;\n}`,
            scopes: [
                { label: "Global Scope", vars: ["outer: fn"], color: "border-gray-500 bg-gray-500/10" },
                { label: "outer() Scope", vars: ["x = 10", "inner: fn"], color: "border-violet-500 bg-violet-500/10", highlight: true },
            ],
        },
        {
            title: "Step 2: inner() is defined",
            desc: "inner() is created INSIDE outer(). It gets a [[Scope]] reference — a backpack that holds outer's variables.",
            code: `function outer() {\n  let x = 10;\n  function inner() { // ← created with [[Scope]]\n    console.log(x);  // references outer's x\n  }\n  return inner;\n}`,
            scopes: [
                { label: "Global Scope", vars: ["outer: fn"], color: "border-gray-500 bg-gray-500/10" },
                { label: "outer() Scope", vars: ["x = 10", "inner: fn"], color: "border-violet-500 bg-violet-500/10" },
                { label: "inner() [[Scope]] (Closure)", vars: ["⬆ ref to x = 10"], color: "border-emerald-500 bg-emerald-500/10", highlight: true },
            ],
        },
        {
            title: "Step 3: outer() returns, but x survives",
            desc: "outer() finishes and is popped from the stack. Normally x would be GC'd — but inner() still holds a reference to it via closure!",
            code: `const myFunc = outer(); // outer() done\n// outer's stack frame is gone\n// BUT x=10 is kept alive because myFunc holds it`,
            scopes: [
                { label: "Global Scope", vars: ["outer: fn", "myFunc: fn (= inner)"], color: "border-gray-500 bg-gray-500/10" },
                { label: "❌ outer() Scope (popped)", vars: ["gone"], color: "border-red-500/40 bg-red-500/5 opacity-50" },
                { label: "🔒 Closure Backpack (alive)", vars: ["x = 10 ← still here!"], color: "border-emerald-500 bg-emerald-500/10", highlight: true },
            ],
        },
        {
            title: "Step 4: myFunc() called — reads x via closure",
            desc: "When myFunc() (= inner) runs, it looks up x in its closure. Finds x = 10. Prints 10. ✅",
            code: `myFunc(); // logs: 10\n// inner looks up: own scope → not found\n// → closure backpack → x = 10 ✓`,
            scopes: [
                { label: "Global Scope", vars: ["myFunc: fn"], color: "border-gray-500 bg-gray-500/10" },
                { label: "🔒 Closure (still alive)", vars: ["x = 10"], color: "border-emerald-500 bg-emerald-500/10" },
                { label: "inner() Execution", vars: ["looks up x → 10 ✓"], color: "border-blue-500 bg-blue-500/10", highlight: true },
            ],
        },
    ];

    const current = steps[step];

    return (
        <div className="rounded-2xl border border-border/50 bg-[#0d1117] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 bg-[#161b22] border-b border-border/30">
                <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-sm text-gray-400 font-mono">closure-scope-chain.js</span>
                </div>
            </div>

            {/* Step pills */}
            <div className="flex gap-2 px-5 py-3 border-b border-border/20 flex-wrap">
                {steps.map((s, i) => (
                    <button
                        key={i}
                        onClick={() => setStep(i)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${step === i ? "bg-violet-500 text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
                    >
                        Step {i + 1}
                    </button>
                ))}
            </div>

            <div className="p-5 grid md:grid-cols-2 gap-5">
                {/* Code panel */}
                <div>
                    <p className="text-xs text-gray-500 font-mono mb-2">// {current.title}</p>
                    <p className="text-xs text-gray-400 mb-3 leading-relaxed">{current.desc}</p>
                    <pre className="text-xs font-mono text-emerald-300 bg-black/40 rounded-xl p-4 overflow-x-auto leading-relaxed border border-white/5">
                        {current.code}
                    </pre>
                </div>

                {/* Scope chain visual */}
                <div>
                    <p className="text-xs text-gray-500 font-mono mb-3">// Scope Chain Visualization</p>
                    <div className="space-y-2">
                        {current.scopes.map((scope, i) => (
                            <motion.div
                                key={scope.label}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`rounded-xl border p-3 transition-all duration-300 ${scope.color} ${scope.highlight ? "ring-2 ring-white/20 scale-[1.02]" : ""}`}
                                style={{ marginLeft: `${i * 16}px` }}
                            >
                                <p className="text-[11px] font-bold text-white mb-1.5">{scope.label}</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {scope.vars.map(v => (
                                        <span key={v} className="px-2 py-0.5 bg-white/10 rounded text-[10px] font-mono text-gray-200">
                                            {v}
                                        </span>
                                    ))}
                                </div>
                                {i < current.scopes.length - 1 && (
                                    <p className="text-[10px] text-gray-600 mt-1.5">↑ outer scope reference</p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="px-5 pb-4">
                <div className="rounded-xl bg-amber-500/5 border border-amber-500/20 p-3">
                    <p className="text-[11px] text-amber-400">
                        💡 <strong>Memory note:</strong> Closures keep variables alive as long as the function reference exists.
                        Large data in closures = potential memory leak if not cleaned up.
                    </p>
                </div>
            </div>
        </div>
    );
}
