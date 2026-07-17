import type { Question } from "./javascript-questions";

export const performanceQuestions: Question[] = [
    {
        id: "perf-1",
        question: "What are Core Web Vitals and why do they matter?",
        difficulty: "Medium",
        category: "Core Web Vitals",
        tags: ["LCP", "INP", "CLS", "performance", "SEO"],
        beginnerAnswer:
            "Core Web Vitals are Google's metrics for web performance: LCP (loading speed), INP (interactivity), and CLS (visual stability). They affect both user experience and SEO rankings.",
        professionalAnswer:
            "Core Web Vitals are a set of real-world, user-focused performance metrics: LCP (Largest Contentful Paint) — measures loading performance, should be < 2.5s. INP (Interaction to Next Paint) — measures responsiveness to user input, should be < 200ms (replaced FID in 2024). CLS (Cumulative Layout Shift) — measures visual stability, should be < 0.1. They're part of Google's Page Experience ranking signals, directly affecting SEO. Measured via Chrome UX Report (real-user data) and Lighthouse (lab data).",
        realProjectAnswer:
            "I monitor Core Web Vitals via Vercel Analytics and Chrome UX Report in production. For LCP: the most impactful fix is optimizing the hero image — convert to AVIF/WebP, add fetchpriority='high', preload it. For CLS: always set explicit width/height on images and iframes, avoid inserting content above existing content. For INP: profile long tasks with Performance panel, defer non-critical JS, use web workers for heavy computation. On a recent project, these fixes took our LCP from 4.2s to 1.8s.",
        codeExample: `// LCP optimization
// 1. Preload the LCP image
<link rel="preload" as="image" href="/hero.jpg" fetchpriority="high" />

// 2. Next.js Image with priority
<Image src="/hero.jpg" priority width={1200} height={600} alt="Hero" />

// CLS prevention
// Always specify dimensions on images
<img width="800" height="400" src="..." alt="..." />

// Avoid layout shifts from fonts
<style>
  @font-face {
    font-family: 'MyFont';
    src: url('/font.woff2');
    font-display: swap; /* prevent invisible text (FOIT) */
    size-adjust: 105%; /* compensate for fallback size diff */
  }
</style>

// INP optimization - break up long tasks
function processLargeList(items) {
  // ❌ blocks main thread
  items.forEach(item => heavyProcess(item));
  
  // ✅ yield to browser between chunks
  async function processInChunks(items) {
    for (let i = 0; i < items.length; i++) {
      heavyProcess(items[i]);
      if (i % 50 === 0) {
        await new Promise(r => setTimeout(r, 0)); // yield
      }
    }
  }
}

// Measure in JS
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log('LCP:', entry.startTime);
  }
});
observer.observe({ type: 'largest-contentful-paint', buffered: true });`,
        followUpQuestions: [
            "What replaced FID in Core Web Vitals?",
            "How do you measure CLS?",
            "What tools do you use to monitor performance in production?",
        ],
        commonMistakes: [
            "Only checking Lighthouse (lab data) — real users may differ; use CrUX for field data",
            "Optimizing LCP image but forgetting to add fetchpriority='high'",
        ],
    },
    {
        id: "perf-2",
        question: "What is lazy loading and how do you implement it?",
        difficulty: "Easy",
        category: "Loading",
        tags: ["lazy loading", "images", "components", "performance"],
        beginnerAnswer:
            "Lazy loading defers loading of resources (images, components, routes) until they're actually needed — typically when the user scrolls near them.",
        professionalAnswer:
            "Lazy loading reduces initial page weight and speeds up LCP by only loading what's immediately visible. Types: image lazy loading (loading='lazy' attribute or IntersectionObserver), JavaScript lazy loading (dynamic import(), React.lazy for components), route-based code splitting (each route is a separate chunk). The IntersectionObserver API is the modern way to implement custom lazy loading without scroll event listeners.",
        realProjectAnswer:
            "I use native loading='lazy' for all below-fold images — it's supported in all modern browsers and requires zero JS. For React components, I use React.lazy for heavy components like chart libraries, rich text editors, and modals. For routes in Next.js, code splitting is automatic. For custom lazy loading (e.g. an infinite list), I use IntersectionObserver with a sentinel element — cleaner and more performant than scroll listeners.",
        codeExample: `// 1. Native image lazy loading (simplest)
<img loading="lazy" src="/product.jpg" alt="Product" width="400" height="300" />

// 2. React component lazy loading
import { lazy, Suspense } from 'react';

const HeavyChart = lazy(() => import('./charts/HeavyChart'));
const RichTextEditor = lazy(() => import('./editors/RichText'));

function Dashboard() {
  return (
    <Suspense fallback={<div className="skeleton h-64" />}>
      <HeavyChart data={data} />
    </Suspense>
  );
}

// 3. IntersectionObserver for custom lazy loading
function useLazyLoad(ref) {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // stop observing after load
        }
      },
      { rootMargin: '200px' } // start loading 200px before visible
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  
  return isVisible;
}

function LazyImage({ src, alt }) {
  const ref = useRef(null);
  const isVisible = useLazyLoad(ref);
  return (
    <div ref={ref}>
      {isVisible && <img src={src} alt={alt} />}
    </div>
  );
}`,
        followUpQuestions: [
            "What is the difference between lazy loading and prefetching?",
            "Can lazy loading hurt performance?",
            "What is the IntersectionObserver API?",
        ],
        commonMistakes: [
            "Lazy loading the LCP image (hurts LCP — it should load eagerly with priority)",
            "Not specifying image dimensions with lazy loading (causes CLS)",
        ],
    },
    {
        id: "perf-3",
        question: "How does browser rendering work and what causes reflow/repaint?",
        difficulty: "Hard",
        category: "Browser Rendering",
        tags: ["reflow", "repaint", "rendering", "DOM", "performance"],
        beginnerAnswer:
            "The browser parses HTML → builds DOM, parses CSS → builds CSSOM, combines them into a Render Tree, calculates layout (reflow), then paints pixels (repaint). Changes to layout properties trigger expensive reflow.",
        professionalAnswer:
            "Critical Rendering Path: HTML → DOM, CSS → CSSOM, DOM+CSSOM → Render Tree → Layout (reflow) → Paint → Composite. Reflow (layout recalculation) is triggered by geometry changes: width, height, margin, position, font-size. Repaint is triggered by visual changes: color, background, visibility (no geometry change). Reflow always causes repaint. Composite-only changes (transform, opacity) are the cheapest — they skip reflow and paint, handled entirely by the GPU. Forced synchronous layout (layout thrashing) is a major perf killer.",
        realProjectAnswer:
            "Knowing this helps me choose the right CSS for animations. I always animate with transform and opacity instead of top/left/width — they're GPU composited, staying at 60fps. I avoid reading layout properties (offsetWidth, getBoundingClientRect) inside a loop after writes — that's layout thrashing. For complex animations I use will-change: transform to promote elements to their own compositor layer. Chrome DevTools Performance panel's 'Rendering' tab shows reflows as 'Layout' and repaints as 'Paint'.",
        codeExample: `// ❌ Layout thrashing - read/write inside loop
for (const el of elements) {
  const width = el.offsetWidth;    // READ - forces layout flush
  el.style.width = width + 10 + 'px'; // WRITE - invalidates layout
}

// ✅ Batch reads first, then writes
const widths = elements.map(el => el.offsetWidth); // all reads
elements.forEach((el, i) => {
  el.style.width = widths[i] + 10 + 'px'; // all writes
});

// ❌ Triggers reflow (geometry properties)
element.style.top = '10px';
element.style.width = '200px';
element.style.margin = '10px';

// ✅ Triggers only composite (GPU layer)
element.style.transform = 'translateY(10px)';
element.style.opacity = '0.5';

// CSS for smooth animations
.animated {
  will-change: transform; /* promotes to GPU layer */
  transform: translateX(0);
  transition: transform 300ms ease;
}

// requestAnimationFrame for JS animations
function animate() {
  element.style.transform = 'translateX(100px)';
  requestAnimationFrame(animate); // sync with browser paint
}`,
        followUpQuestions: [
            "What is the difference between reflow and repaint?",
            "What CSS properties trigger compositing only?",
            "What is will-change and when should you use it?",
        ],
        commonMistakes: [
            "Animating layout properties (top, left, width) instead of transform",
            "Using will-change on every element (wastes GPU memory)",
        ],
    },
];

export const performanceFlashCards = [
    { front: "What is LCP?", back: "Largest Contentful Paint — time until the largest image or text block is rendered. Target: < 2.5s. Fix: optimize hero images, reduce server response time.", category: "Core Web Vitals" },
    { front: "What is CLS?", back: "Cumulative Layout Shift — measures unexpected layout shifts. Target: < 0.1. Fix: always set image dimensions, avoid inserting content above existing content.", category: "Core Web Vitals" },
    { front: "What is INP?", back: "Interaction to Next Paint — time from user interaction to next frame. Target: < 200ms. Fix: reduce long tasks, defer non-critical JS, use web workers.", category: "Core Web Vitals" },
    { front: "What triggers reflow?", back: "Changes to geometry: width, height, margin, padding, border, top, left, font-size, display. Reflow recalculates layout and is expensive.", category: "Rendering" },
    { front: "What CSS properties are GPU-composited?", back: "transform and opacity are handled by the GPU compositor — no reflow, no repaint. Use these for smooth 60fps animations.", category: "Rendering" },
    { front: "What is TTFB?", back: "Time To First Byte — time from browser request to first byte of response. Affected by server speed, network latency, CDN. Target: < 600ms.", category: "Metrics" },
];
