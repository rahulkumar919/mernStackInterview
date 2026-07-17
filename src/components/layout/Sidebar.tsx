"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    ChevronDown,
    ChevronRight,
    Globe,
    Palette,
    Zap,
    Code2,
    Triangle,
    Wind,
    GitBranch,
    Monitor,
    Gauge,
    Building2,
    Plug,
    Users,
    Laptop,
    FileText,
    BookOpen,
    X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SidebarItem {
    id: string;
    label: string;
    href: string;
    icon: React.ElementType;
    color: string;
    children?: { label: string; href: string }[];
}

const sidebarItems: SidebarItem[] = [
    {
        id: "html",
        label: "HTML",
        href: "/topics/html",
        icon: Globe,
        color: "text-orange-400",
        children: [
            { label: "Semantic HTML", href: "/topics/html#semantic" },
            { label: "Forms & Validation", href: "/topics/html#forms" },
            { label: "Accessibility", href: "/topics/html#accessibility" },
            { label: "SEO Basics", href: "/topics/html#seo" },
        ],
    },
    {
        id: "css",
        label: "CSS",
        href: "/topics/css",
        icon: Palette,
        color: "text-blue-400",
        children: [
            { label: "Flexbox", href: "/topics/css#flexbox" },
            { label: "Grid", href: "/topics/css#grid" },
            { label: "Animations", href: "/topics/css#animations" },
            { label: "Responsive Design", href: "/topics/css#responsive" },
        ],
    },
    {
        id: "javascript",
        label: "JavaScript",
        href: "/topics/javascript",
        icon: Zap,
        color: "text-yellow-400",
        children: [
            { label: "Variables & Scope", href: "/topics/javascript#variables" },
            { label: "Closures", href: "/topics/javascript#closures" },
            { label: "Promises & Async", href: "/topics/javascript#async" },
            { label: "Event Loop", href: "/topics/javascript#event-loop" },
            { label: "Prototypes", href: "/topics/javascript#prototypes" },
        ],
    },
    {
        id: "react",
        label: "React",
        href: "/topics/react",
        icon: Code2,
        color: "text-cyan-400",
        children: [
            { label: "Hooks", href: "/topics/react#hooks" },
            { label: "State Management", href: "/topics/react#state" },
            { label: "Performance", href: "/topics/react#performance" },
            { label: "Context API", href: "/topics/react#context" },
        ],
    },
    {
        id: "nextjs",
        label: "Next.js",
        href: "/topics/nextjs",
        icon: Triangle,
        color: "text-gray-400",
        children: [
            { label: "App Router", href: "/topics/nextjs#app-router" },
            { label: "Server Components", href: "/topics/nextjs#server-components" },
            { label: "SSR / SSG / ISR", href: "/topics/nextjs#rendering" },
        ],
    },
    {
        id: "tailwind",
        label: "Tailwind CSS",
        href: "/topics/tailwind",
        icon: Wind,
        color: "text-teal-400",
    },
    {
        id: "git",
        label: "Git & GitHub",
        href: "/topics/git",
        icon: GitBranch,
        color: "text-red-400",
    },
    {
        id: "browser",
        label: "Browser",
        href: "/topics/browser",
        icon: Monitor,
        color: "text-blue-300",
    },
    {
        id: "performance",
        label: "Web Performance",
        href: "/topics/performance",
        icon: Gauge,
        color: "text-green-400",
    },
    {
        id: "system-design",
        label: "System Design",
        href: "/topics/system-design",
        icon: Building2,
        color: "text-purple-400",
    },
    {
        id: "rest-api",
        label: "REST API",
        href: "/topics/rest-api",
        icon: Plug,
        color: "text-amber-400",
    },
    {
        id: "hr-interview",
        label: "HR Interview",
        href: "/topics/hr-interview",
        icon: Users,
        color: "text-pink-400",
    },
    {
        id: "machine-coding",
        label: "Machine Coding",
        href: "/machine-coding",
        icon: Laptop,
        color: "text-indigo-400",
    },
    {
        id: "resume",
        label: "Resume Tips",
        href: "/topics/resume",
        icon: FileText,
        color: "text-teal-300",
    },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
    className?: string;
}

export default function Sidebar({ isOpen, onClose, className }: SidebarProps) {
    const pathname = usePathname();
    const [expanded, setExpanded] = useState<string[]>(["javascript", "react"]);

    const toggleExpanded = (id: string) => {
        setExpanded((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/50">
                <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-sm">Topics</span>
                </div>
                {onClose && (
                    <Button variant="ghost" size="icon" onClick={onClose} className="w-7 h-7">
                        <X className="w-4 h-4" />
                    </Button>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-2">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                    const isExpanded = expanded.includes(item.id);
                    const hasChildren = item.children && item.children.length > 0;

                    return (
                        <div key={item.id} className="mb-0.5">
                            <div
                                className={cn(
                                    "flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all",
                                    "hover:bg-accent/50",
                                    isActive && "bg-primary/10 text-primary border-l-2 border-primary pl-2.5"
                                )}
                                onClick={() => {
                                    if (hasChildren) toggleExpanded(item.id);
                                }}
                            >
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-2 flex-1 min-w-0"
                                    onClick={(e) => hasChildren && e.preventDefault()}
                                >
                                    <item.icon className={cn("w-4 h-4 shrink-0", item.color)} />
                                    <span className="text-sm font-medium truncate">{item.label}</span>
                                </Link>
                                {hasChildren && (
                                    <motion.div
                                        animate={{ rotate: isExpanded ? 180 : 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                                    </motion.div>
                                )}
                                {!hasChildren && (
                                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100" />
                                )}
                            </div>

                            {/* Children */}
                            <AnimatePresence>
                                {hasChildren && isExpanded && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="ml-6 mt-0.5 space-y-0.5 border-l border-border/50 pl-3">
                                            {item.children!.map((child) => (
                                                <Link
                                                    key={child.href}
                                                    href={child.href}
                                                    className={cn(
                                                        "block px-2 py-1.5 rounded text-xs text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors",
                                                        pathname === child.href && "text-primary bg-primary/5"
                                                    )}
                                                >
                                                    {child.label}
                                                </Link>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </nav>

            {/* Progress Footer */}
            <div className="p-3 border-t border-border/50">
                <div className="bg-gradient-to-r from-violet-500/10 to-blue-500/10 rounded-lg p-3 border border-violet-500/20">
                    <p className="text-xs font-medium text-foreground mb-1">Your Progress</p>
                    <div className="w-full bg-muted rounded-full h-1.5 mb-1.5">
                        <div className="bg-gradient-to-r from-violet-500 to-blue-500 h-1.5 rounded-full w-1/4 transition-all duration-500" />
                    </div>
                    <p className="text-xs text-muted-foreground">4 / 14 topics completed</p>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                className={cn(
                    "hidden lg:flex flex-col w-64 shrink-0 h-[calc(100vh-4rem)] sticky top-16 border-r border-border/50 bg-background/50 backdrop-blur-sm",
                    className
                )}
            >
                <SidebarContent />
            </aside>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
                            onClick={onClose}
                        />
                        <motion.aside
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="lg:hidden fixed left-0 top-0 bottom-0 z-50 w-72 bg-background border-r border-border shadow-2xl"
                        >
                            <SidebarContent />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
