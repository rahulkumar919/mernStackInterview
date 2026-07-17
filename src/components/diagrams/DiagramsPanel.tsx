"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EventLoopDiagram from "./EventLoopDiagram";
import ClosureDiagram from "./ClosureDiagram";
import PromiseDiagram from "./PromiseDiagram";
import HoistingDiagram from "./HoistingDiagram";
import ReactRenderDiagram from "./ReactRenderDiagram";
import CSSBoxModelDiagram from "./CSSBoxModelDiagram";
import VisualFlowDiagram from "@/components/topics/VisualFlowDiagram";

interface DiagramTab {
    id: string;
    label: string;
    icon: string;
    component: React.ReactNode;
}

const JS_DIAGRAMS: DiagramTab[] = [
    { id: "event-loop", label: "Event Loop", icon: "🔄", component: <EventLoopDiagram /> },
    { id: "closures", label: "Closures", icon: "🔒", component: <ClosureDiagram /> },
    { id: "promises", label: "Promises", icon: "⚡", component: <PromiseDiagram /> },
    { id: "hoisting", label: "Hoisting", icon: "⬆️", component: <HoistingDiagram /> },
    {
        id: "scope-chain", label: "Scope Chain", icon: "🔭",
        component: (
            <VisualFlowDiagram
                title="Scope Chain Lookup"
                steps={[
                    { label: "Local Scope", description: "Variable looked up here first (own scope)", icon: "🔍" },
                    { label: "Closure / Outer Scope", description: "If not found, check enclosing function", icon: "🔒" },
                    { label: "Module Scope", description: "ES module-level variables", icon: "📦" },
                    { label: "Global Scope", description: "window (browser) / globalThis", icon: "🌍" },
                    { label: "ReferenceError", description: "Not found anywhere → throws error", icon: "❌" },
                ]}
            />
        ),
    },
    {
        id: "this-keyword", label: "this Binding", icon: "👉",
        component: (
            <VisualFlowDiagram
                title="How 'this' is Determined (in order)"
                steps={[
                    { label: "1. Arrow Function?", description: "Lexical this — inherits from enclosing scope. No own this.", icon: "➡️" },
                    { label: "2. new Keyword?", description: "this = newly created object", icon: "🆕" },
                    { label: "3. call / apply / bind?", description: "this = explicitly passed first argument", icon: "📞" },
                    { label: "4. Object Method?", description: "this = the object before the dot (obj.method())", icon: "🏠" },
                    { label: "5. Default Binding", description: "Strict mode: undefined. Sloppy: window/global", icon: "🌐" },
                ]}
            />
        ),
    },
];

const REACT_DIAGRAMS: DiagramTab[] = [
    { id: "render-cycle", label: "Render Cycle", icon: "🔄", component: <ReactRenderDiagram /> },
    {
        id: "virtual-dom", label: "Virtual DOM", icon: "🌳",
        component: (
            <VisualFlowDiagram
                title="Virtual DOM Reconciliation"
                steps={[
                    { label: "State / Props Change", description: "A change is triggered in the component", icon: "⚡" },
                    { label: "Component Re-renders", description: "React calls the component function again", icon: "🔄" },
                    { label: "New Virtual DOM Created", description: "A new JavaScript object tree is built", icon: "🌱" },
                    { label: "Diffing Algorithm (Fiber)", description: "React compares old tree vs new tree in O(n)", icon: "🔍" },
                    { label: "Minimal Patch Calculated", description: "Only changed parts are identified", icon: "📋" },
                    { label: "Real DOM Updated", description: "Only the diff is applied to the actual DOM", icon: "✅" },
                ]}
            />
        ),
    },
    {
        id: "useeffect-lifecycle", label: "useEffect", icon: "⚙️",
        component: (
            <VisualFlowDiagram
                direction="horizontal"
                title="useEffect Execution Timeline"
                steps={[
                    { label: "Mount", description: "Component added to DOM", icon: "🐣" },
                    { label: "Effect runs", description: "After first paint", icon: "⚡" },
                    { label: "Re-render", description: "Deps change → cleanup → re-run", icon: "🔄" },
                    { label: "Cleanup runs", description: "Before next effect or unmount", icon: "🧹" },
                    { label: "Unmount", description: "Final cleanup runs", icon: "💀" },
                ]}
            />
        ),
    },
    {
        id: "hooks-rules", label: "Hooks Rules", icon: "🪝",
        component: (
            <VisualFlowDiagram
                title="Rules of Hooks (why they matter)"
                steps={[
                    { label: "Hooks called in same order every render", description: "React tracks hooks by their ORDER in the array", icon: "🔢" },
                    { label: "Never call in loops / conditions", description: "Would break the order — React wouldn't know which state is which", icon: "❌" },
                    { label: "Never call in nested functions", description: "Must be at top level of the component or custom hook", icon: "⬆️" },
                    { label: "Only call from React functions", description: "Components or custom hooks — not regular JS functions", icon: "⚛️" },
                ]}
            />
        ),
    },
];

const CSS_DIAGRAMS: DiagramTab[] = [
    { id: "box-model", label: "Box Model", icon: "📦", component: <CSSBoxModelDiagram /> },
    {
        id: "flexbox", label: "Flexbox", icon: "↔️",
        component: (
            <VisualFlowDiagram
                direction="horizontal"
                title="Flexbox Axis System"
                steps={[
                    { label: "flex-direction: row", description: "Main axis → horizontal. Cross axis ↓ vertical.", icon: "↔️" },
                    { label: "justify-content", description: "Aligns along MAIN axis (horizontal in row)", icon: "↔️" },
                    { label: "align-items", description: "Aligns along CROSS axis (vertical in row)", icon: "↕️" },
                    { label: "flex-wrap", description: "Allows items to wrap to next line", icon: "↩️" },
                    { label: "gap", description: "Space between items (replaces margin hacks)", icon: "↔️" },
                ]}
            />
        ),
    },
    {
        id: "specificity", label: "Specificity", icon: "⚖️",
        component: (
            <VisualFlowDiagram
                title="CSS Specificity (highest wins)"
                steps={[
                    { label: "!important", description: "Overrides everything — avoid unless absolutely necessary", icon: "🚨" },
                    { label: "Inline styles", description: "style='color:red' — specificity (1,0,0,0)", icon: "1️⃣" },
                    { label: "ID selectors #id", description: "(0,1,0,0) — very high, use sparingly", icon: "2️⃣" },
                    { label: "Classes .class / [attr] / :hover", description: "(0,0,1,0) — preferred for styling", icon: "3️⃣" },
                    { label: "Elements p, div / ::before", description: "(0,0,0,1) — lowest specificity", icon: "4️⃣" },
                ]}
            />
        ),
    },
];

const BROWSER_DIAGRAMS: DiagramTab[] = [
    {
        id: "critical-path", label: "Critical Path", icon: "🏎️",
        component: (
            <VisualFlowDiagram
                title="Critical Rendering Path"
                steps={[
                    { label: "HTML → DOM", description: "Parser tokenizes HTML and builds the DOM tree", icon: "📄" },
                    { label: "CSS → CSSOM", description: "CSS parsed into CSSOM. RENDER-BLOCKING — must complete first!", icon: "🎨" },
                    { label: "DOM + CSSOM → Render Tree", description: "Only visible nodes combined. display:none excluded.", icon: "🌲" },
                    { label: "Layout (Reflow)", description: "Calculate exact position and size of every element", icon: "📐" },
                    { label: "Paint", description: "Fill in pixels: text, colors, borders, shadows", icon: "🖌️" },
                    { label: "Composite", description: "Layer assembly by GPU. transform/opacity happen here.", icon: "🖼️" },
                ]}
            />
        ),
    },
    {
        id: "cors", label: "CORS", icon: "🔐",
        component: (
            <VisualFlowDiagram
                direction="horizontal"
                title="CORS (Cross-Origin Resource Sharing) Flow"
                steps={[
                    { label: "Browser Request", description: "JS on origin-a.com tries to fetch api.origin-b.com", icon: "🌐" },
                    { label: "Preflight (OPTIONS)", description: "Browser sends OPTIONS request for non-simple requests", icon: "🔍" },
                    { label: "Server responds", description: "Access-Control-Allow-Origin: * or specific domain", icon: "📡" },
                    { label: "Allowed?", description: "If header matches origin → proceed. If not → blocked.", icon: "⚖️" },
                    { label: "Actual Request", description: "Real GET/POST request is sent and response received", icon: "✅" },
                ]}
            />
        ),
    },
];

const DIAGRAMS_BY_TOPIC: Record<string, DiagramTab[]> = {
    javascript: JS_DIAGRAMS,
    react: REACT_DIAGRAMS,
    css: CSS_DIAGRAMS,
    browser: BROWSER_DIAGRAMS,
    nextjs: [
        {
            id: "app-router", label: "App Router", icon: "🗂️",
            component: (
                <VisualFlowDiagram
                    title="Next.js App Router Request Flow (SSR)"
                    steps={[
                        { label: "User Request", description: "Browser navigates to /products/123", icon: "👤" },
                        { label: "Edge Middleware", description: "Auth check, redirects, rewrites run first", icon: "🔀" },
                        { label: "Server Component Renders", description: "Async component fetches data directly on server", icon: "⚙️" },
                        { label: "HTML Streamed", description: "Server sends HTML chunks as they're ready (Streaming)", icon: "📡" },
                        { label: "Client Hydrates", description: "React hydrates interactive Client Components", icon: "💧" },
                        { label: "Interactive", description: "Page fully interactive. Client Components respond to events.", icon: "✅" },
                    ]}
                />
            ),
        },
        {
            id: "rendering-modes", label: "Rendering Modes", icon: "🔄",
            component: (
                <VisualFlowDiagram
                    direction="horizontal"
                    title="When to Use Each Rendering Mode"
                    steps={[
                        { label: "SSG", description: "Static pages, blogs, marketing. Fastest. Build-time.", icon: "📄" },
                        { label: "ISR", description: "E-commerce, news. Static + refreshes in background.", icon: "⏱️" },
                        { label: "SSR", description: "Dashboards, personalised. Fresh on every request.", icon: "🔄" },
                        { label: "CSR", description: "Interactive widgets, private data. Client-side only.", icon: "💻" },
                    ]}
                />
            ),
        },
    ],
    html: [
        {
            id: "semantic", label: "Semantic Structure", icon: "🏗️",
            component: (
                <VisualFlowDiagram
                    title="Semantic HTML Page Structure"
                    steps={[
                        { label: "<header>", description: "Site/page header — logo, nav, search", icon: "🔝" },
                        { label: "<nav>", description: "Navigation links — landmark for screen readers", icon: "🗺️" },
                        { label: "<main>", description: "Main content (ONE per page). Screen reader shortcut.", icon: "📄" },
                        { label: "<article> / <section>", description: "Self-contained content / thematic grouping", icon: "📝" },
                        { label: "<aside>", description: "Tangentially related content — sidebars, callouts", icon: "💬" },
                        { label: "<footer>", description: "Site/page footer — copyright, secondary nav", icon: "🔻" },
                    ]}
                />
            ),
        },
    ],
    git: [
        {
            id: "git-flow", label: "Git Workflow", icon: "🔀",
            component: (
                <VisualFlowDiagram
                    direction="horizontal"
                    title="Feature Branch Workflow"
                    steps={[
                        { label: "git checkout -b feature/xyz", description: "Create feature branch from main", icon: "🌿" },
                        { label: "Code + Commit", description: "Conventional commits: feat:, fix:, chore:", icon: "✍️" },
                        { label: "git rebase main", description: "Keep up to date, resolve conflicts early", icon: "📌" },
                        { label: "Pull Request", description: "Open PR → Code review → Approval", icon: "👀" },
                        { label: "Squash Merge", description: "Clean history on main. Delete branch.", icon: "✅" },
                    ]}
                />
            ),
        },
    ],
};

interface DiagramsPanelProps {
    slug: string;
}

export default function DiagramsPanel({ slug }: DiagramsPanelProps) {
    const diagrams = DIAGRAMS_BY_TOPIC[slug] || [];
    const [activeId, setActiveId] = useState(diagrams[0]?.id || "");

    if (diagrams.length === 0) {
        return (
            <div className="text-center py-16 text-muted-foreground">
                <span className="text-5xl block mb-3">🔄</span>
                <p className="font-medium">Diagrams coming soon for this topic!</p>
            </div>
        );
    }

    const activeDiagram = diagrams.find(d => d.id === activeId);

    return (
        <div className="space-y-5">
            {/* Tab selector */}
            <div className="flex flex-wrap gap-2">
                {diagrams.map((d) => (
                    <button
                        key={d.id}
                        onClick={() => setActiveId(d.id)}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${activeId === d.id
                                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-accent"
                            }`}
                    >
                        <span>{d.icon}</span>
                        {d.label}
                    </button>
                ))}
            </div>

            {/* Active diagram */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                >
                    {activeDiagram?.component}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
