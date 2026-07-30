"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type CarouselProps = {
  children: React.ReactNode;
  itemsPerView?: { mobile: number; tablet: number; desktop: number };
  autoSlide?: boolean;
  autoSlideInterval?: number;
  gap?: string;
  className?: string;
};

export default function Carousel({
  children,
  itemsPerView = { mobile: 1, tablet: 2, desktop: 3 },
  autoSlide = true,
  autoSlideInterval = 4000,
  gap = "gap-6",
  className = "",
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pause, setPause] = useState(false);

  const items = Array.isArray(children) ? children : [children];
  const totalItems = items.length;

  const getItemsPerView = useCallback(() => {
    if (typeof window === "undefined") return itemsPerView.desktop;
    const w = window.innerWidth;
    if (w < 640) return itemsPerView.mobile;
    if (w < 1024) return itemsPerView.tablet;
    return itemsPerView.desktop;
  }, [itemsPerView]);

  const maxIndex = Math.max(0, totalItems - getItemsPerView());

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (!autoSlide || totalItems <= getItemsPerView()) return;
    const interval = setInterval(() => {
      if (!pause) next();
    }, autoSlideInterval);
    return () => clearInterval(interval);
  }, [autoSlide, autoSlideInterval, next, pause, totalItems, getItemsPerView]);

  const handleMouseEnter = () => setPause(true);
  const handleMouseLeave = () => setPause(false);

  const offset = currentIndex * (100 / itemsPerView.mobile);

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="overflow-hidden">
        <div
          className={`flex transition-transform duration-500 ease-in-out ${gap}`}
          style={{ transform: `translateX(-${offset}%)` }}
        >
          {items.map((child,i) => (
            <div
              key={i}
              className="shrink-0"
              style={{ width: `${100 / itemsPerView.mobile}%` }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {totalItems > itemsPerView.mobile && (
        <>
          <button
            type="button"
            aria-label="Slide précédent"
            onClick={prev}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg transition-colors hover:bg-pa-red hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-pa-red"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Slide suivant"
            onClick={next}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg transition-colors hover:bg-pa-red hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-pa-red"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      <div className="mt-6 flex justify-center gap-2">
        {Array.from({ length: maxIndex + 1 }).map((_,i) => (
          <button
            key={i}
            type="button"
            aria-label={"Aller au slide " + (i + 1)}
            onClick={() => setCurrentIndex(i)}
            className={`h-2.5 rounded-full transition-all ${i === currentIndex ? "w-6 bg-pa-red" : "w-2.5 bg-pa-line"}`}
          />
        ))}
      </div>
    </div>
  );
}
