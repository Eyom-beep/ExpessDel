import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Crosshair, MapPin } from 'lucide-react'

// Centre de Limbe (Cameroun)
const LIMBE = [4.0186, 9.2043]

const pinIcon = L.divIcon({
  className: '',
  html: `<span style="display:block;width:22px;height:22px;border-radius:9999px;background:#E63B2E;border:3px solid #F5F3EE;box-shadow:0 0 0 6px rgba(230,59,46,.25),0 6px 16px rgba(17,17,17,.45)"></span>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
})

/**
 * Carte OpenStreetMap de Limbe : le client touche la carte pour placer son point
 * de collecte, ou utilise sa position GPS.
 */
export default function LocationMap({ value, onChange, active }) {
  const el = useRef(null)
  const map = useRef(null)
  const marker = useRef(null)
  const [locating, setLocating] = useState(false)
  const [geoError, setGeoError] = useState('')

  // Création de la carte
  useEffect(() => {
    if (!el.current || map.current) return
    const m = L.map(el.current, { zoomControl: false, attributionControl: true }).setView(LIMBE, 14)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    }).addTo(m)
    L.control.zoom({ position: 'bottomright' }).addTo(m)
    m.on('click', (e) => onChange({ lat: e.latlng.lat, lng: e.latlng.lng }))
    map.current = m
    return () => {
      m.remove()
      map.current = null
      marker.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Recalcule la taille quand la fenêtre s'ouvre (Leaflet en a besoin)
  useEffect(() => {
    if (!active || !map.current) return
    const t = setTimeout(() => map.current?.invalidateSize(), 350)
    return () => clearTimeout(t)
  }, [active])

  // Synchronise le marqueur avec la valeur
  useEffect(() => {
    const m = map.current
    if (!m) return
    if (!value) {
      marker.current?.remove()
      marker.current = null
      return
    }
    const pos = [value.lat, value.lng]
    if (marker.current) marker.current.setLatLng(pos)
    else marker.current = L.marker(pos, { icon: pinIcon }).addTo(m)
  }, [value])

  const locate = () => {
    if (!navigator.geolocation) {
      setGeoError('La géolocalisation n’est pas disponible sur cet appareil.')
      return
    }
    setLocating(true)
    setGeoError('')
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const v = { lat: p.coords.latitude, lng: p.coords.longitude }
        onChange(v)
        map.current?.flyTo([v.lat, v.lng], 16, { duration: 1.2 })
        setLocating(false)
      },
      () => {
        setGeoError('Position introuvable. Touchez la carte pour placer votre point.')
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  return (
    <div className="flex h-full flex-col">
      <div className="relative isolate z-0 min-h-[240px] flex-1 overflow-hidden rounded-[1.5rem] border border-ink/10">
        <div ref={el} className="absolute inset-0" />
        {!value && (
          <div className="pointer-events-none absolute inset-x-0 top-4 z-[500] flex justify-center">
            <span className="flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-offwhite backdrop-blur">
              <MapPin size={12} className="text-signal" /> Touchez la carte pour placer votre point
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={locate}
          className="btn-magnetic absolute left-3 top-3 z-[500] flex items-center gap-2 rounded-full bg-offwhite px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink shadow-md"
          style={{ marginTop: value ? 0 : 44 }}
        >
          <Crosshair size={13} className={locating ? 'animate-spin text-signal' : 'text-signal'} />
          {locating ? 'Recherche…' : 'Ma position'}
        </button>
      </div>
      <p className="mt-3 min-h-[1.25rem] font-mono text-[11px] text-ink/55">
        {geoError ||
          (value
            ? `Point choisi · ${value.lat.toFixed(5)}, ${value.lng.toFixed(5)}`
            : 'Optionnel, mais ça aide le coursier à vous trouver plus vite.')}
      </p>
    </div>
  )
}
