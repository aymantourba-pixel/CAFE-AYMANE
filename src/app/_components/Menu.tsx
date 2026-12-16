"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { categories, menu, whatsappLink, type Category } from "./data";

export default function Menu() {
  const [active, setActive] = useState<Category>("Cafés");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = categories.indexOf(active);
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % categories.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + categories.length) % categories.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = categories.length - 1;
    else return;
    e.preventDefault();
    setActive(categories[next]);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Catégories de la carte"
        onKeyDown={onKey}
        className="-mx-6 mt-10 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:px-0"
      >
        {categories.map((cat, i) => {
          const selected = cat === active;
          return (
            <button
              key={cat}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${i}`}
              aria-selected={selected}
              aria-controls="carte-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(cat)}
              className={`shrink-0 rounded-full border px-4 py-2.5 sm:px-5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra ${
                selected
                  ? "border-brun bg-brun text-creme"
                  : "border-brun/20 text-brun hover:border-brun/60 hover:bg-sable"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* À partir de sm, toutes les catégories sont empilées dans la même cellule : la hauteur reste celle de
          la plus longue, donc la page ne saute pas quand on change d'onglet. Sur téléphone, seule l'active existe. */}
      <div className="mt-10 grid">
        {categories.map((cat) => {
          const shown = cat === active;
          const items = menu.filter((m) => m.category === cat);
          return (
      <ul
        key={cat}
        id={shown ? "carte-panel" : undefined}
        role={shown ? "tabpanel" : undefined}
        aria-labelledby={shown ? `tab-${categories.indexOf(cat)}` : undefined}
        aria-hidden={!shown}
        className={`grid grid-cols-1 content-start gap-x-8 gap-y-12 [grid-area:1/1] sm:grid-cols-2 lg:grid-cols-3 ${
          shown ? "animate-[carte-in_400ms_ease-out]" : "hidden sm:invisible sm:grid"
        }`}
      >
        {items.map((item) => (
          <li key={item.name}>
            <a
              href={whatsappLink(`Bonjour Café AYMANE, je voudrais commander : ${item.name} (${item.price} DH).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-[1.25rem] transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terra motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.25rem] sm:aspect-square bg-sable shadow-[0_1px_0_rgba(59,36,24,0.06)] transition-shadow duration-300 group-hover:shadow-[0_18px_40px_-18px_rgba(59,36,24,0.35)]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  style={item.position ? { objectPosition: item.position } : undefined}
                />
              </span>
              <span className="mt-5 flex items-baseline justify-between gap-4">
                <span className="font-retro text-2xl font-bold text-brun">{item.name}</span>
                <span className="shrink-0 font-retro text-xl font-bold text-terra">{item.price} DH</span>
              </span>
              <span className="mt-1.5 block text-[15px] leading-6 text-brun-soft">{item.description}</span>
              {/* Indice visible au toucher (pas de survol sur téléphone) : la carte entière commande sur WhatsApp. */}
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-terra">
                Commander
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                  →
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
          );
        })}
      </div>
    </div>
  );
}
