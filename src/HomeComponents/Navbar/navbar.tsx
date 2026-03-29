"use client";

import { useState, useEffect } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap');

.aiera-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 60px;
  transition: padding 0.35s ease, background 0.35s ease, border-color 0.35s ease;
  border-bottom: 1px solid rgba(255,255,255,0);
  font-family: 'DM Sans', sans-serif;
}
.aiera-nav.scrolled {
  padding: 14px 60px;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  background: rgba(0,0,0,0.55);
  border-bottom-color: rgba(255,255,255,0.06);
}

/* Logo */
.aiera-nav__logo {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.1rem;
  color: #fff;
  text-decoration: none;
  letter-spacing: 0.03em;
  flex-shrink: 0;
}
.aiera-nav__logo em {
  color: #a78bfa;
  font-style: normal;
}

/* Center links */
.aiera-nav__links {
  display: flex;
  gap: 40px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.aiera-nav__links a {
  font-size: 0.86rem;
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  letter-spacing: 0.04em;
  position: relative;
  padding-bottom: 2px;
  transition: color 0.2s;
}
.aiera-nav__links a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 1px;
  background: #a78bfa;
  transition: width 0.25s ease;
}
.aiera-nav__links a:hover {
  color: #fff;
}
.aiera-nav__links a:hover::after {
  width: 100%;
}

/* Right side */
.aiera-nav__right {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
}
.aiera-nav__signin {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.82rem;
  color: rgba(255,255,255,0.5);
  background: none;
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 100px;
  padding: 9px 22px;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s, background 0.2s;
  letter-spacing: 0.02em;
}
.aiera-nav__signin:hover {
  color: #fff;
  border-color: rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.04);
}

/* CTA button */
.aiera-nav__cta {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 0.82rem;
  color: #000;
  background: #fff;
  border: none;
  border-radius: 100px;
  padding: 9px 22px;
  cursor: pointer;
  letter-spacing: 0.03em;
  transition: background 0.2s, transform 0.2s;
  position: relative;
  overflow: hidden;
}
.aiera-nav__cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(167,139,250,0.35), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.aiera-nav__cta:hover {
  background: #e8e0ff;
  transform: translateY(-1px);
}
.aiera-nav__cta:hover::before {
  opacity: 1;
}

/* Hamburger */
.aiera-nav__ham {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: 4px;
  background: none;
  border: none;
}
.aiera-nav__ham span {
  width: 22px;
  height: 1.5px;
  background: rgba(255,255,255,0.6);
  display: block;
  transition: transform 0.25s, opacity 0.25s;
}
.aiera-nav__ham.open span:nth-child(1) {
  transform: translateY(6.5px) rotate(45deg);
}
.aiera-nav__ham.open span:nth-child(2) {
  opacity: 0;
  transform: scaleX(0);
}
.aiera-nav__ham.open span:nth-child(3) {
  transform: translateY(-6.5px) rotate(-45deg);
}

/* Mobile drawer */
.aiera-nav__drawer {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 299;
  background: rgba(0,0,0,0.96);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 36px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  border-bottom: none;
}
.aiera-nav__drawer.open {
  opacity: 1;
  pointer-events: all;
}
.aiera-nav__drawer a {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 2rem;
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  letter-spacing: -0.01em;
  transition: color 0.2s;
}
.aiera-nav__drawer a:hover {
  color: #fff;
}
.aiera-nav__drawer-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

/* Purple glow line under logo on scroll */
.aiera-nav__logo-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #a78bfa;
  margin-left: 3px;
  vertical-align: middle;
  opacity: 0;
  transform: scale(0);
  transition: opacity 0.4s, transform 0.4s;
}
.aiera-nav.scrolled .aiera-nav__logo-dot {
  opacity: 1;
  transform: scale(1);
}

@media (max-width: 768px) {
  .aiera-nav {
    padding: 18px 24px;
  }
  .aiera-nav.scrolled {
    padding: 12px 24px;
  }
  .aiera-nav__links {
    display: none;
  }
  .aiera-nav__signin {
    display: none;
  }
  .aiera-nav__cta {
    display: none;
  }
  .aiera-nav__ham {
    display: flex;
  }
}
`;

const LINKS = ["Course", "Tutorial", "Podcast", "About"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <style>{css}</style>

      {/* Mobile drawer */}
      <div className={`aiera-nav__drawer${menuOpen ? " open" : ""}`}>
        {LINKS.map((l) => (
          <a key={l} href="#" onClick={() => setMenuOpen(false)}>{l}</a>
        ))}
        <div className="aiera-nav__drawer-actions">
          <button className="aiera-nav__signin" style={{ fontSize: "0.9rem", padding: "11px 28px" }}
            onClick={() => setMenuOpen(false)}>
            Sign in
          </button>
          <button className="aiera-nav__cta" style={{ fontSize: "0.9rem", padding: "11px 28px" }}
            onClick={() => setMenuOpen(false)}>
            Get started
          </button>
        </div>
      </div>

      <nav className={`aiera-nav${scrolled ? " scrolled" : ""}`}>
        {/* Logo */}
        <a href="#" className="aiera-nav__logo">
          AI<em>Era</em>
          <span className="aiera-nav__logo-dot" />
        </a>

        {/* Desktop links */}
        <ul className="aiera-nav__links">
          {LINKS.map((l) => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="aiera-nav__right">
          <button className="aiera-nav__signin">Sign in</button>
          <button className="aiera-nav__cta">Get started</button>

          {/* Hamburger (mobile only) */}
          <button
            className={`aiera-nav__ham${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </>
  );
}