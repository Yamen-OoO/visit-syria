// ================= Theme Management =================

// Get the saved theme, or use light mode by default
const savedTheme = localStorage.getItem("theme") || "light";

// Apply theme to the page
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    // Save selected theme
    localStorage.setItem("theme", theme);
}

// Apply saved theme when page loads
applyTheme(savedTheme);

// Get theme buttons
const themeButtons = document.querySelectorAll(".theme-btn");

// Add click event to each button
themeButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedTheme = button.dataset.theme;

        applyTheme(selectedTheme);
    });
});

