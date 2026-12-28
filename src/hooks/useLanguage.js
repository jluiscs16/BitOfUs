import { useState, useEffect } from "react";

function useLanguage() {
  const [language, setLanguage] = useState(() =>
    localStorage.getItem("language") === "es" ? "es" : "en",
  );

  function handleChangeLanguage(event) {
    setLanguage(event.target.value);
  }

  // Idioma: lo guarda y lo anuncia en el documento.
    useEffect(() => {
      localStorage.setItem("language", language);
      document.documentElement.lang = language;
    }, [language]);

    return { language, handleChangeLanguage }
}

export default useLanguage;
