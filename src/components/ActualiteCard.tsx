import Image from "next/image";
import { Calendar, ArrowUpRight } from "lucide-react";
import type { Actualite } from "@/lib/actualites";

export default function ActualiteCard({ actualite }: { actualite: Actualite }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-card border border-pa-line bg-white shadow-[0_18px_40px_-32px_rgba(11,34,101,0.4)] transition-all hover:-translate-y-1 hover:border-pa-red/40">
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image
          src={actualite.image}
          alt={actualite.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 eyebrow rounded-pill bg-pa-red px-3 py-1 text-[11px] font-semibold text-white">
          {actualite.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold leading-snug text-pa-ink line-clamp-2 group-hover:text-pa-red">
          {actualite.title}
        </h3>
        <p className="mt-2 line-clamp-2 font-body text-sm leading-relaxed text-pa-slate flex-1">
          {actualite.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between font-body text-xs text-pa-slate">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} />
            {new Date(actualite.date).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="inline-flex items-center gap-1 text-pa-red font-semibold">
            Lire la suite
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </div>
  );
}
