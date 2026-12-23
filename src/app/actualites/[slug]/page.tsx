import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, ArrowLeft } from "lucide-react";
import { actualites } from "@/lib/actualites";
import JsonLd from "@/components/JsonLd";
import { SITE, absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return actualites.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const actualite = actualites.find((a) => a.slug === slug);
  if (!actualite) return { title: "Actualité non trouvée" };
  return {
    title: actualite.title,
    description: actualite.excerpt,
    alternates: { canonical: `/actualites/${slug}` },
    openGraph: {
      type: "article",
      title: actualite.title,
      description: actualite.excerpt,
      publishedTime: actualite.date,
      images: [{ url: actualite.image, alt: actualite.title }],
    },
  };
}

export default async function ActualiteDetailPage({ params }: Props) {
  const { slug } = await params;
  const actualite = actualites.find((a) => a.slug === slug);

  if (!actualite) {
    notFound();
  }

  const formattedDate = new Date(actualite.date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="relative min-h-screen bg-pa-bg py-8 sm:py-12 md:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: actualite.title,
          description: actualite.excerpt,
          datePublished: actualite.date,
          image: [absoluteUrl(actualite.image)],
          mainEntityOfPage: absoluteUrl(`/actualites/${actualite.slug}`),
          publisher: { "@type": "Organization", name: SITE.name, logo: absoluteUrl("/philaAcademyLogo.webp") },
        }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href="/actualites"
          className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-pa-slate transition-colors hover:text-pa-red"
        >
          <ArrowLeft size={16} /> Toutes les actualités
        </Link>

        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-card shadow-2xl sm:mt-8">
          <Image
            src={actualite.image}
            alt={actualite.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover object-center"
          />
        </div>

        <header className="mt-6 sm:mt-8">
          <span className="eyebrow inline-block rounded-pill bg-pa-red/10 px-3 py-1 text-xs font-semibold text-pa-red">
            {actualite.category}
          </span>
          <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight text-pa-navy sm:text-3xl md:text-4xl">
            {actualite.title}
          </h1>
          <p className="mt-3 inline-flex items-center gap-1.5 font-body text-sm text-pa-slate">
            <Calendar size={14} aria-hidden="true" />
            <time dateTime={actualite.date}>{formattedDate}</time>
          </p>
        </header>

        <div className="mt-6 max-w-3xl space-y-4 font-body text-base leading-relaxed text-pa-ink/85">
          {actualite.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 border-t border-pa-line pt-6 sm:mt-10 sm:pt-8">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-pa-navy transition-colors hover:text-pa-red"
          >
            <ArrowLeft size={16} /> Retour aux actualités
          </Link>
        </div>
      </div>
    </article>
  );
}
