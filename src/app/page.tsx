import type { Metadata } from "next";
import { Laptop, Briefcase, Users, Rocket } from "lucide-react";
import { PrimaryButton } from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import NewsSection from "@/components/NewsSection";
import HeroCarousel from "@/components/HeroCarousel";
import ParcoursSection from "@/components/ParcoursSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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
      <HeroCarousel />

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

      {/* PARCOURS D'ACCOMPAGNEMENT */}

      <ScrollReveal>

      <ParcoursSection />

      </ScrollReveal>


      {/* GALLERY SECTION */}
      <ScrollReveal>
      <GallerySection />
      </ScrollReveal>

      {/* TESTIMONIALS SECTION */}
      <ScrollReveal>
      <TestimonialsSection />
      </ScrollReveal>

      {/* NEWS SECTION */}
      <ScrollReveal>
      <NewsSection />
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
