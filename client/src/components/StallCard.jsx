import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, MapPin, Heart, Navigation } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { formatPriceRange } from '../utils/format.js'
import { isCurrentlyOpen } from '../utils/hours.js'

export default function StallCard({ stall }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(stall._id)
  const open = isCurrentlyOpen(stall.hours)
  return (
    <motion.article initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="card-foodway group flex flex-col">
      <div className="relative">
        <img src={stall.image} alt={stall.name} loading="lazy" className="h-52 w-full object-cover transition group-hover:scale-105" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-charcoal/85 px-3 py-1 text-xs font-semibold text-ivory">{stall.category}</span>
          {open !== null && <span className={`rounded-full px-3 py-1 text-xs font-semibold ${open?'bg-sage text-white':'bg-charcoal/80 text-ivory'}`}>{open?'Open':'Closed'}</span>}
        </div>
        <button onClick={() => toggleFavorite(stall._id)} className="absolute right-4 top-4 rounded-full bg-white/95 p-2 shadow-soft" aria-label="Toggle favorite">
          <Heart className={`h-4 w-4 ${fav?'fill-tomato text-tomato':'text-charcoal'}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex justify-between gap-3">
          <div><h3 className="font-display text-lg font-bold">{stall.name}</h3><p className="text-sm text-charcoal/60">{stall.signatureDish}</p></div>
          <span className="flex h-fit items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-sm font-semibold"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{stall.rating || 'New'}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-charcoal/60">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{stall.area}</span>
          {stall.distanceKm != null && <span>{stall.distanceKm.toFixed(1)} km</span>}
          <span>{formatPriceRange(stall.priceRange)}</span>
        </div>
        <div className="mt-5 flex gap-2">
          <Link to={`/stalls/${stall._id}`} className="btn-primary flex-1 !px-4 !py-2.5">View Stall</Link>
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${stall.location.coordinates[1]},${stall.location.coordinates[0]}`} target="_blank" rel="noreferrer" className="btn-secondary !px-4 !py-2.5"><Navigation className="h-4 w-4" /></a>
        </div>
      </div>
    </motion.article>
  )
}
