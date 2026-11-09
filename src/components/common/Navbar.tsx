import { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import { navItems } from "./navItems";
import { services } from "../../content/services";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Escape closes either navigation layer. Restore focus to the relevant trigger.
  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (menuOpen) {
        setMenuOpen(false);
        setMobileServicesOpen(false);
        mobileMenuButtonRef.current?.focus();
      } else {
        setServicesOpen(false);
        servicesDropdownRef.current?.querySelector("button")?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, servicesOpen]);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Close the desktop dropdown when clicking elsewhere.
  useEffect(() => {
    if (!servicesOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [servicesOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileServicesOpen(false);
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
            src="/novaverse-gold-logo-180.webp"
            srcSet="/novaverse-gold-logo-144.webp 144w, /novaverse-gold-logo-180.webp 180w, /novaverse-gold-logo-240.webp 240w"
            sizes="(max-width: 600px) 112px, 150px"
            alt="NOVAVERSE CREATIVES gold orbital N logo"
            className="navbarBrandLogo"
            width={180}
            height={100}
            decoding="async"
          />
          <span className="navbarTagline">Where Vision Becomes Experience</span>
        </a>

        <nav className="navbarLinks" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.title} href={item.href}>
              {item.title}
            </a>
          ))}

          <div
            className={`navbarDropdown ${servicesOpen ? "is-open" : ""}`}
            ref={servicesDropdownRef}
          >
            <button
              type="button"
              className="navbarDropdownTrigger"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              aria-controls="desktop-services-menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Services <span className="dropdownChevron" aria-hidden="true" />
            </button>
            <div
              id="desktop-services-menu"
              className="navbarDropdownMenu"
              aria-label="Services"
              aria-hidden={!servicesOpen}
            >
              <a className="navbarDropdownOverview" href="/services/">
                All services <span aria-hidden="true">↗</span>
              </a>
              {services.map((service) => (
                <a key={service.slug} href={`/services/${service.slug}/`}>
                  {service.name}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="navbarActions">
          <a href="/contact" className="startProject">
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

        <div className={`mobileServices ${mobileServicesOpen ? "is-open" : ""}`}>
          <button
            type="button"
            className="mobileServicesTrigger"
            aria-expanded={mobileServicesOpen}
            aria-controls="mobile-services-list"
            onClick={() => setMobileServicesOpen((open) => !open)}
            tabIndex={menuOpen ? 0 : -1}
          >
            SERVICES <span className="dropdownChevron" aria-hidden="true" />
          </button>
          <div
            id="mobile-services-list"
            className="mobileServicesList"
            aria-hidden={!mobileServicesOpen}
          >
            <a
              href="/services/"
              onClick={closeMenu}
              tabIndex={menuOpen && mobileServicesOpen ? 0 : -1}
            >
              All Services
            </a>
            {services.map((service) => (
              <a
                key={service.slug}
                href={`/services/${service.slug}/`}
                onClick={closeMenu}
                tabIndex={menuOpen && mobileServicesOpen ? 0 : -1}
              >
                {service.name}
              </a>
            ))}
          </div>
        </div>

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
