import Carousel from "./Carousel";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Marie Kabongo",
    role: "Développement web",
    text: "Phila Academy a transformé ma carrière grâce à une formation de qualité et un accompagnement personnalisé. Je recommande à 100 % !",
  },
  {
    name: "Jean-Michel Nsama",
    role: "Marketing digital",
    text: "Les formateurs sont des professionnels du secteur qui partagent une expérience concrète et directement applicable. Les cours sont pertinents et interactifs.",
  },
  {
    name: "Grace Lumbala",
    role: "Entrepreneuriat",
    text: "Grâce aux formations Phila Academy, j'ai pu lancer mon propre business en ligne. Les ressources fournies sont exceptionnelles.",
  },
  {
    name: "David Mputu",
    role: "Gestion de projet",
    text: "La méthode Agile enseignée ici m'a permis de reprendre le contrôle de mes projets. Les résultats parlent d'eux-mêmes.",
  },
  {
    name: "Sarah Ngenge",
    role: "Bureautique avancée",
    text: "J'ai acquis des compétences que je ne maîtrisais pas et qui me sont immédiatement utiles dans mon travail quotidien.",
  },
  {
    name: "Paul Tshimanga",
    role: "Leadership",
    text: "Phila Academy ne se contente pas d'enseigner des techniques : elle aide à développer un véritable état d'esprit de leader.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10">
        <div className="text-center">
          <p className="eyebrow text-sm text-pa-red">Témoignages</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-pa-navy sm:text-4xl">
            Ce qu&apos;ils disent de nous
          </h2>
        </div>

        <div className="mt-12">
          <Carousel
            itemsPerView={{ mobile: 1, tablet: 2, desktop: 3 }}
            autoSlide
            autoSlideInterval={5000}
            label="Témoignages"
          >
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                className="flex h-full flex-col rounded-card border border-pa-line bg-pa-bg p-8"
              >
                <div className="flex gap-1" role="img" aria-label="Note : 5 sur 5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-body text-[15px] leading-relaxed text-pa-slate">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-pa-line pt-5">
                  <p className="font-display text-[15px] font-bold text-pa-ink">{t.name}</p>
                  <p className="mt-1 font-body text-sm text-pa-slate">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
