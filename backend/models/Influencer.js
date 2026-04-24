const mongoose = require('mongoose');

const InfluencerSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    referralCode: { type: String, required: true, unique: true },
    bio: String,
    socialLinks: {
        instagram: String,
        twitter: String,
        youtube: String
    },
    totalEarnings: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'suspended'], default: 'active' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Influencer', InfluencerSchema);
