# Spec — Démo site Kilira Cooper

**Date** : 2026-05-08  
**Scope** : Phase démo uniquement (pas le site complet)  
**Objectif** : Produire une URL Vercel publique à joindre au mail de contact à Laura, démontrant l'ambiance, le design et les fonctionnalités clés du site envisagé.  
**Deadline** : J+14 depuis le démarrage du dev

---

## 1. Périmètre fonctionnel

### Pages incluses (5 au total)

| Page | Données | Contenu |
|---|---|---|
| `/` — Accueil | Twitch + YouTube réels | Complet |
| `/lives` | — | Structure + design · placeholder |
| `/videos` | — | Structure + design · placeholder |
| `/univers` | — | Structure + design · placeholder |
| `/partenaires` | — | Structure + design · placeholder |

### Pages exclues de la démo

`/contact`, `/mentions-legales` — hors scope, inutiles pour convaincre.

### Ce que la démo prouve

1. L'ambiance horrifique immersive dès la homepage
2. L'intégration live Twitch (statut en temps réel)
3. Les vraies vidéos YouTube remontées automatiquement
4. La structure complète du site (navigation, 5 pages cohérentes)
5. L'espace partenaires comme argument de crédibilité

---

## 2. Stack technique

| Couche | Choix |
|---|---|
| Framework | Next.js 15+ (App Router) |
| Styling | Tailwind CSS + tokens custom |
| Animations | Framer Motion |
| Smooth scroll | Lenis |
| Hébergement | Vercel (gratuit, déploiement auto via Git) |
| Formulaires | React Hook Form + Zod (page partenaires, placeholder) |

**Pourquoi pas GitHub Pages** : incompatible avec les route handlers Next.js nécessaires pour proxyer les APIs côté serveur (sécurité des clés).

---

## 3. Intégrations API

### Twitch Helix API
- **Données** : statut live, titre du stream, jeu en cours, miniature
- **Route** : `GET /api/twitch` — proxy server-side, cache `revalidate: 60`
- **Clés** : `TWITCH_CLIENT_ID` + `TWITCH_CLIENT_SECRET` → variables d'environnement Vercel
- **Auth** : Client Credentials flow (token applicatif, sans OAuth utilisateur)

### YouTube Data API v3
- **Données** : 6 dernières vidéos (titre, miniature, lien, date)
- **Route** : `GET /api/youtube` — proxy server-side, cache `revalidate: 300`
- **Clés** : `YOUTUBE_API_KEY` → variable d'environnement Vercel
- **Quota** : surveillance à activer dans Google Cloud Console

---

## 4. Architecture des fichiers

```
kilira-cooper/
├── app/
│   ├── page.tsx                  ← Homepage
│   ├── lives/page.tsx
│   ├── videos/page.tsx
│   ├── univers/page.tsx
│   ├── partenaires/page.tsx
│   └── api/
│       ├── twitch/route.ts       ← Proxy Twitch (60s cache)
│       └── youtube/route.ts      ← Proxy YouTube (300s cache)
├── components/
│   ├── layout/                   ← Header sticky, Footer
│   ├── home/                     ← HeroSection, LiveStatus, StreamPlanning,
│   │                                VideoGrid, GameShowcase, SocialLinks
│   └── ui/                       ← Button, Card, Badge, LiveBadge (design system)
├── lib/
│   ├── twitch.ts                 ← Fonctions fetch Twitch
│   └── youtube.ts                ← Fonctions fetch YouTube
└── styles/
    └── globals.css               ← Tokens Tailwind (couleurs, typo)
```

---

## 5. Direction artistique

### Palette de couleurs

| Rôle | Hex |
|---|---|
| Fond principal | `#0A0606` |
| Fond secondaire | `#15100F` |
| Accent rouge sang | `#8B0E1A` |
| Accent violet sombre | `#3C1F4D` |
| Texte principal | `#EDE6E0` |
| Texte secondaire | `#8A8581` |

### Typographie

- **Titres** : Cormorant Garamond ou EB Garamond (élégant, légèrement inquiétant)
- **Corps** : Inter ou Manrope (lisible, neutre)
- **Mono** : JetBrains Mono (chiffres kit média)

### Animations

- Transitions de page : fade + léger blur (Framer Motion)
- Scroll parallax subtil
- Hover liens : trait qui se trace lentement
- Statut live : point rouge avec pulsation lente (`animate-pulse`)
- Apparition au scroll avec décalage (Framer Motion `viewport`)

### Règles absolues

- Aucun son en autoplay
- Aucun jump scare automatique
- Contrastes WCAG AA minimum sur tous les textes

---

## 6. Détail page par page

### `/` — Accueil (données réelles)

1. **Header sticky** — logo K, navigation 5 items, badge live si en stream
2. **Hero immersif** — fond sombre animé (particules ou brouillard), nom + tagline, CTA Twitch
3. **Statut live** — données Twitch réelles : jeu en cours, miniature, lien stream direct
4. **Planning streams** — 3 cartes statiques Mer 21h / Ven 21h / Sam 22h
5. **Dernières vidéos** — 6 miniatures YouTube réelles (titre, date)
6. **Jeux phares** — 4–5 jeux placeholder (Baby in Yellow, Poppy Playtime, Garten of Banban…)
7. **Liens sociaux** — YouTube, Twitch, Instagram, X, TikTok
8. **Footer** — copyright, easter egg textuel

### `/lives` — placeholder

- Calendrier Mer/Ven/Sam avec horaires et type de contenu
- Grille 3–4 VODs placeholder
- CTA follow Twitch

### `/videos` — placeholder

- Tabs ou dropdown de filtre par jeu/saga
- Grille 6–8 miniatures placeholder
- CTA abonnement YouTube

### `/univers` — placeholder

- 4–5 fiches jeux phares (artwork placeholder, description courte)
- Lien vers playlist YouTube de chaque jeu
- Ambiance couleur par jeu

### `/partenaires` — placeholder

- Chiffres clés (YouTube ~1,25M · Twitch ~142K · Instagram ~75K)
- Formats de collaboration (placement produit, sponso, vidéo dédiée)
- Formulaire de contact pro (nom, société, budget, message) — non fonctionnel en démo
- Bouton kit média PDF — placeholder

---

## 7. Critères de succès de la démo

- [ ] URL Vercel publique accessible depuis n'importe quel navigateur
- [ ] Statut live Twitch fonctionnel (réel ou message « hors live »)
- [ ] 6 vraies vidéos YouTube affichées
- [ ] Navigation entre les 5 pages sans erreur
- [ ] Rendu mobile correct (320px minimum)
- [ ] Lighthouse ≥ 90 sur tous les axes
- [ ] Aucun son automatique, aucun élément bloquant

---

## 8. Timeline

| Jours | Tâche |
|---|---|
| J1–J2 | Init projet (Next.js, Tailwind, Framer Motion, Lenis) + déploiement Vercel vide |
| J2–J3 | Configuration API Twitch + YouTube (clés, route handlers, cache) |
| J3–J7 | Homepage complète (Hero, LiveStatus, Planning, VideoGrid, GameShowcase, Footer) |
| J8 | Page `/lives` |
| J9 | Page `/videos` |
| J10 | Page `/univers` |
| J11 | Page `/partenaires` |
| J12–J13 | Polish global (animations, easter eggs, Lighthouse, tests mobile) |
| J14 | Livraison — URL finale prête pour le mail |

---

*Spec validée le 2026-05-08 — périmètre démo uniquement, site complet hors scope.*
