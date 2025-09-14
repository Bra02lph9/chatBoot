const express = require('express');
const path = require('path');
const { OpenAIAPI } = require('./openai');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Chatbot API
app.post('/api/chat', async (req, res) => {
    const userMessage = req.body.message;

    try {
        const reply = await OpenAIAPI.generateResponse(userMessage);
        res.json({ reply });
    } catch (error) {
        console.error('Error in /api/chat:', error);
        res.status(500).json({ reply: "Sorry, something went wrong with the API." });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
