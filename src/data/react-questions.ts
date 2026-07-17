import type { Question } from "./javascript-questions";

export const reactQuestions: Question[] = [
    {
        id: "react-1",
        question: "What is the Virtual DOM and how does it work?",
        difficulty: "Medium",
        category: "Core Concepts",
        tags: ["virtual dom", "reconciliation", "performance"],
        beginnerAnswer:
            "The Virtual DOM is a lightweight copy of the real DOM that React keeps in memory. When state changes, React updates the virtual DOM first, then efficiently updates only what changed in the real DOM.",
        professionalAnswer:
            "The Virtual DOM is an in-memory representation of the real DOM nodes. When state/props change, React creates a new virtual DOM tree and performs 'diffing' — comparing the new tree with the previous one using a reconciliation algorithm (Fiber). This algorithm runs in O(n) time (instead of O(n³) for full tree comparison) by using heuristics: elements of different types produce different trees, and keys help identify stable elements across re-renders. React batches DOM updates for optimal performance.",
        realProjectAnswer:
            "Understanding the Virtual DOM helps me write performant React code. I use keys correctly in lists to help React's reconciliation. I avoid unnecessary re-renders using React.memo, useMemo, and useCallback. I know that expensive components should be split to minimize the scope of re-renders. When I profile my apps with React DevTools, I look for components that re-render too frequently, which the reconciliation process would catch.",
        codeExample: `// React reconciliation example

// ❌ Without keys - React re-renders all items
<ul>
  {items.map((item, index) => (
    <li key={index}>{item.name}</li> // index as key is bad
  ))}
</ul>

// ✅ With stable keys - React knows which item changed
<ul>
  {items.map(item => (
    <li key={item.id}>{item.name}</li> // unique ID as key
  ))}
</ul>

// Preventing unnecessary re-renders
const ExpensiveComponent = React.memo(({ data }) => {
  // Only re-renders when 'data' changes
  return <div>{/* expensive rendering */}</div>;
});

// Without memo, this re-renders every time Parent renders
// even if data prop is the same reference`,
        followUpQuestions: [
            "What is React Fiber?",
            "When does React batch state updates?",
            "Why are keys important in lists?",
        ],
        commonMistakes: [
            "Using array indices as keys (causes issues when list reorders)",
            "Mutating state directly (React won't detect the change)",
        ],
    },
    {
        id: "react-2",
        question: "Explain useState and useEffect hooks.",
        difficulty: "Easy",
        category: "Hooks",
        tags: ["hooks", "useState", "useEffect", "side effects"],
        beginnerAnswer:
            "useState lets you add state to functional components. useEffect lets you perform side effects like data fetching, subscriptions, or DOM manipulation.",
        professionalAnswer:
            "useState returns a state variable and a setter function; calling the setter triggers a re-render with the new value. React batches state updates in event handlers (React 18 batches all updates). useEffect takes a callback and an optional dependency array. The callback runs after render. The dependency array controls when it runs: [] means only on mount, [dep] means when dep changes, and omitting it means every render. Return a cleanup function to handle subscriptions and timers.",
        realProjectAnswer:
            "I use useState for local UI state like form inputs, toggles, and loading states. For complex state, I upgrade to useReducer. useEffect is my go-to for data fetching, subscriptions, and syncing with external systems. I'm careful about the dependency array — I use the eslint-plugin-react-hooks exhaustive-deps rule to ensure I don't miss dependencies. In React 18, I also use the new useTransition hook to mark non-urgent state updates.",
        codeExample: `// useState with various types
function Counter() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  
  // Functional update (safe when new state depends on old state)
  const increment = () => setCount(prev => prev + 1);
  
  // Object update - must spread to avoid mutation
  const updateName = (name) => 
    setUser(prev => ({ ...prev, name }));
  
  return <button onClick={increment}>{count}</button>;
}

// useEffect patterns
function DataFetcher({ userId }) {
  const [data, setData] = useState(null);
  
  // Run when userId changes
  useEffect(() => {
    let cancelled = false; // prevent stale state updates
    
    async function fetchData() {
      const result = await fetchUser(userId);
      if (!cancelled) setData(result);
    }
    
    fetchData();
    
    // Cleanup function
    return () => {
      cancelled = true;
    };
  }, [userId]); // dependency array
  
  return <div>{data?.name}</div>;
}`,
        followUpQuestions: [
            "What is the stale closure problem in useEffect?",
            "When should you use useLayoutEffect instead of useEffect?",
            "How do you prevent infinite loops in useEffect?",
        ],
        commonMistakes: [
            "Missing dependencies in the dependency array",
            "Not cleaning up subscriptions/timers (memory leaks)",
            "Using async functions directly as useEffect callback",
        ],
    },
    {
        id: "react-3",
        question: "What is useMemo and useCallback? When should you use them?",
        difficulty: "Medium",
        category: "Hooks",
        tags: ["useMemo", "useCallback", "performance", "memoization"],
        beginnerAnswer:
            "useMemo caches the result of an expensive calculation. useCallback caches a function reference. Both help prevent unnecessary work on re-renders.",
        professionalAnswer:
            "useMemo memoizes a computed value, recalculating only when dependencies change — useful for expensive calculations or stable object/array references. useCallback memoizes a function reference, recalculating only when dependencies change — useful when passing callbacks to memoized child components. Both are optimization tools; over-using them can actually hurt performance due to the comparison overhead. Use them when you have a real performance problem, not preemptively.",
        realProjectAnswer:
            "I use useMemo when I have truly expensive computations like filtering/sorting large lists that would be recalculated on every render. I use useCallback when passing functions to child components wrapped in React.memo, or when functions are in the dependency array of useEffect — without useCallback, a new function reference each render would cause the effect to re-run. I profile with React DevTools before adding these optimizations.",
        codeExample: `// useMemo - cache expensive calculation
function ProductList({ products, filter }) {
  // Recalculates only when products or filter changes
  const filtered = useMemo(() => {
    console.log('Filtering...'); // expensive
    return products.filter(p => p.category === filter);
  }, [products, filter]);
  
  return <ul>{filtered.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

// useCallback - stable function reference
function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  
  // Without useCallback: new function on every render
  // With useCallback: same function when count doesn't change
  const handleClick = useCallback(() => {
    setCount(c => c + 1);
  }, []); // no deps since using functional update
  
  return (
    <>
      <input onChange={e => setText(e.target.value)} />
      {/* Child only re-renders when handleClick changes */}
      <MemoizedChild onClick={handleClick} />
    </>
  );
}

const MemoizedChild = React.memo(({ onClick }) => {
  console.log('Child renders');
  return <button onClick={onClick}>Click</button>;
});`,
        followUpQuestions: [
            "What is the difference between useMemo and useCallback?",
            "Can useMemo cause bugs?",
            "When should you NOT use useMemo/useCallback?",
        ],
        commonMistakes: [
            "Using useMemo/useCallback everywhere 'just in case' (premature optimization)",
            "Forgetting that useMemo doesn't guarantee the cache is preserved",
            "Not including all dependencies in the dependency array",
        ],
    },
    {
        id: "react-4",
        question: "What is the Context API and when should you use it?",
        difficulty: "Medium",
        category: "State Management",
        tags: ["context", "state", "props", "prop drilling"],
        beginnerAnswer:
            "Context API lets you share data across components without passing props through every level. It solves 'prop drilling'.",
        professionalAnswer:
            "Context provides a way to share values between components without passing props explicitly through every tree level. It consists of createContext() to create a context, a Provider to supply the value, and useContext() to consume it. Context re-renders all consumers when the value changes, so performance optimization is important — memoize context values and split contexts by update frequency. It's great for themes, user data, and locale, but not ideal for high-frequency updates.",
        realProjectAnswer:
            "I use Context for app-wide concerns like theme, authentication state, and locale. For performance, I separate read and write contexts, memoize the context value, and use context selectors via libraries like use-context-selector for large apps. For complex state that changes frequently, I prefer Zustand or Redux Toolkit over Context because they have built-in optimization to prevent unnecessary re-renders.",
        codeExample: `// Creating context
const ThemeContext = createContext({ theme: 'light', toggle: () => {} });

// Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  // Memoize value to prevent unnecessary re-renders
  const value = useMemo(() => ({
    theme,
    toggle: () => setTheme(t => t === 'light' ? 'dark' : 'light')
  }), [theme]);
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook for better DX
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

// Consumer
function ThemeButton() {
  const { theme, toggle } = useTheme();
  return (
    <button onClick={toggle}>
      Current: {theme}
    </button>
  );
}`,
        followUpQuestions: [
            "How does Context compare to Redux?",
            "What causes performance issues with Context?",
            "How would you optimize a Context that updates frequently?",
        ],
        commonMistakes: [
            "Using Context for everything — it's not a state management solution for high-frequency updates",
            "Not memoizing the context value (causes all consumers to re-render)",
            "Putting too many unrelated values in a single context",
        ],
    },
    {
        id: "react-5",
        question: "What is useRef and when would you use it?",
        difficulty: "Medium",
        category: "Hooks",
        tags: ["useRef", "DOM", "mutable values"],
        beginnerAnswer:
            "useRef gives you a mutable reference object that persists across renders. It's commonly used to access DOM elements directly.",
        professionalAnswer:
            "useRef returns a mutable object { current: initialValue } that persists for the full lifetime of the component. It does NOT trigger re-renders when changed — unlike state. Two primary uses: 1) DOM element access (attaching to JSX via ref prop for focus, measurement, animations), 2) Storing mutable values that should persist without causing re-renders (previous values, timer IDs, abort controllers).",
        realProjectAnswer:
            "I use useRef for focus management (auto-focusing inputs), integrating with non-React libraries like D3 or chart.js, storing timer IDs for cleanup, and capturing previous prop/state values. When animating with libraries like GSAP, I always use refs to access DOM nodes. I also use useRef to avoid the stale closure problem — storing a callback in a ref ensures useEffect always has access to the latest version.",
        codeExample: `// 1. DOM Access
function SearchInput() {
  const inputRef = useRef(null);
  
  useEffect(() => {
    inputRef.current.focus(); // auto focus on mount
  }, []);
  
  return <input ref={inputRef} type="text" />;
}

// 2. Storing mutable value (no re-render)
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null); // store timer ID
  
  function start() {
    timerRef.current = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
  }
  
  function stop() {
    clearInterval(timerRef.current);
  }
  
  return (
    <div>
      <p>{seconds}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}

// 3. Previous value pattern
function usePrevious(value) {
  const prevRef = useRef(undefined);
  
  useEffect(() => {
    prevRef.current = value;
  }); // runs after every render
  
  return prevRef.current; // returns previous render's value
}`,
        followUpQuestions: [
            "What is the difference between useRef and createRef?",
            "How does useRef help avoid stale closures?",
            "Can you use refs with functional components?",
        ],
        commonMistakes: [
            "Modifying ref.current expecting a re-render",
            "Accessing ref.current before the component mounts (it's null initially)",
        ],
    },
];

export const reactConcepts = [
    { id: "components", title: "Components & Props", icon: "🧩" },
    { id: "state-hooks", title: "State & Hooks", icon: "🪝" },
    { id: "lifecycle", title: "Lifecycle", icon: "🔄" },
    { id: "context", title: "Context & Redux", icon: "🌐" },
    { id: "performance", title: "Performance", icon: "⚡" },
    { id: "virtual-dom", title: "Virtual DOM", icon: "🌳" },
    { id: "patterns", title: "Patterns", icon: "📐" },
    { id: "testing", title: "Testing", icon: "🧪" },
];

export const reactMCQs = [
    {
        id: "r-mcq-1",
        question: "What hook would you use to run code only on component mount?",
        options: [
            "useState()",
            "useEffect(() => {}, [])",
            "useEffect(() => {})",
            "useMemo(() => {}, [])",
        ],
        correct: 1,
        explanation:
            "useEffect with an empty dependency array [] runs only once after the initial render (mount). Omitting the array runs after every render.",
    },
    {
        id: "r-mcq-2",
        question: "What does React.memo do?",
        options: [
            "Memoizes the result of a function",
            "Prevents a component from re-rendering if props haven't changed",
            "Creates a memoized selector",
            "Caches DOM operations",
        ],
        correct: 1,
        explanation:
            "React.memo is a HOC that prevents re-rendering if the component receives the same props. It does a shallow comparison of props by default.",
    },
];
