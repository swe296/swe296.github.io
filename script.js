// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Save preference
  localStorage.setItem("theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );

  // Change icon
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Load saved theme
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }
});
