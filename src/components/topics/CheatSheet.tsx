"use client";

import React from "react";
import { motion } from "framer-motion";
import CodeBlock from "./CodeBlock";

interface CheatSheetProps {
    slug: string;
    title: string;
}

const cheatSheets: Record<string, React.ReactNode> = {
    javascript: (
        <div className="space-y-8">
            <Section title="Variables & Scope">
                <CodeBlock language="javascript" title="variables.js" code={`// Prefer const > let > avoid var
const PI = 3.14;         // immutable binding
let count = 0;           // mutable, block-scoped
var old = 'avoid';       // function-scoped, hoisted

// Destructuring
const { name, age = 25 } = user;          // object
const [first, ...rest] = array;           // array
const { a: renamed } = obj;              // rename

// Spread & Rest
const merged = { ...obj1, ...obj2 };     // merge
const copy = [...arr1, ...arr2];         // merge arrays
function sum(...nums) { }                // rest params`} />
            </Section>

            <Section title="Functions">
                <CodeBlock language="javascript" title="functions.js" code={`// Arrow vs regular
const arrow = (x) => x * 2;             // no own 'this'
function regular(x) { return x * 2; }  // has own 'this'

// Default params
function greet(name = 'World') { }

// Higher-order functions
const double = arr.map(x => x * 2);
const evens  = arr.filter(x => x % 2 === 0);
const sum    = arr.reduce((acc, x) => acc + x, 0);

// IIFE
(function() { /* isolated scope */ })();
(() => { /* arrow IIFE */ })();`} />
            </Section>

            <Section title="Async JavaScript">
                <CodeBlock language="javascript" title="async.js" code={`// Promise
const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve('data'), 1000);
});
p.then(data => console.log(data)).catch(err => {});

// Async/Await
async function fetchData() {
  try {
    const res = await fetch('/api/data');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}

// Parallel (faster!)
const [a, b] = await Promise.all([fetch1(), fetch2()]);

// Promise combinators
Promise.all([])         // all resolve OR first reject
Promise.allSettled([])  // all settle, never rejects
Promise.race([])        // first to settle wins
Promise.any([])         // first to RESOLVE wins`} />
            </Section>

            <Section title="Array Methods">
                <CodeBlock language="javascript" title="arrays.js" code={`const arr = [1, 2, 3, 4, 5];

arr.map(x => x * 2)            // [2,4,6,8,10]   - transform
arr.filter(x => x > 2)         // [3,4,5]         - filter
arr.reduce((a, x) => a + x, 0) // 15              - accumulate
arr.find(x => x > 3)           // 4               - first match
arr.findIndex(x => x > 3)      // 3               - first index
arr.some(x => x > 4)           // true            - any match?
arr.every(x => x > 0)          // true            - all match?
arr.includes(3)                 // true            - contains?
arr.flat(2)                     // flatten (depth 2)
arr.flatMap(x => [x, x * 2])   // map + flatten

// Mutating (use carefully!)
arr.push(6)    // add to end
arr.pop()      // remove from end
arr.unshift(0) // add to start
arr.shift()    // remove from start
arr.splice(1, 2, 'a') // remove 2 from index 1, insert 'a'
arr.sort((a, b) => a - b) // sort ascending`} />
            </Section>

            <Section title="Object Methods">
                <CodeBlock language="javascript" title="objects.js" code={`const obj = { a: 1, b: 2, c: 3 };

Object.keys(obj)    // ['a', 'b', 'c']
Object.values(obj)  // [1, 2, 3]
Object.entries(obj) // [['a',1], ['b',2], ['c',3]]
Object.assign({}, obj, { d: 4 }) // shallow merge
Object.freeze(obj)  // prevent all mutations
Object.fromEntries(entries) // entries → object

// Computed keys
const key = 'dynamic';
const o = { [key]: 'value' }; // { dynamic: 'value' }

// Optional chaining & nullish coalescing
const city = user?.address?.city ?? 'Unknown';`} />
            </Section>

            <Section title="Closures & Patterns">
                <CodeBlock language="javascript" title="closures.js" code={`// Closure
function counter() {
  let n = 0;
  return { inc: () => ++n, get: () => n };
}

// Debounce
const debounce = (fn, ms) => {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
};

// Memoize
const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};`} />
            </Section>
        </div>
    ),

    react: (
        <div className="space-y-8">
            <Section title="Hooks Quick Reference">
                <CodeBlock language="jsx" title="hooks.jsx" code={`// useState - local state
const [count, setCount] = useState(0);
setCount(prev => prev + 1); // functional update

// useEffect - side effects
useEffect(() => {
  // runs after render
  return () => { /* cleanup */ };
}, [dependency]); // [] = once, [dep] = on change

// useRef - mutable ref, no re-render
const ref = useRef(null);
ref.current.focus();

// useMemo - memoize expensive value
const sorted = useMemo(() => arr.sort(), [arr]);

// useCallback - memoize function reference
const handler = useCallback(() => { }, [dep]);

// useContext - consume context
const value = useContext(MyContext);

// useReducer - complex state
const [state, dispatch] = useReducer(reducer, init);
dispatch({ type: 'INCREMENT' });`} />
            </Section>

            <Section title="Component Patterns">
                <CodeBlock language="jsx" title="patterns.jsx" code={`// Controlled input
const [val, setVal] = useState('');
<input value={val} onChange={e => setVal(e.target.value)} />

// Conditional rendering
{isLoading ? <Spinner /> : <Content />}
{error && <Error message={error} />}
{items.length > 0 && <List items={items} />}

// List rendering
{items.map(item => (
  <Item key={item.id} {...item} />  // stable key!
))}

// Render props / children
function Layout({ children }) {
  return <div className="container">{children}</div>;
}

// Forwarding refs
const Input = forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));`} />
            </Section>

            <Section title="Performance Optimization">
                <CodeBlock language="jsx" title="performance.jsx" code={`// React.memo - skip re-render if props unchanged
const Button = React.memo(({ onClick, label }) => (
  <button onClick={onClick}>{label}</button>
));

// useCallback - stable function reference
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);

// useMemo - expensive computation
const filtered = useMemo(
  () => list.filter(item => item.active),
  [list]
);

// Lazy loading
const HeavyComponent = lazy(() => import('./Heavy'));
<Suspense fallback={<Loading />}>
  <HeavyComponent />
</Suspense>

// Key tip: profile FIRST, then optimize`} />
            </Section>
        </div>
    ),

    css: (
        <div className="space-y-8">
            <Section title="Flexbox Cheat Sheet">
                <CodeBlock language="css" title="flexbox.css" code={`/* Container */
.flex {
  display: flex;
  flex-direction: row | column;         /* main axis */
  justify-content: flex-start | center | flex-end
                 | space-between | space-around | space-evenly;
  align-items: stretch | center | flex-start | flex-end | baseline;
  flex-wrap: nowrap | wrap;
  gap: 16px;
}

/* Item */
.item {
  flex: 1;          /* flex: 1 1 0  (grow shrink basis) */
  flex: 0 0 200px;  /* fixed 200px  */
  align-self: center; /* override parent align-items */
  order: 2;           /* visual reordering */
}`} />
            </Section>

            <Section title="CSS Grid Cheat Sheet">
                <CodeBlock language="css" title="grid.css" code={`/* Container */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-template-rows: auto;
  gap: 16px;
  
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}

/* Item */
.item {
  grid-column: 1 / 3;   /* span 2 columns */
  grid-column: span 2;  /* same */
  grid-row: 1 / 3;
  grid-area: header;    /* use named area */
}`} />
            </Section>

            <Section title="CSS Units & Variables">
                <CodeBlock language="css" title="units.css" code={`/* Relative units */
1rem  = root font-size (16px default)
1em   = parent font-size
1vw   = 1% viewport width
1vh   = 1% viewport height
1%    = relative to parent

/* CSS Custom Properties */
:root {
  --primary: #8b5cf6;
  --spacing: 1rem;
  --radius: 0.5rem;
}
.button {
  background: var(--primary);
  padding: var(--spacing);
  border-radius: var(--radius);
}

/* Modern responsive without media queries */
font-size: clamp(1rem, 2.5vw, 2rem);
width: min(100%, 800px);
width: max(300px, 50%);`} />
            </Section>
        </div>
    ),

    html: (
        <div className="space-y-8">
            <Section title="Semantic Elements">
                <CodeBlock language="html" title="semantic.html" code={`<header>   <!-- site/section header -->
<nav>      <!-- navigation links -->
<main>     <!-- main content (one per page) -->
<article>  <!-- self-contained content -->
<section>  <!-- thematic grouping with heading -->
<aside>    <!-- tangentially related content -->
<footer>   <!-- site/section footer -->
<figure>   <!-- self-contained media -->
<figcaption> <!-- caption for figure -->
<time datetime="2024-01-15"> <!-- machine-readable date -->
<address>  <!-- contact information -->
<mark>     <!-- highlighted text -->
<details> / <summary> <!-- disclosure widget -->`} />
            </Section>

            <Section title="Forms Best Practices">
                <CodeBlock language="html" title="forms.html" code={`<form action="/submit" method="post" novalidate>
  <!-- Always associate labels with inputs -->
  <label for="email">Email</label>
  <input
    id="email"
    type="email"
    name="email"
    autocomplete="email"
    required
    aria-describedby="email-hint"
  />
  <p id="email-hint">We'll never share your email</p>

  <!-- Fieldset for groups -->
  <fieldset>
    <legend>Preferences</legend>
    <label><input type="radio" name="color" value="red"> Red</label>
    <label><input type="radio" name="color" value="blue"> Blue</label>
  </fieldset>

  <button type="submit">Submit</button>
</form>`} />
            </Section>
        </div>
    ),

    nextjs: (
        <div className="space-y-8">
            <Section title="App Router File Conventions">
                <CodeBlock language="text" title="structure" code={`app/
├── layout.tsx         # Root layout (required)
├── page.tsx           # Route UI
├── loading.tsx        # Suspense fallback
├── error.tsx          # Error boundary
├── not-found.tsx      # 404 UI
├── route.ts           # API endpoint
├── [slug]/            # Dynamic segment
│   └── page.tsx
├── (group)/           # Route group (no URL impact)
│   └── page.tsx
└── @modal/            # Parallel route slot`} />
            </Section>

            <Section title="Fetch & Caching">
                <CodeBlock language="typescript" title="fetching.ts" code={`// SSG - cache forever (default)
fetch(url, { cache: 'force-cache' });

// SSR - no cache
fetch(url, { cache: 'no-store' });

// ISR - revalidate every N seconds
fetch(url, { next: { revalidate: 3600 } });

// On-demand revalidation
import { revalidatePath, revalidateTag } from 'next/cache';
revalidatePath('/blog');
revalidateTag('posts');

// Route-level
export const dynamic = 'force-dynamic'; // always SSR
export const revalidate = 60;            // ISR every 60s`} />
            </Section>
        </div>
    ),
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div>
            <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-gradient-to-b from-violet-500 to-blue-500 rounded-full inline-block" />
                {title}
            </h3>
            {children}
        </div>
    );
}

export default function CheatSheet({ slug, title }: CheatSheetProps) {
    const content = cheatSheets[slug];

    if (!content) {
        return (
            <div className="text-center py-16 text-muted-foreground">
                <FileTextIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="font-medium mb-1">Cheat Sheet Coming Soon</p>
                <p className="text-sm">We're working on the {title} cheat sheet.</p>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">📋</span>
                <h2 className="text-xl font-bold">{title} Cheat Sheet</h2>
                <span className="ml-auto text-xs text-muted-foreground px-2.5 py-1 bg-secondary rounded-full">
                    Quick Reference
                </span>
            </div>
            {content}
        </div>
    );
}

function FileTextIcon({ className }: { className?: string }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
    );
}
