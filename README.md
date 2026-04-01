# Finance Backend API

A RESTful API for managing financial records with role-based access control. Built with **Express.js**, **TypeScript**, **Prisma ORM**, and **SQLite**.

---

## Features

- **Authentication**: JWT-based authentication with secure password hashing (bcrypt)
- **Authorization**: Role-based access control (RBAC) with three user roles
- **Record Management**: CRUD operations for financial records (income/expense)
- **Summary Reports**: Generate financial summaries and analytics
- **Data Persistence**: SQLite database with Prisma ORM
- **Type Safety**: Fully typed with TypeScript
- **Error Handling**: Centralized error handling middleware
- **CORS Enabled**: Cross-origin resource sharing support

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Express.js] | [TypeScript] | [Prisma] | [SQLite] | [JWT] | [bcryptjs] |

---

## Project Structure

```
finance-backend/
├── prisma/
│   ├── schema.prisma      # Database schema definition
│   └── dev.db             # SQLite database file
├── src/
│   ├── controllers/       # Business logic handlers
│   │   ├── authController.ts
│   │   ├── recordController.ts
│   │   ├── summaryController.ts
│   │   └── userController.ts
│   ├── middlewares/       # Express middlewares
│   │   ├── authMiddleware.ts
│   │   └── errorHandler.ts
│   ├── routes/            # API route definitions
│   │   ├── authRoutes.ts
│   │   ├── recordRoutes.ts
│   │   ├── summaryRoutes.ts
│   │   └── userRoutes.ts
│   ├── utils/             # Utility modules
│   │   └── db.ts          # Prisma client instance
│   └── index.ts           # Application entry point
├── package.json
├── tsconfig.json
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

Install dependencies:

   ```bash
   npm install
   ```

### Database Setup

1. Generate Prisma Client:

   ```bash
   npx prisma generate
   ```

2. Apply database migrations:

   ```bash
   npx prisma migrate dev --name init
   ```

   > **Note:** The SQLite database (`prisma/dev.db`) will be created automatically.

### Running the Server

**Development mode** (with auto-reload):

```bash
npm run dev
```

**Production build**:

```bash
npm run build
```

The server will start on `http://localhost:3000` by default (or the port specified in `PORT` environment variable).

---

## API Documentation

### Base URL

```
http://localhost:3000/api
```

### Response Format

All API responses are in JSON format.

---

### Authentication

#### Register a new user

```http
POST /api/auth/register
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "role": "VIEWER"  // Optional: VIEWER, ANALYST, or ADMIN (default: VIEWER)
}
```

**Response:**

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "role": "VIEWER"
}
```

#### Login

```http
POST /api/auth/login
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Users

> **Authorization:** Requires `ADMIN` role

#### Get all users

```http
GET /api/users
```

#### Update a user

```http
PUT /api/users/:id
```

**Request Body:**

```json
{
  "status": "ACTIVE"
}
```

---

### Records

> **Authorization:** JWT token required (Bearer token)

#### Get all records

```http
GET /api/records
```

**Query Parameters (optional):**

| Parameter | Description |
|-----------|-------------|
| `type` | Filter by type (`income` or `expense`) |
| `category` | Filter by category |

**Permissions:** VIEWER, ANALYST, ADMIN

**Response:**

```json
[
  {
    "id": "uuid",
    "amount": 1000.00,
    "type": "income",
    "category": "salary",
    "date": "2024-01-01T00:00:00.000Z",
    "notes": "Monthly salary",
    "userId": "uuid"
  }
]
```

#### Create a new record

```http
POST /api/records
```

**Request Body:**

```json
{
  "amount": 1000.00,
  "type": "income",
  "category": "salary",
  "date": "2024-01-01",
  "notes": "Monthly salary"  // Optional
}
```

**Permissions:** ADMIN only

#### Update a record

```http
PUT /api/records/:id
```

**Request Body:**

```json
{
  "amount": 1200.00,
  "category": "bonus"
}
```

**Permissions:** ADMIN only

#### Delete a record

```http
DELETE /api/records/:id
```

**Permissions:** ADMIN only

---

### Summary

> **Authorization:** JWT token required

#### Get financial summary

```http
GET /api/summary
```

**Permissions:** ANALYST, ADMIN

**Response:**

```json
{
  "totalIncome": 5000.00,
  "totalExpense": 2000.00,
  "balance": 3000.00
}
```

---

## Role-Based Access Control

The API implements three user roles with different permission levels:

| Role | Description | Permissions |
|------|-------------|-------------|
| **VIEWER** | Can view records only | Read-only access to records |
| **ANALYST** | Can view records and summaries | Read records + Generate summaries |
| **ADMIN** | Full system access | All operations (CRUD) + User management |

### Permission Matrix

| Endpoint | VIEWER | ANALYST | ADMIN |
|----------|--------|---------|-------|
| `GET /api/records` | ✅ | ✅ | ✅ |
| `POST /api/records` | ❌ | ❌ | ✅ |
| `PUT /api/records/:id` | ❌ | ❌ | ✅ |
| `DELETE /api/records/:id` | ❌ | ❌ | ✅ |
| `GET /api/summary` | ❌ | ✅ | ✅ |
| `GET /api/users` | ❌ | ❌ | ✅ |
| `PUT /api/users/:id` | ❌ | ❌ | ✅ |

---

## Environment Variables

Create a `.env` file in the root directory to customize configuration:

```env
# Required
DATABASE_URL="file:./prisma/dev.db"

# Optional (defaults shown)
PORT=3000
JWT_SECRET=supersecret
```

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | Prisma database connection string | `file:./prisma/dev.db` |
| `PORT` | Server port | `3000` |
| `JWT_SECRET` | Secret key for JWT signing | `supersecret` |

---

## Database Schema

### User Model

| Field | Type | Description |
|-------|------|-------------|
| `id` | String (UUID) | Primary key |
| `email` | String | Unique email address |
| `password` | String | Hashed password |
| `role` | String | User role (VIEWER/ANALYST/ADMIN) |
| `status` | String | Account status (ACTIVE/INACTIVE) |
| `records` | Record[] | Associated financial records |

### Record Model

| Field | Type | Description |
|-------|------|-------------|
| `id` | String (UUID) | Primary key |
| `amount` | Float | Transaction amount |
| `type` | String | Type (income/expense) |
| `category` | String | Category label |
| `date` | DateTime | Transaction date |
| `notes` | String? | Optional notes |
| `userId` | String | Foreign key (User) |

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |

---
---

##  Design Decisions & Trade-offs

To ensure a clean, maintainable, and scalable backend, the following architectural decisions were made:

1. **Separation of Concerns:** The application strictly separates routing, middleware (auth/RBAC), and controllers (business logic). This makes the codebase easier to test and expand in the future.
2. **Prisma ORM over Raw SQL:** Prisma was chosen for its strict type safety. Catching schema mismatches at compile-time prevents runtime crashes, which is critical for handling sensitive financial data.
3. **In-Memory vs. Database Aggregation (Trade-off):** For the `/api/summary` dashboard logic, the current implementation fetches records and aggregates them in the Node.js controller. For a production system with millions of rows, this is a trade-off. The ideal scalable solution would utilize Prisma's native `groupBy` and `aggregate` database functions to offload the calculation to the database engine.
4. **SQLite for Assessment:** SQLite was chosen specifically to make the reviewer's setup process completely frictionless. Because Prisma is database-agnostic, this system can be migrated to a production PostgreSQL instance by changing a single line in the `schema.prisma` file.

---