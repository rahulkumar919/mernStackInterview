import { notFound } from "next/navigation";
import InterviewTopicClient from "@/components/interview/InterviewTopicClient";

const VALID_TOPICS = ["html", "css", "javascript", "react", "node", "mongodb", "project"];

export async function generateStaticParams() {
    return VALID_TOPICS.map(topic => ({ topic }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
    const { topic } = await params;
    const labels: Record<string, string> = {
        html: "HTML Interview Questions",
        css: "CSS Interview Questions",
        javascript: "JavaScript Interview Questions",
        react: "React Interview Questions",
        node: "Node.js & Express Interview Questions",
        mongodb: "MongoDB Interview Questions",
        project: "Project & HR Questions",
    };
    return { title: labels[topic] || "Interview Questions" };
}

export default async function InterviewTopicPage({ params }: { params: Promise<{ topic: string }> }) {
    const { topic } = await params;
    if (!VALID_TOPICS.includes(topic)) notFound();
    return <InterviewTopicClient topic={topic} />;
}
