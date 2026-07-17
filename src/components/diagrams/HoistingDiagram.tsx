"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function HoistingDiagram() {
    const [phase, setPhase] = useState<"creation" | "execution">("creation");

    const varBehavior = [
        { type: "var", creation: "Hoisted + initialized as undefined", execution: "Value assigned at declaration line", color: "border-yellow-500 bg-yellow-500/10 text-yellow-300", risk: "⚠️ Can read before declare (gets undefined)" },
        { type: "let / const", creation: "Hoisted BUT in Temporal Dead Zone (TDZ)", execution: "Value assigned at declaration line", color: "border-blue-500 bg-blue-500/10 text-blue-300", risk: "✅ ReferenceError if accessed in TDZ" },
        { type: "function declaration", creation: "Fully hoisted — name + body available", execution: "Already available everywhere in scope", color: "border-emerald-500 bg-emerald-500/10 text-emerald-300", risk: "✅ Can call before declaration" },
        { type: "function expression / arrow", creation: "Variable hoisted (as var/let/const)", execution: "Function body assigned at runtime", color: "border-red-500 bg-red-500/10 text-red-300", risk: "❌ TypeError if called before (with var) / ReferenceError (with let)" },
    ];

    return (
        <div className="rounded-2xl border border-border/50 bg-[#0d1117] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 bg-[#161b22] border-b border-border/30">
                <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-sm text-gray-400 font-mono">hoisting-phases.js</span>
                </div>
                {/* Phase toggle */}
                <div className="flex gap-1 bg-white/5 rounded-lg p-1">
                    {(["creation", "execution"] as const).map(p => (
                        <button
                            key={p}
                            onClick={() => setPhase(p)}
                            className={`px-3 py-1 rounded-md text-xs font-medium transition-all capitalize ${phase === p ? "bg-violet-500 text-white" : "text-gray-400 hover:text-white"}`}
                        >
                            {p} Phase
                        </button>
                    ))}
                </div>
            </div>

            <div className="p-5">
                {/* Phase explanation */}
                <motion.div
                    key={phase}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-5 rounded-xl bg-white/5 border border-white/10 p-4"
                >
                    {phase === "creation" ? (
                        <div>
                            <p className="text-sm font-bold text-violet-400 mb-1">🔍 Creation Phase (before any code runs)</p>
                            <p className="text-xs text-gray-300 leading-relaxed">
                                JavaScript engine scans the entire scope and registers all declarations.
                                <code className="text-yellow-300 mx-1">var</code> gets initialized to <code className="text-yellow-300">undefined</code>.
                                <code className="text-blue-300 mx-1">let</code>/<code className="text-blue-300">const</code> are put in the TDZ (exist but not accessible).
                                Function declarations get their full body.
                            </p>
                        </div>
                    ) : (
                        <div>
                            <p className="text-sm font-bold text-emerald-400 mb-1">⚡ Execution Phase (code runs line by line)</p>
                            <p className="text-xs text-gray-300 leading-relaxed">
                                Code runs top to bottom. Variables get their actual values when the assignment line is reached.
                                <code className="text-blue-300 mx-1">let</code>/<code className="text-blue-300">const</code> exit the TDZ and become accessible.
                                Function expressions get their function body assigned.
                            </p>
                        </div>
                    )}
                </motion.div>

                {/* Code example */}
                <div className="grid md:grid-cols-2 gap-4 mb-5">
                    <div>
                        <p className="text-[11px] text-gray-500 font-mono mb-2">// What you write:</p>
                        <pre className="text-[11px] font-mono text-gray-200 bg-black/40 rounded-xl p-4 border border-white/5 leading-relaxed">
                            {`console.log(x);    // ?
console.log(y);    // ?
sayHi();           // ?
greet();           // ?

var x = 5;
let y = 10;

function sayHi() {
  console.log('Hi!');
}

var greet = function() {
  console.log('Hey!');
};`}
                        </pre>
                    </div>
                    <div>
                        <p className="text-[11px] text-gray-500 font-mono mb-2">// What the engine sees ({phase} phase):</p>
                        <pre className={`text-[11px] font-mono bg-black/40 rounded-xl p-4 border border-white/5 leading-relaxed ${phase === "creation" ? "text-yellow-200" : "text-emerald-200"}`}>
                            {phase === "creation"
                                ? `// CREATION PHASE hoisting:
var x;          // → undefined
// let y in TDZ  → ⚡ TDZ
function sayHi() { ... } // ✅ full
var greet;      // → undefined

// Nothing executes yet!`
                                : `// EXECUTION runs line by line:
console.log(x);  // undefined (hoisted)
console.log(y);  // 💥 ReferenceError (TDZ)
sayHi();         // "Hi!" ✅ (fully hoisted)
greet();         // 💥 TypeError (not fn yet)

x = 5;           // x gets value
// y exits TDZ   → y = 10
// greet = fn    → now callable`}
                        </pre>
                    </div>
                </div>

                {/* Types table */}
                <div className="space-y-2">
                    <p className="text-xs text-gray-500 font-mono">// Hoisting behavior by declaration type</p>
                    {varBehavior.map((v, i) => (
                        <motion.div
                            key={v.type}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className={`rounded-xl border p-3 ${v.color}`}
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div className="flex-1">
                                    <code className="text-xs font-bold font-mono">{v.type}</code>
                                    <p className="text-[11px] text-gray-400 mt-0.5">
                                        {phase === "creation" ? v.creation : v.execution}
                                    </p>
                                </div>
                                <span className="text-[10px] text-gray-400 shrink-0 text-right max-w-[160px] leading-relaxed">{v.risk}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
