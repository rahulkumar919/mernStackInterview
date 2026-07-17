// TOP MERN STACK INTERVIEW QUESTIONS
// Format: Best Interview Answer + Real World Example (Fruit Shop) + Code
// Act as 10-year MERN recruiter experience

export interface TopQuestion {
  id: string;
  number: number;
  title: string;
  category: "JavaScript" | "React" | "Node.js" | "MongoDB" | "HTML & CSS";
  difficulty: "Easy" | "Medium" | "Hard";
  bestAnswer: string; // The quote-style best answer
  realWorldContext: string; // How it relates to fruit shop
  sections: {
    heading: string;
    code?: string;
    explanation?: string;
  }[];
  keyTakeaway: string;
  interviewTip: string;
}

export const topMernQuestions: TopQuestion[] = [
  {
    id: "top-hoisting",
    number: 1,
    title: "Hoisting",
    category: "JavaScript",
    difficulty: "Medium",
    bestAnswer:
      "Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope before code execution. var is hoisted and initialized as undefined. let and const are hoisted but placed in the Temporal Dead Zone — accessing them before declaration throws a ReferenceError. Function declarations are fully hoisted.",
    realWorldContext:
      "In my Fruit Shop project, I always use const and let to avoid hoisting bugs. For example, the product price calculation function is declared as a const — if I accidentally called it before declaration, it would throw a clear ReferenceError instead of silently returning undefined like var would.",
    sections: [
      {
        heading: "var Hoisting (Dangerous)",
        code: `// What you write:
console.log(price); // undefined — no error!
var price = 120;

// What JavaScript actually sees:
var price;           // hoisted to top, value = undefined
console.log(price);  // undefined
price = 120;`,
        explanation: "var is hoisted and initialized as undefined. Accessing before declaration gives undefined, not an error — this causes silent bugs.",
      },
      {
        heading: "let/const — Temporal Dead Zone (TDZ)",
        code: `// let/const — TDZ causes ReferenceError
console.log(productName); // ❌ ReferenceError: Cannot access before initialization
let productName = "Apple";

// This is SAFER — you know immediately something is wrong
// TDZ = variable exists but not yet accessible`,
        explanation: "let and const are hoisted but stay in the Temporal Dead Zone. Accessing before declaration throws ReferenceError — much safer than silent undefined.",
      },
      {
        heading: "Function Declaration — Fully Hoisted ✅",
        code: `// Function declarations are FULLY hoisted
getProductPrice("Apple"); // ✅ Works! Even before declaration

function getProductPrice(name) {
  return name === "Apple" ? 120 : 80;
}

// ❌ Function Expression — NOT fully hoisted
calculateTotal(); // TypeError: calculateTotal is not a function
var calculateTotal = function() {
  return cart.reduce((sum, item) => sum + item.price, 0);
};`,
        explanation: "Function declarations can be called before they're written. But function expressions (var fn = function(){}) are only variable-hoisted, not the function body.",
      },
      {
        heading: "Real World — Fruit Shop Example",
        code: `// ✅ Safe pattern used in Fruit Shop
const TAX_RATE = 0.18; // const: no hoisting surprises

function calculateFinalPrice(price) {
  // Using function declaration — can be hoisted safely
  return price + price * TAX_RATE;
}

// ❌ Dangerous pattern (avoid)
var discount = getDiscount(); // undefined if var is hoisted!

function getDiscount() {
  return 0.10;
}`,
      },
    ],
    keyTakeaway: "var → hoisted as undefined (silent bugs). let/const → TDZ → ReferenceError (safe). Function declarations → fully hoisted.",
    interviewTip: "Say: 'Hoisting moves declarations to top. I always use const/let in my Fruit Shop project to avoid hoisting bugs — they give clear errors instead of silent undefined.'",
  },
  {
    id: "top-closure",
    number: 2,
    title: "Closure",
    category: "JavaScript",
    difficulty: "Medium",
    bestAnswer:
      "A closure is a function that remembers and can access variables from its outer (parent) function's scope even after the parent function has finished executing. The inner function carries a reference to its outer scope — like a backpack of variables.",
    realWorldContext:
      "In my Fruit Shop project, I use closures for the debounce function on the product search input. The timer variable lives in the debounce function's scope — the returned function remembers and clears it on each keystroke. This prevents API calls on every keypress.",
    sections: [
      {
        heading: "Basic Closure",
        code: `function outerFunction() {
  let count = 0; // This variable is "closed over"

  return function innerFunction() {
    count++; // inner function remembers 'count'
    console.log("Count:", count);
  };
}

const counter = outerFunction(); // outer function is done
counter(); // Count: 1  ← still accesses 'count'!
counter(); // Count: 2
counter(); // Count: 3

// count is NOT accessible from outside
console.log(count); // ❌ ReferenceError`,
        explanation: "outerFunction finishes, but count stays in memory because innerFunction holds a reference to it. This is closure.",
      },
      {
        heading: "Real World — Fruit Shop Search (Debounce)",
        code: `// Debounce using Closure — used in my Fruit Shop
function debounce(fn, delay) {
  let timer; // This variable is closed over

  return function(...args) {
    clearTimeout(timer); // clears previous timer (closure!)
    timer = setTimeout(() => {  // timer is remembered
      fn.apply(this, args);
    }, delay);
  };
}

// Usage in Fruit Shop search
const searchProducts = debounce(async (query) => {
  const results = await fetch(\`/api/products?search=\${query}\`);
  setProducts(await results.json());
}, 500); // wait 500ms after user stops typing

// In React component
<input
  onChange={(e) => searchProducts(e.target.value)}
  placeholder="Search fruits..."
/>`,
        explanation: "The timer variable is in debounce's scope. The returned function remembers and updates it on every call. Without closure, timer would reset on every function creation.",
      },
      {
        heading: "Data Privacy with Closure",
        code: `// Private cart total — cannot be tampered from outside
function createCart() {
  let items = [];       // private
  let total = 0;        // private

  return {
    addItem(product) {
      items.push(product);
      total += product.price;
    },
    removeItem(id) {
      const item = items.find(i => i.id === id);
      if (item) {
        items = items.filter(i => i.id !== id);
        total -= item.price;
      }
    },
    getTotal() { return total; },
    getItems() { return [...items]; } // return copy, not reference
  };
}

const cart = createCart();
cart.addItem({ id: 1, name: "Apple", price: 120 });
console.log(cart.getTotal()); // 120
// cart.total → undefined (private!)`,
      },
    ],
    keyTakeaway: "Closure = inner function remembers outer function's variables. Used for: data privacy, debounce, memoization, factory functions.",
    interviewTip: "Say: 'A closure is when an inner function remembers its outer scope. In my Fruit Shop, I use it for debouncing the search — the timer variable lives in closure so it persists across calls.'",
  },
  {
    id: "top-lexical-scope",
    number: 3,
    title: "Lexical Scope vs Dynamic Scope",
    category: "JavaScript",
    difficulty: "Medium",
    bestAnswer:
      "Lexical scope means a function's scope is determined by WHERE it is written in the code (at definition time), not where it is called from. JavaScript uses lexical scope. Dynamic scope (not used in JS) would determine scope based on where the function is called from at runtime.",
    realWorldContext:
      "In my Fruit Shop, every function has access to the variables in the scope where it was defined — not where it was called. For example, a helper function defined inside the auth module can access the JWT_SECRET variable from its parent scope, regardless of where that helper is called from.",
    sections: [
      {
        heading: "Lexical Scope (JavaScript uses this)",
        code: `const storeName = "Rajeev Fruit Shop"; // outer scope

function displayStore() {
  // Can access storeName because it's defined in outer scope
  console.log(storeName); // "Rajeev Fruit Shop" ✅
}

function wrapper() {
  const discount = 0.10;

  function applyDiscount(price) {
    // Lexical: can access 'discount' from where it was DEFINED
    return price - price * discount;
  }

  return applyDiscount;
}

const getPrice = wrapper();
getPrice(100); // 90 — still accesses 'discount' via lexical scope`,
        explanation: "Functions remember where they were WRITTEN. applyDiscount was written inside wrapper, so it always has access to discount — this is lexical scoping.",
      },
      {
        heading: "Scope Chain — How JS Looks Up Variables",
        code: `const appName = "FruitShop"; // Level 3: Global

function authModule() {
  const secret = "jwt_secret_key"; // Level 2

  function generateToken(userId) {
    const payload = { id: userId }; // Level 1: Local

    // JS looks up: local → authModule → global
    console.log(payload);   // found at Level 1 ✅
    console.log(secret);    // found at Level 2 ✅
    console.log(appName);   // found at Level 3 ✅
  }

  return generateToken;
}

// Scope chain goes INWARD → OUTWARD`,
        explanation: "When JS can't find a variable locally, it looks in the outer scope, then outer's outer, until it reaches global. This chain is fixed at WRITE TIME (lexical).",
      },
    ],
    keyTakeaway: "Lexical scope = scope determined at code-writing time. JS always uses lexical scope. Variables resolved by looking outward through scope chain.",
    interviewTip: "Say: 'JavaScript uses lexical scope — a function can access variables from where it was written, not where it was called. This is the foundation of closures.'",
  },
  {
    id: "top-primitive-nonprimitive",
    number: 4,
    title: "Primitive vs Non-Primitive",
    category: "JavaScript",
    difficulty: "Easy",
    bestAnswer:
      "Primitive types (string, number, boolean, null, undefined, symbol, bigint) are stored by value — each variable holds its own copy. Non-primitive types (objects, arrays, functions) are stored by reference — variables point to the same memory location. This is why directly assigning an object to another variable doesn't create a copy.",
    realWorldContext:
      "In my Fruit Shop's React state, I must never directly mutate arrays or objects — because they are non-primitives stored by reference. When I do setCart([...cart, newItem]), I create a new array reference so React detects the change and re-renders.",
    sections: [
      {
        heading: "Primitive — Stored by Value",
        code: `// Primitives: each variable has its own COPY
let productName = "Apple";
let copy = productName;  // copy of value

copy = "Mango";

console.log(productName); // "Apple" — NOT changed
console.log(copy);         // "Mango"

// Each variable is INDEPENDENT
let price = 120;
let discountedPrice = price;
discountedPrice = price - 20; // doesn't affect 'price'
console.log(price); // 120 — unchanged`,
        explanation: "Primitives are copied by value. Changing one doesn't affect the other.",
      },
      {
        heading: "Non-Primitive — Stored by Reference",
        code: `// Objects/Arrays: variables hold a REFERENCE (pointer)
const product = { name: "Apple", price: 120 };
const sameProduct = product; // same reference in memory!

sameProduct.price = 200; // modifies the SAME object

console.log(product.price);      // 200 ← changed!
console.log(sameProduct.price);  // 200

// ⚠️ This is why React state mutation doesn't work:
const [cart, setCart] = useState([]);

// ❌ WRONG — same reference, React doesn't re-render
cart.push({ id: 1, name: "Apple" });
setCart(cart); // React sees same reference → no update!

// ✅ CORRECT — new reference
setCart([...cart, { id: 1, name: "Apple" }]); // new array`,
        explanation: "Non-primitives store a reference. Both variables point to same object. Changing one changes both. In React, always create new references for state.",
      },
      {
        heading: "Copying Non-Primitives — Fruit Shop",
        code: `// ❌ Direct assignment (reference copy)
const originalProduct = { name: "Apple", price: 120 };
const badCopy = originalProduct; // same reference!
badCopy.price = 200; // ← changes originalProduct too!

// ✅ Shallow copy (one level deep)
const shallowCopy = { ...originalProduct };
shallowCopy.price = 200; // ✅ doesn't affect original

// ✅ Deep copy (all levels)
const deepCopy = structuredClone(originalProduct);

// Real use in Fruit Shop product update:
const updateProduct = (id, updates) => {
  setProducts(prev =>
    prev.map(p => p._id === id ? { ...p, ...updates } : p)
  );
  // Spread creates new reference → React re-renders ✅
};`,
      },
    ],
    keyTakeaway: "Primitive = copied by value (independent). Non-primitive = copied by reference (same memory). React needs new references to detect state changes.",
    interviewTip: "Say: 'Primitives are copied by value, objects/arrays by reference. In my React Fruit Shop, I always spread arrays/objects in setState to create new references so React re-renders correctly.'",
  },
];
