// Adresse publique du site, utilisée pour les liens de partage (Open Graph), robots.txt et sitemap.xml.
// En production, définissez NEXT_PUBLIC_SITE_URL (ex. https://www.mon-domaine.ma) chez l'hébergeur.
// Sur Vercel, l'adresse de production est reprise automatiquement si la variable manque.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
