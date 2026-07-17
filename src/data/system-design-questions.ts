import type { Question } from "./javascript-questions";

export const systemDesignQuestions: Question[] = [
    {
        id: "sd-1",
        question: "How would you design a frontend for a large-scale e-commerce platform?",
        difficulty: "Hard",
        category: "Architecture",
        tags: ["architecture", "scalability", "e-commerce"],
        beginnerAnswer:
            "Use a component-based framework like React or Next.js, separate pages for product listing, product detail, cart, and checkout, with an API layer for data fetching.",
        professionalAnswer:
            "For scale: micro-frontend architecture splits the app into independently deployable units (product, cart, checkout teams). Next.js with App Router for SSG product pages (great SEO/performance), SSR for personalized content, CSR for interactive cart. Design system with Storybook for consistency. Edge CDN for static assets. Image optimization pipeline (WebP/AVIF, responsive sizes). A/B testing infrastructure. Feature flags for safe deployments. Observability: Real User Monitoring (RUM), error tracking, performance budgets.",
        realProjectAnswer:
            "I'd start with the data access patterns: product pages are read-heavy and mostly static → SSG with ISR (revalidate every hour). Cart and user data is dynamic → CSR with optimistic updates. Checkout requires real-time accuracy → SSR.\n\nFor the component architecture: a shared design system package, lazy-loaded feature modules per team, and a shell application that orchestrates routing. Performance is critical — I'd enforce a JS budget per route, use route-based code splitting, preload critical assets, and defer everything non-critical.\n\nState: Zustand for global cart state (persisted to localStorage), React Query for server state with aggressive caching. For scale beyond React, Module Federation for true micro-frontends.",
        codeExample: `// Next.js architecture decision tree
// Product page: SSG + ISR (fresh every hour)
export const revalidate = 3600;
async function ProductPage({ params }) {
  const product = await getProduct(params.id);
  return <ProductUI product={product} />;
}
export async function generateStaticParams() {
  const products = await getTopProducts(1000); // pre-render top 1000
  return products.map(p => ({ id: p.id }));
}

// Cart: Client-side only (personal data)
'use client';
function Cart() {
  const cart = useCart(); // Zustand store + localStorage
  return <CartUI items={cart.items} />;
}

// Search: SSR (personalized, SEO'd)
export const dynamic = 'force-dynamic';
async function SearchPage({ searchParams }) {
  const results = await search(searchParams.q);
  return <SearchResults results={results} />;
}`,
        followUpQuestions: [
            "How would you handle internationalization at scale?",
            "How would you approach A/B testing infrastructure?",
            "What's your strategy for handling a flash sale with 10x traffic?",
        ],
        commonMistakes: [
            "Over-engineering small projects — start simple, scale when needed",
            "Ignoring performance budgets (shipping 5MB bundles)",
        ],
    },
    {
        id: "sd-2",
        question: "How do you implement caching in a frontend application?",
        difficulty: "Medium",
        category: "Performance",
        tags: ["caching", "performance", "HTTP", "service worker"],
        beginnerAnswer:
            "Use browser caching headers, localStorage for user data, and React Query or SWR for API response caching.",
        professionalAnswer:
            "Multi-layer caching strategy: 1) HTTP caching with Cache-Control headers (CDN caches static assets, edge caches API responses). 2) Service Worker for offline support and request interception. 3) Memory cache for in-session data (React Query, SWR). 4) Persistent cache (localStorage, IndexedDB) for cross-session data. 5) Stale-while-revalidate pattern — serve stale immediately, revalidate in background. Key is cache invalidation strategy: time-based TTL, event-based invalidation, or tag-based invalidation.",
        realProjectAnswer:
            "On a news app I built: CDN (Cloudflare) caches all static assets with 1-year max-age + content-hash filenames for perfect cache busting. API responses use stale-while-revalidate — users get instant data, background refresh happens silently. Service Worker pre-caches the shell (HTML/CSS/JS) so the app loads offline. React Query manages in-memory caching with 5-minute staleTime for article lists, 1-minute for breaking news. User preferences in localStorage. This gave us sub-100ms perceived load times for return visitors.",
        codeExample: `// React Query caching configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,    // 5 mins - don't refetch
      gcTime: 10 * 60 * 1000,       // 10 mins - keep in memory
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

// SWR with stale-while-revalidate
const { data, isValidating } = useSWR('/api/articles', fetcher, {
  revalidateOnFocus: false,
  revalidateOnReconnect: true,
  dedupingInterval: 2000,
});

// Cache-Control for different asset types
// Static assets (hashed filenames)
Cache-Control: public, max-age=31536000, immutable

// HTML pages (always check for updates)
Cache-Control: public, max-age=0, must-revalidate

// API responses (stale for 1 minute, revalidate in bg)
Cache-Control: public, s-maxage=60, stale-while-revalidate=600`,
        followUpQuestions: [
            "How do you invalidate a cache?",
            "What is stale-while-revalidate?",
            "How does a Service Worker cache work?",
        ],
        commonMistakes: [
            "Caching user-specific data in CDN (privacy issue)",
            "Not implementing cache invalidation — stale data stays forever",
        ],
    },
    {
        id: "sd-3",
        question: "How would you build a real-time collaborative feature (like Google Docs)?",
        difficulty: "Hard",
        category: "Real-time",
        tags: ["real-time", "websockets", "CRDT", "collaboration"],
        beginnerAnswer:
            "Use WebSockets to push changes from the server to all connected clients in real time.",
        professionalAnswer:
            "Operational Transformation (OT) or CRDTs (Conflict-free Replicated Data Types) handle concurrent edits. WebSockets for real-time transport. Key challenges: conflict resolution when two users edit simultaneously, cursor presence, optimistic updates with rollback, network partition handling. Libraries: Yjs (CRDT), Socket.io (WebSocket abstraction), Liveblocks (hosted real-time infrastructure).",
        realProjectAnswer:
            "I implemented a collaborative whiteboard using Yjs + WebSockets. Yjs handles CRDT-based conflict resolution automatically. Each client has a local Yjs document that syncs changes over WebSocket. Changes are applied optimistically locally, then reconciled with the server. Cursor presence uses awareness protocol. For the frontend, I bound Yjs document state to React with y-react. The trickiest part was handling reconnection — Yjs stores the full document state and can sync diffs efficiently after reconnects.",
        codeExample: `// Real-time with Yjs + WebSocket (simplified)
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { useEffect, useState } from 'react';

function CollabEditor({ documentId }) {
  const [content, setContent] = useState('');
  
  useEffect(() => {
    // Shared document (CRDT)
    const ydoc = new Y.Doc();
    const ytext = ydoc.getText('content');
    
    // Sync over WebSocket
    const provider = new WebsocketProvider(
      'wss://your-server.com',
      documentId,
      ydoc
    );
    
    // React to changes (from any client)
    ytext.observe(() => {
      setContent(ytext.toString());
    });
    
    // Cursor awareness
    const awareness = provider.awareness;
    awareness.setLocalStateField('user', {
      name: 'Alice',
      color: '#8b5cf6',
    });
    
    return () => provider.destroy();
  }, [documentId]);
  
  return <textarea value={content} onChange={...} />;
}`,
        followUpQuestions: [
            "What is operational transformation?",
            "How do CRDTs differ from OT?",
            "How do you handle offline editing?",
        ],
        commonMistakes: [
            "Using polling instead of WebSockets for real-time features",
            "Not handling conflict resolution — last-write-wins causes data loss",
        ],
    },
    {
        id: "sd-4",
        question: "How do you approach code splitting and bundle optimization?",
        difficulty: "Medium",
        category: "Performance",
        tags: ["code splitting", "bundle", "webpack", "lazy loading"],
        beginnerAnswer:
            "Code splitting breaks your JavaScript bundle into smaller chunks that load on demand instead of all at once. React.lazy() and dynamic imports enable this.",
        professionalAnswer:
            "Code splitting strategies: route-based splitting (each route loads its own chunk — most impactful), component-based splitting with React.lazy + Suspense, vendor chunk splitting (separate rarely-changing dependencies). Tools: webpack's SplitChunksPlugin, Rollup's manualChunks, Next.js automatic splitting. Analyze bundles with Bundle Analyzer. Key metrics: initial JS budget (< 170KB gzipped), Time to Interactive, Lighthouse score.",
        realProjectAnswer:
            "On a dashboard app with a 2MB bundle, I used three strategies: 1) Route splitting — each dashboard section loaded only when navigated to, cutting initial load by 60%. 2) Deferred analytics — moved the analytics SDK to dynamic import on first user interaction, saving 80KB from initial parse. 3) Vendor optimization — moved chart library (recharts) to a separate chunk with prefetch, so it downloaded during idle time. Bundle went from 2MB to 380KB initial load.",
        codeExample: `// 1. Route-based splitting in Next.js (automatic)
// Each page is automatically code-split

// 2. Component-based splitting
import { lazy, Suspense } from 'react';

const HeavyChart = lazy(() => import('./HeavyChart'));
const ModalEditor = lazy(() => import('./ModalEditor'));

function Dashboard() {
  const [showEditor, setShowEditor] = useState(false);
  return (
    <>
      <Suspense fallback={<ChartSkeleton />}>
        <HeavyChart />  {/* loads only when Dashboard renders */}
      </Suspense>
      {showEditor && (
        <Suspense fallback={<Spinner />}>
          <ModalEditor />  {/* loads only when opened */}
        </Suspense>
      )}
    </>
  );
}

// 3. Dynamic import with prefetch hint
const loadAnalytics = () => import(
  /* webpackPrefetch: true */ './analytics'
);

// Load on idle
requestIdleCallback(() => loadAnalytics());

// 4. Analyze your bundle
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});`,
        followUpQuestions: [
            "What is tree shaking?",
            "What is the difference between code splitting and lazy loading?",
            "How do you measure the impact of bundle optimization?",
        ],
        commonMistakes: [
            "Splitting too aggressively — too many small chunks creates waterfall network requests",
            "Not analyzing the bundle before optimizing (guess-based optimization)",
        ],
    },
];

export const systemDesignFlashCards = [
    { front: "What is a CDN?", back: "Content Delivery Network — geographically distributed servers that cache and serve static assets from the location closest to the user, reducing latency.", category: "Infrastructure" },
    { front: "What is micro-frontend architecture?", back: "Splitting a frontend app into independently deployable pieces, each owned by a different team. Enables independent deployment and tech stack flexibility.", category: "Architecture" },
    { front: "What is stale-while-revalidate?", back: "Serve cached (stale) data immediately for fast response, then fetch fresh data in the background and update the cache/UI when ready.", category: "Caching" },
    { front: "What is tree shaking?", back: "Dead code elimination — bundlers (webpack/rollup) remove exported code that is never imported/used, reducing bundle size.", category: "Performance" },
    { front: "What are Core Web Vitals?", back: "LCP (Largest Contentful Paint) < 2.5s, FID/INP (Interaction to Next Paint) < 200ms, CLS (Cumulative Layout Shift) < 0.1. Google's performance signals.", category: "Performance" },
];
