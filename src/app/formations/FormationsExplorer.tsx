"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories, formations } from "@/lib/data";
import FormationCard from "@/components/FormationCard";

type Category = (typeof categories)[number];

const CATEGORY_PARAM_MAP: Record<string, Category> = {
  Numerique: "Numérique",
  Pro: "Développement pro",
  Leadership: "Leadership",
  Accompagnement: "Accompagnement",
};

export default function FormationsExplorer() {
  const searchParams = useSearchParams();
  const param = searchParams.get("categorie");
  const fromUrl: Category = (param && CATEGORY_PARAM_MAP[param]) || "Toutes";

  // Le choix de l'utilisateur prime, tant que le paramètre d'URL ne change pas
  // (ex. clic sur un lien du footer pendant qu'on est déjà sur la page).
  const [choice, setChoice] = useState<{ param: string | null; cat: Category } | null>(null);
  const active = choice && choice.param === param ? choice.cat : fromUrl;
  const setActive = (cat: Category) => setChoice({ param, cat });

  const filtered =
    active === "Toutes"
        ? formations
        : formations.filter((f) => f.category === active);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            aria-pressed={active === cat}
            className={`rounded-pill border px-3 sm:px-5 py-2 font-body text-sm font-semibold transition-colors ${
              active === cat
                ? "border-pa-red bg-pa-red text-white"
                : "border-pa-line bg-white text-pa-slate hover:border-pa-red hover:text-pa-red"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-6 text-center font-body text-sm text-pa-slate">
        {filtered.length} formation{filtered.length > 1 ? "s" : ""} disponible
        {filtered.length > 1 ? "s" : ""}
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((formation) => (
          <FormationCard key={formation.slug} formation={formation} />
        ))}
      </div>
    </>
  );
}
