"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { sendContact, type ContactState } from "./actions";

const FIELD =
  "rounded-lg border bg-white px-4 py-3 font-body text-[15px] text-pa-ink outline-none transition-colors focus:border-pa-red focus:ring-2 focus:ring-pa-red/15";
const ok = "border-pa-line";
const bad = "border-pa-red";

const INITIAL: ContactState = { status: "idle" };

export default function ContactForm() {
  // Changer la clé remonte le formulaire à neuf (après un envoi réussi).
  const [formKey, setFormKey] = useState(0);
  return <ContactFormInner key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
}

function ContactFormInner({ onReset }: { onReset: () => void }) {
  const [state, formAction, pending] = useActionState(sendContact, INITIAL);
  const startedAtRef = useRef<HTMLInputElement>(null);

  // Heure d'ouverture du formulaire (anti-robots), posée côté navigateur.
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-card border border-pa-line bg-pa-bg p-10 text-center" role="status">
        <CheckCircle2 size={40} className="text-pa-red" aria-hidden="true" />
        <p className="mt-4 font-display text-lg font-bold text-pa-navy">Message envoyé !</p>
        <p className="mt-2 max-w-sm font-body text-sm text-pa-slate">
          Merci de nous avoir écrit. Notre équipe vous répond sous 48h.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 font-body text-sm font-semibold text-pa-navy hover:text-pa-red"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const err = state.fieldErrors ?? {};
  const v = state.values ?? {};

  return (
    <form action={formAction} className="grid gap-5">
      {state.status === "error" && state.message && (
        <p role="alert" className="flex items-start gap-2 rounded-lg border border-pa-red/30 bg-pa-red/5 px-4 py-3 font-body text-sm text-pa-red-dark">
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          {state.message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom complet" error={err.name}>
          <input required name="name" type="text" autoComplete="name" minLength={2} maxLength={100} defaultValue={v.name} placeholder="Votre nom" aria-invalid={!!err.name} className={`${FIELD} ${err.name ? bad : ok}`} />
        </Field>
        <Field label="Adresse e-mail" error={err.email}>
          <input required name="email" type="email" autoComplete="email" maxLength={150} defaultValue={v.email} placeholder="vous@exemple.com" aria-invalid={!!err.email} className={`${FIELD} ${err.email ? bad : ok}`} />
        </Field>
      </div>

      <Field label="Sujet" error={err.subject}>
        <input required name="subject" type="text" minLength={2} maxLength={150} defaultValue={v.subject} placeholder="Formation, partenariat, autre..." aria-invalid={!!err.subject} className={`${FIELD} ${err.subject ? bad : ok}`} />
      </Field>

      <Field label="Message" error={err.message}>
        <textarea required name="message" rows={5} minLength={10} maxLength={3000} defaultValue={v.message} placeholder="Décrivez votre besoin..." aria-invalid={!!err.message} className={`resize-none ${FIELD} ${err.message ? bad : ok}`} />
      </Field>

      {/* Anti-spam : champ piège invisible + heure d'ouverture du formulaire */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <input type="hidden" name="startedAt" ref={startedAtRef} />

      <button
        type="submit"
        disabled={pending}
        className="group mt-2 inline-flex items-center justify-center gap-2 rounded-pill bg-pa-red px-8 py-4 font-body text-[15px] font-semibold text-white transition-colors hover:bg-pa-red-dark disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? (
          <>
            Envoi en cours…
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          </>
        ) : (
          <>
            Envoyer le message
            <Send size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="font-body text-xs text-pa-slate">
        Vos informations servent uniquement à vous répondre ; elles ne sont ni revendues ni utilisées à d&apos;autres fins.
      </p>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-body text-sm font-semibold text-pa-ink">{label}</span>
      {children}
      {error && <span className="font-body text-xs font-medium text-pa-red">{error}</span>}
    </label>
  );
}
