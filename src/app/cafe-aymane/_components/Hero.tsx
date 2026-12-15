"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { whatsappLink } from "./data";
import type { ProgressRef } from "./CoffeeScene";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CoffeeScene = dynamic(() => import("./CoffeeScene"), { ssr: false });

const ORDER_MESSAGE = "Bonjour Café AYMANE, je souhaite passer une commande.";

/* ---------- Choix du mode : 3D, ou photo fixe ---------- */

type Mode = "pending" | "3d" | "static";

let webglOk: boolean | null = null;
function hasWebGL() {
  if (webglOk === null) {
    try {
      const c = document.createElement("canvas");
      webglOk = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webglOk = false;
    }
  }
  return webglOk;
}

function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getMode(): Mode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  return hasWebGL() ? "3d" : "static";
}

function subscribeCompact(cb: () => void) {
  const mq = window.matchMedia("(max-width: 1023px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getCompact = () => window.matchMedia("(max-width: 1023px)").matches;

/* ---------- Hero ---------- */

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress: ProgressRef = useRef(0);
  const mode = useSyncExternalStore(subscribeMotion, getMode, () => "pending" as Mode);
  const compact = useSyncExternalStore(subscribeCompact, getCompact, () => false);
  const [active, setActive] = useState(true);

  // Le scroll pilote la progression (0 → 1) ; scrub lisse le mouvement et le rend réversible.
  useGSAP(
    () => {
      if (mode !== "3d" || !section.current) return;
      const proxy = { p: 0 };
      gsap.to(proxy, {
        p: 1,
        ease: "none",
        onUpdate: () => {
          progress.current = proxy.p;
        },
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=170%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      return () => window.removeEventListener("load", refresh);
    },
    { dependencies: [mode], scope: section, revertOnUpdate: true },
  );

  // Met la 3D en pause quand le hero n'est plus à l'écran.
  useEffect(() => {
    if (mode !== "3d" || !stage.current) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(stage.current);
    return () => io.disconnect();
  }, [mode]);

  const is3d = mode !== "static";

  return (
    <section
      ref={section}
      className="relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden bg-espresso lg:block"
    >
      {/* Photo fixe : animations désactivées, ou navigateur sans WebGL */}
      <div className={`absolute inset-0 ${is3d ? "hidden motion-reduce:block" : "block"}`}>
        <Image
          src="/assets/img/photo-m61716670.jpg"
          alt="Deux filets d'espresso coulent dans une tasse blanche au comptoir du Café AYMANE"
          fill
          preload
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "45% 60%" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/20 sm:bg-gradient-to-r sm:from-espresso sm:via-espresso/75 sm:to-transparent"
        />
      </div>

      {/* Scène 3D : à droite sur ordinateur, au-dessus du texte sur téléphone (jamais sous la ligne de texte) */}
      {is3d && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_28%,rgba(201,164,92,0.16),transparent_70%)] motion-reduce:hidden lg:bg-[radial-gradient(ellipse_45%_60%_at_74%_55%,rgba(201,164,92,0.16),transparent_70%)]"
          />
          <div
            ref={stage}
            className="relative mt-20 h-[max(190px,calc(100svh-576px))] w-full shrink-0 [mask-image:linear-gradient(to_bottom,black_80%,transparent)] motion-reduce:hidden lg:absolute lg:inset-y-0 lg:right-0 lg:left-[46%] lg:mt-0 lg:h-auto lg:w-auto lg:[mask-image:linear-gradient(to_right,transparent,black_14%)]"
          >
            {mode === "3d" && <CoffeeScene progress={progress} compact={compact} active={active} />}
          </div>
        </>
      )}

      {/* Texte et boutons */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-6xl px-6 pb-28 lg:flex lg:h-full lg:items-center lg:pt-20 lg:pb-0">
        <div className="max-w-xl lg:max-w-[min(36rem,45vw)]">
          <div className="hero-in" style={{ animationDelay: "0.1s" }}>
            <p className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.3em] text-gold uppercase sm:mb-5">
              <span className="h-px w-8 bg-gold" aria-hidden />
              Café de spécialité · Guéliz
            </p>
          </div>
          <h1
            className="hero-in font-display text-[2.55rem] leading-[1.02] font-medium text-cream sm:text-6xl xl:text-7xl"
            style={{ animationDelay: "0.25s" }}
          >
            Le café torréfié <em className="text-gold">au cœur</em> de Marrakech
          </h1>
          <p
            className="hero-in mt-4 max-w-md text-base leading-7 text-latte sm:mt-6 sm:text-lg sm:leading-8"
            style={{ animationDelay: "0.4s" }}
          >
            Nos grains sont torréfiés sur place chaque semaine. Espresso, café filtre, thé à la menthe et pâtisseries
            maison, servis dès 7h30.
          </p>
          <div className="hero-in mt-7 flex gap-3 sm:mt-10 sm:gap-4" style={{ animationDelay: "0.55s" }}>
            <a
              href={whatsappLink(ORDER_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex h-14 flex-1 items-center justify-center px-6 text-base sm:flex-none sm:px-9"
            >
              Commander
            </a>
            <a
              href="#menu"
              className="btn-ghost inline-flex h-14 flex-1 items-center justify-center px-6 text-base sm:flex-none sm:px-9"
            >
              Voir la carte
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
