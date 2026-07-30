"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { categories, formations } from "@/lib/data";
import FormationCard from "@/components/FormationCard";

const CATEGORY_PARAM_MAP: Record<string, (typeof categories)[number]> = {
  Numerique: "Numérique",
  Pro: "Développement pro",
  Leadership: "Leadership",
  Accompagnement: "Accompagnement",
};

export default function FormationsExplorer() {
  const searchParams = useSearchParams();
  const [active, setActive] = useState<(typeof categories)[number]>("Toutes");

  useEffect(() => {
    const param = searchParams.get("categorie");
    if (param && CATEGORY_PARAM_MAP[param]) {
      setActive(CATEGORY_PARAM_MAP[param]);
    }
  }, [searchParams]);

  const filtered = useMemo(
    () =>
      active === "Toutes"
        ? formations
        : formations.filter((f) => f.category === active),
    [active]
  );

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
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
