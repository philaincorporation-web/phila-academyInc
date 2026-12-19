import Link from "next/link";
import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Common = {
  children: ReactNode;
  className?: string;
  icon?: boolean;
};

export function PrimaryButton({
  href,
  children,
  className = "",
  onClick,
  type = "button",
  icon = true,
}: Common & { href?: string; onClick?: () => void; type?: "button" | "submit" }) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-pill bg-pa-red px-5 py-2.5 font-body text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(227,6,19,0.55)] transition-all hover:bg-pa-red-dark hover:shadow-[0_12px_28px_-6px_rgba(227,6,19,0.6)] active:scale-[0.98] ${className}`;
  const content = (
    <>
      {children}
      {icon && (
        <ArrowRight
          size={17}
          strokeWidth={2.5}
          className="transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

export function GhostButton({
  href,
  children,
  className = "",
  onClick,
  tone = "red",
}: Common & { href?: string; onClick?: () => void; tone?: "red" | "light" }) {
  const toneClasses =
    tone === "light"
      ? "border-white text-white hover:bg-white hover:text-pa-navy"
      : "border-pa-red text-pa-red hover:bg-pa-red hover:text-white";
  const classes = `inline-flex items-center justify-center rounded-pill border-2 px-5 py-2 font-body text-sm font-semibold transition-colors ${toneClasses} ${className}`;
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

export function NavyButton({
  href,
  children,
  className = "",
}: Common & { href?: string }) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-pill bg-pa-navy px-5 py-2.5 font-body text-sm font-semibold text-white transition-colors hover:bg-pa-navy-dark ${className}`;
  return href ? (
    <Link href={href} className={classes}>
      {children}
      <ArrowRight size={17} strokeWidth={2.5} className="transition-transform group-hover:translate-x-1"
          aria-hidden="true" />
    </Link>
  ) : (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}
