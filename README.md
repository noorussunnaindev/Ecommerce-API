# Ecommerce User API

A Node.js + Express backend for E-commerce user management using PostgreSQL.

## Features
- POST `/users` endpoint to create users
- PostgreSQL integration
- Real integration tests with Jest & Supertest
- Environment variable support with dotenv
- GitHub Actions CI with PostgreSQL service

## Requirements
- Node.js 20+
- PostgreSQL 13+

## Setup Instructions

### 1. Clone the repository
```
git clone <your-repo-url>
cd ecommerce-user-api
```

### 2. Install dependencies
```
npm install
```

### 3. Create PostgreSQL database and table
Start PostgreSQL and run:
```
CREATE DATABASE ecommerce_test;
\c ecommerce_test
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);
```

### 4. Configure environment variables
Copy `.env.example` to `.env` and update if needed:
```
cp .env.example .env
```

### 5. Run the server
```
npm start
```

### 6. Run in development mode (with nodemon)
```
npm run dev
```

### 7. Run tests
```
npm test
```

## API Endpoint

### POST /users
- **Body:** `{ "name": "User Name", "email": "user@example.com" }`
- **Response:** `201 Created` with user JSON

## GitHub Actions CI
- Runs on every push
- Uses PostgreSQL service
- Runs integration tests

---

**Happy coding!**
