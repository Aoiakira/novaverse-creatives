import { useEffect, useState } from "react";
import "./Navbar.css";
import { navItems } from "./navItems";

export default function Navbar() {

    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {

        const handleScroll = () => {

            setScrolled(window.scrollY > 20);

        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);

    }, []);

    return (

        <>

            <header className={`navbar ${scrolled ? "scrolled" : ""}`}>

                <a
                    href="/"
                    className="navbarLogo"
                    aria-label="Novaverse Home"
                >

                    <img
                        src="/logo.png"
                        alt="Novaverse"
                        className="navbarLogoDesktop"
                    />

                      NOVAVERSE CREATIVES

                </a>

                <nav className="navbarLinks">

                    {navItems.map(item => (

                        <a
                            key={item.title}
                            href={item.href}
                        >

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
                        className="mobileMenuButton"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        MENU
                    </button>

                </div>

            </header>

            <div className={`mobileMenu ${menuOpen ? "open" : ""}`}>

                {navItems.map(item => (

                    <a
                        key={item.title}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                    >

                        {item.title}

                    </a>

                ))}

            </div>

        </>

    );

}