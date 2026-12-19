/**
 * Données structurées (schema.org) lues par Google pour enrichir les résultats
 * de recherche. Le « < » est échappé pour qu'aucun texte ne puisse fermer la balise.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
