export interface Question {
  id: string;
  question: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  tags: string[];
  beginnerAnswer: string;
  professionalAnswer: string;
  realProjectAnswer?: string;
  codeExample?: string;
  followUpQuestions?: string[];
  commonMistakes?: string[];
}

export const javascriptQuestions: Question[] = [
  {
    id: "js-1",
    question: "What is the difference between var, let, and const?",
    difficulty: "Easy",
    category: "Variables",
    tags: ["variables", "scope", "hoisting"],
    beginnerAnswer:
      "var is function-scoped and gets hoisted. let and const are block-scoped and don't get hoisted in the same way. const can't be reassigned after declaration.",
    professionalAnswer:
      "var has function scope, is hoisted to the top of its function with value undefined, and allows re-declaration. let and const have block scope, are in the 'temporal dead zone' until their declaration is reached (causing ReferenceError if accessed before), and don't allow re-declaration in the same scope. const also requires initialization at declaration and prevents reassignment of the binding (though object properties can still be mutated).",
    realProjectAnswer:
      "In production code, I always prefer const by default for variables that shouldn't be reassigned, which communicates intent clearly. I use let only when I need to reassign a variable, like loop counters or values that change based on conditions. I never use var in modern code because its function scoping and hoisting behavior leads to subtle bugs, especially in loops with async operations.",
    codeExample: `// var - function scoped, hoisted
function exampleVar() {
  console.log(x); // undefined (hoisted)
  var x = 10;
  if (true) {
    var x = 20; // same variable!
    console.log(x); // 20
  }
  console.log(x); // 20 (modified in block)
}

// let - block scoped
function exampleLet() {
  // console.log(y); // ReferenceError: temporal dead zone
  let y = 10;
  if (true) {
    let y = 20; // different variable
    console.log(y); // 20
  }
  console.log(y); // 10 (original unchanged)
}

// const - block scoped, can't reassign
const PI = 3.14159;
// PI = 3; // TypeError: Assignment to constant variable

// But object properties CAN be mutated
const user = { name: "John" };
user.name = "Jane"; // ✅ allowed
// user = {}; // ❌ TypeError`,
    followUpQuestions: [
      "What is the temporal dead zone?",
      "Can you reassign object properties declared with const?",
      "Why should we prefer const over let?",
    ],
    commonMistakes: [
      "Thinking const makes objects immutable — it only prevents reassignment of the binding",
      "Using var inside loops with async operations (classic closure bug)",
      "Not understanding the temporal dead zone with let/const",
    ],
  },
  {
    id: "js-2",
    question: "Explain closures in JavaScript with a real example.",
    difficulty: "Medium",
    category: "Closures",
    tags: ["closures", "scope", "functions"],
    beginnerAnswer:
      "A closure is when a function remembers the variables from its outer scope even after the outer function has finished executing.",
    professionalAnswer:
      "A closure is created when a function is defined inside another function and retains access to the outer function's lexical scope, even after the outer function returns. This is possible because JavaScript functions carry a reference to their scope chain. Closures enable data encapsulation, factory functions, and module patterns.",
    realProjectAnswer:
      "I use closures extensively in React for things like event handlers that need access to state. For example, when creating a debounce utility, the timer variable is maintained in a closure. I also use closures for the module pattern to create private state — it's the foundation of many design patterns I use daily.",
    codeExample: `// Basic closure
function createCounter() {
  let count = 0; // private variable
  
  return {
    increment() { count++; },
    decrement() { count--; },
    getCount() { return count; }
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
console.log(counter.getCount()); // 2
// count is not accessible from outside!

// Closure in loops (classic gotcha)
// ❌ Bug - all share same i
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // 3 3 3
}

// ✅ Fix with let (block scope)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // 0 1 2
}

// Real-world: Debounce using closure
function debounce(fn, delay) {
  let timer; // closed over by returned function
  
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const handleSearch = debounce((query) => {
  console.log("Searching:", query);
}, 300);`,
    followUpQuestions: [
      "What is the difference between closure and scope?",
      "How do closures cause memory leaks?",
      "How would you implement a memoization function using closures?",
    ],
    commonMistakes: [
      "Confusing closures with just inner functions",
      "Creating memory leaks by holding references to large objects in closures",
      "The classic loop + setTimeout bug with var",
    ],
  },
  {
    id: "js-3",
    question: "How does the JavaScript Event Loop work?",
    difficulty: "Hard",
    category: "Event Loop",
    tags: ["event loop", "async", "call stack", "microtask"],
    beginnerAnswer:
      "JavaScript is single-threaded. The event loop picks up tasks from the queue and runs them when the call stack is empty.",
    professionalAnswer:
      "JavaScript has a single call stack. When async operations complete, their callbacks are placed in queues. The event loop continuously checks if the call stack is empty, then processes the microtask queue (completely draining it), then takes ONE task from the macrotask queue. Microtasks include Promise callbacks and queueMicrotask. Macrotasks include setTimeout, setInterval, I/O, and UI rendering. This ordering ensures Promises resolve before timeouts.",
    realProjectAnswer:
      "Understanding the event loop helps me write better async code. For example, I know that setState batching in React works because multiple state updates happen synchronously before the event loop gets a chance to re-render. I also use this knowledge when debugging — if the UI feels sluggish, it often means synchronous code is blocking the call stack, which I fix by deferring heavy computations using requestIdleCallback or web workers.",
    codeExample: `console.log('1'); // Sync

setTimeout(() => console.log('2'), 0); // Macrotask

Promise.resolve().then(() => console.log('3')); // Microtask

console.log('4'); // Sync

// Output: 1, 4, 3, 2
// Why? Sync first → microtasks (Promise) → macrotasks (setTimeout)

// More complex example
async function fetchData() {
  console.log('A'); // sync
  
  const result = await Promise.resolve('data'); // suspends here
  
  console.log('B', result); // resumes as microtask
}

console.log('start');
fetchData();
console.log('end');

// Output: start → A → end → B data`,
    followUpQuestions: [
      "What is the difference between microtasks and macrotasks?",
      "What happens when you have multiple await statements?",
      "How does requestAnimationFrame fit into the event loop?",
    ],
    commonMistakes: [
      "Thinking setTimeout(fn, 0) runs immediately",
      "Not knowing that Promises use microtasks which drain completely before next macrotask",
      "Blocking the event loop with heavy synchronous operations",
    ],
  },
  {
    id: "js-4",
    question: "What are Promises and how do they work?",
    difficulty: "Medium",
    category: "Async",
    tags: ["promises", "async", "callbacks"],
    beginnerAnswer:
      "A Promise is an object that represents a value that will be available in the future. It can be pending, fulfilled, or rejected.",
    professionalAnswer:
      "A Promise is an object representing the eventual completion or failure of an asynchronous operation. It has three states: pending (initial), fulfilled (resolved with a value), or rejected (failed with a reason). Promises are chainable via .then() and .catch(), support concurrent operations via Promise.all/race/allSettled/any, and are the foundation for async/await syntax.",
    realProjectAnswer:
      "I use Promises heavily for API calls, file operations, and any async work. In React, I use them in useEffect for data fetching. I prefer async/await syntax for readability, but understanding Promises underneath helps me handle complex scenarios like running multiple API calls in parallel with Promise.all, or implementing retry logic. I also use Promise.allSettled when I want all promises to settle regardless of failure.",
    codeExample: `// Creating a Promise
const fetchUser = (id) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (id > 0) {
      resolve({ id, name: 'John Doe' });
    } else {
      reject(new Error('Invalid ID'));
    }
  }, 1000);
});

// Chaining
fetchUser(1)
  .then(user => user.name.toUpperCase())
  .then(name => console.log(name)) // "JOHN DOE"
  .catch(err => console.error(err));

// Async/Await (syntactic sugar over Promises)
async function getUser(id) {
  try {
    const user = await fetchUser(id);
    return user;
  } catch (error) {
    console.error('Failed:', error.message);
  }
}

// Parallel execution
const [user, posts] = await Promise.all([
  fetchUser(1),
  fetchPosts(1)
]); // Both run simultaneously!

// Promise combinators
Promise.allSettled([p1, p2, p3]).then(results => {
  results.forEach(result => {
    if (result.status === 'fulfilled') {
      console.log('Success:', result.value);
    } else {
      console.log('Failed:', result.reason);
    }
  });
});`,
    followUpQuestions: [
      "What is the difference between Promise.all and Promise.allSettled?",
      "Can you cancel a Promise?",
      "What is Promise chaining and how does it work?",
    ],
    commonMistakes: [
      "Forgetting to return a value in .then() chains (breaks the chain)",
      "Not catching errors in async/await with try/catch",
      "Creating Promise hell (nesting promises instead of chaining)",
    ],
  },
  {
    id: "js-5",
    question: "Explain 'this' keyword in JavaScript",
    difficulty: "Hard",
    category: "this",
    tags: ["this", "context", "bind", "call", "apply"],
    beginnerAnswer:
      "'this' refers to the object that is calling the function. In a method, it refers to the object. In a regular function, it refers to the global object.",
    professionalAnswer:
      "The value of 'this' is determined by how a function is called (runtime binding), not where it's defined — except for arrow functions which lexically capture 'this' from their enclosing scope. Rules in order: 1) new binding (new keyword), 2) explicit binding (call/apply/bind), 3) implicit binding (object method), 4) default binding (global/undefined in strict mode). Arrow functions are the exception — they never have their own 'this'.",
    realProjectAnswer:
      "In React class components, I always bind event handlers in the constructor or use arrow functions to avoid 'this' being undefined. In modern code with hooks and arrow functions, 'this' issues are rare. But I still encounter it in libraries like D3.js or when using setTimeout callbacks, where I need to be explicit about binding context.",
    codeExample: `// 1. Default binding
function greet() {
  console.log(this); // window (sloppy) or undefined (strict)
}

// 2. Implicit binding
const user = {
  name: 'John',
  greet() {
    console.log(this.name); // "John"
  }
};

// 3. Explicit binding
function introduce(greeting) {
  console.log(\`\${greeting}, I'm \${this.name}\`);
}
introduce.call({ name: 'Jane' }, 'Hi'); // "Hi, I'm Jane"
introduce.apply({ name: 'Bob' }, ['Hello']); // "Hello, I'm Bob"
const boundFn = introduce.bind({ name: 'Alice' });
boundFn('Hey'); // "Hey, I'm Alice"

// 4. new binding
function Person(name) {
  this.name = name; // this = new object
}
const p = new Person('Tom'); // p.name = "Tom"

// Arrow functions - lexical this
const obj = {
  name: 'Test',
  regular() {
    setTimeout(function() {
      console.log(this.name); // undefined (lost context)
    }, 100);
    
    setTimeout(() => {
      console.log(this.name); // "Test" (lexical this)
    }, 100);
  }
};`,
    followUpQuestions: [
      "What is the difference between call, apply, and bind?",
      "Why do arrow functions not have their own 'this'?",
      "How does 'this' work in class methods?",
    ],
    commonMistakes: [
      "Losing 'this' context when passing methods as callbacks",
      "Using arrow functions as object methods (they can't have own 'this')",
      "Not understanding that 'this' is determined at call time, not definition time",
    ],
  },
  {
    id: "js-6",
    question: "What is hoisting in JavaScript?",
    difficulty: "Easy",
    category: "Hoisting",
    tags: ["hoisting", "var", "functions", "scope"],
    beginnerAnswer:
      "Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope before code executes.",
    professionalAnswer:
      "Hoisting is a JavaScript mechanism where variable and function declarations are moved to the top of their containing scope during the compilation phase. var declarations are hoisted with value undefined. Function declarations are fully hoisted (both declaration and body). let and const are hoisted but stay in the 'temporal dead zone' until their declaration line is reached. Function expressions and arrow functions assigned to variables behave like their variable declaration type.",
    realProjectAnswer:
      "I rely on function hoisting to organize code by putting utility functions at the bottom of a file and the main logic at the top for readability. I avoid var entirely to prevent confusion from partial hoisting. Understanding hoisting helps me debug subtle bugs where developers try to use a function expression before it's defined.",
    codeExample: `// var hoisting
console.log(x); // undefined (not ReferenceError)
var x = 5;
console.log(x); // 5

// Under the hood:
var x; // hoisted to top
console.log(x); // undefined
x = 5;

// Function declaration - fully hoisted
sayHello(); // "Hello!" - works!
function sayHello() {
  console.log("Hello!");
}

// Function expression - only variable hoisted
greet(); // TypeError: greet is not a function
var greet = function() {
  console.log("Hi!");
};

// let/const - temporal dead zone
console.log(y); // ReferenceError!
let y = 10;`,
    followUpQuestions: [
      "What is the temporal dead zone?",
      "Are class declarations hoisted?",
      "What is the difference between function declarations and function expressions regarding hoisting?",
    ],
    commonMistakes: [
      "Thinking let/const are not hoisted — they are, but in TDZ",
      "Using var in for loops expecting block scoping",
    ],
  },
  {
    id: "js-7",
    question: "What is the difference between == and === in JavaScript?",
    difficulty: "Easy",
    category: "Operators",
    tags: ["equality", "type coercion", "operators"],
    beginnerAnswer:
      "== compares values with type coercion (converts types before comparing). === compares both value AND type without coercion.",
    professionalAnswer:
      "== (loose equality) performs type coercion using the Abstract Equality Comparison algorithm, which has many non-intuitive results. === (strict equality) checks both value and type without coercion. In almost all cases, you should use === to avoid unpredictable coercion. Special cases: NaN !== NaN (use Number.isNaN), and null == undefined is true with ==.",
    realProjectAnswer:
      "I always use === in production code. The only times I intentionally use == is to check for null/undefined simultaneously: if (value == null) catches both null and undefined, which is occasionally convenient. In code reviews, I flag any use of == as a potential bug unless explicitly justified.",
    codeExample: `// == with type coercion
0 == '0'    // true (string converted to number)
0 == false  // true (false converted to 0)
'' == false // true
null == undefined // true
NaN == NaN  // false (NaN is never equal to anything)

// === strict equality
0 === '0'   // false (different types)
0 === false // false
null === undefined // false

// Gotchas
[] == ![]   // true (WTF?)
// [] converts to 0, ![] is false which is 0

// Best practice
const value = getUserInput();
if (value === null || value === undefined) { // explicit
  // handle null/undefined
}
// OR using == intentionally
if (value == null) { // catches both null & undefined
  // handle null/undefined
}`,
    followUpQuestions: [
      "When would you use == intentionally?",
      "Why does [] == false evaluate to true?",
      "How do you check if a value is NaN?",
    ],
    commonMistakes: [
      "Using == and getting unexpected type coercion results",
      "Trying to compare NaN with ==",
    ],
  },
  {
    id: "js-8",
    question: "Explain Prototype and Prototypal Inheritance",
    difficulty: "Hard",
    category: "Prototypes",
    tags: ["prototype", "inheritance", "OOP"],
    beginnerAnswer:
      "Every JavaScript object has a prototype — another object it inherits properties and methods from. This creates a prototype chain.",
    professionalAnswer:
      "JavaScript uses prototypal inheritance where objects inherit directly from other objects (unlike class-based inheritance). Every object has an internal [[Prototype]] link (accessible via Object.getPrototypeOf() or __proto__). When accessing a property, JS looks up the prototype chain until it finds it or reaches null. ES6 classes are syntactic sugar over this mechanism. Object.create() lets you explicitly set an object's prototype.",
    realProjectAnswer:
      "Understanding prototypes helps me write more efficient code — for example, defining methods on a constructor's prototype rather than inside the constructor means all instances share one copy of the method instead of creating new functions per instance. In React, this matters less because hooks have replaced class components, but I still use prototypal patterns in utility libraries and vanilla JS projects.",
    codeExample: `// Prototype chain
const animal = {
  breathe() { console.log("breathing"); }
};

const dog = Object.create(animal);
dog.bark = function() { console.log("woof"); };

dog.bark(); // "woof" - own method
dog.breathe(); // "breathing" - from prototype

// Constructor function
function Person(name) {
  this.name = name; // instance property
}

// Method on prototype (shared by all instances)
Person.prototype.greet = function() {
  return \`Hi, I'm \${this.name}\`;
};

const alice = new Person('Alice');
const bob = new Person('Bob');

console.log(alice.greet()); // "Hi, I'm Alice"
console.log(alice.greet === bob.greet); // true (same fn)

// ES6 Class (syntactic sugar)
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return \`\${this.name} makes a sound\`;
  }
}

class Dog extends Animal {
  speak() {
    return \`\${this.name} barks\`;
  }
}`,
    followUpQuestions: [
      "What is the difference between __proto__ and prototype?",
      "How does Object.create() differ from using new?",
      "What is the prototype of a class in ES6?",
    ],
    commonMistakes: [
      "Confusing prototype property of functions with [[Prototype]] of objects",
      "Modifying built-in prototypes like Array.prototype (prototype pollution)",
    ],
  },
  {
    id: "js-9",
    question: "What is debouncing and throttling?",
    difficulty: "Medium",
    category: "Performance",
    tags: ["debounce", "throttle", "performance", "events"],
    beginnerAnswer:
      "Debounce delays a function call until after a user stops performing an action. Throttle limits how often a function can run.",
    professionalAnswer:
      "Debounce ensures a function is called only after N milliseconds of inactivity, resetting the timer on each call — ideal for search inputs. Throttle ensures a function is called at most once per N milliseconds — ideal for scroll/resize events. Both prevent excessive function calls that could harm performance.",
    realProjectAnswer:
      "I use debounce on search inputs so API calls only happen after the user stops typing (300ms delay saves hundreds of unnecessary requests). I use throttle on scroll event handlers for infinite scroll, where checking position on every pixel scroll would be wasteful. lodash/debounce and lodash/throttle are my go-to implementations, or I write custom versions using closures.",
    codeExample: `// Debounce implementation
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// Usage: search input
const searchInput = document.getElementById('search');
const handleSearch = debounce((e) => {
  console.log('Searching:', e.target.value);
  // API call here
}, 300);
searchInput.addEventListener('input', handleSearch);

// Throttle implementation
function throttle(fn, limit) {
  let lastRun = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastRun >= limit) {
      lastRun = now;
      fn.apply(this, args);
    }
  };
}

// Usage: scroll handler
const handleScroll = throttle(() => {
  console.log('Scroll position:', window.scrollY);
}, 100); // fires at most every 100ms
window.addEventListener('scroll', handleScroll);`,
    followUpQuestions: [
      "When would you use debounce vs throttle?",
      "How would you implement a trailing edge debounce?",
      "Can you throttle an API call?",
    ],
    commonMistakes: [
      "Using debounce for scroll events (should be throttle)",
      "Creating new debounced functions on every render in React (should be in useMemo/useCallback)",
    ],
  },
  {
    id: "js-10",
    question: "What is Async/Await and how does it work?",
    difficulty: "Medium",
    category: "Async",
    tags: ["async", "await", "promises", "asynchronous"],
    beginnerAnswer:
      "Async/await is a cleaner way to write asynchronous code. It makes asynchronous code look and behave more like synchronous code.",
    professionalAnswer:
      "Async/await is syntactic sugar over Promises. An async function always returns a Promise. The await keyword pauses execution of the async function until the Promise resolves, then resumes with the resolved value. Under the hood, it uses generators. Error handling uses try/catch instead of .catch(). Multiple awaits in sequence are not optimal for independent operations — use Promise.all for parallelism.",
    realProjectAnswer:
      "In React, I use async/await in useEffect for data fetching, wrapping the async logic in an inner function since effect callbacks can't be async directly. I always wrap await calls in try/catch for error handling. For parallel operations, I use Promise.all with await instead of sequential awaits to reduce total wait time.",
    codeExample: `// Sequential vs Parallel
// ❌ Sequential - takes 2000ms total
async function sequential() {
  const user = await fetchUser(); // 1000ms
  const posts = await fetchPosts(); // 1000ms
  return { user, posts };
}

// ✅ Parallel - takes 1000ms total
async function parallel() {
  const [user, posts] = await Promise.all([
    fetchUser(), // both start simultaneously
    fetchPosts()
  ]);
  return { user, posts };
}

// Error handling
async function safeFetch(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch failed:', error);
    return null;
  }
}

// React useEffect pattern
useEffect(() => {
  async function loadData() {
    setLoading(true);
    try {
      const data = await safeFetch('/api/data');
      setData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  
  loadData();
}, []);`,
    followUpQuestions: [
      "What happens if you don't await a Promise?",
      "How do you handle multiple async operations in parallel?",
      "Why can't you use await outside an async function?",
    ],
    commonMistakes: [
      "Using sequential await for independent operations (performance issue)",
      "Not handling errors with try/catch",
      "Making useEffect callback async directly",
    ],
  },
];

export const javascriptConcepts = [
  {
    id: "variables",
    title: "Variables & Data Types",
    description: "var, let, const, primitive vs reference types",
    icon: "📦",
  },
  {
    id: "functions",
    title: "Functions",
    description: "Regular, arrow, IIFE, higher-order functions",
    icon: "⚙️",
  },
  {
    id: "scope",
    title: "Scope & Hoisting",
    description: "Lexical scope, function scope, block scope",
    icon: "🔭",
  },
  {
    id: "closures",
    title: "Closures",
    description: "Lexical environment, data encapsulation",
    icon: "🔒",
  },
  {
    id: "async",
    title: "Async JavaScript",
    description: "Callbacks, Promises, async/await",
    icon: "⚡",
  },
  {
    id: "event-loop",
    title: "Event Loop",
    description: "Call stack, task queue, microtasks",
    icon: "🔄",
  },
  {
    id: "prototype",
    title: "Prototypes & OOP",
    description: "Prototype chain, classes, inheritance",
    icon: "🧬",
  },
  {
    id: "dom",
    title: "DOM Manipulation",
    description: "Selectors, events, traversal, modification",
    icon: "🌳",
  },
];

export const javascriptFlashCards = [
  { front: "What is a closure?", back: "A function that retains access to variables from its outer (lexical) scope even after the outer function has returned.", category: "Closures" },
  { front: "What is the temporal dead zone?", back: "The period between when a let/const variable enters scope and when it's initialized. Accessing it during this time throws ReferenceError.", category: "Variables" },
  { front: "What is the difference between == and ===?", back: "== does type coercion before comparing. === checks both value AND type without coercion. Always prefer ===.", category: "Operators" },
  { front: "What is prototype chain?", back: "When a property is not found on an object, JS looks up its [[Prototype]] chain until it finds it or reaches null.", category: "Prototypes" },
  { front: "What is event bubbling?", back: "When an event fires, it propagates from the target element up through ancestors to the root. Use stopPropagation() to prevent bubbling.", category: "Events" },
  { front: "What does Array.prototype.reduce do?", back: "Reduces an array to a single value by running a callback with an accumulator. reduce((acc, curr) => acc + curr, 0) sums an array.", category: "Arrays" },
  { front: "What is the difference between null and undefined?", back: "undefined = variable declared but not assigned. null = intentional absence of value (developer assigned). typeof null === 'object' is a known bug.", category: "Types" },
  { front: "What is a pure function?", back: "A function that: 1) always returns the same output for same inputs, 2) has no side effects. Easier to test and reason about.", category: "Functions" },
];

export const jsMCQs = [
  {
    id: "mcq-1",
    question: "What is the output of: console.log(typeof null)?",
    options: ["'null'", "'undefined'", "'object'", "'boolean'"],
    correct: 2,
    explanation:
      "typeof null returns 'object' — this is a well-known bug in JavaScript that has been kept for backward compatibility.",
  },
  {
    id: "mcq-2",
    question: "Which method removes the last element from an array?",
    options: [".shift()", ".pop()", ".splice()", ".slice()"],
    correct: 1,
    explanation:
      ".pop() removes the last element and returns it. .shift() removes the first element.",
  },
  {
    id: "mcq-3",
    question: "What does the spread operator (...) do?",
    options: [
      "Creates a new array with reversed elements",
      "Expands an iterable into individual elements",
      "Merges two functions together",
      "Converts a string to an array",
    ],
    correct: 1,
    explanation:
      "The spread operator expands an iterable (array, string) into individual elements. It's used for copying arrays, merging objects, and passing array items as function arguments.",
  },
  {
    id: "mcq-4",
    question: "What is the result of: [] + []?",
    options: ["[]", "0", '""', "undefined"],
    correct: 2,
    explanation:
      "Both arrays are converted to empty strings and concatenated, resulting in an empty string ''.",
  },
  {
    id: "mcq-5",
    question: "Which Promise method resolves when ALL promises resolve?",
    options: [
      "Promise.race()",
      "Promise.any()",
      "Promise.all()",
      "Promise.allSettled()",
    ],
    correct: 2,
    explanation:
      "Promise.all() resolves when all promises resolve, or rejects as soon as one rejects. Promise.allSettled() waits for all to settle regardless.",
  },
];
