import type { Metadata } from "next";
import { Suspense } from "react";
import FormationsExplorer from "./FormationsExplorer";

export const metadata: Metadata = {
  title: "Nos formations",
  alternates: { canonical: "/formations" },
  description:
    "Explorez les formations en ligne et en présentiel de Phila Academy Inc : compétences numériques, développement professionnel, leadership et accompagnement.",
};

export default function FormationsPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-page px-4 text-center sm:px-6 md:px-10">
        <p className="eyebrow text-sm text-pa-red">Nos formations</p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-pa-navy">
          Des parcours pour chaque ambition
        </h1>
        <p className="mx-auto mt-4 max-w-2xl font-body text-[15px] leading-relaxed text-pa-slate">
          40+ formations en ligne et en présentiel, conçues avec des experts du
          terrain pour développer des compétences directement applicables.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-page px-4 sm:px-6 md:px-10">
        <Suspense fallback={null}>
          <FormationsExplorer />
        </Suspense>
      </div>
    </section>
  );
}
