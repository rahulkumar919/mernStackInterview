export interface IQ {
  id: string;
  q: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  answer: string;
  points: string[];
  code?: string;
  flow?: string[];
  tip?: string;
}

export const jsQuestions: IQ[] = [
  {
    id: "js-sync-1",
    q: "What is Synchronous and Asynchronous JavaScript?",
    category: "Async",
    difficulty: "Medium",
    answer: "JavaScript is a single-threaded language — it executes one task at a time. Synchronous means code runs line by line and blocks execution until each operation completes. Asynchronous means some operations (like API calls, timers) run in the background and don't block the next line.",
    points: [
      "JS is single-threaded — one task at a time on the Call Stack",
      "Synchronous: line-by-line, each line waits for previous to finish",
      "Asynchronous: long tasks run in background (Web APIs), callback runs later",
      "Without async, a slow API call would freeze the entire page",
    ],
    code: `// Synchronous - blocks execution
console.log("1");
const data = getData(); // blocks here until done
console.log("2");       // waits for above

// Asynchronous - non-blocking
console.log("1");
fetch('/api/data')      // runs in background
  .then(res => console.log("3 - API done"));
console.log("2");       // runs immediately, doesn't wait

// Output: 1 → 2 → 3 - API done`,
    flow: [
      "Code starts → Call Stack executes sync code",
      "Async operation (fetch, setTimeout) → handed to Web APIs",
      "Web API runs in background → JS continues next line",
      "Web API done → callback pushed to Task Queue",
      "Call Stack empty → Event Loop picks callback → runs it",
    ],
    tip: "Say: JS is single-threaded so async lets us do background tasks (API calls) without freezing the UI.",
  },
  {
    id: "js-callback-1",
    q: "What is a Callback? What is Callback Hell?",
    category: "Async",
    difficulty: "Medium",
    answer: "A callback is a function passed as an argument to another function and called when that function completes. Callback Hell happens when we nest many callbacks inside each other to handle sequential async operations — making code deeply nested, hard to read and debug.",
    points: [
      "Callback = function passed to another function, called later",
      "Used for async operations: setTimeout, event handlers, API calls",
      "Callback Hell = pyramid of doom — deeply nested callbacks",
      "Problems: hard to read, hard to debug, error handling messy",
      "Solution: Promises / Async-Await",
    ],
    code: `// Callback
function fetchUser(id, callback) {
  setTimeout(() => callback({ id, name: "Rajeev" }), 1000);
}
fetchUser(1, (user) => console.log(user));

// ❌ Callback Hell (Pyramid of Doom)
login(user, (token) => {
  getProfile(token, (profile) => {
    getPosts(profile.id, (posts) => {
      getComments(posts[0].id, (comments) => {
        console.log(comments); // deeply nested!
      });
    });
  });
});

// ✅ Fixed with Async/Await (clean, flat)
const token = await login(user);
const profile = await getProfile(token);
const posts = await getPosts(profile.id);
const comments = await getComments(posts[0].id);`,
    flow: [
      "Callback: pass function → called when task completes",
      "Nesting callbacks → Callback Hell → pyramid shape",
      "Fix: Promises → .then().then() chains",
      "Better fix: Async/Await → looks like sync code",
    ],
    tip: "From your notes: Callback Hell = hard to read, debug, maintain. Fix = Promises/Async-Await.",
  },
  {
    id: "js-promise-1",
    q: "What is a Promise? What are its states?",
    category: "Async",
    difficulty: "Medium",
    answer: "A Promise is an object that represents the future result of an async operation. It has 3 states: Pending (operation running), Fulfilled (success with value), Rejected (failed with error). We use .then() for success, .catch() for error, .finally() runs always.",
    points: [
      "Promise = object representing future value",
      "3 states: Pending → Fulfilled OR Rejected",
      "Once settled (fulfilled/rejected) it cannot change state",
      ".then() handles success, .catch() handles error",
      ".finally() always runs (like cleanup)",
    ],
    code: `// Creating a Promise
const fetchData = new Promise((resolve, reject) => {
  const data = getData();
  if (data) resolve(data);    // fulfilled
  else reject("Error!");      // rejected
});

// Using a Promise
fetchData
  .then(data => console.log("Success:", data))
  .catch(err => console.log("Error:", err))
  .finally(() => setLoading(false)); // always runs

// Promise.all - run multiple in parallel
const [user, products] = await Promise.all([
  fetchUser(id),
  fetchProducts(),
]);

// Promise.allSettled - run all, don't stop on error
const results = await Promise.allSettled([p1, p2, p3]);`,
    flow: [
      "new Promise() created → state: PENDING",
      "resolve(value) called → state: FULFILLED → .then() runs",
      "reject(error) called → state: REJECTED → .catch() runs",
      ".finally() runs regardless of success/failure",
    ],
    tip: "Key: Promise solves Callback Hell by chaining .then(). Async/Await is syntactic sugar over Promises.",
  },
  {
    id: "js-async-1",
    q: "What is Async/Await?",
    category: "Async",
    difficulty: "Medium",
    answer: "Async/Await is the best way to write asynchronous code in JavaScript. async keyword makes a function return a Promise. await pauses the function until the Promise resolves — making async code look and feel like synchronous code. Always wrap in try-catch for error handling.",
    points: [
      "async function always returns a Promise",
      "await pauses execution until Promise resolves",
      "Makes async code readable — no .then() chains",
      "Must use try-catch for error handling",
      "From your notes: this is the BEST way to handle async",
    ],
    code: `// ❌ Promise chains (harder to read)
fetchUser(id)
  .then(user => fetchPosts(user.id))
  .then(posts => console.log(posts))
  .catch(err => console.error(err));

// ✅ Async/Await (clean, readable)
async function getUserPosts(id) {
  try {
    const user = await fetchUser(id);   // waits here
    const posts = await fetchPosts(user.id); // waits here
    console.log(posts);
    return posts;
  } catch (error) {
    console.error("Failed:", error.message);
  } finally {
    setLoading(false); // always runs
  }
}

// Parallel (faster)
const [user, posts] = await Promise.all([
  fetchUser(id),   // both run at same time
  fetchPosts(id),
]);`,
    flow: [
      "async function called → returns Promise automatically",
      "await expression → pauses, waits for Promise to resolve",
      "Promise resolves → code continues from next line",
      "Error → jumps to catch block",
      "finally → always runs (loading state, cleanup)",
    ],
    tip: "From your notes: Async/Await (Best) = make all operations with try and catch. Always use for API calls in React.",
  },
  {
    id: "js-eventloop-1",
    q: "What is the Event Loop?",
    category: "Runtime",
    difficulty: "Hard",
    answer: "Event Loop is what makes JavaScript asynchronous despite being single-threaded. It continuously checks: is the Call Stack empty? If yes, move tasks from the queues. Microtask Queue (Promises) is checked BEFORE Macrotask Queue (setTimeout). This explains output order.",
    points: [
      "Call Stack: where sync code executes (LIFO)",
      "Web APIs: browser handles async tasks (fetch, setTimeout)",
      "Microtask Queue: Promise callbacks — checked FIRST",
      "Macrotask Queue: setTimeout, setInterval — checked AFTER",
      "Event Loop: keeps checking if Call Stack is empty, then processes queues",
    ],
    code: `console.log("1");            // sync → runs first

setTimeout(() => {
  console.log("2");          // macrotask → runs last
}, 0);

Promise.resolve().then(() => {
  console.log("3");          // microtask → runs before setTimeout
});

console.log("4");            // sync → runs second

// Output: 1 → 4 → 3 → 2
// Why? Sync first, then microtasks, then macrotasks`,
    flow: [
      "Sync code runs on Call Stack",
      "Async ops (fetch, setTimeout) → sent to Web APIs",
      "Web API completes → callback to Macrotask/Microtask Queue",
      "Call Stack empty → Event Loop checks Microtask Queue FIRST",
      "Microtask Queue empty → Event Loop picks from Macrotask Queue",
    ],
    tip: "Order: Sync → Microtasks (Promises) → Macrotasks (setTimeout). Microtasks ALWAYS run before setTimeout even with 0ms delay.",
  },
  {
    id: "js-closure-1",
    q: "What is a Closure?",
    category: "Functions",
    difficulty: "Medium",
    answer: "A closure is when an inner function remembers and can access variables from its outer function even after the outer function has finished executing. The inner function carries a 'backpack' of the outer scope.",
    points: [
      "Inner function retains access to outer function's variables",
      "Works even after outer function has returned",
      "Used for: data privacy, factory functions, debounce, memoization",
      "Every function in JS is a closure (has access to outer scope)",
    ],
    code: `function createCounter() {
  let count = 0;  // private variable

  return {
    increment() { count++; },
    decrement() { count--; },
    getCount() { return count; }
  };
  // count is enclosed - not accessible from outside
}

const counter = createCounter();
counter.increment();
counter.increment();
console.log(counter.getCount()); // 2
console.log(count); // ❌ ReferenceError - count is private!

// Real use: debounce
function debounce(fn, delay) {
  let timer;  // remembered via closure
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}`,
    flow: [
      "outer() runs → creates variable x",
      "inner() defined → gets reference to outer scope",
      "outer() returns inner function",
      "outer() is done — but x is still in memory!",
      "inner() called later → still reads x ✅",
    ],
    tip: "Simple answer: A closure is an inner function that remembers outer function variables even after outer function is done.",
  },
  {
    id: "js-hoisting-1",
    q: "What is Hoisting?",
    category: "Variables",
    difficulty: "Medium",
    answer: "Hoisting is JavaScript's behavior of moving declarations to the top of their scope before code runs. var is hoisted with value undefined. Function declarations are fully hoisted. let and const are hoisted but sit in the Temporal Dead Zone (TDZ) until their line — accessing them before throws ReferenceError.",
    points: [
      "var: hoisted + initialized as undefined",
      "let/const: hoisted but in TDZ — ReferenceError if accessed early",
      "Function declaration: fully hoisted (name + body)",
      "Function expression (var greet = function(){}): only var hoisted, not function",
    ],
    code: `// var - hoisted as undefined
console.log(name); // undefined (no error)
var name = "Rajeev";

// let/const - TDZ error
console.log(age); // ❌ ReferenceError
let age = 25;

// Function declaration - fully hoisted ✅
greet(); // works!
function greet() { console.log("Hello"); }

// Function expression - only var hoisted
sayHi(); // ❌ TypeError: sayHi is not a function
var sayHi = function() { console.log("Hi"); };`,
    flow: [
      "JS scans scope → CREATION PHASE",
      "var declarations → moved to top, set to undefined",
      "let/const → moved to top, put in TDZ (exist but not accessible)",
      "Function declarations → full body moved to top",
      "EXECUTION PHASE → code runs line by line",
    ],
    tip: "Practical tip: Always declare variables at top. Use const/let, never var. Function declarations can be called before definition.",
  },
  {
    id: "js-scope-1",
    q: "What is Scope? Types of Scope?",
    category: "Variables",
    difficulty: "Easy",
    answer: "Scope determines where a variable is accessible. JavaScript has 4 types: Global scope (accessible everywhere), Function scope (inside a function), Block scope (inside {} with let/const), and Module scope (inside a module file).",
    points: [
      "Global: declared outside any function — accessible everywhere",
      "Function: var inside a function — only accessible inside",
      "Block: let/const inside {} — only accessible in that block",
      "Scope chain: looks up from inner to outer until found",
    ],
    code: `let globalVar = "global"; // Global scope

function myFunc() {
  let funcVar = "function"; // Function scope
  
  if (true) {
    let blockVar = "block"; // Block scope
    var funcScoped = "func"; // Function scope (not block!)
    console.log(blockVar); // ✅ accessible here
  }
  
  console.log(funcVar);    // ✅ accessible
  // console.log(blockVar); // ❌ ReferenceError
  console.log(funcScoped); // ✅ var is function scoped
}

// Scope chain: inner → outer → global
function outer() {
  let x = 10;
  function inner() {
    console.log(x); // ✅ found in outer scope
  }
  inner();
}`,
    tip: "Scope chain always goes inward to outward — inner can access outer, but not the other way.",
  },
  {
    id: "js-this-1",
    q: "What is the 'this' keyword in JavaScript?",
    category: "Functions",
    difficulty: "Hard",
    answer: "this refers to the object that is currently calling the function. Its value depends on HOW the function is called — not where it's defined. Arrow functions don't have their own this — they inherit from parent scope.",
    points: [
      "In global scope: this = window (browser)",
      "In object method: this = the object",
      "In regular function (strict mode): this = undefined",
      "Arrow function: this = parent/outer this (lexical)",
      "call/apply/bind: manually set this",
    ],
    code: `// Object method: this = the object
const user = {
  name: "Rajeev",
  greet() {
    console.log("Hi, " + this.name); // this = user
  }
};
user.greet(); // "Hi, Rajeev"

// Arrow function: this = parent scope
const timer = {
  message: "Hello",
  start() {
    setTimeout(() => {
      console.log(this.message); // ✅ this = timer object
    }, 1000);
  }
};

// call / apply / bind
function introduce(city) {
  console.log(this.name + " from " + city);
}
introduce.call({ name: "Rajeev" }, "Delhi");   // immediate
introduce.apply({ name: "Rajeev" }, ["Delhi"]); // immediate, array args
const bound = introduce.bind({ name: "Rajeev" }); // returns new fn
bound("Delhi");`,
    tip: "Arrow functions fix the 'this' problem in callbacks. In React, class method handlers need .bind(this) or arrow functions.",
  },
];

export const jsMoreQuestions: IQ[] = [
  {
    id: "js-map-filter-reduce",
    q: "What is the difference between map(), filter(), and reduce()?",
    category: "Array Methods",
    difficulty: "Easy",
    answer: "map() transforms each element and returns a new array of same length. filter() returns a new array with only elements that pass a condition. reduce() reduces the array to a single value by accumulating results.",
    points: [
      "map(): transforms each item → new array (same length)",
      "filter(): keeps items that pass condition → new array (shorter/same)",
      "reduce(): accumulates values → single output (number, object, string)",
      "All three are pure — original array is NOT changed",
    ],
    code: `const products = [
  { name: 'Apple', price: 120, inStock: true },
  { name: 'Mango', price: 80, inStock: false },
  { name: 'Banana', price: 40, inStock: true },
];

// map() - transform each item
const names = products.map(p => p.name);
// ['Apple', 'Mango', 'Banana']

const withTax = products.map(p => ({
  ...p,
  priceWithTax: p.price * 1.18
}));

// filter() - keep matching items
const inStock = products.filter(p => p.inStock);
// [{ name: 'Apple'... }, { name: 'Banana'... }]

const affordable = products.filter(p => p.price < 100);

// reduce() - accumulate to single value
const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
// 240

// Chaining: filter then map
const inStockNames = products
  .filter(p => p.inStock)
  .map(p => p.name);
// ['Apple', 'Banana']`,
    tip: "map = transform. filter = select. reduce = accumulate. These three cover 90% of array operations.",
  },
  {
    id: "js-spread-rest",
    q: "What is the Spread operator and Rest parameter?",
    category: "ES6+",
    difficulty: "Easy",
    answer: "Spread operator (...) expands an array/object into individual elements. Rest parameter (...) collects multiple arguments into an array. They look the same (...) but work opposite — spread expands, rest collects.",
    points: [
      "Spread: expands iterable into individual elements",
      "Rest: collects remaining arguments into array",
      "Spread in function call, array/object literal",
      "Rest in function parameter definition",
    ],
    code: `// SPREAD - expands
const fruits = ['apple', 'mango'];
const moreFruits = [...fruits, 'banana']; // expand + add

const user = { name: 'Rajeev', age: 22 };
const updated = { ...user, city: 'Delhi' }; // clone + add

// Copy array without mutation
const copy = [...fruits];

// Pass array as arguments
Math.max(...[1, 2, 3]); // = Math.max(1, 2, 3)

// REST - collects
function sum(...numbers) {  // collects all args
  return numbers.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3, 4, 5); // 15

// Destructuring with rest
const [first, second, ...remaining] = [1, 2, 3, 4, 5];
// first=1, second=2, remaining=[3,4,5]

const { name, ...otherDetails } = user;
// name='Rajeev', otherDetails={ age: 22 }`,
    tip: "Spread = three dots that EXPAND. Rest = three dots that COLLECT. Same syntax, opposite behavior.",
  },
  {
    id: "js-destructuring",
    q: "What is Destructuring in JavaScript?",
    category: "ES6+",
    difficulty: "Easy",
    answer: "Destructuring is a way to extract values from arrays or objects into separate variables with clean syntax. It makes code shorter and more readable when accessing nested data.",
    points: [
      "Array destructuring: position-based extraction",
      "Object destructuring: key-based extraction",
      "Can set default values: { name = 'Guest' }",
      "Can rename: { name: userName }",
      "Heavily used in React props and hooks",
    ],
    code: `// Object Destructuring
const user = { name: 'Rajeev', age: 22, city: 'Delhi' };

const { name, age } = user;     // extract by key
const { name: userName } = user; // rename to userName
const { city = 'Mumbai' } = {}; // default value

// Nested destructuring
const { address: { street } } = user;

// Array Destructuring
const [first, second, , fourth] = [1, 2, 3, 4]; // skip 3rd

// In React (very common!)
const [count, setCount] = useState(0);
const { data, loading, error } = useFetch('/api/products');

// Function parameters
function ProductCard({ name, price, inStock = true }) {
  return <div>{name}: ₹{price}</div>;
}`,
    tip: "Destructuring is used everywhere in React — useState, props, API responses. Master this for interviews.",
  },
  {
    id: "js-event-bubbling",
    q: "What is Event Bubbling and Event Delegation?",
    category: "DOM",
    difficulty: "Medium",
    answer: "Event Bubbling: when you click on an element, the event travels UP from the target element to the root (document). Event Delegation: instead of adding event listeners to each child, add ONE listener to the parent and let bubbling bring events up. More efficient.",
    points: [
      "Bubbling: event goes from target → parent → grandparent → document",
      "Capturing: event goes from document → target (opposite)",
      "stopPropagation(): stops event from bubbling further",
      "Event Delegation: one listener on parent handles all children events",
      "e.target: actual element that was clicked",
    ],
    code: `// Event Bubbling
document.getElementById('child').addEventListener('click', () => {
  console.log('child clicked');
});
document.getElementById('parent').addEventListener('click', () => {
  console.log('parent also fired!'); // fires too due to bubbling
});

// Stop bubbling
element.addEventListener('click', (e) => {
  e.stopPropagation(); // stop here, don't bubble up
});

// Event Delegation (efficient)
// Instead of adding listener to each <li>:
document.querySelector('ul').addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    console.log('Clicked item:', e.target.textContent);
    // works even for dynamically added items!
  }
});`,
    flow: [
      "User clicks button inside div inside body",
      "Event fires on button (target)",
      "Event bubbles UP → div → body → document",
      "Delegation: parent catches ALL child events via bubbling",
    ],
    tip: "Event delegation is great for dynamic lists (like cart items) — you don't need to re-add listeners when items are added/removed.",
  },
  {
    id: "js-shallow-deep",
    q: "What is the difference between Shallow Copy and Deep Copy?",
    category: "Objects",
    difficulty: "Medium",
    answer: "Shallow copy copies only the first level — nested objects still share the same reference. Deep copy creates a completely independent copy of all levels. Spread operator and Object.assign() make shallow copies.",
    points: [
      "Shallow copy: first level copied, nested objects still linked",
      "Deep copy: completely independent, no shared references",
      "Spread {...obj} and Object.assign() = shallow copy",
      "JSON.parse(JSON.stringify(obj)) = deep copy (simple way)",
      "structuredClone(obj) = modern deep copy method",
    ],
    code: `// Shallow Copy (spread)
const original = { name: 'Rajeev', address: { city: 'Delhi' } };
const shallow = { ...original };

shallow.name = 'Kumar'; // ✅ doesn't affect original
shallow.address.city = 'Mumbai'; // ❌ affects original too!
// original.address.city === 'Mumbai' — shared reference!

// Deep Copy - method 1: JSON
const deep = JSON.parse(JSON.stringify(original));
deep.address.city = 'Mumbai'; // ✅ original not affected
// Limitation: doesn't handle Date, functions, undefined

// Deep Copy - method 2: structuredClone (modern)
const deep2 = structuredClone(original); // ✅ best way
deep2.address.city = 'Bangalore'; // original not affected

// In React: always use shallow copy for state updates
const [user, setUser] = useState({ name: 'Rajeev', age: 22 });
setUser(prev => ({ ...prev, name: 'Kumar' })); // shallow ✅`,
    tip: "For state updates in React, shallow copy with spread is enough. For deeply nested state, use structuredClone or immer library.",
  },
];
