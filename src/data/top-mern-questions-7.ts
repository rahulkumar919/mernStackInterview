import type { TopQuestion } from "./top-mern-questions";

export const topMernQuestions7: TopQuestion[] = [
    {
        id: "top-event-delegation",
        number: 31,
        title: "Event Delegation",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "Event delegation is a technique where instead of adding event listeners to every child element, you add ONE listener to the parent and use event bubbling to handle events from all children. It's more efficient, works for dynamically added elements, and uses less memory.",
        realWorldContext:
            "In my Fruit Shop cart, when a user clicks 'Remove' on any item, I use event delegation. Instead of adding a click listener to every remove button (which changes as items are added/removed), I add ONE listener to the cart container and check which button was clicked using event.target.",
        sections: [
            {
                heading: "Without vs With Event Delegation",
                code: `// ❌ Without delegation — listener on each button
// Problem: doesn't work for dynamically added items!
document.querySelectorAll('.remove-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    removeFromCart(btn.dataset.productId);
  });
});
// When new item added to cart → NO listener on new button! ❌

// ✅ With Event Delegation — ONE listener on parent
document.querySelector('#cart-items').addEventListener('click', (e) => {
  // e.target = actual element clicked (the button)

  // Check if a remove button was clicked
  const removeBtn = e.target.closest('.remove-btn');
  if (removeBtn) {
    const productId = removeBtn.dataset.productId;
    removeFromCart(productId);
    return;
  }

  // Check if quantity change button was clicked
  const qtyBtn = e.target.closest('.qty-btn');
  if (qtyBtn) {
    const action = qtyBtn.dataset.action; // 'increase' or 'decrease'
    const productId = qtyBtn.dataset.productId;
    updateQuantity(productId, action);
  }
});`,
                explanation: "One listener handles all current AND future children. Works because click events bubble up from button → parent container.",
            },
            {
                heading: "React Event Delegation (Behind the Scenes)",
                code: `// React automatically uses event delegation!
// React attaches ALL events to the ROOT element (document/root div)
// Not to individual elements

// This React code:
function CartItem({ product, onRemove }) {
  return (
    <div className="cart-item">
      <span>{product.name}</span>
      <button onClick={() => onRemove(product._id)}>Remove</button>
    </div>
  );
}

// React internally does (simplified):
// document.getElementById('root').addEventListener('click', handleAllClicks);
// React figures out which component's onClick should fire based on event.target

// This is why React event handling is efficient even with thousands of elements`,
                explanation: "React uses event delegation under the hood — all events go to one root listener. This is why React is performant even with complex UIs.",
            },
        ],
        keyTakeaway: "Event delegation = one listener on parent handles all children via bubbling. Memory efficient, works for dynamic elements. React uses this pattern automatically.",
        interviewTip: "Say: 'I use event delegation for dynamic lists — like my cart where items are added/removed. One listener on the container handles all item interactions using event.target to identify which button was clicked.'",
    },
    {
        id: "top-debouncing",
        number: 32,
        title: "Debouncing",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "Debouncing delays the execution of a function until after a specified time has passed since the last time it was called. If the function is called again before the delay ends, the timer resets. Perfect for search inputs — you only want to make an API call when the user STOPS typing, not on every keystroke.",
        realWorldContext:
            "In my Fruit Shop product search, without debouncing, every keystroke fires an API call — 'A', 'Ap', 'App', 'Appl', 'Apple' = 5 API calls. With debouncing (300ms), only one call fires when the user stops typing 'Apple'. This reduces API load by ~80% and makes the app faster.",
        sections: [
            {
                heading: "Debounce Implementation",
                code: `// Debounce: wait until user STOPS doing something
function debounce(fn, delay) {
  let timer; // Lives in closure — persists between calls

  return function(...args) {
    clearTimeout(timer);    // Reset timer on every call
    timer = setTimeout(() => {
      fn.apply(this, args); // Execute ONLY after delay ms of silence
    }, delay);
  };
}

// Fruit Shop: search products with debounce
const searchProducts = debounce(async (query) => {
  if (!query.trim()) {
    setProducts(allProducts);
    return;
  }

  setSearching(true);
  try {
    const res = await fetch(\`/api/products?search=\${query}\`);
    const data = await res.json();
    setProducts(data.products);
  } finally {
    setSearching(false);
  }
}, 300); // Wait 300ms after user stops typing

// React usage
function SearchInput() {
  const handleChange = (e) => {
    searchProducts(e.target.value);
  };

  return (
    <input
      type="text"
      onChange={handleChange}
      placeholder="Search fruits..."
    />
  );
}`,
                explanation: "User types 'Apple' — timer resets 5 times. After they stop, 300ms passes, ONE API call fires.",
            },
            {
                heading: "React Hook for Debounce",
                code: `// Custom useDebounce hook — used in Fruit Shop
function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer); // cleanup on each change
  }, [value, delay]);

  return debouncedValue;
}

// Usage in component
function ProductSearch() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) {
      fetchProducts(debouncedQuery); // only fires when typing stops
    }
  }, [debouncedQuery]); // runs when debouncedQuery changes

  return (
    <input
      value={query}
      onChange={e => setQuery(e.target.value)} // updates immediately
      placeholder="Search fruits..."
    />
  );
}`,
            },
        ],
        keyTakeaway: "Debounce = delay function until N ms of silence. Timer resets on each call. Use for: search inputs, resize handlers, form auto-save. Improves performance by reducing API calls.",
        interviewTip: "Say: 'Debounce waits until the user stops typing. In my Fruit Shop search, I debounce at 300ms — reduced API calls from every keystroke to just one when user finishes typing. Implemented using closure to hold the timer.'",
    },
    {
        id: "top-throttling",
        number: 33,
        title: "Throttling",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "Throttling ensures a function is called at most ONCE in a specified time interval, regardless of how many times it's triggered. Unlike debounce which waits for silence, throttle fires immediately and then limits subsequent calls. Use throttle for scroll, resize, and mouse move events.",
        realWorldContext:
            "In my Fruit Shop, I throttle the scroll event handler for the 'Add to Cart' floating button visibility. Without throttling, the scroll handler fires hundreds of times per second while scrolling. With throttle (100ms), it fires at most 10 times per second — same user experience, much less CPU usage.",
        sections: [
            {
                heading: "Throttle Implementation",
                code: `// Throttle: execute at most once per interval
function throttle(fn, interval) {
  let lastCall = 0;

  return function(...args) {
    const now = Date.now();

    // Only call if enough time has passed since last call
    if (now - lastCall >= interval) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

// Fruit Shop: throttle scroll handler
const handleScroll = throttle(() => {
  const scrollPosition = window.scrollY;

  // Show/hide floating cart button based on scroll
  if (scrollPosition > 200) {
    setShowFloatingCart(true);
  } else {
    setShowFloatingCart(false);
  }

  // Lazy load next products when near bottom
  const nearBottom = window.innerHeight + scrollPosition
    >= document.body.offsetHeight - 300;
  if (nearBottom && hasMore && !loading) {
    loadMoreProducts();
  }

}, 100); // At most once every 100ms

// Event listener
window.addEventListener('scroll', handleScroll);

// Cleanup in React
useEffect(() => {
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);`,
                explanation: "Throttle fires IMMEDIATELY then blocks further calls for the interval. Good for continuous events like scroll.",
            },
            {
                heading: "Debounce vs Throttle — When to Use Each",
                code: `/*
  DEBOUNCE — use when you want to wait for PAUSE
  ✅ Search input (wait until user stops typing)
  ✅ Form auto-save (save 1 second after last keystroke)
  ✅ Window resize (recalculate after resize stops)
  ✅ API calls on input change

  THROTTLE — use when you want REGULAR firing but limited
  ✅ Scroll events (scroll position, infinite scroll)
  ✅ Mouse move (drag and drop, tooltip positioning)
  ✅ Game controls (shooting, movement)
  ✅ Tracking user activity

  KEY DIFFERENCE:
  Debounce: "User typed 'Apple' — wait 300ms — then search" (1 call)
  Throttle: "Scroll fires 100x/s — run handler max 10x/s" (regular calls)
*/

// Quick analogy:
// Debounce = elevator door — waits for everyone to board
// Throttle = toll booth — lets one car through every N seconds`,
                explanation: "Debounce waits for activity to stop. Throttle limits the rate of activity. Both reduce unnecessary function calls.",
            },
        ],
        keyTakeaway: "Throttle = max once per interval. Fires first, then blocks. Use for: scroll, resize, mousemove. Debounce = wait for pause. Both reduce performance overhead.",
        interviewTip: "Say: 'Throttle limits scroll handler to once per 100ms in my Fruit Shop. Debounce handles search at 300ms delay. Debounce waits for silence, throttle fires at fixed rate — different use cases.'",
    },
    {
        id: "top-currying",
        number: 34,
        title: "Currying",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "Currying is a functional programming technique where a function with multiple arguments is transformed into a sequence of functions, each taking ONE argument. Instead of f(a, b, c), you get f(a)(b)(c). It enables partial application — pre-filling some arguments to create specialized functions.",
        realWorldContext:
            "In my Fruit Shop, I use currying for creating discount calculators — a base function that takes discount percentage, returns a specialized function for that discount. This way I create separate functions for 10% off, 20% off, premium members, etc., all from one base function.",
        sections: [
            {
                heading: "Basic Currying",
                code: `// Normal function — all args at once
function calculateDiscount(price, discountPercent) {
  return price - (price * discountPercent / 100);
}
calculateDiscount(120, 10); // 108

// ✅ Curried version — one arg at a time
function curriedDiscount(discountPercent) {
  return function(price) {
    return price - (price * discountPercent / 100);
  };
}

// Create specialized discount functions
const apply10Percent = curriedDiscount(10);  // partial application
const apply20Percent = curriedDiscount(20);
const applyPremiumDiscount = curriedDiscount(30);

// Use them
apply10Percent(120); // 108
apply20Percent(120); // 96
applyPremiumDiscount(120); // 84

// Fruit Shop: apply same discount to multiple products
const fruitPrices = [120, 80, 40, 200];
const discountedPrices = fruitPrices.map(apply10Percent);
// [108, 72, 36, 180]`,
                explanation: "Currying transforms multi-argument functions into chains of single-argument functions. Enables reusable specialized functions.",
            },
            {
                heading: "Arrow Function Currying (Modern Syntax)",
                code: `// Arrow function currying — clean one-liner
const discount = percent => price =>
  price - (price * percent / 100);

// Create specialized functions
const memberDiscount = discount(15);
const saleDiscount = discount(25);
const bulkDiscount = discount(35);

// Usage
memberDiscount(100); // 85
saleDiscount(100);   // 75
bulkDiscount(100);   // 65

// Fruit Shop: multiply usage
const products = [
  { name: "Apple", price: 120 },
  { name: "Mango", price: 80 },
];

const applyDiscount = (percent) => (product) => ({
  ...product,
  discountedPrice: discount(percent)(product.price),
  originalPrice: product.price,
});

const saleProducts = products.map(applyDiscount(20));
// [{name:"Apple", price:120, discountedPrice:96, originalPrice:120}, ...]`,
            },
        ],
        keyTakeaway: "Currying = chain of single-argument functions. Enables partial application — pre-fill some args. Useful for: reusable utilities, configuration, functional composition.",
        interviewTip: "Say: 'Currying transforms multi-arg functions into chains. In my Fruit Shop I create specialized discount functions with partial application — memberDiscount, saleDiscount — from one curried base function.'",
    },
    {
        id: "top-memoization",
        number: 35,
        title: "Memoization",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "Memoization is a caching optimization technique where the result of an expensive function call is stored (cached) for a given set of inputs. If the same inputs are used again, the cached result is returned instead of recalculating. It's a specific form of caching for pure functions.",
        realWorldContext:
            "In my Fruit Shop, I memoize the product price calculation that includes complex discount rules, tax, and shipping. If a user keeps viewing the same product, the calculation runs once and is cached. React's useMemo hook is also memoization — it caches computed values between renders.",
        sections: [
            {
                heading: "Custom Memoize Function",
                code: `// Custom memoize implementation
function memoize(fn) {
  const cache = new Map(); // store results

  return function(...args) {
    const key = JSON.stringify(args); // create unique key from args

    if (cache.has(key)) {
      console.log('Cache hit! Returning cached result');
      return cache.get(key); // return cached result!
    }

    console.log('Cache miss! Computing...');
    const result = fn.apply(this, args); // compute fresh result
    cache.set(key, result);              // store in cache
    return result;
  };
}

// Fruit Shop: expensive price calculation
function calculateFinalPrice(productId, qty, hasDiscount, memberType) {
  // Simulate expensive calculation
  const basePrice = getBasePrice(productId);
  const taxedPrice = basePrice * 1.18;
  const discountedPrice = hasDiscount ? taxedPrice * 0.9 : taxedPrice;
  const memberPrice = applyMemberDiscount(discountedPrice, memberType);
  return memberPrice * qty;
}

// Memoized version
const memoizedCalculate = memoize(calculateFinalPrice);

memoizedCalculate("apple-1", 5, true, "premium"); // Computed: 567
memoizedCalculate("apple-1", 5, true, "premium"); // Cached: 567 ✅ (no recompute)
memoizedCalculate("apple-1", 3, true, "premium"); // Computed: 340 (different args!)`,
                explanation: "Memoize stores results in a Map keyed by arguments. Same arguments = cached result. Different arguments = fresh computation.",
            },
            {
                heading: "React useMemo — Built-in Memoization",
                code: `import { useMemo } from 'react';

// Without useMemo — recalculates on EVERY render
function ProductList({ products, searchQuery, priceRange }) {

  // ❌ Recalculates every time ANY state changes
  const filteredProducts = products
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => a.price - b.price);

  return <ul>{filteredProducts.map(p => <li key={p._id}>{p.name}</li>)}</ul>;
}

// ✅ With useMemo — only recalculates when dependencies change
function ProductList({ products, searchQuery, priceRange }) {

  const filteredProducts = useMemo(() => {
    console.log('Filtering products...'); // only when deps change!
    return products
      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
      .sort((a, b) => a.price - b.price);
  }, [products, searchQuery, priceRange]); // recalculate only when these change

  return <ul>{filteredProducts.map(p => <li key={p._id}>{p.name}</li>)}</ul>;
}`,
            },
        ],
        keyTakeaway: "Memoization = cache function results by input. Same input → return cached output. Used in: performance optimization, React useMemo, expensive computations.",
        interviewTip: "Say: 'Memoization caches function results. In React, useMemo memoizes expensive filtering/sorting — in my Fruit Shop product list, filtered results are only recalculated when products or search query changes, not on every render.'",
    },
    {
        id: "top-garbage-collection",
        number: 36,
        title: "Garbage Collection",
        category: "JavaScript",
        difficulty: "Hard",
        bestAnswer:
            "Garbage collection is JavaScript's automatic memory management. When variables, objects, or functions are no longer reachable (no references pointing to them), the garbage collector automatically frees that memory. JavaScript uses the Mark-and-Sweep algorithm — it marks all reachable objects from the root, then sweeps (deletes) unreachable ones.",
        realWorldContext:
            "In my Fruit Shop React app, I prevent memory leaks by cleaning up effects in useEffect's return function — clearing timers, cancelling fetch requests, and removing event listeners. Without cleanup, these references keep objects in memory even after the component unmounts, causing memory leaks.",
        sections: [
            {
                heading: "How Garbage Collection Works",
                code: `// Objects are collected when they have NO more references

let product = { name: "Apple", price: 120 }; // Reference exists

let anotherRef = product; // Second reference

product = null;       // First reference removed
// Still NOT collected — anotherRef still points to it!

anotherRef = null;    // Second reference removed
// NOW collected — no references → GC frees memory ✅

// Common MEMORY LEAK — event listener not removed
function setupProductListener(productId) {
  const handler = () => fetchProductDetails(productId);

  window.addEventListener('focus', handler);
  // ❌ handler is never removed — even after component unmounts!
  // productId closure keeps whole component in memory!
}

// ✅ Fix: always remove listeners
function setupProductListener(productId) {
  const handler = () => fetchProductDetails(productId);
  window.addEventListener('focus', handler);
  return () => window.removeEventListener('focus', handler); // cleanup!
}`,
                explanation: "Objects stay in memory as long as they're reachable (have references). Remove references to allow GC.",
            },
            {
                heading: "React Memory Leaks — Fruit Shop",
                code: `// ❌ Memory leak: updating state after component unmounts
function ProductDetails({ id }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(\`/api/products/\${id}\`)
      .then(r => r.json())
      .then(data => {
        setProduct(data); // ❌ If component unmounts before fetch completes
        // "Warning: Can't perform a React state update on unmounted component"
      });
  }, [id]);
}

// ✅ Fix 1: Cancelled flag
function ProductDetails({ id }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    let isCancelled = false; // cleanup flag

    fetch(\`/api/products/\${id}\`)
      .then(r => r.json())
      .then(data => {
        if (!isCancelled) setProduct(data); // only update if still mounted
      });

    return () => { isCancelled = true; }; // cleanup
  }, [id]);
}

// ✅ Fix 2: AbortController (modern)
function ProductDetails({ id }) {
  useEffect(() => {
    const controller = new AbortController();

    fetch(\`/api/products/\${id}\`, { signal: controller.signal })
      .then(r => r.json())
      .then(setProduct)
      .catch(err => {
        if (err.name !== 'AbortError') console.error(err); // ignore abort
      });

    return () => controller.abort(); // cancel fetch on unmount
  }, [id]);
}`,
            },
        ],
        keyTakeaway: "GC = automatic memory management. Objects are freed when no references exist. Memory leaks: unreleased event listeners, uncleaned timers, unresolved Promises. React: always cleanup in useEffect return.",
        interviewTip: "Say: 'JavaScript GC frees objects with no references. In my Fruit Shop React components, I always return a cleanup function from useEffect to cancel fetch requests and clear timers — preventing memory leaks when components unmount.'",
    },
];
