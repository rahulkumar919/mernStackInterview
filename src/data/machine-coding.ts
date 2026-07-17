export interface MachineCodingChallenge {
    id: string;
    title: string;
    difficulty: "Easy" | "Medium" | "Hard";
    description: string;
    requirements: string[];
    hints: string[];
    starterCode: string;
    solutionCode: string;
    concepts: string[];
    timeLimit: string;
}

export const machineCodingChallenges: MachineCodingChallenge[] = [
    {
        id: "mc-1",
        title: "Counter App",
        difficulty: "Easy",
        description:
            "Build a counter application with increment, decrement, and reset functionality. The counter should not go below 0.",
        requirements: [
            "Display the current count",
            "Increment button (+1)",
            "Decrement button (-1, min 0)",
            "Reset button (back to 0)",
            "Show different colors based on value (green > 0, red = 0)",
        ],
        hints: [
            "Use useState for the count",
            "Use Math.max(0, count - 1) to prevent negative numbers",
            "Conditional class names based on count value",
        ],
        concepts: ["useState", "Event Handlers", "Conditional Rendering"],
        timeLimit: "15 min",
        starterCode: `import { useState } from 'react';

export default function Counter() {
  // TODO: Add state and handlers
  
  return (
    <div className="counter">
      <h1>0</h1>
      <div className="controls">
        {/* Add buttons */}
      </div>
    </div>
  );
}`,
        solutionCode: `import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => Math.max(0, c - 1));
  const reset = () => setCount(0);

  return (
    <div className="flex flex-col items-center gap-6 p-8">
      <h1
        className={\`text-7xl font-bold tabular-nums transition-colors \${
          count > 0 ? 'text-emerald-500' : 'text-gray-400'
        }\`}
      >
        {count}
      </h1>
      <div className="flex gap-3">
        <button
          onClick={decrement}
          disabled={count === 0}
          className="w-12 h-12 rounded-xl bg-red-500 text-white text-xl font-bold 
                     disabled:opacity-30 hover:bg-red-600 transition-colors"
        >
          −
        </button>
        <button
          onClick={reset}
          className="px-6 h-12 rounded-xl bg-gray-200 dark:bg-gray-700 
                     hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Reset
        </button>
        <button
          onClick={increment}
          className="w-12 h-12 rounded-xl bg-emerald-500 text-white text-xl font-bold 
                     hover:bg-emerald-600 transition-colors"
        >
          +
        </button>
      </div>
    </div>
  );
}`,
    },
    {
        id: "mc-2",
        title: "Todo List",
        difficulty: "Easy",
        description:
            "Build a fully functional todo list with add, complete, delete, and filter functionality.",
        requirements: [
            "Add new todos via input + button or Enter key",
            "Mark todos as complete/incomplete",
            "Delete individual todos",
            "Filter: All / Active / Completed",
            "Show count of remaining tasks",
            "Clear all completed todos",
        ],
        hints: [
            "Each todo needs: id, text, completed fields",
            "Use Array.filter for the clear completed feature",
            "The filter state controls which todos to display",
        ],
        concepts: ["useState", "Array Methods", "Controlled Inputs", "Filtering"],
        timeLimit: "25 min",
        starterCode: `import { useState } from 'react';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all'); // all | active | completed
  
  const addTodo = () => {
    // TODO
  };
  
  return (
    <div>
      {/* Input area */}
      {/* Todo list */}
      {/* Filter buttons */}
    </div>
  );
}`,
        solutionCode: `import { useState } from 'react';

let nextId = 1;

export default function TodoApp() {
  const [todos, setTodos] = useState([
    { id: nextId++, text: 'Learn React Hooks', completed: true },
    { id: nextId++, text: 'Build interview projects', completed: false },
  ]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos(prev => [...prev, { id: nextId++, text, completed: false }]);
    setInput('');
  };

  const toggle = (id) =>
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const remove = (id) =>
    setTodos(prev => prev.filter(t => t.id !== id));

  const clearCompleted = () =>
    setTodos(prev => prev.filter(t => !t.completed));

  const filtered = todos.filter(t =>
    filter === 'all' ? true :
    filter === 'active' ? !t.completed : t.completed
  );

  const remaining = todos.filter(t => !t.completed).length;

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Todo App</h1>
      
      {/* Input */}
      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-2 border rounded-lg outline-none focus:ring-2"
        />
        <button onClick={addTodo} className="px-4 py-2 bg-blue-500 text-white rounded-lg">
          Add
        </button>
      </div>

      {/* List */}
      <ul className="space-y-2 mb-4">
        {filtered.map(todo => (
          <li key={todo.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggle(todo.id)}
            />
            <span className={\`flex-1 \${todo.completed ? 'line-through text-gray-400' : ''}\`}>
              {todo.text}
            </span>
            <button onClick={() => remove(todo.id)} className="text-red-400 hover:text-red-600">
              ✕
            </button>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{remaining} items left</span>
        <div className="flex gap-2">
          {['all', 'active', 'completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={\`px-2 py-1 rounded \${filter === f ? 'border border-blue-500 text-blue-500' : ''}\`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <button onClick={clearCompleted} className="hover:text-gray-700">
          Clear completed
        </button>
      </div>
    </div>
  );
}`,
    },
    {
        id: "mc-3",
        title: "Accordion Component",
        difficulty: "Easy",
        description:
            "Build an accessible accordion/FAQ component where only one panel can be open at a time.",
        requirements: [
            "Click to expand/collapse panels",
            "Only one panel open at a time",
            "Smooth animation on open/close",
            "Keyboard accessible (Enter/Space to toggle)",
            "ARIA attributes for accessibility",
        ],
        hints: [
            "Track the active panel ID in state",
            "Set active to null to close all",
            "Use CSS max-height or height transition for animation",
        ],
        concepts: ["useState", "ARIA", "Keyboard Events", "CSS Transitions"],
        timeLimit: "20 min",
        starterCode: `const items = [
  { id: 1, title: 'What is React?', content: 'React is a JS library...' },
  { id: 2, title: 'What are hooks?', content: 'Hooks are functions...' },
  { id: 3, title: 'What is JSX?', content: 'JSX is a syntax extension...' },
];

export default function Accordion() {
  // TODO: state and handlers
  return (
    <div>
      {items.map(item => (
        <div key={item.id}>
          {/* Button and content */}
        </div>
      ))}
    </div>
  );
}`,
        solutionCode: `import { useState } from 'react';

const items = [
  { id: 1, title: 'What is React?', content: 'React is a declarative, component-based JavaScript library for building user interfaces. It lets you compose complex UIs from small, reusable pieces called components.' },
  { id: 2, title: 'What are hooks?', content: 'Hooks are functions that let you use state and other React features in functional components. The most common are useState, useEffect, useContext, and useRef.' },
  { id: 3, title: 'What is JSX?', content: 'JSX is a syntax extension for JavaScript that looks like HTML. It compiles to React.createElement() calls. It lets you write UI structure in a familiar, readable syntax.' },
];

export default function Accordion() {
  const [activeId, setActiveId] = useState(null);

  const toggle = (id) => setActiveId(prev => prev === id ? null : id);

  return (
    <div className="max-w-lg mx-auto space-y-2">
      {items.map(item => {
        const isOpen = activeId === item.id;
        return (
          <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden">
            <button
              onClick={() => toggle(item.id)}
              onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={\`panel-\${item.id}\`}
              className="w-full flex justify-between items-center px-5 py-4 
                         text-left font-medium hover:bg-gray-50 transition-colors"
            >
              {item.title}
              <span className={\`transition-transform duration-200 \${isOpen ? 'rotate-180' : ''}\`}>
                ▼
              </span>
            </button>
            <div
              id={\`panel-\${item.id}\`}
              role="region"
              style={{
                maxHeight: isOpen ? '200px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.3s ease',
              }}
            >
              <p className="px-5 pb-4 text-gray-600 text-sm leading-relaxed">
                {item.content}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}`,
    },
    {
        id: "mc-4",
        title: "Search with Debounce",
        difficulty: "Medium",
        description:
            "Build a search input that filters a list with debouncing — API calls only fire 300ms after the user stops typing.",
        requirements: [
            "Search input that filters results",
            "Debounce the search — only filter after 300ms of no typing",
            "Show loading state during debounce",
            "Highlight matching text in results",
            "Show 'no results' message",
        ],
        hints: [
            "useEffect with setTimeout and clearTimeout implements debounce",
            "Two states: inputValue (immediate) and debouncedValue (delayed)",
            "String.replace with RegExp to highlight matching text",
        ],
        concepts: ["useEffect", "Debounce", "useState", "Performance"],
        timeLimit: "25 min",
        starterCode: `import { useState, useEffect } from 'react';

const DATA = ['React', 'Redux', 'Router', 'REST API', 'Reconciliation',
              'JavaScript', 'Jest', 'JSX', 'JSON', 'JWT'];

export default function SearchWithDebounce() {
  const [query, setQuery] = useState('');
  
  // TODO: implement debounce and filtering
  
  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      {/* TODO: results */}
    </div>
  );
}`,
        solutionCode: `import { useState, useEffect } from 'react';

const DATA = ['React', 'Redux', 'Router', 'REST API', 'Reconciliation',
              'Rendering', 'JavaScript', 'Jest', 'JSX', 'JSON', 'JWT',
              'Next.js', 'Node.js', 'npm', 'CSS', 'Closure', 'Context API'];

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

function highlight(text, query) {
  if (!query) return text;
  const regex = new RegExp(\`(\${query})\`, 'gi');
  return text.split(regex).map((part, i) =>
    regex.test(part)
      ? <mark key={i} className="bg-yellow-200 rounded px-0.5">{part}</mark>
      : part
  );
}

export default function SearchWithDebounce() {
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => { setIsTyping(true); }, [query]);
  useEffect(() => { setIsTyping(false); }, [debouncedQuery]);

  const results = DATA.filter(item =>
    item.toLowerCase().includes(debouncedQuery.toLowerCase())
  );

  return (
    <div className="max-w-sm mx-auto p-6">
      <div className="relative mb-4">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search concepts..."
          className="w-full px-4 py-3 pr-10 border rounded-xl outline-none focus:ring-2"
        />
        {isTyping && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 
                          border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        )}
      </div>

      <p className="text-xs text-gray-500 mb-3">
        {debouncedQuery ? \`\${results.length} result\${results.length !== 1 ? 's' : ''} for "\${debouncedQuery}"\` : \`\${DATA.length} items\`}
      </p>

      <ul className="space-y-1">
        {results.length > 0 ? results.map(item => (
          <li key={item} className="px-4 py-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
            {highlight(item, debouncedQuery)}
          </li>
        )) : (
          <li className="text-center py-8 text-gray-400">No results found</li>
        )}
      </ul>
    </div>
  );
}`,
    },
    {
        id: "mc-5",
        title: "Star Rating Component",
        difficulty: "Easy",
        description:
            "Build an interactive star rating component with hover preview and selection.",
        requirements: [
            "5 stars that are clickable",
            "Hover to preview rating",
            "Click to select rating",
            "Show selected rating as text",
            "Half-star or full-star support",
        ],
        hints: [
            "Two states: hovered and selected",
            "onMouseEnter/onMouseLeave for hover",
            "Compare star index to hovered/selected to decide fill",
        ],
        concepts: ["useState", "Mouse Events", "Conditional Styling"],
        timeLimit: "15 min",
        starterCode: `import { useState } from 'react';

export default function StarRating({ maxStars = 5 }) {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(0);
  
  // TODO: implement star rating
  
  return <div>{/* stars */}</div>;
}`,
        solutionCode: `import { useState } from 'react';

const labels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

export default function StarRating({ maxStars = 5 }) {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(0);

  const active = hovered || selected;

  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <div className="flex gap-1" onMouseLeave={() => setHovered(0)}>
        {Array.from({ length: maxStars }, (_, i) => {
          const value = i + 1;
          const filled = value <= active;
          return (
            <button
              key={value}
              onClick={() => setSelected(value)}
              onMouseEnter={() => setHovered(value)}
              aria-label={\`Rate \${value} out of \${maxStars}\`}
              className="text-4xl transition-transform hover:scale-110"
            >
              <span className={\`transition-colors \${filled ? 'text-yellow-400' : 'text-gray-300'}\`}>
                ★
              </span>
            </button>
          );
        })}
      </div>

      <div className="text-center">
        <p className="text-lg font-semibold">
          {active > 0 ? labels[active] : 'Select a rating'}
        </p>
        {selected > 0 && (
          <p className="text-sm text-gray-500">
            You rated: {selected}/{maxStars} stars
          </p>
        )}
      </div>

      {selected > 0 && (
        <button
          onClick={() => setSelected(0)}
          className="text-xs text-blue-500 hover:underline"
        >
          Clear rating
        </button>
      )}
    </div>
  );
}`,
    },
    {
        id: "mc-6",
        title: "Infinite Scroll",
        difficulty: "Hard",
        description:
            "Implement infinite scroll that loads more items as the user scrolls to the bottom.",
        requirements: [
            "Load 10 items initially",
            "Auto-load more when scrolled near bottom",
            "Show a loading spinner while fetching",
            "Use IntersectionObserver (not scroll events)",
            "Handle end of data gracefully",
        ],
        hints: [
            "IntersectionObserver watches a sentinel element at the bottom",
            "When sentinel enters viewport, load next page",
            "Track page number in state",
        ],
        concepts: ["useEffect", "useRef", "IntersectionObserver", "Async"],
        timeLimit: "35 min",
        starterCode: `import { useState, useEffect, useRef } from 'react';

// Simulated API
async function fetchItems(page) {
  await new Promise(r => setTimeout(r, 800));
  if (page > 5) return { items: [], hasMore: false };
  return {
    items: Array.from({ length: 10 }, (_, i) => ({
      id: (page - 1) * 10 + i + 1,
      title: \`Item \${(page - 1) * 10 + i + 1}\`,
    })),
    hasMore: page < 5,
  };
}

export default function InfiniteScroll() {
  // TODO: implement infinite scroll
  return <div>Items here</div>;
}`,
        solutionCode: `import { useState, useEffect, useRef, useCallback } from 'react';

async function fetchItems(page) {
  await new Promise(r => setTimeout(r, 800));
  if (page > 5) return { items: [], hasMore: false };
  return {
    items: Array.from({ length: 10 }, (_, i) => ({
      id: (page - 1) * 10 + i + 1,
      title: \`Item \${(page - 1) * 10 + i + 1}\`,
      description: \`Description for item \${(page - 1) * 10 + i + 1}\`,
    })),
    hasMore: page < 5,
  };
}

export default function InfiniteScroll() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef(null);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const { items: newItems, hasMore: more } = await fetchItems(page);
      setItems(prev => [...prev, ...newItems]);
      setHasMore(more);
      setPage(p => p + 1);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, page]);

  // Initial load
  useEffect(() => { loadMore(); }, []); // eslint-disable-line

  // IntersectionObserver for sentinel
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { if (entries[0].isIntersecting) loadMore(); },
      { threshold: 0.1 }
    );
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Infinite Scroll ({items.length} items)</h2>
      
      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="p-4 border rounded-xl bg-white shadow-sm">
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-gray-500">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Sentinel element */}
      <div ref={sentinelRef} className="py-4 flex justify-center">
        {loading && (
          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        )}
        {!hasMore && !loading && (
          <p className="text-gray-400 text-sm">You've reached the end 🎉</p>
        )}
      </div>
    </div>
  );
}`,
    },
];
