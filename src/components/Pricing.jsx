import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Check } from 'lucide-react'
import MagneticButton from './MagneticButton.jsx'
import { QUOTE_HREF } from '../data.js'

gsap.registerPlugin(ScrollTrigger)

// Tarifs indicatifs — à ajuster selon votre grille réelle.
const PLANS = [
  {
    name: 'Essentiel',
    audience: 'Particuliers',
    price: '1 500',
    unit: 'FCFA / course',
    features: ['Livraison standard en 2 h', 'Suivi GPS en temps réel', 'Paiement à la livraison'],
  },
  {
    name: 'Performance',
    audience: 'Commerçants',
    price: '45 000',
    unit: 'FCFA / mois',
    featured: true,
    features: [
      '40 courses incluses par mois',
      'Express 60 min prioritaire',
      'Créneaux soir et week-end',
      'Historique et reçus des livraisons',
    ],
  },
  {
    name: 'Entreprise',
    audience: 'Gros volumes',
    price: 'Sur devis',
    unit: 'Tarif personnalisé',
    features: ['Volume illimité', 'Coursiers dédiés', 'Facturation mensuelle', 'Interlocuteur unique'],
  },
]

export default function Pricing() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pricing-head', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
      gsap.from('.pricing-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: '.pricing-grid', start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="tarifs" ref={root} className="bg-offwhite px-6 py-24 md:px-16 md:py-36">
      <div className="mx-auto max-w-7xl">
        <p className="pricing-head section-label text-signal">// 04 — Tarifs</p>
        <h2 className="pricing-head mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          Un tarif clair.{' '}
          <span className="font-serif font-normal italic">Aucune surprise.</span>
        </h2>
        <p className="pricing-head mt-6 max-w-xl text-ink/60">
          Tarifs indicatifs. Envoyez-nous votre besoin : vous recevez un devis personnalisé.
        </p>

        <div className="pricing-grid mt-16 grid items-center gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`pricing-card flex flex-col rounded-[2rem] p-8 md:p-10 ${
                plan.featured
                  ? 'bg-paper shadow-[0_40px_80px_-40px_rgba(17,17,17,0.55)] ring-2 ring-signal md:scale-105'
                  : 'card-surface'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold tracking-tight">{plan.name}</h3>
                {plan.featured && (
                  <span className="rounded-full bg-signal px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-offwhite">
                    Populaire
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ink/50">
                {plan.audience}
              </p>

              <p className="mt-8 text-4xl font-bold tracking-tight md:text-5xl">{plan.price}</p>
              <p className="mt-1 font-mono text-xs text-ink/50">{plan.unit}</p>

              <ul className="mt-8 space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-signal" />
                    <span className="text-ink/80">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <MagneticButton
                  href={QUOTE_HREF}
                  variant={plan.featured ? 'accent' : 'dark'}
                  className="w-full"
                >
                  Demander un devis <ArrowRight size={16} />
                </MagneticButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
