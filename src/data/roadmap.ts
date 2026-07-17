export interface RoadmapStep {
    id: string;
    week: string;
    title: string;
    topics: string[];
    color: string;
    completed?: boolean;
}

export const roadmapSteps: RoadmapStep[] = [
    {
        id: "1",
        week: "Week 1",
        title: "Foundations",
        topics: ["HTML5 Semantics", "CSS Fundamentals", "Box Model", "Flexbox", "Grid"],
        color: "from-blue-500 to-cyan-500",
    },
    {
        id: "2",
        week: "Week 2",
        title: "JavaScript Core",
        topics: ["Variables & Scope", "Functions & Closures", "Prototypes", "this keyword", "Modules"],
        color: "from-yellow-400 to-orange-500",
    },
    {
        id: "3",
        week: "Week 3",
        title: "Async JavaScript",
        topics: ["Callbacks", "Promises", "Async/Await", "Event Loop", "Fetch API"],
        color: "from-purple-500 to-pink-500",
    },
    {
        id: "4",
        week: "Week 4",
        title: "React Fundamentals",
        topics: ["Components & Props", "useState & useEffect", "Event Handling", "Conditional Rendering", "Lists & Keys"],
        color: "from-cyan-400 to-blue-500",
    },
    {
        id: "5",
        week: "Week 5",
        title: "React Advanced",
        topics: ["Custom Hooks", "Context API", "useReducer", "Performance", "React.memo"],
        color: "from-emerald-500 to-teal-500",
    },
    {
        id: "6",
        week: "Week 6",
        title: "Next.js & Tooling",
        topics: ["App Router", "SSR/SSG/ISR", "Image Optimization", "Git Workflow", "REST APIs"],
        color: "from-gray-600 to-gray-800",
    },
    {
        id: "7",
        week: "Week 7",
        title: "Performance & System Design",
        topics: ["Core Web Vitals", "Bundle Optimization", "Caching", "CDN", "Architecture"],
        color: "from-red-500 to-rose-600",
    },
    {
        id: "8",
        week: "Week 8",
        title: "Interview Ready",
        topics: ["Machine Coding", "HR Interview", "Resume Polish", "Mock Interviews", "Final Revision"],
        color: "from-violet-500 to-purple-600",
    },
];
