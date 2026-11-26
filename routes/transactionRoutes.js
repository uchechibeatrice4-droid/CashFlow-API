const express = require('express');
const router = express.Router();

// Import controller functions
const {
    createTransaction,
    getAllTransactions,
    getTransactionSummary,
    getMonthlySummary,
    getSingleTransaction,
    updateTransaction,
    deleteTransaction
} = require('../controllers/transactionController');

// Import authentication middleware
const protect = require('../middleware/authMiddleware');

// Protect all transaction routes
router.use(protect);

// Routes without an ID
router.route('/')
    .post(createTransaction)
    .get(getAllTransactions);

// Financial summary
router.get('/summary', getTransactionSummary);
router.get('/monthly-summary', getMonthlySummary);

// Routes with an ID
router.route('/:id')
    .get(getSingleTransaction)
    .put(updateTransaction)
    .delete(deleteTransaction);

module.exports = router;