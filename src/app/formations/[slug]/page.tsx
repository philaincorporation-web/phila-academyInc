import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, BarChart3, MonitorSmartphone, CheckCircle2, ArrowLeft } from "lucide-react";
import { formations } from "@/lib/data";
import { PrimaryButton } from "@/components/Button";
import FormationCard from "@/components/FormationCard";
import JsonLd from "@/components/JsonLd";
import { SITE, absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return formations.map((f) => ({ slug: f.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const formation = formations.find((f) => f.slug === slug);
  return {
    title: formation ? formation.title : "Formation",
    description: formation?.description,
    alternates: { canonical: `/formations/${slug}` },
  };
}

export default async function FormationDetailPage({ params }: Props) {
  const { slug } = await params;
  const formation = formations.find((f) => f.slug === slug);
  if (!formation) notFound();

  const related = formations
    .filter((f) => f.category === formation.category && f.slug !== formation.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: formation.title,
          description: formation.description,
          url: absoluteUrl(`/formations/${formation.slug}`),
          inLanguage: "fr",
          provider: { "@type": "EducationalOrganization", name: SITE.name, sameAs: SITE.url },
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: formation.format === "En ligne" ? "Online" : formation.format === "Présentiel" ? "Onsite" : "Blended",
            courseWorkload: formation.duration,
          },
        }}
      />
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10">
          <Link
            href="/formations"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-pa-slate hover:text-pa-red"
          >
            <ArrowLeft size={16} /> Toutes les formations
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="eyebrow rounded-pill bg-pa-navy/10 px-3 py-1 text-[11px] text-pa-navy">
                {formation.category}
              </span>
              <h1 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold leading-tight text-pa-ink">
                {formation.title}
              </h1>
              <p className="mt-4 font-body text-[15px] leading-relaxed text-pa-slate">
                {formation.description}
              </p>

              <h2 className="mt-10 font-display text-xl font-bold text-pa-navy">
                Programme
              </h2>
              <ul className="mt-5 space-y-3">
                {formation.program.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-[15px] text-pa-ink">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-pa-red" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="h-fit rounded-card border border-pa-line bg-pa-bg p-6 md:p-7">
              <div className="space-y-4 font-body text-[15px] text-pa-ink">
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-pa-red" />
                  <span>Durée : {formation.duration}</span>
                </div>
                <div className="flex items-center gap-3">
                  <BarChart3 size={18} className="text-pa-red" />
                  <span>Niveau : {formation.level}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MonitorSmartphone size={18} className="text-pa-red" />
                  <span>Format : {formation.format}</span>
                </div>
              </div>
              <PrimaryButton href="/contact" className="mt-7 w-full">
                S&apos;inscrire à cette formation
              </PrimaryButton>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-pa-navy">
              Formations similaires
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((f) => (
                <FormationCard key={f.slug} formation={f} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
