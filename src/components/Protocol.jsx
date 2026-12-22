import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Visuel 1 — cercles concentriques en rotation lente */
function Rings() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {[90, 70, 50, 30].map((r, i) => (
        <circle
          key={r}
          className={`ring ring-${i}`}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke={i === 1 ? '#E63B2E' : 'currentColor'}
          strokeOpacity={i === 1 ? 1 : 0.35}
          strokeWidth={i === 1 ? 2 : 1.2}
          strokeDasharray={i % 2 === 0 ? '4 10' : '60 18'}
        />
      ))}
      <circle cx="100" cy="100" r="6" fill="#E63B2E" />
    </svg>
  )
}

/* Visuel 2 — ligne laser balayant une grille de points */
function LaserGrid() {
  const cols = 14
  const rows = 9
  return (
    <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <circle
            key={`${r}-${c}`}
            cx={10 + c * (220 / (cols - 1))}
            cy={10 + r * (140 / (rows - 1))}
            r="1.6"
            fill="currentColor"
            fillOpacity="0.35"
          />
        )),
      )}
      <g className="laser">
        <rect x="0" y="-12" width="240" height="24" fill="#E63B2E" opacity="0.12" />
        <rect x="0" y="-1" width="240" height="2" fill="#E63B2E" />
      </g>
    </svg>
  )
}

/* Visuel 3 — forme d'onde pulsante type ECG */
function Waveform() {
  return (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
      <path
        d="M0 60 H40 L50 60 L58 30 L66 95 L74 15 L82 75 L90 60 H140 L150 60 L158 35 L166 90 L174 20 L182 70 L190 60 H240"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.15"
        strokeWidth="2"
      />
      <path
        className="ecg"
        d="M0 60 H40 L50 60 L58 30 L66 95 L74 15 L82 75 L90 60 H140 L150 60 L158 35 L166 90 L174 20 L182 70 L190 60 H240"
        fill="none"
        stroke="#E63B2E"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const STEPS = [
  {
    n: '01',
    title: 'Collecte',
    text: 'Un coursier ExpressDel arrive chez vous en moins de 15 minutes. Votre colis est scanné et enregistré.',
    Visual: Rings,
    theme: 'bg-paper text-ink',
  },
  {
    n: '02',
    title: 'Acheminement',
    text: 'L’itinéraire le plus court à travers Limbe est calculé en direct. Vous suivez chaque mètre.',
    Visual: LaserGrid,
    theme: 'bg-ink text-offwhite',
  },
  {
    n: '03',
    title: 'Remise',
    text: 'Livraison en main propre, signature numérique et confirmation instantanée par SMS.',
    Visual: Waveform,
    theme: 'bg-offwhite text-ink border border-ink/10',
  },
]

export default function Protocol() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      const last = cards[cards.length - 1]

      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          endTrigger: last,
          end: 'top top',
          pin: true,
          pinSpacing: false,
        })
        gsap.to(card.querySelector('.protocol-inner'), {
          scale: 0.9,
          filter: 'blur(20px)',
          opacity: 0.5,
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true },
        })
      })

      // Animations propres à chaque visuel
      gsap.to('.ring-0, .ring-2', { rotation: 360, transformOrigin: '50% 50%', duration: 40, ease: 'none', repeat: -1 })
      gsap.to('.ring-1, .ring-3', { rotation: -360, transformOrigin: '50% 50%', duration: 26, ease: 'none', repeat: -1 })

      gsap.fromTo('.laser', { y: 6 }, { y: 154, duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true })

      const ecg = root.current.querySelector('.ecg')
      const len = ecg.getTotalLength()
      gsap.set(ecg, { strokeDasharray: len, strokeDashoffset: len })
      gsap.to(ecg, { strokeDashoffset: -len, duration: 3.2, ease: 'none', repeat: -1 })

      gsap.from('.protocol-head', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="protocole" ref={root} className="bg-offwhite">
      <div className="mx-auto max-w-7xl px-6 pt-24 md:px-16 md:pt-36">
        <p className="protocol-head section-label text-signal">// 03 — Protocole</p>
        <h2 className="protocol-head mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          De votre porte à la leur,{' '}
          <span className="font-serif font-normal italic">en trois temps.</span>
        </h2>
      </div>

      <div className="mt-12">
        {STEPS.map(({ n, title, text, Visual, theme }, i) => (
          <div
            key={n}
            style={{ zIndex: i + 1 }}
            className="protocol-card relative flex h-[100dvh] w-full items-center justify-center px-4 md:px-8"
          >
            <div
              className={`protocol-inner grid h-[82dvh] w-full max-w-6xl items-center gap-8 overflow-hidden rounded-[3rem] p-8 shadow-[0_40px_100px_-50px_rgba(17,17,17,0.6)] md:grid-cols-2 md:p-16 ${theme}`}
            >
              <div>
                <p className="font-mono text-sm tracking-[0.25em] text-signal">ÉTAPE {n}</p>
                <h3 className="mt-6 text-5xl font-bold tracking-tight md:text-7xl">{title}</h3>
                <p className="mt-6 max-w-md text-base leading-relaxed opacity-70 md:text-lg">{text}</p>
              </div>
              <div className="mx-auto aspect-square w-full max-w-[220px] md:max-w-sm">
                <Visual />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
