import type { Metadata } from "next";
import Image from "next/image";
import { LogIn } from "lucide-react";
import { PrimaryButton } from "@/components/Button";

export const metadata: Metadata = {
  title: "Espace apprenant",
  alternates: { canonical: "/connexion" },
  description: "Connectez-vous à votre espace apprenant Phila Academy Inc.",
  robots: { index: false },
};

/*
 * L'authentification n'est pas encore branchée : plutôt qu'un faux formulaire
 * qui laisse saisir un mot de passe sans rien faire, on affiche un message clair.
 * Remettre un formulaire (method="post") uniquement avec un vrai fournisseur d'auth.
 */
export default function ConnexionPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-12 sm:px-6 md:py-16">
      <div className="w-full max-w-md rounded-card border border-pa-line bg-white p-6 text-center shadow-[0_24px_60px_-30px_rgba(11,34,101,0.35)] sm:p-8 md:p-10">
        <div className="relative mx-auto h-[72px] w-[116px]">
          <Image
            src="/philaAcademyLogo.webp"
            alt="Phila Academy Inc"
            fill
            sizes="120px"
            className="object-contain"
          />
        </div>

        <span className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-pa-red/10 text-pa-red">
          <LogIn size={20} aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold text-pa-navy">
          Espace apprenant
        </h1>
        <p className="mt-3 font-body text-[15px] leading-relaxed text-pa-slate">
          Votre espace en ligne arrive très bientôt. En attendant, notre équipe
          vous accompagne directement pour vos inscriptions et le suivi de vos
          formations.
        </p>

        <PrimaryButton href="/contact" className="mt-8 w-full px-8 py-3.5 text-[15px]">
          Contacter l&apos;équipe
        </PrimaryButton>
      </div>
    </section>
  );
}
