import type { TopQuestion } from "./top-mern-questions";

export const topMernQuestions6: TopQuestion[] = [
    {
        id: "top-semantic-html",
        number: 26,
        title: "What is Semantic HTML?",
        category: "HTML & CSS",
        difficulty: "Easy",
        bestAnswer:
            "Semantic HTML means using HTML tags that clearly describe the meaning and purpose of the content — not just how it looks. Tags like <header>, <nav>, <main>, <article>, <section>, <footer> tell the browser, search engines, and screen readers WHAT the content is. This improves SEO, accessibility, and code readability.",
        realWorldContext:
            "In my Fruit Shop website, I use <header> for the top navbar, <main> for product listing, <article> for individual product cards, <aside> for the category filter sidebar, and <footer> for copyright info. This makes the page structure clear to Google and screen readers — improving SEO and accessibility.",
        sections: [
            {
                heading: "Non-Semantic vs Semantic",
                code: `<!-- ❌ Non-Semantic — meaningless divs everywhere -->
<div class="header">
  <div class="nav">
    <div class="nav-link">Home</div>
    <div class="nav-link">Products</div>
  </div>
</div>
<div class="main-content">
  <div class="product-card">
    <div class="product-title">Apple</div>
    <div class="product-price">₹120</div>
  </div>
</div>
<div class="footer">Copyright 2024</div>

<!-- ✅ Semantic HTML5 — meaningful structure -->
<header>
  <nav aria-label="Main Navigation">
    <a href="/">Home</a>
    <a href="/products">Products</a>
  </nav>
</header>
<main>
  <article class="product-card">
    <h2>Apple</h2>
    <p class="price">₹120</p>
    <button>Add to Cart</button>
  </article>
</main>
<footer>
  <p>Copyright © 2024 Rajeev Fruit Shop</p>
</footer>`,
                explanation: "Divs have zero meaning. Semantic tags tell browsers exactly what each section does.",
            },
            {
                heading: "HTML5 Semantic Tags — When to Use",
                code: `<!-- header: top of page or section -->
<header>
  <h1>Rajeev Fruit Shop</h1>
</header>

<!-- nav: navigation links -->
<nav>
  <a href="/fruits">Fruits</a>
  <a href="/vegetables">Vegetables</a>
</nav>

<!-- main: primary content (ONE per page!) -->
<main>

  <!-- section: thematic group with a heading -->
  <section id="featured-products">
    <h2>Featured Products</h2>

    <!-- article: self-contained content -->
    <article class="product-card">
      <h3>Organic Apple</h3>
      <p>Fresh from Himachal Pradesh</p>
    </article>

  </section>

  <!-- aside: related but secondary content -->
  <aside>
    <h3>Filter by Category</h3>
    <!-- category filters -->
  </aside>

</main>

<!-- footer: bottom of page -->
<footer>
  <p>© 2024 Rajeev Fruit Shop | Delhi</p>
</footer>`,
            },
        ],
        keyTakeaway: "Semantic HTML = right tag for the right purpose. Improves: SEO (Google understands content), Accessibility (screen readers), Readability (self-documenting code).",
        interviewTip: "Say: 'Semantic HTML uses meaningful tags. In my Fruit Shop I use header, nav, main, article for product cards. This improved my Google ranking and made the site accessible to screen readers.'",
    },
    {
        id: "top-div-span",
        number: 27,
        title: "Difference Between div and span",
        category: "HTML & CSS",
        difficulty: "Easy",
        bestAnswer:
            "div is a block-level element — it starts on a new line and takes the full width. span is an inline element — it stays within the text flow, only as wide as its content. div is used for grouping large sections of content. span is used for styling small pieces of text inline without breaking the flow.",
        realWorldContext:
            "In my Fruit Shop, I use div for product cards, page sections, and layout containers. I use span to highlight the price in red, add a 'NEW' badge within text, or wrap a specific word to apply a different color — without creating a new line.",
        sections: [
            {
                heading: "div — Block Level (Full Width, New Line)",
                code: `/* div: starts on new line, takes full width */
<div class="product-card">
  <div class="product-image">🍎</div>
  <div class="product-info">
    <h3>Apple</h3>
    <p>₹120</p>
  </div>
  <div class="product-actions">
    <button>Add to Cart</button>
  </div>
</div>

/* Each div stacks vertically ↓ */
/* Rendered like:
   [====== product-card ==============]
   [image][info][title][price][button]
*/`,
                explanation: "div is for layout and grouping. Each div occupies its own full line.",
            },
            {
                heading: "span — Inline (No New Line, Only Content Width)",
                code: `/* span: stays in text flow, only content-wide */
<p>
  Fresh <span style="color: green; font-weight: bold;">Organic</span>
  Apple — only <span class="price">₹120</span> per kg
</p>

/* Rendered as single line:
   Fresh [Organic] Apple — only [₹120] per kg
   No line break! span stays inline ✅
*/

/* Fruit Shop: discount badge */
<h3>
  Apple
  <span class="badge-new">NEW</span>
  <span class="badge-sale">-20%</span>
</h3>

/* CSS */
.badge-new {
  background: green;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}`,
            },
        ],
        keyTakeaway: "div = block (new line, full width) for layout sections. span = inline (no new line, content width) for text styling. Use CSS to change: display: inline-block mixes both.",
        interviewTip: "Say: 'div is a block element for layout containers, span is inline for styling text portions. In my Fruit Shop, div wraps each product card, span highlights the price or adds a sale badge within a heading.'",
    },
    {
        id: "top-block-inline",
        number: 28,
        title: "Block vs Inline vs Inline-Block Elements",
        category: "HTML & CSS",
        difficulty: "Easy",
        bestAnswer:
            "Block elements start on a new line and stretch to full width — you can set their width and height. Inline elements stay in the text flow, only take their content's width — you CANNOT set width/height. Inline-block is a hybrid: stays in flow like inline, but lets you set width and height like block.",
        realWorldContext:
            "In my Fruit Shop navbar, I use display:inline-block on navigation links so they sit side by side (inline behavior) but still have proper padding and height (block behavior). For product cards, I use block-level divs that stack or go into a flex/grid container.",
        sections: [
            {
                heading: "All Three Types Compared",
                code: `/* BLOCK elements — full width, new line */
/* Examples: div, p, h1-h6, ul, li, section, header, footer */
div { display: block; }  /* default */

/* INLINE elements — content width, same line, NO width/height */
/* Examples: span, a, strong, em, img (special), button (special) */
span { display: inline; } /* default */

/* INLINE-BLOCK — same line + can set width/height */
/* Best for: nav items, buttons, badges */

/* Fruit Shop Navbar */
.nav-link {
  display: inline-block;  /* sits side by side */
  width: 100px;           /* ✅ can set width */
  height: 40px;           /* ✅ can set height */
  line-height: 40px;      /* vertical centering */
  text-align: center;
  padding: 0 16px;
}

/* ❌ inline: cannot set width/height */
.bad-nav { display: inline; width: 100px; } /* width ignored! */`,
                explanation: "inline-block = inline positioning + block sizing. Perfect for horizontal navigation menus and button groups.",
            },
            {
                heading: "Practical Comparison",
                code: `/* Visual comparison: */

/* Block → each on new line, full width */
<div>Product Card 1</div>   /* [======= full width =======] */
<div>Product Card 2</div>   /* [======= full width =======] */

/* Inline → same line, content width only */
<span>Apple</span>           /* [Apple] */
<span>Mango</span>           /* [Apple][Mango] — same line! */

/* Inline-block → same line + controllable size */
<a class="nav-link">Home</a>    /* [  Home  ] */
<a class="nav-link">Products</a>/* [  Home  ][Products] — same line! */
/* But each link has proper width, height, padding */

/* Modern approach: Flexbox replaces inline-block for most cases */
.navbar {
  display: flex;
  gap: 16px;
  align-items: center;
}`,
            },
        ],
        keyTakeaway: "Block=new line+full width+sizing. Inline=same line+no sizing. Inline-block=same line+sizing. Modern: use Flexbox instead of inline-block for most layouts.",
        interviewTip: "Say: 'Block for layout containers, inline for text content, inline-block when you need elements side-by-side with controlled size. But in my Fruit Shop, I mostly use Flexbox which makes inline-block mostly unnecessary.'",
    },
    {
        id: "top-seo",
        number: 29,
        title: "How do you make a website SEO friendly?",
        category: "HTML & CSS",
        difficulty: "Medium",
        bestAnswer:
            "SEO-friendly HTML uses semantic tags, proper heading hierarchy (h1→h2→h3), descriptive meta tags (title, description), alt attributes on images, fast loading, mobile responsiveness, and structured URLs. Search engines crawl and index the HTML — good structure helps them understand and rank your content.",
        realWorldContext:
            "For my Fruit Shop, I made it SEO-friendly by: using one <h1> per page (product category name), adding meta description for each product page, writing descriptive alt text for fruit images ('fresh organic apple from Himachal Pradesh' instead of 'img123'), and using semantic HTML throughout.",
        sections: [
            {
                heading: "SEO-Friendly HTML Structure",
                code: `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- ✅ Descriptive title (50-60 chars) -->
  <title>Fresh Organic Apples | Rajeev Fruit Shop Delhi</title>

  <!-- ✅ Meta description (150-160 chars) -->
  <meta name="description"
    content="Buy fresh organic apples from Rajeev Fruit Shop Delhi.
    Premium quality fruits delivered to your door. ₹120/kg." />

  <!-- ✅ Responsive viewport -->
  <meta name="viewport" content="width=device-width, initial-scale=1" />

  <!-- ✅ Open Graph for social sharing -->
  <meta property="og:title" content="Fresh Apples | Rajeev Fruit Shop" />
  <meta property="og:image" content="/images/apple-og.jpg" />
</head>
<body>
  <!-- ✅ One h1 per page -->
  <h1>Fresh Organic Apples</h1>

  <!-- ✅ Logical heading hierarchy -->
  <h2>Why Choose Our Apples?</h2>
  <h3>Farm Fresh Quality</h3>
  <h3>Certified Organic</h3>

  <!-- ✅ Descriptive alt text -->
  <img src="/apples.jpg" alt="Fresh red organic apples from Himachal Pradesh" />

  <!-- ✅ Descriptive link text (not "click here") -->
  <a href="/products/apple">View Apple Collection</a>
</body>
</html>`,
                explanation: "Search engines read your HTML structure. Title, meta description, h1, alt text, and semantic HTML all contribute to ranking.",
            },
        ],
        keyTakeaway: "SEO = title tag + meta description + one h1 + semantic HTML + descriptive alt text + responsive + fast loading + clean URLs.",
        interviewTip: "Say: 'For my Fruit Shop, I made it SEO-friendly using semantic HTML, one h1 per page, descriptive meta tags, alt text on all product images, and server-side rendering with Next.js so search engines get fully rendered HTML.'",
    },
    {
        id: "top-responsive",
        number: 30,
        title: "How do you make a Responsive Website?",
        category: "HTML & CSS",
        difficulty: "Medium",
        bestAnswer:
            "A responsive website adapts its layout to any screen size. The key techniques are: viewport meta tag, CSS media queries, Flexbox and Grid for fluid layouts, relative units (%, rem, vw/vh), and mobile-first approach. Modern CSS features like clamp() and auto-fill/auto-fit in Grid eliminate most media queries.",
        realWorldContext:
            "My Fruit Shop is fully responsive. On mobile, products show in a single column. On tablet, two columns. On desktop, four columns. I achieved this with CSS Grid's auto-fill and minmax — no media queries needed for the product grid. The navbar collapses to a hamburger menu on mobile using a media query.",
        sections: [
            {
                heading: "The 3 Core Tools",
                code: `/* 1. Viewport Meta Tag — MUST HAVE */
<meta name="viewport" content="width=device-width, initial-scale=1" />
/* Without this, mobile browsers zoom out to show desktop view */

/* 2. CSS Media Queries */
/* Mobile first: start with mobile styles, add breakpoints for larger */

/* Mobile (default) */
.product-grid {
  display: grid;
  grid-template-columns: 1fr;  /* 1 column */
  gap: 16px;
}

/* Tablet */
@media (min-width: 640px) {
  .product-grid {
    grid-template-columns: 1fr 1fr;  /* 2 columns */
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(4, 1fr);  /* 4 columns */
  }
}`,
                explanation: "Mobile-first: write CSS for mobile by default, then add media queries for larger screens.",
            },
            {
                heading: "Modern Responsive — No Media Queries Needed!",
                code: `/* CSS Grid auto-fill — adapts automatically */
.product-grid {
  display: grid;
  /* Creates as many columns as fit, min 250px each, max 1fr */
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
/* Mobile: 1-2 columns (250px fits 1-2 times)
   Tablet: 2-3 columns
   Desktop: 4+ columns
   ALL without any media query! ✅ */

/* Fluid typography with clamp() */
h1 {
  /* min 1.5rem, ideal 5vw, max 3rem */
  font-size: clamp(1.5rem, 5vw, 3rem);
}

/* Relative units */
.container {
  width: min(1200px, 90%); /* max 1200px, never > 90% of screen */
  margin: 0 auto;
  padding: clamp(16px, 4vw, 48px); /* scales with viewport */
}`,
                explanation: "Modern CSS handles responsiveness automatically. auto-fill + minmax creates responsive grids without media queries.",
            },
        ],
        keyTakeaway: "Responsive = viewport meta + media queries + Flexbox/Grid + relative units. Mobile-first approach. Modern: Grid auto-fill + clamp() removes most media queries.",
        interviewTip: "Say: 'My Fruit Shop uses CSS Grid with auto-fill and minmax for the product grid — it's automatically responsive without media queries. I use clamp() for fluid typography and Tailwind CSS utility classes for breakpoints.'",
    },
];
