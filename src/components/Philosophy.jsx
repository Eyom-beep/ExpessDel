import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { IMAGES } from '../data.js'

gsap.registerPlugin(ScrollTrigger)

// Découpe un texte en mots animables (révélation style SplitText).
function Words({ segments, className = '' }) {
  return segments.flatMap((seg, s) =>
    seg.text.split(' ').map((word, w) => (
      <span key={`${s}-${w}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
        <span className={`split-word inline-block ${seg.accent ? 'text-signal' : ''} ${className}`}>
          {word}&nbsp;
        </span>
      </span>
    )),
  )
}

export default function Philosophy() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.philo-img',
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
      gsap.from('.philo-small', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
      gsap.from('.split-word', {
        yPercent: 110,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.philo-big', start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="manifeste"
      ref={root}
      className="relative overflow-hidden bg-ink px-6 py-32 text-offwhite md:px-16 md:py-48"
    >
      <img
        src={IMAGES.texture}
        alt=""
        aria-hidden="true"
        className="philo-img absolute inset-x-0 -top-[15%] h-[130%] w-full object-cover opacity-[0.12] grayscale"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/40 to-ink" />

      <div className="relative mx-auto max-w-6xl">
        <p className="philo-small section-label text-signal">// 02 — Manifeste</p>
        <p className="philo-small mt-10 max-w-2xl text-lg text-offwhite/60 md:text-2xl">
          La plupart des services de livraison se concentrent sur : le volume de colis traités.
        </p>
        <p className="philo-big mt-10 font-serif text-5xl italic leading-[1.02] md:text-8xl">
          <Words
            segments={[
              { text: 'Nous nous concentrons sur :' },
              { text: 'chaque minute', accent: true },
              { text: 'de votre colis.' },
            ]}
          />
        </p>
      </div>
    </section>
  )
}
