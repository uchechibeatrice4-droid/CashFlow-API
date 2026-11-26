const Transaction = require('../models/Transaction');

// Create a new transaction
const createTransaction = async (req, res) => {
    try {
        const newTransaction = new Transaction({
            title: req.body.title,
            amount: req.body.amount,
            type: req.body.type,
            category: req.body.category,
            date: req.body.date,

            // Attach the logged-in user's ID
            user: req.user._id
        });

        const savedTransaction = await newTransaction.save();

        res.status(201).json({
            message: 'Transaction created successfully',
            transaction: savedTransaction
        });

    } catch (error) {
        res.status(400).json({
            message: 'Failed to create transaction',
            error: error.message
        });
    }
};


// Get all transactions belonging to the logged-in user
const getAllTransactions = async (req, res) => {
    try {
        const filter = {
            user: req.user._id
        };

        // Filter by category
        if (req.query.category) {
            filter.category = req.query.category.trim();
        }

        // Filter by month and year
        if (req.query.month && req.query.year) {
            const month = Number(req.query.month);
            const year = Number(req.query.year);

            if (
                !Number.isInteger(month) ||
                month < 1 ||
                month > 12 ||
                !Number.isInteger(year) ||
                year < 2000
            ) {
                return res.status(400).json({
                    message: 'Please provide a valid month and year'
                });
            }

            const startDate = new Date(year, month - 1, 1);
            const endDate = new Date(year, month, 1);

            filter.date = {
                $gte: startDate,
                $lt: endDate
            };
        }

        const transactions = await Transaction.find(filter)
            .sort({ date: -1 });

        res.status(200).json({
            message: 'Transactions retrieved successfully',
            count: transactions.length,
            transactions
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve transactions',
            error: error.message
        });
    }
};


// Get financial summary for the logged-in user
const getTransactionSummary = async (req, res) => {
    try {
        const summary = await Transaction.aggregate([
            {
                $match: {
                    user: req.user._id
                }
            },
            {
                $group: {
                    _id: null,

                    totalIncome: {
                        $sum: {
                            $cond: [
                                { $eq: ['$type', 'income'] },
                                '$amount',
                                0
                            ]
                        }
                    },

                    totalExpenses: {
                        $sum: {
                            $cond: [
                                { $eq: ['$type', 'expense'] },
                                '$amount',
                                0
                            ]
                        }
                    }
                }
            }
        ]);

        const totalIncome = summary[0]?.totalIncome || 0;
        const totalExpenses = summary[0]?.totalExpenses || 0;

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
};

const getMonthlySummary = async (req, res) => {
    try {
        const month = Number(req.query.month);
        const year = Number(req.query.year);

        // Validate month and year
        if (
            !Number.isInteger(month) ||
            month < 1 ||
            month > 12 ||
            !Number.isInteger(year) ||
            year < 2000
        ) {
            return res.status(400).json({
                message: 'Please provide a valid month and year'
            });
        }

        // Get the beginning and end of the selected month
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 1);

        // Calculate totals using MongoDB aggregation
        const summary = await Transaction.aggregate([
            {
                $match: {
                    user: req.user._id,
                    date: {
                        $gte: startDate,
                        $lt: endDate
                    }
                }
            },
            {
                $group: {
                    _id: null,

                    totalIncome: {
                        $sum: {
                            $cond: [
                                { $eq: ['$type', 'income'] },
                                '$amount',
                                0
                            ]
                        }
                    },

                    totalExpenses: {
                        $sum: {
                            $cond: [
                                { $eq: ['$type', 'expense'] },
                                '$amount',
                                0
                            ]
                        }
                    }
                }
            }
        ]);

        const totalIncome = summary[0]?.totalIncome || 0;
        const totalExpenses = summary[0]?.totalExpenses || 0;

        res.status(200).json({
            month,
            year,
            totalIncome,
            totalExpenses,
            balance: totalIncome - totalExpenses
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to generate monthly summary',
            error: error.message
        });
    }
};


// Get one transaction belonging to the logged-in user
const getSingleTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!transaction) {
            return res.status(404).json({
                message: 'Transaction not found'
            });
        }

        res.status(200).json(transaction);

    } catch (error) {
        res.status(400).json({
            message: 'Failed to retrieve transaction',
            error: error.message
        });
    }
};


// Update a transaction belonging to the logged-in user
const updateTransaction = async (req, res) => {
    try {
        // Only allow these fields to be updated
        const updates = {};

        ['title', 'amount', 'type', 'category', 'date'].forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'Please provide at least one field to update'
            });
        }

        const transaction = await Transaction.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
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
        res.status(400).json({
            message: 'Failed to update transaction',
            error: error.message
        });
    }
};


// Delete a transaction belonging to the logged-in user
const deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!transaction) {
            return res.status(404).json({
                message: 'Transaction not found'
            });
        }

        res.status(200).json({
            message: 'Transaction deleted successfully'
        });

    } catch (error) {
        res.status(400).json({
            message: 'Failed to delete transaction',
            error: error.message
        });
    }
};


// Export all controller functions
module.exports = {
    createTransaction,
    getAllTransactions,
    getTransactionSummary,
    getMonthlySummary,
    getSingleTransaction,
    updateTransaction,
    deleteTransaction
};