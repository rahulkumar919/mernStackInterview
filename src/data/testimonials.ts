export interface Testimonial {
    id: string;
    name: string;
    role: string;
    company: string;
    avatar: string;
    content: string;
    rating: number;
    outcome: string;
}

export const testimonials: Testimonial[] = [
    {
        id: "1",
        name: "Priya Sharma",
        role: "Frontend Developer",
        company: "Google",
        avatar: "PS",
        content:
            "This platform completely transformed my interview preparation. The animated visual diagrams for concepts like the Event Loop and Virtual DOM made them click instantly. Got my dream offer at Google!",
        rating: 5,
        outcome: "Landed at Google",
    },
    {
        id: "2",
        name: "Alex Chen",
        role: "React Developer",
        company: "Meta",
        avatar: "AC",
        content:
            "The JavaScript deep-dive section is incredibly thorough. 50+ questions per topic with beginner, professional, and real-project answers — exactly what I needed to crack the Meta frontend round.",
        rating: 5,
        outcome: "Joined Meta",
    },
    {
        id: "3",
        name: "Sarah Johnson",
        role: "Full Stack Engineer",
        company: "Vercel",
        avatar: "SJ",
        content:
            "The Next.js section with App Router, SSR/SSG explanations and interview answers was spot on. The machine coding challenges gave me the confidence to build components under pressure.",
        rating: 5,
        outcome: "Working at Vercel",
    },
    {
        id: "4",
        name: "Rahul Verma",
        role: "Senior Frontend",
        company: "Flipkart",
        avatar: "RV",
        content:
            "Flash cards and MCQs are perfect for quick revision the night before an interview. The cheat sheets are bookmark-worthy. Cracked 3 offers in 2 months using this platform.",
        rating: 5,
        outcome: "3 offers in 2 months",
    },
    {
        id: "5",
        name: "Emily Rodriguez",
        role: "UI Engineer",
        company: "Shopify",
        avatar: "ER",
        content:
            "The visual CSS Flexbox and Grid visualizers are game changers. Finally understood how align-items vs align-content work through interactive animations. The interview prep is top-notch.",
        rating: 5,
        outcome: "Hired at Shopify",
    },
    {
        id: "6",
        name: "Kevin Park",
        role: "Frontend Architect",
        company: "Netflix",
        avatar: "KP",
        content:
            "System Design and Web Performance sections are excellent. The browser rendering pipeline animation helped me explain critical rendering path perfectly in my Netflix interview.",
        rating: 5,
        outcome: "Netflix Frontend",
    },
];
