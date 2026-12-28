import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { supabase } from "./lib/supabaseClient";
import { translations } from "./i18n/translations";
import Header from "./components/layout/Header";
import Menu from "./components/layout/Menu";
import Footer from "./components/layout/Footer";
import LoadingScreen from "./components/ui/LoadingScreen";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(location.pathname);
  const [currentTheme, setCurrentTheme] = useState(() =>
    localStorage.getItem("theme") === "dark" ? "dark" : "light",
  );
  const [language, setLanguage] = useState(() =>
    localStorage.getItem("language") === "es" ? "es" : "en",
  );
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  if (location.pathname !== previousPathname) {
    setPreviousPathname(location.pathname);
    setIsMenuOpen(false);
  }

  function handleToggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  function handleCloseMenu() {
    setIsMenuOpen(false);
  }

  function handleToggleTheme() {
    setCurrentTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  function handleChangeLanguage(event) {
    setLanguage(event.target.value);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    setIsMenuOpen(false);
  }

  // Sesion: revisa si ya hay una guardada y escucha cambios.
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setIsAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setIsAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Tema: lo aplica al documento y lo guarda.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("theme", currentTheme);
  }, [currentTheme]);

  // Idioma: lo guarda y lo anuncia en el documento.
  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  // Titulo de la pestana segun ruta e idioma.
  useEffect(() => {
    const t = translations[language];
    const titles = {
      "/": `BitOfUs | ${t.common.home}`,
      "/login": `BitOfUs | ${t.common.logIn}`,
      "/dashboard": `BitOfUs | ${t.common.dashboard}`,
    };

    document.title = titles[location.pathname] ?? "BitOfUs";
  }, [location.pathname, language]);

  return (
    <>
      <Header isOpen={isMenuOpen} onToggleMenu={handleToggleMenu} language={language} />
      <Menu
        user={user}
        isOpen={isMenuOpen}
        onCloseMenu={handleCloseMenu}
        onLogout={handleLogout}
        onToggleTheme={handleToggleTheme}
        currentTheme={currentTheme}
        language={language}
        onChangeLanguage={handleChangeLanguage}
      />
      <Routes>
        <Route path="/" element={<Home user={user} language={language} />} />
        <Route
          path="/login"
          element={
            isAuthLoading ? (
              <LoadingScreen language={language} />
            ) : user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login language={language} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            isAuthLoading ? (
              <LoadingScreen language={language} />
            ) : user ? (
              <Dashboard language={language} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer language={language} />
    </>
  );
}

export default App;
