"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { PrimaryButton, GhostButton } from "@/components/Button";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const SLIDES = [
  {
    src: "/PUB1.webp",
    word: "Apprendre.",
    alt: "Apprenants en formation chez Phila Academy",
    subtitle: "La formation d'aujourd'hui pour les leaders de demain.",
    description:
      "Phila Academy Inc vous accompagne dans l'acquisition de compétences numériques et professionnelles pour booster votre avenir.",
  },
  {
    src: "/PUB2.webp",
    word: "Innover.",
    alt: "Atelier numérique Phila Academy",
    subtitle: "Des parcours adaptés à vos besoins pour développer vos compétences.",
    description:
      "Des formations innovantes et interactives pour rester compétitif dans un monde en constante évolution.",
  },
  {
    src: "/AAACUEIL3.webp",
    word: "Réussir.",
    alt: "Étudiante souriante portant des livres",
    subtitle: "Votre avenir commence ici.",
    description:
      "Rejoignez Phila Academy Inc, votre partenaire vers l'excellence académique et professionnelle.",
  },
];

const INTERVAL = 6000;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const running = !userPaused && !hoverPaused && !reducedMotion;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [running]);

  const slide = SLIDES[current];

  return (
    <section
      className="relative isolate h-[580px] w-full overflow-hidden bg-pa-navy sm:h-[620px] md:h-[680px]"
      aria-roledescription="carrousel"
      aria-label="Présentation de Phila Academy"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      {SLIDES.map((s, index) => (
        <div
          key={s.src}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: index === current ? 1 : 0 }}
          aria-hidden={index !== current}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
              index === current && !reducedMotion ? "scale-105" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-pa-navy via-pa-navy/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-pa-navy/20 via-transparent to-pa-navy/30" />
        </div>
      ))}

      <div className="absolute inset-0 z-10 flex items-center">
        <div className="mx-auto w-full max-w-page px-4 sm:px-6 md:px-10">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
              {SLIDES.map((s, i) => (
                <span
                  key={s.word}
                  className={`block transition-colors duration-500 ${
                    i === current ? "text-pa-red" : "text-white"
                  }`}
                >
                  {s.word}
                </span>
              ))}
            </h1>

            {/* key = relance l'animation à chaque diapositive */}
            <div key={current} className="animate-fade-up" aria-live={running ? "off" : "polite"}>
              <p className="mt-5 font-display text-lg font-medium text-white/90 md:text-xl">
                {slide.subtitle}
              </p>
              <span className="mt-4 block h-[3px] w-16 rounded bg-pa-red" />
              <p className="mt-5 max-w-md font-body text-[15px] leading-relaxed text-white/85">
                {slide.description}
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <PrimaryButton href="/formations" className="w-full sm:w-auto">
                Découvrir nos formations
              </PrimaryButton>
              <GhostButton
                href="/a-propos"
                tone="light"
                className="w-full sm:w-auto"
              >
                En savoir plus
              </GhostButton>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 z-20 flex w-full items-center justify-center gap-2">
        {SLIDES.map((s, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === current ? "w-8 bg-pa-red" : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Diapositive ${index + 1} : ${s.word}`}
            aria-current={index === current ? "true" : undefined}
          />
        ))}
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          className="ml-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/15"
          aria-label={userPaused ? "Reprendre le défilement" : "Mettre le défilement en pause"}
        >
          {userPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
