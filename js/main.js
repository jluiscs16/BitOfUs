// Elementos del menú
const menuButtonOpen = document.getElementById("menu-button-open");
const menuButtonClose = document.getElementById("menu-button-close");
const menu = document.getElementById("header-menu");
const menuOverlay = document.getElementById("menu-overlay");

function toggleMenu(isOpen) {
    if (isOpen) {
        menu.classList.add("open");
        menuOverlay.classList.add("active");
        menuButtonOpen.setAttribute("aria-expanded", "true");
    } else {
        menu.classList.remove("open");
        menuOverlay.classList.remove("active");
        menuButtonOpen.setAttribute("aria-expanded", "false");
    }
}

if (menuButtonOpen && menuButtonClose && menu) {
    menuButtonOpen.addEventListener("click", () => toggleMenu(true));
    menuButtonClose.addEventListener("click", () => toggleMenu(false));
    if (menuOverlay) menuOverlay.addEventListener("click", () => toggleMenu(false));
}

// Control del Estado de Sesión
const loggedIn = false; // Cambiar a false para probar el estado sin sesión
const sesionState = document.getElementById("sesion-state");
const sesionStateBox = document.getElementById("sesion-state-box");

if (sesionState && sesionStateBox) {
    if (!loggedIn) {
        sesionState.textContent = "No se ha iniciado sesión";
        sesionStateBox.classList.add("error");
    } else {
        sesionState.textContent = "Sesión activa";
        sesionStateBox.classList.add("success");
    }
}