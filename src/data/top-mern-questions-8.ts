import type { TopQuestion } from "./top-mern-questions";

export const topMernQuestions8: TopQuestion[] = [
    {
        id: "top-reverse-string",
        number: 37,
        title: "Reverse a String (Coding)",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "To reverse a string in JavaScript, the cleanest approach is to split it into an array of characters, reverse the array, then join it back. This demonstrates knowledge of split(), reverse(), and join() array methods.",
        realWorldContext:
            "In my Fruit Shop, I use string reversal logic when implementing a palindrome check for product codes and coupon codes. Understanding string manipulation is foundational for any coding interview.",
        sections: [
            {
                heading: "Multiple Approaches",
                code: `const str = "Apple";

// Method 1: split + reverse + join (most readable)
const reversed = str.split("").reverse().join("");
// "elppa"

// Method 2: for loop (manual)
function reverseStr(s) {
  let result = "";
  for (let i = s.length - 1; i >= 0; i--) {
    result += s[i];
  }
  return result;
}

// Method 3: reduce
const reversed3 = str.split("").reduce((acc, char) => char + acc, "");

// Method 4: spread + reverse + join
const reversed4 = [...str].reverse().join("");

// Method 5: recursion
function reverseRecursive(s) {
  if (s.length <= 1) return s;
  return reverseRecursive(s.slice(1)) + s[0];
}

// Fruit Shop use case: reverse product codes
const productCode = "APPLE2024";
const reversed5 = [...productCode].reverse().join(""); // "4202ELPPA"`,
                explanation: "split('') converts string to array of chars. reverse() reverses array in-place. join('') converts back to string.",
            },
        ],
        keyTakeaway: "str.split('').reverse().join('') — cleanest one-liner. Always explain WHY each step: split=array, reverse=flip, join=string back.",
        interviewTip: "Say the approach first: 'Split into array, reverse the array, join back to string.' Then write the code. Mention you could also use a for loop or spread operator.",
    },
    {
        id: "top-palindrome",
        number: 38,
        title: "Check Palindrome (Coding)",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "A palindrome reads the same forward and backward. The simplest check: reverse the string and compare it with the original. For a cleaner approach, compare characters from both ends towards the middle — this is more efficient as it stops early.",
        realWorldContext:
            "In my Fruit Shop, I validate coupon codes that must be palindromes (a security feature where codes are harder to guess randomly). Understanding this also helps with solving array and linked list problems in coding rounds.",
        sections: [
            {
                heading: "Palindrome Check — Multiple Ways",
                code: `// Method 1: reverse and compare (simplest)
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

isPalindrome("racecar");        // true
isPalindrome("Apple");          // false
isPalindrome("A man a plan a canal Panama"); // true (ignore spaces/case)

// Method 2: two-pointer (more efficient — stops early)
function isPalindromeTwoPointer(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0;
  let right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false; // mismatch found
    left++;
    right--;
  }
  return true; // all characters matched
}

// Method 3: one-liner
const isPalin = s => s === s.split("").reverse().join("");

// Fruit Shop coupon validation
function validateCouponCode(code) {
  if (!isPalindrome(code)) {
    return { valid: false, message: "Coupon code must be a palindrome" };
  }
  return { valid: true, discount: 20 };
}`,
                explanation: "Two-pointer is O(n/2) — more efficient. Clean input first (lowercase, remove spaces/punctuation) before comparing.",
            },
        ],
        keyTakeaway: "Palindrome = same forwards and backwards. Quick: reverse and compare. Efficient: two-pointer from both ends. Always clean input first (lowercase, remove spaces).",
        interviewTip: "Start with the simple approach (reverse + compare), then mention the two-pointer optimization. Always handle edge cases: lowercase, spaces, special characters.",
    },
    {
        id: "top-remove-duplicates",
        number: 39,
        title: "Remove Duplicates from Array (Coding)",
        category: "JavaScript",
        difficulty: "Easy",
        bestAnswer:
            "The cleanest way to remove duplicates from an array is using a Set — Sets automatically store only unique values. Spread the Set back to an array. For arrays of objects, use filter with findIndex to keep only the first occurrence of each unique property.",
        realWorldContext:
            "In my Fruit Shop, I remove duplicate products that might appear in search results, and remove duplicate category tags. For cart items, I use this to ensure the same product isn't added twice — instead, I increase quantity.",
        sections: [
            {
                heading: "Remove Duplicates — Primitives",
                code: `// Primitive values (numbers, strings)
const prices = [120, 80, 120, 40, 80, 200, 40];

// Method 1: Set (cleanest and fastest)
const unique = [...new Set(prices)];
// [120, 80, 40, 200]

// Method 2: filter + indexOf
const unique2 = prices.filter((value, index) =>
  prices.indexOf(value) === index // keep only first occurrence
);

// Method 3: reduce
const unique3 = prices.reduce((acc, val) => {
  return acc.includes(val) ? acc : [...acc, val];
}, []);

// Strings
const categories = ["fruit", "vegetable", "fruit", "dairy", "vegetable"];
const uniqueCategories = [...new Set(categories)];
// ["fruit", "vegetable", "dairy"]`,
                explanation: "Set is the most efficient — O(n) time complexity. Automatically handles duplicates during insertion.",
            },
            {
                heading: "Remove Duplicates — Objects (Fruit Shop)",
                code: `// Objects: can't use Set directly (different references)
const products = [
  { _id: "1", name: "Apple",  price: 120 },
  { _id: "2", name: "Mango",  price: 80  },
  { _id: "1", name: "Apple",  price: 120 }, // duplicate!
  { _id: "3", name: "Banana", price: 40  },
];

// Method 1: filter + findIndex (keep first occurrence of each _id)
const unique = products.filter((product, index) =>
  products.findIndex(p => p._id === product._id) === index
);
// Removes the duplicate Apple entry

// Method 2: Map (most efficient for objects)
const uniqueByMap = [
  ...new Map(products.map(p => [p._id, p])).values()
];

// Method 3: reduce
const uniqueByReduce = products.reduce((acc, product) => {
  const exists = acc.find(p => p._id === product._id);
  return exists ? acc : [...acc, product];
}, []);

// Fruit Shop: ensure no duplicate items in search results
const deduplicatedResults = [...new Map(
  searchResults.map(item => [item._id, item])
).values()];`,
            },
        ],
        keyTakeaway: "[...new Set(arr)] for primitives. For objects: filter+findIndex OR new Map with id as key. Set is O(n), filter+indexOf is O(n²).",
        interviewTip: "Say: 'For primitives I use Set — O(n) and clean. For objects I use Map with the unique ID as key, then spread .values() — most efficient approach.'",
    },
    {
        id: "top-flatten-array",
        number: 40,
        title: "Flatten a Nested Array (Coding)",
        category: "JavaScript",
        difficulty: "Medium",
        bestAnswer:
            "Flattening a nested array means converting a multi-dimensional array into a single-level array. Modern JavaScript provides Array.flat(depth) — flat(Infinity) flattens all levels. For custom implementations: use reduce with recursion, or a stack-based iterative approach.",
        realWorldContext:
            "In my Fruit Shop, product categories can be nested — Fruits > Tropical > Mango, Apple > Red Apple, Green Apple. When building the category dropdown, I flatten the nested structure to display all options in a single list.",
        sections: [
            {
                heading: "Flatten Array — All Approaches",
                code: `const nested = [1, [2, 3], [4, [5, [6]]], 7];

// Method 1: flat() — Modern (ES2019)
nested.flat();          // [1, 2, 3, 4, [5, [6]], 7] — 1 level
nested.flat(2);         // [1, 2, 3, 4, 5, [6], 7]   — 2 levels
nested.flat(Infinity);  // [1, 2, 3, 4, 5, 6, 7]      — all levels

// Method 2: flatMap() — map + flat(1) in one step
const doubled = nested.flat(Infinity).map(x => x * 2);
// [2, 4, 6, 8, 10, 12, 14]

// Method 3: reduce + recursion (interview favorite)
function flatten(arr) {
  return arr.reduce((acc, item) => {
    return Array.isArray(item)
      ? [...acc, ...flatten(item)] // recurse if nested
      : [...acc, item];            // add directly if not array
  }, []);
}
flatten(nested); // [1, 2, 3, 4, 5, 6, 7]

// Fruit Shop: flatten category tree
const categoryTree = [
  { name: "Fruits", subcategories: [
    { name: "Tropical", items: ["Mango", "Papaya", "Pineapple"] },
    { name: "Berries",  items: ["Strawberry", "Blueberry"] },
  ]},
  { name: "Vegetables", subcategories: [
    { name: "Leafy", items: ["Spinach", "Lettuce"] },
  ]},
];

const allItems = categoryTree
  .flatMap(cat => cat.subcategories)
  .flatMap(sub => sub.items);
// ["Mango", "Papaya", "Pineapple", "Strawberry", "Blueberry", "Spinach", "Lettuce"]`,
            },
        ],
        keyTakeaway: "flat(Infinity) for all levels. reduce+recursion for custom implementation. flatMap = map + flat(1). Interview: use reduce+recursion to show understanding.",
        interviewTip: "Show both: flat(Infinity) for modern JS, then reduce+recursion to demonstrate you understand the underlying concept. Mention time complexity: O(n) where n = total elements.",
    },
    {
        id: "top-implement-map",
        number: 41,
        title: "Implement map(), filter(), reduce() from Scratch",
        category: "JavaScript",
        difficulty: "Hard",
        bestAnswer:
            "Implementing built-in array methods from scratch demonstrates deep understanding of how JavaScript works under the hood. These are common polyfill interview questions. Each method is added to Array.prototype and uses a for loop internally.",
        realWorldContext:
            "Understanding how these methods work internally helps me debug issues and optimize code in my Fruit Shop. In an interview, implementing them shows mastery of prototypes, callbacks, and the this keyword.",
        sections: [
            {
                heading: "Implement map()",
                code: `// Array.prototype.myMap — polyfill of map()
Array.prototype.myMap = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (i in this) { // handle sparse arrays
      result.push(callback(this[i], i, this));
      // callback(currentValue, index, originalArray)
    }
  }

  return result; // new array of same length
};

// Test with Fruit Shop data
const products = [
  { name: "Apple", price: 120 },
  { name: "Mango", price: 80 },
];

const names = products.myMap(p => p.name);
// ["Apple", "Mango"] ✅

const withTax = products.myMap(p => ({
  ...p,
  finalPrice: p.price * 1.18
}));`,
                explanation: "map() iterates, calls callback for each element with (value, index, array), and collects results into new array.",
            },
            {
                heading: "Implement filter()",
                code: `// Array.prototype.myFilter — polyfill of filter()
Array.prototype.myFilter = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      // Only include if callback returns truthy
      if (callback(this[i], i, this)) {
        result.push(this[i]);
      }
    }
  }

  return result; // new array (same or smaller length)
};

// Test
const inStock = products.myFilter(p => p.inStock);
const affordable = products.myFilter(p => p.price < 100);`,
                explanation: "filter() iterates and includes element only if callback returns true. Returns new array that's same length or shorter.",
            },
            {
                heading: "Implement reduce()",
                code: `// Array.prototype.myReduce — polyfill of reduce()
Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator;
  let startIndex;

  if (arguments.length >= 2) {
    // Initial value provided
    accumulator = initialValue;
    startIndex = 0;
  } else {
    // No initial value — use first element
    if (this.length === 0) throw new TypeError("Reduce of empty array with no initial value");
    accumulator = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
      // callback(accumulator, currentValue, index, array)
    }
  }

  return accumulator; // single accumulated value
};

// Test with Fruit Shop cart
const cartItems = [
  { name: "Apple", price: 120, qty: 2 },
  { name: "Mango", price: 80, qty: 1 },
];

const total = cartItems.myReduce((sum, item) => sum + item.price * item.qty, 0);
// 320 ✅`,
            },
        ],
        keyTakeaway: "All three use for loops internally. map=transform+collect. filter=condition+collect. reduce=accumulate+single output. Use 'this' to reference the array. Add to Array.prototype for polyfill.",
        interviewTip: "Explain each parameter of the callback: (currentValue, index, originalArray) for map/filter, (accumulator, currentValue, index, array) for reduce. Show you understand 'this' refers to the array.",
    },
];
