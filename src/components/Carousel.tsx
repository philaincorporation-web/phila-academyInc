"use client";

import { Children, useState, useEffect, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type CarouselProps = {
  children: ReactNode;
  itemsPerView?: { mobile: number; tablet: number; desktop: number };
  autoSlide?: boolean;
  autoSlideInterval?: number;
  /** Espace entre les cartes, en pixels. */
  gapPx?: number;
  className?: string;
  label?: string;
};

export default function Carousel({
  children,
  itemsPerView = { mobile: 1, tablet: 2, desktop: 3 },
  autoSlide = true,
  autoSlideInterval = 4000,
  gapPx = 24,
  className = "",
  label = "Carrousel",
}: CarouselProps) {
  const items = Children.toArray(children);
  const totalItems = items.length;
  const { mobile, tablet, desktop } = itemsPerView;

  // Valeur identique côté serveur et au premier rendu client (pas d'erreur
  // d'hydratation) ; la vraie valeur est calculée après le montage.
  const [perView, setPerView] = useState(desktop);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      const ipv = w < 640 ? mobile : w < 1024 ? tablet : desktop;
      setPerView(ipv);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, totalItems - ipv)));
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [mobile, tablet, desktop, totalItems]);

  const maxIndex = Math.max(0, totalItems - perView);

  const next = () => setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const prev = () => setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  useEffect(() => {
    if (!autoSlide || reducedMotion || paused || totalItems <= perView) return;
    const interval = setInterval(() => {
      setCurrentIndex((p) => (p >= maxIndex ? 0 : p + 1));
    }, autoSlideInterval);
    return () => clearInterval(interval);
  }, [autoSlide, autoSlideInterval, maxIndex, paused, reducedMotion, totalItems, perView]);

  // Le pourcentage du translate est relatif à la piste elle-même : comme chaque
  // carte fait exactement 1/perView de la piste (l'espacement est un padding
  // interne), le décalage est exact quel que soit le gap.
  const offset = currentIndex * (100 / perView);
  const half = gapPx / 2;

  return (
    <div
      className={`relative ${className}`}
      role="region"
      aria-roledescription="carrousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${offset}%)`, marginInline: -half }}
        >
          {items.map((child, i) => (
            <div
              key={i}
              className="shrink-0"
              role="group"
              aria-roledescription="diapositive"
              aria-label={`${i + 1} sur ${totalItems}`}
              style={{ width: `${100 / perView}%`, paddingInline: half }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {totalItems > perView && (
        <>
          <button
            type="button"
            aria-label="Diapositive précédente"
            onClick={prev}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-pa-navy shadow-lg transition-colors hover:bg-pa-red hover:text-white"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Diapositive suivante"
            onClick={next}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-pa-navy shadow-lg transition-colors hover:bg-pa-red hover:text-white"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </>
      )}

      {maxIndex > 0 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Aller à la diapositive ${i + 1}`}
              aria-current={i === currentIndex ? "true" : undefined}
              onClick={() => setCurrentIndex(i)}
              className={`h-2.5 rounded-full transition-all ${i === currentIndex ? "w-6 bg-pa-red" : "w-2.5 bg-pa-line hover:bg-pa-slate/40"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
