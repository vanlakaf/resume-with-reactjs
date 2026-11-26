# Portfolio — John Doe, développeur web (React)

Projet **React** (Vite) : site portfolio multi-pages + application de consultation
d'un profil GitHub via l'API REST. Conforme au cahier des charges CEF
(charte Nunito Sans, palette `#EEE / #444 / #1e1e1e / #000 / #0d6efd`, Font Awesome 6).

## Piles techniques

- **React 18** (composants fonctionnels + hooks) avec **Vite**
- **react-router-dom** : routage des pages (`/`, `/services`, `/realisations`, `/blog`, `/contact`, `/mentions-legales`)
- **react-helmet-async** : SEO par page (title, description, canonical, Open Graph, noindex)
- **Bootstrap 5**, **Font Awesome 6**, **Nunito Sans** (400/600) via npm

## Arborescence

```
src/
├── main.jsx                  # Point d'entrée : Router + HelmetProvider + CSS
├── App.jsx                   # Layout (Header/Footer/BackToTop) + Routes
├── config/site.js            # URL du site (SEO) — À ADAPTER
├── data/                     # services, projects, articles, skills
├── services/githubApi.js     # Appel API REST GitHub
├── components/
│   ├── Header.jsx            # Navbar (hamburger mobile, lien actif, majuscules)
│   ├── Footer.jsx            # 4 colonnes identiques sur toutes les pages
│   ├── BackToTop.jsx         # Visible au défilement (Vanilla JS via hooks)
│   ├── ScrollManager.jsx     # Scroll en haut / vers les ancres à la navigation
│   ├── Seo.jsx               # Balises meta par page
│   ├── PageHero / SectionTitle / ProjectCard / ArticleCard
│   ├── GithubProfile.jsx     # État : useState + useEffect (hooks)
│   └── ProfileDisplay.jsx    # FONCTION SÉPARÉE d'affichage du profil
└── pages/                    # Home, Services, Realisations, Blog,
                              # Contact, MentionsLegales (noindex), NotFound
```

## Démarrage

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de production → dist/
npm run preview    # prévisualiser le build
```

## Pages et fonctionnalités (cahier des charges)

| Route | Contenu |
|---|---|
| `/` | Hero pleine page (h1/h2, bouton « En savoir plus », voile noir 0.3), à propos + photo + progress bars, **profil GitHub (React + API)** |
| `/services` | Offres de services (icônes → `#cde1f8` au survol) |
| `/realisations` | 4 projets en Bootstrap Cards |
| `/blog` | 6 articles en Bootstrap Cards |
| `/contact` | Formulaire (nom, e-mail, téléphone, sujet, message — tous requis), coordonnées, Google Map, voile bleu `rgba(0,105,255,0.5)` |
| `/mentions-legales` | Accordéon Bootstrap (éditeur, hébergeur, crédits Pixabay) — **non indexée** |

Header présent partout (logo + nav en majuscules, lien actif en nuance, hamburger en mobile) ;
footer identique partout (4 colonnes : contact + réseaux en `target="_blank" rel="nofollow"`,
pages, dernières réalisations, derniers articles) + copyright + bouton retour en haut
(apparaît au défilement). Effets : survol nav `rgba(255,255,255,0.8)`, retour en haut `#298eff`.

## SEO

- Balises par page via `<Seo />` (react-helmet-async) + `public/robots.txt` + `public/sitemap.xml` ;
- `/mentions-legales` : `noindex, nofollow` (meta) **et** `Disallow` dans robots.txt ;
- **À adapter** : `SITE_URL` dans `src/config/site.js`, `public/robots.txt`, `public/sitemap.xml` ;
- Validation W3C : vérifier le rendu compilé sur https://validator.w3.org .

## Hébergement

- **GitHub Pages** : pousser sur `main` — le workflow `.github/workflows/deploy-pages.yml`
  build avec `base=/nom-du-repo/`, copie `index.html` en `404.html` (fallback SPA) et publie.
- **CodeSandbox / Vercel / Netlify** : importer le dépôt, commandes `npm run dev` / `npm run build` (dossier `dist/`).

## Personnalisation

- Images : remplacer les SVG de `src/assets/img/` par vos images **Pixabay** (imports déjà câblés) ;
- Contenus : centralisés dans `src/data/` ;
- Coordonnées et liens sociaux : `src/components/Footer.jsx` et `ContactPage.jsx`.
