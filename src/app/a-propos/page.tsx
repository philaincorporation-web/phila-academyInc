import Image from "next/image";
import type { Metadata } from "next";
import { Target, Eye, Gem, GraduationCap, Monitor, User, Briefcase } from "lucide-react";
import { GhostButton } from "@/components/Button";
import CircuitMotif from "@/components/CircuitMotif";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "À propos",
  alternates: { canonical: "/a-propos" },
  description:
    "Découvrez la mission, la vision et les valeurs de Phila Academy Inc, centre de formation dédié à la montée en compétences numériques et professionnelles.",
};

const ENGAGEMENTS = [
  {
    icon: Target,
    title: "Notre mission",
    tone: "navy" as const,
    body: "Offrir des formations de qualité et un accompagnement personnalisé pour développer les compétences numériques et professionnelles adaptées aux besoins du marché.",
  },
  {
    icon: Eye,
    title: "Notre vision",
    tone: "red" as const,
    body: "Devenir une référence en matière de formation innovante en Afrique francophone et contribuer à l'émergence d'une génération de leaders compétents et engagés.",
  },
  {
    icon: Gem,
    title: "Nos valeurs",
    tone: "navy" as const,
    list: ["Excellence", "Innovation", "Intégrité", "Inclusion", "Impact"],
  },
];

const STATS = [
  { icon: GraduationCap, value: "1500+", label: "Apprenants formés", tone: "navy" as const },
  { icon: Monitor, value: "40+", label: "Formations disponibles", tone: "red" as const },
  { icon: User, value: "30+", label: "Experts formateurs", tone: "navy" as const },
  { icon: Briefcase, value: "95%", label: "Taux de satisfaction", tone: "red" as const },
];

export default function AProposPage() {
  return (
    <>
      {/* HERO (pas de ScrollReveal : visible dès le chargement) */}
      <section className="relative overflow-hidden pb-20 pt-16 md:pb-24 md:pt-20">
        <div className="mx-auto grid max-w-page items-center gap-10 px-4 sm:px-6 md:px-10 lg:grid-cols-[1fr_1.05fr]">
          <div className="animate-fade-up">
            <p className="eyebrow text-sm text-pa-red">À propos de</p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold leading-[1.08] text-pa-navy">
              PHILA ACADEMY
              <br />
              INC
            </h1>
            <span className="mt-5 block h-[3px] w-16 rounded bg-pa-red" />

            <p className="mt-5 max-w-md font-body text-[15px] leading-relaxed text-pa-slate">
              <strong className="text-pa-ink">PHILA ACADEMY INC</strong> est un
              centre de formation et d&apos;accompagnement dédié à la montée en
              compétences numériques et professionnelles.
            </p>
            <p className="mt-4 max-w-md font-body text-[15px] leading-relaxed text-pa-slate">
              Nous croyons en un apprentissage accessible, innovant et orienté
              résultats pour préparer chacun à relever les défis de demain.
            </p>

            <div className="mt-8">
              <GhostButton href="/formations">Découvrir nos formations</GhostButton>
            </div>
          </div>

          {/* Image + quote card */}
          <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] md:max-w-[460px]">
            <div className="absolute -top-6 left-8 z-10 h-14 w-14 rounded-2xl bg-pa-navy shadow-lg" />
            <div className="absolute inset-x-10 top-4 -z-10 aspect-[4/5] rounded-blob bg-pa-red" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-blob shadow-2xl">
              <Image
                src="/PPPROP.webp"
                alt="Équipe de formateurs Phila Academy autour d’un ordinateur portable"
                fill
                priority
                sizes="(max-width: 640px) 360px, (max-width: 768px) 400px, 460px"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 mx-auto -mt-12 w-[92%] sm:-mt-14 sm:w-[85%] rounded-card bg-pa-navy p-5 sm:p-7 text-white shadow-2xl">
              <span className="font-display text-3xl sm:text-4xl font-extrabold leading-none text-pa-red">
                &ldquo;
              </span>
              <p className="mt-1 font-display text-[15px] sm:text-[17px] font-medium leading-snug">
                Notre mission est simple&nbsp;: vous donner les compétences
                d&apos;aujourd&apos;hui pour construire le monde de demain.
              </p>
              <span className="mt-4 block h-[3px] w-10 rounded bg-pa-red" />
            </div>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT */}
      <ScrollReveal>
      <section className="relative overflow-hidden bg-white py-16 md:py-20">
        <CircuitMotif
          variant="branch"
          className="pointer-events-none absolute -left-6 top-10 hidden h-40 w-40 text-pa-line lg:block"
        />
        <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10 text-center">
          <p className="eyebrow text-sm text-pa-red">Notre engagement</p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-pa-navy">
            Former. Accompagner. Transformer.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ENGAGEMENTS.map(({ icon: Icon, title, body, list, tone }) => (
              <div
                key={title}
                className="flex flex-col items-center rounded-card border border-pa-line bg-white p-6 sm:p-8 text-center shadow-[0_18px_40px_-28px_rgba(11,34,101,0.25)] transition-all hover:-translate-y-1"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-full ${
                    tone === "navy" ? "bg-pa-navy text-white" : "bg-pa-red text-white"
                  }`}
                >
                  <Icon size={26} />
                </span>
                <p
                  className={`mt-6 eyebrow text-sm ${
                    tone === "navy" ? "text-pa-navy" : "text-pa-red"
                  }`}
                >
                  {title}
                </p>
                {body && (
                  <p className="mt-4 font-body text-[15px] leading-relaxed text-pa-slate">
                    {body}
                  </p>
                )}
                {list && (
                  <ul className="mt-4 space-y-2 text-left font-body text-[15px] text-pa-slate">
                    {list.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-pa-red" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* STATS */}
      <ScrollReveal>
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10 text-center">
          <p className="eyebrow text-sm text-pa-red">Phila Academy en chiffres</p>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {STATS.map(({ icon: Icon, value, label, tone }) => (
              <div key={label} className="flex flex-col items-center">
                <span
                  className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl ${
                    tone === "navy" ? "bg-pa-navy text-white" : "bg-pa-red text-white"
                  }`}
                >
                  <Icon size={24} />
                </span>
                <p className="mt-4 sm:mt-5 font-display text-3xl sm:text-4xl font-extrabold text-pa-ink">
                  {value}
                </p>
                <p className="mt-1 font-body text-[13px] sm:text-[15px] text-pa-slate">{label}</p>
                <span
                  className={`mt-3 h-[3px] w-8 rounded ${
                    tone === "navy" ? "bg-pa-navy" : "bg-pa-red"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>
    </>
  );
}
