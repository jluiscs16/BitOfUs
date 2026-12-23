import { useState, useEffect } from "react";
import Header from "./components/layout/Header"
import Menu from "./components/layout/Menu"
import Footer from "./components/layout/Footer"
import PixelGrid from "./components/decorative/PixelGrid"
import FeatureCard from "./components/sections/FeatureCard"
import "./App.css"

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); 
  const [currentTheme, setCurrentTheme] = useState(() => localStorage.getItem("theme") === "dark" ? "dark" : "light");

  function handleToggleTheme() {
    setCurrentTheme((prev) => prev === "dark" ? "light" : "dark");
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("theme", currentTheme);
  }, [currentTheme]);

  function handleToggleMenu() {
    setIsMenuOpen((prev) => !prev)
  }

  function handleCloseMenu() {
    setIsMenuOpen(false)
  }

  return (
    <>
      <Header isOpen={isMenuOpen} onToggleMenu={handleToggleMenu}/>
      <Menu isOpen={isMenuOpen} onCloseMenu={handleCloseMenu} onToggleTheme={handleToggleTheme} currentTheme={currentTheme}/>
      
      <main className="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__container">
            <div className="hero__content">
              <span className="hero__badge">v1.0 &bull; Personal Archive</span>
              <h2 id="hero-title" className="hero__title">One pixel, <span>one story.</span></h2>
              <p className="hero__description">
                A minimalist pixel-art space to capture moments, organize your days, and watch your personal timeline take shape block by block.
              </p>
              <div className="hero__actions">
                <button type="button" className="btn btn--primary" disabled>
                  <i className="fa-solid fa-table" aria-hidden="true"></i>
                  {/* <span>Open Dashboard</span> */}
                  <span>Coming soon</span>
                </button>
                <button type="button" className="btn btn--secondary" disabled>
                  <i className="fa-solid fa-user" aria-hidden="true"></i>
                  {/* <span>View Profile</span> */}
                  <span>Coming soon</span>
                </button>
              </div>
            </div>
            <PixelGrid/>
          </div>
        </section>
        <section className="features" aria-labelledby="features-title">
          <div className="features__header">
            <span className="features__eyebrow">Workflow</span>
            <h2 id="features-title" className="section-title">How it works</h2>
          </div>
          <div className="features__grid">
            <FeatureCard
              step="01"
              icon="fa-feather-pointed"
              title="Capture"
              text="Save small notes, milestones, and daily snapshots without noise or clutter."
            />
            <FeatureCard
              step="02"
              icon="fa-layer-group"
              title="Organize"
              text="Keep every entry structured inside your personal dashboard and categories."
            />
            <FeatureCard
              step="03"
              icon="fa-clock-rotate-left"
              title="Revisit"
              text="Look back at how far you have come through a clean, timeless pixel archive."
            />
          </div>
        </section>
      </main>

      <Footer/>
    </>
  )
}

export default App