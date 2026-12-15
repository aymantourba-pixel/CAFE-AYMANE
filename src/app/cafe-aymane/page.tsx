import { existsSync } from "node:fs";
import path from "node:path";
import Header, { Wordmark } from "./_components/Header";
import Loader from "./_components/Loader";
import Marquee from "./_components/Marquee";
import Menu from "./_components/Menu";
import RevealObserver from "./_components/Reveal";
import {
  Ambiance,
  AvisClients,
  CafeEnGrains,
  CarteFidelite,
  FAQ,
  GrainALaTasse,
  LesChiffres,
  NosSignatures,
  NotreHistoire,
  NousTrouver,
  PetitDejeuner,
} from "./_components/Sections";
import Story, { type ScenePhoto } from "./_components/Story";
import { address, hours, whatsappLink } from "./_components/data";

// Photos des scènes, déposées dans public/cafe-aymane/ (grind, pour, sip, cafe).
// Une version détourée facultative (ex. grind-cut.png) passe devant le mot terracotta.
function findPhoto(name: string): ScenePhoto {
  const dir = path.join(process.cwd(), "public", "cafe-aymane");
  const pick = (base: string, exts: string[]) => {
    const ext = exts.find((e) => existsSync(path.join(dir, `${base}.${e}`)));
    return ext ? `/cafe-aymane/${base}.${ext}` : null;
  };
  return { src: pick(name, ["jpg", "jpeg", "webp", "png"]), cut: pick(`${name}-cut`, ["png", "webp"]) };
}

export default function CafeAymane() {
  return (
    <>
      <a
        href="#carte"
        className="sr-only z-[60] rounded-full bg-brun px-5 py-3 text-creme focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Aller à la carte
      </a>
      <Loader />
      <Header />

      <main>
        <Story
          photos={{ grind: findPhoto("grind"), pour: findPhoto("pour"), sip: findPhoto("sip"), cafe: findPhoto("cafe") }}
        />

        <Marquee />
        <NotreHistoire />
        <GrainALaTasse />

        {/* ---------------- LA CARTE ---------------- */}
        <section id="carte" className="scroll-mt-16 bg-creme py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <div className="flex flex-col justify-between gap-6 border-b border-brun/15 pb-10 md:flex-row md:items-end">
              <div data-reveal>
                <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-brun-soft uppercase">
                  Café AYMANE › La carte
                </p>
                <h2 className="font-retro text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] font-black tracking-[-0.02em] text-brun [font-variation-settings:'SOFT'_100,'WONK'_1]">
                  La carte <span className="font-groovy font-normal text-terra">en dirhams</span>
                </h2>
              </div>
              <p className="max-w-xs text-[15px] leading-6 text-brun-soft">
                Touchez un produit pour le commander sur WhatsApp. Service compris.
              </p>
            </div>

            <div data-reveal>
              <Menu />
            </div>
          </div>
        </section>

        <NosSignatures />
        <PetitDejeuner />
        <LesChiffres />
        <Ambiance />
        <AvisClients />
        <CarteFidelite />
        <CafeEnGrains />
        <FAQ />
        <NousTrouver />
      </main>
      <RevealObserver />

      {/* ---------------- FOOTER ---------------- */}
      <footer className="bg-brun text-creme">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-10 md:grid-cols-3">
          <div>
            <Wordmark className="text-2xl" />
            <p className="mt-5 max-w-xs text-sm leading-6 text-creme/70">
              Café de spécialité torréfié sur place, café filtre, thé à la menthe et pâtisseries maison à Guéliz.
            </p>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.22em] text-terra uppercase">Horaires</h2>
            <dl className="mt-5 space-y-2 text-sm">
              {hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-creme/10 pb-2">
                  <dt className="text-creme/70">{h.days}</dt>
                  <dd className="font-semibold">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.22em] text-terra uppercase">Contact</h2>
            <p className="mt-5 text-sm leading-6 text-creme/80">
              {address.street}, {address.district}, {address.city}
            </p>
            <a
              href={whatsappLink("Bonjour Café AYMANE, je souhaite passer une commande.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-12 items-center rounded-full bg-creme px-6 text-sm font-semibold text-brun transition hover:-translate-y-px hover:bg-white active:scale-[0.97]"
            >
              Commander sur WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-creme/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-creme/60 sm:flex-row sm:justify-between sm:px-10">
            <p>© Café AYMANE — site de démonstration réalisé par Aymane.</p>
            <a href="/cafe-aymane/credits" className="underline-offset-4 hover:text-creme hover:underline">
              Crédits photos
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
