"use client";

import { useEffect, useRef, useState } from "react";
import { Play, ImageIcon, X } from "lucide-react";
import Image from "next/image";

const PHOTOS = [
  { src: "/AAACUEIL3.webp", label: "Étudiants en cours" },
  { src: "/accueil.webp", label: "Espace d'apprentissage" },
  { src: "/accueil2.webp", label: "Travail en groupe" },
  { src: "/Apropos2.webp", label: "Nos formateurs" },
  { src: "/PROPOS.webp", label: "Cérémonie de remise" },
  { src: "/PPPROP.webp", label: "Équipe Phila Academy" },
];

const VIDEO = {
  src: "/promo-phila-academy.mp4",
  poster: "/PUB1.webp",
  title: "Phila Academy en 30 secondes",
};

const TAB =
  "inline-flex items-center gap-2 rounded-pill border px-5 py-2.5 font-body text-sm font-semibold transition-colors ";
const TAB_ON = "border-pa-red bg-pa-red text-white";
const TAB_OFF = "border-pa-line bg-white text-pa-slate hover:border-pa-red hover:text-pa-red";

export default function GallerySection() {
  const [tab, setTab] = useState<"photos" | "videos">("photos");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const isOpen = lightbox !== null;

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % PHOTOS.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + PHOTOS.length) % PHOTOS.length));
      // Garde le focus dans la boîte de dialogue (un seul élément focusable).
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      openerRef.current?.focus();
    };
  }, [isOpen]);

  const photo = lightbox !== null ? PHOTOS[lightbox] : null;

  return (
    <section className="bg-pa-bg py-16 md:py-20">
      <div className="mx-auto max-w-page px-4 sm:px-6 md:px-10">
        <div className="text-center">
          <p className="eyebrow text-sm text-pa-red">Galerie</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-pa-navy sm:text-4xl">
            Découvrez notre univers
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-[15px] text-pa-slate">
            Explorez nos photos et vidéos pour voir Phila Academy en action.
          </p>
        </div>

        <div className="mt-10 flex justify-center gap-4" role="group" aria-label="Type de média">
          <button
            type="button"
            onClick={() => setTab("photos")}
            aria-pressed={tab === "photos"}
            className={TAB + (tab === "photos" ? TAB_ON : TAB_OFF)}
          >
            <ImageIcon size={16} aria-hidden="true" />
            Photos
          </button>
          <button
            type="button"
            onClick={() => setTab("videos")}
            aria-pressed={tab === "videos"}
            className={TAB + (tab === "videos" ? TAB_ON : TAB_OFF)}
          >
            <Play size={16} aria-hidden="true" />
            Vidéo
          </button>
        </div>

        {tab === "photos" && (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PHOTOS.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={(e) => {
                  openerRef.current = e.currentTarget;
                  setLightbox(i);
                }}
                aria-label={`Agrandir la photo : ${p.label}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-card"
              >
                <Image
                  src={p.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-body text-sm font-semibold text-white">{p.label}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {tab === "videos" && (
          <figure className="mx-auto mt-8 max-w-4xl">
            <video
              controls
              preload="none"
              poster={VIDEO.poster}
              className="aspect-video w-full rounded-card bg-pa-navy shadow-2xl"
            >
              <source src={VIDEO.src} type="video/mp4" />
              Votre navigateur ne peut pas lire cette vidéo.
            </video>
            <figcaption className="mt-3 text-center font-body text-sm text-pa-slate">
              {VIDEO.title}
            </figcaption>
          </figure>
        )}

        {photo && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={photo.label}
            onClick={() => setLightbox(null)}
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Fermer"
              onClick={() => setLightbox(null)}
              className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
            >
              <X size={24} aria-hidden="true" />
            </button>
            <figure className="relative aspect-video w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <Image src={photo.src} alt={photo.label} fill sizes="100vw" className="object-contain" />
            </figure>
            <p className="absolute bottom-6 font-body text-sm text-white/80">
              {photo.label} · {lightbox! + 1}/{PHOTOS.length}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
