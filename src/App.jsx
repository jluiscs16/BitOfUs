import { useState, useEffect } from "react";
import Header from "./components/layout/Header";
import Menu from "./components/layout/Menu";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(() =>
    localStorage.getItem("theme") === "dark" ? "dark" : "light",
  );

  function handleToggleTheme() {
    setCurrentTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("theme", currentTheme);
  }, [currentTheme]);

  function handleToggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  function handleCloseMenu() {
    setIsMenuOpen(false);
  }

  return (
    <>
      <Header isOpen={isMenuOpen} onToggleMenu={handleToggleMenu} />
      <Menu
        isOpen={isMenuOpen}
        onCloseMenu={handleCloseMenu}
        onToggleTheme={handleToggleTheme}
        currentTheme={currentTheme}
      />
      <Home />
      <Footer />
    </>
  );
}

export default App;
