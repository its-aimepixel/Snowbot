const chatbox = document.getElementById("chatbox");
const userInput = document.getElementById("userInput");

function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;

  addMessage("user", msg);
  userInput.value = "";

  // Simulated bot response (can be replaced with real API later)
  setTimeout(() => {
    const reply = generateReply(msg);
    addMessage("bot", reply);
  }, 500);
}

function addMessage(sender, text) {
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender}`;
  messageDiv.textContent = text;
  chatbox.appendChild(messageDiv);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function generateReply(input) {
  const lowercase = input.toLowerCase();

  if (lowercase.includes("hello") || lowercase.includes("hi")) {
    return "Hello! I'm Snowbot ⛄, your snowy helper!";
  } else if (lowercase.includes("help")) {
    return "Sure! Ask me anything – studies, ideas, or tips!";
  } else if (lowercase.includes("weather")) {
    return "It's always snowy in my world ❄️ But you can check live weather on Google!";
  } else {
    return "I'm here to help, even if I didn’t understand that fully 😊";
  }
}
