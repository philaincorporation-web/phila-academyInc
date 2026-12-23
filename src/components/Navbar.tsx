"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/formations", label: "Formations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/ressources", label: "Ressources" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-pa-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-page items-center justify-between px-4 sm:px-6 md:px-10 py-3 md:py-4">
        <Link
          href="/"
          className="relative h-12 w-[78px] shrink-0 sm:h-14 sm:w-[90px] lg:h-16 lg:w-[103px]"
          aria-label="Phila Academy Inc — accueil"
        >
          <Image
            src="/philaAcademyLogo.webp"
            alt="Phila Academy Inc"
            fill
            priority
            sizes="110px"
            className="object-contain object-left"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`font-body text-[15px] font-medium transition-colors ${
                isActive(link.href)
                  ? "underline-flag text-pa-red"
                  : "text-pa-ink/80 hover:text-pa-red"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex">
          <Link
            href="/connexion"
            className="inline-flex items-center justify-center rounded-pill bg-pa-red px-5 sm:px-7 py-2.5 sm:py-3 font-body text-[15px] font-semibold text-white transition-colors hover:bg-pa-red-dark"
          >
            Espace apprenant
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-pa-line text-pa-navy lg:hidden"
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-pa-line bg-white px-4 sm:px-6 pb-6 lg:hidden">
          <nav className="flex flex-col gap-1 pt-4">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 font-body text-[15px] font-medium ${
                  isActive(link.href)
                    ? "bg-pa-red/10 text-pa-red"
                    : "text-pa-ink/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/connexion"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center rounded-pill bg-pa-red px-7 py-3 font-body text-[15px] font-semibold text-white"
          >
            Espace apprenant
          </Link>
        </div>
      )}
    </header>
  );
}
