import { ArrowRight, Zap } from 'lucide-react'
import MagneticButton from './MagneticButton.jsx'
import { BRAND, CONTACT_EMAIL, NAV_LINKS, QUOTE_HREF } from '../data.js'

const SERVICES = ['Livraison express 60 min', 'Livraison standard 2 h', 'Collecte entreprise']
const LEGAL = ['Mentions légales', 'Confidentialité', 'Conditions générales']

export default function Footer() {
  return (
    <footer className="rounded-t-[4rem] bg-ink px-6 pb-10 pt-20 text-offwhite md:px-16 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-10 border-b border-offwhite/10 pb-16 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Prêt à gagner{' '}
            <span className="font-serif font-normal italic text-signal">du temps ?</span>
          </h2>
          <MagneticButton href={QUOTE_HREF}>
            Demander un devis <ArrowRight size={16} />
          </MagneticButton>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-4">
          <div>
            <p className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-signal">
                <Zap size={14} strokeWidth={2.5} />
              </span>
              {BRAND.name}
            </p>
            <p className="mt-3 font-serif text-lg italic text-offwhite/60">{BRAND.tagline}</p>
            <p className="mt-6 font-mono text-xs text-offwhite/40">{BRAND.city}</p>
          </div>

          <FooterColumn title="Services">
            {SERVICES.map((s) => (
              <li key={s} className="text-offwhite/70">
                {s}
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Navigation">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-lift inline-block text-offwhite/70 hover:text-offwhite">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="link-lift inline-block text-offwhite/70 hover:text-offwhite"
              >
                Contact
              </a>
            </li>
          </FooterColumn>

          <FooterColumn title="Légal">
            {LEGAL.map((l) => (
              <li key={l} className="text-offwhite/70">
                {l}
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-offwhite/10 pt-8 md:flex-row md:items-center">
          <p className="font-mono text-xs text-offwhite/40">
            © {new Date().getFullYear()} {BRAND.name}. Tous droits réservés.
          </p>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-offwhite/60">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Système opérationnel
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <p className="section-label text-offwhite/40">{title}</p>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  )
}
