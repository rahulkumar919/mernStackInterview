import type { TopQuestion } from "./top-mern-questions";

export const topMernQuestions4: TopQuestion[] = [
    {
        id: "top-var-let-const",
        number: 15,
        title: "var vs let vs const",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "var is function-scoped, gets hoisted as undefined, and can be re-declared. let is block-scoped, stays in TDZ until its line, cannot be re-declared. const is block-scoped like let, but must be initialized and cannot be reassigned. In modern JavaScript, always prefer const by default, use let when reassignment is needed, and never use var.",
        realWorldContext:
            "In my Fruit Shop project, I use const for everything that doesn't change — API URLs, tax rates, component functions. I use let only for loop counters or values I need to reassign like totals. I never use var because its function-scoping caused a real bug in a forEach loop where the variable leaked outside the block.",
        sections: [
            {
                heading: "var — Function Scoped (Avoid)",
                code: `// var leaks out of blocks!
function calculateCartTotal() {
  for (var i = 0; i < cartItems.length; i++) {
    var price = cartItems[i].price; // var leaks outside for loop!
  }
  console.log(price); // ❌ still accessible here — var is function-scoped!
  console.log(i);     // ❌ still accessible here too!
}

// var re-declaration (silent bug)
var productName = "Apple";
var productName = "Mango"; // no error — silently overwrites!
console.log(productName); // "Mango"`,
                explanation: "var is function-scoped — it ignores block boundaries like if, for, while. This causes subtle bugs.",
            },
            {
                heading: "let — Block Scoped (Use for Reassignment)",
                code: `// let stays inside its block
function calculateCartTotal() {
  let total = 0; // let: can reassign

  for (let i = 0; i < cartItems.length; i++) {
    let itemPrice = cartItems[i].price; // block-scoped to for loop
    total += itemPrice;
  }

  // console.log(itemPrice); // ❌ ReferenceError — gone after block
  // console.log(i);         // ❌ ReferenceError — gone after block
  return total; // ✅ total is accessible (declared in function scope)
}

// let cannot be re-declared
let userName = "Rajeev";
// let userName = "Kumar"; // ❌ SyntaxError: already been declared
userName = "Kumar"; // ✅ reassignment is fine`,
            },
            {
                heading: "const — Block Scoped + No Reassignment",
                code: `// const: must assign at declaration, cannot reassign binding
const TAX_RATE = 0.18;
const API_URL = "https://api.fruitshop.com";

// TAX_RATE = 0.20; // ❌ TypeError: Assignment to constant variable

// ⚠️ IMPORTANT: const with objects/arrays
// The BINDING is constant — but the content can change!
const cart = [];
cart.push({ name: "Apple", price: 120 }); // ✅ works! (mutating array)
// cart = []; // ❌ TypeError (reassigning binding)

const product = { name: "Apple", price: 120 };
product.price = 150; // ✅ works! (mutating object property)
// product = {}; // ❌ TypeError (reassigning binding)

// To truly freeze: use Object.freeze()
const CONFIG = Object.freeze({ TAX: 0.18 });
CONFIG.TAX = 0.20; // silently fails`,
            },
            {
                heading: "Practical Rules — Fruit Shop",
                code: `// ✅ Use const by default
const ProductCard = ({ name, price }) => <div>{name}: ₹{price}</div>;
const API_BASE = "/api";
const [products, setProducts] = useState([]); // const for useState

// ✅ Use let only when you need to reassign
let total = 0;
let discountedPrice;

cartItems.forEach(item => {
  total += item.price * item.qty; // reassigning total — use let
});

if (userHasDiscount) {
  discountedPrice = total * 0.9;
} else {
  discountedPrice = total;
}

// ❌ Never use var in modern code`,
            },
        ],
        keyTakeaway: "const → default choice. let → only when reassigning. var → never in modern JS. Block scope (let/const) is predictable; function scope (var) is not.",
        interviewTip: "Say: 'I always use const by default in my Fruit Shop. If I need to reassign — like calculating cart total — I use let. I never use var because its function-scoping caused a real bug in my project.'",
    },
    {
        id: "top-prototype",
        number: 16,
        title: "Prototype & Prototype Chain",
        category: "JavaScript",
        difficulty: "Hard",
        bestAnswer:
            "Every JavaScript object has a hidden [[Prototype]] link to another object. When you access a property that doesn't exist on an object, JavaScript automatically looks up the prototype chain — checking the prototype, then prototype's prototype — until it finds the property or reaches null. This is how all objects inherit methods like toString() and hasOwnProperty().",
        realWorldContext:
            "In my Fruit Shop Express backend, when I call product.save() on a Mongoose document, Mongoose adds save(), find(), and other methods to the model's prototype. Every product instance inherits these methods through the prototype chain without each instance having its own copy — memory efficient.",
        sections: [
            {
                heading: "Prototype Chain — How Property Lookup Works",
                code: `// Every object has __proto__ pointing to its prototype
const product = { name: "Apple", price: 120 };

// product doesn't have toString() — but it works!
product.toString(); // "[object Object]"

// WHY? Prototype chain lookup:
// 1. Does product have toString? → No
// 2. Check product.__proto__ (= Object.prototype) → Yes! Found!

// Visualizing the chain:
// product
//   → Object.prototype (has: toString, hasOwnProperty, valueOf)
//     → null (end of chain)

// hasOwnProperty: checks if property is OWN (not inherited)
console.log(product.hasOwnProperty('name'));     // true (own)
console.log(product.hasOwnProperty('toString')); // false (inherited)`,
                explanation: "JS walks up the __proto__ chain until it finds the property or reaches null. This is called the prototype chain.",
            },
            {
                heading: "Constructor Function + Prototype",
                code: `// Old way (ES5) — understanding behind the scenes
function Product(name, price) {
  this.name = name;   // own property
  this.price = price; // own property
}

// Add methods to prototype — shared by ALL instances
Product.prototype.getTotal = function(qty) {
  return this.price * qty;
};

Product.prototype.applyTax = function() {
  return this.price * 1.18;
};

const apple = new Product("Apple", 120);
const mango = new Product("Mango", 80);

apple.getTotal(3);  // 360 ✅ (inherited from prototype)
mango.getTotal(2);  // 160 ✅ (same function, not copied!)

// Memory efficient: getTotal exists ONCE on prototype
// Not duplicated on each instance
console.log(apple.getTotal === mango.getTotal); // true`,
            },
            {
                heading: "ES6 Classes (Syntactic Sugar over Prototype)",
                code: `// Modern way — class is just cleaner prototype syntax
class Product {
  constructor(name, price, category) {
    this.name = name;         // own property
    this.price = price;
    this.category = category;
  }

  // These go on Product.prototype (shared!)
  getTotal(qty) {
    return this.price * qty;
  }

  applyDiscount(percent) {
    return this.price * (1 - percent / 100);
  }

  toString() {
    return \`\${this.name}: ₹\${this.price}\`;
  }
}

class FreshProduct extends Product {
  constructor(name, price, expiryDays) {
    super(name, price, "fresh"); // calls Product constructor
    this.expiryDays = expiryDays;
  }

  isExpired() {
    return this.expiryDays <= 0;
  }
}

const apple = new FreshProduct("Apple", 120, 7);
apple.getTotal(3);  // inherited from Product ✅
apple.isExpired();  // own method ✅

// Prototype chain: apple → FreshProduct.prototype → Product.prototype → Object.prototype → null`,
            },
        ],
        keyTakeaway: "Prototype chain = property lookup chain. Missing property? JS checks __proto__, then __proto__.__proto__, until null. Classes are syntactic sugar over this.",
        interviewTip: "Say: 'Every JS object has a prototype chain. When I access product.save() in Mongoose, JS looks up the prototype chain and finds save() on the Mongoose Document prototype — the instance doesn't have its own copy.'",
    },
    {
        id: "top-execution-context",
        number: 17,
        title: "Execution Context & Call Stack",
        category: "JavaScript",
        difficulty: "Hard",
        bestAnswer:
            "An Execution Context is the environment where JavaScript code is evaluated and executed. It contains: the variable environment (all variables and functions declared), the scope chain, and the value of 'this'. The Global Execution Context is created when the script starts. A new Function Execution Context is created every time a function is called. These stack on top of each other in the Call Stack.",
        realWorldContext:
            "Understanding execution context helped me debug a tricky bug in my Fruit Shop where a function wasn't accessing the right 'this'. In the creation phase, variables are hoisted and 'this' is determined. In the execution phase, code runs. Knowing this, I correctly used arrow functions in my Express middleware to preserve 'this' context.",
        sections: [
            {
                heading: "Two Phases of Execution Context",
                code: `// Phase 1: CREATION PHASE (before code runs)
// - Variables hoisted (var → undefined, let/const → TDZ)
// - Functions declarations fully hoisted
// - 'this' value determined

// Phase 2: EXECUTION PHASE (code runs line by line)

// Example — Fruit Shop checkout:
function processCheckout(userId) {
  // CREATION: cartItems → undefined (var) | TDZ (let/const)
  // CREATION: getTotal → fully hoisted function
  // EXECUTION: runs line by line below

  console.log(getTotal); // ✅ function (hoisted!)
  // console.log(total); // ❌ TDZ error if using let/const

  var total = calculateCartTotal(userId);

  function getTotal() { // fully hoisted
    return total;
  }

  return getTotal();
}`,
                explanation: "JS always does 2 passes: creation (hoisting) then execution. This is why function declarations can be called before they're written.",
            },
            {
                heading: "Call Stack — LIFO Structure",
                code: `// Call Stack = stack of execution contexts (LIFO: Last In, First Out)

function calculateTax(price) {      // 3rd: pushed to stack
  return price * 0.18;              // returns → popped from stack
}

function getProductPrice(product) { // 2nd: pushed to stack
  const tax = calculateTax(product.price); // calls calculateTax
  return product.price + tax;       // returns → popped from stack
}

function renderProductCard(id) {    // 1st: pushed to stack
  const product = findProduct(id);
  const finalPrice = getProductPrice(product); // calls above
  return <ProductCard price={finalPrice} />;   // returns → popped
}

// Call Stack visualization:
// [renderProductCard]           ← called first
// [renderProductCard][getProductPrice]       ← called second
// [renderProductCard][getProductPrice][calculateTax] ← called third
// [renderProductCard][getProductPrice]       ← calculateTax done
// [renderProductCard]           ← getProductPrice done
// []                            ← renderProductCard done

// Stack Overflow: function calls itself without stopping
function infinite() { infinite(); } // ❌ Maximum call stack exceeded`,
            },
            {
                heading: "Global vs Function Execution Context",
                code: `// Global Execution Context (created once on start)
const STORE_NAME = "Rajeev Fruit Shop"; // in global context
const TAX_RATE = 0.18;

// Function Execution Context (created each time function called)
function addToCart(productId, quantity) {
  // New execution context created:
  // - productId, quantity → own variables
  // - has access to STORE_NAME, TAX_RATE via scope chain
  // - this = window (or undefined in strict mode)

  const product = products.find(p => p._id === productId);
  return { ...product, quantity };
}

// Each call creates a NEW context
addToCart("p1", 2); // context 1 created → destroyed when done
addToCart("p2", 3); // context 2 created → destroyed when done`,
            },
        ],
        keyTakeaway: "Execution Context = environment with variables + scope chain + this. 2 phases: Creation (hoisting) → Execution. Call Stack manages which context is running.",
        interviewTip: "Say: 'Execution context is the environment where code runs. Every function call creates a new one. The Call Stack tracks them LIFO. Creation phase handles hoisting, execution phase runs code line by line.'",
    },
    {
        id: "top-promise-chain",
        number: 18,
        title: "Promise Chaining",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "Promise chaining allows you to run multiple async operations in sequence — each .then() receives the return value of the previous one. If any step fails, the .catch() at the end handles it. This solves Callback Hell by keeping code flat and readable instead of deeply nested.",
        realWorldContext:
            "In my Fruit Shop, the checkout process is a perfect example of promise chaining: verify cart → check stock → process payment → create order → send confirmation email. Each step depends on the previous one succeeding. If payment fails, .catch() handles it and no order is created.",
        sections: [
            {
                heading: "Callback Hell vs Promise Chain",
                code: `// ❌ Callback Hell (before Promises)
verifyCart(cartId, function(cart) {
  checkStock(cart, function(stockStatus) {
    processPayment(cart, function(payment) {
      createOrder(payment, function(order) {
        sendEmail(order, function(result) {
          console.log("Done!"); // 5 levels deep!
        }, handleError);
      }, handleError);
    }, handleError);
  }, handleError);
}, handleError);

// ✅ Promise Chain (clean, flat)
verifyCart(cartId)
  .then(cart => checkStock(cart))
  .then(stockStatus => processPayment(stockStatus))
  .then(payment => createOrder(payment))
  .then(order => sendEmail(order))
  .then(result => console.log("Order complete!", result))
  .catch(error => handleError(error)) // one catch for ALL steps
  .finally(() => setLoading(false));`,
                explanation: "Promise chaining keeps sequential async operations flat and readable. One .catch() handles errors from any step.",
            },
            {
                heading: "Fruit Shop Checkout — Promise Chain",
                code: `// Complete Fruit Shop checkout flow
async function processCheckout(userId, cartId) {
  setLoading(true);

  try {
    // Step 1: Verify cart
    const cart = await fetch(\`/api/cart/\${cartId}\`).then(r => r.json());
    if (!cart.items.length) throw new Error("Cart is empty");

    // Step 2: Check stock for all items
    const stockCheck = await fetch('/api/products/check-stock', {
      method: 'POST',
      body: JSON.stringify(cart.items)
    }).then(r => r.json());
    if (!stockCheck.allAvailable) throw new Error("Some items out of stock");

    // Step 3: Process payment
    const payment = await fetch('/api/payments/initiate', {
      method: 'POST',
      body: JSON.stringify({ amount: cart.total, userId })
    }).then(r => r.json());

    // Step 4: Create order
    const order = await fetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ cartId, paymentId: payment.id, userId })
    }).then(r => r.json());

    // Step 5: Clear cart and redirect
    await fetch(\`/api/cart/\${cartId}/clear\`, { method: 'DELETE' });
    navigate(\`/orders/\${order._id}/confirmation\`);

  } catch (error) {
    // Handles failure at ANY step
    toast.error(error.message || "Checkout failed. Please try again.");
  } finally {
    setLoading(false);
  }
}`,
            },
            {
                heading: "Promise.all for Parallel Operations",
                code: `// Sequential (slow) — waits for each
const products = await fetchProducts();    // 500ms
const categories = await fetchCategories(); // 300ms
const banners = await fetchBanners();       // 200ms
// Total: 1000ms ❌

// Parallel with Promise.all (fast) — all run simultaneously
const [products, categories, banners] = await Promise.all([
  fetchProducts(),    // all three start
  fetchCategories(),  // at the same time
  fetchBanners(),
]);
// Total: 500ms ✅ (slowest one)

// allSettled — don't stop if one fails
const results = await Promise.allSettled([
  fetchProducts(),
  fetchRecommendations(), // might fail
  fetchUserHistory(),     // might fail
]);
results.forEach(r => {
  if (r.status === 'fulfilled') use(r.value);
  // Skip failed ones gracefully
});`,
            },
        ],
        keyTakeaway: "Promise chaining = flat sequential async. .then() passes value forward, .catch() handles any error. Promise.all() for parallel. async/await is cleaner syntax for the same.",
        interviewTip: "Say: 'Promise chaining solved callback hell. In my Fruit Shop checkout, I chain: verify cart → check stock → process payment → create order. One catch handles any failure. I now use async/await which is cleaner Promise syntax.'",
    },
    {
        id: "top-fetch-api",
        number: 19,
        title: "Fetch API & API Calls",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "The Fetch API is the modern built-in way to make HTTP requests in JavaScript. It returns a Promise. You must check response.ok because fetch only rejects the Promise on network failure — a 404 or 500 response still resolves. Always use async/await with try-catch for clean error handling.",
        realWorldContext:
            "My Fruit Shop frontend uses Fetch API (through Axios) to communicate with my Express backend. Every product listing, cart update, and order placement is an API call. Understanding Fetch deeply — including the two-step (await response, await json) and error checking — helped me build reliable API integrations.",
        sections: [
            {
                heading: "Basic Fetch — How It Works",
                code: `// Fetch returns a Promise (two-step process)

// Step 1: await the Response object
const response = await fetch('/api/products');

// Step 2: await the actual data (JSON parsing)
const data = await response.json();

// ⚠️ IMPORTANT: fetch only rejects on NETWORK error
// 404, 500 etc. still RESOLVE (with ok: false)
// You must check response.ok manually!

// ❌ Wrong — doesn't catch 404/500
const data = await fetch('/api/products').then(r => r.json());

// ✅ Correct — checks for HTTP errors
const response = await fetch('/api/products');
if (!response.ok) {
  throw new Error(\`HTTP Error: \${response.status}\`);
}
const data = await response.json();`,
                explanation: "Fetch has TWO await steps: first for the response headers, second for parsing the body. Always check response.ok!",
            },
            {
                heading: "Fruit Shop — Complete API Service",
                code: `// api/products.js — Fruit Shop API service layer
const BASE_URL = process.env.REACT_APP_API_URL || '/api';

// GET products with filters
export const fetchProducts = async (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  const response = await fetch(\`\${BASE_URL}/products?\${params}\`, {
    credentials: 'include', // send cookies (JWT!)
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch products');
  }

  return response.json(); // { products, total, pages }
};

// POST — add product (admin)
export const createProduct = async (productData) => {
  const response = await fetch(\`\${BASE_URL}/products\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(productData),
  });

  if (!response.ok) throw new Error('Failed to create product');
  return response.json();
};

// DELETE product
export const deleteProduct = async (id) => {
  const response = await fetch(\`\${BASE_URL}/products/\${id}\`, {
    method: 'DELETE',
    credentials: 'include',
  });

  if (!response.ok) throw new Error('Failed to delete');
  return response.json();
};`,
            },
            {
                heading: "useEffect with Fetch — React Pattern",
                code: `// Standard pattern in Fruit Shop components
function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false; // prevent state update after unmount

    async function loadProducts() {
      try {
        setLoading(true);
        const data = await fetchProducts({ category: 'fruits' });
        if (!cancelled) setProducts(data.products);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProducts();

    return () => { cancelled = true; }; // cleanup
  }, []); // runs on mount

  if (loading) return <ProductSkeleton count={8} />;
  if (error)   return <ErrorMessage message={error} />;
  return <ProductGrid products={products} />;
}`,
            },
        ],
        keyTakeaway: "Fetch = Promise-based HTTP. Two await steps (response + body). Check response.ok manually. Use credentials:'include' for cookies (JWT). Always handle loading and error states.",
        interviewTip: "Say: 'Fetch returns a Promise in two steps — first await gets the Response object, second await parses JSON. I always check response.ok because fetch doesn't throw for 404/500. In my Fruit Shop, I send credentials:include so JWT cookies are sent automatically.'",
    },
    {
        id: "top-array-methods",
        number: 20,
        title: "Array Methods Deep Dive",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "JavaScript arrays have powerful built-in methods. Beyond map/filter/reduce — find() returns the first matching element, findIndex() returns its index, some() checks if ANY element passes, every() checks if ALL pass, includes() checks existence, flat() flattens nested arrays, sort() sorts (careful with numbers!), and splice() modifies in place.",
        realWorldContext:
            "My Fruit Shop uses almost every array method: find() to get a specific product by ID, findIndex() to find cart item position for updating, some() to check if any item is out of stock before checkout, every() to validate all form fields, includes() for category filter chips.",
        sections: [
            {
                heading: "find() and findIndex()",
                code: `const products = [
  { _id: "1", name: "Apple",  price: 120, inStock: true },
  { _id: "2", name: "Mango",  price: 80,  inStock: false },
  { _id: "3", name: "Banana", price: 40,  inStock: true },
];

// find() — returns first MATCHING element (or undefined)
const apple = products.find(p => p._id === "1");
// { _id:"1", name:"Apple", price:120, inStock:true }

const outOfStock = products.find(p => !p.inStock);
// { _id:"2", name:"Mango"... }

// findIndex() — returns INDEX of first match (or -1)
const mangoIndex = products.findIndex(p => p.name === "Mango");
// 1

// Real use: update item in cart
const updateCartItem = (productId, newQty) => {
  const index = cart.findIndex(item => item._id === productId);
  if (index === -1) return; // not in cart

  const updatedCart = [...cart];
  updatedCart[index] = { ...updatedCart[index], qty: newQty };
  setCart(updatedCart);
};`,
                explanation: "find() returns the element, findIndex() returns the position. Both stop at first match (efficient).",
            },
            {
                heading: "some() and every()",
                code: `// some() — returns true if AT LEAST ONE passes
const hasOutOfStock = products.some(p => !p.inStock);
// true (Mango is out of stock)

const hasExpensive = products.some(p => p.price > 100);
// true (Apple is 120)

// every() — returns true if ALL pass
const allInStock = products.every(p => p.inStock);
// false (Mango is not in stock)

const allAffordable = products.every(p => p.price < 200);
// true (all prices < 200)

// Fruit Shop: validate cart before checkout
const canCheckout = cart.every(item => item.inStock && item.qty > 0);
if (!canCheckout) {
  alert("Some items are out of stock. Please review your cart.");
  return;
}

// Check if user has any premium products
const hasPremiumItems = cart.some(item => item.price > 500);
if (hasPremiumItems) {
  applyPremiumDiscount();
}`,
            },
            {
                heading: "sort(), includes(), flat()",
                code: `// sort() — MUTATES original! (be careful)
// ⚠️ Default sort converts to string — wrong for numbers!
[10, 2, 30].sort();           // [10, 2, 30] ❌ (string sort!)
[10, 2, 30].sort((a, b) => a - b); // [2, 10, 30] ✅

// Safe sort (copy first to avoid mutation)
const sortedProducts = [...products].sort((a, b) => a.price - b.price);
// Ascending price order

// Sort by multiple criteria
const sorted = [...products].sort((a, b) => {
  if (a.category !== b.category) return a.category.localeCompare(b.category);
  return a.price - b.price; // within same category, sort by price
});

// includes() — checks if value exists
const categories = ["fruit", "vegetable", "dairy"];
categories.includes("fruit");    // true
categories.includes("meat");     // false

// flat() — flatten nested arrays
const nestedCart = [["Apple", "Mango"], ["Banana"]];
nestedCart.flat(); // ["Apple", "Mango", "Banana"]

const deepNested = [1, [2, [3, [4]]]];
deepNested.flat(Infinity); // [1, 2, 3, 4]`,
            },
            {
                heading: "forEach vs map — Key Difference",
                code: `// forEach — for side effects, returns undefined
products.forEach(product => {
  console.log(product.name); // side effect (logging)
  // addToDatabase(product);  // side effect (DB operation)
});
// forEach returns undefined — can't chain!

// map — for transformation, returns new array
const productNames = products.map(p => p.name);
// ["Apple", "Mango", "Banana"]

// ✅ Use map when you need the result
// ✅ Use forEach when you just need to do something with each item

// Common mistake: using forEach when map is needed
const names = [];
products.forEach(p => names.push(p.name)); // ❌ unnecessary — use map!
const names2 = products.map(p => p.name);  // ✅ clean`,
            },
        ],
        keyTakeaway: "find=first match element, findIndex=first match index, some=any passes, every=all pass, includes=exists check, sort=mutates(copy first!), forEach=side effects, map=transform.",
        interviewTip: "Say: 'In my Fruit Shop: find() to get product by ID, findIndex() to update cart item position, some() to check if any item is out of stock before checkout, every() to validate all cart items are available.'",
    },
];
