# Phila Academy Inc

Site Next.js (App Router) + Tailwind CSS pour Phila Academy Inc, centre de
formation et d'accompagnement dédié à la montée en compétences numériques et
professionnelles.

Design fidèle à la charte de marque : rouge `#E30613`, marine `#0B2265`, fond
clair `#FBFBFC`, motif circuit imprimé issu du logo.

## Pages

- `/` — Accueil (hero "Apprendre. Innover. Réussir.", formations en ligne et
  en présentiel, points forts, bandeau final)
- `/a-propos` — À propos (mission, vision, valeurs, chiffres clés)
- `/formations` — Catalogue des formations avec filtre par catégorie
- `/formations/[slug]` — Détail d'une formation (programme, infos pratiques)
- `/ressources` — Guides, webinaires, modèles et FAQ
- `/contact` — Formulaire de contact et coordonnées
- `/connexion` — Se connecter

## Démarrer le projet

```bash
npm install
npm run dev
```

Le site est disponible sur `http://localhost:3000`.

Pour un build de production :

```bash
npm run build
npm run start
```

## Structure

```
src/
  app/            # Routes (App Router)
  components/     # Navbar, Footer, boutons, cartes, motif circuit
  lib/data.ts     # Données des formations
public/
  philaAcademyLogo.png
```
