import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { LogIn } from "lucide-react";

export const metadata: Metadata = {
  title: "Se connecter — Phila Academy Inc",
  description: "Connectez-vous à votre espace apprenant Phila Academy Inc.",
};

export default function ConnexionPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 sm:px-6 py-12 md:py-16">
      <div className="w-full max-w-md rounded-card border border-pa-line bg-white p-6 sm:p-8 md:p-10 shadow-[0_24px_60px_-30px_rgba(11,34,101,0.35)]">
        <div className="relative mx-auto h-[40px] w-[150px]">
          <Image
            src="/philaAcademyLogo.png"
            alt="Phila Academy Inc"
            fill
            sizes="150px"
            className="object-contain"
          />
        </div>

        <div className="mt-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pa-red/10 text-pa-red">
            <LogIn size={20} />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-pa-navy">
            Content de vous revoir
          </h1>
          <p className="mt-2 font-body text-sm text-pa-slate">
            Accédez à votre espace apprenant Phila Academy Inc.
          </p>
        </div>

        <form className="mt-8 flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="font-body text-sm font-semibold text-pa-ink">E-mail</span>
            <input
              required
              type="email"
              placeholder="vous@exemple.com"
              className="rounded-lg border border-pa-line bg-white px-4 py-3 font-body text-sm text-pa-ink outline-none transition-colors focus:border-pa-red"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="font-body text-sm font-semibold text-pa-ink">Mot de passe</span>
            <input
              required
              type="password"
              placeholder="••••••••"
              className="rounded-lg border border-pa-line bg-white px-4 py-3 font-body text-sm text-pa-ink outline-none transition-colors focus:border-pa-red"
            />
          </label>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-pill bg-pa-red px-8 py-3.5 font-body text-[15px] font-semibold text-white transition-colors hover:bg-pa-red-dark"
          >
            Se connecter
          </button>
        </form>

        <p className="mt-6 text-center font-body text-sm text-pa-slate">
          Pas encore de compte ?{" "}
          <Link href="/contact" className="font-semibold text-pa-red hover:underline">
            Contactez-nous
          </Link>
        </p>
      </div>
    </section>
  );
}
