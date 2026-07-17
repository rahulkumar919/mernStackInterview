import React from "react";
import Link from "next/link";
import { Code2, Heart, GitBranch, MessageSquare, Play } from "lucide-react";

const footerLinks = {
    Topics: [
        { label: "HTML & CSS", href: "/topics/html" },
        { label: "JavaScript", href: "/topics/javascript" },
        { label: "React", href: "/topics/react" },
        { label: "Next.js", href: "/topics/nextjs" },
        { label: "System Design", href: "/topics/system-design" },
    ],
    Resources: [
        { label: "Roadmap", href: "/roadmap" },
        { label: "Machine Coding", href: "/machine-coding" },
        { label: "Dashboard", href: "/dashboard" },
        { label: "Bookmarks", href: "/dashboard#bookmarks" },
        { label: "Flash Cards", href: "/topics/javascript#flashcards" },
    ],
    About: [
        { label: "About Us", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Changelog", href: "#" },
        { label: "Contact", href: "#" },
    ],
};

const socialLinks = [
    { icon: GitBranch, href: "#" },
    { icon: MessageSquare, href: "#" },
    { icon: Play, href: "#" },
];

export default function Footer() {
    return (
        <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-blue-600 rounded-lg flex items-center justify-center">
                                <Code2 className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-bold gradient-text">FrontendPrep</span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                            The premium interview preparation platform for frontend developers.
                            Master every concept before your next interview.
                        </p>
                        <div className="flex items-center gap-3">
                            {socialLinks.map(({ icon: Icon, href }, i) => (
                                <a
                                    key={i}
                                    href={href}
                                    className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([section, links]) => (
                        <div key={section}>
                            <h3 className="font-semibold text-sm mb-4">{section}</h3>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                        © 2024 FrontendPrep. All rights reserved.
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                        Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for Frontend Developers
                    </p>
                </div>
            </div>
        </footer>
    );
}
