# Easy Landing Pro — ExpressDel

Landing page cinématographique pour **ExpressDel**, livraison rapide de colis en 2 heures à Limbe (Cameroun).

Esthétique : preset **« Signal Brutaliste »** (Space Grotesk, DM Serif Display, Space Mono — papier, rouge signal, noir).

## Stack

- React 19 + Vite
- Tailwind CSS 3.4.17
- GSAP 3 + ScrollTrigger
- Lucide React (icônes)

## Prérequis

- [Node.js](https://nodejs.org/) 20 ou plus récent (inclut npm)

## Lancer le projet

```bash
npm install      # installe les dépendances (une seule fois)
npm run dev      # lance le site en local sur http://localhost:5173
npm run build    # génère la version de production dans dist/
```

## Personnaliser

Tout le contenu de base se trouve dans [`src/data.js`](src/data.js) :

- `CONTACT_EMAIL` : adresse qui reçoit les demandes de devis (**à remplacer**)
- `IMAGES` : images Unsplash du hero et du manifeste
- `NAV_LINKS` : liens du menu

Les textes de chaque section sont dans `src/components/` (`Hero.jsx`, `Features.jsx`, `Pricing.jsx`…).
Les tarifs dans `Pricing.jsx` sont **indicatifs** : ajustez-les à votre grille réelle.

## Structure

```
src/
├── App.jsx              # assemblage des sections + overlay de bruit
├── data.js              # contenu de la marque
├── index.css            # Tailwind + utilitaires (boutons magnétiques, etc.)
└── components/
    ├── Navbar.jsx       # navbar « île flottante »
    ├── Hero.jsx         # plan d'ouverture
    ├── Features.jsx     # 3 cartes interactives (mélangeur, télémétrie, planificateur)
    ├── Philosophy.jsx   # manifeste
    ├── Protocol.jsx     # 3 étapes empilées au scroll
    ├── Pricing.jsx      # tarifs
    └── Footer.jsx       # pied de page
```
