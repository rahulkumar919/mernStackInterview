import type { Question } from "./javascript-questions";

export const htmlQuestions: Question[] = [
    {
        id: "html-1",
        question: "What is semantic HTML and why is it important?",
        difficulty: "Easy",
        category: "Semantic HTML",
        tags: ["semantic", "accessibility", "seo"],
        beginnerAnswer:
            "Semantic HTML uses meaningful tags like <header>, <nav>, <main>, <article>, <section>, <footer> that describe the content's purpose, instead of generic <div> and <span>.",
        professionalAnswer:
            "Semantic HTML uses elements that convey meaning about the structure and content of a page. It improves accessibility (screen readers can navigate by landmarks), SEO (search engines understand content hierarchy), maintainability (code is self-documenting), and browser compatibility. HTML5 introduced elements like <header>, <footer>, <nav>, <main>, <article>, <section>, <aside>, <figure>, <figcaption>, and <time>.",
        realProjectAnswer:
            "In every project I use semantic HTML as the foundation. For example, wrapping site navigation in <nav>, hero content in <main>, blog posts in <article>, sidebar widgets in <aside>. This directly improves Lighthouse accessibility scores and Core Web Vitals. It also makes CSS targeting cleaner — I can style nav a instead of .header .menu-container ul a.",
        codeExample: `<!-- ❌ Non-semantic -->
<div class="header">
  <div class="nav">
    <div class="nav-link">Home</div>
  </div>
</div>
<div class="content">
  <div class="post">
    <div class="title">My Post</div>
    <div class="text">Content...</div>
  </div>
</div>

<!-- ✅ Semantic HTML5 -->
<header>
  <nav aria-label="Main navigation">
    <a href="/">Home</a>
    <a href="/about">About</a>
  </nav>
</header>
<main>
  <article>
    <h1>My Post</h1>
    <p>Content...</p>
    <footer>
      <time datetime="2024-01-15">January 15, 2024</time>
    </footer>
  </article>
  <aside aria-label="Related articles">
    <!-- sidebar content -->
  </aside>
</main>
<footer>
  <p>&copy; 2024 My Site</p>
</footer>`,
        followUpQuestions: [
            "What is the difference between <article> and <section>?",
            "When would you use <aside> vs <div>?",
            "How does semantic HTML help screen readers?",
        ],
        commonMistakes: [
            "Using <section> as a styling container instead of a semantic grouping",
            "Putting multiple <h1> tags on a page (breaks document outline)",
            "Using <b> and <i> instead of <strong> and <em> for meaning",
        ],
    },
    {
        id: "html-2",
        question: "What is the difference between <script> placement — head vs body?",
        difficulty: "Easy",
        category: "Performance",
        tags: ["script", "performance", "rendering"],
        beginnerAnswer:
            "Scripts in <head> block page rendering until they load. Scripts at the bottom of <body> let the HTML render first. Use defer or async attributes for optimal loading.",
        professionalAnswer:
            "Scripts in <head> without attributes block HTML parsing (render-blocking). Scripts at end of <body> parse HTML first but still block. The modern approach: use defer (downloads in parallel, executes after HTML parsing in order) or async (downloads in parallel, executes immediately when ready, no order guarantee). defer is preferred for most scripts; async for independent scripts like analytics.",
        realProjectAnswer:
            "I always use defer for application scripts and async for third-party analytics. Next.js handles this automatically via its Script component with strategy='beforeInteractive', 'afterInteractive', or 'lazyOnload'. Understanding this is crucial for Core Web Vitals — render-blocking scripts directly hurt LCP and FID scores.",
        codeExample: `<!-- ❌ Blocks rendering -->
<head>
  <script src="app.js"></script>
</head>

<!-- ✅ defer: parallel download, execute after HTML parsed, in order -->
<head>
  <script src="app.js" defer></script>
  <script src="utils.js" defer></script>
</head>

<!-- ✅ async: parallel download, execute immediately (no order) -->
<head>
  <script src="analytics.js" async></script>
</head>

<!-- Loading order:
  Normal: HTML parsing → blocked → script download → script execute → resume HTML
  defer:  HTML parsing (concurrent download) → HTML done → script execute
  async:  HTML parsing (concurrent download) → script executes immediately
-->`,
        followUpQuestions: [
            "What is the difference between defer and async?",
            "What is a render-blocking resource?",
            "How does Next.js handle script loading?",
        ],
        commonMistakes: [
            "Using async for scripts that depend on each other (order not guaranteed)",
            "Not using defer/async for third-party scripts causing layout shifts",
        ],
    },
    {
        id: "html-3",
        question: "Explain the difference between <input type> attributes.",
        difficulty: "Easy",
        category: "Forms",
        tags: ["forms", "input", "validation"],
        beginnerAnswer:
            "The type attribute tells the browser what kind of input to render — text, email, password, number, checkbox, radio, date, file, etc. Each provides different UI and built-in validation.",
        professionalAnswer:
            "Input types trigger browser-native validation, mobile keyboard optimization, and UI widgets. text (default), email (validates format, shows email keyboard), tel (phone keyboard), number (numeric controls), password (masked), checkbox (boolean), radio (mutually exclusive), date/datetime-local (date picker), file (upload), range (slider), color (picker), search (clear button), hidden (no UI, submits value), submit/button/reset (form controls).",
        realProjectAnswer:
            "I always use the correct input type for accessibility and UX. type='email' gives mobile users the @ keyboard. type='tel' shows number pad. type='number' prevents text entry. Combined with appropriate autocomplete attributes and labels, this massively improves form completion rates and reduces validation errors. I also use the HTML5 constraint validation API for custom error messages.",
        codeExample: `<form>
  <!-- Email - validates format, shows @ keyboard on mobile -->
  <input type="email" name="email" autocomplete="email" required />
  
  <!-- Password - masked, browser can suggest -->
  <input type="password" name="password" autocomplete="new-password" 
         minlength="8" required />
  
  <!-- Tel - numeric keyboard on mobile -->
  <input type="tel" name="phone" pattern="[0-9]{10}" />
  
  <!-- Number - spinner controls, validates range -->
  <input type="number" name="age" min="18" max="120" />
  
  <!-- Date - native date picker -->
  <input type="date" name="dob" min="1900-01-01" />
  
  <!-- File - triggers file dialog -->
  <input type="file" name="avatar" accept="image/*" />
  
  <!-- Range - slider -->
  <input type="range" name="volume" min="0" max="100" value="50" />
  
  <!-- Hidden - passes value without UI -->
  <input type="hidden" name="csrf_token" value="abc123" />
  
  <!-- Checkbox -->
  <input type="checkbox" name="agree" id="agree" required />
  <label for="agree">I agree to terms</label>
</form>`,
        followUpQuestions: [
            "What is the difference between button type submit and input type submit?",
            "How does HTML5 form validation work?",
            "What is the autocomplete attribute?",
        ],
        commonMistakes: [
            "Using type='text' for email/phone fields (loses mobile keyboard optimization)",
            "Not associating labels with inputs using for/id (breaks accessibility)",
        ],
    },
    {
        id: "html-4",
        question: "What are data attributes and when would you use them?",
        difficulty: "Easy",
        category: "HTML APIs",
        tags: ["data attributes", "DOM", "custom data"],
        beginnerAnswer:
            "Data attributes (data-*) let you store custom data on HTML elements that JavaScript can read. They're great for passing data to JS without using hidden inputs or classes.",
        professionalAnswer:
            "HTML5 data-* attributes are custom attributes that store private data associated with an element. They don't affect rendering or semantics. Accessed via element.dataset in JavaScript. All lowercase, any name after data-. Camel-cased in JS (data-user-id becomes dataset.userId). Useful for storing configuration, IDs, or state on elements without polluting class names or using hidden fields.",
        realProjectAnswer:
            "I use data attributes for things like storing product IDs on cart items, animation configuration, or widget options. For example data-tooltip='Click me' with a CSS/JS tooltip system. However, for complex state I use JS variables or React state — data attributes are best for simple primitive values that bridge HTML and JS, like data-track='button-click' for analytics.",
        codeExample: `<!-- HTML -->
<ul class="user-list">
  <li 
    data-user-id="42" 
    data-user-role="admin"
    data-last-seen="2024-01-15"
    class="user-item"
  >
    John Doe
  </li>
</ul>

<!-- JavaScript access -->
const item = document.querySelector('.user-item');

// Read
console.log(item.dataset.userId);    // "42"
console.log(item.dataset.userRole);  // "admin"
// Note: data-user-id → dataset.userId (camelCase)

// Write
item.dataset.status = 'active';
// Creates data-status="active" attribute

// CSS targeting
// [data-user-role="admin"] { color: red; }

// Event delegation with data attributes
document.querySelector('.user-list').addEventListener('click', (e) => {
  const li = e.target.closest('[data-user-id]');
  if (li) {
    const userId = li.dataset.userId;
    console.log('Clicked user:', userId);
  }
});`,
        followUpQuestions: [
            "What is the difference between data attributes and custom properties?",
            "Are data attributes accessible to screen readers?",
            "When would you use data attributes vs class names?",
        ],
        commonMistakes: [
            "Storing sensitive data in data attributes (they're visible in the DOM)",
            "Using data attributes for styling — use classes/custom properties instead",
        ],
    },
    {
        id: "html-5",
        question: "What is the meta viewport tag and why is it needed?",
        difficulty: "Easy",
        category: "Responsive",
        tags: ["viewport", "responsive", "mobile"],
        beginnerAnswer:
            "The meta viewport tag controls how the browser scales and sizes a webpage on mobile devices. Without it, mobile browsers zoom out to fit the whole desktop site.",
        professionalAnswer:
            "Without the viewport meta tag, mobile browsers render the page at 980px virtual width then scale it down to fit the screen. This causes tiny text and forces users to zoom. The standard tag <meta name='viewport' content='width=device-width, initial-scale=1'> tells the browser to use the device's actual width and set zoom to 1x. Never set user-scalable=no as it violates accessibility — users with low vision need zoom.",
        realProjectAnswer:
            "This is literally the first meta tag I add to any HTML template. It's the foundation of responsive design. Without it, all media queries are useless on mobile. I always use width=device-width, initial-scale=1 and never restrict zooming. In Next.js it's automatically included via the metadata viewport configuration.",
        codeExample: `<!-- Always include this in <head> -->
<meta name="viewport" content="width=device-width, initial-scale=1" />

<!-- What each part means:
  width=device-width:  Use screen's actual pixel width (not 980px default)
  initial-scale=1:     Start at 1x zoom (not zoomed out)
-->

<!-- ❌ Never do this - breaks accessibility -->
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no" />

<!-- In Next.js App Router (metadata API) -->
export const viewport = {
  width: 'device-width',
  initialScale: 1,
};`,
        followUpQuestions: [
            "What is the difference between CSS pixels and device pixels?",
            "What is device pixel ratio (DPR)?",
            "How does the viewport meta tag interact with CSS media queries?",
        ],
        commonMistakes: [
            "Forgetting the viewport meta tag on new HTML pages",
            "Setting user-scalable=no or maximum-scale=1 (accessibility violation)",
        ],
    },
];

export const htmlFlashCards = [
    { front: "What does <article> mean?", back: "Self-contained content that makes sense on its own — blog post, news article, forum post, product card.", category: "Semantic" },
    { front: "When to use <section> vs <div>?", back: "<section> groups thematically related content with a heading. <div> is generic with no semantic meaning. Use section when you'd want it in a table of contents.", category: "Semantic" },
    { front: "What is the defer attribute?", back: "Script downloads in parallel with HTML parsing and executes after HTML is fully parsed. Maintains script order. Best for most scripts.", category: "Performance" },
    { front: "What does async do on a script tag?", back: "Downloads script in parallel, executes immediately when ready. No guaranteed order. Good for independent scripts like analytics.", category: "Performance" },
    { front: "What is ARIA?", back: "Accessible Rich Internet Applications — attributes like role, aria-label, aria-describedby that add semantic meaning to elements for assistive technologies.", category: "Accessibility" },
    { front: "Difference between <b> and <strong>?", back: "<strong> has semantic meaning (important content). <b> is presentational (bold without extra importance). Use <strong> for meaningful emphasis.", category: "Semantic" },
];

export const htmlMCQs = [
    {
        id: "html-mcq-1",
        question: "Which element should wrap the main navigation of a website?",
        options: ["<div class='nav'>", "<menu>", "<nav>", "<ul>"],
        correct: 2,
        explanation: "<nav> is the semantic element for navigation. It's a landmark element that screen readers use to help users navigate the page.",
    },
    {
        id: "html-mcq-2",
        question: "What attribute makes a script load without blocking HTML parsing?",
        options: ["async only", "defer only", "both async and defer", "neither"],
        correct: 2,
        explanation: "Both async and defer download the script in parallel with HTML parsing. defer executes after HTML is done; async executes immediately when downloaded.",
    },
    {
        id: "html-mcq-3",
        question: "Which input type shows a date picker on most browsers?",
        options: ["type='text'", "type='calendar'", "type='date'", "type='datetime'"],
        correct: 2,
        explanation: "type='date' shows a browser-native date picker and validates the format. type='datetime-local' includes time as well.",
    },
];
