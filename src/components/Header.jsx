import { useState } from "react";
import { Menu, X } from "lucide-react";
import Brand from "./Brand";
import "./Header.css";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="landing-header">
      <div className="container header-container">
        <Brand />

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={
            isMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="header-menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? (
            <X size={24} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Menu size={24} strokeWidth={2} aria-hidden="true" />
          )}
        </button>

        <div
          id="header-menu"
          className={`header-menu ${isMenuOpen ? "is-open" : ""}`}
        >

          <nav
            className="header-navigation"
            aria-label="Main navigation"
          >
            <ul className="nav-links">
              <li>
                <a href="#features" onClick={() => {setIsMenuOpen(false)}}>Features</a>
              </li>

              <li>
                <a href="#templates" onClick={() => {setIsMenuOpen(false)}}>Templates</a>
              </li>

              <li>
                <a href="#how-it-works" onClick={() => {setIsMenuOpen(false)}}>How It Works</a>
              </li>

              <li>
                <a href="/resumes" onClick={() => {setIsMenuOpen(false)}}>My Resumes</a>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <button type="button" className="btn btn-primary">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;