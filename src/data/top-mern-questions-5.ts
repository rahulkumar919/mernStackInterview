import type { TopQuestion } from "./top-mern-questions";

export const topMernQuestions5: TopQuestion[] = [
    {
        id: "top-this-call-apply-bind",
        number: 21,
        title: "call(), apply(), bind()",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "call(), apply(), and bind() are methods to explicitly set the value of 'this' for a function. call() invokes the function immediately with comma-separated arguments. apply() invokes immediately with arguments as an array. bind() does NOT invoke — it returns a NEW function with 'this' permanently set.",
        realWorldContext:
            "In my Fruit Shop Express backend, I use .bind() when passing methods as callbacks to ensure 'this' refers to the controller object. For example, when registering route handlers, I bind the controller methods so 'this' correctly refers to the controller instance with access to its database connection.",
        sections: [
            {
                heading: "call() — Invoke Immediately, Args Comma-Separated",
                code: `function displayProduct(currency, discount) {
  console.log(\`\${this.name}: \${currency}\${this.price - discount}\`);
}

const apple = { name: "Apple", price: 120 };
const mango = { name: "Mango", price: 80 };

// call: invoke immediately, set this, pass args comma-separated
displayProduct.call(apple, "₹", 10); // "Apple: ₹110"
displayProduct.call(mango, "₹", 5);  // "Mango: ₹75"

// Real use: borrow methods between objects
const cartUtils = {
  calculateTotal() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
};

const myCart = { items: [{ price: 120 }, { price: 80 }] };
cartUtils.calculateTotal.call(myCart); // 200`,
                explanation: "call() = invoke now, set 'this', pass args one by one. Like calling the function but choosing which object it belongs to.",
            },
            {
                heading: "apply() — Like call() but Args as Array",
                code: `function addMultipleItems(item1, item2, item3) {
  this.cart.push(item1, item2, item3);
  console.log(\`Added 3 items to \${this.name}'s cart\`);
}

const user = { name: "Rajeev", cart: [] };
const items = ["Apple", "Mango", "Banana"];

// apply: same as call but pass array of args
addMultipleItems.apply(user, items);
// "Added 3 items to Rajeev's cart"
// user.cart → ["Apple", "Mango", "Banana"]

// Useful trick: apply with Math functions
const prices = [120, 80, 40, 200, 65];
const maxPrice = Math.max.apply(null, prices); // 200
const minPrice = Math.min.apply(null, prices); // 40

// Modern alternative (spread — same result)
Math.max(...prices); // 200 ✅`,
            },
            {
                heading: "bind() — Returns New Function (Doesn't Invoke)",
                code: `// bind: returns a NEW function with 'this' locked in
function getProductInfo(category, inStock) {
  return \`\${this.name} (₹\${this.price}) - \${category} - \${inStock ? 'Available' : 'Sold Out'}\`;
}

const product = { name: "Apple", price: 120 };

// bind returns a new function — doesn't call it yet
const getAppleInfo = getProductInfo.bind(product);
getAppleInfo("Fruit", true); // "Apple (₹120) - Fruit - Available"

// Partial application with bind
const getAppleFruitInfo = getProductInfo.bind(product, "Fruit");
getAppleFruitInfo(true);  // "Apple (₹120) - Fruit - Available"
getAppleFruitInfo(false); // "Apple (₹120) - Fruit - Sold Out"

// Real use: React class component event handlers
class CartComponent extends React.Component {
  constructor(props) {
    super(props);
    this.handleAddItem = this.handleAddItem.bind(this); // bind this!
  }
  handleAddItem(item) {
    this.setState({ cart: [...this.state.cart, item] }); // 'this' is correct
  }
}

// Modern alternative: arrow function (no bind needed)
handleAddItem = (item) => {
  this.setState({ cart: [...this.state.cart, item] }); // lexical this ✅
};`,
            },
            {
                heading: "Quick Comparison",
                code: `function greet(msg) {
  console.log(\`\${msg}, \${this.name}!\`);
}

const user = { name: "Rajeev" };

greet.call(user, "Hello");          // "Hello, Rajeev!"  — invokes now
greet.apply(user, ["Hello"]);       // "Hello, Rajeev!"  — invokes now (array)
const sayHi = greet.bind(user);     // returns new function
sayHi("Hello");                     // "Hello, Rajeev!"  — invokes later

// RULE:
// call  → invoke now + comma args   → c for "comma"
// apply → invoke now + array args   → a for "array"
// bind  → don't invoke + return fn  → b for "bound function"`,
            },
        ],
        keyTakeaway: "call()=invoke+comma args. apply()=invoke+array args. bind()=return new function with locked this. Use bind() when passing methods as callbacks.",
        interviewTip: "Say: 'call and apply invoke immediately with different arg styles. bind returns a new function — I use it in my Express controllers to ensure 'this' refers to the right object when the method is passed as a callback.'",
    },
    {
        id: "top-object-array-destructure",
        number: 22,
        title: "Object & Array Methods (Complete)",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "JavaScript provides powerful built-in methods for objects and arrays. For objects: Object.keys(), Object.values(), Object.entries() for inspection; Object.assign() and spread for merging; Object.freeze() for immutability. For arrays: push/pop (end), shift/unshift (start), splice (remove/insert), slice (copy section), concat (merge), indexOf, flat, flatMap.",
        realWorldContext:
            "In my Fruit Shop admin dashboard, I use Object.entries() to dynamically render product properties, Object.keys() to validate form fields are all filled, Object.freeze() for order status constants, and array methods like splice() for admin product management.",
        sections: [
            {
                heading: "Mutating Array Methods (Modify Original)",
                code: `let cart = [
  { id: 1, name: "Apple",  price: 120 },
  { id: 2, name: "Mango",  price: 80  },
  { id: 3, name: "Banana", price: 40  },
];

// push() — add to end
cart.push({ id: 4, name: "Grapes", price: 200 });

// pop() — remove from end, returns removed item
const lastItem = cart.pop(); // { id:4, name:"Grapes"... }

// shift() — remove from start, returns removed item
const firstItem = cart.shift(); // { id:1, name:"Apple"... }

// unshift() — add to start
cart.unshift({ id: 1, name: "Apple", price: 120 });

// splice(startIndex, deleteCount, ...itemsToAdd)
// Remove 1 item at index 1
cart.splice(1, 1); // removes Mango

// Replace item at index 0
cart.splice(0, 1, { id: 1, name: "Fresh Apple", price: 130 });

// Insert without removing
cart.splice(1, 0, { id: 5, name: "Papaya", price: 60 });

// ⚠️ All above MUTATE the original array
// In React: create copies before mutating!`,
                explanation: "These methods change the original array. In React state, always work on a copy first: const copy = [...cart].",
            },
            {
                heading: "Non-Mutating Methods (Return New)",
                code: `const products = [
  { id: 1, name: "Apple",  price: 120 },
  { id: 2, name: "Mango",  price: 80  },
];

// slice(start, end) — returns copy of portion
const firstTwo = products.slice(0, 2); // copy of first 2
const withoutFirst = products.slice(1); // everything except first
// Original NOT modified ✅

// concat — merge arrays (returns new)
const vegetables = [{ id: 3, name: "Carrot", price: 40 }];
const allItems = products.concat(vegetables); // new array
// Modern: const allItems = [...products, ...vegetables]; ✅

// indexOf / lastIndexOf
const names = ["Apple", "Mango", "Apple", "Banana"];
names.indexOf("Apple");     // 0 (first occurrence)
names.lastIndexOf("Apple"); // 2 (last occurrence)
names.indexOf("Grapes");    // -1 (not found)

// join — array to string
["Apple", "Mango", "Banana"].join(", "); // "Apple, Mango, Banana"
["Apple", "Mango"].join(" and ");         // "Apple and Mango"`,
            },
            {
                heading: "Object Methods — Fruit Shop",
                code: `const product = {
  name: "Apple", price: 120, category: "fruit", inStock: true
};

// Object.keys() — array of property names
Object.keys(product); // ["name", "price", "category", "inStock"]

// Validate all required fields filled
const requiredFields = ["name", "price", "category"];
const allFilled = requiredFields.every(field =>
  Object.keys(product).includes(field) && product[field] !== ""
);

// Object.values() — array of values
Object.values(product); // ["Apple", 120, "fruit", true]

// Object.entries() — array of [key, value] pairs
Object.entries(product);
// [["name","Apple"], ["price",120], ["category","fruit"], ...]

// Render product details dynamically in admin panel
const ProductDetails = ({ product }) => (
  <table>
    {Object.entries(product).map(([key, value]) => (
      <tr key={key}>
        <td><strong>{key}</strong></td>
        <td>{String(value)}</td>
      </tr>
    ))}
  </table>
);

// Object.fromEntries — entries back to object
const filtered = Object.fromEntries(
  Object.entries(product).filter(([key]) => key !== "inStock")
);
// { name:"Apple", price:120, category:"fruit" }`,
            },
        ],
        keyTakeaway: "Mutating: push/pop/shift/unshift/splice. Non-mutating: slice/concat/map/filter. Object.keys/values/entries for inspection. Always use non-mutating for React state.",
        interviewTip: "Say: 'In React, I avoid mutating array methods like push() directly on state. Instead I spread first: setCart([...cart, newItem]). For removing, I use filter(). For updating, I use map().'",
    },
    {
        id: "top-json",
        number: 23,
        title: "JSON.parse() and JSON.stringify()",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "JSON.stringify() converts a JavaScript object to a JSON string. JSON.parse() converts a JSON string back to a JavaScript object. These are used for: sending data over HTTP (API requests/responses are JSON strings), storing objects in localStorage, and simple deep copying.",
        realWorldContext:
            "In my Fruit Shop, every API request body is JSON.stringify()'d before sending, and every API response is JSON.parse()'d when received. I also use JSON.stringify() + JSON.parse() to store the cart in localStorage so it persists across page refreshes.",
        sections: [
            {
                heading: "Basic Usage",
                code: `// JS Object → JSON String
const product = {
  name: "Apple",
  price: 120,
  category: "fruit",
  inStock: true,
  tags: ["fresh", "organic"],
};

const jsonString = JSON.stringify(product);
// '{"name":"Apple","price":120,"category":"fruit","inStock":true,"tags":["fresh","organic"]}'

// JSON String → JS Object
const parsedProduct = JSON.parse(jsonString);
// { name: "Apple", price: 120, ... }

// ⚠️ What JSON.stringify() CANNOT handle:
const withFunction = {
  name: "Apple",
  getPrice: function() { return 120; }, // LOST in stringify!
  symbol: Symbol("id"),                  // LOST in stringify!
  undef: undefined,                      // LOST in stringify!
};
JSON.stringify(withFunction);
// '{"name":"Apple"}' ← function, Symbol, undefined all dropped!`,
                explanation: "JSON only supports: strings, numbers, booleans, arrays, objects, and null. Functions, Symbols, and undefined are dropped.",
            },
            {
                heading: "Fruit Shop — localStorage Cart Persistence",
                code: `// Store cart in localStorage (persists across refreshes)
const CART_KEY = 'fruitshop_cart';

// Save cart to localStorage
const saveCart = (cartItems) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
};

// Load cart from localStorage
const loadCart = () => {
  const stored = localStorage.getItem(CART_KEY);
  return stored ? JSON.parse(stored) : []; // parse or empty array
};

// React: initialize cart from localStorage
const [cart, setCart] = useState(() => loadCart()); // lazy init

// Update localStorage whenever cart changes
useEffect(() => {
  saveCart(cart);
}, [cart]);

// API Request — sending data to Express backend
const addProduct = async (productData) => {
  const response = await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData), // convert to JSON string
  });

  const data = await response.json(); // parse response JSON
  return data;
};`,
            },
            {
                heading: "Simple Deep Clone (Limitation)",
                code: `// JSON trick for simple deep clone
const original = {
  name: "Apple",
  details: { organic: true, origin: "India" },
  tags: ["fresh", "seasonal"],
};

// ✅ Simple deep clone
const deepClone = JSON.parse(JSON.stringify(original));
deepClone.details.organic = false;
console.log(original.details.organic); // true — NOT affected!

// ❌ Limitations: loses Date, functions, undefined, circular refs
const withDate = { created: new Date() };
const cloned = JSON.parse(JSON.stringify(withDate));
typeof cloned.created; // "string" — Date became string!

// ✅ Modern alternative for complex objects
const properClone = structuredClone(original); // handles Date, etc.`,
            },
        ],
        keyTakeaway: "stringify=object→string, parse=string→object. Used for: API requests (body), API responses (parsing), localStorage storage. Doesn't handle functions/Date/Symbol.",
        interviewTip: "Say: 'In my Fruit Shop, every fetch() POST body uses JSON.stringify(), every response uses response.json() (which parses internally). I also use them for cart persistence in localStorage.'",
    },
    {
        id: "top-error-handling",
        number: 24,
        title: "Error Handling in JavaScript",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "JavaScript errors are handled with try-catch-finally. The try block runs the code, catch catches any error thrown (or rejected Promise), and finally always runs regardless of success or failure. For async code, use async/await inside try-catch. Custom errors can be created by throwing Error objects with descriptive messages.",
        realWorldContext:
            "Error handling is critical in my Fruit Shop. Every API call is wrapped in try-catch: if payment fails, I catch the error, show a user-friendly message, and log the technical error. The finally block always resets the loading state so the UI doesn't get stuck in a loading spinner.",
        sections: [
            {
                heading: "try-catch-finally",
                code: `// Synchronous error handling
try {
  const price = getProductPrice("nonexistent");
  const total = price * 3; // would crash if price is null
  displayTotal(total);
} catch (error) {
  console.error("Error:", error.message);
  showErrorToast("Product not found");
} finally {
  hideLoadingSpinner(); // ALWAYS runs (success or error)
}

// Custom errors with helpful messages
function getProductById(id) {
  if (!id) throw new Error("Product ID is required");

  const product = products.find(p => p._id === id);
  if (!product) throw new Error(\`Product not found: \${id}\`);

  return product;
}

try {
  const product = getProductById(null); // throws "ID is required"
} catch (err) {
  if (err.message.includes("required")) {
    showValidationError(err.message);
  } else {
    showNotFoundError(err.message);
  }
}`,
            },
            {
                heading: "Async Error Handling — Fruit Shop API",
                code: `// ✅ Complete error handling in Fruit Shop
async function placeOrder(cartItems, paymentData) {
  setLoading(true);
  setError(null);

  try {
    // Validate
    if (!cartItems.length) throw new Error("Cart is empty");

    // API call
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ items: cartItems, payment: paymentData }),
    });

    // Check HTTP errors (fetch doesn't throw for 4xx/5xx)
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || \`Order failed: \${response.status}\`);
    }

    const order = await response.json();
    clearCart();
    navigate(\`/orders/\${order._id}/success\`);

  } catch (error) {
    // Different handling based on error type
    if (error.name === 'TypeError' && !navigator.onLine) {
      setError("No internet connection. Please check your network.");
    } else if (error.message.includes("payment")) {
      setError("Payment failed. Please try again or use a different card.");
    } else {
      setError(error.message || "Something went wrong. Please try again.");
    }
    console.error("Order error:", error); // for debugging
  } finally {
    setLoading(false); // ALWAYS reset loading state
  }
}`,
            },
            {
                heading: "Express Error Handling Backend",
                code: `// Express: async wrapper to catch errors
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next); // passes to error middleware
};

// Use in routes
router.get('/products/:id', asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error; // caught by asyncHandler → error middleware
  }
  res.json({ product });
}));

// Global error middleware (4 params = error middleware)
app.use((error, req, res, next) => {
  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: error.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  });
});`,
            },
        ],
        keyTakeaway: "try=attempt code, catch=handle error, finally=always runs. Check response.ok for HTTP errors. Always reset loading in finally. Custom errors with clear messages.",
        interviewTip: "Say: 'In my Fruit Shop, every async operation has try-catch-finally. The finally block always resets loading state so the UI never gets stuck. I also check response.ok because fetch doesn't throw for 404/500.'",
    },
    {
        id: "top-modules",
        number: 25,
        title: "ES6 Modules (import/export)",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "ES6 modules allow you to split code into separate files and import/export functions, objects, and values between them. Named exports can have multiple per file (import by exact name). Default exports have one per file (import with any name). Modules help organize code, avoid global scope pollution, and enable tree shaking in bundlers.",
        realWorldContext:
            "My Fruit Shop is organized into modules: api/products.js exports all product API functions, utils/helpers.js exports utility functions, constants/config.js exports configuration. This keeps code organized and reusable. React components are default exports, utility functions are named exports.",
        sections: [
            {
                heading: "Named Exports (Multiple per file)",
                code: `// utils/cartHelpers.js
export const calculateTotal = (items) => {
  return items.reduce((sum, item) => sum + (item.price * item.qty), 0);
};

export const calculateTax = (total) => {
  return Math.round(total * 0.18);
};

export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

export const FREE_DELIVERY_THRESHOLD = 500;

// Importing named exports — must use EXACT names
import { calculateTotal, formatPrice } from './utils/cartHelpers';
import { calculateTotal as getTotal } from './utils/cartHelpers'; // rename

// Import everything
import * as CartUtils from './utils/cartHelpers';
CartUtils.calculateTotal(items);`,
                explanation: "Named exports: multiple per file, imported by exact name in curly braces.",
            },
            {
                heading: "Default Exports (One per file)",
                code: `// components/ProductCard.jsx
function ProductCard({ name, price, category, onAddToCart }) {
  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p>₹{price}</p>
      <span>{category}</span>
      <button onClick={() => onAddToCart({ name, price })}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard; // one default export per file

// Importing default — can use ANY name
import ProductCard from './components/ProductCard';
import Card from './components/ProductCard'; // same thing, different name

// Mixing named and default exports
// api/auth.js
const login = async (email, password) => { /* ... */ };
const logout = async () => { /* ... */ };
export const validateToken = (token) => { /* ... */ };
export default { login, logout }; // default = object with login/logout

import authAPI, { validateToken } from './api/auth';
authAPI.login(email, password);
validateToken(token);`,
            },
            {
                heading: "Fruit Shop Module Structure",
                code: `// Fruit Shop folder structure with modules:

// constants/index.js
export const API_BASE = process.env.REACT_APP_API_URL;
export const TAX_RATE = 0.18;
export const ORDER_STATUS = Object.freeze({
  PENDING: 'pending',
  PROCESSING: 'processing',
  DELIVERED: 'delivered',
});

// api/products.js
import { API_BASE } from '../constants';

export const getProducts = async (params) => { /* ... */ };
export const getProductById = async (id) => { /* ... */ };
export const createProduct = async (data) => { /* ... */ };
export const updateProduct = async (id, data) => { /* ... */ };
export const deleteProduct = async (id) => { /* ... */ };

// hooks/useProducts.js
import { useState, useEffect } from 'react';
import { getProducts } from '../api/products';

function useProducts(filters) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  // ... fetch logic
  return { products, loading };
}
export default useProducts; // custom hook as default export

// Usage in component
import useProducts from '../hooks/useProducts';
import { TAX_RATE, ORDER_STATUS } from '../constants';
import { formatPrice } from '../utils/cartHelpers';`,
            },
        ],
        keyTakeaway: "Named exports: multiple per file, import by exact name. Default export: one per file, import with any name. Modules = organized, reusable, tree-shakeable code.",
        interviewTip: "Say: 'In my Fruit Shop, I use named exports for utility functions and API calls, and default exports for React components. This keeps the codebase organized — each file has a clear single responsibility.'",
    },
];
