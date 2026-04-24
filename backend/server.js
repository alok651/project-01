const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');
const { spawn } = require('child_process');


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/influencer_db')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Models
const User = require('./models/User');
const Influencer = require('./models/Influencer');
const Sale = require('./models/Sale');
const Payment = require('./models/Payment');

// OpenAI Config
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Routes
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Get Influencer Insights (AI Implementation)
app.post('/api/ai/insights', async (req, res) => {
    try {
        const { salesData, influencerName } = req.body;
        
        // Simulate AI Insights if API key is missing for demo purposes
        if (!process.env.OPENAI_API_KEY) {
            return res.json({
                insights: `Hello ${influencerName}, based on your recent sales, your conversion rate is up 15%. Focus on promoting lifestyle products during weekends for maximum impact.`
            });
        }

        const completion = await openai.chat.completions.create({
            messages: [{ 
                role: "system", 
                content: "You are a sales performance analyst. Analyze the following sales data and provide actionable growth insights for the influencer." 
            }, {
                role: "user",
                content: JSON.stringify(salesData)
            }],
            model: "gpt-3.5-turbo",
        });

        res.json({ insights: completion.choices[0].message.content });
    } catch (error) {
        console.error('AI Insight Error:', error);
        res.status(500).json({ error: error.message || 'Failed to generate insights' });
    }
});

// Basic Sales Tracking
app.get('/api/sales/:influencerId', async (req, res) => {
    try {
        const sales = await Sale.find({ influencer: req.params.influencerId }).sort({ date: -1 });
        res.json(sales);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ML Prediction (Python Integration)
app.post('/api/ml/predict', (req, res) => {
    const { salesData } = req.body;
    const pythonProcess = spawn('python', ['ml_service.py']);

    pythonProcess.stdin.write(JSON.stringify(salesData));
    pythonProcess.stdin.end();

    let dataString = '';
    pythonProcess.stdout.on('data', (data) => {
        dataString += data.toString();
    });

    pythonProcess.on('close', (code) => {
        try {
            const prediction = JSON.parse(dataString);
            res.json(prediction);
        } catch (error) {
            res.status(500).json({ error: 'ML Prediction failed' });
        }
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
