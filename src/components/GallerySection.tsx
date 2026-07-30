"use client";

import { useState } from "react";
import { Play, ImageIcon, X } from "lucide-react";
import Image from "next/image";

const PHOTOS = [
  { src: "/AAACUEIL3.png", label: "Etudiants en cours" },
  { src: "/accueil.png", label: "Espace d'apprentissage" },
  { src: "/accueil2.png", label: "Travail en groupe" },
  { src: "/Apropos2.png", label: "Nos formateurs" },
  { src: "/PROPOS.png", label: "Ceremonie de remise" },
  { src: "/PPPROP.png", label: "Equipe Phila Academy" },
];

const VIDEOS = [
  { title: "Presentation Phila Academy", duration: "2:30" },
  { title: "Testimonage etudiant", duration: "1:45" },
  { title: "Cours en ligne", duration: "3:10" },
];

export default function GallerySection() {
  const [tab, setTab] = useState<"photos" | "videos">("photos");
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-20 bg-pa-bg">
      <div className="mx-auto max-w-page px-6 md:px-10">
        <div className="text-center">
          <p className="eyebrow text-sm text-pa-red">Galerie</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-pa-navy sm:text-4xl">
            Decouvrez notre univers
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-[15px] text-pa-slate">
            Explorez nos photos et videos pour voir Phila Academy en action
          </p>
        </div>

        <div className="mt-10 flex justify-center gap-4">
          <button
            type="button"
            onClick={() => setTab("photos")}
            className={"inline-flex items-center gap-2 rounded-pill border px-5 py-2.5 font-body text-sm font-semibold transition-colors " + (tab === "photos" ? "border-pa-red bg-pa-red text-white" : "border-pa-line bg-white text-pa-slate hover:border-pa-red hover:text-pa-red")}
          >
            <ImageIcon size={16} />
            Photos
          </button>
          <button
            type="button"
            onClick={() => setTab("videos")}
            className={"inline-flex items-center gap-2 rounded-pill border px-5 py-2.5 font-body text-sm font-semibold transition-colors " + (tab === "videos" ? "border-pa-red bg-pa-red text-white" : "border-pa-line bg-white text-pa-slate hover:border-pa-red hover:text-pa-red")}
          >
            <Play size={16} />
            Videos
          </button>
        </div>

        {tab === "photos" && (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {PHOTOS.map((photo, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLightbox(photo.src)}
                className="group relative aspect-[4/3] overflow-hidden rounded-card"
              >
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30" />
              </button>
            ))}
          </div>
        )}

        {tab === "videos" && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VIDEOS.map((video, i) => (
              <div
                key={i}
                className="group relative aspect-video overflow-hidden rounded-card bg-pa-navy"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pa-red/90 transition-transform duration-300 group-hover:scale-110">
                    <Play size={32} className="text-white" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="font-body text-sm font-medium text-white">{video.title}</p>
                  <p className="mt-1 font-body text-xs text-white/70">{video.duration}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {lightbox && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              aria-label="Fermer la galerie"
              className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
            >
              <X size={24} />
            </button>
            <div className="relative max-w-4xl w-full aspect-video">
              <Image
                src={lightbox}
                alt="Photo agrandie"
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
