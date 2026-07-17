import type { IQ } from "./js-interview-questions";

export const projectQuestions: IQ[] = [
    {
        id: "proj-intro-1",
        q: "Tell me about yourself.",
        category: "HR",
        difficulty: "Easy",
        answer: "Hello sir, my name is Rajeev Kumar. I am currently learning MERN Stack development through Building Institute of Dehradun. I have built a Fruit E-Commerce website as my personal project and also completed an internship at Infonix. I have hands-on experience in React, Node.js, Express, and MongoDB. I am continuously learning and looking to grow as a full-stack developer.",
        points: [
            "Name + Institute (Building Institute, Dehradun)",
            "MERN Stack knowledge: React, Node.js, Express, MongoDB",
            "Fruit E-Commerce project (personal project)",
            "Infonix internship experience",
            "Continuously learning and improving",
        ],
        code: `/* Structure for 'Tell me about yourself':
   1. Who you are + education
   2. Technical skills
   3. Projects built
   4. Experience
   5. What you're looking for */`,
        tip: "Keep it under 2 minutes. Focus on technical skills and projects. End with why you want this role.",
    },
    {
        id: "proj-fruit-1",
        q: "Tell me about your Fruit Shop project.",
        category: "Project",
        difficulty: "Medium",
        answer: "I have built a Fruit E-Commerce website using MERN Stack for my father's business. The vision was to take the business online so users can browse products and place orders digitally. The project has two roles: Admin and User. Admin can manage products, view all users, manage orders, and handle reviews. Users can browse products, add to cart, and make purchases.",
        points: [
            "Built for real use case — father's fruit business digitization",
            "Full MERN Stack: React frontend, Node.js/Express backend, MongoDB",
            "Two roles: Admin (full control) and User (browse + buy)",
            "Admin Dashboard: manage products, users, orders, reviews",
            "Security: JWT authentication stored in httpOnly cookies",
            "Image upload: Cloudinary for product images",
            "Currently adding AI-based recommendation feature (RAG)",
        ],
        code: `// Project Architecture
Frontend (React + Vite):
  - Product listing, cart, checkout
  - Admin dashboard
  - JWT stored in httpOnly cookie

Backend (Node.js + Express):
  - REST API endpoints
  - JWT authentication middleware
  - Image upload via Cloudinary
  - Role-based authorization (admin/user)

Database (MongoDB + Mongoose):
  - User schema (with role: admin/user)
  - Product schema (name, price, images, category)
  - Order schema (user ref, products ref, status)
  - Review schema (embedded in Product)`,
        flow: [
            "User visits site → React frontend loads",
            "User logs in → POST /api/auth/login",
            "bcrypt checks password → JWT generated",
            "JWT stored in httpOnly cookie",
            "User browses products → GET /api/products",
            "Add to cart → localStorage",
            "Checkout → POST /api/orders",
            "Admin login → sees dashboard with all data",
        ],
        tip: "From your notes: Traditional problems solved — manual management, time-consuming, attendance, final payment all in one platform.",
    },
    {
        id: "proj-fruit-why-1",
        q: "Why did you build this project?",
        category: "Project",
        difficulty: "Easy",
        answer: "My father runs a fruit shop business. I analyzed his business and thought — today is the time of digital world. So I wanted to convert my father's business online so that customers can browse and purchase fruit efficiently. This is why I made it my goal to build this project. I also learned a lot of real-world experience doing it.",
        points: [
            "Real problem solving — father's fruit business",
            "Digitize traditional business to online platform",
            "Customers can purchase fruits without visiting the shop",
            "Gained real-world MERN stack experience",
            "Learned full-stack development end to end",
        ],
        tip: "This answer shows motivation and real-world application. Interviewers love projects built for genuine problems.",
    },
    {
        id: "proj-fruit-diff-1",
        q: "There are already many fruit shop apps. What is different about yours?",
        category: "Project",
        difficulty: "Medium",
        answer: "Yes sir, there are many fruit shop applications. The difference is that I built this project for a real fruit shop and focused on solving actual business needs. I built a complete Admin Dashboard where Admin can see all users and manage reviews, create and delete products. I am currently improving my fruit e-commerce website. I am also adding an AI Chat Bot based on RAG (Retrieval-Augmented Generation) which works on my data to give users personalized recommendations.",
        points: [
            "Built for real business — not just a tutorial clone",
            "Complete Admin Dashboard with full control",
            "Real business problem solving approach",
            "Active development — adding AI features (RAG chatbot)",
            "AI bot gives product recommendations based on store data",
        ],
        tip: "Mentioning AI RAG chatbot shows you're actively learning and improving. It differentiates from basic projects.",
    },
    {
        id: "proj-explain-arch-1",
        q: "Explain your project architecture.",
        category: "Project",
        difficulty: "Hard",
        answer: "I have built a Fruit E-Commerce website for my father's business. The architecture is MERN Stack. The frontend uses React where I used ExpressJS and Mongoose for the backend. The project is structured with the backend showing the API interface. The most important features are: Role-Based Access (admin/user), Security with JWT and bcrypt, image upload with Cloudinary, and authentication middleware.",
        points: [
            "Frontend: React + Vite, Tailwind CSS, Redux for state",
            "Backend: Node.js + Express REST API",
            "Database: MongoDB Atlas with Mongoose ODM",
            "Auth: JWT in httpOnly cookies + bcrypt password hashing",
            "Image storage: Cloudinary",
            "Role-based: admin and user routes protected by middleware",
        ],
        code: `// Folder Structure (MVC)
backend/
  ├── models/
  │   ├── User.js
  │   ├── Product.js
  │   └── Order.js
  ├── controllers/
  │   ├── authController.js
  │   ├── productController.js
  │   └── orderController.js
  ├── routes/
  │   ├── authRoutes.js
  │   ├── productRoutes.js
  │   └── orderRoutes.js
  ├── middleware/
  │   ├── auth.js        // JWT verification
  │   └── isAdmin.js     // Admin check
  └── server.js

frontend/
  ├── components/
  ├── pages/
  ├── redux/
  └── App.jsx`,
        flow: [
            "Request → Express Server",
            "→ CORS middleware",
            "→ express.json() parses body",
            "→ Auth middleware (verify JWT)",
            "→ isAdmin middleware (if admin route)",
            "→ Route handler",
            "→ Controller calls Mongoose",
            "→ MongoDB returns data",
            "→ Response sent to React frontend",
        ],
        tip: "Always explain: Frontend → API → Middleware → Controller → Database → Response. This shows you understand the full flow.",
    },
    {
        id: "proj-mern-why-1",
        q: "Why did you choose MERN Stack?",
        category: "Project",
        difficulty: "Easy",
        answer: "I chose MERN Stack because it allows full-stack development in a single language — JavaScript. React for the frontend, Node.js and Express for the backend, and MongoDB provides a flexible database. MERN Stack also enables scalability and easy maintenance. The JSON data format is consistent throughout the entire stack.",
        points: [
            "Single language (JavaScript) for entire stack",
            "React: component-based, fast UI",
            "Node.js: fast, non-blocking backend",
            "Express: easy routing and middleware",
            "MongoDB: flexible JSON-like documents",
            "Scalability and easy maintenance",
        ],
        tip: "From your notes: MERN = full-stack in single language (JS) for frontend + backend + database. Enables scalability and easy maintenance.",
    },
    {
        id: "proj-auth-flow-1",
        q: "Explain the Authentication Flow of your project.",
        category: "Project",
        difficulty: "Hard",
        answer: "In my project, authentication works in two phases. First is Signup: user fills name, email, password → bcrypt hashes the password → stored in MongoDB → JWT token generated → stored in httpOnly cookie. Second is Login: user enters email and password → bcrypt.compare() checks the password → if correct → JWT token generated → stored in cookie → admin gets admin panel access, user gets user access.",
        points: [
            "Signup: hash password with bcrypt → save to DB → generate JWT → set httpOnly cookie",
            "Login: find user by email → bcrypt.compare() → if match → generate JWT → set cookie",
            "Protected routes: middleware verifies JWT → req.user set",
            "Role check: if user.role === 'admin' → admin access",
            "httpOnly cookie: can't be accessed by JavaScript → XSS protection",
        ],
        code: `// Complete Auth Flow

// 1. SIGNUP
router.post('/signup', async (req, res) => {
  const { name, email, password, role } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ msg: 'Email already exists' });

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed, role: 'user' });

  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { httpOnly: true, secure: true, maxAge: 7*24*60*60*1000 });
  res.status(201).json({ success: true, user: { name, email } });
});

// 2. LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ msg: 'User not found' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ msg: 'Wrong password' });

  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { httpOnly: true, secure: true, maxAge: 7*24*60*60*1000 });
  res.json({ success: true, user, isAdmin: user.role === 'admin' });
});

// 3. MIDDLEWARE - protect routes
const protect = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ msg: 'Please login' });
  const decoded = jwt.verify(token, JWT_SECRET);
  req.user = await User.findById(decoded.id);
  next();
};

const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin')
    return res.status(403).json({ msg: 'Admin access only' });
  next();
};`,
        flow: [
            "User submits email + password",
            "Server: User.findOne({ email })",
            "bcrypt.compare(password, user.password)",
            "Match → jwt.sign({ id, role }, SECRET)",
            "res.cookie('token', jwt, { httpOnly: true })",
            "Future requests → cookie sent automatically",
            "Middleware: jwt.verify(token) → req.user = user",
            "Admin routes: check req.user.role === 'admin'",
        ],
        tip: "From your notes: bcrypt checks password → if correct → generate JWT → store in cookie. This is the exact answer they want.",
    },
    {
        id: "proj-infonix-1",
        q: "Tell me about your Infonix project / internship.",
        category: "Project",
        difficulty: "Medium",
        answer: "Infonix is a SaaS website builder platform where users can create and manage websites without any coding knowledge. The main goal of this project is to target small businesses to make their business online without any coding knowledge. I provided two plans: Free (limited to 2 stores) and Pro (unlimited stores).",
        points: [
            "SaaS platform — website builder for non-technical users",
            "Target: small businesses to go online without coding",
            "Two plans: Free (2 stores max) and Pro (unlimited)",
            "Users can create and manage their store/website",
            "Learned: SaaS architecture, subscription plans, multi-tenant apps",
        ],
        code: `// Infonix Features
- Website builder (no-code)
- Two pricing plans: Free and Pro
- Store creation and management
- Business website templates
- Tech: MERN Stack`,
        tip: "Mention: real SaaS product, subscription model, targeting small business owners. Shows you can build production-level apps.",
    },
    {
        id: "proj-challenges-1",
        q: "What challenges did you face in your project?",
        category: "Project",
        difficulty: "Medium",
        answer: "The biggest challenge I faced was implementing the authentication flow with JWT and httpOnly cookies. Understanding how cookies are sent with requests automatically and how to verify them on the server-side took time. Another challenge was designing the database schema — deciding when to embed data and when to reference. I also learned about CORS errors and how to fix them.",
        points: [
            "JWT + httpOnly cookie setup — understanding secure auth",
            "Database schema design — embed vs reference decisions",
            "CORS errors between frontend and backend ports",
            "Image upload with Cloudinary integration",
            "Role-based access control for admin/user routes",
        ],
        tip: "Be honest about challenges. Showing you solved them demonstrates problem-solving skills — that's what interviewers want to hear.",
    },
];
