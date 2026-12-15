import { whatsappLink } from "./data";

/** Bouton WhatsApp toujours visible, en bas à droite. */
export default function WhatsAppFab() {
  return (
    <a
      href={whatsappLink("Bonjour Café AYMANE, j'ai une question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire au Café AYMANE sur WhatsApp"
      className="fab fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#1a120d] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] ring-1 ring-gold/40 transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 active:scale-95 sm:right-8 sm:bottom-8 sm:h-16 sm:w-16"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/cafe-aymane/whatsapp.svg" alt="" width={32} height={32} className="h-8 w-8 sm:h-9 sm:w-9" />
    </a>
  );
}
