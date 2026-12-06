"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { personalInfo, navLinks } from "@/data/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem("pf-theme");
    const initial = stored === "light" || stored === "dark" ? stored : "dark";
    // Sync React state to the theme the inline layout script already applied
    // to <html> before hydration — a one-time read of an external source.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("pf-theme", next);
  };

  return (
    <nav className={`pf-nav${scrolled ? " pf-nav--scrolled" : ""}`} id="nav">
      <Link href="/" className="pf-logo" aria-label="Home">
        <span className="pf-logo-dot" />
        <span>{personalInfo.logo} ▷</span>
      </Link>

      <div className="pf-nav-links">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>

      <button
        type="button"
        className="pf-status pf-theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle color theme"
      >
        <span className="pf-status-dot" />
        <span>{theme === "dark" ? "Dark" : "Light"}</span>
      </button>
    </nav>
  );
}
