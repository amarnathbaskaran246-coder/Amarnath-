// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle (light/dark)
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    document.body.style.background = "#111";
    document.body.style.color = "#eee";
    themeToggle.textContent = "☀️";
  } else {
    document.body.style.background = "#f4f4f4";
    document.body.style.color = "#333";
    themeToggle.textContent = "🌙";
  }
});

// Contact form handler
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  statusEl.textContent = "Sending...";

  // fake delay
  setTimeout(() => {
    statusEl.textContent = `Thanks, ${data.get("name")}! I’ll reply to ${data.get("email")} soon.`;
    form.reset();
  }, 1000);
});