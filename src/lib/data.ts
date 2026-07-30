export type Formation = {
  slug: string;
  title: string;
  category: "Numérique" | "Développement pro" | "Leadership" | "Accompagnement";
  format: "En ligne" | "Présentiel" | "Hybride";
  duration: string;
  level: "Débutant" | "Intermédiaire" | "Avancé";
  isNew?: boolean;
  description: string;
  program: string[];
};

export const categories = [
  "Toutes",
  "Numérique",
  "Développement pro",
  "Leadership",
  "Accompagnement",
] as const;

export const formations: Formation[] = [
  {
    slug: "bureautique-avancee",
    title: "Bureautique avancée (Word, Excel, PowerPoint)",
    category: "Numérique",
    format: "Hybride",
    duration: "6 semaines",
    level: "Débutant",
    isNew: true,
    description:
      "Maîtrisez les outils bureautiques essentiels pour gagner en efficacité au quotidien : mise en forme, formules avancées et présentations percutantes.",
    program: [
      "Prise en main de la suite bureautique",
      "Formules et tableaux croisés dynamiques sur Excel",
      "Mise en page professionnelle sur Word",
      "Créer des présentations qui marquent avec PowerPoint",
    ],
  },
  {
    slug: "developpement-web",
    title: "Développement web front-end",
    category: "Numérique",
    format: "En ligne",
    duration: "10 semaines",
    level: "Intermédiaire",
    description:
      "HTML, CSS, JavaScript et React : construisez des interfaces web modernes et responsives à travers des projets concrets.",
    program: [
      "Structurer une page avec HTML sémantique",
      "Mettre en forme avec CSS et les grilles modernes",
      "Rendre une page interactive avec JavaScript",
      "Construire une interface avec React",
    ],
  },
  {
    slug: "marketing-digital",
    title: "Marketing digital & réseaux sociaux",
    category: "Numérique",
    format: "En ligne",
    duration: "8 semaines",
    level: "Débutant",
    description:
      "Élaborez une stratégie de contenu, pilotez vos campagnes publicitaires et mesurez vos résultats sur les principaux réseaux sociaux.",
    program: [
      "Construire une stratégie de contenu",
      "Créer des campagnes publicitaires efficaces",
      "Analyser ses indicateurs de performance",
      "Gérer une communauté en ligne",
    ],
  },
  {
    slug: "gestion-projet",
    title: "Gestion de projet (méthodes Agile & Scrum)",
    category: "Développement pro",
    format: "Présentiel",
    duration: "6 semaines",
    level: "Intermédiaire",
    description:
      "Planifiez, pilotez et livrez vos projets avec les méthodologies agiles utilisées par les équipes les plus performantes.",
    program: [
      "Les fondamentaux de la gestion de projet",
      "Cadrage et planification agile",
      "Animer des cérémonies Scrum efficaces",
      "Suivre l'avancement et gérer les risques",
    ],
  },
  {
    slug: "comptabilite-gestion",
    title: "Comptabilité et gestion financière",
    category: "Développement pro",
    format: "Présentiel",
    duration: "8 semaines",
    level: "Débutant",
    description:
      "Comprenez les états financiers, maîtrisez la tenue de comptes et pilotez la santé financière de votre structure.",
    program: [
      "Les bases de la comptabilité générale",
      "Lire et interpréter un bilan",
      "Élaborer un budget prévisionnel",
      "Piloter la trésorerie au quotidien",
    ],
  },
  {
    slug: "prise-de-parole",
    title: "Prise de parole en public & communication",
    category: "Développement pro",
    format: "Présentiel",
    duration: "4 semaines",
    level: "Débutant",
    description:
      "Gagnez en aisance et en impact devant un auditoire grâce à des mises en situation concrètes et un accompagnement individualisé.",
    program: [
      "Structurer un message clair et percutant",
      "Maîtriser sa voix, son corps et son rythme",
      "Gérer le trac et les imprévus",
      "S'entraîner en conditions réelles",
    ],
  },
  {
    slug: "leadership-management",
    title: "Leadership et management d'équipe",
    category: "Leadership",
    format: "Hybride",
    duration: "8 semaines",
    level: "Avancé",
    isNew: true,
    description:
      "Développez un style de leadership authentique, motivez vos équipes et pilotez le changement avec confiance.",
    program: [
      "Identifier son style de leadership",
      "Motiver et fédérer une équipe",
      "Conduire le changement",
      "Prendre des décisions sous pression",
    ],
  },
  {
    slug: "entrepreneuriat-innovation",
    title: "Entrepreneuriat & innovation",
    category: "Leadership",
    format: "En ligne",
    duration: "10 semaines",
    level: "Intermédiaire",
    description:
      "De l'idée au plan d'affaires : structurez votre projet entrepreneurial et apprenez à convaincre vos premiers partenaires.",
    program: [
      "Valider une idée d'affaires",
      "Construire un modèle économique",
      "Rédiger un business plan convaincant",
      "Lever des fonds et convaincre un jury",
    ],
  },
  {
    slug: "coaching-carriere",
    title: "Coaching de carrière et employabilité",
    category: "Accompagnement",
    format: "Présentiel",
    duration: "4 semaines",
    level: "Débutant",
    description:
      "Clarifiez votre projet professionnel, optimisez votre CV et préparez vos entretiens avec un accompagnement personnalisé.",
    program: [
      "Faire le bilan de ses compétences",
      "Construire un CV et un profil en ligne percutants",
      "Réussir ses entretiens d'embauche",
      "Bâtir un plan d'action professionnel",
    ],
  },
  {
    slug: "mentorat-jeunes-pros",
    title: "Mentorat pour jeunes professionnels",
    category: "Accompagnement",
    format: "Hybride",
    duration: "12 semaines",
    level: "Débutant",
    description:
      "Un accompagnement individuel sur plusieurs mois avec un mentor expérimenté pour réussir vos premiers pas professionnels.",
    program: [
      "Définir ses objectifs de carrière",
      "Développer son réseau professionnel",
      "Points de suivi réguliers avec un mentor",
      "Bilan et plan de progression",
    ],
  },
];

export const engagementStats = [
  { value: "1500+", label: "Apprenants formés" },
  { value: "40+", label: "Formations disponibles" },
  { value: "30+", label: "Experts formateurs" },
  { value: "95%", label: "Taux de satisfaction" },
];
