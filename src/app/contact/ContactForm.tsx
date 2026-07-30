"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-card border border-pa-line bg-pa-bg p-10 text-center">
        <CheckCircle2 size={40} className="text-pa-red" />
        <p className="mt-4 font-display text-lg font-bold text-pa-navy">
          Message envoyé !
        </p>
        <p className="mt-2 font-body text-sm text-pa-slate">
          Merci de nous avoir contactés. Notre équipe vous répondra sous 48h.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-body text-sm font-semibold text-pa-ink">Nom complet</span>
          <input
            required
            type="text"
            placeholder="Votre nom"
            className="rounded-lg border border-pa-line bg-white px-4 py-3 font-body text-sm text-pa-ink outline-none transition-colors focus:border-pa-red"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-body text-sm font-semibold text-pa-ink">Adresse e-mail</span>
          <input
            required
            type="email"
            placeholder="vous@exemple.com"
            className="rounded-lg border border-pa-line bg-white px-4 py-3 font-body text-sm text-pa-ink outline-none transition-colors focus:border-pa-red"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="font-body text-sm font-semibold text-pa-ink">Sujet</span>
        <input
          required
          type="text"
          placeholder="Formation, partenariat, autre..."
          className="rounded-lg border border-pa-line bg-white px-4 py-3 font-body text-sm text-pa-ink outline-none transition-colors focus:border-pa-red"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="font-body text-sm font-semibold text-pa-ink">Message</span>
        <textarea
          required
          rows={5}
          placeholder="Décrivez votre besoin..."
          className="resize-none rounded-lg border border-pa-line bg-white px-4 py-3 font-body text-sm text-pa-ink outline-none transition-colors focus:border-pa-red"
        />
      </label>

      <button
        type="submit"
        className="group mt-2 inline-flex items-center justify-center gap-2 rounded-pill bg-pa-red px-8 py-4 font-body text-[15px] font-semibold text-white transition-colors hover:bg-pa-red-dark"
      >
        Envoyer le message
        <Send size={16} className="transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
