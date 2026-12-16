"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { menu, whatsappLink } from "./data";

const LINKS = [
  ["#torrefier", "Torréfier"],
  ["#histoire", "Notre histoire"],
  ["#carte", "La carte"],
  ["#petit-dejeuner", "Petit-déjeuner"],
  ["#grains", "Café en grains"],
  ["#faq", "Questions"],
  ["#nous-trouver", "Nous trouver"],
] as const;

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-retro text-[0.95rem] leading-none font-black whitespace-nowrap sm:text-[1.05rem] tracking-tight [font-variation-settings:'SOFT'_100] ${className}`}>
      CAFÉ <span className="font-normal opacity-60">/</span> AYMANE
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState<"menu" | "search" | null>(null);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    if (open === "search") input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    return q ? menu.filter((m) => normalize(`${m.name} ${m.description}`).includes(q)) : menu;
  }, [query]);

  const close = () => setOpen(null);
  const iconBtn =
    "grid size-11 place-items-center rounded-full text-brun transition hover:bg-brun/10 active:scale-95";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-brun/10 bg-creme/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-10">
          <a href="#torrefier" className="py-2 text-brun" aria-label="Café AYMANE, retour en haut" onClick={close}>
            <Wordmark />
          </a>

          <nav aria-label="Actions" className="flex items-center gap-1 sm:gap-2">
            <a
              href="#carte"
              className="hidden px-3 py-2 text-sm font-semibold text-brun underline-offset-4 hover:underline sm:block"
            >
              Commander
            </a>
            <a
              href={whatsappLink("Bonjour Café AYMANE, je souhaite passer une commande.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-1 inline-flex h-10 items-center gap-2 rounded-full bg-brun px-3 text-sm font-semibold text-creme transition hover:-translate-y-px hover:bg-[#2a170f] active:scale-[0.97] sm:px-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cafe-aymane/whatsapp.svg" alt="" width={18} height={18} className="size-[18px]" />
              WhatsApp
            </a>
            <button
              type="button"
              className={iconBtn}
              aria-label="Rechercher dans la carte"
              aria-expanded={open === "search"}
              onClick={() => setOpen(open === "search" ? null : "search")}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              className={iconBtn}
              aria-label={open === "menu" ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open === "menu"}
              onClick={() => setOpen(open === "menu" ? null : "menu")}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                {open === "menu" ? (
                  <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 8h16M4 16h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </nav>
        </div>
      </header>

      {open === "menu" && (
        <div data-lenis-prevent className="fixed inset-0 z-40 overflow-y-auto bg-creme pt-24 pb-10">
          <nav aria-label="Menu principal" className="mx-auto max-w-7xl px-6 sm:px-10">
            <ul className="space-y-1">
              {LINKS.map(([href, label], i) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={close}
                    className="group flex items-baseline gap-4 py-2 font-retro text-5xl font-black text-brun [font-variation-settings:'SOFT'_100] sm:text-7xl"
                  >
                    <span className="font-sans text-xs font-semibold tracking-[0.2em] text-brun-soft">0{i + 1}</span>
                    <span className="transition group-hover:text-terra">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}

      {open === "search" && (
        <div data-lenis-prevent className="fixed inset-0 z-40 overflow-y-auto bg-creme pt-24 pb-10" role="dialog" aria-label="Rechercher dans la carte">
          <div className="mx-auto max-w-3xl px-6">
            <label htmlFor="carte-search" className="text-xs font-semibold tracking-[0.22em] text-brun-soft uppercase">
              Rechercher dans la carte
            </label>
            <input
              id="carte-search"
              ref={input}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Espresso, thé, tiramisu…"
              className="mt-3 w-full border-b-2 border-brun bg-transparent py-3 font-retro text-3xl text-brun outline-none placeholder:text-brun/35 sm:text-4xl"
            />
            <ul className="mt-6 divide-y divide-brun/10">
              {results.map((m) => (
                <li key={m.name}>
                  <a
                    href={whatsappLink(`Bonjour Café AYMANE, je voudrais commander : ${m.name} (${m.price} DH).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline justify-between gap-4 py-4 text-brun hover:text-terra"
                  >
                    <span className="font-retro text-xl font-bold">{m.name}</span>
                    <span className="shrink-0 text-sm font-semibold">{m.price} DH · Commander</span>
                  </a>
                </li>
              ))}
              {results.length === 0 && <li className="py-4 text-brun-soft">Rien trouvé pour « {query} ».</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
