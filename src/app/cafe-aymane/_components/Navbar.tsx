"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "./data";

const links = [
  { href: "#menu", label: "La carte" },
  { href: "#maison", label: "La maison" },
  { href: "#galerie", label: "Galerie" },
  { href: "#visite", label: "Nous trouver" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-gold/15 bg-espresso/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="group flex items-center gap-3" aria-label="Café AYMANE, retour en haut">
          <Logo />
          <span className="font-display text-2xl tracking-wide text-cream">
            Café <span className="text-gold">AYMANE</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link-underline text-sm tracking-wide text-cream/80 transition-colors hover:text-cream">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink("Bonjour Café AYMANE, je souhaite passer une commande.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold hidden h-11 items-center px-6 text-sm md:inline-flex"
        >
          Commander
        </a>

        <button
          type="button"
          className="relative flex h-11 w-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute h-px w-6 bg-cream transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-px w-6 bg-cream transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </nav>
    </header>

      {/* En dehors du <header> : son backdrop-filter piégerait un enfant en position fixe. */}
      <div
        id="menu-mobile"
        className={`fixed inset-0 z-30 overflow-y-auto bg-espresso pt-20 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-2 px-6 pt-10">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-gold/15 py-4 font-display text-3xl text-cream"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-6 pt-10">
          <a
            href={whatsappLink("Bonjour Café AYMANE, je souhaite passer une commande.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold flex h-14 w-full items-center justify-center text-base"
          >
            Commander sur WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}

export function Logo({ className = "h-9 w-9" }: { className?: string }) {
  // Monogramme : une montagne (l'Atlas) dans un cercle doré.
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" className="text-gold" strokeWidth="1.2" />
      <path d="M9 27 L17 15 L21 21 L24 17 L31 27 Z" fill="currentColor" className="text-gold" />
      <path d="M15.2 17.8 L17 15 L18.8 17.8 L17 17 Z" fill="#1a120d" />
    </svg>
  );
}
