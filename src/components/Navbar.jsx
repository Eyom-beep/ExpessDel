import { useEffect, useState } from 'react'
import { Zap } from 'lucide-react'
import MagneticButton from './MagneticButton.jsx'
import { BRAND, NAV_LINKS, QUOTE_HREF } from '../data.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  // Morphing de la navbar après le hero
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { rootMargin: '-96px 0px 0px 0px', threshold: 0 },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  // Section active (surlignée dans le menu)
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((s) => observer.observe(s))
    const onTop = () => window.scrollY < window.innerHeight * 0.5 && setActive('')
    window.addEventListener('scroll', onTop, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [])

  const linkCls = (isActive) => {
    if (isActive) return scrolled ? 'bg-ink text-offwhite' : 'bg-offwhite text-ink'
    return scrolled ? 'text-ink/75 hover:bg-ink/[0.07] hover:text-ink' : 'text-offwhite/85 hover:bg-offwhite/15 hover:text-offwhite'
  }

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border py-2 pl-5 pr-2 transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
          scrolled
            ? 'border-ink/10 bg-offwhite/60 text-ink shadow-[0_12px_40px_-20px_rgba(17,17,17,0.5)] backdrop-blur-xl'
            : 'border-transparent bg-transparent text-offwhite'
        }`}
      >
        <a href="#hero" className="link-lift flex items-center gap-2.5 text-lg font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-signal text-offwhite">
            <Zap size={16} strokeWidth={2.5} />
          </span>
          {BRAND.name}
        </a>

        <ul
          className={`hidden items-center gap-1 rounded-full border p-1 transition-colors duration-500 md:flex ${
            scrolled ? 'border-ink/10 bg-paper/50' : 'border-offwhite/20 bg-ink/20 backdrop-blur-md'
          }`}
        >
          {NAV_LINKS.map((link, i) => {
            const isActive = active === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`link-lift group flex items-baseline gap-1.5 rounded-full px-4 py-2 text-[15px] font-semibold tracking-tight transition-colors duration-300 lg:px-5 lg:text-base ${linkCls(
                    isActive,
                  )}`}
                >
                  <span className="font-mono text-[10px] font-normal text-signal">0{i + 1}</span>
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <MagneticButton href={QUOTE_HREF} size="sm">
          Demander un devis
        </MagneticButton>
      </nav>
    </header>
  )
}
