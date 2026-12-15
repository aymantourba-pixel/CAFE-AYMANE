import Image from "next/image";
import Navbar, { Logo } from "./_components/Navbar";
import Reveal from "./_components/Reveal";
import WhatsAppFab from "./_components/WhatsAppFab";
import { address, gallery, hours, mapEmbed, mapLink, menu, whatsappLink } from "./_components/data";

const ORDER_MESSAGE = "Bonjour Café AYMANE, je souhaite passer une commande.";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-xs font-medium tracking-[0.3em] text-gold uppercase">
      <span className="h-px w-8 bg-gold" aria-hidden />
      {children}
    </p>
  );
}

export default function CafeAymane() {
  return (
    <>
      <a
        href="#menu"
        className="sr-only z-[60] rounded-full bg-gold px-5 py-3 text-espresso focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Aller à la carte
      </a>
      <Navbar />

      <main id="top">
        {/* ---------------- HERO ---------------- */}
        <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-20 sm:items-center sm:pb-0">
          <div className="hero-zoom absolute inset-0">
            <Image
              src="/assets/img/photo-m61716670.jpg"
              alt="Deux filets d'espresso coulent dans une tasse blanche au comptoir du Café AYMANE"
              fill
              preload
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "45% 60%" }}
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/20 sm:bg-gradient-to-r sm:from-espresso sm:via-espresso/75 sm:to-transparent"
          />

          <div className="relative mx-auto w-full max-w-6xl px-6 pt-28">
            <div className="max-w-xl">
              <div className="hero-in" style={{ animationDelay: "0.1s" }}>
                <Eyebrow>Café de spécialité · Guéliz</Eyebrow>
              </div>
              <h1
                className="hero-in font-display text-5xl leading-[1.02] font-medium text-cream sm:text-7xl"
                style={{ animationDelay: "0.25s" }}
              >
                Le café torréfié <em className="text-gold">au cœur</em> de Marrakech
              </h1>
              <p
                className="hero-in mt-6 max-w-md text-lg leading-8 text-latte"
                style={{ animationDelay: "0.4s" }}
              >
                Nos grains sont torréfiés sur place chaque semaine. Espresso, café filtre, thé à la menthe et
                pâtisseries maison, servis dès 7h30.
              </p>
              <div
                className="hero-in mt-10 flex flex-col gap-4 sm:flex-row"
                style={{ animationDelay: "0.55s" }}
              >
                <a
                  href={whatsappLink(ORDER_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold inline-flex h-14 items-center justify-center px-9 text-base"
                >
                  Commander
                </a>
                <a href="#menu" className="btn-ghost inline-flex h-14 items-center justify-center px-9 text-base">
                  Voir la carte
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- MENU ---------------- */}
        <section id="menu" className="scroll-mt-20 bg-espresso py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Eyebrow>La carte</Eyebrow>
                <h2 className="font-display text-4xl font-medium sm:text-6xl">Cafés, thés &amp; douceurs</h2>
              </div>
              <p className="max-w-sm text-latte">
                Touchez un produit pour le commander directement sur WhatsApp. Prix en dirhams, service compris.
              </p>
            </Reveal>

            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {menu.map((item, i) => (
                <li key={item.name}>
                  <Reveal delay={(i % 4) * 90} className="h-full">
                    <a
                      href={whatsappLink(`Bonjour Café AYMANE, je voudrais commander : ${item.name} (${item.price} DH).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/10 bg-roast transition duration-300 hover:-translate-y-0.5 hover:border-gold/40"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          style={item.position ? { objectPosition: item.position } : undefined}
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-display text-2xl font-medium">{item.name}</h3>
                          <span className="shrink-0 font-display text-xl text-gold">{item.price} DH</span>
                        </div>
                        <p className="mt-2 flex-1 text-sm leading-6 text-latte">{item.description}</p>
                        <span className="mt-4 text-sm font-medium text-gold transition-colors group-hover:text-gold-light">
                          Commander →
                        </span>
                      </div>
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- LA MAISON ---------------- */}
        <section id="maison" className="scroll-mt-20 bg-roast py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Eyebrow>La maison</Eyebrow>
              <h2 className="font-display text-4xl leading-tight font-medium sm:text-6xl">
                Du grain vert à la tasse, <em className="text-gold">sous le même toit</em>
              </h2>
              <div className="mt-8 space-y-5 text-lg leading-8 text-latte">
                <p>
                  Café AYMANE est né d&apos;une idée simple : servir à Guéliz un café aussi soigné que ceux qu&apos;on
                  boit à Lisbonne ou à Melbourne, sans oublier le verre de thé qu&apos;on partage ici depuis toujours.
                </p>
                <p>
                  Nous sélectionnons des grains d&apos;Éthiopie, du Brésil et de Colombie, puis nous les torréfions
                  nous-mêmes chaque mardi. Les pâtisseries sortent du four le matin même.
                </p>
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-gold/15 pt-8">
                {[
                  ["Torréfaction", "Chaque mardi"],
                  ["Origines", "3 pays"],
                  ["Pâtisseries", "Faites le matin"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs tracking-[0.2em] text-latte uppercase">{k}</dt>
                    <dd className="mt-2 font-display text-2xl text-cream">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={150} className="grid grid-cols-5 gap-4">
              <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src="/assets/img/photo-m187311853-1200.webp"
                  alt="Un barista tasse le café moulu dans le porte-filtre au Café AYMANE"
                  fill
                  sizes="(min-width: 1024px) 320px, 60vw"
                  className="object-cover"
                  style={{ objectPosition: "58% 50%" }}
                />
              </div>
              <div className="relative col-span-2 mt-16 aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src="/assets/img/photo-m62054123-960.jpg"
                  alt="Tri à la main des grains de café verts avant la torréfaction"
                  fill
                  sizes="(min-width: 1024px) 210px, 40vw"
                  className="object-cover"
                  style={{ objectPosition: "25% 35%" }}
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- GALERIE ---------------- */}
        <section id="galerie" className="scroll-mt-20 bg-espresso py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-14">
              <Eyebrow>Galerie</Eyebrow>
              <h2 className="font-display text-4xl font-medium sm:text-6xl">Un matin au comptoir</h2>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
              {gallery.map((photo, i) => {
                const layout = [
                  "col-span-2 md:row-span-2 aspect-square md:aspect-auto",
                  "aspect-square",
                  "aspect-square",
                  "aspect-square",
                  "aspect-square",
                  "col-span-2 aspect-[2/1] md:hidden",
                ][i];
                return (
                  <Reveal key={photo.src} delay={(i % 3) * 100} className={`group relative overflow-hidden rounded-2xl ${layout}`}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={i === 0 ? "(min-width: 768px) 560px, 100vw" : "(min-width: 768px) 270px, 50vw"}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      style={{ objectPosition: photo.position }}
                    />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------- VISITE ---------------- */}
        <section id="visite" className="scroll-mt-20 bg-roast py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <Eyebrow>Nous trouver</Eyebrow>
              <h2 className="font-display text-5xl leading-none font-medium sm:text-8xl">
                {address.street}
                <span className="block text-gold italic">
                  {address.district}, {address.city}
                </span>
              </h2>
            </Reveal>

            <div className="mt-16 grid gap-10 lg:grid-cols-5">
              <Reveal className="lg:col-span-2">
                <h3 className="text-xs tracking-[0.3em] text-gold uppercase">Horaires</h3>
                <dl className="mt-6 divide-y divide-gold/15 border-y border-gold/15">
                  {hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4 py-4">
                      <dt className="text-latte">{h.days}</dt>
                      <dd className="font-display text-xl text-cream">{h.time}</dd>
                    </div>
                  ))}
                </dl>

                <h3 className="mt-10 text-xs tracking-[0.3em] text-gold uppercase">Adresse</h3>
                <p className="mt-4 text-lg leading-8 text-cream">
                  {address.street}
                  <br />
                  {address.district}, {address.city}
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row">
                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost inline-flex h-12 items-center justify-center px-7 text-sm"
                  >
                    Voir le quartier
                  </a>
                  <a
                    href={whatsappLink("Bonjour Café AYMANE, je voudrais réserver une table.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex h-12 items-center justify-center px-7 text-sm"
                  >
                    Réserver une table
                  </a>
                </div>
              </Reveal>

              <Reveal delay={150} className="lg:col-span-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/15 lg:aspect-auto lg:h-full lg:min-h-[420px]">
                  <iframe
                    title="Carte du quartier Guéliz à Marrakech"
                    src={mapEmbed}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full [filter:grayscale(0.6)_sepia(0.35)_brightness(0.85)_contrast(1.05)]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="border-t border-gold/15 bg-espresso">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Logo />
              <span className="font-display text-2xl">
                Café <span className="text-gold">AYMANE</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-6 text-latte">
              Café de spécialité torréfié sur place, thé à la menthe et pâtisseries maison à Guéliz.
            </p>
          </div>

          <nav aria-label="Pied de page">
            <h2 className="text-xs tracking-[0.3em] text-gold uppercase">Navigation</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ["#menu", "La carte"],
                ["#maison", "La maison"],
                ["#galerie", "Galerie"],
                ["#visite", "Nous trouver"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="link-underline text-cream/80 hover:text-cream">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs tracking-[0.3em] text-gold uppercase">Contact</h2>
            <p className="mt-5 text-sm leading-6 text-cream/80">
              {address.street}, {address.district}
              <br />
              Tous les jours dès 7h30
            </p>
            <a
              href={whatsappLink(ORDER_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-4 inline-block text-sm text-gold"
            >
              Commander sur WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-gold/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 pr-24 text-xs text-latte sm:flex-row sm:justify-between">
            <p>© Café AYMANE — site de démonstration réalisé par Aymane.</p>
            <a href="/cafe-aymane/credits" className="link-underline hover:text-cream">
              Photographies via Wikimedia Commons
            </a>
          </div>
        </div>
      </footer>

      <WhatsAppFab />
    </>
  );
}
