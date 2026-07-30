import Link from "next/link";
import { Clock, BarChart3, MonitorSmartphone, ArrowUpRight } from "lucide-react";
import type { Formation } from "@/lib/data";

export default function FormationCard({ formation }: { formation: Formation }) {
  return (
    <Link
      href={`/formations/${formation.slug}`}
      className="group flex flex-col rounded-card border border-pa-line bg-white p-7 shadow-[0_18px_40px_-32px_rgba(11,34,101,0.4)] transition-all hover:-translate-y-1 hover:border-pa-red/40"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="eyebrow rounded-pill bg-pa-navy/10 px-3 py-1 text-[11px] text-pa-navy">
          {formation.category}
        </span>
        {formation.isNew && (
          <span className="eyebrow rounded-pill bg-pa-red px-3 py-1 text-[11px] text-white">
            Nouveau
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-pa-ink group-hover:text-pa-red">
        {formation.title}
      </h3>
      <p className="mt-3 line-clamp-2 font-body text-sm leading-relaxed text-pa-slate">
        {formation.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-4 border-t border-pa-line pt-5 font-body text-[13px] text-pa-slate">
        <span className="inline-flex items-center gap-1.5">
          <Clock size={14} /> {formation.duration}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <BarChart3 size={14} /> {formation.level}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MonitorSmartphone size={14} /> {formation.format}
        </span>
      </div>

      <span className="mt-5 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-pa-red">
        Voir la formation
        <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
