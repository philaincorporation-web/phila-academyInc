export type Actualite = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  /** Un élément par paragraphe (texte brut, jamais de HTML). */
  content: string[];
  image: string;
  isFeatured?: boolean;
};

export const actualites: Actualite[] = [
  {
    slug: "nouvelle-partenariat-entreprise",
    title: "Phila Academy signe un partenariat stratégique avec des leaders du numérique",
    category: "Partenariat",
    date: "2025-07-15",
    excerpt:
      "Une collaboration innovante pour offrir des formations certifiées aux apprenants.",
    content: [
      "Phila Academy Inc vient de signer un partenariat stratégique avec plusieurs leaders du secteur numérique. Cette collaboration permettra à nos apprenants d'accéder à des formations certifiées et reconnues par l'industrie, ouvrant des perspectives professionnelles exceptionnelles.",
      "Ce partenariat marque une étape clé dans notre engagement à toujours offrir un enseignement d'excellence, aligné sur les besoins du marché actuel.",
    ],
    image: "/accueil.webp",
    isFeatured: true,
  },
  {
    slug: "session-webinaire-ia",
    title: "Webinaire : L'intelligence artificielle au service de l'apprentissage",
    category: "Événement",
    date: "2025-06-28",
    excerpt:
      "Revivez les enseignements clés de notre webinaire sur l'IA éducative.",
    content: [
      "Notre webinaire sur l'intelligence artificielle au service de l'apprentissage a rassemblé plus de 200 participants. Les intervenants ont présenté des cas concrets d'application de l'IA dans l'éducation, ainsi que des outils pratiques pour les formateurs et apprenants.",
      "L'enregistrement complet est disponible sur notre plateforme pour les participants.",
    ],
    image: "/accueil2.webp",
  },
  {
    slug: "resultats-examens-certifiants",
    title: "98% de réussite à nos examens certifiants — Félicitations à nos apprenants !",
    category: "Résultats",
    date: "2025-06-10",
    excerpt:
      "Un taux de réussite record pour nos sessions de certification.",
    content: [
      "Nous sommes ravis d'annoncer un taux de réussite de 98% à nos examens certifiants du dernier trimestre. Cette performance témoigne de la qualité de nos formations et de l'engagement de nos apprenants.",
      "Félicitations à toutes et à tous !",
    ],
    image: "/Apropos2.webp",
  },
  {
    slug: "nouveau-campus-numerique",
    title: "Ouverture d'un nouveau campus numérique à Libreville",
    category: "Infrastructure",
    date: "2025-05-22",
    excerpt:
      "Un espace moderne dédié aux formations en présentiel et hybrides.",
    content: [
      "Phila Academy ouvre un nouveau campus numérique situé au cœur de Libreville. Cet espace de 500 m² est équipé de salles de classe modernes, de laboratoires informatiques et d'espaces collaboratifs.",
      "Le campus sera officiellement inauguré le 5 juin 2025 lors d'une cérémonie au cours de laquelle seront présentés les nouveaux programmes.",
    ],
    image: "/AAACUEIL3.webp",
  },
  {
    slug: "programme-mentorship",
    title: "Lancement du programme de mentorat 2025",
    category: "Programme",
    date: "2025-04-30",
    excerpt:
      "Un accompagnement personnalisé sur 12 semaines avec nos experts.",
    content: [
      "Notre programme de mentorat revient en 2025 avec des experts expérimentés dans les domaines du numérique, du leadership et de l'entrepreneuriat.",
      "Les candidatures sont ouvertes jusqu'au 20 mai 2025.",
    ],
    image: "/PPPROP.webp",
  },
];
