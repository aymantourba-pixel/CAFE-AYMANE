"use client";

import { useEffect } from "react";

// Apparition douce au scroll : tout élément [data-reveal] glisse et apparaît quand il entre à l'écran.
// Sans JavaScript ou avec « animations réduites », tout est visible directement.
export default function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const html = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    // Ce qui est déjà à l'écran au chargement reste visible (pas de clignotement).
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in");
    });
    html.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => !el.classList.contains("is-in") && io.observe(el));
    return () => {
      io.disconnect();
      html.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
