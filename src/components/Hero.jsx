import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight, MapPin } from 'lucide-react'
import MagneticButton from './MagneticButton.jsx'
import { IMAGES, QUOTE_HREF } from '../data.js'

export default function Hero() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-img',
        { scale: 1.12 },
        { scale: 1, duration: 2.4, ease: 'power3.out' },
      )
      gsap.from('.hero-anim', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.15,
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={root}
      className="relative h-[100dvh] min-h-[620px] w-full overflow-hidden bg-ink text-offwhite"
    >
      <img
        src={IMAGES.hero}
        alt="Jeune coursier souriant sur sa moto"
        className="hero-img absolute inset-0 h-full w-full object-cover object-[70%_30%]"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-14 md:px-16 md:pb-20">
        <div className="max-w-5xl">
          <p className="hero-anim mb-6 inline-flex items-center gap-2 rounded-full border border-offwhite/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-offwhite/80 md:text-[11px]">
            <MapPin size={12} className="text-signal" />
            Limbe · Cameroun — Livraison express
          </p>

          <h1 className="leading-none">
            <span className="hero-anim block font-sans text-3xl font-bold tracking-tight md:text-6xl">
              Accélérez le
            </span>
            <span className="hero-anim block font-serif text-[6.5rem] italic leading-[0.85] tracking-tight md:text-[12rem] lg:text-[15rem]">
              Flux<span className="text-signal">.</span>
            </span>
          </h1>

          <p className="hero-anim mt-6 max-w-xl text-base text-offwhite/75 md:text-lg">
            ExpressDel livre vos colis en moins de 2 heures, partout à Limbe. Suivi GPS en
            direct, créneaux qui s’adaptent à votre agenda.
          </p>

          <div className="hero-anim mt-10 flex flex-wrap items-center gap-6">
            <MagneticButton href={QUOTE_HREF}>
              Demander un devis <ArrowRight size={16} />
            </MagneticButton>
            <a
              href="#tarifs"
              className="link-lift font-mono text-xs uppercase tracking-[0.2em] text-offwhite/70 hover:text-offwhite"
            >
              Voir les tarifs →
            </a>
          </div>
        </div>

        <div className="hero-anim absolute bottom-20 right-16 hidden text-right font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-offwhite/50 lg:block">
          <p>Lat 4.02° N</p>
          <p>Lon 9.21° E</p>
          <p className="text-signal">● Réseau actif</p>
        </div>
      </div>
    </section>
  )
}
