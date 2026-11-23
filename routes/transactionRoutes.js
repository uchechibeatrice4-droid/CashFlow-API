const express = require('express');
const Transaction = require('../models/Transaction');
const router = express.Router();


router.post('/', async (req, res) => {

    try {
        //       Create A New Transaction
        const newTransaction = new Transaction({
            title: req.body.title,
            amount: req.body.amount,
            type: req.body.type,
            category: req.body.category,
            date: req.body.date
        });

        // Saving The Transaction To The Database
        const savedTransaction = await newTransaction.save();

        // Sending A Response Back To The Client
        res.status(201).json({
            message: 'Transaction created successfully',
            transaction: savedTransaction
        });

    } catch (error) {

        res.status(500).json({
            message: 'Failed to create transaction',
            error: error.message
        });

    }

});

          // Get All Transactions
router.get('/', async (req, res) => {

    try {

        const transactions = await Transaction.find();

        res.status(200).json({
            message: 'Transactions retrieved successfully',
            count: transactions.length,
            transactions: transactions
        });

    } catch (error) {

        res.status(500).json({
            message: 'Failed to retrieve transactions',
            error: error.message
        });

    }

});


// Get financial summary
router.get('/summary', async (req, res) => {
    try {
        const income = await Transaction.aggregate([
            { $match: { type: 'income' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        const expenses = await Transaction.aggregate([
            { $match: { type: 'expense' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        const totalIncome = income[0]?.total || 0;
        const totalExpenses = expenses[0]?.total || 0;

        res.status(200).json({
            totalIncome,
            totalExpenses,
            balance: totalIncome - totalExpenses
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to generate summary',
            error: error.message
        });
    }
});


               // Get A Single Transaction
router.get('/:id', async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({
                message: 'Transaction not found'
            });
        }

        res.status(200).json(transaction);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve transaction',
            error: error.message
        });
    }
});


// Update a transaction
router.put('/:id', async (req, res) => {
    try {
        const transaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!transaction) {
            return res.status(404).json({
                message: 'Transaction not found'
            });
        }

        res.status(200).json({
            message: 'Transaction updated successfully',
            transaction
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to update transaction',
            error: error.message
        });
    }
});


// Delete a transaction
router.delete('/:id', async (req, res) => {
    try {
        const transaction = await Transaction.findByIdAndDelete(req.params.id);

        if (!transaction) {
            return res.status(404).json({
                message: 'Transaction not found'
            });
        }

        res.status(200).json({
            message: 'Transaction deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete transaction',
            error: error.message
        });
    }
});

module.exports = router;
