import Image from "next/image";
import { GraduationCap, Laptop, Briefcase, Users, Rocket } from "lucide-react";
import { PrimaryButton, GhostButton } from "@/components/Button";
import CircuitMotif from "@/components/CircuitMotif";
import ScrollReveal from "@/components/ScrollReveal";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";

const FEATURES = [
  {
    icon: Laptop,
    tone: "red" as const,
    title: "Compétences numériques",
  },
  {
    icon: Briefcase,
    tone: "navy" as const,
    title: "Développement professionnel",
  },
  {
    icon: Users,
    tone: "red" as const,
    title: "Accompagnement personnalisé",
  },
  {
    icon: Rocket,
    tone: "navy" as const,
    title: "Innovation & leadership",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <ScrollReveal>
      <section className="relative overflow-hidden bg-pa-bg pb-20 pt-16 md:pb-28 md:pt-20">
        <CircuitMotif
          variant="dots"
          className="pointer-events-none absolute right-0 top-8 hidden h-32 w-56 text-pa-line md:block"
        />
        <div className="mx-auto flex max-w-page flex-col items-center gap-12 px-5 sm:px-6 md:flex-row md:items-center md:justify-between md:px-10">
          {/* Text */}
          <div className="animate-fade-up w-full md:w-1/2">
            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-pa-navy">APPRENDRE.</span>
              <br />
              <span className="text-pa-red">INNOVER.</span>
              <br />
              <span className="text-pa-navy">RÉUSSIR.</span>
            </h1>
            <p className="mt-5 max-w-md font-display text-lg md:text-xl font-medium text-pa-ink/90">
              La formation d&apos;aujourd&apos;hui pour les leaders de demain.
            </p>
            <span className="mt-4 block h-[3px] w-16 rounded bg-pa-red" />
            <p className="mt-5 max-w-md font-body text-[15px] leading-relaxed text-pa-slate">
              <strong className="text-pa-ink">Phila Academy Inc</strong> vous
              accompagne dans l&apos;acquisition de compétences numériques et
              professionnelles pour booster votre avenir.
            </p>

            <div className="mt-8 flex w-full flex-col gap-4 sm:flex-row sm:flex-wrap md:flex-nowrap">
              <PrimaryButton href="/formations" className="justify-center md:w-auto">
                Découvrir nos formations
              </PrimaryButton>
              <GhostButton href="/a-propos" className="justify-center md:w-auto">
                En savoir plus
              </GhostButton>
            </div>
          </div>

          {/* Image */}
          <div className="relative mx-auto w-full max-w-sm md:w-1/2 md:max-w-md lg:max-w-lg">
            <div className="absolute -top-6 right-10 h-14 w-14 rounded-2xl bg-pa-navy shadow-lg" />
            <div className="absolute inset-x-6 top-0 -z-10 aspect-[4/5] rounded-blob bg-pa-red" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-blob shadow-2xl">
              <Image
                src="/AAACUEIL3.png"
                alt="Étudiante souriante portant des livres et un sac à dos"
                fill
                priority
                sizes="(max-width: 640px) 360px, (max-width: 768px) 400px, 440px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Overlapping banner */}
        <div className="mx-auto mt-14 max-w-page px-4 sm:px-6 md:px-10">
          <div className="flex flex-col gap-6 rounded-card bg-gradient-to-br from-pa-navy to-pa-navy-dark p-8 text-white lg:flex-row lg:items-center lg:justify-between">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-pa-red">
              <GraduationCap size={26} />
            </span>
            <div className="flex-1">
              <p className="font-display text-lg md:text-xl font-bold">
                Formations en ligne et en présentiel
              </p>
              <p className="mt-2 max-w-2xl font-body text-sm md:text-[15px] text-white/75">
                Des parcours adaptés à vos besoins pour développer vos
                compétences et atteindre vos objectifs.
              </p>
            </div>
            <PrimaryButton href="/formations" className="self-start lg:self-auto">Voir les formations</PrimaryButton>
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* FEATURE CARDS */}
      <ScrollReveal>
      <section className="mx-auto max-w-page px-4 sm:px-6 md:px-10 pb-20">
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, tone }) => (
            <div
              key={title}
              className="flex flex-col items-center gap-4 rounded-card border border-pa-line bg-white px-4 sm:px-5 py-8 text-center shadow-[0_18px_40px_-28px_rgba(11,34,101,0.35)] transition-transform hover:-translate-y-1 hover:shadow-[0_20px_50px_-30px_rgba(11,34,101,0.4)]"
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                  tone === "red" ? "bg-pa-red/10 text-pa-red" : "bg-pa-navy/10 text-pa-navy"
                }`}
              >
                <Icon size={26} />
              </span>
              <p className="font-display text-[13px] sm:text-[15px] font-semibold leading-snug text-pa-ink">
                {title}
              </p>
              <span
                className={`h-[3px] w-8 rounded ${
                  tone === "red" ? "bg-pa-red" : "bg-pa-navy"
                }`}
              />
            </div>
          ))}
        </div>
      </section>
      </ScrollReveal>

      {/* GALLERY SECTION */}
      <ScrollReveal>
      <GallerySection />
      </ScrollReveal>

      {/* TESTIMONIALS SECTION */}
      <ScrollReveal>
      <TestimonialsSection />
      </ScrollReveal>

      {/* CLOSING BAND */}
      <ScrollReveal>
      <section className="relative overflow-hidden pb-24 pt-8 text-center">
        <p className="font-display text-2xl font-bold text-pa-navy sm:text-3xl md:text-4xl">
          Votre avenir commence ici.
        </p>
        <p className="mt-3 font-body text-sm md:text-[15px] text-pa-slate">
          <span className="font-semibold text-pa-navy">PHILA</span>{" "}
          <span className="font-semibold text-pa-red">ACADEMY</span>{" "}
          <span className="font-semibold text-pa-navy">INC</span>, votre
          partenaire vers l&apos;excellence.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <PrimaryButton href="/formations">Commencer maintenant</PrimaryButton>
        </div>
      </section>
      </ScrollReveal>
    </>
  );
}
