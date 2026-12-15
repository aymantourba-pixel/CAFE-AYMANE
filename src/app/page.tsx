// 7et hna numéro dyal WhatsApp dyalek, b l'format international bla "+" w bla espaces.
// Matalan: "212612345678". Ila b9a khawi, l'bouton kayft7 WhatsApp bla destinataire.
const WHATSAPP_NUMBER = "212613277097";
const WHATSAPP_MESSAGE = "Salam Aymane, bghit site web";

const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden bg-black text-white">
      {/* Daw 7mer l'lfo9 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-red-600/25 blur-[120px]"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-lg font-semibold tracking-tight">
          Aymane<span className="text-red-500">.</span>
        </span>
        <span className="text-sm text-zinc-400">Développeur web</span>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 pb-24">
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-sm text-red-300">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          Disponible l des projets jdad
        </p>

        <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          Salam, ana Aymane,
          <br />
          <span className="text-red-500">kansayeb sites web</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
          Sites professionnels, sri3in w kaybanu mzyan f l&apos;portable w l&apos;PC.
          Tsiftli fikra dyalek, w nbniha lik.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-red-600 px-6 sm:px-8 text-base font-semibold text-white shadow-[0_0_40px_-8px] shadow-red-600/70 transition hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M3 21l1.65-4.95A8.5 8.5 0 1 1 8 19.5L3 21z" />
              <path d="M9.5 9.5c0 2.5 2.5 5 5 5l1-1.5-2-1-1 .75a3.5 3.5 0 0 1-1.25-1.25l.75-1-1-2-1.5 1z" />
            </svg>
            Twasel m3aya f WhatsApp
            <span className="transition group-hover:translate-x-1">→</span>
          </a>
        </div>
      </main>

      <footer className="relative z-10 mx-auto w-full max-w-5xl border-t border-white/10 px-6 py-6 text-sm text-zinc-500">
        © Aymane — Sites web professionnels
      </footer>
    </div>
  );
}
