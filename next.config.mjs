import path from "node:path";
import { fileURLToPath } from "node:url";

const isDev = process.env.NODE_ENV !== "production";

// Content-Security-Policy : n'autorise que le site lui-même et le widget Chatbase.
// 'unsafe-inline' reste nécessaire pour les scripts inline de Next.js
// (passer à une CSP à nonce via un middleware pour aller plus loin).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.chatbase.co https://*.chatbase.co`,
  "style-src 'self' 'unsafe-inline' https://*.chatbase.co",
  "img-src 'self' data: blob: https://*.chatbase.co",
  "font-src 'self' data:",
  "media-src 'self'",
  `connect-src 'self' https://www.chatbase.co https://*.chatbase.co${isDev ? " ws:" : ""}`,
  "frame-src https://www.chatbase.co https://*.chatbase.co",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Le dossier parent contient un autre projet Node : on fixe la racine.
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
