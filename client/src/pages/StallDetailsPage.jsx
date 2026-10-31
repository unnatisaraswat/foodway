import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MapPin, Star, Clock, Navigation, ArrowLeft, Heart } from 'lucide-react'
import StallCard from '../components/StallCard.jsx'
import StallGallery from '../components/StallGallery.jsx'
import ReviewSection from '../components/ReviewSection.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { getStall, getStalls } from '../services/stallService.js'
import { isCurrentlyOpen } from '../utils/hours.js'

export default function StallDetailsPage() {
  const { id } = useParams()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [stall, setStall] = useState(null)
  const [menu, setMenu] = useState([])
  const [similar, setSimilar] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    getStall(id)
      .then(async data => {
        setStall(data.stall); setMenu(data.menu)
        const nearby = await getStalls({ category: data.stall.category, limit: 4 })
        setSimilar(nearby.stalls.filter(s => s._id !== id).slice(0,3))
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="container-foodway py-20"><div className="skeleton h-96 w-full" /></div>
  if (error || !stall) return <NotFoundPage />

  const open = isCurrentlyOpen(stall.hours)

  return (
    <div>
      <div className="relative h-[360px]">
        <img src={stall.image} alt={stall.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent" />
        <div className="container-foodway absolute inset-x-0 bottom-0 pb-8">
          <Link to="/explore" className="mb-4 inline-flex items-center gap-2 text-sm text-ivory/80"><ArrowLeft className="h-4 w-4" />Back to Explore</Link>
          <h1 className="font-display text-4xl font-bold text-ivory">{stall.name}</h1>
          <p className="mt-2 text-ivory/80">{stall.description}</p>
        </div>
      </div>

      <div className="container-foodway grid gap-8 py-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-tomato/10 px-4 py-1.5 text-sm font-semibold text-tomato">{stall.category}</span>
            <span className="flex items-center gap-1 rounded-full bg-cream px-4 py-1.5 text-sm"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{stall.rating || 'New'} ({stall.reviewCount})</span>
            <span className="flex items-center gap-1 rounded-full bg-cream px-4 py-1.5 text-sm"><Clock className="h-4 w-4" />{stall.hours?.open}–{stall.hours?.close}</span>
            {open !== null && <span className={`rounded-full px-4 py-1.5 text-sm font-semibold ${open?'bg-sage text-white':'bg-charcoal text-ivory'}`}>{open?'Open now':'Closed'}</span>}
          </div>

          <div className="mt-8"><StallGallery images={stall.gallery} name={stall.name} /></div>

          <h2 className="mt-12 font-display text-2xl font-bold">Menu</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {menu.map(item => (
              <article key={item._id} className="card-foodway flex gap-4 p-4">
                {item.image && <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />}
                <div><h3 className="font-semibold">{item.name}</h3><p className="text-sm text-charcoal/60">{item.description}</p><p className="mt-2 font-bold text-tomato">₹{item.price}</p></div>
              </article>
            ))}
          </div>

          <ReviewSection stallId={stall._id} />
        </div>

        <aside className="space-y-6">
          <div className="card-foodway p-6">
            <h2 className="font-display text-xl font-bold">Location</h2>
            <p className="mt-3 flex gap-2 text-sm text-charcoal/65"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{stall.address}</p>
            <div className="mt-5 grid gap-2">
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${stall.location.coordinates[1]},${stall.location.coordinates[0]}`} target="_blank" rel="noreferrer" className="btn-primary"><Navigation className="h-4 w-4" />Get Directions</a>
              <button onClick={() => toggleFavorite(stall._id)} className="btn-secondary"><Heart className="h-4 w-4" />{isFavorite(stall._id)?'Remove favorite':'Save stall'}</button>
            </div>
          </div>
          {similar.length > 0 && <div><h2 className="font-display text-xl font-bold">Similar stalls</h2><div className="mt-4 space-y-4">{similar.map(s => <StallCard key={s._id} stall={s} />)}</div></div>}
        </aside>
      </div>
    </div>
  )
}
