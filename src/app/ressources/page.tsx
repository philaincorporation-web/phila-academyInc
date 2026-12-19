import type { Metadata } from "next";
import { FileText, PlayCircle, Download, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Ressources",
  alternates: { canonical: "/ressources" },
  description:
    "Guides pratiques, webinaires et foire aux questions pour accompagner votre montée en compétences avec Phila Academy Inc.",
};

const RESOURCES = [
  {
    icon: FileText,
    tag: "Guide",
    title: "Bien choisir sa formation en 5 étapes",
    body: "Un guide pratique pour identifier vos objectifs et sélectionner le parcours qui vous correspond.",
  },
  {
    icon: PlayCircle,
    tag: "Webinaire",
    title: "Les métiers du numérique en 2026",
    body: "Un replay animé par nos experts pour comprendre les compétences les plus recherchées sur le marché.",
  },
  {
    icon: Download,
    tag: "Modèle",
    title: "Modèle de CV professionnel",
    body: "Un modèle prêt à l'emploi pour mettre en valeur vos compétences auprès des recruteurs.",
  },
  {
    icon: FileText,
    tag: "Guide",
    title: "Réussir sa reconversion professionnelle",
    body: "Les étapes clés pour construire un projet de reconversion solide et réaliste.",
  },
  {
    icon: PlayCircle,
    tag: "Webinaire",
    title: "Leadership : diriger sans épuiser son équipe",
    body: "Un échange avec nos formateurs sur les pratiques de management durable.",
  },
  {
    icon: Download,
    tag: "Modèle",
    title: "Grille d'auto-évaluation des compétences",
    body: "Un outil simple pour faire le point sur vos acquis avant de choisir une formation.",
  },
];

const FAQ = [
  {
    q: "Les formations sont-elles certifiantes ?",
    a: "Oui, la majorité de nos formations donnent lieu à une attestation de réussite reconnue par nos partenaires professionnels.",
  },
  {
    q: "Puis-je suivre une formation à distance ?",
    a: "La plupart de nos parcours sont disponibles en ligne, en présentiel ou en format hybride, selon vos disponibilités.",
  },
  {
    q: "Proposez-vous un accompagnement après la formation ?",
    a: "Oui, nos programmes d'accompagnement incluent un suivi individuel pour vous aider à mettre en pratique vos nouvelles compétences.",
  },
];

export default function RessourcesPage() {
  return (
    <>
      <section className="py-12 md:py-16 text-center">
        <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10">
          <p className="eyebrow text-sm text-pa-red">Ressources</p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-pa-navy">
            Des outils pour avancer, même hors formation
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-body text-[15px] leading-relaxed text-pa-slate">
            Guides pratiques, webinaires et modèles conçus par nos formateurs
            pour vous accompagner à chaque étape.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-page px-4 sm:px-6 md:px-10 pb-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map(({ icon: Icon, tag, title, body }) => (
            <div
              key={title}
              className="flex flex-col rounded-card border border-pa-line bg-white p-6 shadow-[0_18px_40px_-32px_rgba(11,34,101,0.4)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-32px_rgba(11,34,101,0.5)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pa-red/10 text-pa-red">
                <Icon size={22} />
              </span>
              <span className="mt-5 eyebrow text-xs text-pa-navy">{tag}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-pa-ink">{title}</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-pa-slate">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10">
          <div className="flex items-center gap-3">
            <HelpCircle className="text-pa-red" size={26} />
            <h2 className="font-display text-xl sm:text-2xl font-bold text-pa-navy">
              Questions fréquentes
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FAQ.map(({ q, a }) => (
              <div key={q} className="rounded-card border border-pa-line p-6 md:p-7">
                <p className="font-display text-[15px] font-bold text-pa-ink">{q}</p>
                <p className="mt-3 font-body text-sm leading-relaxed text-pa-slate">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
