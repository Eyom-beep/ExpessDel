import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react'
import LocationMap from './LocationMap.jsx'
import { LIMBE_AREAS, WHATSAPP_NUMBER } from '../data.js'

const ITEM_TYPES = ['Documents', 'Petit colis', 'Gros colis', 'Repas', 'Courses', 'Autre']
const BUDGETS = ['Moins de 2 000 FCFA', '2 000 – 5 000 FCFA', '5 000 – 10 000 FCFA', 'Plus de 10 000 FCFA']

const EMPTY = {
  name: '',
  phone: '',
  area: '',
  address: '',
  location: null,
  itemType: '',
  details: '',
  budget: '',
}

// Numéro camerounais : 9 chiffres commençant par 6 (mobile) ou 2 (fixe).
const cleanPhone = (v) => v.replace(/\D/g, '').replace(/^237/, '')
const isValidPhone = (v) => /^[62]\d{8}$/.test(cleanPhone(v))

function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Indiquez votre nom.'
  if (!isValidPhone(f.phone)) e.phone = 'Numéro à 9 chiffres, ex. 6 77 12 34 56.'
  if (!f.area) e.area = 'Choisissez votre quartier.'
  if (!f.itemType) e.itemType = 'Que voulez-vous livrer ?'
  if (f.details.trim().length < 3) e.details = 'Décrivez brièvement votre envoi.'
  if (!f.budget) e.budget = 'Choisissez une fourchette de budget.'
  return e
}

function buildMessage(f) {
  const lines = [
    '*Nouvelle demande de devis — ExpressDel*',
    '',
    `👤 Nom : ${f.name.trim()}`,
    `📱 WhatsApp : +237 ${cleanPhone(f.phone)}`,
    `📍 Quartier : ${f.area}${f.address.trim() ? ` — ${f.address.trim()}` : ''}`,
  ]
  if (f.location) {
    lines.push(`🗺️ Position : https://www.google.com/maps?q=${f.location.lat.toFixed(6)},${f.location.lng.toFixed(6)}`)
  }
  lines.push(`📦 Envoi : ${f.itemType} — ${f.details.trim()}`, `💰 Budget : ${f.budget}`)
  return lines.join('\n')
}

export default function QuoteModal() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const root = useRef(null)
  const lastFocus = useRef(null)

  const show = useCallback(() => {
    lastFocus.current = document.activeElement
    setSent(false)
    setErrors({})
    setOpen(true)
  }, [])

  const hide = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.to('.quote-panel', { y: 30, opacity: 0, duration: 0.3, ease: 'power2.in' })
      gsap.to('.quote-backdrop', {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          setOpen(false)
          if (window.location.hash === '#devis') {
            history.replaceState(null, '', window.location.pathname + window.location.search)
          }
          lastFocus.current?.focus?.()
        },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // Tous les liens « #devis » de la page ouvrent le formulaire.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href="#devis"]')
      if (!a) return
      e.preventDefault()
      show()
    }
    document.addEventListener('click', onClick)
    if (window.location.hash === '#devis') show()
    return () => document.removeEventListener('click', onClick)
  }, [show])

  // Animation d'ouverture, blocage du scroll, touche Échap
  useEffect(() => {
    if (!open) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.quote-backdrop', { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' })
      gsap.fromTo(
        '.quote-panel',
        { y: 40, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' },
      )
      gsap.from('.quote-stagger', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05, delay: 0.15 })
    }, root)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && hide()
    window.addEventListener('keydown', onKey)
    root.current?.querySelector('input')?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      ctx.revert()
    }
  }, [open, hide])

  const set = (key) => (e) => {
    const value = e?.target ? e.target.value : e
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      root.current?.querySelector(`[data-field="${Object.keys(errs)[0]}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(form))}`
    window.open(url, '_blank', 'noopener')
    setSent(true)
  }

  const reset = () => {
    setForm(EMPTY)
    setSent(false)
  }

  if (!open) return null

  return (
    <div ref={root} className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-6" role="dialog" aria-modal="true" aria-labelledby="quote-title">
      <div className="quote-backdrop absolute inset-0 bg-ink/70 backdrop-blur-md" onClick={hide} />

      <div className="quote-panel relative flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-[2rem] bg-offwhite shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)] md:rounded-[2.5rem]">
        {/* En-tête */}
        <div className="flex items-start justify-between gap-4 border-b border-ink/10 px-6 py-5 md:px-10 md:py-7">
          <div>
            <p className="section-label text-signal">// Demande de devis</p>
            <h2 id="quote-title" className="mt-2 text-2xl font-bold tracking-tight md:text-4xl">
              Votre livraison,{' '}
              <span className="font-serif font-normal italic">en 60 secondes.</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={hide}
            aria-label="Fermer"
            className="btn-magnetic grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 hover:bg-ink hover:text-offwhite"
          >
            <X size={18} />
          </button>
        </div>

        {sent ? (
          <SentState name={form.name} onClose={hide} onReset={reset} />
        ) : (
          <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="grid min-h-0 flex-1 gap-8 overflow-y-auto px-6 py-6 md:grid-cols-[1.15fr_1fr] md:px-10 md:py-8">
              {/* Colonne formulaire */}
              <div className="space-y-6">
                <Step n="01" label="Vous" className="quote-stagger">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Nom complet" error={errors.name} field="name">
                      <input
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={set('name')}
                        placeholder="Ex. Junior Ekane"
                        className={inputCls(errors.name)}
                      />
                    </Field>
                    <Field label="Numéro WhatsApp" error={errors.phone} field="phone">
                      <div className={`flex items-center ${frameCls(errors.phone)}`}>
                        <span className="flex items-center gap-1.5 border-r border-ink/10 py-3.5 pl-4 pr-3 font-mono text-sm text-ink/60">
                          <MessageCircle size={14} className="text-emerald-600" />
                          +237
                        </span>
                        <input
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          value={form.phone}
                          onChange={set('phone')}
                          placeholder="6 77 12 34 56"
                          className="w-full bg-transparent px-3 py-3.5 outline-none placeholder:text-ink/30"
                        />
                      </div>
                    </Field>
                  </div>
                </Step>

                <Step n="02" label="Où êtes-vous à Limbe ?" className="quote-stagger">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Quartier" error={errors.area} field="area">
                      <select value={form.area} onChange={set('area')} className={`${inputCls(errors.area)} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23111%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10 ${form.area ? '' : 'text-ink/35'}`}>
                        <option value="" disabled>
                          Choisir un quartier
                        </option>
                        {LIMBE_AREAS.map((a) => (
                          <option key={a} value={a} className="text-ink">
                            {a}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Repère (optionnel)" field="address">
                      <input
                        type="text"
                        value={form.address}
                        onChange={set('address')}
                        placeholder="Ex. face à la pharmacie"
                        className={inputCls()}
                      />
                    </Field>
                  </div>
                  <div className="mt-4 h-[280px] md:hidden">
                    <LocationMap value={form.location} onChange={set('location')} active={open} />
                  </div>
                </Step>

                <Step n="03" label="Que voulez-vous livrer ?" className="quote-stagger">
                  <Field error={errors.itemType} field="itemType" group>
                    <Chips options={ITEM_TYPES} value={form.itemType} onChange={set('itemType')} />
                  </Field>
                  <Field error={errors.details} field="details" className="mt-4">
                    <textarea
                      rows={3}
                      value={form.details}
                      onChange={set('details')}
                      placeholder="Ex. un carton de 5 kg à livrer à Mile 4 avant 16 h"
                      className={`${inputCls(errors.details)} resize-none`}
                    />
                  </Field>
                </Step>

                <Step n="04" label="Votre budget" className="quote-stagger">
                  <Field error={errors.budget} field="budget" group>
                    <Chips options={BUDGETS} value={form.budget} onChange={set('budget')} />
                  </Field>
                </Step>
              </div>

              {/* Colonne carte (desktop) */}
              <div className="quote-stagger hidden md:flex md:flex-col">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">Votre position · Limbe</p>
                <div className="min-h-[360px] flex-1">
                  <LocationMap value={form.location} onChange={set('location')} active={open} />
                </div>
              </div>
            </div>

            {/* Pied du formulaire */}
            <div className="flex flex-col items-stretch justify-between gap-3 border-t border-ink/10 px-6 py-5 sm:flex-row sm:items-center md:px-10">
              <p className="font-mono text-[11px] text-ink/50">
                Votre demande s’ouvre dans WhatsApp, prête à être envoyée.
              </p>
              <button
                type="submit"
                className="btn-magnetic group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-signal px-7 py-4 text-sm font-semibold tracking-tight text-offwhite md:text-base"
              >
                <span aria-hidden="true" className="absolute inset-0 translate-y-[101%] rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-y-0" />
                <span className="relative z-10 inline-flex items-center gap-2">
                  Envoyer ma demande <ArrowRight size={16} />
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

/* ---------------- Sous-composants ---------------- */

// Cadre commun des champs (sans marge intérieure)
const frameCls = (error) =>
  `w-full rounded-2xl border bg-white/70 text-[15px] outline-none transition-colors placeholder:text-ink/30 focus-within:border-ink focus:border-ink ${
    error ? 'border-signal' : 'border-ink/15'
  }`

const inputCls = (error) => `${frameCls(error)} px-4 py-3.5`

function Step({ n, label, children, className = '' }) {
  return (
    <fieldset className={className}>
      <legend className="mb-4 flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.2em] text-signal">{n}</span>
        <span className="text-lg font-bold tracking-tight">{label}</span>
      </legend>
      {children}
    </fieldset>
  )
}

// `group` : pour un groupe de boutons (puces), on n'utilise pas <label>,
// sinon un clic dans le vide activerait le premier bouton.
function Field({ label, error, field, children, className = '', group = false }) {
  const Tag = group ? 'div' : 'label'
  return (
    <Tag data-field={field} className={`block ${className}`}>
      {label && <span className="mb-1.5 block text-sm font-medium text-ink/70">{label}</span>}
      {children}
      {error && <span className="mt-1.5 block font-mono text-[11px] text-signal">{error}</span>}
    </Tag>
  )
}

function Chips({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value === o
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={on}
            className={`link-lift inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm transition-colors duration-300 ${
              on ? 'border-ink bg-ink text-offwhite' : 'border-ink/15 bg-white/60 text-ink/75 hover:border-ink/40'
            }`}
          >
            {on && <Check size={14} className="text-signal" />}
            {o}
          </button>
        )
      })}
    </div>
  )
}

function SentState({ name, onClose, onReset }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center md:py-24">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-signal text-offwhite">
        <Check size={28} strokeWidth={2.5} />
      </span>
      <h3 className="mt-8 text-3xl font-bold tracking-tight md:text-5xl">
        Merci {name.trim().split(' ')[0]} <span className="font-serif font-normal italic">!</span>
      </h3>
      <p className="mt-4 max-w-md text-ink/60">
        WhatsApp s’est ouvert avec votre demande pré-remplie. Appuyez sur « Envoyer » dans WhatsApp :
        nous vous répondons avec un devis rapidement.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <button type="button" onClick={onClose} className="btn-magnetic rounded-full bg-ink px-7 py-4 text-sm font-semibold text-offwhite">
          Retour au site
        </button>
        <button type="button" onClick={onReset} className="link-lift rounded-full border border-ink/20 px-7 py-4 text-sm font-semibold">
          Nouvelle demande
        </button>
      </div>
    </div>
  )
}
