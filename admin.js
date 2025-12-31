async function loadAdminData() {
  // USERS
  const usersRes = await fetch("http://localhost:5000/api/admin/users");
  const users = await usersRes.json();

  document.getElementById("usersList").innerHTML =
    users.map(u =>
      `<li>${u.email} | Balance: ${u.balance} | ${u.frozen ? "Frozen" : "Active"}</li>`
    ).join("");

  // TRADES
  const tradesRes = await fetch("http://localhost:5000/api/admin/trades");
  const trades = await tradesRes.json();

  document.getElementById("tradesList").innerHTML =
    trades.map(t =>
      `<li>${t.type} ${t.symbol || ""} @ ${t.open}</li>`
    ).join("");
}

// ADD FUND
async function addFund() {
  const email = document.getElementById("fundEmail").value.trim().toLowerCase();

  const amount = document.getElementById("fundAmount").value;

  const res = await fetch("http://localhost:5000/api/admin/add-fund", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, amount })
  });

  const data = await res.json();
  alert(data.message + " | New Balance: " + data.balance);
  loadAdminData();
}

// REMOVE FUND
async function removeFund() {
  const email = document.getElementById("fundEmail").value;
  const amount = document.getElementById("fundAmount").value;

  const res = await fetch("http://localhost:5000/api/admin/remove-fund", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, amount })
  });

  const data = await res.json();
  alert(data.message + " | New Balance: " + data.balance);
  loadAdminData();
}

loadAdminData();
async function freezeTrade(freeze) {
  const email = document
    .getElementById("freezeEmail")
    .value.trim()
    .toLowerCase();

  const res = await fetch("http://localhost:5000/api/admin/trade-freeze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, freeze })
  });

  const data = await res.json();
  alert(data.message);
  loadAdminData();
}


async function postAnnouncement() {
  const message = document
    .getElementById("announcementText")
    .value.trim();

  if (!message) {
    alert("Please write an announcement");
    return;
  }

  const res = await fetch("http://localhost:5000/api/admin/announcement", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });

  const data = await res.json();
  alert(data.message);

  document.getElementById("announcementText").value = "";
}
let selectedUser = null;

// LOAD USERS FROM CHAT
async function loadUsers() {
  const res = await fetch("http://localhost:5000/api/chat/user@test.com");
  const chats = await res.json();

  const users = [...new Set(chats.map(c => c.email))];
  const list = document.getElementById("userList");

  list.innerHTML = "";
  users.forEach(email => {
    const li = document.createElement("li");
    li.className = "cursor-pointer mb-2 hover:text-yellow-400";
    li.innerText = email;
    li.onclick = () => openChat(email);
    list.appendChild(li);
  });
}

// OPEN USER CHAT
async function openChat(email) {
  selectedUser = email;
  document.getElementById("activeUser").innerText = email;

  const res = await fetch(`http://localhost:5000/api/chat/${email}`);
  const chats = await res.json();

  const box = document.getElementById("chatMessages");
  box.innerHTML = "";

  chats.forEach(c => {
    const div = document.createElement("div");
    div.className = c.sender === "admin" ? "text-right mb-2" : "text-left mb-2";
    div.innerHTML = `<span class="px-2 py-1 rounded bg-${
      c.sender === "admin" ? "blue" : "gray"
    }-600">${c.message}</span>`;
    box.appendChild(div);
  });

  box.scrollTop = box.scrollHeight;
}

// SEND ADMIN MESSAGE
async function sendAdminMessage() {
  const input = document.getElementById("adminMessage");
  if (!input.value || !selectedUser) return;

  await fetch("http://localhost:5000/api/chat/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: selectedUser,
      message: input.value,
      sender: "admin"
    })
  });

  input.value = "";
  openChat(selectedUser);
}

// AUTO LOAD
loadUsers();
setInterval(loadUsers, 5000);

