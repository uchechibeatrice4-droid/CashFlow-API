CashFlow API – Personal Expense Tracker

Project Description

CashFlow API is a backend REST API that helps users manage their finances by recording income and expenses and calculating their financial balance.

Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv

Installation and Setup

1. Clone this repository:

git clone https://github.com/uchechibeatrice4-droid/CashFlow-API.git

2. Navigate into the project folder:

cd CashFlow-API

3. Install dependencies:

npm install

4. Create a ".env" file in the project root:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Replace the MongoDB connection string with your own.

5. Start the development server:

npm run dev

The API runs at:

"http://localhost:5000"

API Endpoints

Base URL: "http://localhost:5000/api/transactions"

Method| Endpoint| Description
POST| "/"| Create a transaction
GET| "/"| Retrieve all transactions
GET| "/:id"| Retrieve a transaction by ID
PUT| "/:id"| Update a transaction
DELETE| "/:id"| Delete a transaction
GET| "/summary"| Get income, expenses and balance

Testing the API

Use Postman to test the endpoints.

1. Create a transaction

POST "/api/transactions"

Example JSON body:

{
  "title": "Salary",
  "amount": 150000,
  "type": "income",
  "category": "Work"
}

2. Retrieve all transactions

GET "/api/transactions"

3. Retrieve one transaction

GET "/api/transactions/:id"

Replace ":id" with the transaction's MongoDB ID.

4. Update a transaction

PUT "/api/transactions/:id"

Send the updated transaction details in the JSON body.

5. Delete a transaction

DELETE "/api/transactions/:id"

6. Get financial summary

GET "/api/transactions/summary"

Returns total income, total expenses and the remaining balance.

Database

The project uses MongoDB Atlas to store transaction records.

Each transaction contains:

- Title
- Amount
- Type (income or expense)
- Category
- Date

Author
Uchechi Peter
CashFlow API – Personal Expense Tracker Project.