const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, 'Transaction title is required'],
        trim: true
    },

    amount: {
        type: Number,
        required: [true, 'Amount is required'],
        min: [1, 'Amount must be greater than zero']
    },

    type: {
        type: String,
        required: [true, 'Transaction type is required'],
        enum: ['income', 'expense']
    },

    category: {
        type: String,
        required: [true, 'Category is required'],
        trim: true
    },

    date: {
        type: Date,
        default: Date.now
    },

    // The user who created this transaction
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);