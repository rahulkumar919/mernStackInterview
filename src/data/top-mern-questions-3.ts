import type { TopQuestion } from "./top-mern-questions";

export const topMernQuestions3: TopQuestion[] = [
    {
        id: "top-optional-chaining",
        number: 11,
        title: "Optional Chaining (?.)",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "Optional chaining (?.) safely accesses nested object properties without throwing an error if an intermediate value is null or undefined. Instead of crashing, it returns undefined. Before optional chaining, you needed multiple && checks for nested access.",
        realWorldContext:
            "In my Fruit Shop, when a user is not logged in, user is null. Without optional chaining, accessing user.profile.name would crash. With user?.profile?.name, it safely returns undefined and I can show a Login button instead of a crash.",
        sections: [
            {
                heading: "Without Optional Chaining — Crashes",
                code: `// ❌ Without optional chaining — throws error
const user = null;
console.log(user.name); // TypeError: Cannot read properties of null

// Old way — verbose defensive checks
const userName = user && user.profile && user.profile.name;

// Real crash in Fruit Shop (user not logged in):
const cartCount = user.cart.items.length; // 💥 crash if no user`,
                explanation: "Accessing properties on null/undefined throws TypeError and crashes the app.",
            },
            {
                heading: "With Optional Chaining — Safe ✅",
                code: `// ✅ Optional chaining — returns undefined instead of crash
const user = null;
console.log(user?.name);           // undefined (no error!)
console.log(user?.profile?.name);  // undefined (no error!)

// Fruit Shop — safe access
const cartCount = user?.cart?.items?.length ?? 0;
// If user is null → 0  (using nullish coalescing too)

// Optional method call
const total = cart?.calculateTotal?.(); // only calls if exists

// Optional array access
const firstItem = cart?.items?.[0]?.name;

// Real usage in Fruit Shop Navbar:
function Navbar() {
  const { user } = useAuth(); // user can be null

  return (
    <nav>
      <span>{user?.name ?? "Guest"}</span>
      <span>Cart: {user?.cart?.items?.length ?? 0}</span>
      {user?.role === "admin" && <Link to="/admin">Dashboard</Link>}
    </nav>
  );
}`,
            },
        ],
        keyTakeaway: "?. safely accesses nested properties. Returns undefined instead of throwing error. Always use when value might be null/undefined (user auth state, API data).",
        interviewTip: "Say: 'Optional chaining prevents crashes when accessing nested properties on null. In my Fruit Shop, I use user?.cart?.items?.length ?? 0 so the cart count shows 0 when not logged in.'",
    },
    {
        id: "top-object-methods",
        number: 12,
        title: "Object Methods",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "JavaScript provides built-in Object methods to work with objects. The most commonly used are: Object.keys() (get all keys), Object.values() (get all values), Object.entries() (get key-value pairs), Object.assign() (merge objects), and Object.freeze() (make object immutable).",
        realWorldContext:
            "In my Fruit Shop admin dashboard, I use Object.entries() to render product filter options dynamically, Object.keys() to validate required form fields, and Object.assign() to merge default product settings with user input.",
        sections: [
            {
                heading: "Object.keys(), .values(), .entries()",
                code: `const product = {
  name: "Apple",
  price: 120,
  category: "fruit",
  inStock: true,
};

// Object.keys() — get all property names
Object.keys(product);
// ["name", "price", "category", "inStock"]

// Object.values() — get all values
Object.values(product);
// ["Apple", 120, "fruit", true]

// Object.entries() — get [key, value] pairs
Object.entries(product);
// [["name","Apple"], ["price",120], ["category","fruit"], ...]

// Fruit Shop: render product details dynamically
Object.entries(product).map(([key, value]) => (
  <div key={key}>
    <strong>{key}:</strong> {String(value)}
  </div>
))`,
                explanation: "These three methods extract different parts of an object. entries() is most versatile — gives both key and value.",
            },
            {
                heading: "Object.assign() and Spread",
                code: `// Object.assign() — merge objects (older way)
const defaults = { inStock: true, rating: 0 };
const newProduct = Object.assign({}, defaults, { name: "Mango", price: 80 });

// Modern: spread (same result, cleaner)
const newProduct2 = { ...defaults, name: "Mango", price: 80 };

// Fruit Shop product update:
const updatedProduct = Object.assign({}, existingProduct, req.body);
await Product.findByIdAndUpdate(id, updatedProduct);`,
            },
            {
                heading: "Object.freeze() — Immutable Constants",
                code: `// Object.freeze() — prevent modification
const CONFIG = Object.freeze({
  TAX_RATE: 0.18,
  MAX_CART_ITEMS: 20,
  FREE_DELIVERY_THRESHOLD: 500,
  CURRENCY: "INR",
});

CONFIG.TAX_RATE = 0.20; // Silently fails! (or error in strict mode)
console.log(CONFIG.TAX_RATE); // 0.18 — unchanged

// Fruit Shop usage
const ORDER_STATUS = Object.freeze({
  PENDING: "pending",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
});`,
            },
        ],
        keyTakeaway: "Object.keys/values/entries for inspection. Object.assign/spread for merging. Object.freeze for constants.",
        interviewTip: "Say: 'I use Object.entries() to iterate object properties, spread to merge objects in state updates, and Object.freeze() for constants like order status values in my Fruit Shop.'",
    },
    {
        id: "top-this",
        number: 13,
        title: "this keyword",
        category: "JavaScript",
        difficulty: "Hard",
        bestAnswer:
            "this refers to the object that is calling the function. Its value is NOT fixed — it depends on HOW the function is called, not where it is written. Arrow functions are the exception: they don't have their own this — they inherit it from the surrounding scope (lexical this).",
        realWorldContext:
            "In my Fruit Shop Express backend, this in route handler functions refers to the global object — so I use arrow functions or explicit binding. In mongoose model methods, this refers to the document instance. Understanding this was crucial when implementing custom schema methods.",
        sections: [
            {
                heading: "4 Rules of 'this'",
                code: `// Rule 1: Global context — this = window (browser) / global (Node)
console.log(this); // Window or {}

// Rule 2: Object method — this = the object
const cart = {
  items: ["Apple", "Mango"],
  showItems() {
    console.log(this.items); // ["Apple", "Mango"] ✅
  }
};
cart.showItems();

// Rule 3: Regular function inside method — this = undefined/global
const order = {
  total: 500,
  printDetails() {
    function inner() {
      console.log(this.total); // undefined ❌ (lost context)
    }
    inner();
  }
};

// Rule 4: Arrow function — inherits this from parent
const order2 = {
  total: 500,
  printDetails() {
    const inner = () => {
      console.log(this.total); // 500 ✅ (lexical this)
    };
    inner();
  }
};`,
                explanation: "this changes based on HOW a function is called. Arrow functions fix the problem by using the parent's this.",
            },
            {
                heading: "call(), apply(), bind()",
                code: `function greetCustomer(greeting, punctuation) {
  console.log(\`\${greeting}, \${this.name}\${punctuation}\`);
}

const customer = { name: "Rajeev" };

// call() — invoke immediately, args comma-separated
greetCustomer.call(customer, "Hello", "!"); // "Hello, Rajeev!"

// apply() — invoke immediately, args as array
greetCustomer.apply(customer, ["Hi", "?"]); // "Hi, Rajeev?"

// bind() — returns NEW function with 'this' fixed
const boundGreet = greetCustomer.bind(customer);
boundGreet("Welcome", "."); // "Welcome, Rajeev."

// Fruit Shop — mongoose method example
productSchema.methods.applyDiscount = function(percent) {
  // 'this' = the product document
  return this.price - (this.price * percent / 100);
};`,
            },
        ],
        keyTakeaway: "this = object calling the function. Arrow functions use parent's this (lexical). call/apply/bind explicitly set this.",
        interviewTip: "Say: 'this depends on the call context. Arrow functions fix this binding by inheriting from parent scope — that's why I use arrow functions in React event handlers and setTimeout callbacks.'",
    },
    {
        id: "top-null-undefined",
        number: 14,
        title: "null vs undefined",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "undefined means a variable has been declared but not assigned a value — JavaScript sets it automatically. null means an intentional absence of value — the developer explicitly sets it to indicate 'no value here'. Both are falsy but they are different types: typeof undefined is 'undefined', typeof null is 'object' (a known JS bug).",
        realWorldContext:
            "In my Fruit Shop: user state is null when not logged in (I set it intentionally). A product's discount field is undefined when the product doesn't have that property. This distinction helps me write correct conditions: if (user === null) means user is logged out, while if (product.discount === undefined) means no discount field exists.",
        sections: [
            {
                heading: "Key Differences",
                code: `// undefined — JS sets this automatically
let productName;
console.log(productName); // undefined (not assigned)

function getPrice(id) {
  // no return statement
}
console.log(getPrice(1)); // undefined

const product = { name: "Apple" };
console.log(product.price); // undefined (property doesn't exist)

// null — Developer sets this intentionally
let user = null; // explicitly saying "no user yet"
let cart = null; // explicitly saying "cart is empty/not loaded"

// Types
console.log(typeof undefined); // "undefined"
console.log(typeof null);      // "object" ← famous JS bug!

// Equality
console.log(null == undefined);  // true (loose equality)
console.log(null === undefined); // false (strict equality)`,
            },
            {
                heading: "Fruit Shop — Real Usage",
                code: `// null = intentional "no value"
const [user, setUser] = useState(null); // not logged in
const [selectedProduct, setSelectedProduct] = useState(null); // none selected

// Check for both null and undefined
if (user == null) {
  // handles BOTH null and undefined
  return <LoginPage />;
}

// Nullish coalescing — handle null/undefined
const displayName = user?.name ?? "Guest"; // if null/undefined → "Guest"
const cartCount = user?.cart?.length ?? 0; // if null/undefined → 0

// Optional chaining + nullish coalescing (powerful combo)
const price = product?.discountedPrice ?? product?.price ?? 0;

// Type checking
if (user === null) console.log("Logged out");      // intentional null
if (user === undefined) console.log("Not checked yet"); // never set`,
            },
        ],
        keyTakeaway: "undefined = JS auto-sets (unassigned). null = developer sets intentionally. Use ?? (nullish coalescing) to handle both.",
        interviewTip: "Say: 'undefined means never assigned, null means intentionally empty. In my Fruit Shop, I set user = null initially to mean logged out. I use user == null to check for both.'",
    },
];
