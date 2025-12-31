const form = document.getElementById("registerForm");
const errorEl = document.getElementById("error");
const toggle = document.getElementById("togglePass");

toggle.addEventListener("click", () => {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
  toggle.innerText = pass.type === "text" ? "Hide" : "Show";
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  errorEl.innerText = "";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (password !== confirm) {
    errorEl.innerText = "Passwords do not match";
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      errorEl.innerText = data.message || "Registration failed";
      return;
    }

    alert("Registration successful");
    window.location.href = "login.html";

  } catch (err) {
    errorEl.innerText = "Server error";
  }
});
