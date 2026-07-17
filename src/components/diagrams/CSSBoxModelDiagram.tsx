"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function CSSBoxModelDiagram() {
    const [hovered, setHovered] = useState<string | null>(null);

    const layers = [
        { id: "margin", label: "MARGIN", size: "Outside space (collapses vertically)", color: "bg-orange-900/40 border-orange-500", textColor: "text-orange-300", value: "16px", px: "p-8" },
        { id: "border", label: "BORDER", size: "Visible boundary (adds to size in content-box)", color: "bg-yellow-900/40 border-yellow-500", textColor: "text-yellow-300", value: "2px solid", px: "p-5" },
        { id: "padding", label: "PADDING", size: "Inner space (inside border, same bg as content)", color: "bg-green-900/40 border-green-500", textColor: "text-green-300", value: "16px", px: "p-5" },
        { id: "content", label: "CONTENT", size: "width × height — actual text/image area", color: "bg-blue-900/60 border-blue-500", textColor: "text-blue-300", value: "200×100px", px: "p-4" },
    ];

    const info: Record<string, { desc: string; tip: string; boxContent: string }> = {
        margin: {
            desc: "Transparent space OUTSIDE the border. Separates elements from each other. Vertical margins between adjacent siblings collapse (the larger one wins).",
            tip: "margin: auto on left/right centers a block element horizontally.",
            boxContent: "margin: 16px;\n/* shorthand: top right bottom left */\nmargin: 8px 16px;\nmargin: 8px 16px 8px 16px;",
        },
        border: {
            desc: "Visible (or invisible) line around the padding. Part of the box in content-box model. Included in width/height with border-box.",
            tip: "box-sizing: border-box makes width include padding + border. Always use this!",
            boxContent: "border: 2px solid #8b5cf6;\nborder-radius: 8px;\n/* with border-box: width stays fixed */",
        },
        padding: {
            desc: "Transparent space INSIDE the border. Has the same background color as the content area. Pushes content away from the border.",
            tip: "Use padding for clickable areas (buttons). Use margin for spacing between elements.",
            boxContent: "padding: 16px;\n/* inline elements: left/right padding works\n   top/bottom padding does NOT affect layout */",
        },
        content: {
            desc: "The actual content area — where text, images, and child elements live. Sized by width and height properties.",
            tip: "With content-box (default): total width = width + padding + border. With border-box: width = total box size.",
            boxContent: "width: 200px;\nheight: 100px;\n/* or */\nmax-width: 100%;\nmin-height: 200px;",
        },
    };

    return (
        <div className="rounded-2xl border border-border/50 bg-[#0d1117] overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-3 bg-[#161b22] border-b border-border/30">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-sm text-gray-400 font-mono">css-box-model.css — Hover layers</span>
            </div>

            <div className="p-5 grid md:grid-cols-2 gap-6">
                {/* Visual box */}
                <div className="flex items-center justify-center py-4">
                    <div className="relative">
                        {layers.map((layer, i) => (
                            <motion.div
                                key={layer.id}
                                animate={{ scale: hovered === layer.id ? 1.03 : 1 }}
                                onMouseEnter={() => setHovered(layer.id)}
                                onMouseLeave={() => setHovered(null)}
                                className={`rounded border-2 cursor-pointer transition-all duration-200 ${layer.color} ${layer.px} ${hovered === layer.id ? "ring-2 ring-white/20" : ""}`}
                            >
                                {/* Label in corner */}
                                <div className={`absolute top-1 left-2 text-[9px] font-bold uppercase tracking-wider ${layer.textColor} opacity-70`}>
                                    {layer.label} ({layer.value})
                                </div>
                                {i === layers.length - 1 && (
                                    <div className="text-center">
                                        <p className="text-sm text-blue-300 font-mono">Hello World</p>
                                        <p className="text-[10px] text-blue-400/60">200×100px content</p>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Info panel */}
                <div>
                    <p className="text-xs text-gray-500 font-mono mb-3">// Hover a layer to learn more</p>
                    {hovered ? (
                        <motion.div
                            key={hovered}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`rounded-xl border p-4 mb-3 ${layers.find(l => l.id === hovered)?.color}`}
                        >
                            <p className={`text-sm font-bold mb-2 uppercase ${layers.find(l => l.id === hovered)?.textColor}`}>
                                {hovered}
                            </p>
                            <p className="text-xs text-gray-300 leading-relaxed mb-2">{info[hovered].desc}</p>
                            <p className="text-[11px] text-amber-400">💡 {info[hovered].tip}</p>
                        </motion.div>
                    ) : (
                        <div className="rounded-xl border border-white/10 bg-white/5 p-4 mb-3">
                            <p className="text-xs text-gray-400">← Hover a box layer to see details</p>
                        </div>
                    )}

                    {hovered && (
                        <motion.pre
                            key={hovered + "code"}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-[11px] font-mono text-emerald-300 bg-black/40 rounded-xl p-3 border border-white/5 overflow-x-auto"
                        >
                            {info[hovered].boxContent}
                        </motion.pre>
                    )}

                    {/* box-sizing comparison */}
                    <div className="mt-3 rounded-xl bg-white/5 border border-white/10 p-3">
                        <p className="text-[11px] font-mono text-violet-400 mb-2">// box-sizing critical difference</p>
                        <div className="space-y-1.5">
                            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-2">
                                <code className="text-[10px] text-red-300">content-box (default)</code>
                                <p className="text-[10px] text-gray-500">width:200px + padding:20px + border:2px = 244px actual</p>
                            </div>
                            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-2">
                                <code className="text-[10px] text-emerald-300">border-box ← ALWAYS USE THIS</code>
                                <p className="text-[10px] text-gray-500">width:200px INCLUDING padding + border = 200px actual</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
