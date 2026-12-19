import type { MetadataRoute } from "next";
import { formations } from "@/lib/data";
import { actualites } from "@/lib/actualites";
import { absoluteUrl } from "@/lib/site";

/** Plan du site envoyé à Google : /sitemap.xml */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/formations"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/a-propos"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/actualites"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/ressources"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];

  const formationPages: MetadataRoute.Sitemap = formations.map((f) => ({
    url: absoluteUrl(`/formations/${f.slug}`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const newsPages: MetadataRoute.Sitemap = actualites.map((a) => ({
    url: absoluteUrl(`/actualites/${a.slug}`),
    lastModified: new Date(a.date),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...pages, ...formationPages, ...newsPages];
}
