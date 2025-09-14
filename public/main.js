const chatLog = document.getElementById('chat-log');
const userInput = document.getElementById('user-input');

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Display user's message
    displayMessage('user', message);

    // Call backend API to get chatbot's response
    getChatbotResponse(message);

    // Clear input
    userInput.value = '';
}

function displayMessage(sender, message) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', sender);

    const messageParagraph = document.createElement('p');
    messageParagraph.innerText = message;

    messageElement.appendChild(messageParagraph);
    chatLog.appendChild(messageElement);

    // Scroll to bottom
    chatLog.scrollTop = chatLog.scrollHeight;
}

async function getChatbotResponse(userMessage) {
    try {
        const response = await fetch('/api/chat', {  // Make sure your server route matches this
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: userMessage }),
        });

        const data = await response.json();

        // Display chatbot response
        displayMessage('chatbot', data.reply);

    } catch (error) {
        console.error('Error:', error);
        displayMessage('chatbot', "Sorry, something went wrong.");
    }
}
