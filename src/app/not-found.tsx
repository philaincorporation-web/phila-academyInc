import { PrimaryButton } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-pa-red">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-pa-navy">
        Page introuvable
      </h1>
      <p className="mt-3 max-w-md font-body text-[15px] text-pa-slate">
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <PrimaryButton href="/" className="mt-8">
        Retour à l&apos;accueil
      </PrimaryButton>
    </section>
  );
}
