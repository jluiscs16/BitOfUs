import { useState, useEffect } from "react";

function useTheme() {
  const [currentTheme, setCurrentTheme] = useState(() =>
    localStorage.getItem("theme") === "dark" ? "dark" : "light",
  );

  function handleToggleTheme() {
    setCurrentTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  // Tema: lo aplica al documento y lo guarda.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("theme", currentTheme);
  }, [currentTheme]);

  return { currentTheme, handleToggleTheme }
}

export default useTheme;
