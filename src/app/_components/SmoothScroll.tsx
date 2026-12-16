"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** Défile jusqu'à une position : en douceur avec Lenis s'il est actif, sinon avec le navigateur. */
export function scrollToY(top: number) {
  if (lenis) lenis.scrollTo(top, { duration: 1.4 });
  else window.scrollTo({ top, behavior: "smooth" });
}

// Défilement doux (Lenis), synchronisé avec GSAP ScrollTrigger. Désactivé si l'utilisateur réduit les animations.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis = instance;
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Menu ou recherche ouverts (html en overflow: hidden) : on met Lenis en pause.
    const html = document.documentElement;
    const observer = new MutationObserver(() => {
      if (html.style.overflow === "hidden") instance.stop();
      else instance.start();
    });
    observer.observe(html, { attributes: true, attributeFilter: ["style"] });

    // Liens internes (#carte, #contenu…) hors de l'histoire épinglée : défilement doux sous le header.
    const onClick = (e: MouseEvent) => {
      // Clavier (lien d'évitement, Entrée) : saut natif, pour que le focus suive.
      if (e.defaultPrevented || e.detail === 0) return;
      const a = (e.target as HTMLElement).closest?.("a[href^='#']");
      const id = a?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target || target.closest(".story-stage")) return;
      e.preventDefault();
      // Petit délai : si le lien vient du menu plein écran, on attend qu'il se ferme (Lenis repart).
      setTimeout(() => instance.scrollTo(target, { offset: -64, duration: 1.4, force: true }), 60);
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      observer.disconnect();
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
