import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { actualites } from "@/lib/actualites";
import ActualiteCard from "@/components/ActualiteCard";

export const metadata: Metadata = {
  title: "Actualités",
  alternates: { canonical: "/actualites" },
  description: "Suivez l'actualité de Phila Academy Inc.",
};

export default function ActualitesPage() {
  return (
    <section className="py-16 md:py-20 bg-pa-bg">
      <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10">
        <div className="mb-10 flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-body text-sm text-pa-slate hover:text-pa-navy transition-colors"
          >
            <ArrowLeft size={16} /> Retour à l&apos;accueil
          </Link>
        </div>

        <div className="text-center">
          <p className="eyebrow text-sm text-pa-red">Actualités</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-pa-navy sm:text-4xl">
            Toutes les actualités
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-body text-[15px] text-pa-slate">
            Découvrez toutes les actualités de Phila Academy : partenariats,
            événements, résultats et nouveautés.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {actualites.map((actualite) => (
            <Link
              key={actualite.slug}
              href={`/actualites/${actualite.slug}`}
              className="block h-full"
            >
              <ActualiteCard actualite={actualite} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
