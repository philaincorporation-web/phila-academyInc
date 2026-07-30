"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram, ChevronDown } from "lucide-react";

const EXPLORE_links = [
  { href: "/formations", label: "Nos formations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/ressources", label: "Ressources" },
  { href: "/contact", label: "Contact" },
];

const FORMATIONS_links = [
  { href: "/formations?categorie=Numerique", label: "Compétences numériques" },
  { href: "/formations?categorie=Pro", label: "Développement professionnel" },
  { href: "/formations?categorie=Leadership", label: "Innovation & leadership" },
  { href: "/formations?categorie=Accompagnement", label: "Accompagnement personnalisé" },
];

const COMpte_links = [
  { href: "/connexion", label: "Se connecter" },
  { href: "/contact", label: "Nous écrire" },
];

function FooterColumn({ title, links, defaultOpen = true }: { title: string; links: { href: string; label: string }[]; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="flex-1 min-w-0">
      <div
        className="flex cursor-pointer items-center gap-1 text-left font-body text-xs uppercase tracking-wider text-pa-red transition-colors hover:text-pa-red-light md:cursor-default"
        role="button"
        tabIndex={0}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => { if (e.key === "Enter") setOpen(!open); }}
      >
        {title}
        <ChevronDown size={10} className={`mt-0.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </div>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-[500px] mt-2" : "max-h-0 mt-0"}`}>
        <ul className="flex flex-col gap-1.5">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="font-body text-xs text-white/75 transition-colors hover:text-white">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-8 overflow-hidden bg-pa-navy pt-4 md:pt-6 text-white">
      <div className="pointer-events-none absolute inset-x-0 -top-1 h-10 -translate-y-full">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="h-full w-full">
          <path d="M0,160 C280,20 520,120 760,60 C1000,0 1220,90 1440,20 L1440,160 Z" fill="#0B2265" />
          <path d="M0,160 C220,70 480,150 760,110 C1040,70 1240,150 1440,90 L1440,160 Z" fill="#E30613" opacity="0.9" />
        </svg>
      </div>

      <div className="mx-auto flex max-w-page flex-col gap-3 px-4 sm:px-6 md:px-10 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-2 sm:w-[40%] md:w-[30%] lg:w-[25%]">
          <div className="relative h-[20px] w-[90px] sm:h-[26px] sm:w-[110px] brightness-0 invert">
            <Image src="/philaAcademyLogo.png" alt="Phila Academy Inc" fill sizes="110px" className="object-contain object-left" />
          </div>
          <p className="mt-1 max-w-[26ch] font-body text-xs text-white/60 leading-relaxed hidden sm:block">
            Centre de formation et d&apos;accompagnement dédié à la montée en compétences numériques et professionnelles.
          </p>
          <div className="mt-1.5 flex gap-2">
            {[Facebook, Linkedin, Instagram].map((Icon, i) => (
              <span key={i} className="flex h-5 w-5 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-pa-red hover:text-pa-red">
                <Icon size={11} />
              </span>
            ))}
          </div>
        </div>

        <FooterColumn title="Explorer" links={EXPLORE_links} defaultOpen={false} />
        <FooterColumn title="Formations" links={FORMATIONS_links} defaultOpen={false} />
        <FooterColumn title="Compte" links={COMpte_links} defaultOpen={true} />
      </div>

      <div className="mx-auto mt-3 max-w-page px-4 sm:px-6 md:px-10">
        <div className="flex flex-col gap-1 border-t border-white/15 py-2 text-[10px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <MapPin size={10} /> Libreville, Gabon
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone size={10} /> +241 74 00 82 28
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail size={10} /> contact@philaacademy.com
            </span>
          </div>
          <p>© {new Date().getFullYear()} Phila Academy Inc. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}