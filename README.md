# Phila Academy Inc

Site Next.js 16 (App Router, React 19) + Tailwind CSS pour Phila Academy Inc,
centre de formation et d'accompagnement dédié à la montée en compétences
numériques et professionnelles.

Charte : rouge `#E30613`, marine `#0B2265`, fond clair `#FBFBFC`, motif
circuit imprimé issu du logo.

## Pages

- `/` — Accueil (hero, points forts, parcours d'accompagnement, galerie,
  témoignages, actualités)
- `/a-propos` — Mission, vision, valeurs, chiffres clés
- `/formations` et `/formations/[slug]` — Catalogue filtrable et détail
- `/actualites` et `/actualites/[slug]` — Actualités
- `/ressources` — Guides, webinaires, modèles et FAQ
- `/contact` — Formulaire (envoi par SMTP) et coordonnées
- `/connexion` — Espace apprenant (bientôt disponible)

Générés automatiquement : `/sitemap.xml`, `/robots.txt`, image de partage
(`src/app/opengraph-image.jpg`).

## Démarrer

Node.js 20.9 ou plus récent est requis.

```bash
npm install
cp .env.example .env.local   # puis remplir les valeurs
npm run dev                  # http://localhost:3000
```

## Configuration (`.env.local`)

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Adresse publique du site (Google, aperçus de partage). Vide tant qu'il n'y a pas de domaine. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Serveur d'envoi des messages du formulaire de contact. |
| `CONTACT_TO` | Boîte qui reçoit les messages (défaut : `contact@philaacademy.com`). |
| `CONTACT_FROM` | Adresse d'expédition (défaut : `SMTP_USER`). |

Sans SMTP configuré, le formulaire affiche un message invitant à écrire
directement à l'adresse de contact.

Coordonnées (téléphone, adresse, réseaux sociaux) : `src/lib/site.ts`.

## Commandes

```bash
npm run dev        # développement
npm run lint       # qualité du code (ESLint)
npm run typecheck  # vérification TypeScript
npm run build      # build de production
npm run start      # lancer le build
```

La CI GitHub (`.github/workflows/ci.yml`) lance lint, typecheck et build à
chaque push sur `main` et à chaque pull request.

## Structure

```
src/
  app/            # Routes, sitemap, robots, image de partage
  components/     # Navbar, Footer, carrousels, sections, boutons…
  lib/            # Données (formations, actualités), coordonnées du site
public/
  image/          # Photo principale et illustrations du parcours
```
