import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import 'leaflet.markercluster'
import { LocateFixed, Search } from 'lucide-react'
import StallPreview from '../components/StallPreview.jsx'
import useDebounce from '../hooks/useDebounce.js'
import { getStalls } from '../services/stallService.js'

const icon = L.divIcon({ className:'', html:'<div style="width:38px;height:38px;border-radius:50%;background:#E23E22;border:3px solid #FBF7F0;box-shadow:0 6px 18px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;">F</div>', iconSize:[38,38], iconAnchor:[19,19] })

function ClusterLayer({ stalls, onSelect }) {
  const map = useMap()
  useEffect(() => {
    const group = L.markerClusterGroup({ showCoverageOnHover:false, maxClusterRadius:45 })
    stalls.forEach(s => {
      const marker = L.marker([s.location.coordinates[1], s.location.coordinates[0]], { icon })
      marker.on('click', () => onSelect(s))
      group.addLayer(marker)
    })
    map.addLayer(group)
    return () => map.removeLayer(group)
  }, [stalls, map, onSelect])
  return null
}

function Recenter({ center }) {
  const map = useMap()
  useEffect(() => { if (center) map.flyTo(center, 14) }, [center, map])
  return null
}

export default function MapPage() {
  const [stalls, setStalls] = useState([])
  const [selected, setSelected] = useState(null)
  const [center, setCenter] = useState(null)
  const [locationError, setLocationError] = useState('')
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query)

  useEffect(() => {
    getStalls({ q: debounced || undefined, limit: 100 })
      .then(data => setStalls(data.stalls))
      .catch(() => {})
  }, [debounced])

  function locate() {
    navigator.geolocation.getCurrentPosition(
      pos => { setCenter([pos.coords.latitude, pos.coords.longitude]); setLocationError('') },
      () => setLocationError('Location permission denied. Browse stalls manually.')
    )
  }

  return (
    <div className="container-foodway py-10">
      <h1 className="section-title">Explore the Food Map</h1>
      <div className="mt-6 card-foodway grid gap-4 p-5 md:grid-cols-[1.5fr_auto]">
        <div className="relative"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" /><input value={query} onChange={e => setQuery(e.target.value)} className="input-foodway pl-11" placeholder="Search stall, dish, or area" /></div>
        <button onClick={locate} className="btn-primary"><LocateFixed className="h-4 w-4" />Use my location</button>
      </div>
      {locationError && <p className="mt-3 rounded-2xl bg-cream p-3 text-sm">{locationError}</p>}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="card-foodway h-[540px] overflow-hidden">
          <MapContainer center={[19.076,72.8777]} zoom={12} className="h-full w-full">
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
            <ClusterLayer stalls={stalls} onSelect={setSelected} />
            <Recenter center={center} />
            {selected && <Popup position={[selected.location.coordinates[1], selected.location.coordinates[0]]}><strong>{selected.name}</strong></Popup>}
          </MapContainer>
        </div>
        <aside className="card-foodway p-6">{selected ? <StallPreview stall={selected} /> : <h2 className="font-display text-xl font-bold">Select a marker</h2>}</aside>
      </div>
    </div>
  )
}
