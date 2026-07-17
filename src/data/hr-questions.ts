import type { Question } from "./javascript-questions";

export const hrQuestions: Question[] = [
    {
        id: "hr-1",
        question: "Tell me about yourself.",
        difficulty: "Easy",
        category: "Introduction",
        tags: ["intro", "background", "STAR"],
        beginnerAnswer:
            "Start with your current role, mention your experience, then briefly explain why you're interested in this position.",
        professionalAnswer:
            "Structure it as: Present (current role + key accomplishments) → Past (relevant experience that led here) → Future (why this role fits your goals). Keep it under 2 minutes. Tailor it to the job description. End with why you're excited about this specific company/role.",
        realProjectAnswer:
            "I'm a frontend developer with 3 years of experience building performant React applications. At my current company, I led the migration from a legacy jQuery codebase to React, which reduced bundle size by 40% and improved Core Web Vitals scores to 'Good' across all metrics. Before that, I worked on a fintech startup where I owned the entire frontend from design system to deployment. I'm particularly excited about this role because of your focus on developer experience tooling — it's an area I'm passionate about and want to grow in.",
        followUpQuestions: [
            "What's your greatest technical achievement?",
            "Where do you see yourself in 5 years?",
            "Why are you leaving your current role?",
        ],
        commonMistakes: [
            "Giving a resume recitation instead of a compelling narrative",
            "Making it too long (over 3 minutes)",
            "Not tailoring it to the company/role",
        ],
    },
    {
        id: "hr-2",
        question: "Why do you want to work here?",
        difficulty: "Easy",
        category: "Motivation",
        tags: ["motivation", "company research", "culture"],
        beginnerAnswer:
            "Research the company beforehand. Mention specific products, tech stack, culture, or mission that genuinely appeals to you.",
        professionalAnswer:
            "Show you've done your homework. Reference specific recent work (blog posts, products, open source), explain how their tech challenges align with your interests, and connect their mission to your own values. Avoid generic answers like 'great culture' without specifics.",
        realProjectAnswer:
            "I've been following your engineering blog for over a year — the article on your distributed caching approach was genuinely impressive and changed how I think about client-side state. Your team's open source contributions to the React ecosystem show you invest in the community, not just ship features. Technically, the scale you operate at — millions of concurrent users — is the kind of problem I want to be solving. And practically, several engineers I respect on Twitter have mentioned your team is one of the best to learn from.",
        followUpQuestions: [
            "What do you know about our product?",
            "Have you used our product before?",
            "What would you improve about our product?",
        ],
        commonMistakes: [
            "Generic answers that could apply to any company",
            "Only mentioning salary or perks",
            "Not researching the company before the interview",
        ],
    },
    {
        id: "hr-3",
        question: "Describe a time you faced a technical challenge and how you solved it.",
        difficulty: "Medium",
        category: "Behavioral",
        tags: ["STAR", "problem solving", "behavioral"],
        beginnerAnswer:
            "Use the STAR method: Situation, Task, Action, Result. Describe a real technical challenge, what you did, and what the outcome was.",
        professionalAnswer:
            "STAR method with measurable results. Situation: set the context briefly. Task: what was your specific responsibility. Action: what YOU specifically did (not the team — use 'I', not 'we'). Result: quantify the impact. Choose a challenge that demonstrates skills relevant to the role. Have 3-4 stories ready and adapt them to different question types.",
        realProjectAnswer:
            "Situation: Our app had a critical performance issue — the product listing page took 8 seconds to load on mobile. Task: As the lead frontend engineer, I was responsible for diagnosing and fixing it before our Black Friday launch in 2 weeks. Action: I used Chrome DevTools and Lighthouse to identify 3 root causes — an unoptimized image pipeline loading 4MB images, a massive JS bundle with no code splitting, and N+1 API calls rendering the list. I implemented lazy loading with next/image, split the checkout bundle, and debounced API requests. Result: Load time dropped to 1.8 seconds, our Lighthouse performance score went from 23 to 87, and Black Friday conversions were up 34% year-over-year.",
        followUpQuestions: [
            "What would you do differently?",
            "How did you prioritize which issue to tackle first?",
            "Did you need to collaborate with anyone?",
        ],
        commonMistakes: [
            "Being vague about YOUR specific contribution",
            "Not quantifying the result",
            "Choosing a trivial challenge that doesn't showcase problem-solving depth",
        ],
    },
    {
        id: "hr-4",
        question: "What is your greatest weakness?",
        difficulty: "Medium",
        category: "Self-awareness",
        tags: ["weakness", "growth", "self-awareness"],
        beginnerAnswer:
            "Be honest about a real weakness but show you're actively working to improve it. Avoid fake weaknesses like 'I work too hard'.",
        professionalAnswer:
            "Pick a genuine weakness that isn't critical to the role. Frame it as: 1) The weakness honestly stated, 2) Self-awareness of its impact, 3) Concrete steps you're taking to improve, 4) Progress you've made. This demonstrates growth mindset, self-awareness, and intellectual honesty — qualities great engineers have.",
        realProjectAnswer:
            "Honestly, I used to jump into coding before fully understanding requirements, which sometimes meant rework. I've improved by building a habit of writing a brief technical spec or at minimum asking 3 clarifying questions before starting any non-trivial task. I also started doing timebox planning — if a task goes 50% over estimate, I stop and reassess rather than just pushing through. I've gotten much better at this, but it's still an area I pay attention to.",
        followUpQuestions: [
            "How have you improved on this weakness?",
            "Can you give an example of when this affected your work?",
        ],
        commonMistakes: [
            "Saying 'I'm a perfectionist' — it's a cliche and sounds dishonest",
            "Picking a weakness that's critical to the job",
            "Not showing concrete improvement steps",
        ],
    },
    {
        id: "hr-5",
        question: "Where do you see yourself in 5 years?",
        difficulty: "Easy",
        category: "Career Goals",
        tags: ["goals", "growth", "ambition"],
        beginnerAnswer:
            "Show ambition but align it with the company's growth. Mention wanting to grow technically or into a leadership role, and that you see this company as the place to do it.",
        professionalAnswer:
            "Show: technical growth trajectory, potential leadership interest (without being presumptuous), and genuine alignment with the company's direction. Avoid vague answers. Be specific about skills you want to develop. Show you're thinking about the role as a long-term fit, not a stepping stone.",
        realProjectAnswer:
            "In 5 years, I want to be someone who can make meaningful architectural decisions — not just implement features, but design systems that scale and that other engineers enjoy working in. I'd love to grow into a tech lead or staff engineer role, mentoring junior developers while staying hands-on with complex technical problems. I see this company as a place where that path is realistic given your scale and the complexity of the engineering challenges. I'm especially interested in the work your platform team does on developer tooling — that's the direction I'd like to grow toward.",
        followUpQuestions: [
            "Are you interested in management or staying technical?",
            "What skills are you currently developing?",
        ],
        commonMistakes: [
            "Saying 'your job' or 'your manager's job' — sounds presumptuous",
            "Being too vague: 'I just want to keep growing'",
            "Mentioning plans to start your own company",
        ],
    },
    {
        id: "hr-6",
        question: "How do you handle disagreements with teammates or managers?",
        difficulty: "Medium",
        category: "Behavioral",
        tags: ["conflict", "communication", "teamwork"],
        beginnerAnswer:
            "Explain that you listen first, share your perspective with data/reasoning, and respect the final decision even if you disagree.",
        professionalAnswer:
            "Demonstrate psychological safety and constructive conflict: Seek first to understand their perspective fully. State your disagreement with reasoning and data, not emotion. Use the 'disagree and commit' principle — voice your concern clearly, but once a decision is made, commit fully. Document important disagreements. Know when to escalate vs. when to let it go.",
        realProjectAnswer:
            "I had a disagreement with my tech lead about whether to use server-side rendering for our marketing pages. They wanted CSR for simplicity, I felt SSR was important for SEO and LCP scores. I put together a brief doc comparing the two approaches with data from our Lighthouse audits and a competitor analysis showing their SSR pages ranking higher. We discussed it, they pointed out the added deployment complexity I'd underweighted, and we landed on a hybrid — SSG for static content, CSR for dynamic sections. That compromise was actually better than either of our original positions.",
        followUpQuestions: [
            "Have you ever had to change your mind about a technical decision?",
            "How do you handle a situation where you strongly disagree but are overruled?",
        ],
        commonMistakes: [
            "Saying you never have disagreements (unrealistic)",
            "Describing a conflict where you were clearly 'right' and they were 'wrong'",
            "Not showing that you can commit after a decision is made",
        ],
    },
    {
        id: "hr-7",
        question: "What are your salary expectations?",
        difficulty: "Medium",
        category: "Negotiation",
        tags: ["salary", "negotiation", "compensation"],
        beginnerAnswer:
            "Research market rates first. Give a range based on your research. Let them know you're open to discussion based on the full compensation package.",
        professionalAnswer:
            "Research: check Glassdoor, Levels.fyi, LinkedIn Salary, and blind forums for the specific role/level/location. Give a range where your target is in the lower third (so you're likely to land at your actual target). Avoid anchoring too low. Ask about the full package — base, equity, bonus, benefits. It's also acceptable to ask them to share the budgeted range first.",
        realProjectAnswer:
            "Based on my research into market rates for senior frontend engineers in this area, and considering the scope of this role, I'm targeting a base salary in the range of $X to $Y. That said, I'm interested in understanding the full compensation package — including equity and benefits — before settling on a number. If you're able to share the budgeted range for the role, that would also help us figure out if we're aligned.",
        followUpQuestions: [
            "Are you interviewing elsewhere?",
            "Do you have competing offers?",
            "What's your current salary?",
        ],
        commonMistakes: [
            "Giving a number before doing research",
            "Anchoring too low out of fear",
            "Forgetting to factor in equity, bonus, and benefits",
        ],
    },
    {
        id: "hr-8",
        question: "Do you have any questions for us?",
        difficulty: "Easy",
        category: "Questions for Interviewer",
        tags: ["questions", "engagement", "culture"],
        beginnerAnswer:
            "Always have questions. Ask about the team, the tech stack, the biggest challenges, or what success looks like in this role.",
        professionalAnswer:
            "This is your chance to evaluate them as much as they evaluate you. Ask questions that show technical depth and genuine curiosity. Avoid questions easily answered by the company website. Good categories: technical challenges they're facing, team culture/processes, growth opportunities, what success looks like at 90 days.",
        realProjectAnswer: `Questions I'd ask:
1. "What's the biggest technical challenge your team is facing right now that this hire would help with?"
2. "How does engineering influence product decisions here — are engineers involved early in scoping?"
3. "How do you handle technical debt — is there dedicated time for it, or is it addressed opportunistically?"
4. "What does onboarding look like, and how long before a new engineer ships something to production?"
5. "What would make someone in this role truly exceptional vs. just good?"`,
        followUpQuestions: [],
        commonMistakes: [
            "Saying 'No, I think you've covered everything' — missed opportunity",
            "Asking about salary/vacation in first round (premature)",
            "Asking questions that show you didn't research the company",
        ],
    },
];

export const hrFlashCards = [
    { front: "What is the STAR method?", back: "Situation → Task → Action → Result. Use it to structure behavioral answers. Focus on YOUR specific actions and quantify results.", category: "Framework" },
    { front: "How long should 'Tell me about yourself' be?", back: "1–2 minutes. Present (now) → Past (relevant experience) → Future (why this role). Tailor to the job description.", category: "Introduction" },
    { front: "What is 'disagree and commit'?", back: "Voice your disagreement clearly with reasoning. Once a decision is made, commit to it fully. Shows maturity, not weakness.", category: "Teamwork" },
    { front: "How do you negotiate salary?", back: "Research market rates first (Levels.fyi, Glassdoor). Give a range where target is in lower third. Ask about full comp: base + equity + bonus.", category: "Negotiation" },
    { front: "What makes a good weakness answer?", back: "Real weakness + self-awareness of impact + concrete improvement steps + evidence of progress. Not 'I work too hard'.", category: "Self-awareness" },
];
