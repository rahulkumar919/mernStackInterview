import { notFound } from "next/navigation";
import { getTopicBySlug, topics } from "@/data/topics";
import TopicPageClient from "@/components/topics/TopicPageClient";

export async function generateStaticParams() {
    return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const topic = getTopicBySlug(slug);
    if (!topic) return { title: "Not Found" };
    return {
        title: `${topic.title} Interview Questions`,
        description: topic.description,
    };
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const topic = getTopicBySlug(slug);
    if (!topic) notFound();
    return <TopicPageClient topic={topic} />;
}
