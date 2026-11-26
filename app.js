const dns = require('dns');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const transactionRoutes = require('./routes/transactionRoutes');
const authRoutes = require('./routes/authRoutes');


// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express
const app = express();

// Middleware to read JSON data
app.use(express.json());

// Use transaction routes
app.use('/api/transactions', transactionRoutes);

// Use authentication routes
app.use('/api/auth', authRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('CashFlow API is running...');
});   

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});