# ExpressDel — landing page (Easy Landing Pro)

Landing page de **ExpressDel**, livraison de colis en 2 h à Limbe (Cameroun). Site en **français**.
Le propriétaire débute en code : expliquer simplement, en français, et vérifier le rendu dans le
navigateur après chaque changement visible.

## Commandes
- `npm run dev` → http://localhost:5173 (aperçu local)
- `npm run build` → vérifie qu'il n'y a pas d'erreur, génère `dist/`
- Node.js est installé en version portable dans `%LOCALAPPDATA%\Programs\nodejs`
  (ajouté au PATH utilisateur). Si `node` est introuvable dans un vieux terminal, en ouvrir un nouveau.
- Git : `C:\Program Files\Git\cmd\git.exe`. Dépôt : https://github.com/Eyom-beep/ExpessDel (branche `main`).
  Commits signés `Eyom-beep <Eyom-beep@users.noreply.github.com>` (ne pas publier l'e-mail personnel).

## Stack et structure
React 19 + Vite, Tailwind 3.4.17, GSAP 3 + ScrollTrigger, Lucide React, Leaflet (OpenStreetMap).
- `src/data.js` : tout le contenu de la marque (numéro WhatsApp, e-mail, quartiers, images, menu).
- `src/components/` : une section par fichier (Navbar, Hero, Features, Philosophy, Protocol,
  Pricing, Footer) + `QuoteModal.jsx` (formulaire de devis → WhatsApp) + `LocationMap.jsx` (carte).
- `public/hero.jpg` : photo du hero.
- `PROMPT.md` : le prompt complet qui décrit le site, à tenir à jour après chaque évolution.

## Règles de design (preset « Signal Brutaliste » — ne pas casser)
- Couleurs Tailwind : `paper` #E8E4DD, `signal` #E63B2E, `offwhite` #F5F3EE, `ink` #111111.
- Polices : Space Grotesk (sans), DM Serif Display italique (serif), Space Mono (mono).
- Coins arrondis `rounded-[2rem]`+ partout ; boutons via `MagneticButton` ; labels de section
  `// 0X — Nom` en mono rouge.
- Animations GSAP toujours dans `gsap.context()` + `ctx.revert()` dans le nettoyage de `useEffect`.
- Tout lien vers `#devis` ouvre le formulaire de devis.

## En attente
- `WHATSAPP_NUMBER` dans `src/data.js` est un faux numéro (`237600000000`) : à remplacer avant mise en ligne.
- `CONTACT_EMAIL` (`contact@expressdel.cm`) est un exemple.
- Tarifs de `Pricing.jsx` indicatifs ; liens légaux du pied de page sans pages.
- Photo du hero = photo Unsplash sans logo : à remplacer par une vraie photo de coursier ExpressDel.
- Site pas encore mis en ligne (hébergement possible : Vercel, Netlify ou GitHub Pages).
