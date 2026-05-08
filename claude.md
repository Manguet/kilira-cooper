# Projet — Site web pour Kilira Cooper

> Document de brief complet. À garder à la racine du projet et à fournir comme contexte à Claude Code lors des sessions de dev.

---

## 0. À propos de ce document

Ce fichier centralise **tout ce qu'il faut savoir** pour mener le projet de bout en bout :

- contexte personnel et objectifs
- recherche sur la cible (Kilira Cooper)
- démarche de prise de contact
- concept du site et arborescence
- direction artistique
- stack technique recommandée
- mail de contact rédigé
- script de la vidéo de présentation (Loom)
- document de cadrage post-réponse positive
- checklists de préparation

Aucune ligne de code n'est encore écrite. Cette phase est volontaire : on cale le concept et la démarche avant d'attaquer la maquette puis le dev.

---

## 1. Contexte personnel & objectifs

**Qui je suis** : développeur web freelance, à l'aise sur HTML/CSS/JS pur, React/Next.js, Vue/Nuxt, WordPress et autres stacks (Astro, Svelte…).

**Pourquoi ce projet** : je suis viewer régulier des streams de Kilira Cooper. La démarche est avant tout **sincère et offerte**, pas commerciale.

**Priorités classées** :

1. Faire plaisir à une créa que j'apprécie
2. Étoffer mon portfolio avec une réalisation visible
3. Trouver des clients (effet de bord espéré, pas l'objectif principal)
4. Gagner en visibilité auprès d'autres créateurs

**Conséquence concrète sur la démarche** : le ton doit rester humble et authentique. Ne jamais sur-vendre, ne pas faire pression, ne rien attendre en retour de strict.

---

## 2. Profil de la cible — Kilira Cooper

### Identité

- **Pseudo** : Kilira Cooper / KiliraTV
- **Vrai prénom** : Laura
- **Email pro** : `kilira.gaming@gmail.com`
- **Localisation** : France

### Présence en ligne (ordres de grandeur — à revérifier au moment du contact)

| Plateforme | Handle | Audience approx. |
|---|---|---|
| YouTube | @KiliraCooper | ~1,25 M abonnés |
| Twitch | KiliraTV | ~142 K followers |
| Instagram | @kilira | ~75 K abonnés |
| X (Twitter) | @Kilira_CooperYT | présence régulière |
| TikTok | kilirayt | active |

### Univers & ton

- **Niche** : gaming horreur (création depuis 2013)
- **Jeux phares** : Baby in Yellow, Poppy Playtime, Garten of Banban, Roadside Research…
- **Ton** : horrifique mais accessible, humour décalé
- **Self-branding** (bio Instagram) :
  - « Vendeuse de Cauchemar sur internet »
  - « Éleveuse de dragons depuis 1759 »

### Planning de lives Twitch

- **Mercredi** — 21 h 00
- **Vendredi** — 21 h 00
- **Samedi** — 22 h 00

### Ce qu'elle a probablement déjà

- Un Linktree ou équivalent
- Aucun site personnel travaillé identifié → opportunité réelle
- Un kit média informel (à confirmer)

### Ce qu'un site sur-mesure peut lui apporter

- Crédibilité accrue auprès des marques et agences (gros levier pour les sponsorings)
- Centralisation de toutes ses présences en un point
- Vitrine immersive cohérente avec son univers (impossible à reproduire sur Linktree)
- Espace pro dédié = facilite les négociations de partenariats
- Indépendance vis-à-vis des plateformes (Twitch/YouTube peuvent changer leurs politiques)

---

## 3. Démarche complète

### Phase 1 — Préparation (1 à 2 semaines)

**Avant d'envoyer quoi que ce soit**, il faut avoir prêt :

- [ ] Portfolio personnel à jour, mobile-friendly, sans bug
- [ ] Maquette ou prototype dédié à Kilira hébergé en ligne (Vercel ou Netlify)
- [ ] Nom de domaine temporaire propre (ex : `kilira-demo.[ton-domaine].fr`)
- [ ] Vidéo Loom de présentation (90 secondes max — voir script en section 8)
- [ ] Mail rédigé et relu (voir section 7)
- [ ] Tous les liens testés depuis un navigateur en navigation privée

### Phase 2 — Contact

- Envoi du mail à `kilira.gaming@gmail.com`
- Heure d'envoi recommandée : **mardi ou jeudi entre 10 h et 14 h** (mails du matin déjà triés, pas de week-end)
- Une seule relance possible, **après 3 à 4 semaines** de silence, courte et polie
- Si toujours pas de réponse après la relance : on lâche, sans rancune

### Phase 3 — Si elle répond positivement

- Proposer un échange asynchrone d'abord (mail / DM), puis appel si elle préfère
- Recueillir ses besoins réels (voir section 9)
- Cadrer par écrit : périmètre, délais, hébergement, maintenance, durée d'engagement
- Démarrer le dev avec des points de validation réguliers
- Livraison + accompagnement à la mise en ligne
- Demander **explicitement** mais sans insister la mention/visibilité convenue

### Phase 3 bis — Si elle répond négativement ou propose autre chose

- Remercier sans insister
- Proposer de rester dispo si elle change d'avis
- Tirer profit de la maquette : ajout au portfolio comme cas d'étude (« concept design pour une streameuse horreur »)

---

## 4. Concept du site

### Objectifs prioritaires

1. **Crédibiliser** sa marque auprès des partenaires marques
2. **Centraliser** sa présence multiplateforme
3. **Immerger** dans son univers horrifique dès la première seconde
4. **Convertir** les visiteurs en viewers Twitch / abonnés YouTube

### Arborescence (sitemap)

```
/                       → Accueil immersif
/lives                  → Planning + replays récents
/videos                 → Galerie vidéo par jeu/saga
/univers                → Pages dédiées aux jeux phares (Baby in Yellow, Poppy Playtime, etc.)
/partenaires            → Espace pro / kit média
/contact                → Formulaire pro + lien email direct
/mentions-legales       → Obligatoire (RGPD)
```

### Sections de la page d'accueil (de haut en bas)

1. **Header sticky discret** — logo K, nav minimale, statut live (point rouge animé si en live)
2. **Hero immersif** — fond sombre animé subtil (particules, brouillard léger), nom + tagline, CTA principal vers Twitch
3. **Statut live en temps réel** — via API Twitch, affiche le jeu en cours si live
4. **Planning des streams** — 3 cartes (Mer / Ven / Sam) avec heure et type de contenu
5. **Univers horrifique** — galerie de jeux phares avec miniatures et lien vers playlists YouTube
6. **Dernières vidéos** — pull automatique de la chaîne YouTube via API ou flux RSS
7. **Espace partenaires** — bloc dédié avec CTA vers `/partenaires`
8. **Liens sociaux** — icônes vers toutes ses plateformes
9. **Footer** — mentions légales, copyright, petit easter egg textuel

### Espace partenaires (`/partenaires`) — section clé

- Présentation rapide
- Chiffres clés (audience YouTube, Twitch, Insta)
- Démographie de l'audience (à demander en briefing)
- Formats de collaborations possibles (placement produit, sponso, vidéo dédiée…)
- Logos de marques déjà partenaires (avec son accord)
- Formulaire de contact pro avec champ « budget estimé »
- Bouton de téléchargement PDF du kit média

### Easter eggs (légers, désactivables)

- Curseur custom évoquant un œil ou une silhouette
- Sons d'ambiance discrets (à activer manuellement, jamais en autoplay)
- Animation ponctuelle au scroll (ombre qui passe, texte qui « saigne »)
- Konami code → page secrète avec un petit gif horrifique

**Règle absolue** : aucun jump scare auto, aucun son sans interaction utilisateur. Le site doit rester accessible et professionnel.

---

## 5. Direction artistique

### Ambiance générale

**Mots-clés** : sombre, immersif, élégant, légèrement inquiétant, jamais kitsch, jamais effrayant gratuitement.

**Références visuelles à étudier** (à compiler dans un mood board) :

- Sites de festivals de films d'horreur (ex : Sitges, Gérardmer)
- Pages produit Bloodborne / Resident Evil / Silent Hill
- Sites d'éditeurs indépendants comme Devolver Digital
- Sites de musiciens dark ambient / synthwave horrifique
- Pages de campagnes Netflix horror originals (The Haunting of Hill House…)

### Palette de couleurs proposée

| Rôle | Couleur | Hex |
|---|---|---|
| Fond principal | Noir profond | `#0A0606` |
| Fond secondaire | Charbon | `#15100F` |
| Accent principal | Rouge sang | `#8B0E1A` |
| Accent secondaire | Violet sombre | `#3C1F4D` |
| Texte principal | Blanc cassé | `#EDE6E0` |
| Texte secondaire | Gris froid | `#8A8581` |

À tester en accessibilité (contrastes WCAG AA minimum sur les textes).

### Typographie

- **Titres** : police à empattement légèrement déformée ou condensée (à explorer : *Cormorant Garamond*, *EB Garamond*, ou une display custom si budget) — JAMAIS une police « ensanglantée » cliché type *Chiller*
- **Corps de texte** : sans-serif lisible et neutre (*Inter*, *Manrope*, *Geist Sans*) pour contraster avec les titres
- **Mono** (kit média / chiffres) : *JetBrains Mono* ou *Geist Mono*

### Iconographie

- Icons line, fins, blancs (*Lucide*, *Tabler*, *Phosphor* en variant *light*)
- Pas d'illustrations cartoon ou enfantines

### Animations & micro-interactions

- Transitions de page douces (fade + léger blur)
- Scroll parallax très subtil (jamais agressif)
- Hover sur les liens : trait qui se trace lentement, jamais de rebond
- Apparition des sections au scroll avec décalage de quelques pixels
- Statut live : point rouge avec pulsation lente

### Sound design (optionnel, à proposer en option)

- Ambiance sonore activable depuis un bouton discret en bas à droite
- Drone très léger (1-2 sons d'ambiance type respiration, vent lointain)
- Aucun son par défaut

---

## 6. Stack technique recommandée

### Framework

**Next.js 15+** (App Router)

- SSG/ISR pour les pages marketing (perf max + SEO)
- Server Components pour les sections statiques
- Route handlers pour proxy l'API Twitch (cache 60s)

### Styling

**Tailwind CSS** avec design tokens custom (couleurs ci-dessus déclarées dans `globals.css`)

### Animations

**Framer Motion** pour les transitions et animations au scroll
**Lenis** pour le smooth scroll si nécessaire

### Intégrations API

- **Twitch Helix API** — statut live, dernier jeu, miniatures
- **YouTube Data API v3** — dernières vidéos, miniatures (avec quotas surveillés)
- **Cache** côté serveur pour limiter les appels (revalidate 60-300s)

### Formulaires

- React Hook Form + Zod pour la validation
- Envoi via API route → Resend ou Postmark pour le mail transactionnel

### Hébergement & domaine

- **Vercel** (gratuit pour ce volume, déploiement auto via Git)
- Domaine : à proposer (ex: `kilira.fr` ou `kiliracooper.com` si dispos — à vérifier au moment de l'offre)

### SEO & performance

- Lighthouse cible : **95+ sur tous les axes**
- Open Graph et Twitter Cards travaillés (visuels custom)
- `sitemap.xml` et `robots.txt` automatiques
- Métadonnées dynamiques par page

### Conformité

- Bandeau cookies minimaliste (cookies analytics seulement)
- Page mentions légales conforme RGPD
- Plausible ou Umami pour les analytics (sans cookies, sans tracking personnel)

---

## 7. Mail de contact — version sincère & fan

**Destinataire** : `kilira.gaming@gmail.com`
**Objet** : `Un site web pour Kilira — proposition d'un viewer dev`

```
Bonjour Laura,

Je m'appelle [Prénom], je suis développeur web freelance et surtout viewer
assidu de tes lives depuis un moment — je m'arrange pour être là dès que
je peux le mercredi, vendredi et samedi.

J'avais envie de te proposer quelque chose de simple : créer un site web
entièrement gratuit pour toi. Pas un Linktree amélioré, mais un vrai site
sur-mesure pensé pour ton univers horrifique, avec un espace pro pour les
partenariats, un planning des lives, ton statut Twitch en temps réel, et
tes playlists par jeu.

Pour que ce ne soit pas juste des mots, j'ai pris le temps de monter une
démo cliquable que tu peux voir ici : [lien de la démo]

Ce que je te propose concrètement :
— design + dev + hébergement + nom de domaine pris en charge la première année
— maintenance et petites évolutions pendant 12 mois
— code livré et documenté, tu en es propriétaire

En échange, j'aimerais juste un petit mot ou un lien dans ta bio si le
résultat te plaît — rien d'obligatoire, c'est avant tout un projet que
j'ai envie de faire pour une créa que j'apprécie vraiment.

Si ça t'intéresse, je suis dispo pour échanger quand tu veux. Et si ce
n'est pas le moment ou que tu as déjà tout ce qu'il te faut, aucun souci,
je continuerai à venir hanter le tchat le mercredi soir.

Belle journée,
[Prénom]
[Lien portfolio] · [Lien démo Kilira]
```

### Points de vigilance avant envoi

- [ ] Remplacer `[Prénom]` et tous les `[lien…]`
- [ ] Tester la démo en navigation privée sur mobile et desktop
- [ ] Relecture orthographique (Antidote, LanguageTool ou équivalent)
- [ ] Signature mail propre avec nom complet, site, éventuels réseaux pro
- [ ] Pas de pièce jointe (tout en lien cliquable)

---

## 8. Script Loom — vidéo de présentation (90 secondes)

**Format** : screencast voix off, visage en bulle en bas à droite (optionnel mais plus humain).

### Plan séquencé

**0:00 — 0:10 — Accroche**
> « Salut Laura, c'est [Prénom]. Je suis dev web et fan de tes streams depuis pas mal de temps. Je t'ai bricolé un site, je te montre en 90 secondes. »

**0:10 — 0:30 — Hero & ambiance**
> Scroll lent sur la page d'accueil, mise en avant du statut live et du tagline. « L'idée, c'était de retrouver ton univers dès la première seconde, avec ton statut live qui s'affiche directement depuis l'API Twitch. »

**0:30 — 0:50 — Espace partenaires**
> « Le gros morceau, c'est cette section dédiée aux partenaires. Un kit média propre, tes audiences, les formats de collab — pour que les marques aient toutes les infos en un endroit. »

**0:50 — 1:10 — Univers & vidéos**
> « Tes jeux phares ont leur propre vitrine, et les dernières vidéos remontent automatiquement. »

**1:10 — 1:25 — Détails et offre**
> « Le site est pensé responsive, accessible, optimisé SEO. Je te le fais cadeau, hébergement et nom de domaine compris la première année, avec 12 mois de maintenance. »

**1:25 — 1:30 — Sortie**
> « Si ça te dit, on en discute. Sinon, à mercredi 21 h dans le tchat. »

### Conseils tournage

- Enregistrer en 1080p minimum
- Voix posée, pas de précipitation
- Couper les blancs et les hésitations en post (Loom le fait avec son outil intégré)
- Tester le micro avant — un bon son sauve une vidéo moyenne

---

## 9. Document de cadrage — si elle répond positivement

À envoyer **après** un premier échange chaleureux. Pas en pièce jointe, dans le corps d'un mail ou Notion partagé.

### Questions à lui poser

**Sur ses besoins et objectifs**

- Quel est ton principal frein ou frustration aujourd'hui (visibilité auprès des marques, organisation des liens, autre) ?
- As-tu déjà un kit média ? Si oui, peux-tu me le partager pour le moderniser ?
- As-tu des références de sites de créateurs que tu apprécies ?
- Veux-tu une boutique/merch intégrée à terme ou c'est hors scope ?
- Souhaites-tu un blog ou une section actu/communauté ?

**Sur le contenu**

- As-tu un logo officiel ou faut-il en designer un ?
- Peux-tu me partager : tes meilleures captures de stream, miniatures préférées, photos de toi utilisables, charte graphique éventuelle ?
- Quels jeux mettre en avant en priorité (top 5) ?
- Y a-t-il des partenariats existants à valoriser ?

**Sur les contraintes techniques**

- Possèdes-tu un nom de domaine ? Si oui, lequel ?
- As-tu un compte Google Analytics ou autre outil que tu veux conserver ?
- Préfères-tu pouvoir éditer toi-même certaines parties (CMS léger) ou que je gère les mises à jour ?

**Sur l'organisation**

- Quelle est ton dispo pour des points de validation (Discord/mail/visio) ?
- As-tu une deadline en tête (annonce, lancement de campagne…) ?

### Ce que je précise de mon côté

- Délai estimé : 4 à 6 semaines depuis le go
- Périmètre exact (rappel section 4)
- Hébergement et domaine pris en charge la première année
- Maintenance incluse 12 mois (correctifs + petites évolutions)
- Au-delà : je propose un tarif copain ou je documente tout pour qu'elle reprenne facilement
- Code propriétaire : elle a tout, sur GitHub privé que je lui transfère
- Contrepartie souhaitée : une mention en stream OU un lien dans la bio (au choix), pas les deux ni rien de plus

---

## 10. Checklists

### Avant envoi du mail

- [ ] Portfolio à jour, testé sur mobile/desktop/tablette
- [ ] Démo Kilira hébergée et fonctionnelle
- [ ] Lighthouse de la démo > 90 sur tous les axes
- [ ] Vidéo Loom enregistrée, montée, hébergée (lien public)
- [ ] Mail relu 3 fois minimum
- [ ] Liens du mail testés
- [ ] Heure d'envoi planifiée (mardi/jeudi 10h-14h)

### Pendant l'attente

- [ ] Continuer à fréquenter ses streams normalement (sans la démarcher en chat — ce serait gênant)
- [ ] Préparer un kit de réponse rapide si elle répond positivement (questions de cadrage prêtes)
- [ ] Ne pas relancer avant 3-4 semaines

### Si elle répond OUI

- [ ] Remerciement chaleureux dans les 24h
- [ ] Proposition d'un créneau d'échange
- [ ] Envoi des questions de cadrage
- [ ] Création d'un repo GitHub privé avec ce fichier en README
- [ ] Mise en place d'un Notion/Trello partagé pour le suivi

### Si elle ne répond pas

- [ ] Une relance polie après 3-4 semaines, max 4 lignes
- [ ] Pas de seconde relance
- [ ] Recyclage de la maquette en cas d'étude portfolio (sous le pseudo « concept design »)

---

## Annexe — ressources utiles

- **API Twitch** : <https://dev.twitch.tv/docs/api/>
- **API YouTube** : <https://developers.google.com/youtube/v3>
- **Inspiration design horror** : <https://www.awwwards.com/websites/horror/>
- **Tailwind dark themes** : <https://tailwindcss.com/docs/dark-mode>
- **Framer Motion docs** : <https://www.framer.com/motion/>

---

*Dernière mise à jour : Mai 2026*
