import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { supabase } from "./lib/supabaseClient";
import { translations } from "./i18n/translations";
import useAuth from "./hooks/useAuth";
import useProfile from "./hooks/useProfile";
import useTheme from "./hooks/useTheme";
import useLanguage from "./hooks/useLanguage";
import Header from "./components/layout/Header";
import Menu from "./components/layout/Menu";
import Footer from "./components/layout/Footer";
import LoadingScreen from "./components/ui/LoadingScreen";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";

function App() {
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(location.pathname);

  const { user, setUser, isAuthLoading } = useAuth();
  const { profile } = useProfile(user);
  const { currentTheme, handleToggleTheme } = useTheme();
  const { language, handleChangeLanguage} = useLanguage();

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

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    setIsMenuOpen(false);
  }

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
        profile={profile}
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
          path="/profile"
          element={
            isAuthLoading ? (
              <LoadingScreen language={language} />
            ) : user ? (
              <Profile language={language} />
            ) : (
              <Navigate to="/login" replace />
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