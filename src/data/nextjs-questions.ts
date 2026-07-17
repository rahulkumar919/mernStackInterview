import type { Question } from "./javascript-questions";

export const nextjsQuestions: Question[] = [
    {
        id: "next-1",
        question: "What is the difference between Server Components and Client Components in Next.js?",
        difficulty: "Medium",
        category: "App Router",
        tags: ["server components", "client components", "app router"],
        beginnerAnswer:
            "'use client' components run in the browser. Server Components run only on the server — they can fetch data directly, access databases, and don't ship JavaScript to the client.",
        professionalAnswer:
            "Server Components (RSC) render on the server, have zero client-side JS overhead, can directly access server resources (databases, file system, env vars), and stream HTML to the client. Client Components ('use client' directive) are hydrated in the browser, can use hooks, event handlers, and browser APIs. The boundary is at the 'use client' directive — all children of a Client Component are also client-side. Server Components cannot use hooks or event listeners. You can pass Server Component output as children to Client Components.",
        realProjectAnswer:
            "In Next.js 13+ App Router, I default to Server Components for everything — layouts, pages, data fetching components. I only add 'use client' when I need interactivity: forms with state, animations, browser APIs, or event handlers. This dramatically reduces the JS bundle. A pattern I use: a Server Component fetches data and passes it as props to a Client Component that handles UI interactions. This keeps data fetching server-side while UI logic stays client-side.",
        codeExample: `// ✅ Server Component (default) - no 'use client'
// app/products/page.tsx
async function ProductsPage() {
  // Direct database/API access - no useEffect needed!
  const products = await fetch('https://api.example.com/products', {
    next: { revalidate: 3600 } // ISR: revalidate every hour
  }).then(r => r.json());

  return (
    <div>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

// ✅ Client Component - needs interactivity
// components/AddToCart.tsx
'use client';
import { useState } from 'react';

function AddToCart({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false);
  
  return (
    <button onClick={() => setAdded(true)}>
      {added ? 'Added!' : 'Add to Cart'}
    </button>
  );
}

// ✅ Composition pattern
// Server Component renders Client Component
function ProductCard({ product }) {
  return (
    <div>
      <h2>{product.name}</h2>
      {/* Client component receives serializable props */}
      <AddToCart productId={product.id} />
    </div>
  );
}`,
        followUpQuestions: [
            "Can Server Components use useState?",
            "How do you pass data from Server to Client Components?",
            "What is the Context API equivalent in the App Router?",
        ],
        commonMistakes: [
            "Adding 'use client' to every component (defeats the purpose)",
            "Trying to use async/await directly in Client Components",
            "Passing non-serializable data (functions, classes) from Server to Client Components",
        ],
    },
    {
        id: "next-2",
        question: "Explain SSR, SSG, ISR, and CSR in Next.js.",
        difficulty: "Medium",
        category: "Rendering",
        tags: ["SSR", "SSG", "ISR", "CSR", "rendering"],
        beginnerAnswer:
            "SSG builds HTML at build time (fastest). SSR generates HTML on every request. ISR rebuilds pages in the background. CSR renders in the browser with JavaScript.",
        professionalAnswer:
            "SSG (Static Site Generation): HTML generated at build time, served from CDN — fastest, best for content that doesn't change often. SSR (Server-Side Rendering): HTML generated per request on the server — always fresh, SEO-friendly. ISR (Incremental Static Regeneration): SSG pages regenerated in background after a time interval — hybrid of SSG performance and SSR freshness. CSR (Client-Side Rendering): blank HTML, browser fetches data — worst for SEO/initial load. In App Router, these are controlled via fetch cache options and export const dynamic.",
        realProjectAnswer:
            "I choose rendering strategy based on data freshness needs: marketing pages → SSG (cache: 'force-cache'), e-commerce product pages → ISR (revalidate: 3600), user dashboards → SSR (cache: 'no-store'), interactive widgets → CSR. In Next.js App Router I control this at the fetch level which is more granular than the old getStaticProps/getServerSideProps approach.",
        codeExample: `// App Router rendering strategies via fetch options

// SSG: generate at build time, cache forever
async function BlogPost({ params }) {
  const post = await fetch(\`/api/posts/\${params.id}\`, {
    cache: 'force-cache'  // Default - SSG behavior
  }).then(r => r.json());
  return <article>{post.content}</article>;
}

// SSR: fresh data on every request
async function Dashboard() {
  const data = await fetch('/api/user/stats', {
    cache: 'no-store'  // SSR - never cache
  }).then(r => r.json());
  return <div>{data.visits} visits</div>;
}

// ISR: regenerate after N seconds
async function ProductPage({ params }) {
  const product = await fetch(\`/api/products/\${params.id}\`, {
    next: { revalidate: 3600 }  // ISR: revalidate every hour
  }).then(r => r.json());
  return <div>{product.name}</div>;
}

// Generate static paths for SSG
export async function generateStaticParams() {
  const posts = await fetch('/api/posts').then(r => r.json());
  return posts.map(post => ({ id: post.id.toString() }));
}

// Force dynamic rendering at route level
export const dynamic = 'force-dynamic'; // SSR
export const revalidate = 3600;          // ISR`,
        followUpQuestions: [
            "What is On-Demand ISR?",
            "How do you choose between SSR and ISR?",
            "What is Streaming in Next.js?",
        ],
        commonMistakes: [
            "Using SSR everywhere when SSG/ISR would be faster",
            "Forgetting to add generateStaticParams for dynamic SSG routes",
        ],
    },
    {
        id: "next-3",
        question: "How does the Next.js App Router work?",
        difficulty: "Medium",
        category: "App Router",
        tags: ["app router", "routing", "layouts", "pages"],
        beginnerAnswer:
            "The App Router uses the file system for routing. Every folder in /app becomes a route. page.tsx makes a route public. layout.tsx wraps child routes. loading.tsx shows while data loads.",
        professionalAnswer:
            "The App Router (Next.js 13+) uses a file-convention based routing system inside the /app directory. Special files: page.tsx (public route UI), layout.tsx (shared UI that wraps children, persists across navigations), loading.tsx (React Suspense boundary for loading states), error.tsx (error boundary), not-found.tsx, route.ts (API routes). Dynamic segments use [param] folders. Route groups use (group) folders (no URL segment). Parallel routes use @slot convention. Intercepting routes use (.) convention.",
        realProjectAnswer:
            "I love the App Router's layout system — a layout.tsx at the root level handles global nav/footer and persists during navigation without re-mounting. Nested layouts handle section-specific UI. I use route groups (folders in parentheses) to share layouts without affecting URLs. For example, (auth) group for login/signup pages sharing the auth layout, and (dashboard) group for admin pages sharing the sidebar layout.",
        codeExample: `// File structure → Routes
app/
├── layout.tsx          // Root layout (required) → wraps ALL routes
├── page.tsx            // / (home)
├── loading.tsx         // Loading UI for this segment
├── error.tsx           // Error boundary
├── not-found.tsx       // 404 page
│
├── blog/
│   ├── layout.tsx      // Blog-specific layout
│   ├── page.tsx        // /blog
│   └── [slug]/
│       └── page.tsx    // /blog/my-post (dynamic)
│
├── (marketing)/        // Route group (no URL segment)
│   ├── about/
│   │   └── page.tsx    // /about (not /marketing/about)
│   └── pricing/
│       └── page.tsx    // /pricing
│
└── (auth)/
    ├── layout.tsx      // Auth-only layout (no nav)
    ├── login/
    │   └── page.tsx    // /login
    └── register/
        └── page.tsx    // /register

// layout.tsx
export default function Layout({ children }) {
  return (
    <html>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

// Dynamic route page.tsx
export default function BlogPost({ params, searchParams }) {
  // params.slug for /blog/[slug]
  // searchParams for ?key=value
  return <article>Post: {params.slug}</article>;
}`,
        followUpQuestions: [
            "What is the difference between pages and app router?",
            "What are parallel routes in Next.js?",
            "How do you handle authentication in the App Router?",
        ],
        commonMistakes: [
            "Using getServerSideProps in the App Router (it doesn't exist — use async components)",
            "Mixing pages/ and app/ directory patterns incorrectly",
        ],
    },
    {
        id: "next-4",
        question: "How does Next.js Image optimization work?",
        difficulty: "Easy",
        category: "Optimization",
        tags: ["image", "optimization", "performance", "next/image"],
        beginnerAnswer:
            "Next.js <Image> component automatically optimizes images: resizes them, converts to WebP/AVIF, and lazy loads them. It prevents layout shift by requiring width and height.",
        professionalAnswer:
            "next/image automatically: converts to modern formats (WebP/AVIF), serves responsive sizes based on viewport, lazy loads by default (only loads when near viewport), prevents CLS by reserving space, and serves from an optimized edge cache. Required props: src, alt, and either width+height or fill. For above-fold images use priority={true} to preload. For dynamic images from external domains, configure remotePatterns in next.config.js.",
        realProjectAnswer:
            "Switching from <img> to Next.js <Image> is one of the quickest wins for LCP and CLS scores. On a recent project, it reduced hero image size by 70% (AVIF conversion) and eliminated CLS from unspecified image dimensions. I use fill + object-cover for responsive hero images, explicit width/height for content images, and priority on above-fold images.",
        codeExample: `import Image from 'next/image';

// Basic usage with explicit dimensions
<Image
  src="/hero.jpg"
  alt="Hero image"
  width={800}
  height={400}
  priority // Preload above-fold images
/>

// Fill mode - fills container (no width/height needed)
<div style={{ position: 'relative', height: '400px' }}>
  <Image
    src="/bg.jpg"
    alt="Background"
    fill
    style={{ objectFit: 'cover' }}
    sizes="100vw"
  />
</div>

// Responsive with sizes for optimization
<Image
  src="/card.jpg"
  alt="Card image"
  width={400}
  height={300}
  sizes="(max-width: 768px) 100vw, 400px"
  // Tells browser which size to download at each breakpoint
/>

// External images - configure in next.config.js
// next.config.js
const config = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      }
    ]
  }
};`,
        followUpQuestions: [
            "What is the difference between priority and loading='eager'?",
            "What are the sizes prop and why is it important?",
            "How do you handle images from a CMS?",
        ],
        commonMistakes: [
            "Not adding priority to LCP images (hurts Lighthouse score)",
            "Not configuring remotePatterns for external image domains",
            "Using fill without a positioned parent container",
        ],
    },
];

export const nextjsFlashCards = [
    { front: "What file creates a public route in App Router?", back: "page.tsx inside a folder creates a public route. The folder name becomes the URL segment.", category: "App Router" },
    { front: "What is the purpose of layout.tsx?", back: "Wraps child routes with shared UI (nav, footer). Persists across navigations without re-mounting. Root layout.tsx is required.", category: "App Router" },
    { front: "What is ISR?", back: "Incremental Static Regeneration — pages are statically generated but revalidated in the background after a set time interval (next: { revalidate: N }).", category: "Rendering" },
    { front: "How do you make a route dynamic in Next.js?", back: "Create a folder with [param] notation: /app/posts/[id]/page.tsx creates /posts/:id. Access via params.id in the component.", category: "Routing" },
    { front: "When should you add 'use client'?", back: "Only when the component needs: useState/useEffect, event handlers (onClick etc.), browser APIs (window, localStorage), or client-only libraries.", category: "Components" },
];

export const nextjsMCQs = [
    {
        id: "next-mcq-1",
        question: "Which file in the App Router creates the loading UI for a route segment?",
        options: ["spinner.tsx", "loading.tsx", "skeleton.tsx", "suspense.tsx"],
        correct: 1,
        explanation: "loading.tsx is the special file that creates a React Suspense boundary for a route segment. It shows while the page data is loading.",
    },
    {
        id: "next-mcq-2",
        question: "What does cache: 'no-store' on a fetch call do?",
        options: ["Caches permanently", "Never caches (SSR behavior)", "Revalidates every 60s", "Caches client-side only"],
        correct: 1,
        explanation: "cache: 'no-store' opts out of caching — the fetch happens fresh on every request, giving SSR behavior. Use for real-time data like user dashboards.",
    },
    {
        id: "next-mcq-3",
        question: "What is the purpose of generateStaticParams()?",
        options: [
            "Define route middleware",
            "Generate query parameters",
            "Pre-render dynamic routes at build time",
            "Configure API routes",
        ],
        correct: 2,
        explanation: "generateStaticParams() returns an array of param objects for dynamic routes that should be pre-rendered (SSG) at build time.",
    },
];
