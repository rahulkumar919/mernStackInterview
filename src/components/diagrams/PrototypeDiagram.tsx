"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function PrototypeDiagram() {
    const [lookup, setLookup] = useState<string | null>(null);
    const [foundAt, setFoundAt] = useState<number | null>(null);

    const chain = [
        {
            label: "dog (instance)",
            props: ["name: 'Rex'", "breed: 'Husky'"],
            note: "Own properties",
            color: "border-violet-500 bg-violet-500/10",
            textColor: "text-violet-400",
        },
        {
            label: "Dog.prototype",
            props: ["bark()", "constructor: Dog"],
            note: "Shared methods",
            color: "border-blue-500 bg-blue-500/10",
            textColor: "text-blue-400",
        },
        {
            label: "Animal.prototype",
            props: ["eat()", "breathe()"],
            note: "Inherited from Animal",
            color: "border-cyan-500 bg-cyan-500/10",
            textColor: "text-cyan-400",
        },
        {
            label: "Object.prototype",
            props: ["toString()", "hasOwnProperty()", "valueOf()"],
            note: "Root of all objects",
            color: "border-emerald-500 bg-emerald-500/10",
            textColor: "text-emerald-400",
        },
        {
            label: "null",
            props: ["— end of chain —"],
            note: "Prototype chain ends",
            color: "border-red-500/40 bg-red-500/5",
            textColor: "text-red-400",
        },
    ];

    const searches: Record<string, { foundAt: number; label: string }> = {
        "dog.name": { foundAt: 0, label: "Found on instance (own property)" },
        "dog.bark()": { foundAt: 1, label: "Found on Dog.prototype" },
        "dog.eat()": { foundAt: 2, label: "Found on Animal.prototype" },
        "dog.toString()": { foundAt: 3, label: "Found on Object.prototype" },
        "dog.fly()": { foundAt: 4, label: "Not found → returns undefined" },
    };

    const handleLookup = (prop: string) => {
        setLookup(prop);
        setFoundAt(searches[prop]?.foundAt ?? null);
    };

    return (
        <div className="rounded-2xl border border-border/50 bg-[#0d1117] overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-3 bg-[#161b22] border-b border-border/30">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-sm text-gray-400 font-mono">prototype-chain.js — Interactive Lookup</span>
            </div>

            <div className="p-5 grid md:grid-cols-2 gap-6">
                {/* Chain visualization */}
                <div>
                    <p className="text-xs text-gray-500 font-mono mb-3">// Prototype Chain (top → bottom)</p>
                    <div className="space-y-0">
                        {chain.map((node, i) => {
                            const isFound = foundAt === i;
                            const isSearched = lookup !== null;
                            const isPast = isSearched && foundAt !== null && i < foundAt;
                            const isBeyond = isSearched && foundAt !== null && i > foundAt;

                            return (
                                <div key={node.label}>
                                    <motion.div
                                        animate={{
                                            scale: isFound ? 1.02 : 1,
                                            opacity: isBeyond ? 0.35 : 1,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className={`rounded-xl border p-3.5 transition-all duration-300 ${node.color} ${isFound ? "ring-2 ring-white/30 shadow-lg" : ""} ${isPast ? "opacity-50" : ""}`}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className={`text-xs font-bold ${node.textColor}`}>{node.label}</span>
                                            <span className="text-[10px] text-gray-500">{node.note}</span>
                                            {isFound && (
                                                <motion.span
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30"
                                                >
                                                    ✓ Found!
                                                </motion.span>
                                            )}
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {node.props.map(p => (
                                                <span key={p} className="px-2 py-0.5 bg-white/10 rounded text-[10px] font-mono text-gray-200">
                                                    {p}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.div>
                                    {i < chain.length - 1 && (
                                        <div className="flex justify-center py-1">
                                            <motion.div
                                                animate={{ color: isPast ? "#4ade80" : lookup && !isPast ? "#374151" : "#6b7280" }}
                                                className="text-gray-600 font-mono text-sm"
                                            >
                                                [[Prototype]] ↓
                                            </motion.div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Interactive lookup */}
                <div>
                    <p className="text-xs text-gray-500 font-mono mb-3">// Click to simulate property lookup</p>
                    <div className="space-y-2 mb-4">
                        {Object.keys(searches).map(prop => (
                            <button
                                key={prop}
                                onClick={() => handleLookup(prop)}
                                className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm font-mono transition-all ${lookup === prop
                                        ? "border-violet-500 bg-violet-500/10 text-violet-300"
                                        : "border-white/10 bg-white/5 text-gray-300 hover:border-white/20 hover:bg-white/10"
                                    }`}
                            >
                                {prop}
                            </button>
                        ))}
                    </div>

                    {lookup && foundAt !== null && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`rounded-xl p-4 border ${foundAt < 4 ? "border-emerald-500/30 bg-emerald-500/5" : "border-red-500/30 bg-red-500/5"}`}
                        >
                            <p className={`text-sm font-semibold mb-1 ${foundAt < 4 ? "text-emerald-400" : "text-red-400"}`}>
                                {foundAt < 4 ? "✓ Found" : "✗ Not Found"}
                            </p>
                            <p className="text-xs text-gray-400">{searches[lookup].label}</p>
                            <p className="text-xs text-gray-500 mt-1 font-mono">
                                Checked {foundAt + 1} level{foundAt !== 0 ? "s" : ""} up the chain
                            </p>
                        </motion.div>
                    )}

                    <div className="mt-4 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
                        <p className="text-[11px] text-amber-400 leading-relaxed">
                            💡 JS walks the chain until it finds the property or hits null.
                            Own properties are checked first — they shadow prototype properties.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
