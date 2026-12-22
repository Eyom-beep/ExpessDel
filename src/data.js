// Contenu et réglages de la marque — modifiez ici sans toucher aux composants.

export const BRAND = {
  name: 'ExpressDel',
  tagline: 'Votre colis. Notre chrono.',
  city: 'Limbe, Cameroun',
}

// ⚠️ Remplacez par la vraie adresse de contact avant la mise en ligne.
export const CONTACT_EMAIL = 'contact@expressdel.cm'

// ⚠️ Numéro WhatsApp d'ExpressDel qui reçoit les demandes de devis.
// Format international sans « + » ni espaces : 237 suivi des 9 chiffres (ex. 237677123456).
export const WHATSAPP_NUMBER = '237600000000'

// Tous les liens vers « #devis » ouvrent le formulaire de devis (voir QuoteModal.jsx).
export const QUOTE_HREF = '#devis'

// Quartiers de Limbe proposés dans le formulaire.
export const LIMBE_AREAS = [
  'Down Beach',
  'Church Street',
  'Bota',
  'New Town',
  'Middle Farms',
  'Mile 1',
  'Mile 2',
  'Mile 4',
  'Bonadikombo (Mile 4)',
  'Unity Quarter',
  'Mabeta',
  'Towe',
  'Ngeme',
  'Batoke',
  'Autre quartier',
]

const unsplash = (id, width = 2400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

// hero : photo locale (public/hero.jpg) — jeune coursier africain sur sa moto.
// Source : Unsplash, photo-1617466203874-acf6bec6946a (licence Unsplash, usage commercial libre).
// Remplacez simplement public/hero.jpg par votre propre photo de coursier ExpressDel.
export const IMAGES = {
  hero: '/hero.jpg',
  texture: unsplash('photo-1518005020951-eccb494ad742'),
}

export const NAV_LINKS = [
  { label: 'Capacités', href: '#fonctionnalites' },
  { label: 'Manifeste', href: '#manifeste' },
  { label: 'Méthode', href: '#protocole' },
  { label: 'Tarifs', href: '#tarifs' },
]
