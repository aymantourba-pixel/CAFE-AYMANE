"use client";

import { useState } from "react";

const WORDS = [
  "Torréfié à Guéliz",
  "Café filtre V60",
  "Thé à la menthe",
  "Cornes de gazelle",
  "Ouvert dès 7h30",
  "Commande sur WhatsApp",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {WORDS.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-retro text-[clamp(1.5rem,3vw,2.4rem)] font-black tracking-tight [font-variation-settings:'SOFT'_100,'WONK'_1] sm:px-9">
            {w}
          </span>
          <span className="font-groovy text-[clamp(1.2rem,2.2vw,1.8rem)] text-terra" aria-hidden>
            ✺
          </span>
        </li>
      ))}
    </ul>
  );
}

// Bande qui défile entre deux sections. Pause au survol ou avec le bouton ; immobile si animations réduites.
export default function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="cafe-marquee relative overflow-hidden border-y border-brun/15 bg-brun py-5 text-creme" data-paused={paused}>
      <div className="cafe-marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Relancer la bande défilante" : "Mettre en pause la bande défilante"}
        aria-pressed={paused}
        className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-brun/90 text-creme/80 ring-1 ring-creme/25 transition hover:text-creme hover:ring-creme/60 motion-reduce:hidden"
      >
        {paused ? (
          <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden>
            <path d="M4 2.5v11l9-5.5z" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden>
            <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />
          </svg>
        )}
      </button>
    </div>
  );
}
