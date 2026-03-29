const input = document.getElementById("message");
const chatBox = document.getElementById("chat-box");

// ENTER key support
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

function sendMessage() {
    let text = input.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    input.value = "";

    setTimeout(() => {
        let reply = getBotReply(text);
        addMessage(reply, "bot");
    }, 600);
}

// Add message to UI
function addMessage(text, type) {
    let msg = document.createElement("div");
    msg.classList.add("message", type);
    msg.innerText = text + " (" + getTime() + ")";
    chatBox.appendChild(msg);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Time
function getTime() {
    let now = new Date();
    return now.getHours() + ":" + now.getMinutes().toString().padStart(2, '0');
}

// Smarter bot replies
function getBotReply(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi"))
        return "Hey 👋 How can I help you?";

    if (msg.includes("your name"))
        return "I'm your smart assistant 🤖";

    if (msg.includes("how are you"))
        return "I'm doing great! What about you?";

    if (msg.includes("project"))
        return "You can build projects like chat apps, portfolios, or e-commerce 🔥";

    if (msg.includes("bye"))
        return "Goodbye! Have a great day 😊";

    return "Hmm 🤔 I’m still learning! Try something else.";
}