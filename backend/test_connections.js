const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

async function testConnections() {
    console.log("Testing MongoDB Connection...");
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("✅ MongoDB Connection Successful!");
        mongoose.connection.close();
    } catch (error) {
        console.error("❌ MongoDB Connection Failed:", error.message);
    }

    console.log("\nTesting AI API Endpoint...");
    try {
        const response = await fetch('http://localhost:5000/api/ai/insights', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                influencerName: 'TestUser', 
                salesData: [{ productName: 'Test Product', amount: 100 }] 
            })
        });
        
        const data = await response.json();
        
        if (response.ok && data.insights) {
            console.log("✅ AI API Test Successful!");
            console.log("Response:", data.insights);
        } else {
            console.error("❌ AI API Test Failed. Status:", response.status);
            console.error("Data:", data);
        }
    } catch (error) {
        console.error("❌ AI API Request Failed:", error.message);
    }
}

testConnections();
