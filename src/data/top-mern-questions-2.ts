import type { TopQuestion } from "./top-mern-questions";

export const topMernQuestions2: TopQuestion[] = [
    {
        id: "top-sync-async",
        number: 5,
        title: "Synchronous vs Asynchronous",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "JavaScript is single-threaded — it executes one task at a time on the Call Stack. Synchronous code runs line by line and blocks execution until complete. Asynchronous code (API calls, timers) runs in the background via Web APIs and doesn't block — the callback runs later when the main thread is free.",
        realWorldContext:
            "In my Fruit Shop, fetching products from the API is asynchronous. If it were synchronous, the entire page would freeze while waiting for the server response. Using async/await, users can scroll and interact while products load in the background.",
        sections: [
            {
                heading: "Synchronous — Blocks Everything",
                code: `// ❌ Synchronous API call — would freeze the page
function loadProducts() {
  const products = getProductsSync(); // blocks for 2 seconds!
  console.log("Products:", products);
}
// While waiting, user can't click, scroll, or type — bad UX`,
                explanation: "Synchronous: each line waits for previous to complete. Long operations block the entire page.",
            },
            {
                heading: "Asynchronous — Non-Blocking",
                code: `// ✅ Asynchronous — page stays interactive
async function loadProducts() {
  console.log("Loading started...");

  // API call happens in background — page stays responsive
  const response = await fetch('/api/products');
  const products = await response.json();

  console.log("Products loaded:", products.length);
  setProducts(products); // update state after load
}

// Order of execution:
// 1. "Loading started..." → immediately
// 2. fetch runs in background (Web API)
// 3. User can interact while waiting
// 4. "Products loaded..." → when response arrives`,
                explanation: "Async code runs in background. Main thread stays free. User experience remains smooth.",
            },
            {
                heading: "The 3 Ways to Handle Async — Fruit Shop",
                code: `// 1. Callbacks (old way — avoid)
getProducts(function(products) {
  getCategories(function(categories) {
    // Callback Hell!
  });
});

// 2. Promises (.then chain)
fetch('/api/products')
  .then(res => res.json())
  .then(products => setProducts(products))
  .catch(err => setError(err.message));

// 3. Async/Await (best — used in Fruit Shop)
const fetchProducts = async (category) => {
  setLoading(true);
  try {
    const res = await fetch(\`/api/products?category=\${category}\`);
    if (!res.ok) throw new Error("Failed to fetch");
    const data = await res.json();
    setProducts(data.products);
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false); // always runs
  }
};`,
            },
        ],
        keyTakeaway: "Sync = blocking. Async = non-blocking. JS is single-threaded so async operations (fetch, setTimeout) run in background via Web APIs.",
        interviewTip: "Say: 'JavaScript is single-threaded so async operations like API calls go to Web APIs and don't block the main thread. In my Fruit Shop I use async/await with try-catch for all API calls.'",
    },
    {
        id: "top-event-loop",
        number: 6,
        title: "Single Thread & Event Loop",
        category: "JavaScript",
        difficulty: "Hard",
        bestAnswer:
            "JavaScript has a single Call Stack — one task runs at a time. The Event Loop continuously checks: is the Call Stack empty? If yes, it first drains the Microtask Queue (Promises) completely, then picks one task from the Macrotask Queue (setTimeout). This is how JS handles async operations despite being single-threaded.",
        realWorldContext:
            "In my Fruit Shop, when a user adds a product to cart and simultaneously triggers a search, the Event Loop handles both. The cart update (sync) runs first, then the API response callback runs when the stack is empty. Understanding this helped me debug a bug where state updates weren't reflecting immediately after an async operation.",
        sections: [
            {
                heading: "The 4 Components",
                code: `// 1. CALL STACK — sync code runs here (LIFO)
// 2. WEB APIs — browser handles: fetch, setTimeout, DOM events
// 3. MICROTASK QUEUE — Promise callbacks (checked FIRST)
// 4. MACROTASK QUEUE — setTimeout, setInterval (checked AFTER)

console.log("1 - Sync");           // Call Stack → runs now

setTimeout(() => {
  console.log("2 - setTimeout");   // Macrotask Queue → runs last
}, 0);

Promise.resolve().then(() => {
  console.log("3 - Promise");      // Microtask Queue → runs second
});

console.log("4 - Sync");           // Call Stack → runs now

// OUTPUT: 1 → 4 → 3 → 2
// WHY: Sync first → Microtasks (Promises) → Macrotasks (setTimeout)`,
                explanation: "Even with 0ms delay, setTimeout runs AFTER Promise because microtasks always drain before macrotasks.",
            },
            {
                heading: "Fruit Shop — Real Example",
                code: `async function addToCart(product) {
  // Step 1: SYNC — runs immediately on Call Stack
  setLoading(true);
  console.log("Adding to cart...");

  // Step 2: ASYNC — handed to Web API (fetch)
  const response = await fetch('/api/cart/add', {
    method: 'POST',
    body: JSON.stringify(product)
  });

  // Step 3: MICROTASK — runs when stack empty after await
  const data = await response.json();
  setCart(data.cart);     // state update
  setLoading(false);
  console.log("Cart updated!");
}

// While fetch is running (Step 2):
// User can still click other buttons
// Other events can fire
// Page stays interactive — this is the Event Loop at work!`,
            },
        ],
        keyTakeaway: "Event Loop: Sync code → Microtasks (Promises) → Macrotasks (setTimeout). Microtasks always before setTimeout.",
        interviewTip: "Say: 'The Event Loop checks: Call Stack empty? → drain Microtasks (Promises) → pick one Macrotask (setTimeout). This is why setTimeout(fn, 0) still runs after .then().'",
    },
    {
        id: "top-hof",
        number: 7,
        title: "Higher-Order Functions",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "A Higher-Order Function (HOF) is a function that either takes another function as an argument OR returns a function. Functions in JavaScript are first-class citizens — they can be passed around like values. map(), filter(), reduce(), setTimeout(), addEventListener() are all higher-order functions.",
        realWorldContext:
            "My Fruit Shop is full of higher-order functions. Every time I use .map() to render a product list, .filter() to filter by category, or pass a callback to useEffect — I am using higher-order functions. The debounce utility in my search feature is also a HOF that takes a function and returns a new function.",
        sections: [
            {
                heading: "HOF — Takes Function as Argument",
                code: `// setTimeout — HOF (takes callback function)
setTimeout(() => console.log("Timer done"), 1000);

// Array methods — all HOFs
const products = [
  { name: "Apple", price: 120, category: "fruit" },
  { name: "Mango", price: 80, category: "fruit" },
  { name: "Carrot", price: 40, category: "vegetable" },
];

// map — transforms each item
const names = products.map(p => p.name);
// ["Apple", "Mango", "Carrot"]

// filter — selects matching items
const fruits = products.filter(p => p.category === "fruit");
// [Apple, Mango]

// reduce — accumulates to single value
const total = products.reduce((sum, p) => sum + p.price, 0);
// 240`,
                explanation: "HOFs that take functions: map, filter, reduce, forEach, setTimeout, addEventListener.",
            },
            {
                heading: "HOF — Returns a Function",
                code: `// debounce — HOF that returns a function
function debounce(fn, delay) {
  let timer;
  return function(...args) { // returns a new function!
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// Fruit Shop usage:
const searchHandler = debounce((query) => {
  fetch(\`/api/products?search=\${query}\`)
    .then(r => r.json())
    .then(setProducts);
}, 500);

// createAuthMiddleware — HOF used in Express
function requireRole(role) {
  return function(req, res, next) { // returns middleware!
    if (req.user.role !== role) {
      return res.status(403).json({ msg: "Access denied" });
    }
    next();
  };
}

app.delete('/products/:id', requireRole('admin'), deleteProduct);`,
            },
        ],
        keyTakeaway: "HOF = takes function as argument OR returns a function. Foundation of: map/filter/reduce, debounce, middleware, React hooks.",
        interviewTip: "Say: 'Higher-order functions take or return functions. In my Fruit Shop, I use them everywhere — map() to render products, filter() for categories, and a custom debounce HOF for search.'",
    },
    {
        id: "top-map-filter-reduce",
        number: 8,
        title: "map(), filter(), reduce()",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "map() transforms each array element and returns a new array of the same length. filter() returns a new array with only elements that pass a condition. reduce() accumulates all elements into a single value (number, object, string). All three are pure — they never mutate the original array.",
        realWorldContext:
            "In my Fruit Shop, I use all three daily: map() to render product cards in JSX, filter() to show only in-stock or by-category products, and reduce() to calculate the cart total. They are the core of functional data transformation.",
        sections: [
            {
                heading: "map() — Transform Each Item",
                code: `const products = [
  { _id: "1", name: "Apple",  price: 120, inStock: true },
  { _id: "2", name: "Mango",  price: 80,  inStock: false },
  { _id: "3", name: "Banana", price: 40,  inStock: true },
];

// map: transform each product to JSX (Fruit Shop)
const productCards = products.map(product => (
  <ProductCard
    key={product._id}
    name={product.name}
    price={product.price}
  />
));

// map: add tax to all prices
const withTax = products.map(p => ({
  ...p,
  finalPrice: Math.round(p.price * 1.18)
}));
// [{ name:"Apple", price:120, finalPrice:142 }, ...]`,
                explanation: "map() always returns array of SAME LENGTH as input. Use it to transform, not to filter.",
            },
            {
                heading: "filter() — Select Matching Items",
                code: `// filter: only in-stock products
const availableProducts = products.filter(p => p.inStock);
// [Apple, Banana] — Mango removed (inStock: false)

// filter: by category (Fruit Shop category sidebar)
const filterByCategory = (category) => {
  if (category === "all") return products;
  return products.filter(p => p.category === category);
};

// filter: search by name
const searchProducts = (query) => {
  return products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
};`,
                explanation: "filter() returns array of SAME OR FEWER elements. Original array untouched.",
            },
            {
                heading: "reduce() — Accumulate to Single Value",
                code: `// Cart items
const cartItems = [
  { name: "Apple",  price: 120, qty: 2 },
  { name: "Mango",  price: 80,  qty: 1 },
  { name: "Banana", price: 40,  qty: 3 },
];

// reduce: calculate cart total (most common use)
const cartTotal = cartItems.reduce((total, item) => {
  return total + (item.price * item.qty);
}, 0); // 0 = initial value of 'total'
// (120*2) + (80*1) + (40*3) = 440

// reduce: count products per category
const categoryCounts = products.reduce((acc, product) => {
  acc[product.category] = (acc[product.category] || 0) + 1;
  return acc;
}, {});
// { fruit: 2, vegetable: 1 }`,
            },
            {
                heading: "Chaining — Real Fruit Shop",
                code: `// Filter in-stock fruits → get names → sort
const availableFruitNames = products
  .filter(p => p.inStock && p.category === "fruit")
  .map(p => p.name)
  .sort();

// Calculate total of filtered products
const filteredTotal = products
  .filter(p => p.category === "fruit")
  .reduce((sum, p) => sum + p.price, 0);`,
            },
        ],
        keyTakeaway: "map=transform(same length), filter=select(shorter), reduce=accumulate(single value). All return new arrays, never mutate.",
        interviewTip: "Say: 'In my Fruit Shop: map() renders product cards in JSX, filter() shows products by category or in-stock, reduce() calculates cart total. These three replace most loops.'",
    },
    {
        id: "top-destructuring",
        number: 9,
        title: "Destructuring",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "Destructuring is an ES6 feature that extracts values from arrays or properties from objects into separate variables in a shorter, cleaner way. Instead of accessing obj.name, obj.price individually, you destructure them in one line.",
        realWorldContext:
            "In my Fruit Shop, destructuring is everywhere: in React component props (function ProductCard({ name, price })), in useState hooks (const [cart, setCart] = useState([])), and in API response handling (const { products, total } = await res.json()).",
        sections: [
            {
                heading: "Without Destructuring vs With Destructuring",
                code: `const product = {
  name: "Apple",
  price: 120,
  category: "fruit",
};

// ❌ Without Destructuring — verbose
const name = product.name;
const price = product.price;
const category = product.category;

// ✅ With Destructuring — clean
const { name, price, category } = product;

console.log(name);     // "Apple"
console.log(price);    // 120
console.log(category); // "fruit"`,
                explanation: "Destructuring extracts multiple values in one line. Much cleaner for objects with many properties.",
            },
            {
                heading: "Object Destructuring — Advanced",
                code: `// Rename while destructuring
const { name: productName, price: productPrice } = product;
console.log(productName); // "Apple"

// Default values
const { discount = 0, name } = product;
console.log(discount); // 0 (product has no discount property)

// Nested destructuring
const order = {
  user: { name: "Rajeev", address: { city: "Delhi" } },
  total: 500,
};
const { user: { name: userName, address: { city } } } = order;
console.log(userName); // "Rajeev"
console.log(city);     // "Delhi"

// In function parameters (most common in React)
function ProductCard({ name, price, inStock = true }) {
  return <div className={inStock ? "available" : "sold-out"}>
    <h3>{name}</h3>
    <p>₹{price}</p>
  </div>;
}`,
            },
            {
                heading: "Array Destructuring — React Hooks",
                code: `// Array destructuring — position based
const [first, second, ...rest] = ["Apple", "Mango", "Banana", "Grapes"];
// first = "Apple", second = "Mango", rest = ["Banana", "Grapes"]

// Skip elements
const [, , third] = ["Apple", "Mango", "Banana"];
// third = "Banana" (skipped first two)

// React hooks use array destructuring
const [cart, setCart] = useState([]);
const [isLoading, setIsLoading] = useState(false);
const [searchQuery, setSearchQuery] = useState("");

// API response
const [products, total, page] = await fetchProducts();`,
            },
        ],
        keyTakeaway: "Destructuring = clean extraction of values from objects/arrays. Used everywhere in React: props, useState, API responses.",
        interviewTip: "Say: 'Destructuring extracts values in one line. In React useState returns an array — I destructure it as const [value, setter]. In component props, I destructure directly in the function parameter.'",
    },
    {
        id: "top-spread-rest",
        number: 10,
        title: "Spread & Rest Operator",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "Both use ... (three dots) but do opposite things. Spread expands an array or object into individual elements — like unpacking. Rest collects multiple elements into a single array — like packing. Spread is used in function calls and array/object creation. Rest is used in function parameters and destructuring.",
        realWorldContext:
            "In my Fruit Shop, I use spread for state updates (setCart([...cart, newItem])), merging product data, and copying objects. Rest is used in utility functions that accept variable arguments. Understanding both is critical for writing clean React state logic.",
        sections: [
            {
                heading: "Spread — Expands (Unpacks)",
                code: `// Spread in Arrays
const fruits = ["Apple", "Mango"];
const moreFruits = ["Banana", ...fruits, "Grapes"];
// ["Banana", "Apple", "Mango", "Grapes"]

// Copy array (avoid reference issues)
const cartCopy = [...cart];

// Spread in Objects
const product = { name: "Apple", price: 120 };
const updatedProduct = { ...product, price: 150 }; // override price
// { name: "Apple", price: 150 }

// Merge objects
const defaults = { inStock: true, rating: 0, reviews: [] };
const newProduct = { ...defaults, name: "Mango", price: 80 };
// { inStock:true, rating:0, reviews:[], name:"Mango", price:80 }

// CRITICAL for React state (creates new reference!)
const addToCart = (item) => {
  setCart(prev => [...prev, item]); // spread = new array reference
};

const updateProduct = (id, changes) => {
  setProducts(prev =>
    prev.map(p => p._id === id ? { ...p, ...changes } : p)
  );
};`,
                explanation: "Spread creates new arrays/objects. In React, this is essential — you must create new references for state updates to trigger re-renders.",
            },
            {
                heading: "Rest — Collects (Packs)",
                code: `// Rest in function parameters
function addMultipleToCart(...products) { // collects all args
  setCart(prev => [...prev, ...products]);
}
addMultipleToCart(apple, mango, banana); // any number of args

// Rest in destructuring
const { name, price, ...otherDetails } = product;
// name = "Apple", price = 120
// otherDetails = { category: "fruit", inStock: true, ... }

// Very useful in Express routes (spread req properties)
app.post('/products', protect, isAdmin, async (req, res) => {
  const { name, price, ...restOfBody } = req.body;
  // Validates required fields, passes rest to model
  const product = await Product.create({ name, price, ...restOfBody });
  res.status(201).json({ product });
});`,
            },
            {
                heading: "Spread vs Rest — Side by Side",
                code: `// SPREAD — at call site (expands)
const arr = [1, 2, 3];
console.log(Math.max(...arr));  // spread: 1,2,3 → Math.max(1,2,3)

// REST — at definition site (collects)
function sum(...nums) {         // rest: collects all into array
  return nums.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3); // nums = [1, 2, 3]`,
            },
        ],
        keyTakeaway: "Spread = expands (at call site). Rest = collects (at definition site). Same syntax (...) but opposite roles.",
        interviewTip: "Say: 'Spread unpacks, rest collects. In React state updates, I always spread arrays/objects to create new references. For example: setCart([...cart, newItem]).'",
    },
];
