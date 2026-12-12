// Menu elements
const menu = document.getElementById("main-menu");
const menuOverlay = document.querySelector(".menu-overlay");
const menuButtonOpen = document.getElementById("menu-button-open");
const menuButtonClose = document.getElementById("menu-button-close");

// Theme elements
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

function toggleMenu(forceState) {
    if (!menu) return;

    const isOpen = typeof forceState === "boolean"
        ? menu.classList.toggle("is-open", forceState)
        : menu.classList.toggle("is-open");

    if (!isOpen && menu.contains(document.activeElement)) {
        menuButtonOpen?.focus();
    }

    menuOverlay?.classList.toggle("active", isOpen);
    menuButtonOpen?.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-hidden", String(!isOpen));
    menu.inert = !isOpen;
}

menuButtonOpen?.addEventListener("click", () => toggleMenu());
menuButtonClose?.addEventListener("click", () => toggleMenu(false));
menuOverlay?.addEventListener("click", () => toggleMenu(false));

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu?.classList.contains("is-open")) {
        toggleMenu(false);
    }
});

// Theme persistence
function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");

    if (themeIcon) {
        themeIcon.classList.toggle("fa-sun", !isDark);
        themeIcon.classList.toggle("fa-moon", isDark);
    }

    localStorage.setItem("abitofus-theme", isDark ? "dark" : "light");
}

const savedTheme = localStorage.getItem("abitofus-theme")
    || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    applyTheme(currentTheme === "dark" ? "light" : "dark");
});
