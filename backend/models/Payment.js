const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
    influencer: { type: mongoose.Schema.Types.ObjectId, ref: 'Influencer', required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    transactionId: String,
    payoutMethod: String,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', PaymentSchema);
