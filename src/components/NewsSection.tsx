import Link from "next/link";
import { actualites } from "@/lib/actualites";
import Carousel from "@/components/Carousel";
import ActualiteCard from "@/components/ActualiteCard";

export default function NewsSection() {
  return (
    <section className="py-16 md:py-20 bg-pa-bg">
      <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10">
        <div className="text-center">
          <p className="eyebrow text-sm text-pa-red">Actualités</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-pa-navy sm:text-4xl">
            L&apos;actualité de Phila Academy
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-[15px] text-pa-slate">
            Suivez l&apos;actualité de Phila Academy : partenariats, événements,
            résultats et nouveautés de nos formations.
          </p>
        </div>

        <div className="mt-10">
          <Carousel
            autoSlide={true}
            autoSlideInterval={5000}
            itemsPerView={{ mobile: 1, tablet: 2, desktop: 3 }}
            label="Actualités"
          >
            {actualites.map((actualite) => (
              <Link
                key={actualite.slug}
                href={`/actualites/${actualite.slug}`}
                className="block h-full"
              >
                <ActualiteCard actualite={actualite} />
              </Link>
            ))}
          </Carousel>

          <div className="mt-10 text-center">
            <Link
              href="/actualites"
              className="font-body text-sm font-semibold text-pa-red hover:text-pa-red-light transition-colors"
            >
              Voir toutes les actualités
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
