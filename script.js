// Load chatbot database
let chatbotData = [];

fetch("chatbot_data.json")
    .then(response => response.json())
    .then(data => {
        chatbotData = data.faq;
        console.log("Database Loaded");
    });

// Chat popup controls
const chatBtn = document.getElementById("chatBtn");
const chatPopup = document.getElementById("chatPopup");
const closeChat = document.getElementById("closeChat");

chatBtn.addEventListener("click", () => {
    chatPopup.classList.toggle("hidden");
});

closeChat.addEventListener("click", () => {
    chatPopup.classList.add("hidden");
});

// Chat elements
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

// Send Message Function
function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") return;

    // User Message
    const userMsg = document.createElement("div");

    userMsg.className =
        "bg-purple-900 text-white p-3 rounded-lg ml-auto w-fit max-w-[80%] mb-3";

    userMsg.textContent = message;

    chatMessages.appendChild(userMsg);

    userInput.value = "";

    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Typing Indicator
    const typingDiv = document.createElement("div");

    typingDiv.id = "typing";

    typingDiv.className =
        "bg-white p-3 rounded-lg shadow w-fit mb-3";

    typingDiv.innerHTML =
        `<span class="animate-pulse">● ● ●</span>`;

    chatMessages.appendChild(typingDiv);

    // Bot Reply
    setTimeout(() => {

        const typing = document.getElementById("typing");

        if (typing) {
            typing.remove();
        }

        const botMsg = document.createElement("div");

        botMsg.className =
            "bg-white p-3 rounded-lg shadow w-fit max-w-[80%] mb-3";

        let reply =
            "Sorry, I don't have information about that.";

        const msg = message.toLowerCase();

        chatbotData.forEach(item => {

            if (msg.includes(item.question.toLowerCase())) {
                reply = item.answer;
            }

        });

        botMsg.textContent = reply;

        chatMessages.appendChild(botMsg);

        chatMessages.scrollTop =
            chatMessages.scrollHeight;

    }, 1500);
}

// Send button click
sendBtn.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        sendMessage();
    }

});