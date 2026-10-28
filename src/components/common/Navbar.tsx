
import { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import { navItems } from "./navItems";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  // Detect page scrolling.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close the mobile menu when Escape is pressed.
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        mobileMenuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Close the menu when navigating to another page.
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <a
          href="/"
          className="navbarLogo"
          aria-label="Novaverse Creatives home"
          onClick={closeMenu}
        >
          <img
            src="/logo.png"
            alt=""
            className="navbarLogoDesktop"
          />

          <span>NOVAVERSE CREATIVES</span>
        </a>

        <nav className="navbarLinks" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.title} href={item.href}>
              {item.title}
            </a>
          ))}
        </nav>

        <div className="navbarActions">
          <a
            href="/contact"
            className="startProject"
          >
            CONTACT US
          </a>

          <button
            ref={mobileMenuButtonRef}
            className="mobileMenuButton"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </header>

      <nav
        id="mobile-navigation"
        className={`mobileMenu ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {navItems.map((item) => (
          <a
            key={item.title}
            href={item.href}
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            {item.title}
          </a>
        ))}

        <a
          href="/contact"
          onClick={closeMenu}
          tabIndex={menuOpen ? 0 : -1}
        >
          CONTACT US
        </a>
      </nav>
    </>
  );
}
