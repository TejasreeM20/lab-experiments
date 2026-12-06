const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
 
themeToggle.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  root.setAttribute("data-theme", nextTheme);
  themeToggle.textContent = isDark ? "🌙 Dark Mode" : "☀️ Light Mode";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to dark mode" : "Switch to light mode");
});
