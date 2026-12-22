import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CalendarClock, Radar, Timer } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ------------------------------------------------------------------ */
/* Carte 1 — Mélangeur Diagnostique (argument : rapidité)              */
/* ------------------------------------------------------------------ */

const SHUFFLE_ITEMS = [
  { id: 'express', label: 'Express 60 min', meta: 'Centre-ville · Down Beach', tag: '60 MIN' },
  { id: 'standard', label: 'Standard 2 h', meta: 'Partout à Limbe', tag: '120 MIN' },
  { id: 'pickup', label: 'Collecte immédiate', meta: 'Coursier assigné', tag: '< 15 MIN' },
]

function Shuffler() {
  const [items, setItems] = useState(SHUFFLE_ITEMS)

  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative h-44">
      {items.map((item, i) => (
        <div
          key={item.id}
          className="absolute inset-x-0 top-0 rounded-[1.5rem] border border-ink/10 bg-offwhite p-5 shadow-[0_10px_30px_-18px_rgba(17,17,17,0.5)]"
          style={{
            transform: `translateY(${i * 20}px) scale(${1 - i * 0.06})`,
            transformOrigin: 'top center',
            zIndex: items.length - i,
            opacity: 1 - i * 0.28,
            transition:
              'transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold tracking-tight">{item.label}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50">
                {item.meta}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-offwhite ${
                i === 0 ? 'bg-signal' : 'bg-ink'
              }`}
            >
              {item.tag}
            </span>
          </div>
          <div className="mt-5 h-1 overflow-hidden rounded-full bg-ink/10">
            <div
              key={`${item.id}-${i}`}
              className={`h-full rounded-full ${i === 0 ? 'bg-signal' : 'bg-ink/30'}`}
              style={{
                width: i === 0 ? '100%' : '35%',
                transition: i === 0 ? 'width 2.8s linear' : 'none',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Carte 2 — Machine à Écrire Télémétrie (argument : suivi)            */
/* ------------------------------------------------------------------ */

const TELEMETRY = [
  'Colis #EX-2471 récupéré — Mile 4',
  'Coursier en route · 2,1 km restants',
  'Itinéraire recalculé · ETA 14 min',
  'Arrivée imminente — Bonadikombo',
  'Livré ✓ signature numérique reçue',
]

const now = () =>
  new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

function Typewriter() {
  const [lines, setLines] = useState([])
  const [current, setCurrent] = useState('')

  useEffect(() => {
    let msg = 0
    let ch = 0
    let timer

    const tick = () => {
      const text = TELEMETRY[msg]
      if (ch <= text.length) {
        setCurrent(text.slice(0, ch))
        ch += 1
        timer = setTimeout(tick, 30 + Math.random() * 45)
      } else {
        const done = { id: `${Date.now()}-${msg}`, time: now(), text }
        setLines((prev) => [...prev, done].slice(-4))
        setCurrent('')
        ch = 0
        msg = (msg + 1) % TELEMETRY.length
        timer = setTimeout(tick, 900)
      }
    }

    timer = setTimeout(tick, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="rounded-[1.5rem] bg-ink p-5 text-offwhite">
      <div className="mb-4 flex items-center justify-between">
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-offwhite/70">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          Flux en Direct
        </span>
        <span className="font-mono text-[10px] text-offwhite/40">GPS · 4G</span>
      </div>
      <div className="flex h-36 flex-col justify-end gap-1.5 overflow-hidden font-mono text-[11.5px] leading-snug">
        {lines.map((line) => (
          <p key={line.id} className="text-offwhite/55">
            <span className="text-offwhite/30">[{line.time}]</span> {line.text}
          </p>
        ))}
        <p className="text-offwhite">
          <span className="text-signal">&gt;</span> {current}
          <span className="ml-0.5 inline-block h-[13px] w-[7px] translate-y-[2px] animate-blink bg-signal" />
        </p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Carte 3 — Planificateur Protocole Curseur (argument : flexibilité)  */
/* ------------------------------------------------------------------ */

const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
const DAY_NAMES = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
const TARGET_DAY = 5 // Samedi : les créneaux du week-end sont un argument clé

function Scheduler() {
  const wrap = useRef(null)
  const cursor = useRef(null)
  const saveBtn = useRef(null)
  const dayRefs = useRef([])
  const [active, setActive] = useState(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    let ctx

    const build = () => {
      ctx?.revert()
      ctx = gsap.context(() => {
        const box = wrap.current.getBoundingClientRect()
        const center = (el) => {
          const r = el.getBoundingClientRect()
          return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }
        }
        const dayEl = dayRefs.current[TARGET_DAY]
        const day = center(dayEl)
        const save = center(saveBtn.current)

        gsap
          .timeline({ repeat: -1, repeatDelay: 0.4 })
          .set(cursor.current, { x: box.width + 24, y: box.height + 24, opacity: 0, scale: 1 })
          .call(() => {
            setActive(null)
            setSaved(false)
          })
          .to(cursor.current, { opacity: 1, duration: 0.3 })
          .to(cursor.current, { x: day.x, y: day.y, duration: 1.1, ease: 'power2.inOut' })
          .to(cursor.current, { scale: 0.85, duration: 0.12 })
          .to(dayEl, { scale: 0.95, duration: 0.12 }, '<')
          .call(() => setActive(TARGET_DAY))
          .to([cursor.current, dayEl], { scale: 1, duration: 0.2 })
          .to(cursor.current, { x: save.x, y: save.y, duration: 0.9, ease: 'power2.inOut', delay: 0.4 })
          .to(cursor.current, { scale: 0.85, duration: 0.12 })
          .to(saveBtn.current, { scale: 0.95, duration: 0.12 }, '<')
          .call(() => setSaved(true))
          .to([cursor.current, saveBtn.current], { scale: 1, duration: 0.2 })
          .to(cursor.current, { opacity: 0, duration: 0.4, delay: 0.6 })
          .to({}, { duration: 1.4 })
      }, wrap)
    }

    build()
    let resizeTimer
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(build, 200)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      clearTimeout(resizeTimer)
      ctx?.revert()
    }
  }, [])

  return (
    <div ref={wrap} className="relative overflow-hidden rounded-[1.5rem] border border-ink/10 bg-paper/60 p-5">
      <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
        <span>Semaine 52</span>
        <span>18h – 20h</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {DAYS.map((d, i) => (
          <div
            key={i}
            ref={(el) => (dayRefs.current[i] = el)}
            className={`grid h-11 place-items-center rounded-xl border font-mono text-xs transition-colors duration-300 ${
              active === i
                ? 'border-signal bg-signal text-offwhite'
                : 'border-ink/10 bg-offwhite text-ink/70'
            }`}
          >
            {d}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-ink/60">
          {active !== null ? `${DAY_NAMES[active]} · 18h – 20h` : 'Aucun créneau'}
        </p>
        <span
          ref={saveBtn}
          className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-300 ${
            saved ? 'bg-signal text-offwhite' : 'bg-ink text-offwhite'
          }`}
        >
          {saved ? 'Enregistré ✓' : 'Sauvegarder'}
        </span>
      </div>

      <svg
        ref={cursor}
        className="pointer-events-none absolute left-0 top-0 z-20 h-6 w-6 opacity-0 drop-shadow-md"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M0 0 L7.5 19 L10.1 11.1 L18 8.5 Z"
          fill="#111111"
          stroke="#F5F3EE"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

/* ------------------------------------------------------------------ */

const CARDS = [
  {
    code: 'A-01',
    icon: Timer,
    title: 'Livré en moins de 2 h',
    text: 'Trois niveaux de vitesse, une seule promesse : votre colis arrive le jour même.',
    Widget: Shuffler,
  },
  {
    code: 'A-02',
    icon: Radar,
    title: 'Suivi GPS en temps réel',
    text: 'Chaque étape horodatée. Vous savez où est votre colis, à la seconde près.',
    Widget: Typewriter,
  },
  {
    code: 'A-03',
    icon: CalendarClock,
    title: 'Créneaux flexibles',
    text: 'Le soir, le week-end, à l’heure qui vous arrange. Vous choisissez, on s’adapte.',
    Widget: Scheduler,
  },
]

export default function Features() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-head', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
      gsap.from('.feature-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: '.feature-grid', start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="fonctionnalites" ref={root} className="bg-offwhite px-6 py-24 md:px-16 md:py-36">
      <div className="mx-auto max-w-7xl">
        <p className="feature-head section-label text-signal">// 01 — Capacités</p>
        <h2 className="feature-head mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          Trois systèmes.{' '}
          <span className="font-serif font-normal italic">Un seul chrono.</span>
        </h2>

        <div className="feature-grid mt-16 grid gap-6 md:grid-cols-3">
          {CARDS.map(({ code, icon: Icon, title, text, Widget }) => (
            <article key={code} className="feature-card card-surface flex flex-col p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-ink/40">{code}</span>
                <Icon size={18} className="text-signal" />
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight md:text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{text}</p>
              <div className="mt-8">
                <Widget />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
