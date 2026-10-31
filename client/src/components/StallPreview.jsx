import { Link } from 'react-router-dom'
import { Star, MapPin, Navigation } from 'lucide-react'
import { formatPriceRange } from '../utils/format.js'

export default function StallPreview({ stall }) {
  return (
    <div>
      <img src={stall.image} alt={stall.name} className="h-40 w-full rounded-3xl object-cover" />
      <h2 className="mt-4 font-display text-xl font-bold">{stall.name}</h2>
      <p className="text-sm text-charcoal/60">{stall.signatureDish}</p>
      <div className="mt-3 flex items-center gap-2 text-sm"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{stall.rating || 'New'} · {formatPriceRange(stall.priceRange)}</div>
      <p className="mt-3 flex gap-2 text-sm text-charcoal/60"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{stall.address}</p>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Link to={`/stalls/${stall._id}`} className="btn-primary !px-4 !py-2.5">View Stall</Link>
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${stall.location.coordinates[1]},${stall.location.coordinates[0]}`} target="_blank" rel="noreferrer" className="btn-secondary !px-4 !py-2.5"><Navigation className="h-4 w-4" />Directions</a>
      </div>
    </div>
  )
}
