"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    FaWhatsapp,
    FaEnvelope,
    FaGlobe,
    FaSun,
    FaMoon,
    FaBars,
    FaTimes,
} from "react-icons/fa";
import { useTheme } from "./Themecontent";
import { navLinks, languages } from "../Utility/Navlinks";
import "./Navbar.css";

const WHATSAPP_NUMBER = "94741011704"; // TODO: replace with real business number
const CONTACT_EMAIL = "southheaventours@gmail.com"; // TODO: replace with real email

function Navbar() {
    const pathname = usePathname();
    const { theme, toggleTheme, mounted } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const [activeLang, setActiveLang] = useState(languages[0]);
    const [scrolled, setScrolled] = useState(false);

    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSelectLang = (lang) => {
        setActiveLang(lang);
        setLangOpen(false);
        // TODO: wire into i18n library (e.g. react-i18next) when content is translated
    };

    const isNavbarScrolled = !isHome || scrolled || menuOpen;

    return (
        <header className={`navbar ${isNavbarScrolled ? "navbar--scrolled" : "navbar--transparent"}`}>
            <div className="navbar__inner">
                {/* Left: Logo */}
                <Link href="/" className="navbar__logo" aria-label="South Heaven Tours home">
                    South Heaven <span>Tours</span>
                </Link>

                {/* Center: navigation links */}
                <nav
                    className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}
                    aria-label="Main navigation"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="navbar__link"
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Right cluster: utilities (Email, WhatsApp, Language, Theme, Menu Toggle) */}
                <div className="navbar__utilities">
                    <a
                        className="navbar__icon-btn"
                        href={`mailto:${CONTACT_EMAIL}`}
                        aria-label="Send us an email"
                    >
                        <FaEnvelope aria-hidden="true" />
                    </a>

                    <a
                        className="navbar__icon-btn"
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat with us on WhatsApp"
                    >
                        <FaWhatsapp aria-hidden="true" />
                    </a>

                    <div className="navbar__lang">
                        <button
                            type="button"
                            className="navbar__icon-btn"
                            aria-label="Change language"
                            aria-expanded={langOpen}
                            onClick={() => setLangOpen((open) => !open)}
                        >
                            <FaGlobe aria-hidden="true" />
                            <span className="navbar__lang-code">{activeLang.code.toUpperCase()}</span>
                        </button>

                        {langOpen && (
                            <ul className="navbar__lang-menu" role="menu">
                                {languages.map((lang) => (
                                    <li key={lang.code} role="none">
                                        <button
                                            type="button"
                                            role="menuitem"
                                            className="navbar__lang-option"
                                            onClick={() => handleSelectLang(lang)}
                                        >
                                            {lang.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <button
                        type="button"
                        className="navbar__icon-btn"
                        aria-label={!mounted ? "Toggle theme" : theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                        onClick={toggleTheme}
                    >
                        {!mounted || theme === "light" ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
                    </button>

                    <button
                        type="button"
                        className="navbar__menu-toggle"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Navbar;