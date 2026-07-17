import type { IQ } from "./js-interview-questions";

export const reactInterviewQuestions: IQ[] = [
  {
    id: "react-basics-1",
    q: "What is React?",
    category: "Basics",
    difficulty: "Easy",
    answer: "React is a JavaScript library (not a framework) built by Facebook for building fast, interactive user interfaces. React breaks the UI into small reusable pieces called Components. It uses a Virtual DOM to efficiently update only what changed, making it very fast.",
    points: [
      "Library (not framework) — only handles UI layer",
      "Component-based: UI split into reusable pieces",
      "Virtual DOM: updates only what changed (fast)",
      "Declarative: describe WHAT you want, React handles HOW",
      "Used for Single Page Applications (SPA)",
    ],
    code: `// React component
function ProductCard({ name, price }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>₹{price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

// Reuse anywhere
<ProductCard name="Apple" price={120} />
<ProductCard name="Mango" price={80} />`,
    tip: "Say: React is a UI library that uses components and Virtual DOM to build fast, reusable interfaces.",
  },
  {
    id: "react-vdom-1",
    q: "What is the Virtual DOM and how does it work?",
    category: "Core",
    difficulty: "Medium",
    answer: "Virtual DOM is a lightweight JavaScript copy of the real DOM kept in memory. When state changes, React creates a new Virtual DOM, compares it with the old one (diffing), finds what changed, and updates ONLY those parts in the real DOM. This is faster than updating the whole real DOM.",
    points: [
      "Virtual DOM = JS object representation of real DOM",
      "When state changes: new VDOM created",
      "Diffing: old VDOM vs new VDOM compared",
      "Reconciliation: minimal changes applied to real DOM",
      "Much faster than direct DOM manipulation",
    ],
    code: `// When you call setState:
setCount(count + 1);

// React internally:
// 1. Creates new Virtual DOM tree
// 2. Compares with previous Virtual DOM (diffing)
// 3. Finds: only <p>Count: {count}</p> changed
// 4. Updates ONLY that one element in real DOM
// 5. Does NOT re-render the whole page`,
    flow: [
      "State changes → React re-renders component",
      "New Virtual DOM tree created (JS objects)",
      "Diffing: new VDOM vs old VDOM",
      "React finds minimal set of changes",
      "Only changed parts updated in real DOM",
      "Browser paints updated pixels",
    ],
    tip: "Key insight: Without Virtual DOM, every state change would update the entire real DOM — very slow. React batches and minimizes DOM updates.",
  },
  {
    id: "react-jsx-1",
    q: "What is JSX?",
    category: "JSX",
    difficulty: "Easy",
    answer: "JSX is JavaScript XML — a syntax extension that lets us write HTML-like code inside JavaScript. Browsers cannot understand JSX directly — Babel compiles JSX into React.createElement() calls. JSX makes React code more readable and intuitive.",
    points: [
      "JSX = JavaScript + XML-like syntax",
      "Browsers cannot read JSX — Babel compiles it",
      "JSX compiles to: React.createElement(type, props, children)",
      "Must have ONE root parent element (or Fragment)",
      "class → className, for → htmlFor in JSX",
    ],
    code: `// What you write (JSX)
const element = (
  <h1 className="title">Hello, {name}!</h1>
);

// What Babel compiles it to
const element = React.createElement(
  'h1',
  { className: 'title' },
  'Hello, ', name, '!'
);

// JSX Rules:
// 1. Return single parent element
// 2. All tags must be closed: <img /> <br />
// 3. class → className, for → htmlFor
// 4. Use {} for JS expressions
const jsx = (
  <div>
    <h1>{user.name}</h1>
    {isLoggedIn && <p>Welcome back!</p>}
    {items.map(item => <li key={item.id}>{item.name}</li>)}
  </div>
);`,
    tip: "JSX is just syntactic sugar for React.createElement(). Babel is the tool that converts it to valid JavaScript.",
  },
  {
    id: "react-comp-1",
    q: "What is the difference between Functional and Class Components?",
    category: "Components",
    difficulty: "Medium",
    answer: "Functional components are plain JavaScript functions that return JSX. Class components extend React.Component and use this.state. Today, Functional Components with Hooks are the standard — simpler, less code, same power. Class components are legacy.",
    points: [
      "Functional: simple function, uses Hooks (useState, useEffect)",
      "Class: extends React.Component, uses this.state, this.setState",
      "Functional components are simpler and preferred today",
      "Hooks give functional components all class component features",
      "No 'this' binding issues in functional components",
    ],
    code: `// ✅ Functional Component (modern, preferred)
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = "Count: " + count;
  }, [count]);

  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}

// ❌ Class Component (legacy, avoid for new code)
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidUpdate() {
    document.title = "Count: " + this.state.count;
  }

  render() {
    return (
      <button onClick={() => this.setState({ count: this.state.count + 1 })}>
        {this.state.count}
      </button>
    );
  }
}`,
    tip: "Always use Functional Components with Hooks in new projects. Class components are only relevant when maintaining old codebases.",
  },
  {
    id: "react-state-1",
    q: "What is State? What is useState?",
    category: "State",
    difficulty: "Easy",
    answer: "State is data that can change over time and when it changes, React re-renders the component. useState is a hook that adds state to functional components. It returns the current value and a setter function. Never mutate state directly — always use the setter.",
    points: [
      "State = component's dynamic data that can change",
      "useState returns [value, setter] array",
      "Calling setter triggers re-render with new value",
      "State is local to the component (unless lifted up)",
      "Never do: state.count++ — always use setState",
    ],
    code: `import { useState } from 'react';

function FruitCart() {
  const [count, setCount] = useState(0);           // number
  const [user, setUser] = useState(null);           // object
  const [items, setItems] = useState([]);           // array
  const [isLoading, setIsLoading] = useState(false);// boolean

  // ✅ Correct: functional update
  const addItem = (item) => {
    setItems(prev => [...prev, item]); // don't mutate!
  };

  // ✅ Correct: object update
  const updateUser = (name) => {
    setUser(prev => ({ ...prev, name })); // spread first
  };

  // ❌ Wrong: direct mutation
  // items.push(item);    // React won't re-render!
  // user.name = name;    // React won't re-render!

  return <div>Cart: {count} items</div>;
}`,
    tip: "Rule: NEVER mutate state directly. Always create a new value with the setter. React compares by reference.",
  },
  {
    id: "react-props-1",
    q: "What are Props? What is the difference between Props and State?",
    category: "Props",
    difficulty: "Easy",
    answer: "Props (properties) are data passed FROM parent TO child component. They are read-only — child cannot change props. State is the component's own data that it manages internally and can change. Props come from outside, State lives inside.",
    points: [
      "Props: passed from parent, read-only, external data",
      "State: component's own data, can change, internal",
      "Props flow down (parent → child), never up",
      "To pass data up: use callback functions as props",
    ],
    code: `// Parent passes data as PROPS
function ProductList() {
  const [cart, setCart] = useState([]); // STATE - parent owns it

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
  };

  return (
    <ProductCard
      name="Apple"          // prop
      price={120}           // prop
      onAddToCart={addToCart} // prop (callback)
    />
  );
}

// Child receives PROPS (read-only)
function ProductCard({ name, price, onAddToCart }) {
  const [liked, setLiked] = useState(false); // STATE - child owns it

  return (
    <div>
      <h2>{name}</h2>        {/* from props */}
      <p>₹{price}</p>        {/* from props */}
      <button onClick={() => onAddToCart({ name, price })}>
        Add to Cart
      </button>
    </div>
  );
}`,
    tip: "Props = parameters passed to a component. State = component's own memory. Props down, callbacks up.",
  },
  {
    id: "react-useeffect-1",
    q: "What is useEffect? When does it run?",
    category: "Hooks",
    difficulty: "Medium",
    answer: "useEffect is used to handle side effects in React — things that happen outside the component like API calls, timers, subscriptions, and DOM manipulation. It runs AFTER the component renders. The dependency array controls WHEN it runs.",
    points: [
      "Side effects: API calls, timers, event listeners, DOM updates",
      "useEffect runs after every render by default",
      "[] dependency: runs only on mount (component first appears)",
      "[dep] dependency: runs when dep changes",
      "Return a cleanup function to prevent memory leaks",
    ],
    code: `import { useState, useEffect } from 'react';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Runs on mount ([] = once)
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []); // empty = run once when component mounts

  // ✅ Runs when searchTerm changes
  useEffect(() => {
    // search logic
  }, [searchTerm]);

  // ✅ With cleanup (prevent memory leak)
  useEffect(() => {
    const timer = setInterval(() => tick(), 1000);
    return () => clearInterval(timer); // cleanup!
  }, []);

  return loading ? <p>Loading...</p> : <ul>{/* list */}</ul>;
}`,
    flow: [
      "Component renders → DOM updated",
      "useEffect runs (after paint)",
      "[] → runs once on mount",
      "[dep] → runs when dep value changes",
      "No array → runs after EVERY render",
      "return fn → cleanup runs before next effect or unmount",
    ],
    tip: "Most common pattern: [] for API calls on mount, [id] when you fetch by id. Always clean up timers/subscriptions.",
  },
  {
    id: "react-useref-1",
    q: "What is useRef? How is it different from useState?",
    category: "Hooks",
    difficulty: "Medium",
    answer: "useRef returns a mutable object { current: value } that persists across renders WITHOUT causing re-renders when changed. useState causes re-render when changed. useRef is used for: accessing DOM elements directly, storing previous values, and persisting values without triggering re-renders.",
    points: [
      "useRef: changing .current does NOT trigger re-render",
      "useState: changing value DOES trigger re-render",
      "useRef: accessing DOM elements (focus, scroll, measure)",
      "useRef: storing interval/timer IDs for cleanup",
    ],
    code: `import { useState, useRef } from 'react';

function SearchInput() {
  const inputRef = useRef(null); // DOM access
  const timerRef = useRef(null); // store timer ID

  // Focus the input programmatically
  const handleClick = () => {
    inputRef.current.focus(); // direct DOM access!
  };

  // Store timer without causing re-render
  const startTimer = () => {
    timerRef.current = setInterval(() => console.log('tick'), 1000);
  };
  const stopTimer = () => {
    clearInterval(timerRef.current); // no re-render needed
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
}

// useRef vs useState
const countRef = useRef(0);     // change: no re-render
const [count, setCount] = useState(0); // change: re-render!`,
    tip: "useRef = mutable box that doesn't trigger re-render. Perfect for DOM access and storing values that don't affect UI.",
  },
  {
    id: "react-usememo-1",
    q: "What is useMemo? What is useCallback?",
    category: "Performance",
    difficulty: "Hard",
    answer: "useMemo caches the RESULT of an expensive calculation — recalculates only when dependencies change. useCallback caches a FUNCTION REFERENCE — recreates only when dependencies change. Both are optimization tools to prevent unnecessary work on re-renders.",
    points: [
      "useMemo: cache expensive computed VALUE",
      "useCallback: cache stable FUNCTION reference",
      "Both take dependency array — recalculate only on dep change",
      "Don't overuse — has its own overhead",
      "useCallback is useful when passing functions to React.memo children",
    ],
    code: `import { useMemo, useCallback } from 'react';

function ProductList({ products, onAddToCart }) {
  // useMemo: expensive filtering - recalculates only when products changes
  const expensiveFilter = useMemo(() => {
    console.log('Filtering...');
    return products.filter(p => p.price > 100 && p.inStock);
  }, [products]); // only recalculate when products changes

  // useCallback: stable function reference for child component
  const handleAddToCart = useCallback((product) => {
    onAddToCart(product);
    analytics.track('add_to_cart', product);
  }, [onAddToCart]); // only recreate when onAddToCart changes

  return (
    <div>
      {expensiveFilter.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          onAdd={handleAddToCart} // stable reference!
        />
      ))}
    </div>
  );
}

// React.memo: skip re-render if props unchanged
const ProductCard = React.memo(({ product, onAdd }) => {
  console.log('ProductCard renders');
  return <div>{product.name}</div>;
});`,
    tip: "Rule: Profile first, then optimize. useMemo for expensive calculations, useCallback for functions passed to React.memo children.",
  },
  {
    id: "react-context-1",
    q: "What is Context API? What is Prop Drilling?",
    category: "State Management",
    difficulty: "Medium",
    answer: "Prop Drilling is passing props through many nested components just to reach a deeply nested child — messy and hard to maintain. Context API solves this by creating a global state that any component can access directly without passing props through every level.",
    points: [
      "Prop Drilling: passing props A→B→C→D just to reach D",
      "Context API: create global data any component can access",
      "3 steps: createContext → Provider → useContext",
      "Good for: theme, user data, language/locale",
      "Not ideal for high-frequency updates (use Redux/Zustand for that)",
    ],
    code: `import { createContext, useContext, useState } from 'react';

// 1. Create Context
const AuthContext = createContext(null);

// 2. Provider wraps the app
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const userData = await loginAPI(email, password);
    setUser(userData);
  };

  return (
    <AuthContext.Provider value={{ user, login }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Any component can consume it
function Navbar() {
  const { user } = useContext(AuthContext); // no prop drilling!
  return <div>{user ? user.name : 'Login'}</div>;
}

// ❌ Prop Drilling (messy)
<App user={user}>
  <Header user={user}>
    <Navbar user={user}>
      <UserMenu user={user} />  {/* just needed it here */}
    </Navbar>
  </Header>
</App>`,
    tip: "Context API = global state for React. Use for: auth, theme, cart. For complex state, use Redux Toolkit.",
  },
];

export const reactMoreQuestions: IQ[] = [
  {
    id: "react-keys-1",
    q: "What are Keys in React? Why shouldn't we use index as key?",
    category: "Lists",
    difficulty: "Medium",
    answer: "Keys are special props that help React identify which items in a list have changed, been added, or removed. React uses keys for efficient reconciliation. Using array index as key causes bugs when the list is reordered — React gets confused about which component maps to which data.",
    points: [
      "Keys must be unique among siblings (not globally)",
      "Keys help React avoid re-rendering unchanged items",
      "Index as key: breaks when list reorders or items inserted",
      "Use stable unique ID (from database) as key",
      "Key is not accessible as prop inside the component",
    ],
    code: `// ❌ Index as key — BAD (causes bugs on reorder)
{items.map((item, index) => (
  <ProductCard key={index} product={item} />
))}

// ✅ Stable unique ID — GOOD
{items.map(item => (
  <ProductCard key={item._id} product={item} />
))}

// Why index is bad:
// Original: [Apple(0), Mango(1), Banana(2)]
// Delete Mango → [Apple(0), Banana(1)]
// React sees key=1 → thinks Banana is Mango → wrong state!
// With IDs, React correctly identifies which was removed`,
    tip: "Always use database _id or unique identifier as key. Index is only safe when list is static and never reordered.",
  },
  {
    id: "react-lazy-1",
    q: "What is Lazy Loading and Suspense in React?",
    category: "Performance",
    difficulty: "Medium",
    answer: "Lazy Loading delays loading a component until it's actually needed, reducing the initial bundle size. React.lazy() dynamically imports a component. Suspense shows a fallback UI while the lazy component loads. This is called Code Splitting.",
    points: [
      "React.lazy() + dynamic import() = code splitting",
      "Component code only downloaded when needed",
      "Suspense wraps lazy component, shows fallback while loading",
      "Reduces initial JS bundle size → faster initial load",
      "Used for large components: charts, editor, admin dashboard",
    ],
    code: `import { lazy, Suspense } from 'react';

// ❌ Without lazy - all loaded on startup
import AdminDashboard from './AdminDashboard'; // 200KB loaded always

// ✅ With lazy - only loads when user visits /admin
const AdminDashboard = lazy(() => import('./AdminDashboard'));
const HeavyChart = lazy(() => import('./charts/HeavyChart'));

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<div>Loading admin...</div>}>
              <AdminDashboard />
            </Suspense>
          }
        />
      </Routes>
    </Router>
  );
}`,
    tip: "Lazy load large components that aren't needed on initial page load: admin panels, charts, editors, modals.",
  },
  {
    id: "react-controlled-1",
    q: "What are Controlled and Uncontrolled Components?",
    category: "Forms",
    difficulty: "Medium",
    answer: "Controlled component: React controls the form element's value via state. Every keystroke updates state and React re-renders. Uncontrolled component: DOM handles its own state, accessed via ref. Controlled is preferred — predictable and easy to validate.",
    points: [
      "Controlled: value from React state + onChange updates state",
      "Uncontrolled: value from DOM, read via useRef",
      "Controlled = Single source of truth (React state)",
      "Uncontrolled = DOM is source of truth",
      "Controlled is preferred for validation and dynamic forms",
    ],
    code: `// ✅ Controlled Component (preferred)
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // email and password available here in state
    loginUser({ email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}           // controlled by React state
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
    </form>
  );
}

// Uncontrolled Component (use only when necessary)
function UncontrolledForm() {
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(emailRef.current.value); // read from DOM
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={emailRef} type="email" defaultValue="" />
    </form>
  );
}`,
    tip: "Use controlled components for forms. Uncontrolled is fine for file inputs (can't control file value anyway).",
  },
  {
    id: "react-router-1",
    q: "What is React Router? Explain useNavigate.",
    category: "Routing",
    difficulty: "Medium",
    answer: "React Router is the standard library for routing in React SPAs. It enables navigation between views without page reload. Routes match URL to components. useNavigate is a hook for programmatic navigation — redirect user after form submit, login, etc.",
    points: [
      "BrowserRouter wraps the app and enables routing",
      "Routes and Route define URL → component mapping",
      "Link replaces <a> tag — no page reload",
      "useNavigate: programmatic navigation after events",
      "Dynamic routes: /products/:id — access via useParams()",
    ],
    code: `import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';

// App setup
function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

// useNavigate - programmatic navigation
function LoginForm() {
  const navigate = useNavigate();

  const handleLogin = async (data) => {
    await loginUser(data);
    navigate('/dashboard'); // redirect after login
    // navigate(-1) = go back
  };
}

// useParams - access URL params
function ProductDetail() {
  const { id } = useParams(); // /products/123 → id = "123"
  // fetch product by id
}`,
    tip: "Link vs useNavigate: Link for navigation in JSX, useNavigate for navigation after events (submit, login, delete).",
  },
  {
    id: "react-perf-1",
    q: "How do you optimize a slow React application?",
    category: "Performance",
    difficulty: "Hard",
    answer: "Start by profiling with React DevTools to find what's re-rendering unnecessarily. Common fixes: React.memo to prevent child re-renders, useMemo for expensive calculations, useCallback for stable function refs, lazy loading large components, virtualizing long lists.",
    points: [
      "1. Profile first — React DevTools Profiler shows re-renders",
      "2. React.memo — prevent child re-render if props unchanged",
      "3. useMemo — cache expensive filtered/sorted data",
      "4. useCallback — stable function for React.memo children",
      "5. Lazy load — split code for large components",
      "6. Virtualize long lists — react-window for 1000+ items",
    ],
    code: `// Step 1: Find what's re-rendering (React DevTools)

// Step 2: Prevent unnecessary re-renders
const ProductCard = React.memo(({ product, onAdd }) => {
  return <div onClick={() => onAdd(product)}>{product.name}</div>;
}); // only re-renders if product or onAdd changes

// Step 3: Cache expensive operations
const sortedProducts = useMemo(() => {
  return products.sort((a, b) => a.price - b.price);
}, [products]); // only re-sorts when products changes

// Step 4: Stable function reference
const handleAdd = useCallback((product) => {
  setCart(prev => [...prev, product]);
}, []); // stable — ProductCard won't re-render unnecessarily

// Step 5: Lazy load large components
const AdminPanel = lazy(() => import('./AdminPanel'));

// Step 6: Virtualize long lists
import { FixedSizeList } from 'react-window';
<FixedSizeList height={600} itemCount={10000} itemSize={50}>
  {({ index, style }) => <div style={style}>{items[index]}</div>}
</FixedSizeList>`,
    tip: "Don't optimize prematurely. Profile first, then fix. Most issues: missing keys, unnecessary re-renders, heavy computations in render.",
  },
];
