const mongoose = require('mongoose');

const SaleSchema = new mongoose.Schema({
    influencer: { type: mongoose.Schema.Types.ObjectId, ref: 'Influencer', required: true },
    amount: { type: Number, required: true },
    commission: { type: Number, required: true },
    customerEmail: String,
    productName: String,
    status: { type: String, enum: ['pending', 'completed', 'cancelled'], default: 'completed' },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Sale', SaleSchema);
