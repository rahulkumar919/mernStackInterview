import type { IQ } from "./js-interview-questions";

export const nodeExpressQuestions: IQ[] = [
  {
    id: "node-1",
    q: "What is Node.js?",
    category: "Node.js",
    difficulty: "Easy",
    answer: "Node.js is a JavaScript runtime environment built on Chrome's V8 engine. It allows JavaScript to run on the SERVER side (outside the browser). Before Node.js, JS only ran in browsers. Node.js is fast because it uses non-blocking, event-driven I/O.",
    points: [
      "Runtime environment, not a framework or language",
      "Runs JS on the server (backend)",
      "Built on V8 engine (same as Chrome)",
      "Non-blocking I/O — handles many requests without waiting",
      "Used for: REST APIs, real-time apps, file operations",
    ],
    code: `// Node.js runs JavaScript on server
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from Node.js server!');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});`,
    tip: "From your notes: Node.js is a runtime environment that allows JavaScript to run on the server side.",
  },
  {
    id: "node-express-diff",
    q: "What is the difference between Node.js and Express.js?",
    category: "Node.js",
    difficulty: "Easy",
    answer: "Node.js is the runtime environment that lets JavaScript run on the server. Express.js is a framework built ON TOP of Node.js that makes it easier to create servers, define routes, and add middleware. Without Express, creating routes in Node.js requires a lot of code.",
    points: [
      "Node.js = runtime (like a car engine)",
      "Express.js = framework that simplifies building with Node.js (like the car body)",
      "Express provides: routing, middleware, request/response handling",
      "Without Express: too much boilerplate code for routes",
    ],
    code: `// ❌ Without Express (Node.js only - verbose)
http.createServer((req, res) => {
  if (req.url === '/products' && req.method === 'GET') {
    res.end(JSON.stringify(products));
  } else if (req.url === '/products' && req.method === 'POST') {
    // parse body manually...
  }
});

// ✅ With Express (clean and simple)
const express = require('express');
const app = express();
app.use(express.json()); // middleware

app.get('/products', (req, res) => {
  res.json(products);
});

app.post('/products', (req, res) => {
  const newProduct = req.body;
  res.status(201).json(newProduct);
});`,
    flow: [
      "Node.js = JavaScript runtime on server",
      "Express.js = framework built on Node.js",
      "Express adds: routing, middleware, less code",
    ],
    tip: "Node.js is the environment, Express is the tool. Like: Chrome is the browser, React is the tool.",
  },
  {
    id: "express-middleware-1",
    q: "What is Middleware in Express.js?",
    category: "Express.js",
    difficulty: "Medium",
    answer: "Middleware are functions that run BETWEEN receiving a request and sending a response. Each middleware has access to req, res, and next(). Calling next() passes control to the next middleware. It's used for: logging, authentication, parsing JSON, error handling.",
    points: [
      "Middleware runs between request and response",
      "Has access to req, res, next()",
      "Must call next() to pass to next middleware",
      "If next() not called, request gets stuck!",
      "Types: application, router, error, built-in, third-party",
    ],
    code: `const express = require('express');
const app = express();

// Built-in middleware
app.use(express.json());    // parse JSON body
app.use(express.static('public')); // serve static files

// Custom middleware (logging)
const logger = (req, res, next) => {
  console.log(\`\${req.method} \${req.url} - \${Date.now()}\`);
  next(); // MUST call next() to continue!
};
app.use(logger);

// Auth middleware
const authenticate = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ msg: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next(); // token valid, proceed
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};

// Apply to specific routes only
app.get('/profile', authenticate, (req, res) => {
  res.json(req.user);
});

// Error middleware (4 params)
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});`,
    flow: [
      "Request arrives at server",
      "express.json() → parses body",
      "logger → logs request",
      "authenticate → checks JWT token",
      "Route handler → sends response",
      "Error middleware → handles any errors",
    ],
    tip: "Middleware = series of functions that process request. Order matters! auth middleware must run before route handlers.",
  },
  {
    id: "express-cors-1",
    q: "What is CORS? Why does it happen?",
    category: "Express.js",
    difficulty: "Medium",
    answer: "CORS stands for Cross-Origin Resource Sharing. It is a browser security policy that blocks requests from one origin (domain/port) to a different origin by default. For example, frontend on localhost:3000 trying to fetch from backend on localhost:5000 will be blocked by CORS.",
    points: [
      "CORS = Cross-Origin Resource Sharing",
      "Browser blocks requests between different origins (domain/port/protocol)",
      "Same Origin Policy: default browser security rule",
      "Fix: server must send Access-Control-Allow-Origin header",
      "In Express: use cors() npm package",
    ],
    code: `// Install: npm install cors
const cors = require('cors');
const app = express();

// Allow all origins (development)
app.use(cors());

// Production: allow specific origin only
app.use(cors({
  origin: 'https://yourfrontend.com',
  credentials: true,  // allow cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

// What CORS error looks like:
// "Access to fetch at 'http://api.example.com' from origin
//  'http://localhost:3000' has been blocked by CORS policy"`,
    flow: [
      "Browser: frontend (localhost:3000) calls API (localhost:5000)",
      "Browser checks: different origins!",
      "Browser blocks request → CORS error in console",
      "Fix: Server adds Access-Control-Allow-Origin header",
      "Browser sees header → allows the request",
    ],
    tip: "CORS is a BROWSER security feature — it never affects server-to-server calls. Always add cors() middleware in Express.",
  },
  {
    id: "express-jwt-1",
    q: "What is JWT Authentication? Explain the login flow.",
    category: "Authentication",
    difficulty: "Hard",
    answer: "JWT (JSON Web Token) is a compact token that contains encoded user information. After login, server creates a JWT and sends it to the client. Client stores it (in cookie) and sends it with every request. Server verifies the token to authenticate the user — no session storage needed.",
    points: [
      "JWT = header.payload.signature (3 parts, dot separated)",
      "Stateless: server doesn't store sessions",
      "Store JWT in httpOnly cookie (secure) not localStorage",
      "Every protected route checks the JWT",
      "Token has expiry time for security",
    ],
    code: `// SIGNUP FLOW
app.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;

  // 1. Hash password (never store plain text!)
  const hashedPassword = await bcrypt.hash(password, 10);

  // 2. Save to database
  const user = await User.create({ name, email, password: hashedPassword });

  // 3. Generate JWT token
  const token = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  // 4. Store in httpOnly cookie (secure!)
  res.cookie('token', token, {
    httpOnly: true,  // JS can't access it
    secure: true,    // HTTPS only
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  res.status(201).json({ user });
});

// LOGIN FLOW
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // 1. Find user
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ msg: "User not found" });

  // 2. Compare password with bcrypt
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ msg: "Wrong password" });

  // 3. Generate token and set cookie
  const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { httpOnly: true, secure: true });

  res.json({ success: true, user });
});`,
    flow: [
      "User enters email + password → POST /login",
      "Server finds user in MongoDB by email",
      "bcrypt.compare() checks password",
      "If correct → jwt.sign() creates token",
      "Token stored in httpOnly cookie",
      "Client sends cookie with every request automatically",
      "Protected routes: middleware verifies JWT → req.user set",
    ],
    tip: "From your notes: bcrypt checks password, if correct → generate JWT → store in cookie. httpOnly cookie is more secure than localStorage.",
  },
  {
    id: "express-req-1",
    q: "What is the difference between req.body, req.params, and req.query?",
    category: "Express.js",
    difficulty: "Easy",
    answer: "req.body: data sent in request body (POST/PUT) — like form data or JSON. req.params: URL path variables like /products/:id — the :id part. req.query: URL query string after ? like /products?category=fruits&sort=price.",
    points: [
      "req.body: request body data (POST/PUT), needs express.json()",
      "req.params: URL path variables (/products/:id)",
      "req.query: query string (?key=value&key2=value2)",
    ],
    code: `// Route: /products/:id?category=fruits
app.get('/products/:id', (req, res) => {
  console.log(req.params.id);      // "123" (from URL path)
  console.log(req.query.category); // "fruits" (from ?category=...)
});

// Route: POST /products (body data)
app.post('/products', (req, res) => {
  console.log(req.body.name);  // "Apple" (from request body)
  console.log(req.body.price); // 120
});

// Example URLs:
// GET /products/123?category=fruits&sort=price
//   req.params.id = "123"
//   req.query.category = "fruits"
//   req.query.sort = "price"

// POST /products with body: { name: "Apple", price: 120 }
//   req.body.name = "Apple"
//   req.body.price = 120`,
    tip: "Memory trick: params = in URL path (/id), query = after ? (?key=value), body = in request payload.",
  },
];

export const nodeMoreQuestions: IQ[] = [
  {
    id: "node-event-loop",
    q: "What is the Event Loop in Node.js?",
    category: "Node.js",
    difficulty: "Hard",
    answer: "Node.js is single-threaded but handles thousands of concurrent requests using the Event Loop. The Event Loop offloads I/O operations (file read, DB queries, HTTP) to libuv (C++ library), which uses multiple threads. When I/O completes, the callback goes to the queue, and Event Loop picks it when the call stack is empty.",
    points: [
      "Node.js = single-threaded JavaScript + libuv (multi-threaded I/O)",
      "I/O operations run in background (not blocking main thread)",
      "When I/O done → callback goes to Event Queue",
      "Event Loop: checks if Call Stack empty → runs next callback",
      "This is why Node.js is fast for I/O heavy tasks",
    ],
    code: `// Non-blocking: Node.js continues while file reads
console.log('Start');

fs.readFile('data.txt', (err, data) => {
  console.log('File read!'); // runs later
});

console.log('End'); // runs before file read!

// Output: Start → End → File read!

// Why Node.js is fast: it never waits
// While reading file → handles other requests
// 1000 requests can be handled concurrently`,
    flow: [
      "Request → main thread",
      "I/O operation (DB, file) → sent to libuv",
      "Main thread free → handles next request",
      "I/O completes → callback to Event Queue",
      "Event Loop: Call Stack empty → run callback",
    ],
    tip: "Node.js is NOT multi-threaded for JS — it's single-threaded but non-blocking I/O makes it handle many requests.",
  },
  {
    id: "node-rest-api",
    q: "What is a REST API? What are REST principles?",
    category: "REST API",
    difficulty: "Medium",
    answer: "REST (Representational State Transfer) is an architectural style for designing APIs. REST APIs use HTTP methods (GET, POST, PUT, DELETE) to perform CRUD operations on resources. Each resource has a unique URL. REST is stateless — server doesn't store client session.",
    points: [
      "GET: Read data — GET /products",
      "POST: Create data — POST /products",
      "PUT: Replace data — PUT /products/:id",
      "PATCH: Update part — PATCH /products/:id",
      "DELETE: Remove data — DELETE /products/:id",
      "Stateless: every request is independent, no session on server",
    ],
    code: `// REST API routes
// GET    /api/products       → get all products
// GET    /api/products/:id   → get one product
// POST   /api/products       → create product
// PUT    /api/products/:id   → replace product
// PATCH  /api/products/:id   → update fields
// DELETE /api/products/:id   → delete product

app.get('/api/products', async (req, res) => {
  const products = await Product.find();
  res.json({ success: true, products });
});

app.post('/api/products', protect, isAdmin, async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, product });
});

app.delete('/api/products/:id', protect, isAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Product deleted' });
});`,
    tip: "REST = using HTTP methods as verbs + resource URLs as nouns. GET /products = 'get products resource'.",
  },
  {
    id: "node-status-codes",
    q: "What are HTTP Status Codes?",
    category: "REST API",
    difficulty: "Easy",
    answer: "HTTP status codes tell the client what happened with their request. 2xx = success, 4xx = client error, 5xx = server error.",
    points: [
      "200 OK: request successful",
      "201 Created: resource created successfully",
      "400 Bad Request: invalid input from client",
      "401 Unauthorized: not logged in",
      "403 Forbidden: logged in but no permission",
      "404 Not Found: resource doesn't exist",
      "500 Internal Server Error: server crashed",
    ],
    code: `// Common status codes in Express
res.status(200).json({ data });           // OK
res.status(201).json({ created });        // Created
res.status(400).json({ msg: 'Bad input'}); // Bad Request
res.status(401).json({ msg: 'Login required' }); // Unauthorized
res.status(403).json({ msg: 'Admins only' });    // Forbidden
res.status(404).json({ msg: 'Not found' });       // Not Found
res.status(500).json({ msg: 'Server error' });    // Internal Error`,
    tip: "Remember: 2xx success, 4xx client mistake, 5xx server mistake. 401 = not logged in, 403 = logged in but no access.",
  },
];
