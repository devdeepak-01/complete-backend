# MongoDB – Learning Notes

Personal notes while learning MongoDB, database management, and backend development.

---

## Table of Contents

1. [Introduction to MongoDB](#01-introduction-to-mongodb)
2. [Installation and Setup](#02-installation-and-setup)
3. [Understanding MongoDB Architecture](#03-understanding-mongodb-architecture)
4. [MongoDB Local Connection](#04-mongodb-local-connection)
5. [Creating a Database and Collection](#05-creating-a-database-and-collection)
6. [MongoDB Atlas – Cloud Database](#06-mongodb-atlas--cloud-database)
7. [MongoDB CRUD Operations](#07-mongodb-crud-operations)
8. [MongoDB Operators](#08-mongodb-operators)
9. [MongoDB Indexing](#09-mongodb-indexing)
10. [MongoDB Aggregation](#10-mongodb-aggregation)
11. [MongoDB Relationships](#11-mongodb-relationships)
12. [Mongoose – MongoDB with Node.js](#12-mongoose--mongodb-with-nodejs)
13. [MongoDB Security](#13-mongodb-security)
14. [Important MongoDB Features](#14-important-mongodb-features)
15. [MongoDB Performance and Optimization](#15-mongodb-performance-and-optimization)
16. [Production Deployment – MERN + MongoDB Atlas](#16-production-deployment--mern--mongodb-atlas)
17. [Useful MongoDB Commands](#17-useful-mongodb-commands)
18. [References](#references)

---

## 01. Introduction to MongoDB

MongoDB is a **NoSQL**, document-oriented database used to store and manage application data. Unlike MySQL, which stores information in tables and rows, MongoDB stores information in documents using **BSON** (Binary JSON).

### Document Example

```json
{
  "name": "Rahul",
  "age": 22,
  "skills": ["JavaScript", "React", "Node.js"],
  "address": {
    "city": "Kolkata",
    "country": "India"
  }
}
```

> **Note:** Different types of information (arrays, nested objects, primitives) can be stored within a single document.

### SQL vs. MongoDB Terminology

| SQL | MongoDB |
| :--- | :--- |
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |
| Primary Key | `_id` |
| `JOIN` | `$lookup` |

---

## 02. Installation and Setup

Before working with MongoDB, we need to understand the core tools provided for working with databases.

### 2.1 MongoDB Server
MongoDB Server is the actual database software that stores data and processes database queries. It runs as a background service and listens for database connections.
* **Main server process:** `mongod`

### 2.2 MongoDB Shell (`mongosh`)
MongoDB Shell is a command-line interface (CLI) used to communicate with the MongoDB Server.

```javascript
show dbs
use college
show collections
db.students.find()
```

### 2.3 MongoDB Compass
MongoDB Compass is the official graphical user interface (GUI) for MongoDB. Instead of writing every command in the terminal, you can visually:
* Create databases and collections
* Insert, update, and delete documents
* Run queries
* View indexes
* Analyze query performance

### Installation Links
* **MongoDB Community Server:** [Download Community Server](https://www.mongodb.com/try/download/community)
* **MongoDB Shell:** [Download Shell](https://www.mongodb.com/try/download/shell)
* **MongoDB Compass:** [Download Compass](https://www.mongodb.com/products/tools/compass)

### Installation Steps (Windows)

#### Step 1: Install MongoDB Community Server
1. Download MongoDB Community Server.
2. Select **Windows** as the operating system and **MSI** as the package.
3. Run the installer.
4. Choose the **Complete** installation setup type.
5. Select **Install MongoD as a Service**.
6. Complete the installation.

#### Step 2: Install MongoDB Shell
Download and install `mongosh` separately if it is not already bundled/available.

#### Step 3: Install MongoDB Compass
Download Compass and complete the installation.

#### Step 4: Verify Installation
Open Command Prompt or PowerShell and run:

```bash
# Check the MongoDB Shell
mongosh --version

# Check the MongoDB Server
mongod --version
```

> **Troubleshooting:** If the commands are not recognized, ensure the MongoDB installation `bin` directory has been added to your system's `PATH` environment variable.

---

## 03. Understanding MongoDB Architecture

The structural hierarchy of a MongoDB deployment is organized as follows:

```text
MongoDB Deployment
       │
       └── Server / Cluster
                 │
                 └── Database
                          │
                          └── Collection
                                   │
                                   ├── Document
                                   ├── Document
                                   └── Document
```

### 3.1 What is a MongoDB Server?
A MongoDB Server is the software responsible for storing and processing database operations. When installed locally, it runs on your own computer.
* **Server Process:** `mongod`
* **Default Port:** `27017`

```text
Application
     │
     │ Database Request
     ▼
MongoDB Server (localhost:27017)
     │
     ▼
Database
```

### 3.2 What is a MongoDB Cluster?
A cluster is a MongoDB deployment. In MongoDB Atlas, cloud database deployments are managed as clusters.

* **Shared Cluster:**
  * Uses shared infrastructure.
  * Suitable for learning and smaller applications.
  * Has resource and feature limitations depending on the tier.
* **Dedicated Cluster:**
  * Provides dedicated database resources.
  * Offers greater control over performance and configuration.
  * Suitable for production workloads.

> **Note:** A cluster is not the same thing as a database. A single cluster can contain multiple databases.

### 3.3 What is a Database?
A database is a container used to organize collections.

```text
CollegeDB
    │
    ├── Students
    ├── Teachers
    ├── Courses
    └── Departments
```

### 3.4 What is a Collection?
A collection is a group of related documents (e.g., the `students` collection stores student records).

### 3.5 What is a Document?
A document is an individual record inside a collection.

```json
{
  "_id": ObjectId("65f123456789abcdef123456"),
  "name": "Rahul",
  "age": 21,
  "department": "CSE"
}
```

* The `_id` field uniquely identifies a document within its collection.
* If `_id` is omitted during insertion, MongoDB automatically generates an `ObjectId`.

---

## 04. MongoDB Local Connection

### Step 1: Start MongoDB Server
If installed as a Windows service, MongoDB starts automatically. Otherwise, open the Windows **Services** application and start the **MongoDB Server** service.

### Step 2: Connect using MongoDB Shell
Open CMD or PowerShell and run:

```bash
mongosh
```
By default, the shell connects to `mongodb://localhost:27017`.

### Step 3: Connect using Compass
1. Open MongoDB Compass.
2. Enter the local connection string: `mongodb://localhost:27017`
3. Click **Connect**.

### Anatomy of the Connection String
```text
mongodb://localhost:27017
```
* `mongodb://` – MongoDB connection protocol.
* `localhost` – The local machine address.
* `27017` – Default MongoDB Server port.

---

## 05. Creating a Database and Collection

MongoDB lazily creates databases and collections when data is first stored in them, unless they are explicitly created.

```javascript
// Switch to (or select) a database context
use CollegeDB

// Explicitly create a collection
db.createCollection("students")

// Show all databases
show dbs

// Show collections in the current database
show collections

// Insert the first document (triggers database/collection creation if not yet created)
db.students.insertOne({
    name: "Rahul",
    age: 21,
    department: "CSE"
})
```

---

## 06. MongoDB Atlas – Cloud Database

**MongoDB Atlas** is the fully managed cloud database service provided by MongoDB. It allows you to host and manage database deployments in the cloud for applications requiring network access.

* **Website:** [MongoDB Atlas](https://www.mongodb.com/products/platform/atlas-database)

### Creating a MongoDB Atlas Cluster
1. Open MongoDB Atlas and create an account.
2. Create a new **Project**.
3. Navigate to **Database** and click **Create** to build a database deployment.
4. Select your preferred cloud provider (AWS, GCP, Azure) and region.
5. Choose a suitable cluster tier (e.g., M0 Free Tier for learning).
6. Click **Create Deployment**.

### Creating a Database User
Navigate to:
```text
Security
   └── Database Access
             └── Add New Database User
```
* Create a username and strong password. This user is used by your application to authenticate with MongoDB.
* *Note: Your Atlas portal login and your database user credentials are completely separate.*

### Configuring Network Access
Navigate to:
```text
Security
   └── Network Access
             └── IP Access List
```
* MongoDB Atlas restricts which IP addresses can connect to your cluster.
* **Example:** `103.XX.XX.XX/32` (`/32` indicates a single specific IPv4 address).

### Connecting Atlas with Compass
1. Open your Atlas deployment and click **Connect**.
2. Select **MongoDB Compass** and copy the connection string.
3. Open Compass, paste the string, and replace `<username>` and `<password>` with your database user credentials.
4. Click **Connect**.

```text
mongodb+srv://username:password@cluster.example.mongodb.net/
```
> **Note:** `mongodb+srv://` uses DNS SRV records to automatically discover the MongoDB servers associated with the deployment.

---

## 07. MongoDB CRUD Operations

CRUD (**C**reate, **R**ead, **U**pdate, **D**elete) represents the four fundamental operations used in backend applications.

### Create
```javascript
// Insert a single document
db.students.insertOne({
    name: "Rahul",
    age: 21
})

// Insert multiple documents
db.students.insertMany([
    { name: "Amit", age: 22 },
    { name: "Riya", age: 20 }
])
```

### Read
```javascript
// Find all documents
db.students.find()

// Find a single matching document
db.students.findOne({
    name: "Rahul"
})
```

### Update
```javascript
// Update a single matching document
db.students.updateOne(
    { name: "Rahul" },
    { $set: { age: 23 } }
)
```

### Delete
```javascript
// Delete a single matching document
db.students.deleteOne({
    name: "Rahul"
})
```

---

## 08. MongoDB Operators

Operators enable filtering, comparing, and modifying documents.

### Comparison Operators

| Operator | Meaning |
| :--- | :--- |
| `$eq` | Equal to |
| `$ne` | Not equal to |
| `$gt` | Greater than |
| `$gte` | Greater than or equal to |
| `$lt` | Less than |
| `$lte` | Less than or equal to |
| `$in` | Matches any value specified in an array |
| `$nin` | Matches none of the values specified in an array |

```javascript
db.students.find({
    age: { $gt: 20 }
})
```

### Logical Operators

| Operator | Meaning |
| :--- | :--- |
| `$and` | Joins query clauses with a logical AND (all conditions must match) |
| `$or` | Joins query clauses with a logical OR (at least one condition must match) |
| `$not` | Inverts the effect of a query expression |
| `$nor` | Joins query clauses with a logical NOR (none of the conditions should match) |

```javascript
db.students.find({
    $or: [
        { age: 20 },
        { age: 22 }
    ]
})
```

### Update Operators

| Operator | Purpose |
| :--- | :--- |
| `$set` | Sets the value of a field |
| `$unset` | Removes the specified field from a document |
| `$inc` | Increments the value of a field by a specified amount |
| `$push` | Appends a specified value to an array |
| `$pull` | Removes all array elements that match a specified query |
| `$addToSet` | Adds elements to an array only if they do not already exist in the set |

---

## 09. MongoDB Indexing

An index improves query execution speed by preventing MongoDB from performing a full collection scan (`COLLSCAN`) for every query.

```javascript
// Create an ascending index on the email field (1 = ascending, -1 = descending)
db.students.createIndex({
    email: 1
})
```

### Types of Indexes
* **Single Field Index:** Indexes a single field.
* **Compound Index:** Indexes multiple fields together.
* **Multikey Index:** Indexes content stored in arrays.
* **Text Index:** Supports text search queries on string content.
* **Geospatial Index:** Supports queries for geospatial coordinate data.
* **Unique Index:** Ensures indexed fields do not store duplicate values.
* **TTL (Time-To-Live) Index:** Automatically removes documents after a specified period.

### Unique Index Example
```javascript
db.users.createIndex(
    { email: 1 },
    { unique: true }
)
```

> **Trade-off:** Indexes significantly improve read performance, but they require additional storage space and incur slight overhead during write operations (`insert`, `update`, `delete`).

---

## 10. MongoDB Aggregation

Aggregation processes data records through a multi-stage **aggregation pipeline** and returns computed results.

### Aggregation Pipeline Example
```javascript
db.students.aggregate([
    {
        $match: {
            age: { $gte: 18 }
        }
    },
    {
        $group: {
            _id: "$department",
            totalStudents: { $sum: 1 }
        }
    }
])
```

### Common Aggregation Stages

| Stage | Purpose |
| :--- | :--- |
| `$match` | Filters documents to pass only matching ones to the next stage |
| `$group` | Groups input documents by a specified identifier expression |
| `$sort` | Reorders the document stream by a specified sort key |
| `$project` | Reshapes each document (includes, excludes, or computes new fields) |
| `$limit` | Limits the number of documents passed to the next stage |
| `$skip` | Skips a specified number of documents |
| `$unwind` | Deconstructs an array field to output a document for each element |
| `$lookup` | Performs a left outer join to another collection in the same database |

---

## 11. MongoDB Relationships

MongoDB supports two primary data modeling patterns for handling relationships between entities.

### 1. Embedded Documents (Denormalized)
Related data is stored directly inside the same parent document.
* **Best when:** Related data is frequently accessed together and has a one-to-one or bounded one-to-few relationship.

```json
{
  "name": "Rahul",
  "address": {
    "city": "Kolkata",
    "state": "West Bengal"
  }
}
```

### 2. Referenced Documents (Normalized)
Related data is stored in separate collections, and one document references the `_id` of another.
* **Best when:** Data is shared across multiple entities, managed independently, or grows without bound.

```json
{
  "name": "Rahul",
  "departmentId": 501
}
```

---

## 12. Mongoose – MongoDB with Node.js

**Mongoose** is an ODM (Object Data Modeling) library for MongoDB and Node.js. It provides schema enforcement, built-in validation, type casting, and query building.

### Installation
```bash
npm install mongoose
```

### Database Connection
```javascript
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error(err));
```

### Creating a Schema & Model
```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        min: 18
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
```

### Basic CRUD Operations with Mongoose
```javascript
// Create
await User.create({
    name: "Rahul",
    email: "rahul@example.com",
    age: 21
});

// Read
const users = await User.find();

// Update
await User.findByIdAndUpdate(
    id,
    { age: 22 },
    { runValidators: true }
);

// Delete
await User.findByIdAndDelete(id);
```

---

## 13. MongoDB Security

Security must be integrated from the very beginning of backend development to protect sensitive user credentials and business data.

### 13.1 Network Access and IP Whitelisting
MongoDB Atlas controls access via IP whitelisting. Because ISPs frequently assign dynamic public IPs for local development, your connection may drop when your IP changes.

* **Local Development:** Add your current public IP (`103.XX.XX.XX/32`) and update it if it changes, or use a dedicated static IP.
* **Production:** Whitelist your backend server's static outbound IP addresses, or use private networking (VPC Peering / Private Endpoints).
* **Understanding `0.0.0.0/0`:** Allows connection attempts from **any** IPv4 address. Acceptable only for temporary testing—never use this as a standard production configuration.

### 13.2 Database Authentication
Never use your personal Atlas administrator account credentials inside your application code. Create a dedicated database user under **Security > Database Access**.

### 13.3 Role-Based Access Control (RBAC)
Assign permissions based on the **Principle of Least Privilege**—grant the application only the exact permissions it requires:
* `read` – Read-only access to data.
* `readWrite` – Read and modify data.
* `dbAdmin` – Administrative privileges for database management.

### 13.4 Password Hashing
**Never store user passwords in plain text.** Use a strong one-way cryptographic hashing algorithm like **bcrypt** or **Argon2**.

```bash
npm install bcrypt
```

```javascript
const bcrypt = require("bcrypt");

// Hashing a password before saving
const hashedPassword = await bcrypt.hash(password, 12);

// Comparing password during login
const isMatch = await bcrypt.compare(enteredPassword, user.password);
```

> **Note:** Hashing is a one-way process (irreversible), whereas encryption is two-way and can be reversed using a decryption key.

### 13.5 Encryption
* **Encryption in Transit:** Uses TLS/SSL to protect data traveling between your backend and MongoDB.
* **Encryption at Rest:** Protects stored database files and backups on disk (enabled by default in Atlas).
* **Client-Side Field Level Encryption (CSFLE):** Encrypts specific sensitive fields in the application before they ever reach the database server.
* **Queryable Encryption:** Allows equality/range queries on encrypted fields without exposing plaintext to the database server.

### 13.6 NoSQL Injection Prevention
NoSQL injection occurs when untrusted user input containing query operators (e.g., `{ "$ne": null }`) is passed directly into database queries.

```javascript
// ❌ UNSAFE: Blindly accepting query objects from request body
User.find(req.body);

// ✅ SAFER: Explicitly extracting and validating expected fields
const email = String(req.body.email);
const user = await User.findOne({ email: email });
```

**Best Practices:**
* Validate and sanitize all incoming user inputs.
* Enforce strict data types (e.g., using Zod, Joi, or Mongoose schemas).
* Never pass raw `req.body` or `req.query` objects directly into query filters.

### 13.7 Protecting Database Credentials
Never commit secrets, connection URIs, or API keys to version control (Git/GitHub).

**`.env` file:**
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.example.mongodb.net/myDatabase
```

**`.gitignore` file:**
```gitignore
node_modules/
.env
```

> **Emergency Action:** If credentials are ever accidentally exposed or pushed to a public repository, rotate/change the database user password immediately.

### 13.8 Backup and Recovery
* Enable automated backups in Atlas (depending on cluster tier).
* Understand retention policies and restrict access to backup snapshots.
* Periodically test restoring from backups—a backup is only reliable if it can be successfully restored.

### 13.9 Monitoring and Auditing
Actively monitor database metrics and logs for:
* Failed authentication attempts
* Slow queries and resource spikes (CPU, RAM, IOPS)
* Unusual query patterns or permission modifications

---

## 14. Important MongoDB Features

* **Replication:** Maintains multiple copies of data across replica sets to ensure high availability, redundancy, and automatic failover.
* **Sharding:** Horizontally partitions and distributes data across multiple servers to scale massive datasets.
* **Transactions:** Multi-document ACID transactions ensure that a group of operations either all succeed (`commit`) or all fail (`rollback`) together (e.g., financial transfers).
* **Change Streams:** Allows applications to subscribe to real-time data changes (inserts, updates, deletes) without polling.
* **GridFS:** Specification for storing and retrieving large files (images, videos, PDFs) that exceed the standard 16MB BSON document size limit.
* **Time Series Collections:** Optimized storage and querying for sequential time-based metrics (IoT sensors, server logs, financial ticks).
* **Geospatial Queries:** Native support for location-based queries (e.g., finding nearby stores or calculating distances).
* **Atlas Search:** Embedded Apache Lucene engine providing full-text search, fuzzy matching, and autocomplete.
* **Atlas Vector Search:** Enables similarity search over vector embeddings for AI applications, semantic search, and RAG (Retrieval-Augmented Generation) pipelines.

---

## 15. MongoDB Performance and Optimization

1. **Create targeted indexes** for frequently queried, sorted, and filtered fields.
2. **Avoid redundant or unused indexes** to save storage and preserve write speed.
3. **Use projections** (`.select()` or `{ field: 1 }`) to fetch only the fields your application needs.
4. **Implement pagination** (`skip`/`limit` or cursor-based pagination) rather than returning entire collections.
5. **Avoid unbounded arrays** and overly large documents to prevent document fragmentation and memory pressure.
6. **Monitor slow queries** via the Atlas Performance Advisor or database profiler.
7. **Leverage connection pooling** (handled automatically by official drivers and Mongoose) instead of opening a new connection per request.
8. **Design schemas around access patterns** (embed vs. reference based on how your app reads/writes data).
9. **Optimize aggregation pipelines** by placing `$match` and `$project` stages as early as possible.
10. **Analyze query plans** using `.explain("executionStats")`:

```javascript
db.students.find({
    department: "CSE"
}).explain("executionStats")
```

---

## 16. Production Deployment – MERN + MongoDB Atlas

### System Architecture

```text
          Users (Browser)
                 │
                 ▼
          React Frontend
                 │
                 │ HTTP / REST API Requests
                 ▼
       Node.js / Express API
                 │
                 │ MongoDB URI (TLS)
                 ▼
       MongoDB Atlas Cluster
```

### Environment Comparison

* **Local Development:**
  `React (localhost:5173)` ──▶ `Node.js (localhost:5000)` ──▶ `MongoDB Atlas`
* **Production:**
  `User Browser` ──▶ `Hosted React App` ──▶ `Hosted Node.js Backend` ──▶ `MongoDB Atlas Cluster`

### Production Connection Checklist
1. Deploy your Node.js backend service.
2. Create or select your production MongoDB Atlas deployment.
3. Create a dedicated application database user with least-privilege permissions.
4. Configure **Network Access** in Atlas.
5. Identify your backend hosting provider's **outbound public IP addresses** and whitelist them (or configure private networking).
6. Add the `MONGO_URI` connection string to your hosting provider's environment variables/secrets manager.
7. Connect via Mongoose or the native Node.js driver and verify database operations.

> **Why don't we whitelist every end-user's IP address?**  
> End-users interact solely with the React frontend, which communicates with your Node.js backend API. Only the backend server communicates directly with MongoDB, so only the backend's outbound network addresses require access to Atlas.

### Hosting Provider Note (e.g., Render)
* Check your hosting plan's documentation for **outbound static IP addresses**.
* Never assume the inbound domain/IP of your web service matches its outbound egress IP address.

---

## 17. Useful MongoDB Commands

```javascript
// List all databases
show dbs

// Switch to or create a database
use CollegeDB

// List all collections in the active database
show collections

// Insert a document
db.students.insertOne({ name: "Rahul" })

// Retrieve all documents in a collection
db.students.find()

// Count total documents in a collection
db.students.countDocuments()

// Create an ascending index
db.students.createIndex({ email: 1 })

// List all indexes on a collection
db.students.getIndexes()

// ⚠️ DESTRUCTIVE: Delete an entire collection
db.students.drop()

// ⚠️ DESTRUCTIVE: Delete the current database
db.dropDatabase()
```

> **Caution:** Always double-check your active database context before running destructive commands like `drop()` or `dropDatabase()`.

---

## References

* [MongoDB Official Documentation](https://www.mongodb.com/docs/)
* [MongoDB Atlas Platform](https://www.mongodb.com/products/platform/atlas-database)
* [MongoDB University (Free Courses)](https://learn.mongodb.com/)
* [Mongoose ODM Documentation](https://mongoosejs.com/docs/)
* [MongoDB Security Checklist](https://www.mongodb.com/docs/manual/administration/security-checklist/)