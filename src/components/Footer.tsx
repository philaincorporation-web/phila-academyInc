"use client";

import Link from "next/link";
import Image from "next/image";
import { useId, useState } from "react";
import { Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import { FacebookIcon, LinkedinIcon, InstagramIcon } from "@/components/SocialIcons";
import { SITE, phoneHref } from "@/lib/site";

const EXPLORE_LINKS = [
  { href: "/formations", label: "Nos formations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/actualites", label: "Actualités" },
  { href: "/ressources", label: "Ressources" },
  { href: "/contact", label: "Contact" },
];

const FORMATIONS_LINKS = [
  { href: "/formations?categorie=Numerique", label: "Compétences numériques" },
  { href: "/formations?categorie=Pro", label: "Développement professionnel" },
  { href: "/formations?categorie=Leadership", label: "Innovation & leadership" },
  { href: "/formations?categorie=Accompagnement", label: "Accompagnement personnalisé" },
];

const ACCOUNT_LINKS = [
  { href: "/connexion", label: "Espace apprenant" },
  { href: "/contact", label: "Nous écrire" },
];

const SOCIALS = [
  { icon: FacebookIcon, label: "Facebook", href: SITE.social.facebook },
  { icon: LinkedinIcon, label: "LinkedIn", href: SITE.social.linkedin },
  { icon: InstagramIcon, label: "Instagram", href: SITE.social.instagram },
];

/** Colonne repliable sur mobile, toujours dépliée à partir de md. */
function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="min-w-0 border-b border-white/10 py-3 md:border-0 md:py-0">
      <h2 className="font-body text-sm font-semibold uppercase tracking-wider text-pa-red-light">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-2 text-left md:pointer-events-none md:cursor-default"
        >
          {title}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`transition-transform duration-300 md:hidden ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h2>
      <ul
        id={id}
        className={`mt-3 flex-col gap-2.5 md:flex ${open ? "flex" : "hidden"}`}
      >
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className="font-body text-sm text-white/80 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-16 bg-pa-navy pt-10 text-white md:pt-14">
      <div className="pointer-events-none absolute inset-x-0 -top-1 h-12 -translate-y-full" aria-hidden="true">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="h-full w-full">
          <path d="M0,160 C280,20 520,120 760,60 C1000,0 1220,90 1440,20 L1440,160 Z" fill="#0B2265" />
          <path d="M0,160 C220,70 480,150 760,110 C1040,70 1240,150 1440,90 L1440,160 Z" fill="#E30613" opacity="0.9" />
        </svg>
      </div>

      <div className="mx-auto grid max-w-page gap-8 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr_1fr] md:gap-10 md:px-10">
        <div className="flex flex-col gap-4">
          <div className="relative h-[64px] w-[103px] brightness-0 invert">
            <Image src="/philaAcademyLogo.webp" alt="Phila Academy Inc" fill sizes="110px" className="object-contain object-left" />
          </div>
          <p className="max-w-[32ch] font-body text-sm leading-relaxed text-white/75">
            Centre de formation et d&apos;accompagnement dédié à la montée en compétences numériques et professionnelles.
          </p>
          <div className="flex gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-pa-red hover:bg-pa-red hover:text-white"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ) : (
                <span
                  key={label}
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/85"
                >
                  <Icon size={16} />
                </span>
              )
            )}
          </div>
        </div>

        <FooterColumn title="Explorer" links={EXPLORE_LINKS} />
        <FooterColumn title="Formations" links={FORMATIONS_LINKS} />
        <FooterColumn title="Compte" links={ACCOUNT_LINKS} />
      </div>

      <div className="mx-auto mt-10 max-w-page px-4 sm:px-6 md:px-10">
        <div className="flex flex-col gap-3 border-t border-white/15 py-5 font-body text-sm text-white/70 lg:flex-row lg:items-center lg:justify-between">
          <address className="flex flex-col gap-2 not-italic sm:flex-row sm:flex-wrap sm:gap-x-6">
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} aria-hidden="true" /> {SITE.city}
            </span>
            <a href={phoneHref} className="inline-flex items-center gap-2 hover:text-white">
              <Phone size={15} aria-hidden="true" /> {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <Mail size={15} aria-hidden="true" /> {SITE.email}
            </a>
          </address>
          <p>© {new Date().getFullYear()} {SITE.name}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
