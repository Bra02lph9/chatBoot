// openai.js
require('dotenv').config(); // load .env variables

const OpenAIAPIKey = process.env.OPENAI_API_KEY;

class OpenAIAPI {
    static async generateResponse(userMessage) {
        const endpoint = 'https://api.openai.com/v1/chat/completions';

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OpenAIAPIKey}`,
                },
                body: JSON.stringify({
                    model: 'gpt-3.5-turbo',
                    messages: [{ role: 'user', content: userMessage }],
                    max_tokens: 150,
                }),
            });

            const data = await response.json();
            console.log('OpenAI API response:', data);

            return data?.choices?.[0]?.message?.content?.trim() 
                || "Sorry, I couldn't understand that.";
        } catch (error) {
            console.error('Error calling OpenAI API:', error);
            return "Sorry, something went wrong with the API.";
        }
    }
}

module.exports = { OpenAIAPI };
