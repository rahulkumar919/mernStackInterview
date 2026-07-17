import type { Question } from "./javascript-questions";

export const cssQuestions: Question[] = [
    {
        id: "css-1",
        question: "Explain the CSS Box Model.",
        difficulty: "Easy",
        category: "Layout",
        tags: ["box model", "layout", "sizing"],
        beginnerAnswer:
            "Every HTML element is a box with four layers: content (text/images), padding (space inside border), border, and margin (space outside border).",
        professionalAnswer:
            "The CSS box model describes the rectangular box generated for every element. It has four areas from inside out: content box (width/height), padding box (transparent space inside border), border box (visible boundary), and margin box (transparent space outside border, collapses between siblings). box-sizing: border-box (preferred) makes width/height include padding and border. box-sizing: content-box (default) excludes them, leading to unexpected sizing.",
        realProjectAnswer:
            "I set box-sizing: border-box globally in every project via *, *::before, *::after { box-sizing: border-box }. This makes intuitive: if I set width: 200px on an element with padding: 20px, it stays 200px wide. Without it, the element would be 240px wide which is almost never what you want. This is the most important CSS reset.",
        codeExample: `/* The global reset — always include */
*, *::before, *::after {
  box-sizing: border-box;
}

.box {
  width: 200px;
  
  /* With box-sizing: content-box (default):
     Total width = 200 + 20 + 20 + 2 + 2 = 244px */
  
  /* With box-sizing: border-box:
     Total width = 200px exactly */
  
  padding: 20px;        /* inside the border */
  border: 2px solid blue;
  margin: 10px;         /* outside the border */
  
  /* Margin collapsing: vertical margins collapse */
  /* Two 20px margins between adjacent blocks = 20px, not 40px */
}

/* Inspecting box model in DevTools:
   Orange = margin
   Yellow = border
   Green = padding
   Blue = content */`,
        followUpQuestions: [
            "What is margin collapsing?",
            "What is the difference between padding and margin?",
            "Why is box-sizing: border-box preferred?",
        ],
        commonMistakes: [
            "Forgetting box-sizing: border-box causing unexpected element sizes",
            "Not understanding margin collapsing between parent-child and sibling elements",
        ],
    },
    {
        id: "css-2",
        question: "How does Flexbox work? Explain main-axis and cross-axis.",
        difficulty: "Medium",
        category: "Flexbox",
        tags: ["flexbox", "layout", "alignment"],
        beginnerAnswer:
            "Flexbox is a one-dimensional layout system. You set display: flex on a container and children become flex items. You can control direction, alignment, and spacing.",
        professionalAnswer:
            "Flexbox operates on two axes: the main axis (direction of flex items, set by flex-direction: row/column) and the cross axis (perpendicular). justify-content aligns items along the main axis. align-items aligns items along the cross axis. flex-wrap controls whether items wrap. flex-grow/shrink/basis control how items size themselves. The flex shorthand (flex: 1 = flex: 1 1 0) is most common.",
        realProjectAnswer:
            "Flexbox is my go-to for component-level layout — navigation bars, cards, centered content, and anything one-dimensional. Key patterns I use constantly: flex + justify-content: space-between for nav bars, flex: 1 to fill remaining space, gap for consistent spacing (replacing margin hacks), and align-items: center for vertical centering. For page-level layout, I use Grid.",
        codeExample: `/* Flex Container Properties */
.container {
  display: flex;
  
  /* Direction (main axis) */
  flex-direction: row;        /* → default */
  flex-direction: row-reverse; /* ← */
  flex-direction: column;     /* ↓ */
  
  /* Main axis alignment */
  justify-content: flex-start;    /* items at start */
  justify-content: center;        /* centered */
  justify-content: flex-end;      /* items at end */
  justify-content: space-between; /* first-[gap]-last */
  justify-content: space-around;  /* [gap]-items-[gap] */
  justify-content: space-evenly;  /* equal gaps */
  
  /* Cross axis alignment */
  align-items: stretch;     /* default - fill height */
  align-items: center;      /* vertically centered */
  align-items: flex-start;  /* aligned to top */
  align-items: flex-end;    /* aligned to bottom */
  
  /* Wrapping */
  flex-wrap: nowrap;  /* default */
  flex-wrap: wrap;    /* wraps to next line */
  
  /* Spacing */
  gap: 16px;          /* space between items */
}

/* Flex Item Properties */
.item {
  flex-grow: 0;    /* don't grow (default) */
  flex-grow: 1;    /* take available space */
  
  flex-shrink: 1;  /* can shrink (default) */
  flex-shrink: 0;  /* don't shrink */
  
  flex-basis: auto;  /* natural size */
  flex-basis: 0;     /* start from 0 */
  
  /* Shorthand: grow shrink basis */
  flex: 1;           /* 1 1 0 - equal columns */
  flex: 0 0 200px;   /* fixed 200px, no grow/shrink */
  
  /* Override container alignment */
  align-self: center;
}`,
        followUpQuestions: [
            "What is the difference between justify-content and align-items?",
            "How does flex: 1 work?",
            "When would you use flexbox vs grid?",
        ],
        commonMistakes: [
            "Confusing justify-content (main axis) with align-items (cross axis)",
            "Using flexbox for 2D layouts — Grid is better for that",
        ],
    },
    {
        id: "css-3",
        question: "Explain CSS Grid and when to use it over Flexbox.",
        difficulty: "Medium",
        category: "Grid",
        tags: ["css grid", "layout", "responsive"],
        beginnerAnswer:
            "CSS Grid is a two-dimensional layout system that lets you create rows AND columns simultaneously. Flexbox is for one direction at a time.",
        professionalAnswer:
            "CSS Grid is a 2D layout system where you define tracks (rows and columns) and place items in grid cells. Key properties: grid-template-columns (define columns), grid-template-rows, gap, grid-column/row (item placement). fr unit distributes available space. minmax() sets min/max track sizes. auto-fill/auto-fit with minmax() creates responsive grids without media queries. Use Grid for page/component 2D layouts; Flexbox for 1D component alignment.",
        realProjectAnswer:
            "My rule: Grid for layout, Flexbox for components. For example, a blog page layout — Grid defines the full page structure (sidebar, main content, ads column). Inside each grid area, Flexbox handles component alignment. The pattern I use most: grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)) creates a responsive card grid with no media queries.",
        codeExample: `/* Basic Grid */
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;  /* 3 equal columns */
  grid-template-columns: repeat(3, 1fr); /* same thing */
  
  grid-template-rows: auto;
  gap: 16px;           /* shorthand for row-gap + column-gap */
  row-gap: 16px;
  column-gap: 24px;
}

/* Named areas - very readable! */
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
  grid-template-columns: 250px 1fr 1fr;
  grid-template-rows: 60px 1fr 60px;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }

/* Responsive grid without media queries */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  /* auto-fill: create as many columns as fit
     minmax(280px, 1fr): each column min 280px, max 1fr */
  gap: 24px;
}

/* Item placement */
.item {
  grid-column: 1 / 3;   /* spans from line 1 to line 3 (2 columns) */
  grid-column: span 2;   /* spans 2 columns from current position */
  grid-row: 1 / 3;
}`,
        followUpQuestions: [
            "What is the fr unit in CSS Grid?",
            "What is the difference between auto-fill and auto-fit?",
            "How do you center an element in CSS Grid?",
        ],
        commonMistakes: [
            "Using Grid for simple one-direction layouts (Flexbox is simpler)",
            "Not using named grid areas (makes complex layouts hard to read)",
        ],
    },
    {
        id: "css-4",
        question: "What is CSS specificity and how does it work?",
        difficulty: "Medium",
        category: "Cascade",
        tags: ["specificity", "cascade", "selectors"],
        beginnerAnswer:
            "Specificity determines which CSS rule wins when multiple rules target the same element. Inline styles win, then IDs, then classes, then elements.",
        professionalAnswer:
            "Specificity is calculated as (a,b,c): a = inline styles, b = ID selectors, c = class/attribute/pseudo-class selectors, and element/pseudo-element selectors. Important notes: !important overrides all (bad practice), inherited styles are the lowest priority, last-defined wins on equal specificity. The universal selector (*), combinators (+, >, ~), and :not() have no specificity of their own. CSS cascade layers (Layer) provide a modern way to manage specificity.",
        realProjectAnswer:
            "Specificity wars are a common source of CSS bugs. In projects I use BEM naming convention to keep all selectors at class-level specificity (0,1,0), avoiding ID selectors and deeply nested rules. With Tailwind CSS, this is less of an issue since all utilities are single-class selectors. When debugging, I use Chrome DevTools to see which rule wins and why.",
        codeExample: `/* Specificity: (a, b, c)
   a = inline styles
   b = ID selectors
   c = class + attribute + pseudo-class selectors
   d = element + pseudo-element selectors */

p { color: blue; }              /* (0,0,1) */
.text { color: green; }         /* (0,1,0) - wins over p */
#main { color: red; }           /* (1,0,0) - wins over .text */
<p style="color: purple">       /* (1,0,0,0) - wins over #main */

/* More examples */
h1 { }                           /* 0,0,0,1 */
.class { }                       /* 0,0,1,0 */
.class h1 { }                    /* 0,0,1,1 */
.class .other { }                /* 0,0,2,0 */
#id { }                          /* 0,1,0,0 */
#id .class h1 { }                /* 0,1,1,1 */

/* ❌ Avoid specificity wars */
#sidebar .widget .title a { }   /* Very specific, hard to override */
.btn.btn--primary { }            /* Doubled class for importance */
.title { color: red !important } /* Nuclear option */

/* ✅ Keep specificity flat with BEM */
.button { }           /* block */
.button__icon { }     /* element */
.button--primary { }  /* modifier */`,
        followUpQuestions: [
            "When is it acceptable to use !important?",
            "What are CSS cascade layers?",
            "What has higher specificity — a class or an attribute selector?",
        ],
        commonMistakes: [
            "Using IDs for styling (hard to override later)",
            "Overusing !important (creates technical debt)",
        ],
    },
    {
        id: "css-5",
        question: "What is the difference between position: relative, absolute, fixed, and sticky?",
        difficulty: "Medium",
        category: "Positioning",
        tags: ["position", "layout", "z-index"],
        beginnerAnswer:
            "relative: positions relative to its normal position. absolute: positions relative to the nearest positioned ancestor. fixed: stays on screen while scrolling. sticky: sticks to viewport when you scroll past it.",
        professionalAnswer:
            "static (default): normal flow, top/left/etc. have no effect. relative: offset from normal position without removing from flow; creates positioning context. absolute: removed from normal flow, positioned relative to nearest ancestor with position other than static; if none, relative to initial containing block. fixed: removed from flow, positioned relative to viewport (stays during scroll). sticky: hybrid — normal flow until scroll threshold, then sticks like fixed within parent.",
        realProjectAnswer:
            "I use these constantly: relative on containers that need absolute children (like card badges or tooltips). absolute for overlays, dropdowns, and decorative elements. fixed for modals, sticky navbars, and floating buttons. sticky for table headers and section headings. A key gotcha: position:absolute requires a positioned ancestor — I always check the parent has position:relative when debugging absolutely positioned elements that appear in the wrong place.",
        codeExample: `/* relative - offset from normal flow */
.parent {
  position: relative; /* Creates positioning context */
  /* Element stays in flow, siblings not affected */
  top: 10px; /* Just nudges down, doesn't affect layout */
}

/* absolute - positioned to nearest positioned ancestor */
.badge {
  position: absolute; /* Removed from flow */
  top: -8px;
  right: -8px;
  /* Relative to .parent because it has position: relative */
}

/* fixed - relative to viewport */
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  /* Stays at top even when scrolling */
}

/* sticky - stays in flow until scroll threshold */
.section-header {
  position: sticky;
  top: 64px; /* Sticks 64px from viewport top */
  z-index: 10;
  /* Stays within parent element's bounds */
}

/* Common pattern: tooltip */
.tooltip-wrapper {
  position: relative; /* Anchor for tooltip */
}
.tooltip {
  position: absolute;
  bottom: 100%;       /* above the wrapper */
  left: 50%;
  transform: translateX(-50%); /* center horizontally */
}`,
        followUpQuestions: [
            "What is a stacking context and how does z-index work?",
            "Why does position: absolute sometimes not work?",
            "What is the difference between fixed and sticky?",
        ],
        commonMistakes: [
            "Forgetting to add position: relative to the parent when using absolute",
            "z-index not working because element isn't in a stacking context",
        ],
    },
];

export const cssFlashCards = [
    { front: "What does flex: 1 mean?", back: "flex: 1 1 0 — the element can grow (1), can shrink (1), starts from 0 basis. Makes all flex children equal width.", category: "Flexbox" },
    { front: "What is the difference between em and rem?", back: "em is relative to the parent element's font-size. rem is relative to the root (<html>) font-size. rem is more predictable for spacing.", category: "Units" },
    { front: "What is a pseudo-element?", back: "::before and ::after create virtual elements inside the selected element. Requires content: '' to render. Used for decorative content without extra HTML.", category: "Selectors" },
    { front: "What is CSS specificity order (highest to lowest)?", back: "1. !important, 2. Inline styles, 3. ID selectors (#id), 4. Class/attribute/pseudo-class (.class, [attr], :hover), 5. Element (p, div)", category: "Cascade" },
    { front: "What is the default value of position?", back: "position: static. Elements in normal document flow. top/right/bottom/left/z-index have no effect.", category: "Positioning" },
    { front: "What is the difference between visibility: hidden and display: none?", back: "display: none removes the element from layout (no space taken). visibility: hidden hides visually but keeps the space.", category: "Display" },
];

export const cssMCQs = [
    {
        id: "css-mcq-1",
        question: "Which property aligns items along the main axis in Flexbox?",
        options: ["align-items", "align-content", "justify-content", "justify-items"],
        correct: 2,
        explanation: "justify-content aligns flex items along the main axis (horizontal in row direction). align-items aligns along the cross axis (vertical in row direction).",
    },
    {
        id: "css-mcq-2",
        question: "What is the CSS specificity of: #nav .item:hover?",
        options: ["(0,1,1)", "(0,1,2)", "(1,1,1)", "(1,0,2)"],
        correct: 1,
        explanation: "#nav = 1 ID (0,1,0) + .item = 1 class (0,0,1) + :hover = 1 pseudo-class (0,0,1) = (0,1,2)",
    },
    {
        id: "css-mcq-3",
        question: "Which box-sizing value includes padding and border in the element's width?",
        options: ["content-box", "border-box", "padding-box", "inherit"],
        correct: 1,
        explanation: "border-box makes width/height include padding and border, so the element stays at the specified dimensions. content-box (default) adds padding/border on top.",
    },
];
