import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "./ContactForm";
import { SITE, phoneHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description:
    "Contactez l'équipe de Phila Academy Inc pour toute question sur nos formations, nos partenariats ou votre accompagnement.",
};

const INFOS = [
  { icon: MapPin, label: "Adresse", value: SITE.address },
  { icon: Phone, label: "Téléphone", value: SITE.phone, href: phoneHref },
  { icon: Mail, label: "E-mail", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Clock, label: "Horaires", value: SITE.hours },
];

export default function ContactPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-page px-4 text-center sm:px-6 md:px-10">
        <p className="eyebrow text-sm text-pa-red">Contact</p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-pa-navy">
          Parlons de votre projet
        </h1>
        <p className="mx-auto mt-4 max-w-2xl font-body text-[15px] leading-relaxed text-pa-slate">
          Une question sur nos formations, un partenariat à construire ? Notre
          équipe vous répond sous 48h.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-page grid gap-8 px-4 sm:px-6 md:px-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          {INFOS.map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="flex items-start gap-4 rounded-card border border-pa-line bg-white p-5 md:p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pa-navy text-white">
                <Icon size={19} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow text-xs text-pa-red">{label}</p>
                {href ? (
                  <a href={href} className="mt-1 block font-body text-[15px] text-pa-ink transition-colors hover:text-pa-red">
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 font-body text-[15px] text-pa-ink">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-card border border-pa-line bg-white p-6 md:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
