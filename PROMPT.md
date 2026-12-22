# Prompt de création du site ExpressDel

Ce fichier regroupe **tout ce qui a été demandé** pour construire ce site, en un seul prompt.
Collez-le dans Claude Code (dans un dossier vide) pour reconstruire un site équivalent,
ou réutilisez-le comme modèle pour une autre marque en changeant les réponses de l'étape 1.

> Base utilisée : « Prompt 01 — Constructeur de Landing Page Cinématographique
> (React 19 + GSAP + Tailwind) », preset C « Signal Brutaliste ».

---

## Le prompt

```text
Agis comme un Technologue Créatif Senior et Lead Ingénieur Frontend. Construis une landing page
haute-fidélité, cinématographique, « pixel perfect », sans aucun pattern générique d'IA.

## 1. La marque
- Nom et objectif : ExpressDel — livraison rapide de colis en 2 heures à Limbe, au Cameroun.
- 3 arguments de vente : (1) Rapidité : livraison en moins de 2 h ; (2) Suivi GPS en temps réel ;
  (3) Flexibilité : créneaux le soir et le week-end.
- Action principale (CTA) : « Demander un devis ».
- Langue du site : français.

## 2. Direction esthétique — preset « Signal Brutaliste »
- Palette : Papier #E8E4DD (primaire), Rouge Signal #E63B2E (accent), Blanc cassé #F5F3EE (fond),
  Noir #111111 (texte/sombre).
- Typographies (Google Fonts) : Space Grotesk (titres, tracking serré), DM Serif Display italique
  (mots dramatiques), Space Mono (données, labels).
- Titre du hero : « Accélérez le » (sans gras) / « Flux. » (serif italique massif, 3 à 5× plus grand,
  point en rouge).

## 3. Système de design (obligatoire)
- Overlay de bruit global : filtre SVG inline <feTurbulence> à 5 % d'opacité.
- Coins arrondis partout : rounded-[2rem] à rounded-[3rem], aucun angle vif.
- Boutons « magnétiques » : scale(1.03) au survol avec cubic-bezier(0.25,0.46,0.45,0.94),
  overflow-hidden et un <span> de fond qui glisse pour le changement de couleur.
- Liens : léger translateY(-1px) au survol.
- Animations GSAP dans gsap.context() à l'intérieur de useEffect, avec ctx.revert() au nettoyage.
  Easing power3.out (entrées) / power2.inOut (morphismes). Stagger 0.08 (texte), 0.15 (cartes).

## 4. Sections (dans cet ordre)
A. Navbar « île flottante » : pilule fixe centrée, transparente sur le hero puis
   bg-blanc-cassé/60 + backdrop-blur-xl + bordure après le hero (IntersectionObserver).
   Logo + liens Capacités / Manifeste / Méthode / Tarifs en 15–16 px gras, regroupés dans une
   capsule, numérotés 01 à 04 en rouge, la section visible surlignée. Bouton CTA rouge.
B. Hero 100dvh : photo plein cadre (public/hero.jpg : jeune coursier africain souriant sur sa moto),
   dégradés sombres légers pour garder le sujet visible, contenu en bas à gauche, fade-up GSAP en
   décalage, coordonnées GPS de Limbe en mono en bas à droite.
C. Fonctionnalités : 3 cartes-micro-interfaces :
   1. « Mélangeur » : 3 cartes empilées (Express 60 min / Standard 2 h / Collecte immédiate) qui
      tournent toutes les 3 s via array.unshift(array.pop()) avec rebond cubic-bezier(0.34,1.56,0.64,1).
   2. « Machine à écrire » : flux GPS monospace tapé lettre par lettre, curseur rouge clignotant,
      label « Flux en Direct » avec point pulsant.
   3. « Planificateur » : grille L M M J V S D, un curseur SVG animé clique sur Samedi
      (scale 0.95), le jour devient rouge, puis clique « Sauvegarder » → « Enregistré ✓ ».
D. Manifeste (fond noir, texture en parallaxe) : « La plupart des services de livraison se
   concentrent sur : le volume de colis traités. » / « Nous nous concentrons sur : chaque minute
   de votre colis. » (serif italique massif, « chaque minute » en rouge, révélation mot par mot
   au scroll).
E. Protocole : 3 cartes plein écran empilées au scroll (ScrollTrigger pin) — la carte du dessous
   passe à scale 0.9, flou 20px, opacité 0.5. Attention à l'ordre d'empilement (z-index croissant).
   Étapes : 01 Collecte (cercles concentriques en rotation), 02 Acheminement (laser balayant une
   grille de points), 03 Remise (onde ECG animée en stroke-dashoffset).
F. Tarifs en FCFA : Essentiel (1 500 FCFA/course), Performance (45 000 FCFA/mois, carte mise en
   avant avec anneau rouge et badge « Populaire »), Entreprise (sur devis).
G. Pied de page noir rounded-t-[4rem] : grand appel « Prêt à gagner du temps ? », colonnes
   Services / Navigation / Légal, indicateur « Système opérationnel » avec point vert pulsant.

## 5. Formulaire de devis
Tous les boutons « Demander un devis » (liens #devis) ouvrent une fenêtre modale stylisée
(animation GSAP, fermeture par Échap, clic à côté ou bouton ×, scroll bloqué), en 4 étapes :
1. Vous : nom complet + numéro WhatsApp (préfixe +237, validation 9 chiffres).
2. Où êtes-vous à Limbe ? : liste des quartiers (Down Beach, Church Street, Bota, New Town,
   Middle Farms, Mile 1, Mile 2, Mile 4, Bonadikombo, Unity Quarter, Mabeta, Towe, Ngeme, Batoke,
   Autre), repère facultatif, et une carte Leaflet + OpenStreetMap centrée sur Limbe où le client
   touche pour placer son point, avec un bouton « Ma position » (GPS).
3. Que voulez-vous livrer ? : puces (Documents, Petit colis, Gros colis, Repas, Courses, Autre)
   + description.
4. Votre budget : puces (moins de 2 000 / 2 000–5 000 / 5 000–10 000 / plus de 10 000 FCFA).
Messages d'erreur en rouge sous chaque champ manquant. À l'envoi : ouvrir
https://wa.me/<WHATSAPP_NUMBER>?text=... avec un message pré-rempli (réponses + lien Google Maps
de la position), puis afficher un écran « Merci ! ». Sur mobile : panneau plein écran avec la carte
dans le formulaire ; sur ordinateur : formulaire à gauche, carte à droite.

## 6. Technique
- React 19 + Vite, Tailwind CSS 3.4.17, GSAP 3 + ScrollTrigger, Lucide React, Leaflet.
- Composants séparés dans src/components/, contenu de la marque centralisé dans src/data.js
  (WHATSAPP_NUMBER, CONTACT_EMAIL, LIMBE_AREAS, IMAGES, NAV_LINKS).
- Mobile-first : cartes empilées sur mobile, navbar réduite au logo + CTA.
- Aucun placeholder visible : chaque animation et interaction doit fonctionner.
- Ajoute un README en français et un .gitignore (node_modules, dist, .env, .claude/).
- Vérifie le rendu dans le navigateur (ordinateur et mobile) avant de terminer.
```

---

## Historique des demandes (dans l'ordre)

1. Création du site à partir du prompt « Constructeur de Landing Page Cinématographique » :
   ExpressDel, preset C « Signal Brutaliste », arguments rapidité / suivi / flexibilité,
   CTA « Demander un devis ».
2. Remplacement de l'image de fond du hero par une photo de jeune coursier africain à moto.
3. Ajout du formulaire de devis (nom, WhatsApp, quartier, carte, envoi, budget) avec envoi WhatsApp.
4. Agrandissement et stylisation des liens du menu fixe.
5. Publication sur GitHub : https://github.com/Eyom-beep/ExpessDel
