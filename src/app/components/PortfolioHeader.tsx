"use client";
import { useState, useEffect } from "react";
import { Menu, Sun, Moon, X } from "lucide-react";
import { useTheme } from "next-themes";
import type { Locale } from "./portfolio-content";
export function PortfolioHeader({
  locale,
  onToggleLocale,
}: {
  locale: Locale;
  onToggleLocale: () => void;
}) {
  const es = locale === "es",
    { resolvedTheme, setTheme } = useTheme();
  const [open, show] = useState(false),
    [active, select] = useState("home");
  const links = Object.entries({
    home: es ? "Inicio" : "Home",
    about: es ? "Perfil" : "Profile",
    projects: es ? "Proyectos" : "Projects",
    skills: es ? "Tecnologías" : "Stack",
    certifications: es ? "Credenciales" : "Credentials",
    experience: es ? "Experiencia" : "Experience",
    contact: es ? "Contacto" : "Contact",
  });
  useEffect(() => {
    const sections = document.querySelectorAll("main > section[id]");
    function sync() {
      let id = "home";
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top < 150) id = s.id;
      });
      select(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
          ? "contact"
          : id,
      );
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);
  return (
    <header
      className="bar"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          show(false);
          document.getElementById("menu")?.focus();
        }
      }}
    >
      <div className="wrap row">
        <a className="brand" href="#home" onClick={() => show(false)}>
          <img src="/icon.svg" width="36" height="36" alt="" />
          Oskar Ortiz
        </a>
        <nav id="sections" data-open={open}>
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => show(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          onClick={onToggleLocale}
          aria-label={es ? "EN · Cambiar a inglés" : "ES · Switch to Spanish"}
        >
          {es ? "EN" : "ES"}
        </button>
        <button
          className="switch"
          aria-label={es ? "Cambiar tema" : "Toggle theme"}
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <Sun />
          <Moon />
        </button>
        <button
          id="menu"
          aria-expanded={open}
          aria-controls="sections"
          aria-label={es ? "Menú" : "Menu"}
          onClick={() => show(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
