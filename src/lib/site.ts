/**
 * Coordonnées et liens officiels, centralisés pour éviter les incohérences
 * entre les pages (contact, footer, référencement…).
 */

/**
 * Adresse publique du site, utilisée pour Google (sitemap, canonical) et les
 * aperçus de partage (WhatsApp, Facebook…).
 * → Définir NEXT_PUBLIC_SITE_URL quand le domaine sera choisi
 *   (ex. https://philaacademy.com). Sur Vercel, le domaine de production est
 *   utilisé automatiquement en attendant.
 */
function resolveSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE = {
  name: "Phila Academy Inc",
  url: resolveSiteUrl(),
  description:
    "Phila Academy Inc est un centre de formation et d'accompagnement dédié à la montée en compétences numériques et professionnelles, en ligne et en présentiel, à Libreville (Gabon).",
  email: "contact@philaacademy.com",
  // ⚠️ À vérifier : le footer affichait « 82 28 », la page contact « 82 29 ».
  phone: "+241 74 00 82 29",
  address: "Avenue de la Formation, Libreville, Gabon",
  city: "Libreville, Gabon",
  hours: "Lun – Ven, 8h00 – 18h00",
  // Renseigner les URL des réseaux sociaux : une icône sans URL n'est pas cliquable.
  social: {
    facebook: "",
    linkedin: "",
    instagram: "",
  },
} as const;

export const phoneHref = `tel:${SITE.phone.replace(/\s+/g, "")}`;

/** URL absolue d'un chemin du site (ex. absoluteUrl("/contact")). */
export const absoluteUrl = (path = "/") => `${SITE.url}${path}`;
