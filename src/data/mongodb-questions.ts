import type { IQ } from "./js-interview-questions";

export const mongodbQuestions: IQ[] = [
    {
        id: "mongo-1",
        q: "What is MongoDB? Why use it over MySQL?",
        category: "Basics",
        difficulty: "Easy",
        answer: "MongoDB is a NoSQL database that stores data as flexible JSON-like documents (BSON) instead of tables and rows. It is schema-less — each document can have different fields. Perfect for MERN stack because both frontend and backend use JavaScript/JSON, making data flow seamless.",
        points: [
            "NoSQL document database — stores data as JSON-like objects",
            "Schema-less — no fixed structure like SQL tables",
            "Scales horizontally — easy to add more servers",
            "BSON format — Binary JSON with extra types",
            "Perfect for JS/MERN stack — same JSON everywhere",
        ],
        code: `// MySQL (relational - fixed structure)
// Table: users
// | id | name  | email          |
// |----|-------|----------------|
// | 1  | Rajeev| raj@gmail.com  |

// MongoDB (document - flexible)
// Collection: users
{
  _id: ObjectId("64f..."),
  name: "Rajeev",
  email: "raj@gmail.com",
  address: {           // nested object
    city: "Delhi",
    state: "DL"
  },
  orders: [            // array - no join needed!
    { product: "Apple", qty: 5 },
    { product: "Mango", qty: 2 }
  ]
}`,
        flow: [
            "MySQL: Database → Tables → Rows → Columns",
            "MongoDB: Database → Collections → Documents → Fields",
        ],
        tip: "Use MongoDB when: data is flexible/nested, you need to scale, you're building with MERN stack.",
    },
    {
        id: "mongo-mongoose-1",
        q: "What is Mongoose? What is the difference between Schema and Model?",
        category: "Mongoose",
        difficulty: "Easy",
        answer: "Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js. It adds structure to MongoDB by letting you define Schemas (blueprint of data shape) and Models (interface to interact with the database). Schema defines fields and validation; Model gives you methods like .find(), .save().",
        points: [
            "Mongoose = ODM library for MongoDB + Node.js",
            "Schema = blueprint/template of document structure",
            "Model = class built from Schema to query database",
            "Model gives: .find(), .findById(), .save(), .deleteOne()",
            "Mongoose adds validation, defaults, and middleware",
        ],
        code: `const mongoose = require('mongoose');

// Schema: blueprint of data
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative'],
  },
  category: {
    type: String,
    enum: ['fruits', 'vegetables', 'dairy'],
    default: 'fruits',
  },
  images: [String],    // array of strings
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',       // reference to User model
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

// Model: interface to the database
const Product = mongoose.model('Product', productSchema);

// Using Model
const product = await Product.find({ category: 'fruits' });
const one = await Product.findById(id);
await Product.create({ name: 'Apple', price: 120 });`,
        tip: "Schema = structure definition. Model = the actual class you use to query. Product.find() uses the Model.",
    },
    {
        id: "mongo-crud-1",
        q: "Explain CRUD operations in MongoDB/Mongoose",
        category: "CRUD",
        difficulty: "Easy",
        answer: "CRUD stands for Create, Read, Update, Delete — the four basic database operations. In Mongoose: Create with .create() or new Model().save(), Read with .find()/.findById(), Update with .findByIdAndUpdate(), Delete with .findByIdAndDelete().",
        points: [
            "Create: Product.create(data) or new Product(data).save()",
            "Read: Product.find() / Product.findById(id)",
            "Update: Product.findByIdAndUpdate(id, update, {new:true})",
            "Delete: Product.findByIdAndDelete(id)",
            "{new: true} returns updated document (not old)",
        ],
        code: `// CREATE
const product = await Product.create({
  name: 'Apple',
  price: 120,
  category: 'fruits'
});

// READ - all
const products = await Product.find();
const fruits = await Product.find({ category: 'fruits' });

// READ - one
const product = await Product.findById(id);
const byName = await Product.findOne({ name: 'Apple' });

// READ - with projection (select fields)
const names = await Product.find().select('name price -_id');

// UPDATE
const updated = await Product.findByIdAndUpdate(
  id,
  { $set: { price: 150 } }, // $set: only update these fields
  { new: true }              // return updated document
);

// DELETE
await Product.findByIdAndDelete(id);

// Multiple delete
await Product.deleteMany({ category: 'expired' });`,
        tip: "Always use {new: true} with findByIdAndUpdate to get the updated document back in response.",
    },
    {
        id: "mongo-populate-1",
        q: "What is populate() in Mongoose?",
        category: "Relationships",
        difficulty: "Medium",
        answer: "populate() is Mongoose's way of doing a JOIN. When you store a reference (ObjectId) to another document, populate() automatically fetches and replaces that ID with the actual data from the referenced collection. It resolves references across collections.",
        points: [
            "populate() = automatic join between collections",
            "Works with ref: 'ModelName' in Schema",
            "Replaces ObjectId with actual document data",
            "Can be chained for multiple populations",
            "Only works with Mongoose, not raw MongoDB driver",
        ],
        code: `// Order Schema with references
const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',     // reference to User model
  },
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product', // reference to Product model
    },
    quantity: Number,
  }],
});

// Without populate: returns ObjectIds only
const order = await Order.findById(id);
// { user: ObjectId("64f..."), products: [...] }

// With populate: returns full documents
const order = await Order.findById(id)
  .populate('user', 'name email') // only name and email from User
  .populate('products.product', 'name price'); // from Product

// Result:
// {
//   user: { name: "Rajeev", email: "raj@gmail.com" },
//   products: [{ product: { name: "Apple", price: 120 }, quantity: 2 }]
// }`,
        tip: "populate() is like SQL JOIN. Without it you only get the ObjectId. With it, you get the full nested document.",
    },
    {
        id: "mongo-aggregation-1",
        q: "What is the Aggregation Pipeline?",
        category: "Aggregation",
        difficulty: "Hard",
        answer: "Aggregation Pipeline is a powerful MongoDB feature to process and transform data through multiple stages. Each stage takes documents as input and passes output to the next stage. Key stages: $match (filter), $group (group and compute), $sort, $lookup (join), $project (select fields).",
        points: [
            "Pipeline = series of stages, each transforming data",
            "$match: filter documents (like WHERE in SQL)",
            "$group: group and aggregate (like GROUP BY)",
            "$sort: sort results",
            "$lookup: join with another collection",
            "$project: select/reshape fields",
        ],
        code: `// Find total revenue per category
const result = await Product.aggregate([
  // Stage 1: filter only in-stock products
  { $match: { inStock: true } },

  // Stage 2: group by category, calculate total
  {
    $group: {
      _id: "$category",              // group by category
      totalRevenue: { $sum: { $multiply: ["$price", "$sold"] } },
      avgPrice: { $avg: "$price" },
      count: { $sum: 1 },
    }
  },

  // Stage 3: sort by revenue descending
  { $sort: { totalRevenue: -1 } },

  // Stage 4: limit to top 5
  { $limit: 5 },

  // Stage 5: select only needed fields
  { $project: { _id: 1, totalRevenue: 1, avgPrice: 1 } }
]);

// Join orders with user data
const orders = await Order.aggregate([
  {
    $lookup: {
      from: 'users',      // collection name
      localField: 'user', // field in Order
      foreignField: '_id',// field in User
      as: 'userDetails'   // output array name
    }
  },
  { $unwind: '$userDetails' } // flatten array to object
]);`,
        flow: [
            "Input: all documents in collection",
            "$match → filter (reduces documents)",
            "$group → aggregate data",
            "$sort → order results",
            "$project → select fields",
            "Output: transformed result",
        ],
        tip: "Aggregation = SQL's GROUP BY + JOIN + SELECT combined. Use when you need to compute totals, averages, or join data.",
    },
    {
        id: "mongo-indexing-1",
        q: "What is Indexing in MongoDB? Why is it important?",
        category: "Performance",
        difficulty: "Medium",
        answer: "An index is a special data structure that stores a small portion of data in an easy-to-traverse form. Without indexes, MongoDB does a full collection scan (checks every document) for queries. With indexes, it finds matching documents instantly — like a book index vs reading entire book.",
        points: [
            "Without index: full collection scan (slow for large data)",
            "With index: O(log n) lookup instead of O(n)",
            "Default index: _id is always indexed",
            "Too many indexes = slow writes (every write updates indexes)",
            "Add indexes on fields you frequently query/sort by",
        ],
        code: `// In Mongoose Schema - add index
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    unique: true,  // creates unique index automatically
    index: true,
  },
  name: String,
});

// Compound index - for queries on multiple fields
userSchema.index({ name: 1, createdAt: -1 });

// Text index - for full text search
productSchema.index({ name: 'text', description: 'text' });

// Check if index is used (Mongoose)
const result = await Product.find({ category: 'fruits' })
  .explain('executionStats'); // shows if index was used

// Without index: totalDocsExamined = 10000 (slow)
// With index:    totalDocsExamined = 5    (fast!)`,
        tip: "Rule: Add index on fields used in .find(), .sort(), and JOIN conditions. unique: true automatically creates an index.",
    },
    {
        id: "mongo-embed-vs-ref",
        q: "What is Embedding vs Referencing in MongoDB?",
        category: "Schema Design",
        difficulty: "Medium",
        answer: "Embedding means storing related data inside the same document (nested object/array). Referencing means storing only the ObjectId and fetching related data separately with populate(). Embed when data is always accessed together. Reference when data is large, shared, or frequently updated.",
        points: [
            "Embedding: data inside same document — faster reads, no join needed",
            "Referencing: store ObjectId, use populate() — better for large/shared data",
            "Embed: user address, product images (always accessed together)",
            "Reference: user→orders (orders can be many, shared across users)",
        ],
        code: `// Embedding (good for small, related data)
const userSchema = new mongoose.Schema({
  name: String,
  // Address embedded - always fetched with user
  address: {
    street: String,
    city: String,
    state: String,
  },
  // Small array - embed OK
  wishlist: [{ productId: String, name: String }]
});

// Referencing (good for large/shared data)
const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',      // reference
  },
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product', // reference
    },
    quantity: Number,
  }]
});

// Rule of thumb:
// Embed if: data is small, always accessed together, not shared
// Reference if: data is large, shared, or has its own lifecycle`,
        tip: "Your fruit shop: embed address in User, reference products in Order. Never embed orders in User (can grow unlimited).",
    },
];
