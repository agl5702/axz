import { useState } from "react";
import { useColorMode, ColorModeButton } from "@/components/ui/color-mode";
import { FiArrowDown, FiArrowUpRight, FiCode, FiLayers, FiMenu, FiX, FiZap } from "react-icons/fi";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import brandLogo from "@/assets/logo.png";
import "../App.css";

const services = [
  { icon: FiCode, name: "Desarrollo web" },
  { icon: FiLayers, name: "Productos digitales" },
  { icon: FiZap, name: "Automatización" },
];

function Home() {
  const { colorMode } = useColorMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = colorMode === "dark";
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell" id="inicio">
      <header className="site-header container">
        <a className="brand" href="#inicio" aria-label="AXZ, inicio" onClick={closeMenu}>
          <img src={brandLogo} alt="AXZ Software Solutions" />
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
          <a href="#servicios" onClick={closeMenu}>Servicios</a>
          <a href="#contacto" onClick={closeMenu}>Contacto</a>
        </nav>
        <div className="header-actions">
          <ColorModeButton className="theme-toggle" aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"} />
          <a className="header-cta" href="https://wa.me/573244233288" target="_blank" rel="noreferrer">Hablemos <FiArrowUpRight /></a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      <section className="hero container">
        <p className="eyebrow"><span /> AXZ SOFTWARE SOLUTIONS</p>
        <h1>Ideas claras.<br /><span>Soluciones reales.</span></h1>
        <p className="hero-text">Diseñamos y desarrollamos software para hacer crecer tu negocio. Tecnología útil, bien pensada y hecha para durar.</p>
        <a className="hero-link" href="#contacto">Cuéntanos tu idea <FiArrowUpRight /></a>
        <a className="scroll-cue" href="#servicios" aria-label="Ver servicios"><FiArrowDown /></a>
      </section>

      <section className="services container" id="servicios">
        <div className="section-heading"><span>LO QUE HACEMOS</span><span>01 — 03</span></div>
        <div className="service-list">
          {services.map(({ icon: Icon, name }, index) => (
            <a className="service-item" href="#contacto" key={name}>
              <span className="service-index">0{index + 1}</span>
              <Icon className="service-icon" />
              <span>{name}</span>
              <FiArrowUpRight className="service-arrow" />
            </a>
          ))}
        </div>
      </section>

      <footer className="site-footer container" id="contacto">
        <div className="footer-message"><span>¿TIENES UN PROYECTO?</span><a href="https://wa.me/573244233288" target="_blank" rel="noreferrer">Hablemos <FiArrowUpRight /></a></div>
        <div className="footer-bottom">
          <a className="footer-logo" href="#inicio" aria-label="Volver al inicio"><img src={brandLogo} alt="AXZ" /></a>
          <span>© {new Date().getFullYear()} AXZ Software Solutions</span>
          <div className="socials">
            <a href="https://www.instagram.com/axzsoftwaresolutions/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://wa.me/573244233288" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;
