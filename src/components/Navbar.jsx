import { Menu, X, Palette } from "lucide-react";
import { useState } from "react";

export default function Navbar({ onToggleTheme, themeName }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="nav-content">
        <div className="logo">Melaku Minas</div>
        <div className={`nav-links ${isMenuOpen ? "open" : ""}`}>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
          <a href="#experience" onClick={() => setIsMenuOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>
        <button className="theme-toggle-btn" onClick={onToggleTheme} aria-label="Toggle theme">
          <Palette />
        </button>
        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
}
