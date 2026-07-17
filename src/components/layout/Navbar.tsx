"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Menu,
    X,
    Moon,
    Sun,
    BookOpen,
    Zap,
    Code2,
    Trophy,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
    { href: "/topics", label: "Topics", icon: BookOpen },
    { href: "/top-questions", label: "Top Q&A", icon: Zap },
    { href: "/interview", label: "Interview", icon: Code2 },
    { href: "/machine-coding", label: "Coding", icon: Code2 },
    { href: "/dashboard", label: "Dashboard", icon: Trophy },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    scrolled
                        ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg"
                        : "bg-transparent"
                )}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2.5 group">
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                className="w-8 h-8 bg-gradient-to-br from-violet-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/25"
                            >
                                <Code2 className="w-4 h-4 text-white" />
                            </motion.div>
                            <span className="font-bold text-lg">
                                <span className="gradient-text">FrontendPrep</span>
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
                                >
                                    <link.icon className="w-4 h-4" />
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Right Actions */}
                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setSearchOpen(true)}
                                className="hidden sm:flex"
                            >
                                <Search className="w-4 h-4" />
                            </Button>

                            {mounted && (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                >
                                    {theme === "dark" ? (
                                        <Sun className="w-4 h-4" />
                                    ) : (
                                        <Moon className="w-4 h-4" />
                                    )}
                                </Button>
                            )}

                            <Link href="/topics" className="hidden sm:block">
                                <Button variant="gradient" size="sm">
                                    Start Learning
                                </Button>
                            </Link>

                            <Button
                                variant="ghost"
                                size="icon"
                                className="md:hidden"
                                onClick={() => setMobileOpen(!mobileOpen)}
                            >
                                {mobileOpen ? (
                                    <X className="w-5 h-5" />
                                ) : (
                                    <Menu className="w-5 h-5" />
                                )}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl"
                        >
                            <div className="px-4 py-4 space-y-1">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm hover:bg-accent transition-all"
                                    >
                                        <link.icon className="w-4 h-4 text-primary" />
                                        {link.label}
                                    </Link>
                                ))}
                                <div className="pt-2">
                                    <Link href="/topics" onClick={() => setMobileOpen(false)}>
                                        <Button variant="gradient" className="w-full">
                                            Start Learning
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            {/* Search Modal */}
            <AnimatePresence>
                {searchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24"
                        onClick={() => setSearchOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-xl mx-4 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
                        >
                            <div className="flex items-center gap-3 p-4 border-b border-border">
                                <Search className="w-5 h-5 text-muted-foreground" />
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Search topics, questions, concepts..."
                                    className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-base"
                                />
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSearchOpen(false)}
                                >
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>
                            <div className="p-4">
                                <p className="text-sm text-muted-foreground mb-3">Popular Topics</p>
                                <div className="flex flex-wrap gap-2">
                                    {["JavaScript", "React", "CSS", "Next.js", "System Design"].map(
                                        (topic) => (
                                            <Link
                                                key={topic}
                                                href={`/topics/${topic.toLowerCase().replace(".js", "js").replace(" ", "-")}`}
                                                onClick={() => setSearchOpen(false)}
                                                className="px-3 py-1.5 bg-secondary rounded-lg text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                                            >
                                                {topic}
                                            </Link>
                                        )
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
