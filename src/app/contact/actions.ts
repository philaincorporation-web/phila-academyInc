"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { z } from "zod";
import { SITE } from "@/lib/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
  /** Valeurs saisies, renvoyées pour ne pas vider le formulaire en cas d'erreur. */
  values?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
};

// Pas de retour à la ligne dans les champs courts (évite l'injection d'en-têtes e-mail).
const oneLine = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(2, `${label} : 2 caractères minimum.`)
    .max(max, `${label} : ${max} caractères maximum.`)
    .regex(/^[^\r\n]*$/, `${label} : une seule ligne.`);

const ContactSchema = z.object({
  name: oneLine("Nom", 100),
  email: z.string().trim().max(150).email("Adresse e-mail invalide."),
  subject: oneLine("Sujet", 150),
  message: z
    .string()
    .trim()
    .min(10, "Message : 10 caractères minimum.")
    .max(3000, "Message : 3000 caractères maximum."),
});

/* ---------- Anti-spam ---------- */

const MIN_FILL_MS = 3_000; // un humain met plus de 3 s à remplir le formulaire
const WINDOW_MS = 10 * 60_000; // fenêtre de 10 minutes…
const MAX_PER_WINDOW = 3; // …3 envois maximum par adresse IP

// Mémoire locale au serveur : suffisant pour un site vitrine. En hébergement
// multi-instances (serverless), utiliser un stockage partagé (ex. Upstash Redis).
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear(); // garde-fou mémoire
  return false;
}

/* ---------- Envoi SMTP ---------- */

function getTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const FALLBACK = `L'envoi est momentanément indisponible. Écrivez-nous directement à ${SITE.email}.`;

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // 1. Robots : champ piège rempli ou formulaire envoyé trop vite.
  //    On répond « succès » pour ne pas leur indiquer qu'ils sont détectés.
  const startedAt = Number(formData.get("startedAt") ?? 0);
  if (formData.get("website") || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "success" };
  }

  // 2. Validation des champs.
  const parsed = ContactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["fieldErrors"]>;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Merci de corriger les champs indiqués.", fieldErrors, values: raw };
  }

  // 3. Limite d'envois par adresse IP.
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "inconnue";
  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Vous avez envoyé plusieurs messages en peu de temps. Réessayez dans quelques minutes.",
      values: raw,
    };
  }

  // 4. Envoi.
  const transport = getTransport();
  if (!transport) {
    console.error("[contact] SMTP non configuré : renseigner SMTP_HOST, SMTP_USER et SMTP_PASS.");
    return { status: "error", message: FALLBACK, values: raw };
  }

  const { name, email, subject, message } = parsed.data;
  const to = process.env.CONTACT_TO || SITE.email;
  const from = process.env.CONTACT_FROM || process.env.SMTP_USER!;

  try {
    await transport.sendMail({
      from: `"Site Phila Academy" <${from}>`,
      to,
      replyTo: { name, address: email },
      subject: `[Site] ${subject}`,
      text: `Nouveau message depuis le formulaire de contact\n\nNom : ${name}\nE-mail : ${email}\nSujet : ${subject}\n\n${message}`,
      html: `<p><strong>Nouveau message depuis le formulaire de contact</strong></p>
<p>Nom : ${escapeHtml(name)}<br>E-mail : ${escapeHtml(email)}<br>Sujet : ${escapeHtml(subject)}</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
  } catch (err) {
    console.error("[contact] Échec de l'envoi SMTP :", err instanceof Error ? err.message : err);
    return { status: "error", message: FALLBACK, values: raw };
  }

  return { status: "success" };
}
