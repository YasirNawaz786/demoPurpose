const userEmail = localStorage.getItem("userEmail") || "user@test.com";

async function loadChat() {
  const res = await fetch(`http://localhost:5000/api/chat/${userEmail}`);
  const chats = await res.json();

  const box = document.getElementById("chatMessages");
  box.innerHTML = "";

  chats.forEach(c => {
    const div = document.createElement("div");
    div.className = c.sender === "user" ? "text-right mb-1" : "text-left mb-1";
    div.innerHTML = `<span class="px-2 py-1 rounded bg-${
      c.sender === "user" ? "blue" : "gray"
    }-600">${c.message}</span>`;
    box.appendChild(div);
  });

  box.scrollTop = box.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("chatInput");
  if (!input.value.trim()) return;

  await fetch("http://localhost:5000/api/chat/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: userEmail,
      message: input.value,
      sender: "user"
    })
  });

  input.value = "";
  loadChat();
}

// Auto refresh
setInterval(loadChat, 3000);
loadChat();
