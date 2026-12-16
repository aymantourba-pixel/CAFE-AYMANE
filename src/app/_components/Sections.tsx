import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import CountUp from "./CountUp";
import { address, hours, whatsappLink } from "./data";
import {
  GOOGLE_REVIEW_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  ambiance,
  avisPistes,
  chiffres,
  etapes,
  faq,
  ftour,
  grains,
  histoire,
  signatures,
} from "./content";

/* ---------------- Briques communes ---------------- */

type Tone = "light" | "dark";

const wrap = "mx-auto max-w-7xl px-6 sm:px-10";
const hasPublicFile = (src: string) => existsSync(path.join(process.cwd(), "public", src));
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Title({
  crumb,
  children,
  accent,
  tone = "light",
  tight = false,
  as: Tag = "h2",
}: {
  crumb: string;
  children: ReactNode;
  accent?: string;
  tone?: Tone;
  tight?: boolean;
  as?: "h2";
}) {
  const dark = tone === "dark";
  return (
    <div data-reveal>
      <p className={`mb-3 text-[11px] font-semibold tracking-[0.22em] uppercase ${dark ? "text-creme/60" : "text-brun-soft"}`}>
        {crumb}
      </p>
      <Tag
        className={`font-retro text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] font-black tracking-[-0.02em] [font-variation-settings:'SOFT'_100,'WONK'_1] ${
          dark ? "text-creme" : "text-brun"
        }`}
      >
        {children}{accent && !tight && " "}{accent && <span className="font-groovy font-normal text-terra">{accent}</span>}
      </Tag>
    </div>
  );
}

function Pill({ href, children, tone = "light", external = false }: { href: string; children: ReactNode; tone?: Tone; external?: boolean }) {
  const dark = tone === "dark";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition hover:-translate-y-px active:translate-y-0 active:scale-[0.97] ${
        dark ? "bg-creme text-brun hover:bg-white" : "bg-brun text-creme hover:bg-[#2a170f]"
      }`}
    >
      {children}
    </a>
  );
}

function WhatsIcon({ className = "size-4" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/cafe-aymane/whatsapp.svg" alt="" className={className} />;
}

// Étoiles décoratives, en contour : une invitation à noter, pas une note affichée.
function OutlineStars({ className = "size-5" }: { className?: string }) {
  return (
    <span className="flex gap-1.5 text-terra" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        >
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </span>
  );
}

/* ---------------- 1. Notre histoire ---------------- */

export function NotreHistoire() {
  return (
    <section id="histoire" className="scroll-mt-16 bg-creme py-24 sm:py-32">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
        <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sable">
          <Image src={histoire.image} alt={histoire.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <Title crumb="Café AYMANE › Qui sommes-nous" accent="histoire">
            Notre
          </Title>
          <div data-reveal style={delay(120)} className="mt-8 max-w-xl space-y-5 text-[17px] leading-8 text-brun-soft">
            {histoire.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <div data-reveal style={delay(200)} className="mt-9">
            <Pill href="#etapes">Voir comment on travaille</Pill>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 2. Du grain à la tasse ---------------- */

export function GrainALaTasse() {
  return (
    <section id="etapes" className="scroll-mt-16 bg-brun py-24 text-creme sm:py-32">
      <div className={wrap}>
        <Title crumb="Notre méthode › 4 étapes" accent="à la tasse" tone="dark">
          Du grain
        </Title>
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {etapes.map((e, i) => (
            <li key={e.n} data-reveal style={delay(i * 110)}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[#4a2f22]">
                <Image src={e.image} alt={e.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <p className="mt-6 font-groovy text-5xl leading-none text-terra">{e.n}</p>
              <h3 className="mt-3 font-retro text-2xl font-bold">{e.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-creme/70">{e.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- 3. Nos signatures ---------------- */

export function NosSignatures() {
  return (
    <section id="signatures" className="scroll-mt-16 bg-brun py-24 text-creme sm:py-32">
      <div className={wrap}>
        <Title crumb="Uniquement chez nous" accent="signatures" tone="dark">
          Nos
        </Title>
        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          {signatures.map((s, i) => (
            <article key={s.name} data-reveal style={delay(i * 120)} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#4a2f22] lg:aspect-[3/4]">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  style={{ objectPosition: s.position }}
                />
                <span className="absolute top-4 left-4 rounded-full bg-creme px-3 py-1 font-retro text-sm font-bold text-brun">
                  {s.price} DH
                </span>
              </div>
              <h3 className="mt-6 font-retro text-[1.7rem] leading-tight font-bold">{s.name}</h3>
              <p className="mt-3 text-[15px] leading-7 text-creme/70">{s.story}</p>
              <a
                href={whatsappLink(`Bonjour Café AYMANE, je voudrais commander : ${s.name} (${s.price} DH).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-terra"
              >
                <span className="link-underline group-hover/cta:bg-[length:100%_1px]">Commander sur WhatsApp →</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 4. Petit-déjeuner marocain ---------------- */

export function PetitDejeuner() {
  return (
    <section id="petit-dejeuner" className="scroll-mt-16 bg-creme py-24 sm:py-32">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Title crumb="Le matin › Ftour beldi" accent="marocain">
            Petit-déjeuner
          </Title>
          <p data-reveal className="max-w-xs text-[15px] leading-6 text-brun-soft">
            {ftour.hours}. Pain et crêpes faits maison chaque matin.
          </p>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {ftour.formules.map((f, i) => (
            <article
              key={f.name}
              data-reveal
              style={delay(i * 120)}
              className={`flex flex-col overflow-hidden rounded-[1.5rem] ${f.featured ? "bg-brun text-creme" : "bg-sable text-brun"}`}
            >
              {/* La photo n'apparaît que si le fichier existe dans public/ (sinon la carte reste propre, sans trou). */}
              {hasPublicFile(f.image) && (
                <div className="relative aspect-[4/3]">
                  <Image src={f.image} alt={f.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-retro text-2xl font-bold">{f.name}</h3>
                  <span className="shrink-0 font-retro text-2xl font-bold text-terra">{f.price} DH</span>
                </div>
                <ul className={`mt-5 flex-1 space-y-2.5 text-[15px] ${f.featured ? "text-creme/80" : "text-brun-soft"}`}>
                  {f.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-terra" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Pill href={whatsappLink(`Bonjour Café AYMANE, je voudrais la ${f.name} (${f.price} DH).`)} tone={f.featured ? "dark" : "light"} external>
                    Commander
                  </Pill>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 5. Les chiffres ---------------- */

export function LesChiffres() {
  return (
    <section aria-labelledby="chiffres-titre" className="bg-brun py-24 text-creme sm:py-28">
      <div className={wrap}>
        <h2 id="chiffres-titre" className="sr-only">
          Café AYMANE en chiffres
        </h2>
        <dl className="grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {chiffres.map((c, i) => (
            <div key={c.label} data-reveal style={delay(i * 100)} className="border-l border-creme/20 pl-6">
              <dt className="sr-only">{c.label}</dt>
              <dd>
                <span className="block font-groovy text-[clamp(3rem,6vw,4.75rem)] leading-none text-terra">
                  <CountUp value={c.value} prefix={c.prefix} suffix={c.suffix} />
                </span>
                <span className="mt-3 block text-[15px] text-creme/70" aria-hidden>
                  {c.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------- 6. L'ambiance ---------------- */

export function Ambiance() {
  return (
    <section id="ambiance" className="scroll-mt-16 bg-creme py-24 sm:py-32">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Title crumb="Sur place › Guéliz" accent="ambiance" tight>
            L&apos;
          </Title>
          <div data-reveal>
            <Pill href={INSTAGRAM_URL} external>
              Suivez-nous sur Instagram
            </Pill>
          </div>
        </div>
        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {ambiance.map((p, i) => (
            <div key={p.src} data-reveal style={delay((i % 3) * 100)} className="group mb-5 break-inside-avoid overflow-hidden rounded-[1.25rem] bg-sable">
              <Image
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
        <p data-reveal className="mt-6 text-sm text-brun-soft">
          {INSTAGRAM_HANDLE}
        </p>
      </div>
    </section>
  );
}

/* ---------------- 7. Avis clients ---------------- */

export function AvisClients() {
  // Le bouton Google n'apparaît qu'avec un vrai lien (voir GOOGLE_REVIEW_URL dans content.ts).
  const googleUrl = GOOGLE_REVIEW_URL.startsWith("https://") ? GOOGLE_REVIEW_URL : null;
  const cta =
    "inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full px-8 text-[15px] font-semibold transition hover:-translate-y-px active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none sm:w-auto";

  return (
    <section id="avis" className="scroll-mt-16 bg-brun py-24 text-creme sm:py-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20`}>
        <div>
          <Title crumb="Avis clients" accent="compte" tone="dark">
            Votre avis
          </Title>
          <p data-reveal style={delay(120)} className="mt-8 max-w-lg text-[17px] leading-8 text-creme/75">
            Un café qui vous a plu, un accueil qui vous a marqué&nbsp;? Dites-le en quelques mots. Votre avis aide
            d&apos;autres amateurs de café à trouver notre comptoir de Guéliz, et nous aide à faire encore mieux.
          </p>
          <div data-reveal style={delay(200)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {googleUrl && (
              <a href={googleUrl} target="_blank" rel="noopener noreferrer" className={`${cta} bg-creme text-brun hover:bg-white`}>
                Laisser un avis sur Google
              </a>
            )}
            <a
              href={whatsappLink("Bonjour Café AYMANE, je voudrais partager mon avis : ")}
              target="_blank"
              rel="noopener noreferrer"
              className={
                googleUrl
                  ? `${cta} border border-creme/30 text-creme hover:border-creme/60`
                  : `${cta} bg-creme text-brun hover:bg-white`
              }
            >
              <WhatsIcon />
              Donner mon avis sur WhatsApp
            </a>
          </div>
        </div>

        {/* Carte « Quelques mots suffisent » */}
        <div data-reveal style={delay(160)} className="relative overflow-hidden rounded-[1.75rem] bg-[#4a2f22] p-8 sm:p-10">
          <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-terra/15" aria-hidden />
          <div className="relative">
            <OutlineStars className="size-6" />
            <p className="mt-6 font-retro text-[1.75rem] leading-tight font-bold">Quelques mots suffisent</p>
            <ol className="mt-8 space-y-6">
              {avisPistes.map((p) => (
                <li key={p.n} className="flex gap-5">
                  <span className="w-12 shrink-0 font-groovy text-3xl leading-none text-terra" aria-hidden>
                    {p.n}
                  </span>
                  <span>
                    <span className="block font-retro text-lg font-bold">{p.title}</span>
                    <span className="mt-1 block text-[15px] leading-6 text-creme/70">{p.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 8. Carte fidélité ---------------- */

function Bean({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.7 3.3c-3-1.8-7.6-.4-10.6 3.4-3 3.9-3.4 8.8-.8 11.3-.2-2.4 1.3-5 3.5-6.7 2.3-1.8 4.3-3.9 4.9-6.6.1-.6.2-1.1.2-1.6.9.1 2 .1 2.8.2zM19.6 5.5c.4 2.6-1.2 5.3-3.4 7-2.3 1.8-4.2 3.8-4.8 6.5-.1.6-.2 1.2-.2 1.7 3 .6 6.7-1 9.2-4.3 2.8-3.6 3.3-8.1 1.2-10.9z" />
    </svg>
  );
}

export function CarteFidelite() {
  return (
    <section id="fidelite" className="scroll-mt-16 bg-creme py-24 sm:py-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
        <div>
          <Title crumb="Carte fidélité" accent="offert">
            Le 10ᵉ café est
          </Title>
          <p data-reveal style={delay(120)} className="mt-8 max-w-md text-[17px] leading-8 text-brun-soft">
            Un tampon à chaque café, thé ou petit-déjeuner. Au dixième, c&apos;est pour nous. Demandez votre carte au comptoir : elle est gratuite.
          </p>
        </div>

        {/* La carte, dessinée en CSS */}
        <div data-reveal style={delay(160)} className="mx-auto w-full max-w-md">
          <div className="relative aspect-[1.6/1] -rotate-2 overflow-hidden rounded-[1.25rem] bg-brun p-6 text-creme shadow-[0_30px_60px_-25px_rgba(59,36,24,0.55)] transition-transform duration-500 hover:rotate-0 sm:p-8">
            <div className="absolute -top-16 -right-16 size-48 rounded-full bg-terra/25" aria-hidden />
            <div className="relative flex items-start justify-between">
              <span className="font-retro text-lg leading-none font-black tracking-tight [font-variation-settings:'SOFT'_100]">
                CAFÉ <span className="font-normal opacity-60">/</span> AYMANE
              </span>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-creme/60 uppercase">Carte fidélité</span>
            </div>
            <ol className="relative mt-6 grid grid-cols-5 gap-2.5 sm:mt-8 sm:gap-3" aria-label="10 cases à tamponner, la dixième est offerte">
              {Array.from({ length: 10 }, (_, i) => {
                const stamped = i < 6;
                const last = i === 9;
                return (
                  <li
                    key={i}
                    className={`grid aspect-square place-items-center rounded-full border ${
                      last ? "border-terra bg-terra text-creme" : stamped ? "border-creme/30 bg-creme/10 text-terra" : "border-dashed border-creme/30"
                    }`}
                  >
                    {last ? (
                      <span className="text-[9px] font-bold tracking-wide uppercase sm:text-[10px]">Offert</span>
                    ) : stamped ? (
                      <Bean className="size-1/2" />
                    ) : (
                      <span className="text-xs text-creme/40">{i + 1}</span>
                    )}
                  </li>
                );
              })}
            </ol>
            <p className="relative mt-5 text-xs text-creme/60 sm:mt-7">Guéliz, Marrakech · 1 tampon = 1 commande</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 9. Café en grains à emporter ---------------- */

export function CafeEnGrains() {
  return (
    <section id="grains" className="scroll-mt-16 bg-brun py-24 text-creme sm:py-32">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Title crumb="À emporter › Torréfié cette semaine" accent="en grains" tone="dark">
            Café
          </Title>
          <p data-reveal className="max-w-xs text-[15px] leading-6 text-creme/70">
            En grains ou moulu pour votre méthode, sur demande.
          </p>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {grains.map((g, i) => (
            <article key={g.name} data-reveal style={delay(i * 120)} className="group">
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-sable">
                <Image
                  src={g.image}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="font-retro text-2xl font-bold">
                  {g.name} <span className="font-normal text-creme/60">· {g.region}</span>
                </h3>
                <span className="shrink-0 font-retro text-2xl font-bold text-terra">{g.price} DH</span>
              </div>
              <p className="mt-2 text-[15px] text-creme/70">
                {g.notes} — {g.weight}
              </p>
              <div className="mt-6">
                <Pill
                  href={whatsappLink(`Bonjour Café AYMANE, je voudrais un sachet de café ${g.name} ${g.region} (${g.weight}, ${g.price} DH).`)}
                  tone="dark"
                  external
                >
                  <WhatsIcon />
                  Commander sur WhatsApp
                </Pill>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 10. FAQ ---------------- */

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-16 bg-creme py-24 sm:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
        <div>
          <Title crumb="Bon à savoir" accent="fréquentes">
            Questions
          </Title>
          <p data-reveal style={delay(120)} className="mt-6 max-w-sm text-[15px] leading-6 text-brun-soft">
            Une autre question ? Écrivez-nous sur WhatsApp, on répond vite.
          </p>
        </div>
        <div data-reveal style={delay(150)} className="border-t border-brun/15">
          {faq.map((f) => (
            <details key={f.q} className="faq-item group border-b border-brun/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-retro text-xl font-bold text-brun transition-colors hover:text-terra sm:text-2xl">
                {f.q}
                <span className="faq-icon grid size-10 shrink-0 place-items-center rounded-full border border-brun/25 text-lg transition-[rotate] duration-300" aria-hidden>
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-[16px] leading-7 text-brun-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 11. Nous trouver ---------------- */

export function NousTrouver() {
  const q = encodeURIComponent(`${address.street}, ${address.district}, ${address.city}`);
  return (
    <section id="nous-trouver" className="scroll-mt-16 bg-sable py-24 sm:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-16`}>
        <div>
          <Title crumb="Venir au café" accent="trouver">
            Nous
          </Title>
          <address data-reveal style={delay(100)} className="mt-8 text-[17px] leading-7 text-brun not-italic">
            {address.street}
            <br />
            {address.district}, {address.city}
          </address>
          <dl data-reveal style={delay(160)} className="mt-6 max-w-sm space-y-2 text-[15px]">
            {hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-6 border-b border-brun/15 pb-2">
                <dt className="text-brun-soft">{h.days}</dt>
                <dd className="font-semibold text-brun">{h.time}</dd>
              </div>
            ))}
          </dl>
          <a
            data-reveal
            style={delay(220)}
            href={whatsappLink("Bonjour Café AYMANE, j'ai une question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 flex h-16 w-full max-w-sm items-center justify-center gap-3 rounded-full bg-brun text-base font-semibold text-creme transition hover:-translate-y-px hover:bg-[#2a170f] active:translate-y-0 active:scale-[0.98]"
          >
            <WhatsIcon className="size-5" />
            Écrire sur WhatsApp
          </a>
        </div>
        <div data-reveal style={delay(120)} className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-creme lg:aspect-[5/4]">
          <iframe
            title={`Plan Google Maps : ${address.street}, ${address.district}`}
            src={`https://www.google.com/maps?q=${q}&z=16&output=embed`}
            className="absolute inset-0 size-full border-0 grayscale-[0.35] sepia-[0.15]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
