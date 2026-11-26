CashFlow API – Personal Expense Tracker

A RESTful backend API built with Node.js, Express.js and MongoDB to help users manage their personal finances by recording income and expenses, tracking transactions and viewing financial summaries.

Features

- User registration and login
- Password hashing using bcrypt
- JWT authentication and protected routes
- Create, retrieve, update and delete transactions
- User-specific transaction access and privacy
- Transaction validation
- Filter transactions by category
- Filter transactions by month and year
- Sort transactions by date
- Overall financial summary
- Monthly financial summary using MongoDB aggregation

Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- dotenv

Project Setup

1. Clone the repository

git clone https://github.com/uchechibeatrice4-droid/CashFlow-API.git

2. Navigate into the project folder

cd CashFlow-API

3. Install dependencies

npm install

4. Configure environment variables

Create a ".env" file in the root directory and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d

Replace the placeholder values with your own credentials.

Important: Never upload your ".env" file to GitHub.

5. Start the development server

npm run dev

The API runs on:

http://localhost:5000

API Endpoints

Authentication

Method| Endpoint| Description
POST| "/api/auth/register"| Register a new user
POST| "/api/auth/login"| Login and receive JWT

Transactions

All transaction endpoints require JWT authentication.

Method| Endpoint| Description
POST| "/api/transactions"| Create a transaction
GET| "/api/transactions"| Get all user transactions
GET| "/api/transactions/:id"| Get a single transaction
PUT| "/api/transactions/:id"| Update a transaction
DELETE| "/api/transactions/:id"| Delete a transaction
GET| "/api/transactions/summary"| Get overall financial summary
GET| "/api/transactions/monthly-summary?month=11&year=2026"| Get monthly financial summary

Transaction Filters

Filter by category:

GET /api/transactions?category=salary

Filter by month and year:

GET /api/transactions?month=11&year=2026

Authentication

After logging in, copy the JWT token returned by the API.

For protected transaction requests, include it in the Authorization header:

Authorization: Bearer YOUR_JWT_TOKEN

Each user can only access their own transactions.

Financial Summary

The API calculates:

- Total income
- Total expenses
- Balance

Financial summaries are calculated using MongoDB aggregation.

Testing

API endpoints can be tested using Postman.

Author

Uchechi Peter

GitHub: "uchechibeatrice4-droid" (https://github.com/uchechibeatrice4-droid)