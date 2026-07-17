// Complete MERN Stack Interview Questions Database
// Based on personal notes + industry standard answers

export interface InterviewQuestion {
    id: string;
    question: string;
    category: string;
    topic: string;
    difficulty: "Easy" | "Medium" | "Hard";
    answer: string;
    keyPoints: string[];
    codeExample?: string;
    flowDiagram?: string[];
    tip?: string;
}

export const htmlInterviewQuestions: InterviewQuestion[] = [
    {
        id: "html-q1",
        question: "What is HTML?",
        category: "HTML",
        topic: "Basics",
        difficulty: "Easy",
        answer: "HTML stands for HyperText Markup Language. It is the standard language used to create the structure of web pages. HTML uses tags like <h1>, <p>, <div> to define content. It is NOT a programming language — it is a markup language. Every website you see is built on top of HTML.",
        keyPoints: [
            "HyperText = links between web pages",
            "Markup Language = uses tags to describe content",
            "HTML defines STRUCTURE, CSS adds style, JS adds behavior",
            "Current version: HTML5",
        ],
        codeExample: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello World</h1>
    <p>This is HTML structure</p>
  </body>
</html>`,
        tip: "Say: HTML defines the skeleton of a webpage — structure only, no style or logic.",
    },
    {
        id: "html-q2",
        question: "What is the difference between HTML and HTML5?",
        category: "HTML",
        topic: "Basics",
        difficulty: "Easy",
        answer: "HTML5 is the latest version of HTML. It introduced new semantic elements, audio/video support, Canvas, local storage, and better form controls. HTML5 makes code cleaner and more meaningful.",
        keyPoints: [
            "HTML5 added: <header>, <footer>, <nav>, <article>, <section>",
            "HTML5 added: <audio>, <video> without plugins",
            "HTML5 added: localStorage, sessionStorage",
            "HTML5 added: Canvas for drawing graphics",
            "HTML5 has better form input types: email, date, range, color",
        ],
        codeExample: `<!-- Old HTML -->
<div id="header">...</div>
<div id="nav">...</div>

<!-- HTML5 Semantic -->
<header>...</header>
<nav>...</nav>
<main>...</main>
<footer>...</footer>

<!-- HTML5 Media -->
<video src="video.mp4" controls></video>
<audio src="audio.mp3" controls></audio>`,
        tip: "Main difference: HTML5 is semantic, cleaner, and supports modern features without Flash/plugins.",
    },
    {
        id: "html-q3",
        question: "What is Semantic HTML?",
        category: "HTML",
        topic: "Semantic",
        difficulty: "Easy",
        answer: "Semantic HTML means using the correct HTML tags that clearly describe the meaning of the content. For example, using <header> for the top of the page, <nav> for navigation, <article> for blog posts. Semantic tags tell both the browser and the developer what the content IS, not just how it looks.",
        keyPoints: [
            "Improves SEO — search engines understand your content better",
            "Improves Accessibility — screen readers navigate by landmarks",
            "Makes code readable and self-documenting",
            "Semantic tags: header, footer, nav, main, article, section, aside",
        ],
        codeExample: `<!-- ❌ Non-Semantic (bad) -->
<div class="header">Logo</div>
<div class="nav">Menu</div>
<div class="main-content">Blog post...</div>
<div class="footer">Copyright</div>

<!-- ✅ Semantic HTML5 (good) -->
<header>Logo</header>
<nav>Menu</nav>
<main>
  <article>
    <h1>Blog Post Title</h1>
    <p>Content here...</p>
  </article>
</main>
<footer>Copyright</footer>`,
        flowDiagram: [
            "Use <header> for top section",
            "Use <nav> for navigation links",
            "Use <main> for primary content",
            "Use <article> for self-contained content",
            "Use <section> for grouped content",
            "Use <aside> for sidebar",
            "Use <footer> for bottom section",
        ],
        tip: "Interview answer: Semantic HTML uses meaningful tags that describe content purpose, improving SEO and accessibility.",
    },
    {
        id: "html-q4",
        question: "What is the difference between <div> and <section>?",
        category: "HTML",
        topic: "Semantic",
        difficulty: "Easy",
        answer: "<div> is a generic container with no meaning — it is just used for styling/layout purposes. <section> is a semantic element that groups thematically related content and usually has a heading. Use section when the content is a meaningful group, use div when you just need a container for CSS.",
        keyPoints: [
            "<div> = no semantic meaning, pure layout container",
            "<section> = thematic grouping, should have a heading (h1-h6)",
            "Screen readers treat section as a landmark region",
            "Use div for styling wrappers, section for meaningful content groups",
        ],
        codeExample: `<!-- div: no meaning, just layout -->
<div class="card-container">
  <div class="card">Product</div>
</div>

<!-- section: meaningful content group -->
<section>
  <h2>Our Products</h2>
  <p>We sell fresh fruits...</p>
</section>

<section>
  <h2>Customer Reviews</h2>
  <p>Our customers love us...</p>
</section>`,
        tip: "Simple rule: If you'd put it in a Table of Contents, use section. If it's just for styling, use div.",
    },
    {
        id: "html-q5",
        question: "What is the difference between <div> and <span>?",
        category: "HTML",
        topic: "Elements",
        difficulty: "Easy",
        answer: "<div> is a block-level element — it takes the full width and starts on a new line. <span> is an inline element — it only takes the space it needs and does NOT start on a new line. div is for large sections, span is for small pieces of text inside a paragraph.",
        keyPoints: [
            "<div> = block-level, full width, new line",
            "<span> = inline, wraps text, no new line",
            "Use div for layout sections",
            "Use span for styling specific words/phrases inline",
        ],
        codeExample: `<!-- div: block level, takes full width -->
<div style="background:yellow">
  I take the whole line
</div>

<!-- span: inline, only takes needed space -->
<p>
  My name is <span style="color:red">Rajeev</span> Kumar.
  I love <span style="font-weight:bold">coding</span>.
</p>`,
        tip: "Think of div as a box that stacks vertically. span is like a highlighter pen inside text.",
    },
    {
        id: "html-q6",
        question: "What is the difference between Block and Inline elements?",
        category: "HTML",
        topic: "Elements",
        difficulty: "Easy",
        answer: "Block elements start on a new line and take the full available width. Inline elements do not start on a new line — they flow within the text. Block: div, p, h1-h6, ul, li, header, section. Inline: span, a, strong, em, img, button.",
        keyPoints: [
            "Block: starts new line, full width — div, p, h1, ul, li",
            "Inline: stays in line, only content width — span, a, strong, img",
            "You can change display with CSS: display: block / inline / inline-block",
            "inline-block: inline position but can set width/height",
        ],
        codeExample: `/* Block elements */
div, p, h1, h2, ul, li, header, footer, section, article {
  display: block; /* default */
}

/* Inline elements */
span, a, strong, em {
  display: inline; /* default */
}

/* inline-block: best of both */
.button {
  display: inline-block;
  width: 120px;    /* can set size */
  height: 40px;
  /* stays inline with other elements */
}`,
        flowDiagram: [
            "Block: starts on new line, full width",
            "Inline: stays in flow, content width only",
            "Inline-block: inline position + can set width/height",
        ],
        tip: "Remember: div = block, span = inline. This is asked in almost every HTML interview.",
    },
    {
        id: "html-q7",
        question: "What is the difference between id and class?",
        category: "HTML",
        topic: "Selectors",
        difficulty: "Easy",
        answer: "id is unique — only ONE element per page can have a specific id. class can be reused — MULTIPLE elements can share the same class. id has higher CSS specificity than class. Use id for unique elements (navigation, header), use class for reusable styles (buttons, cards).",
        keyPoints: [
            "id = unique, only one per page, # selector in CSS",
            "class = reusable, multiple elements, . selector in CSS",
            "id has higher specificity: id > class > element",
            "JavaScript uses getElementById() for id",
        ],
        codeExample: `<!-- HTML -->
<h1 id="main-title">My Fruit Shop</h1>  <!-- unique -->

<button class="btn">Buy Now</button>    <!-- reusable -->
<button class="btn">Add to Cart</button> <!-- same class -->
<button class="btn btn-danger">Delete</button>

/* CSS */
#main-title { font-size: 2rem; }  /* id = # */
.btn { padding: 8px 16px; }       /* class = . */
.btn-danger { background: red; }

/* JavaScript */
document.getElementById("main-title")
document.querySelectorAll(".btn")`,
        tip: "id = like your Aadhar card (unique). class = like your school uniform (many people wear the same).",
    },
    {
        id: "html-q8",
        question: "What is the difference between GET and POST methods?",
        category: "HTML",
        topic: "Forms",
        difficulty: "Easy",
        answer: "GET sends data in the URL — it is visible, bookmarkable, and used for fetching data. POST sends data in the request body — it is hidden, secure, and used for submitting/creating data. Never send passwords using GET.",
        keyPoints: [
            "GET: data in URL, visible, cached, bookmarkable, max URL length limit",
            "POST: data in body, hidden, not cached, no size limit",
            "GET for reading data (search, filters)",
            "POST for creating/submitting data (login, signup, checkout)",
        ],
        codeExample: `<!-- GET: data visible in URL -->
<form method="GET" action="/search">
  <input name="query" type="text" />
  <button>Search</button>
</form>
<!-- URL becomes: /search?query=apple -->

<!-- POST: data hidden in body -->
<form method="POST" action="/login">
  <input name="email" type="email" />
  <input name="password" type="password" />
  <button>Login</button>
</form>
<!-- Password NOT visible in URL -->`,
        flowDiagram: [
            "GET → Data in URL → Visible → Use for search/filter",
            "POST → Data in body → Hidden → Use for login/signup/checkout",
        ],
        tip: "Simple rule: GET = Read data. POST = Send/Create data. Never use GET for passwords.",
    },
    {
        id: "html-q9",
        question: "What is the difference between localStorage, sessionStorage, and Cookies?",
        category: "HTML",
        topic: "Storage",
        difficulty: "Medium",
        answer: "All three store data in the browser, but they differ in lifetime, size, and access. localStorage persists forever (until cleared). sessionStorage clears when the tab/browser closes. Cookies are sent to the server with every request and are used for authentication tokens.",
        keyPoints: [
            "localStorage: 5-10MB, never expires, only client-side",
            "sessionStorage: 5-10MB, clears on tab close, only client-side",
            "Cookies: ~4KB, has expiry date, sent to server automatically",
            "JWT tokens are stored in cookies (httpOnly) for security",
        ],
        codeExample: `// localStorage - persists forever
localStorage.setItem('theme', 'dark');
const theme = localStorage.getItem('theme');
localStorage.removeItem('theme');

// sessionStorage - clears on tab close
sessionStorage.setItem('cartItems', JSON.stringify(cart));
const cart = JSON.parse(sessionStorage.getItem('cartItems'));

// Cookies - sent with every request
document.cookie = "token=abc123; expires=Fri, 31 Dec 2025 23:59:59 GMT";
// Better: set via server with httpOnly flag (can't be accessed by JS)`,
        flowDiagram: [
            "localStorage → Permanent → 5MB → Client only → Theme, preferences",
            "sessionStorage → Tab lifetime → 5MB → Client only → Temp cart data",
            "Cookie → Has expiry → 4KB → Sent to server → Auth tokens, sessions",
        ],
        tip: "In your fruit shop project: cart items in localStorage, JWT token in httpOnly cookie for security.",
    },
    {
        id: "html-q10",
        question: "What is the difference between async and defer in script tags?",
        category: "HTML",
        topic: "Performance",
        difficulty: "Medium",
        answer: "Without async/defer, script blocks HTML parsing. async downloads the script while HTML parses, then executes it immediately (order not guaranteed). defer also downloads while HTML parses, but executes AFTER HTML is fully parsed, in order. Use defer for most scripts.",
        keyPoints: [
            "Normal: blocks HTML parsing — bad for performance",
            "async: downloads parallel, executes immediately, no order guarantee",
            "defer: downloads parallel, executes AFTER HTML parsed, in order",
            "defer is best for application scripts, async for analytics",
        ],
        codeExample: `<!-- ❌ Blocks rendering -->
<script src="app.js"></script>

<!-- ✅ defer: best for most scripts -->
<script src="app.js" defer></script>
<!-- runs after HTML is fully parsed, in order -->

<!-- ✅ async: for independent scripts -->
<script src="analytics.js" async></script>
<!-- runs immediately when downloaded, no order -->`,
        flowDiagram: [
            "Normal: HTML parse → STOP → Download script → Execute → Resume HTML",
            "async: HTML parse + Download script → Execute (immediately) → HTML continues",
            "defer: HTML parse + Download script → HTML done → Execute in order",
        ],
        tip: "Use defer for React/Vue apps. Use async for Google Analytics, ads — scripts that don't depend on DOM.",
    },
    {
        id: "html-q11",
        question: "What is the DOM?",
        category: "HTML",
        topic: "DOM",
        difficulty: "Easy",
        answer: "DOM stands for Document Object Model. When the browser loads an HTML page, it creates a tree structure of all the elements called the DOM. JavaScript uses the DOM to read, update, add, or remove HTML elements dynamically. The DOM is not the HTML file — it is the browser's memory representation of the page.",
        keyPoints: [
            "DOM = tree structure of all HTML elements in memory",
            "JavaScript can access/modify DOM using document API",
            "DOM manipulation: getElementById, querySelector, innerHTML",
            "React uses Virtual DOM to optimize real DOM updates",
        ],
        codeExample: `// DOM Tree:
// document
//   └── html
//       ├── head
//       └── body
//           ├── h1 → "Hello"
//           └── p  → "World"

// Accessing DOM
const title = document.getElementById('title');
const buttons = document.querySelectorAll('.btn');

// Modifying DOM
title.textContent = 'New Title';
title.style.color = 'red';

// Creating elements
const newDiv = document.createElement('div');
newDiv.textContent = 'Added dynamically';
document.body.appendChild(newDiv);`,
        tip: "DOM = live tree of your HTML that JavaScript can read and change in real time.",
    },
    {
        id: "html-q12",
        question: "What is the Browser Rendering Process?",
        category: "HTML",
        topic: "Browser",
        difficulty: "Hard",
        answer: "The browser goes through a series of steps to display a webpage: it parses HTML to build the DOM, parses CSS to build the CSSOM, combines them into a Render Tree, calculates layout positions (reflow), fills in pixels (paint), and finally composites layers on screen.",
        keyPoints: [
            "1. HTML parsed → DOM tree built",
            "2. CSS parsed → CSSOM tree built",
            "3. DOM + CSSOM → Render Tree (visible nodes only)",
            "4. Layout (Reflow) → calculate exact position and size",
            "5. Paint → fill pixels with colors, text, images",
            "6. Composite → GPU combines layers to show final page",
        ],
        codeExample: `// What causes Reflow (expensive):
element.style.width = '200px';   // geometry change
element.style.margin = '10px';   // layout change

// What causes only Repaint (cheaper):
element.style.color = 'red';     // visual only

// What causes only Composite (cheapest - GPU):
element.style.transform = 'translateX(100px)'; // ✅ fast
element.style.opacity = '0.5';                 // ✅ fast

// Tip: Always animate with transform/opacity for 60fps`,
        flowDiagram: [
            "HTML → DOM",
            "CSS → CSSOM",
            "DOM + CSSOM → Render Tree",
            "Layout (Reflow) → calculate positions",
            "Paint → fill pixels",
            "Composite → display on screen",
        ],
        tip: "Key insight: transform and opacity only trigger Composite (GPU) — no reflow, no repaint. Use them for smooth animations.",
    },
];

export const cssInterviewQuestions: InterviewQuestion[] = [
    {
        id: "css-q1",
        question: "What is the CSS Box Model?",
        category: "CSS",
        topic: "Layout",
        difficulty: "Easy",
        answer: "Every HTML element is a box. The box model has 4 layers: Content (text/images), Padding (space inside border), Border (visible outline), and Margin (space outside). Understanding this is key for precise layouts.",
        keyPoints: [
            "Content: actual text or image area (width × height)",
            "Padding: space between content and border (same background color)",
            "Border: visible line around padding",
            "Margin: space outside border — separates from other elements",
            "box-sizing: border-box makes width INCLUDE padding+border",
        ],
        codeExample: `/* Always set this globally */
*, *::before, *::after {
  box-sizing: border-box; /* width includes padding + border */
}

.card {
  width: 300px;      /* total width = 300px with border-box */
  padding: 20px;     /* space inside */
  border: 2px solid #ddd;
  margin: 16px;      /* space outside */
}

/* Without border-box: actual width = 300 + 20 + 20 + 2 + 2 = 344px */
/* With border-box:    actual width = 300px exactly ✅ */`,
        flowDiagram: [
            "Margin (outside) → orange",
            "Border → yellow",
            "Padding (inside, same bg) → green",
            "Content (text/image) → blue",
        ],
        tip: "Always use box-sizing: border-box. First CSS rule in every project. DevTools shows box model in blue/green/yellow/orange.",
    },
    {
        id: "css-q2",
        question: "What is the difference between Flexbox and CSS Grid?",
        category: "CSS",
        topic: "Layout",
        difficulty: "Medium",
        answer: "Flexbox is one-dimensional — it handles layout in ONE direction (either row OR column). Grid is two-dimensional — it handles layout in BOTH rows AND columns simultaneously. Use Flexbox for components (navbar, card content). Use Grid for page layout (header, sidebar, main, footer).",
        keyPoints: [
            "Flexbox = 1D layout (one axis at a time)",
            "Grid = 2D layout (rows AND columns together)",
            "Flexbox: great for navbar, centering, card rows",
            "Grid: great for page layout, dashboards, image galleries",
            "They can be used together — Grid for overall, Flex inside",
        ],
        codeExample: `/* Flexbox - 1D */
.navbar {
  display: flex;
  justify-content: space-between; /* main axis */
  align-items: center;            /* cross axis */
  gap: 16px;
}

/* Grid - 2D */
.page-layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
  grid-template-columns: 250px 1fr 1fr;
}

/* Responsive grid - no media query needed */
.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}`,
        flowDiagram: [
            "Flexbox: row → [item1] [item2] [item3] (one direction)",
            "Grid: row + column → full 2D control",
        ],
        tip: "Rule of thumb: Flexbox for components, Grid for page layout. Most projects use both.",
    },
    {
        id: "css-q3",
        question: "What is the difference between position: relative, absolute, fixed, and sticky?",
        category: "CSS",
        topic: "Positioning",
        difficulty: "Medium",
        answer: "static is default (normal flow). relative offsets from its original position but stays in flow. absolute is removed from flow and positioned relative to nearest positioned ancestor. fixed stays on screen while scrolling. sticky stays in flow until scroll threshold, then sticks.",
        keyPoints: [
            "static: default, top/left/z-index have no effect",
            "relative: offset from normal position, stays in flow",
            "absolute: removed from flow, positioned to positioned ancestor",
            "fixed: removed from flow, positioned to viewport (stays on scroll)",
            "sticky: normal flow until threshold, then fixed — great for navbars",
        ],
        codeExample: `/* relative: offset without leaving flow */
.parent {
  position: relative; /* creates positioning context */
}

/* absolute: positioned inside .parent */
.badge {
  position: absolute;
  top: -8px;
  right: -8px; /* positions to .parent corner */
}

/* fixed: stays on screen always */
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
}

/* sticky: sticks when you scroll to it */
.section-header {
  position: sticky;
  top: 60px; /* sticks 60px from top */
}`,
        flowDiagram: [
            "static → normal flow, no positioning",
            "relative → offset from original spot, still in flow",
            "absolute → removed from flow, positioned to parent",
            "fixed → removed from flow, always visible (sticky navbar)",
            "sticky → in flow until scroll → then sticks",
        ],
        tip: "Common bug: absolute not working? Make sure parent has position: relative! This is asked in every interview.",
    },
    {
        id: "css-q4",
        question: "What is the difference between inline, block, and inline-block?",
        category: "CSS",
        topic: "Display",
        difficulty: "Easy",
        answer: "display:block = takes full width, starts new line (div, p, h1). display:inline = only content width, no new line, can't set width/height (span, a). display:inline-block = inline position BUT you can set width/height — best of both worlds.",
        keyPoints: [
            "block: full width, new line, can set width/height",
            "inline: content width, same line, CANNOT set width/height",
            "inline-block: same line as inline, but CAN set width/height",
            "Use inline-block for nav links, buttons in a row",
        ],
        codeExample: `/* block: takes full line */
.container { display: block; }
/* p, div, h1, h2, ul, li are block by default */

/* inline: no width/height control */
.text-highlight { display: inline; }
/* span, a, strong are inline by default */

/* inline-block: perfect for buttons/nav items */
.nav-link {
  display: inline-block;
  width: 100px;    /* ✅ can set width */
  height: 40px;    /* ✅ can set height */
  padding: 8px;
  /* Stays inline with other nav-links */
}`,
        tip: "inline-block is used for nav menu items, buttons side by side. Modern approach uses Flexbox instead.",
    },
];
