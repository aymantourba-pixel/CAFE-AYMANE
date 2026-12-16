"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { address, hours, mapLink, whatsappLink } from "./data";
import { scrollToY } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SCENES = ["torrefier", "verser", "savourer", "trouver"] as const;

/** Photos de public/cafe-aymane/. `cut` = version détourée (PNG transparent) facultative,
 *  posée devant le mot terracotta pour l'effet de profondeur. */
export type ScenePhoto = { src: string | null; cut: string | null };

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Action = { label: string; href: string; external?: boolean };

function Scene({
  id,
  index,
  crumb,
  word,
  back,
  children,
  photo,
  alt,
  position = "center",
  primary,
  next,
  heading = "h2",
}: {
  id: string;
  index: number;
  crumb: string;
  word: React.ReactNode;
  back: string;
  children: React.ReactNode;
  photo: ScenePhoto;
  alt: string;
  position?: string;
  primary: Action;
  next: Action;
  heading?: "h1" | "h2";
}) {
  const Heading = heading;
  const ext = (a: Action) => (a.external ? { target: "_blank", rel: "noopener noreferrer" } : {});
  return (
    <section id={id} data-scene={index} className="story-scene overflow-hidden bg-creme">
      {/* Photo plein écran */}
      {photo.src && (
        <div className="scene-photo absolute inset-0">
          <Image
            src={photo.src}
            alt={alt}
            fill
            sizes="100vw"
            preload={index === 0}
            quality={75}
            className="object-cover"
            style={{ objectPosition: position }}
          />
        </div>
      )}

      {/* Voile beige pour que le texte reste lisible */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(239,230,218,0.92)_0%,rgba(239,230,218,0.35)_32%,rgba(239,230,218,0)_50%,rgba(239,230,218,0.4)_66%,rgba(239,230,218,0.95)_84%)] lg:bg-[linear-gradient(to_right,rgba(239,230,218,0.95)_0%,rgba(239,230,218,0.75)_28%,rgba(239,230,218,0)_52%)]"
      />

      {/* Mot terracotta : fondu dans la photo, derrière le produit détouré s'il existe */}
      <p
        aria-hidden
        style={{ "--chars": back.length } as React.CSSProperties}
        className="scene-back pointer-events-none absolute inset-x-0 top-[33%] text-center font-groovy leading-none whitespace-nowrap text-terra opacity-95 select-none [font-size:calc(94vw/(var(--chars)*0.8))] lg:top-[24%] lg:left-[36%] lg:[font-size:min(16vw,calc(60vw/(var(--chars)*0.8)))]"
      >
        {back}
      </p>
      {photo.cut && (
        <div className="scene-cut pointer-events-none absolute inset-0">
          <Image src={photo.cut} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
        </div>
      )}

      <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col px-6 pt-24 pb-8 sm:px-10 lg:justify-center lg:py-0">
        <div className="scene-title">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-brun-soft uppercase">{crumb}</p>
          <div className="flex items-center gap-6">
            <Heading className="font-retro text-[clamp(3rem,7vw,7.25rem)] leading-[0.9] font-black tracking-[-0.02em] text-brun [font-variation-settings:'SOFT'_100,'WONK'_1]">
              {word}
            </Heading>
            <svg viewBox="0 0 140 12" className="hidden w-28 shrink-0 text-brun lg:block" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M0 6h136M128 1l7 5-7 5" />
            </svg>
          </div>
        </div>

        <div className="flex-1 lg:hidden" />

        <div className="scene-body lg:mt-7 lg:max-w-[22rem]">
          <div className="text-[15px] leading-6 text-brun">{children}</div>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={primary.href}
              {...ext(primary)}
              className="inline-flex h-12 items-center justify-center rounded-full bg-brun px-7 text-sm font-semibold text-creme transition hover:-translate-y-px hover:bg-[#2a170f] active:translate-y-0 active:scale-[0.97]"
            >
              {primary.label}
            </a>
            <a
              href={next.href}
              {...ext(next)}
              aria-label={next.label}
              className="grid size-12 place-items-center rounded-full border border-brun/40 bg-creme/60 text-brun backdrop-blur-sm transition hover:bg-brun hover:text-creme active:scale-95"
            >
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Story({ photos }: { photos: Record<"grind" | "pour" | "sip" | "cafe", ScenePhoto> }) {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scenes = gsap.utils.toArray<HTMLElement>(".story-scene", root.current);
        const s1 = gsap.utils.selector(scenes[0]);

        // Entrée au chargement, juste quand le rideau du loader remonte : titre en fondu + glissement léger.
        gsap.from(s1(".scene-title > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.75 });
        gsap.from(s1(".scene-body"), { y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: 1.05 });
        gsap.from(s1(".scene-back"), { opacity: 0, y: 30, duration: 1.3, ease: "power2.out", delay: 0.7 });

        const tl = gsap.timeline({ defaults: { ease: "none" } });

        // Chaque photo avance doucement pendant qu'on lit la scène.
        const drift = (i: number, at: string | number) =>
          tl.fromTo(scenes[i].querySelectorAll(".scene-photo, .scene-cut"), { scale: 1.08 }, { scale: 1, duration: 1.4 }, at);

        tl.addLabel(SCENES[0], 0);
        drift(0, 0);

        for (let i = 1; i < scenes.length; i++) {
          const out = `out-${i}`;
          tl.addLabel(out, ">");
          // Passage flou + fondu entre deux scènes.
          tl.to(scenes[i - 1], { autoAlpha: 0, filter: "blur(18px)", duration: 0.55, ease: "power1.in" }, out);
          tl.fromTo(
            scenes[i],
            { autoAlpha: 0, filter: "blur(18px)" },
            { autoAlpha: 1, filter: "blur(0px)", duration: 0.55, ease: "power1.out" },
            `${out}+=0.15`,
          );
          const t = gsap.utils.selector(scenes[i]);
          tl.fromTo(t(".scene-title > *"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.06, ease: "power2.out" }, `${out}+=0.4`);
          tl.fromTo(t(".scene-body"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }, `${out}+=0.5`);
          tl.fromTo(t(".scene-back"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, `${out}+=0.3`);
          drift(i, `${out}+=0.15`);
          tl.addLabel(SCENES[i], `${out}+=0.9`);
        }
        tl.to({}, { duration: 0.3 });

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 4}`,
          pin: true,
          scrub: 1,
          animation: tl,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const time = self.progress * tl.duration();
            let current = 0;
            SCENES.forEach((s, i) => {
              if (time >= tl.labels[s] - 0.4) current = i;
            });
            if (counter.current) counter.current.textContent = `0${current + 1}`;
          },
        });

        // Liens #torrefier, #verser… : défiler jusqu'au bon moment de l'histoire.
        const onClick = (e: MouseEvent) => {
          const a = (e.target as HTMLElement).closest?.("a[href^='#']");
          const id = a?.getAttribute("href")?.slice(1);
          if (!id || !(SCENES as readonly string[]).includes(id)) return;
          e.preventDefault();
          const top = st.start + (st.end - st.start) * (tl.labels[id] / tl.duration());
          setTimeout(() => scrollToY(Math.ceil(top) + 2), 60);
        };
        document.addEventListener("click", onClick);

        const refresh = () => ScrollTrigger.refresh();
        document.fonts?.ready.then(refresh);
        window.addEventListener("load", refresh);
        return () => {
          document.removeEventListener("click", onClick);
          window.removeEventListener("load", refresh);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="story-stage relative">
      <Scene
        id="torrefier"
        index={0}
        heading="h1"
        crumb="Café AYMANE › Guéliz, Marrakech"
        word={
          <>
            <span className="sr-only">Café AYMANE — </span>Torréfier
          </>
        }
        back="Arôme"
        photo={photos.grind}
        alt="Grains de café qui tombent dans le moulin du Café AYMANE"
        primary={{ label: "Voir la carte", href: "#carte" }}
        next={{ label: "Étape suivante : verser", href: "#verser" }}
      >
        Nos grains arrivent verts d&apos;Éthiopie, du Brésil et de Colombie. Nous les torréfions sur place chaque
        mardi, puis on les moud à la commande.
      </Scene>

      <Scene
        id="verser"
        index={1}
        crumb="Méthodes › Café filtre"
        word="Verser"
        back="Lenteur"
        photo={photos.pour}
        alt="Eau versée sur un filtre V60 au Café AYMANE"
        position="50% 34%"
        primary={{
          label: "Commander un V60",
          href: whatsappLink("Bonjour Café AYMANE, je voudrais commander un café filtre V60 (24 DH)."),
          external: true,
        }}
        next={{ label: "Étape suivante : savourer", href: "#savourer" }}
      >
        Le café filtre V60, versé à la main en quatre minutes. Une origine à la fois, servie en carafe pour 24 DH.
      </Scene>

      <Scene
        id="savourer"
        index={2}
        crumb="La carte › Espresso & douceurs"
        word="Savourer"
        back="Instant"
        photo={photos.sip}
        alt="Tasse de café servie au Café AYMANE"
        primary={{ label: "Voir la carte", href: "#carte" }}
        next={{ label: "Étape suivante : nous trouver", href: "#trouver" }}
      >
        Espresso à 12 DH, cappuccino, flat white, thé à la menthe et cornes de gazelle du matin.
      </Scene>

      <Scene
        id="trouver"
        index={3}
        crumb="Nous trouver › Guéliz"
        word={
          <>
            Trouvez-
            <br />
            nous
          </>
        }
        back={address.district}
        photo={photos.cafe}
        alt="La salle du Café AYMANE à Guéliz"
        primary={{
          label: "Écrire sur WhatsApp",
          href: whatsappLink("Bonjour Café AYMANE, je voudrais réserver une table."),
          external: true,
        }}
        next={{ label: "Voir le quartier sur la carte", href: mapLink, external: true }}
      >
        <p className="font-semibold">
          {address.street}, {address.district}
        </p>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 text-sm leading-6">
          {hours.map((h) => (
            <div key={h.days} className="contents">
              <dt className="text-brun-soft">{h.days}</dt>
              <dd className="font-semibold">{h.time}</dd>
            </div>
          ))}
        </dl>
      </Scene>

      {/* Compteur de scènes */}
      <p className="story-anim pointer-events-none absolute right-10 bottom-8 z-40 hidden items-center gap-3 rounded-full bg-creme/70 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-brun backdrop-blur-sm lg:flex">
        <span ref={counter}>01</span>
        <span className="h-px w-10 bg-brun/40" />
        <span className="text-brun-soft">04</span>
      </p>
    </div>
  );
}
