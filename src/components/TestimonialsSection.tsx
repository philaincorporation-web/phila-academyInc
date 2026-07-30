"use client";

import Carousel from "./Carousel";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Marie Kabongo",
    role: "Developpement web",
    text: "Phila Academy a transforme ma carreira grace a une formation de qualite et un accompagnement personnalise. Je recommande a 100 %.",
  },
  {
    name: "Jean-Michel Nsama",
    role: "Marketing digital",
    text: "Les formateurs sont des professionnels du secteur qui partagent une experience concre et actionable. Les cours sont pertinents et interactifs.",
  },
  {
    name: "Grace Lumbala",
    role: "Entrepreneuriat",
    text: "Grace aux formations Phila Academy, jai pu lancer mon propre business online. Les resources fournies sont exceptionnelles.",
  },
  {
    name: "David Mputu",
    role: "Gestion de projet",
    text: "La methode Agile enseinee ici ma permis de reprendre le controle de mes projets. Les resultats parlent de eux-memes.",
  },
  {
    name: "Sarah Ngenge",
    role: "Bureautique avancee",
    text: "Jai acquiert des competences que je ne connaissais pas et qui me sont immediatement utiles dans mon travail quotidien.",
  },
  {
    name: "Paul Tshimanga",
    role: "Leadership",
    text: "Phila Academy ne se contente pas denseigner des techniques, elle aide a developper un etat desprit de leader.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-page px-6 md:px-10">
        <div className="text-center">
          <p className="eyebrow text-sm text-pa-red">Temoignages</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-pa-navy sm:text-4xl">
            Ce quils disent de nous
          </h2>
        </div>

        <div className="mt-12">
          <Carousel
            itemsPerView={{ mobile: 1, tablet: 2, desktop: 3 }}
            autoSlide={true}
            autoSlideInterval={5000}
            gap="gap-6"
          >
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="flex flex-col rounded-card border border-pa-line bg-pa-bg p-8 shadow-[0_18px_40px_-28px_rgba(11,34,101,0.25)] transition-all hover:-translate-y-1"
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mt-5 flex-1 font-body text-[15px] leading-relaxed text-pa-slate">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-6 border-t border-pa-line pt-5">
                  <p className="font-display text-[15px] font-bold text-pa-ink">{t.name}</p>
                  <p className="mt-1 font-body text-sm text-pa-slate">{t.role}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
