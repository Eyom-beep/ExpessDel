# Easy Landing Pro — ExpressDel

Landing page cinématographique pour **ExpressDel**, livraison rapide de colis en 2 heures à Limbe (Cameroun).

Esthétique : preset **« Signal Brutaliste »** (Space Grotesk, DM Serif Display, Space Mono — papier, rouge signal, noir).

## Stack

- React 19 + Vite
- Tailwind CSS 3.4.17
- GSAP 3 + ScrollTrigger
- Lucide React (icônes)
- Leaflet + OpenStreetMap (carte du formulaire de devis, gratuite et sans clé)

## Prérequis

- [Node.js](https://nodejs.org/) 20 ou plus récent (inclut npm)

## Lancer le projet

```bash
npm install      # installe les dépendances (une seule fois)
npm run dev      # lance le site en local sur http://localhost:5173
npm run build    # génère la version de production dans dist/
```

## Formulaire de devis (WhatsApp)

Chaque bouton « Demander un devis » ouvre un formulaire en fenêtre modale :

1. **Vous** — nom et numéro WhatsApp (+237)
2. **Où êtes-vous à Limbe ?** — quartier, repère, et une carte où le client place son point (ou utilise son GPS)
3. **Que voulez-vous livrer ?** — type d'envoi et description
4. **Votre budget** — fourchette en FCFA

À l'envoi, WhatsApp s'ouvre avec un message pré-rempli (réponses + lien Google Maps de la position) adressé au numéro d'ExpressDel. Le client n'a plus qu'à appuyer sur « Envoyer ».

> ⚠️ **Avant la mise en ligne**, renseignez le vrai numéro dans `src/data.js` :
>
> ```js
> export const WHATSAPP_NUMBER = '237600000000' // 237 + 9 chiffres, sans « + » ni espaces
> ```

## Personnaliser

Tout le contenu de base se trouve dans [`src/data.js`](src/data.js) :

- `WHATSAPP_NUMBER` : numéro WhatsApp qui reçoit les demandes de devis (**à remplacer**)
- `LIMBE_AREAS` : quartiers proposés dans le formulaire
- `CONTACT_EMAIL` : adresse du lien « Contact » du pied de page (**à remplacer**)
- `IMAGES` : photo du hero (`public/hero.jpg`) et texture du manifeste
- `NAV_LINKS` : liens du menu

Pour changer la photo du hero, remplacez simplement `public/hero.jpg` par votre propre photo (même nom).

Les textes de chaque section sont dans `src/components/` (`Hero.jsx`, `Features.jsx`, `Pricing.jsx`…).
Les tarifs dans `Pricing.jsx` sont **indicatifs** : ajustez-les à votre grille réelle.

## Structure

```
src/
├── App.jsx              # assemblage des sections + overlay de bruit
├── data.js              # contenu de la marque
├── index.css            # Tailwind + utilitaires (boutons magnétiques, etc.)
└── components/
    ├── Navbar.jsx       # navbar « île flottante » avec section active
    ├── Hero.jsx         # plan d'ouverture
    ├── Features.jsx     # 3 cartes interactives (mélangeur, télémétrie, planificateur)
    ├── Philosophy.jsx   # manifeste
    ├── Protocol.jsx     # 3 étapes empilées au scroll
    ├── Pricing.jsx      # tarifs
    ├── Footer.jsx       # pied de page
    ├── QuoteModal.jsx   # formulaire de devis → WhatsApp
    ├── LocationMap.jsx  # carte Leaflet de Limbe
    └── MagneticButton.jsx
public/
└── hero.jpg             # photo du hero (à remplacer par la vôtre)
```
