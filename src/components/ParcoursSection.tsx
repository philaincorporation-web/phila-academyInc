import Image from "next/image";
import { PrimaryButton } from "@/components/Button";

const STEPS = [
  {
    image: "/image/04-programme-1-objectifs-hd.webp",
    title: "Définir vos objectifs",
    body: "Un premier entretien pour faire le point sur votre parcours, vos ambitions et les compétences à développer.",
  },
  {
    image: "/image/05-programme-2-reseau-hd.webp",
    title: "Développer votre réseau",
    body: "Ateliers, rencontres et mises en relation avec des professionnels pour ouvrir de nouvelles opportunités.",
  },
  {
    image: "/image/06-programme-3-suivi-hd.webp",
    title: "Un suivi régulier",
    body: "Des points réguliers avec votre mentor, en présentiel ou à distance, pour avancer à votre rythme.",
  },
  {
    image: "/image/07-programme-4-bilan-hd.webp",
    title: "Bilan & résultats",
    body: "Un bilan concret de vos progrès et un plan d'action pour la suite de votre carrière.",
  },
];

export default function ParcoursSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10">
        {/* Introduction : photo + texte */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="absolute -left-3 -top-3 h-16 w-16 rounded-2xl bg-pa-red sm:-left-4 sm:-top-4" aria-hidden="true" />
            <div className="relative aspect-[16/10] overflow-hidden rounded-card shadow-2xl">
              <Image
                src="/image/01-image-principale-hd.webp"
                alt="Un formateur Phila Academy accompagne une apprenante dans son projet"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="eyebrow text-sm text-pa-red">Accompagnement personnalisé</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-pa-navy sm:text-4xl">
              Votre parcours en 4 étapes
            </h2>
            <span className="mt-5 block h-[3px] w-16 rounded bg-pa-red" />
            <p className="mt-5 max-w-lg font-body text-[15px] leading-relaxed text-pa-slate">
              Au-delà de la formation, nos mentors vous accompagnent de la
              définition de vos objectifs jusqu&apos;au bilan de vos résultats.
              Un suivi humain, concret et adapté à votre situation.
            </p>
            <PrimaryButton href="/formations?categorie=Accompagnement" className="mt-8">
              Être accompagné
            </PrimaryButton>
          </div>
        </div>

        {/* Étapes */}
        <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col overflow-hidden rounded-card border border-pa-line bg-white shadow-[0_18px_40px_-32px_rgba(11,34,101,0.4)] transition-transform hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] bg-white">
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                  className="object-contain p-2"
                />
              </div>
              <div className="flex flex-1 flex-col border-t border-pa-line p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pa-navy font-display text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-pa-ink">{step.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-pa-slate">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
