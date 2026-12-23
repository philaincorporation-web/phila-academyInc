import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/** Consignes pour les moteurs de recherche : /robots.txt */
export default function robots(): MetadataRoute.Robots {
  return {
    // /connexion est exclue via « noindex » dans ses métadonnées.
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
